import { Component, OnDestroy, OnInit, Input, OnChanges, SimpleChanges, ViewChild, ChangeDetectorRef } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { PlanTripControllerService, VehicleConditionResourceService } from 'api-lib';
import { IntercomService, PaginationComponent, PopupComponent, TOASTER_TYPES } from 'common-lib';
import * as AtlasRest from "azure-maps-rest";
import * as Atlas from "azure-maps-control";
import { Subscription } from 'rxjs';
// import { DeleteRouteConfirmationComponent } from '../../../components/delete-route-confirmation/delete-route-confirmation.component';
declare let FullscreenControl;
import * as utils from '../../../utility'
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'lib-trailer-health-summary',
  templateUrl: './trailer-health-summary.component.html',
  styleUrls: ['./trailer-health-summary.component.scss']
})
export class TrailerHealthSummaryComponent implements OnInit, OnDestroy {

  /*
          // jscpd:ignore-start
        */
  ROUTE_DASHBOARD = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.ROUTE_DASHBOARD';
  SORT_BY_START_DATE = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.SORT_BY_START_DATE';
  SORT_BY_START_LOCATION = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.SORT_BY_START_LOCATION';
  NONE = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.NONE';
  ROUTE_NAME = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.ROUTE_NAME';
  VEHICLES = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.VEHICLES';
  ROUTE_STATUS = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.ROUTE_STATUS';
  START_LOCATION = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.START_LOCATION';
  DESTINATION = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.DESTINATION';
  START_DATE_TIME = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.START_DATE_TIME';
  ACTION = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.ACTION';
  ROUTE_CANCEL_FAILED = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.ROUTE_CANCEL_FAILED';
  ROUTE_CANCEL_FAILED_DUE = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.ROUTE_CANCEL_FAILED_DUE';
  ACCESS_DENIED = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.ACCESS_DENIED';
  NOT_HAVE_PERMISSION = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.NOT_HAVE_PERMISSION';

  @ViewChild('myTable') table: any;
  @Input() selectedVin!: string;
  @Input() selectedVehicleId: any;
  searchText;
  ColumnMode = ColumnMode;
  paginatedRows = [];
  rows = [];
  rows1 = [];
  searchSelectedModel: any;
  @ViewChild('ndgFPg') elPagination: any


  breadcrumb = this.translateService.instant('ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.VEHICLE_HEALTH_STATUS');
  mainContentOptions = {
    tabs: ["Trailer Health Summary"]
  };
  public activeSlide = "Trailer Health Summary";

  // pagination
  CURR_PAGE = 1;
  PAGES = 0;
  selectedPageSize = 10;
  pageSizeOptions = [
    { value: "5" },
    { value: "10" },
    { value: "15" },
    { value: "20" },
    { value: "25" },
  ];
  public allGeofenceMap: Atlas.Map;
  public selectedPickupData;
  public selectedDropData;
  selectedVehicle;

  selectedCustomerSubscription: Subscription;
  selectedCustomerId;
  tripDistance;
  sortFilterArray = [this.SORT_BY_START_DATE, this.SORT_BY_START_LOCATION, this.NONE];
  activeSortBy = '';
  totalTrips: number = 0;
  vehicleId: any;
  selectedFleet: any;
  criticalData = 0;
  attentionData = 0;
  goodData = 0;
  noData = 0;

  searchKeyForVehicleHealth;
  searchKeyForVehicleCondition;
  showNoResultsvehicleHealth = false;
  vehicleHealthArray = [];
  vehicleHealthSelectedCache = [];
  vehicleConditionSelectedCache = [];
  vehicleConditionArray = [];
  vehicleConditionSelectedOption;
  vehicleHealthSelectedOption;


  vehicleHealthStatusObj;
  trailerSummaryDetails = {
    attentionNeeded: 0,
    critical: 0,
    good: 0,
    totalTrailer: 0
  };

  constructor(
    private planTripControllerService: PlanTripControllerService,
    private route: Router,
    private dialog: MatDialog,
    private intercom: IntercomService,
    private translateService: TranslateService,
    private router: ActivatedRoute,
    private ngxSpinnerService: NgxSpinnerService,
    private changeDetectorRef: ChangeDetectorRef,
    private vehicleConditionResourceService: VehicleConditionResourceService
  ) { }

  ngOnDestroy(): void {
    this.selectedCustomerSubscription?.unsubscribe();
  }

