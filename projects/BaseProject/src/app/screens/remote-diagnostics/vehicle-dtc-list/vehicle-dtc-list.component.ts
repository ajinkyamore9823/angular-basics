import { Component, OnInit, ViewChild, OnDestroy, ElementRef, AfterViewChecked } from '@angular/core';
import { ColumnMode, SelectionType, DatatableComponent } from '@swimlane/ngx-datatable';
import { DtcControllerService, VehiclesDTO } from 'api-lib';
import { Subscription } from 'rxjs';
import { ErrorHandlingService, SnackBarService } from 'common-lib';
import { Router } from '@angular/router';
import { Page } from '../models/page';
import { formatDate } from '@angular/common';

@Component({
  selector: 'app-vehicle-dtc-list',
  templateUrl: './vehicle-dtc-list.component.html',
  styleUrls: ['./vehicle-dtc-list.component.scss']
})
export class VehicleDtcListComponent implements OnInit, OnDestroy, AfterViewChecked {
  page = new Page();
  temp = [];
  rows: VehiclesDTO[] = [];
  selected = [];
  ColumnMode = ColumnMode;
  SelectionType = SelectionType;
  isLoading = false;
  vehicleListSubscription: Subscription;
  vehicleListByRegionSubscription: Subscription;
  noVehiclesAvailable = false;
  isMultipleVehicleSelection = false;
  currentSortProperty = '';
  currentSortDirection = '';
  selectAllOnPage = [];
  regionsList: any = {};
  filterArray: any[];
  selectedRegionData: any = {};
  isRegionSelected = false;
  @ViewChild(DatatableComponent, { static: false }) table: DatatableComponent;
  @ViewChild('wrapper', { static: true }) wrapper: ElementRef;
  lastWrapperWidth = 0;

  ngAfterViewChecked() {
    if (this.wrapper.nativeElement.clientWidth !== this.lastWrapperWidth) {
      this.lastWrapperWidth = this.wrapper.nativeElement.clientWidth;
      setTimeout(() => {
        window.dispatchEvent(new Event('resize'));
      });
    }
  }

  constructor(private dtcControllerService: DtcControllerService, public snackBarService: SnackBarService,
              private errorHandlingService: ErrorHandlingService, private router: Router) {
    this.page.page = 0;
    this.page.size = 5;
  }

  ngOnInit() {
    this.setPage({ offset: 0 });
    this.getReions();
  }

  getReions() {
    this.dtcControllerService.getReions()
      .subscribe((responseData: any) => {
        this.regionsList = responseData;
        this.filterArray = Object.keys(this.regionsList);
      }, (error) => {
        console.log('Error in fetching regions');
      });
  }
  /**
   * Populate the table with new data based on the page number
   * @param page The page to select
   */
  setPage(pageInfo) {
    this.page.page = pageInfo.offset;
    if (this.currentSortProperty !== '' && this.currentSortDirection !== '') {
      if (this.isRegionSelected === true) {
        this.getVehiclesWithActiveDTCByRegion([this.currentSortProperty, this.currentSortDirection]);
      } else {
        this.getVehiclesWithActiveDTC([this.currentSortProperty, this.currentSortDirection]);
      }
    } else {
      if (this.isRegionSelected === true) {
        this.getVehiclesWithActiveDTCByRegion(['asc']);
      } else {
        this.getVehiclesWithActiveDTC(['asc']);
      }
    }
  }

  getVehiclesWithActiveDTC(sort: string[]) {
    this.isLoading = true;
    this.vehicleListSubscription = this.dtcControllerService.getAllVehicleActiveDTCUsingGET(this.page.page, this.page.size, sort, 'body')
      .subscribe((responseData) => {
        if (responseData && (responseData.length > 0)) {
          // cache our list
          this.temp = [...responseData];
          this.rows = responseData;
          this.page.totalElements = 50; // hardcoded this value for the time being since api doesn't return this value.
        } else {
          this.rows = [];
          this.noVehiclesAvailable = true;
        }
        this.isLoading = false;
      }, (error) => {
        this.rows = [];
        this.errorHandlingService.errorHandling(error.status, '', error.error ? error.error.message : null);
        this.isLoading = false;
      });
  }

  getVehiclesWithActiveDTCByRegion(sort: string[]) {
    this.isLoading = true;
    // TODO call new service and pass selected region data
    this.vehicleListByRegionSubscription = this.dtcControllerService.
                getDtcByAreaUsingGET(this.selectedRegionData.latitude, this.selectedRegionData.longitude, this.selectedRegionData.radius,
                                     this.page.page, this.page.size, sort, 'body')
      .subscribe((responseData) => {
        if (responseData && (responseData.length > 0)) {
          // cache our list
          this.temp = [...responseData];
          this.rows = responseData;
          this.page.totalElements = 50; // hardcoded this value for the time being since api doesn't return this value.
        } else {
          this.rows = [];
          this.noVehiclesAvailable = true;
        }
        this.isLoading = false;
      }, (error) => {
        this.rows = [];
        this.errorHandlingService.errorHandling(error.status, '', error.error ? error.error.message : null);
        this.isLoading = false;
      });
  }

