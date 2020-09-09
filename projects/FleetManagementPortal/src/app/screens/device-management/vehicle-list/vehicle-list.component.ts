import { Component, OnInit, ViewChild, OnDestroy, ElementRef, AfterViewChecked } from '@angular/core';
import { ColumnMode, SelectionType, DatatableComponent } from '@swimlane/ngx-datatable';
import { VehicleResourceService, TblVehicle, AssetSummaryResourceService } from 'api-lib';
import { Subscription } from 'rxjs';
import { ErrorHandlingService, SnackBarService, Page, CryptoServiceService } from 'common-lib';
import { Router } from '@angular/router';

@Component({
  selector: 'app-vehicle-list',
  templateUrl: './vehicle-list.component.html',
  styleUrls: ['./vehicle-list.component.scss']
})
export class VehicleListComponent implements OnInit, OnDestroy, AfterViewChecked {
  page = new Page();
  temp = [];
  rows: TblVehicle[] = [];
  selected = [];
  ColumnMode = ColumnMode;
  SelectionType = SelectionType;
  isLoading = false;
  vehicleListSubscription: Subscription;
  noVehiclesAvailable = false;
  isMultipleVehicleSelection = false;
  currentSortProperty = '';
  currentSortDirection = '';
  @ViewChild(DatatableComponent, { static: false }) table: DatatableComponent;
  selectAllOnPage = [];
  @ViewChild('wrapper', { static: true }) wrapper: ElementRef;
  lastWrapperWidth = 0;
  // Paginator Input
  pageSizeOptions: number[] = [5, 10, 25, 50];
  activeVehiclesCount: any = 0;
  inactiveVehiclesCount: any = 0;
  offlineVehiclesCount: any = 0;
  theme: any;

  /**
   * Triggered resize event to fill the empty space on right side of table. i.e. resize table to take available space on sidebar toggle.
   */
  ngAfterViewChecked() {
    if (this.wrapper.nativeElement.clientWidth !== this.lastWrapperWidth) {
      this.lastWrapperWidth = this.wrapper.nativeElement.clientWidth;
      setTimeout(() => {
        window.dispatchEvent(new Event('resize'));
      });
    }
  }

  constructor(private vehicleResourceService: VehicleResourceService, public snackBarService: SnackBarService,
              private errorHandlingService: ErrorHandlingService, private router: Router,
              private cryptoService: CryptoServiceService, private assetSummaryResourceService: AssetSummaryResourceService) {
    this.theme = cryptoService.decryptData(localStorage.getItem('config')).theme;

    // initialized page parameters to some default values
    this.page.page = 0;
    this.page.size = 5;
    this.page.totalElements = 10;
  }

  ngOnInit() {
    this.setPage({ offset: 0 }); // function call to get the table data
    this.getVehicleStatesCount();
  }

  /**
   * Pages event captured from lib-custom-paginater from common library
   * @param event
   */
  pageEvent(event) {
    this.page.page = event.pageIndex;
    this.page.size = event.pageSize;
    this.setPage({ offset: this.page.page });
  }
  /**
   * Populate the table with new data based on the page number
   * @param page The page to select
   */
  setPage(pageInfo) {
    this.page.page = pageInfo.offset;
    if (this.currentSortProperty !== '' && this.currentSortDirection !== '') {
      this.getVehicles([this.currentSortProperty, this.currentSortDirection]); // function call with sorting parameters
    } else {
      this.getVehicles(['asc']);
    }
  }

