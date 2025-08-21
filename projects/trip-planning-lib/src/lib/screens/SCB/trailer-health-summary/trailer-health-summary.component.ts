import { Component, OnDestroy, OnInit, Input, OnChanges, SimpleChanges, ViewChild, ChangeDetectorRef } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { PlanTripControllerService } from 'api-lib';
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
  // sortFilterArray = ['Sort by vehicle type', 'Sort by Start Date', 'Sort by Start Location'];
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

  // To-Do remove once actual api integration done
  dummyResponse = [
    {
      vin:'WSM000003SV024301',
      registrationNo: 'DU FM 808',
      vehicleHealth: 'Good',
      vehicleCondition: 'OTA updates,DTC',
      timestamp: '18 Aug 2025, 09:30 PM'
    },
    {
      vin:'WSM000003SV024301',
      registrationNo: 'DU FM 808',
      vehicleHealth: 'Critical',
      vehicleCondition: 'OTA updates,DTC',
      timestamp: '18 Aug 2025, 09:30 PM'
    },
    {
      vin:'WSM000003SV024301',
      registrationNo: 'DU FM 808',
      vehicleHealth: 'Attention',
      vehicleCondition: 'OTA updates,DTC',
      timestamp: '18 Aug 2025, 09:30 PM'
    },
    {
      vin:'WSM000003SV024301',
      registrationNo: 'DU FM 808',
      vehicleHealth: 'Good',
      vehicleCondition: 'OTA updates,DTC',
      timestamp: '18 Aug 2025, 09:30 PM'
    },
    {
      vin:'WSM000003SV024301',
      registrationNo: 'DU FM 808',
      vehicleHealth: 'Critical',
      vehicleCondition: 'OTA updates,DTC',
      timestamp: '18 Aug 2025, 09:30 PM'
    },
    {
      vin:'WSM000003SV024301',
      registrationNo: 'DU FM 808',
      vehicleHealth: 'Attention',
      vehicleCondition: 'OTA updates,DTC',
      timestamp: '18 Aug 2025, 09:30 PM'
    },
    {
      vin:'WSM000003SV024301',
      registrationNo: 'DU FM 808',
      vehicleHealth: 'Good',
      vehicleCondition: 'OTA updates,DTC',
      timestamp: '18 Aug 2025, 09:30 PM'
    },
    {
      vin:'WSM000003SV024301',
      registrationNo: 'DU FM 808',
      vehicleHealth: 'Critical',
      vehicleCondition: 'OTA updates,DTC',
      timestamp: '18 Aug 2025, 09:30 PM'
    },
    {
      vin:'WSM000003SV024301',
      registrationNo: 'DU FM 808',
      vehicleHealth: 'Attention',
      vehicleCondition: 'OTA updates,DTC',
      timestamp: '18 Aug 2025, 09:30 PM'
    },
    {
      vin:'WSM000003SV024301',
      registrationNo: 'DU FM 808',
      vehicleHealth: 'Good',
      vehicleCondition: 'OTA updates,DTC',
      timestamp: '18 Aug 2025, 09:30 PM'
    },
    {
      vin:'WSM000003SV024301',
      registrationNo: 'DU FM 808',
      vehicleHealth: 'Critical',
      vehicleCondition: 'OTA updates,DTC',
      timestamp: '18 Aug 2025, 09:30 PM'
    },
    {
      vin:'WSM000003SV024301',
      registrationNo: 'DU FM 808',
      vehicleHealth: 'Attention',
      vehicleCondition: 'OTA updates,DTC',
      timestamp: '18 Aug 2025, 09:30 PM'
    },
  ];

  constructor(
    private planTripControllerService: PlanTripControllerService,
    private route: Router,
    private dialog: MatDialog,
    private intercom: IntercomService,
    private translateService: TranslateService,
    private router: ActivatedRoute,
    private ngxSpinnerService: NgxSpinnerService,
    private changeDetectorRef: ChangeDetectorRef,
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
            this.getVehicleHealthStatus();
            this.generateFilterOptions();
          }
        });
      }
    });
  }

  generateFilterOptions() {
    this.vehicleHealthArray = [
      { name: 'Critical', value: 'Critical', isSelected: false },
      { name: 'Attention', value: 'Attention', isSelected: false },
      { name: 'Good', value: 'Good', isSelected: false },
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
    this.refreshData()
    this.planTripControllerService.getAllPlanTripsBycustomerIdUsingGET(this.selectedCustomerId, 'INPROGRESS', this.selectedVin).subscribe((res) => {
      this.ngxSpinnerService.hide();
      this.rows = this.dummyResponse;
      this.createPagination();
    })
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
      this.rows1 = this.rows.filter((x: any) => x.tripName.toLowerCase().includes(text));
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
    let vinsLength = this.selectedFleet?.vins?.length || 0;
    vinsLength = 10;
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

  getVehicleHealthStatus() {
    this.criticalData = 1;
    this.attentionData = 3;
    this.goodData = 2;
    this.noData = 0;
  }

  onvehicleHealthMenuOpen() {
    this.searchKeyForVehicleHealth = '';
    this.vehicleHealthSelectedCache = JSON.parse(JSON.stringify(this.vehicleHealthArray));
  }

  onvehicleConditionMenuOpen() {
    this.searchKeyForVehicleCondition = '';
    this.vehicleConditionSelectedCache = JSON.parse(JSON.stringify(this.vehicleConditionArray));
  }

  getWidthOfDropdown(elementName) {
    return document.getElementById(elementName).offsetWidth;
  }

  searchvehicleHealth(event) {
    this.searchKeyForVehicleHealth = event;
    if (!this.searchKeyForVehicleHealth || this.searchKeyForVehicleHealth.trim() === '') {
      this.showNoResultsvehicleHealth = false;
      this.resetvehicleHealthSearch();
      return;
    }

    this.showNoResultsvehicleHealth = !this.vehicleHealthArray.some(item =>
      item.name.toLowerCase().includes(this.searchKeyForVehicleHealth.toLowerCase())
    );
  }

  resetvehicleHealthSearch() {
    this.searchKeyForVehicleHealth = '';
    this.showNoResultsvehicleHealth = false;

    this.changeDetectorRef.detectChanges();
  }

  onvehicleHealthCheckboxChange(event, item) {
    let ind = this.vehicleHealthSelectedCache.findIndex(ele => ele.value === item.value);
    this.vehicleHealthSelectedCache[ind].isSelected = event.checked;
  }

  onvehicleConditionCheckboxChange(event, item) {
    let ind = this.vehicleConditionSelectedCache.findIndex(ele => ele.value === item.value);
    this.vehicleConditionSelectedCache[ind].isSelected = event.checked;
  }

}