  ngOnInit(): void {
    // this.activeSlide = this.ROUTE_DASHBOARD;
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data?.customerId
      if (this.selectedCustomerId) {
        this.router.params.subscribe(params => {
          if (params) {
            this.selectedVehicle = this.selectedVin;
            this.vehicleId = this.selectedVehicleId;
            this.ngxSpinnerService.show();
            this.getAllTrips();
            this.getTrailerSummaryDetails();
            this.generateFilterOptions();
          }
        });
      }
    });
  }

  generateFilterOptions() {
    this.vehicleHealthArray = [
      { name: 'Critical', value: 'critical', isSelected: false },
      { name: 'Attention', value: 'attention', isSelected: false },
      { name: 'Good', value: 'good', isSelected: false },
    ];

    this.vehicleConditionArray = [
      { name: 'OTA Updates', value: 'OTA Updates', isSelected: false },
      { name: 'DTC', value: 'DTC', isSelected: false },
      { name: 'Washing Need', value: 'Washing Need', isSelected: false },
      { name: 'Low Voltage', value: 'Low Voltage', isSelected: false }
    ];
  }


  ngOnChanges(changes: SimpleChanges): void {
    this.selectedVehicle = this.selectedVin;
    this.vehicleId = this.selectedVehicleId;
    this.ngxSpinnerService.show();
    this.getAllTrips();
  }

  createArrayForTable() {
    this.rows.forEach(ele => {
      ele['destination'] = ele.destPlaces[ele.destPlaces.length - 1];
      ele['location'] = ele.srcPlace.location;
    })
  }


  createPagination() {
    if (this.rows.length) {
      this.paginatedRows = PaginationComponent.processPages(this.rows, this.PAGES, this.selectedPageSize)
      this.PAGES = this.paginatedRows.length;
      this.CURR_PAGE = 1;
    } else {
      this.paginatedRows = [[]];
      this.PAGES = this.paginatedRows.length;
      this.CURR_PAGE = 1;
    }
  }

  refreshData() {
    this.rows = [];
    this.createPagination();
  }

  getAllTrips() {
    const vehicleHealthOptionToSend = this.vehicleHealthSelectedOption && this.vehicleHealthSelectedOption.length > 0 ? this.vehicleHealthSelectedOption : null;

    const vehicleConditionOptionToSend = this.vehicleConditionSelectedOption && this.vehicleConditionSelectedOption.length > 0 ? this.vehicleConditionSelectedOption : null;

    this.vehicleConditionResourceService
      .getAllTrailersUsingGET(
        this.selectedCustomerId,
        vehicleConditionOptionToSend,
        null,
        vehicleHealthOptionToSend
      ).subscribe((resp: any) => {
        this.vehicleHealthStatusObj = resp;
        this.ngxSpinnerService.hide();
        this.rows = this.vehicleHealthStatusObj.content;
        this.createPagination();
      }, (err) => {
        this.ngxSpinnerService.hide();
        console.error(err);
      });
  }

  getTrailerSummaryDetails() {
    this.vehicleConditionResourceService.getDeviceStatusSummaryUsingGET(this.selectedCustomerId).subscribe((resp: any) => {
      this.trailerSummaryDetails = resp;
    }, (err) => {
      console.error(err);
    });
  }

  afterSelectingPageSize(event) {
    this.selectedPageSize = event.value;
    this.resetSelection();
    this.createPagination();
  }

  resetSelection() {
    const currentPageRows = this.paginatedRows[this.CURR_PAGE - 1];
    currentPageRows.forEach(row => {
      row.isSelected = false;
    });
  }

  afterPageSelected(page: any) {
    this.CURR_PAGE = page;
  }

  onDetailToggle(event) {
  }

  onCreateTripClick() {
    this.route.navigateByUrl('/screens/driver-mgmt/assign-trip');
  }

  getColorClass(value) {
    switch (value) {
      case 'Good': {
        return 'color-green';
      }
      case 'Attention': {
        return 'color-yellow'
      }
      case 'Critical': {
        return 'color-red'
      }
    }
  }

  public onDeleteClick(row) {
  }

  updateSearchModel($event: string) {
    const text = $event.toLowerCase();
    if (text) {
      this.rows1 = this.rows.filter((x: any) => x.vin.toLowerCase().includes(text));
      this.paginatedRows = PaginationComponent.processPages(this.rows1, 0, this.selectedPageSize);
      this.PAGES = this.paginatedRows.length;
      this.CURR_PAGE = 1;

      this.totalTrips = this.rows1.length; // Update total trips based on filtered results

      if (this.rows1.length === 0) {
        this.paginatedRows = [[]];
      }
    } else {
      this.rows1 = this.rows;
      this.createPagination();

      this.totalTrips = this.rows.length; // Reset to total number of trips
    }

    this.activeSortBy = '';

    if (this.elPagination) {
      this.elPagination.resetPage();
    }
  }


  afterTabSelected(tab) {
    this.activeSlide = tab;
  }

  filterClickHandle(e) {
    this.activeSortBy = e;
    // 'Sort by vehicle type', 'Sort by Start Date', 'Sort by Start Location', 'None'
    let key = '';
    if (this.activeSortBy === 'Sort by vehicle type') {
      key = 'vehicleType';
    } else if (this.activeSortBy === this.SORT_BY_START_DATE) {
      key = "tripStartTime";
    } else if (this.activeSortBy === this.SORT_BY_START_LOCATION) {
      key = "location";
    } else if (this.activeSortBy === this.NONE) {
      // this.getAllTrips();
      this.paginatedRows = PaginationComponent.processPages(this.rows, this.PAGES, this.selectedPageSize);
      this.rows1 = [this.rows];
      this.PAGES = this.paginatedRows.length;
      this.CURR_PAGE = 1;
      this.searchSelectedModel = '';
      return false;
    }

    let sortArr = [];
    sortArr = [...this.rows];

    utils.sortAscTable(sortArr, key);

    this.paginatedRows = PaginationComponent.processPages(sortArr, this.PAGES, this.selectedPageSize);
    this.rows1 = [...sortArr];
    this.PAGES = this.paginatedRows.length;
    this.CURR_PAGE = 1;
    // this.updateSearchModel(this.searchSelectedModel)
    this.searchSelectedModel = '';

  }

  getPercent(type: number, returnType?: string): string | number {
    let vinsLength = this.trailerSummaryDetails?.totalTrailer | 0;
    let percent = 0;

    if (vinsLength > 0 && type != null) {
      percent = (type / vinsLength) * 100;
    }

    if (returnType === 'per') {
      // Return percentage formatted as a string with 2 decimal places
      return percent.toFixed(2) + '%';
    } else {
      // Return percentage as a number with 2 decimal places
      return parseFloat(percent.toFixed(2));
    }
  }

  backToDashboard() {
    this.route.navigateByUrl('/screens/fleet-mgmt/fleet-overview');
  }

  onvehicleHealthMenuOpen() {
    // this.searchKeyForVehicleHealth = '';
    // this.vehicleHealthSelectedCache = JSON.parse(JSON.stringify(this.vehicleHealthArray));
  }

  onvehicleConditionMenuOpen() {
    // this.searchKeyForVehicleCondition = '';
    // this.vehicleConditionSelectedCache = JSON.parse(JSON.stringify(this.vehicleConditionArray));
  }

  getWidthOfDropdown(elementName) {
    return document.getElementById(elementName).offsetWidth;
  }

  resetvehicleHealthSearch() {
    this.searchKeyForVehicleHealth = '';
    this.showNoResultsvehicleHealth = false;

    this.changeDetectorRef.detectChanges();
  }

  getFilterArray(checkboxList: any[], isUpperCase: boolean = false) {
    return checkboxList
      .filter(item => item.isSelected)
      .map(item => isUpperCase ? (item.value).toUpperCase() : item.value);
  }

  onvehicleHealthCheckboxChange(event: any, item: any) {
    let ind = this.vehicleHealthArray.findIndex(ele => ele.value === item.value);
    if (ind !== -1) {
      this.vehicleHealthArray[ind].isSelected = event.checked;
    }
    this.vehicleHealthSelectedOption = this.getFilterArray(this.vehicleHealthArray, true);
    this.getAllTrips();
  }

  onvehicleConditionCheckboxChange(event, item) {
    let ind = this.vehicleConditionArray.findIndex(ele => ele.value === item.value);
    if (ind !== -1) {
      this.vehicleConditionArray[ind].isSelected = event.checked;
    }
    this.vehicleConditionSelectedOption = [...this.getFilterArray(this.vehicleConditionArray, false)];
    this.getAllTrips();
  }

  onVinClick(row) {
    this.route.navigate(['/screens/vehicle-mgmt/vehicle-monitoring'], {
      queryParams: {
        vin: row.vin
      }
    });
  }

}
