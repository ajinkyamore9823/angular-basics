import { Component, OnInit, ViewChild, OnDestroy, ElementRef, AfterViewChecked } from '@angular/core';
import { ColumnMode, SelectionType, DatatableComponent } from '@swimlane/ngx-datatable';
import { DtcControllerService, VehiclesDTO, ResetDtcDto } from 'api-lib';
import { Subscription } from 'rxjs';
import { ErrorHandlingService, SnackBarService, TimeZoneService } from 'common-lib';
import { Router } from '@angular/router';
import { Page } from '../models/page';
import { formatDate } from '@angular/common';
import { MatProgressButtonOptions } from 'mat-progress-buttons';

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
  selectedDTC = [];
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
  resetDtcDto: ResetDtcDto;
  // MatPaginator Inputs
  pageSizeOptions: number[] = [5, 10, 25, 50];

  spinnerButtonOptionsList: MatProgressButtonOptions[] = [];

  ngAfterViewChecked() {
    if (this.wrapper.nativeElement.clientWidth !== this.lastWrapperWidth) {
      this.lastWrapperWidth = this.wrapper.nativeElement.clientWidth;
      setTimeout(() => {
        window.dispatchEvent(new Event('resize'));
      });
    }
  }

  constructor(private dtcControllerService: DtcControllerService, public snackBarService: SnackBarService,
              private timeZoneService: TimeZoneService, private errorHandlingService: ErrorHandlingService, private router: Router) {
    this.page.page = 0;
    this.page.size = 5;
    this.page.totalElements = 10;
  }

  ngOnInit() {
    this.setPage({ offset: 0 });
    this.getReions();
  }

  pageEvent(event) {
    // console.log('event', event);
    this.page.page = event.pageIndex;
    this.page.size = event.pageSize;
    this.setPage({ offset: this.page.page });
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
    this.vehicleListSubscription = this.dtcControllerService.getAllVehicleActiveDTCUsingGET
    (this.page.page, this.page.size, sort, 'response').subscribe((response) => {
        const responseData = response.body;
        if (responseData && (responseData.length > 0)) {
          if (response.headers.get('X-Total-Count')) {
            this.page.totalElements = +response.headers.get('X-Total-Count');
          } else {
            this.page.totalElements = 50; // hardcoded this value for the time being since api doesn't return this value.
          }
          // cache our list
          this.temp = [...responseData];
          this.rows = responseData;
          this.registerSpinnerButton(this.rows);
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
                                     this.page.page, this.page.size, sort, 'response')
      .subscribe((response) => {
        const responseData = response.body;
        if (responseData && (responseData.length > 0)) {
          if (response.headers.get('X-Total-Count')) {
            this.page.totalElements = +response.headers.get('X-Total-Count');
          } else {
            this.page.totalElements = 50; // hardcoded this value for the time being since api doesn't return this value.
          }
          // cache our list
          this.temp = [...responseData];
          this.rows = responseData;
          this.registerSpinnerButton(this.rows);
        } else {
          this.rows = [];
          this.noVehiclesAvailable = true;
        }
        this.isLoading = false;
      }, (error) => {
        this.rows = [];
        if (error.error.message) {
          error.error.message = 'No data found';
        }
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
    // console.log('Select Event', selected);
    // Make sure we are no longer selecting all
    this.selectAllOnPage[this.page.page] = false;

    this.selected.splice(0, this.selected.length);
    this.selected.push(...selected);

    // function call to select nested rows
    this.selectDTCs();

    if (this.selected.length > 1) {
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

    this.setPage({ offset: this.page.page });
  }

  toggleExpandRow(row) {
    this.table.rowDetail.toggleExpandRow(row);
  }

  onDetailToggle(event) {
    // console.log('Detail Toggled', event);
  }

  convertTimestampToDate(timestamp) {

    if (timestamp === null) {
      return '-';
    }
    try {
      const time = timestamp.split('T');
      const date = this.timeZoneService.UTCtoLocalTimeZoneCustomString(time[0] + ' ' + time[1]);
      return date;
    } catch (ex) {
      return timestamp;
    }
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

    // function call to select nested rows
    this.selectDTCs();

    if (this.selected.length > 1) {
      this.isMultipleVehicleSelection = true;
    } else {
      this.isMultipleVehicleSelection = false;
    }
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
    this.selectedDTC.splice(0, this.selectedDTC.length);
    this.selectedDTC.push(...selected);
    this.selectedDTC = [...this.selectedDTC];
  }

  selectDTCs() {
    this.selectedDTC.splice(0, this.selectedDTC.length);
    this.selectedDTC = [...this.selectedDTC];

    this.selected.forEach((element) => {
      element.dtcList.forEach((dtc) => {
        this.selectedDTC.push(dtc);
      });
      this.selectedDTC = [...this.selectedDTC];
    });
  }

  resetDtc(row?: any) {
    const dtcListToReset = [];
    const status = 'status';
    const dtcId = 'dtcId';

    if (row !== undefined) {
      if (this.selectedDTC.length === 0) {
        row.dtcList.forEach((dtcObj) => {
          if (dtcObj[status][status].toLowerCase() !== 'pending' && dtcObj[status][status].toLowerCase() !== 'failed'
              && dtcObj[status][status].toLowerCase() !== 'clear') {
                dtcListToReset.push(dtcObj[dtcId]);
          }
        });
      } else {
        this.selectedDTC.forEach((selected) => {
          const filteredArray = row.dtcList.filter((dtc) => dtc.dtcId === selected.dtcId);
          if (filteredArray.length > 0) {
            const dtcObj = filteredArray[0];
            if (dtcObj[status][status].toLowerCase() !== 'pending' && dtcObj[status][status].toLowerCase() !== 'failed'
              && dtcObj[status][status].toLowerCase() !== 'clear') {
                dtcListToReset.push(dtcObj[dtcId]);
            }
          }
        });
      }
    } else {
      if (this.selectedDTC.length === 0) {
        this.snackBarService.openSnackBar('Please select DTC to reset', 'error');
        return;
      }
      this.selectedDTC.forEach((dtcObj) => {
        if (dtcObj[status][status].toLowerCase() !== 'pending' && dtcObj[status][status].toLowerCase() !== 'failed'
              && dtcObj[status][status].toLowerCase() !== 'clear') {
            dtcListToReset.push(dtcObj[dtcId]);
        }
      });
    }
    if (dtcListToReset.length === 0) {
      this.snackBarService.openSnackBar('No Active DTC to reset', 'error');
    } else {
      this.resetDtcApiCall(dtcListToReset);
    }
  }

  resetDtcApiCall(dtcIds: number[]): void {
    dtcIds.forEach((dtcId) => {
      this.spinnerButtonOptionsList[dtcId].active = true;
    });

    this.resetDtcDto = { dtcIdList: dtcIds };

    this.dtcControllerService.resetDTCbyDTCIdUsingPOST(this.resetDtcDto, 'body')
      .subscribe((response) => {
        if (response) {
          dtcIds.forEach((dtcId) => {
            this.spinnerButtonOptionsList[dtcId].active = false;
          });
          this.snackBarService.openSnackBar('Reset Initiated Successfully', 'success');
          // Unselect all rows
          this.rows.forEach((element) => {
            this.selected = this.selected.filter((selected) => selected.vehicleId !== element.vehicleId);
          });
          this.selectAllOnPage[this.page.page] = false;
          // Unselect all DTCs
          this.selectedDTC.splice(0, this.selectedDTC.length);
          this.selectedDTC = [...this.selectedDTC];

          this.setPage({ offset: this.page.page }); // Refreshing table to get updated status
        }
      }, (error) => {
        dtcIds.forEach((dtcId) => {
          this.spinnerButtonOptionsList[dtcId].active = false;
        });
        this.errorHandlingService.errorHandling(error.status, '', error.error ? error.error.message : null);
      });
  }

  registerSpinnerButton(rows) {
    rows.forEach((row) => {
      row.dtcList.forEach((dtcObj) => {
        this.setSpinnerButtonOptions(dtcObj.dtcId);
      });
    });
  }

  setSpinnerButtonOptions(dtcId) {
    this.spinnerButtonOptionsList[dtcId] = {
      active: false,
      text: '',
      spinnerSize: 18,
      flat: true,
      stroked: false,
      buttonColor: 'primary',
      spinnerColor: 'accent',
      fullWidth: false,
      disabled: false,
      mode: 'indeterminate',
      customClass: 'spinner-btn-svg',
      buttonIcon: {
        svgIcon: 'resetIcon',
        customClass: 'spinner-icon-svg'
      }
    };
  }
}