  ngOnDestroy() {
    if (this.vehicleListSubscription) {
      this.vehicleListSubscription.unsubscribe();
    }
    if (this.vehicleListByRegionSubscription) {
      this.vehicleListByRegionSubscription.unsubscribe();
    }
  }

  getId(row) {
    return row.vehicleId;
  }
  onSelect({ selected }) {
    // Make sure we are no longer selecting all
    this.selectAllOnPage[this.page.page] = false;

    console.log('Select Event', selected, this.selected);
    this.selected.splice(0, this.selected.length);
    this.selected.push(...selected);
    if (this.selected.length > 0) {
      this.isMultipleVehicleSelection = true;
    } else {
      this.isMultipleVehicleSelection = false;
    }
  }

  navigateToMaps(row: any) {
    const vehicleIds = JSON.stringify([row.vehicleId.toString()]);
    const regNos = JSON.stringify([row.registrationNo.toString()]);
    this.router.navigate(['screens/remote-diagnostic/vehicle-tracking'], { queryParams: { vehicleIds, regNos } });
  }

  navigateToMapsOnCheckboxClick() {
    if (this.selected.length === 0) {
      this.snackBarService.openSnackBar('Please select vehicles', 'error');
      return;
    }
    const selectedVehicleIds = [];
    const selectedVehicleRegNos = [];
    this.selected.forEach((element) => {
      selectedVehicleIds.push(element.vehicleId.toString());
      selectedVehicleRegNos.push(element.registrationNo.toString());
    });
    const vehicleIds = JSON.stringify(selectedVehicleIds);
    const regNos = JSON.stringify(selectedVehicleRegNos);
    this.router.navigate(['screens/remote-diagnostic/vehicle-tracking'], { queryParams: { vehicleIds, regNos } });
  }

  updateFilter(event) {
    const val = event.target.value.toLowerCase();

    // filter our data
    const temp = this.temp.filter((d) => {
      return d.registrationNo.toLowerCase().indexOf(val) !== -1 || !val;
    });

    // update the rows
    this.rows = temp;
    // Whenever the filter changes, always go back to the first page
    this.table.offset = 0;
  }

  onSort(event) {
    // Make sure we are no longer selecting all
    this.selectAllOnPage[this.page.page] = false;

    const sort = event.sorts[0];
    this.currentSortProperty = sort.prop;
    this.currentSortDirection = sort.dir;
    // to keep the current page selected after sorting
    this.table.bodyComponent.updateOffsetY(this.page.page);
    this.table.offset = this.page.page;

    this.getVehiclesWithActiveDTC([this.currentSortProperty, this.currentSortDirection]);
  }

  toggleExpandRow(row) {
    // console.log('Toggled Expand Row!', row);

    // row.dtcList.forEach( (obj) => {
    //   for (const key in obj) {
    //     if (key === 'createdAt' || key === 'updatedAt') {
    //       console.log(key, obj[key]);
    //       const value = obj[key];
    //       obj[key] = this.convertTimestampToDate(value);
    //     }
    //   }
    // });

    this.table.rowDetail.toggleExpandRow(row);
  }

  onDetailToggle(event) {
    // console.log('Detail Toggled', event);
  }

  convertTimestampToDate(timestamp) {
    if (timestamp === null) {
      return '-';
    }
    const date = formatDate(new Date(timestamp), 'dd/MM/yyyy HH:mm:ss', 'en-US');
    return date;
  }

  selectAll(event) {
    if (!this.selectAllOnPage[this.page.page]) {
      // Unselect all so we dont get duplicates.
      if (this.selected.length > 0) {
        this.rows.forEach((element) => {
          this.selected = this.selected.filter((selected) => selected.vehicleId !== element.vehicleId);
        });
      }
      // Select all again
      this.selected.push(...this.rows);
      this.rows = [...this.rows];
      this.selectAllOnPage[this.page.page] = true;
    } else {
      // Unselect all
      this.rows.forEach((element) => {
        this.selected = this.selected.filter((selected) => selected.vehicleId !== element.vehicleId);
      });
      this.selectAllOnPage[this.page.page] = false;
    }

    if (this.selected.length > 0) {
      this.isMultipleVehicleSelection = true;
    } else {
      this.isMultipleVehicleSelection = false;
    }
  }

  resetDtc() {
    console.log('reset DTC');
  }

  onRegionChange(event) {
    if (event.value !== undefined) {
      this.isRegionSelected = true;
      this.selectedRegionData = this.regionsList[event.value];
    } else {
      this.isRegionSelected = false;
    }
    this.setPage({ offset: 0 }); // Reseting page to 0 since region is changed
  }

  onSelectDTC({ selected }) {
    console.log('DTC Select Event', selected);
  }
}