  /**
   * Gets vehicle list
   * @param sort 
   */
  getVehicles(sort: string[]) {
    this.isLoading = true;
    this.vehicleListSubscription = this.vehicleResourceService.getAllVehiclesUsingGET(this.page.page, this.page.size, sort, 'response')
      .subscribe((response) => {
        const responseData = response.body;
        if (responseData && (responseData.length > 0)) {
          // fetch the X-Total-Count header from response headers since we don't get this total record count in response body
          if (response.headers.get('X-Total-Count')) {
            this.page.totalElements = +response.headers.get('X-Total-Count');
          } else {
            this.page.totalElements = 50; // fallback count
          }
          // cache our list
          this.temp = [...responseData]; // populated temp array for search functionality
          this.rows = responseData;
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
  }
  /**
   * Gets id for rowIdentity
   * @param row specifies each row in table
   */
  getId(row) {
      return row.vehicleId;
  }
  /**
   * Determines whether checkbox is checked
   */
  onSelect({ selected }) {
    // Make sure we are no longer selecting all
    this.selectAllOnPage[this.page.page] = false;

    // empty the selected array and fill with new selection
    this.selected.splice(0, this.selected.length);
    this.selected.push(...selected);
    // check whether more than 1 row is checked and enable the batch processing tasks
    if (this.selected.length > 1) {
      this.isMultipleVehicleSelection = true;
    } else {
      this.isMultipleVehicleSelection = false;
    }
  }
  /**
   * Navigates to location tracking page on click of specific location icon in particular row
   * @param row 
   */
  navigateToMaps(row: any) {
    if (row.registrationNo !== null) {
      const vehicleIds = [row.vehicleId.toString()];
      const regNos = [row.registrationNo.toString()];
      const vinNos = [row.vin.toString()];
      const isActive = [row.isActive];
      // this.router.navigate(['screens/device-management/vehicle-tracking'], { queryParams: { vehicleIds, regNos, vinNos, isActive } });
      this.router.navigate(['screens/device-management/vehicle-tracking'], { state: {data : { vehicleIds, regNos, vinNos, isActive } }});
    } else {
      this.snackBarService.openSnackBar('Vehicle Registration Number not available', 'error');
    }
  }
  /**
   * Navigates to location tracking page when multiple checkboxes are clicked
   */
  navigateToMapsOnCheckboxClick() {
    if (this.selected.length === 0) {
      this.snackBarService.openSnackBar('Please select vehicles', 'error');
      return;
    }
    const selectedVehicleIds = [];
    const selectedVehicleRegNos = [];
    const selectedVehicleVinNos = [];
    const selectedIsActiveStatus = [];
    this.selected.forEach((element) => {
      if (element.registrationNo !== null) {
        selectedVehicleIds.push(element.vehicleId.toString());
        selectedVehicleRegNos.push(element.registrationNo.toString());
        selectedVehicleVinNos.push(element.vin.toString());
        selectedIsActiveStatus.push(element.isActive);
      }
    });
    if (selectedVehicleRegNos.length !== 0) {
      const vehicleIds = selectedVehicleIds;
      const regNos = selectedVehicleRegNos;
      const vinNos = selectedVehicleVinNos;
      const isActive = selectedIsActiveStatus;
      // this.router.navigate(['screens/device-management/vehicle-tracking'], { queryParams: { vehicleIds, regNos, vinNos, isActive } });
      this.router.navigate(['screens/device-management/vehicle-tracking'], { state: {data : { vehicleIds, regNos, vinNos, isActive } }});
    } else {
      this.snackBarService.openSnackBar('Vehicle Registration Numbers not available', 'error');
    }
  }
  /**
   * Function for filtering the search value
   */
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
  /**
   * Function called when sort button clicked
   * @param event 
   */
  onSort(event) {
    // Make sure we are no longer selecting all
    this.selectAllOnPage[this.page.page] = false;

    const sort = event.sorts[0];
    this.currentSortProperty = sort.prop;
    this.currentSortDirection = sort.dir;
    // to keep the current page selected after sorting
    this.table.bodyComponent.updateOffsetY(this.page.page);
    this.table.offset = this.page.page;
    // get vehicles with new sort parameters
    this.getVehicles([this.currentSortProperty, this.currentSortDirection]);
  }
  /**
   * Function call when checkbox in the table header is selected i.e. selected all the records on current page
   * @param event
   */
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

    if (this.selected.length > 1) {
      this.isMultipleVehicleSelection = true;
    } else {
      this.isMultipleVehicleSelection = false;
    }
  }
  /**
   * Toggles expand row
   * @param row 
   */
  toggleExpandRow(row) {
    this.table.rowDetail.toggleExpandRow(row);
  }
  /**
   * Determines whether detail toggle on
   * @param event 
   */
  onDetailToggle(event) {
    // console.log('Detail Toggled', event);
  }

  getVehicleStatesCount() {
    this.getVehicleStatesCountFromApi();
    const vehicleStatesCount = this.cryptoService.decryptData(localStorage.getItem('vehicleStatesCount'));
    if (vehicleStatesCount) {
      this.activeVehiclesCount = vehicleStatesCount.activeCount;
      this.inactiveVehiclesCount = vehicleStatesCount.inactiveCount;
      this.offlineVehiclesCount = vehicleStatesCount.offlineCount;
    }
  }

  getVehicleStatesCountFromApi() {
    this.assetSummaryResourceService.getAssetSummaryUsingGET().subscribe((data) => {
      this.offlineVehiclesCount = data.filter(item => item.offline === true).length;
      this.activeVehiclesCount = data.filter(item => item.vehicleInfo.isActive === true).length;
      this.inactiveVehiclesCount = data.filter(item => item.vehicleInfo.isActive === false).length;
    });
  }

  onActivate(event) {
    if (event.type === 'click' && event.cellIndex !== 0 && event.cellIndex !== 8) {
      if (event.row.vehicleId) {
        const vehicleId = event.row.vehicleId;
        this.router.navigate(['screens/device-management/vehicle-profile/'], { queryParams: { vehicleId } });
      }
    }
  }
}
