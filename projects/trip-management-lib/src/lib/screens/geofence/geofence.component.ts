import { AfterViewInit, ChangeDetectionStrategy, Component, Input, OnDestroy, OnInit, ViewChild, ViewChildren } from '@angular/core';
import { Router } from '@angular/router';
import {  IntercomService, MenuService, PaginationComponent, TOASTER_TYPES, UserAuthority, UserPermissionService } from 'common-lib';
import Atlas from 'azure-maps-control';
import { MatSidenav } from '@angular/material/sidenav';
import { MatDialog } from '@angular/material/dialog';
import { UntypedFormBuilder, UntypedFormGroup, UntypedFormControl, Validators, FormGroup } from '@angular/forms';
import { ErrorHandlingService, PopupComponent } from 'common-lib';
import { DeviceControllerService, VehicleResourceService, GeofenceConfigControllerService, TblViolationDetailsResourceService, TblViolationDetailsControllerService, TblScheduleControllerService, TblViolationReportControllerService, GeofenceAssetMappingControllerService, GeofenceAssetMapppingReqDTO, UserResourceService, GeofenceUserMappingControllerService, GeofenceReportGeneratorControllerService } from 'api-lib';

import { Utility } from '../../utility';
import { GeofenceUserMappingReqDTO } from 'api-lib/model/geofenceUserMappingReqDTO';
import { DeleteAssetMappingsReqDTO } from 'api-lib/model/deleteAssetMappingsReqDTO';
import { Subscription } from 'rxjs';
import { TranslateService } from '@ngx-translate/core';
import moment from 'moment-timezone';
import * as _ from 'lodash';
import { NgxSpinnerService } from 'ngx-spinner';
// declare var require: any
// const moment = require('moment-timezone');

export interface PeriodicElement {
  reportName: string;
  generatedOn: string;
  sms: string;
  email: string;
  notification: string;
  download: string
}

const VIOLATION_DATA: PeriodicElement[] = [
  { reportName: 'Report Name 1', generatedOn: 'Apr 20, 2022, 12:30:00', sms: '', email: '', notification: '', download: '' },
  { reportName: 'Report Name 2', generatedOn: 'Apr 20, 2022, 12:30:00', sms: '', email: '', notification: '', download: '' },
  { reportName: 'Report Name 3', generatedOn: 'Apr 20, 2022, 12:30:00', sms: '', email: '', notification: '', download: '' },
  { reportName: 'Report Name 4', generatedOn: 'Apr 20, 2022, 12:30:00', sms: '', email: '', notification: '', download: '' },
  { reportName: 'Report Name 5', generatedOn: 'Apr 20, 2022, 12:30:00', sms: '', email: '', notification: '', download: '' },
];

export interface ScheduleElement {
  name: string;
  frequency: string;
  sendTo: string;
  scheduleOn: string;
}

const SCHEDULE_DATA: ScheduleElement[] = [
  { name: 'Report Name 1', frequency: 'Daily', sendTo: 'ganesh.borse@kpit.com', scheduleOn: 'Apr 20, 2022, 12:30:00' },
  { name: 'Report Name 2', frequency: 'Weekly', sendTo: 'ganesh.borse@kpit.com', scheduleOn: 'Apr 20, 2022, 12:30:00' },
  { name: 'Report Name 3', frequency: 'Monthly', sendTo: 'ganesh.borse@kpit.com', scheduleOn: 'Apr 20, 2022, 12:30:00' },
  { name: 'Report Name 4', frequency: 'Custom', sendTo: 'ganesh.borse@kpit.com', scheduleOn: 'Apr 20, 2022, 12:30:00' },
];

declare let FullscreenControl;
@Component({
  selector: 'lib-geofence',
  templateUrl: './geofence.component.html',
  styleUrls: ['./geofence.component.scss'],
  changeDetection: ChangeDetectionStrategy.Default
})
export class GeofenceComponent implements OnInit, OnDestroy,AfterViewInit {
 
  GEOFENCE_DETAILS = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.GEOFENCE_DETAILS';
  VIOLATION_REPORT = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.VIOLATION_REPORT';
  GEOFENCE_FETCH_FAILED = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.GEOFENCE_FETCH_FAILED';
  GEOFENCE_FETCH_FAILED_DUE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.GEOFENCE_FETCH_FAILED_DUE';
  ACCESS_DENIED = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.ACCESS_DENIED';
  NOT_HAVE_PERMISSION = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.NOT_HAVE_PERMISSION';
  INVALID_DATE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.INVALID_DATE';
  SELECT_VALID_DATE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.SELECT_VALID_DATE';
  PAST_DATE_SELECTED = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.PAST_DATE_SELECTED';
  PLEASE_WAIT = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.PLEASE_WAIT';
  GEO_DELETION_PROGRESS = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.GEO_DELETION_PROGRESS';
  SUCCESS = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.SUCCESS';
  GEO_DELETED_SUCCESS = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.GEO_DELETED_SUCCESS';
  GEO_DELETION_FAILED = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.GEO_DELETION_FAILED';
  GEO_DELETION_FAILED_DUE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.GEO_DELETION_FAILED_DUE';
  GEO_UPDATION_PROGRESS = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.EDIT_GEOFENCE.GEO_UPDATION_PROGRESS';
  GEO_UPDATED_SUCCESS = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.EDIT_GEOFENCE.GEO_UPDATED_SUCCESS';
  ADDING_NEW_SCHEDULE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.ADDING_NEW_SCHEDULE';
  SCHEDULE_ADDED_SUCCESS = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.SCHEDULE_ADDED_SUCCESS';
  SCHEDULE_CREATION_FAILED = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.SCHEDULE_CREATION_FAILED';
  SCHEDULE_CREATION_FAILED_DUE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.SCHEDULE_CREATION_FAILED_DUE';
  GEOFENCE_ERROR = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEOFENCE_ERROR';
  GEO_ID_MISSING = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEO_ID_MISSING';
  FILL_INFO_FOR = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.FILL_INFO_FOR';
  SELECT_FREQUENCY = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SELECT_FREQUENCY';
  SELECT_END = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SELECT_END';
  SELECT_START = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SELECT_START';
  FILL_DURATION_HRS = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.FILL_DURATION_HRS';
  SELECT_TIMEZONE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SELECT_TIMEZONE';
  FILL_INFO_FOR_RECIPIENTS = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.FILL_INFO_FOR_RECIPIENTS';
  FILL_MISSING_DETAILS = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.FILL_MISSING_DETAILS';
  FORM_VALIDATION_FAILED = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.FORM_VALIDATION_FAILED';
  ENTER_VALID_DATA = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.ENTER_VALID_DATA';
  SELECT_ASSET = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SELECT_ASSET';
  GEO_UNMAP_PROGRESS = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEO_UNMAP_PROGRESS';
  GEO_UNMAP_SUCCESS = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEO_UNMAP_SUCCESS';
  GEO_UNMAP_FAILED = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEO_UNMAP_FAILED';
  GEO_UNMAP_FAILED_DUE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEO_UNMAP_FAILED_DUE';
  MAP_ASSET_TO_GEOFENCE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.MAP_ASSET_TO_GEOFENCE';
  ASSET_MAPPED = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.ASSET_MAPPED';
  GEO_ASSET_MAP_FAILED = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEO_ASSET_MAP_FAILED';
  GEO_ASSET_MAP_FAILED_DUE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEO_ASSET_MAP_FAILED_DUE';
  USER_TO_GEO = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.USER_TO_GEO';
  MAPPED_TO_GEOFENCE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.MAPPED_TO_GEOFENCE';
  GEO_USER_MAP_FAILED = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEO_USER_MAP_FAILED';
  GEO_USER_MAP_FAILED_DUE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEO_USER_MAP_FAILED_DUE';
  REPORT_NOT_FOUND = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.REPORT_NOT_FOUND';
  TRY_AGAIN = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.TRY_AGAIN';
  DO_U_WANT = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.DO_U_WANT';
  GEOFENCE_CONFIRMATION = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.EDIT_GEOFENCE.GEOFENCE_CONFIRMATION';
  VIOLATIONS = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.VIOLATIONS';
  SCHEDULE_REPORTS = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.SCHEDULE_REPORTS';
  ADD_NEW_SCHEDULE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.ADD_NEW_SCHEDULE';
  NEW_GEOFENCE_BUTTON = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.NEW_GEOFENCE_BUTTON';
  MAPPED_VEHICLES = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.MAPPED_VEHICLES';
  MAPPED_DEVICES = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.MAPPED_DEVICES';
  MAP_MORE_VEHICLES = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.MAP_MORE_VEHICLES';
  MAP_MORE_DEVICES = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.MAP_MORE_DEVICES';
  GEOFENCE_NAME = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEOFENCE_NAME';
  LATITUDE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.LATITUDE';
  LONGITUDE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.LONGITUDE'
  VEHICLE_LOADING_FAILED = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.VEHICLE_LOADING_FAILED';
  VEHICLE_LOADING_FAILED_DUE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.VEHICLE_LOADING_FAILED_DUE';

  geofence_Name: any;
  scheduleFormGroup: UntypedFormGroup;
  dataSource = VIOLATION_DATA;
  createdBy = ''
  // scheduleDataSource = SCHEDULE_DATA;

  displayedColumns: string[] = ['reportName', 'generatedOn', 'sms', 'email', 'notification', 'download'];
  scheduleDesplayedColumns: string[] = ['name', 'frequency', 'sendTo', 'scheduleOn'];
  searchCommand: any;
  showPrevious = false;
  searchFile: string;
  searchResult: string;
  defaultMapZoom = 2;
  //calendar parameters
  @Input('show') showCal = false;
  @ViewChild('toDateTime') toDateTimeEl: any;
  @ViewChild('fromDateTime') fromDateTimeEl: any;
  @ViewChild('dgnDays') elDays: any;
  //Add New Schedule form
  @ViewChild('dgnFrequency') elFrequency: any;
  isCompValid: boolean = false;
  fromDate: any;
  toDate: any;
  showCal2 = false;
  frequencyOptions = [
    {
      type: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.DAILY'
    },
    {
      type: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.WEEKLY'
    },
    {
      type: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.MONTHLY'
    },
    {
      type: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.CUSTOM'
    }
  ];
  selectedFrequencyOption: string;
  smsAlertSelected: boolean = false;
  timezoneOptions = [];
  selectedTimezoneOption: string;
  listOptions = {
    sortKeys: ['geofenceName', 'violationCount'],
    sortLabels: ['ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.GEOFENCE_NAME', 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.VIOLATIONS_COUNT'],
    list: [],
    onSelectItem: this.onSelectItem.bind(this),
    onDeleteItem: this.onGeofenceDelete.bind(this),
    showDelete: true,
    paginationEnabled: true
  };
  daysOptions = [
    {
      days: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.LAST_FIVE_DAYS',
      count: 5
    },
    {
      days: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.LAST_TEN_DAYS',
      count: 10
    },
    {
      days: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.LAST_FIFTEEN_DAYS',
      count: 15
    },
  ];
  selectedDaysOption = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.LAST_FIFTEEN_DAYS'

  filteredFileData = [
    { 'vehicleId': '1', 'geofenceName': '1', 'reportedOn': '1', 'alertType': '1' }
  ]

  ViewPreviousColumns = ['assetId', 'assetType', 'geofenceId', 'geofenceName', 'violatedAt', 'violationType']
  selectColsForFile = [{
    name: "Asset Id",
    value: "assetId",
    selected: false
  },
  {
    name: "Asset Type",
    value: "assetType",
    selected: true
  },
  {
    name: "Geofence Id",
    value: "geofenceId",
    selected: true
  },
  {
    name: "Geofence Name",
    value: "geofenceName",
    selected: true
  },
  {
    name: "Reported On",
    value: "violatedAt",
    selected: true
  },
  {
    name: "Alert Type",
    value: "violationType",
    selected: true
  }
  ]
  geoFenceList = [];
  allgeofenceList = [];

  voilationGraphData = [[
    {
      "name": "May 5, 2023",
      "value": "2"
    },
    {
      "name": "May 6, 2023",
      "value": "4"
    },
    {
      "name": "May 7, 2023",
      "value": "5"
    },
    {
      "name": "May 8, 2023",
      "value": "1"
    }],
  [
    {
      "name": "Apr 30, 2023",
      "value": "5"
    },
    {
      "name": "May 1, 2023",
      "value": "6"
    },
    {
      "name": "May 6, 2023",
      "value": "8"
    },
    {
      "name": "May 7, 2023",
      "value": "2"
    }],
  [
    {
      "name": "May 5, 2023",
      "value": "2"
    },
    {
      "name": "May 6, 2023",
      "value": "11"
    },
    {
      "name": "May 7, 2023",
      "value": "6"
    },
    {
      "name": "May 8, 2023",
      "value": "8"
    }]
  ];

  activeSlide: string = this.GEOFENCE_DETAILS;
  activeScheduleSlide: string = this.SCHEDULE_REPORTS;

  tabs: string[] = [this.GEOFENCE_DETAILS, this.VIOLATION_REPORT];
  scheduleTabs: string[] = [this.SCHEDULE_REPORTS, this.ADD_NEW_SCHEDULE];
  selectedGeofence: any = {};

  mainContentOptions = {
    createBtn: 'New Geofence',
    tabs: [this.GEOFENCE_DETAILS, this.VIOLATION_REPORT],
    permissions:[UserAuthority.GEOFENCE.CREATE_GEOFENCE_CONFIG],
  };
  scheduleContentOptions = {
    tabs: [this.SCHEDULE_REPORTS, this.ADD_NEW_SCHEDULE],
  };
  geoFenceMap: Atlas.Map;
  violationMap: Atlas.Map;
  allgeofenceMap: any;
  rows: { latitude: number; longitude: number; }[];

  single: any[] = [
    {
      "name": "VIN00122341",
      "series": [
        {
          "name": "5",
          "value": "2"
        },
        {
          "name": "6",
          "value": "4"
        },
        {
          "name": "7",
          "value": "5"
        },
        {
          "name": "8",
          "value": "1"
        }
      ],
    }
  ];
  violationGraphData = [];
  violationBarGraphData = [];
  showBarChart = true;
  public view: any[] = [700, 400];
  public showXAxis = true;
  public showYAxis = true;
  public gradient = false;
  public showLegend = true;
  public showXAxisLabel = true;
  public xAxisLabel = "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.DAYS";
  public showYAxisLabel = true;
  public yAxisLabel = "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.VIOLATIONS";
  public graphDataChart: any[];
  public colorScheme = {
    domain: ['rgb(18,122, 202, 0.4)']
  };
  private mapLoadingAttempts = 0;
  private readonly MAX_LOADING_ATTEMPTS = 3;
  private mapInitializationTimeout: any;
  geoFenceDataSource: Atlas.source.DataSource;
  geoFenceLayer: Atlas.layer.PolygonLayer;
  geofenceDataSource: Atlas.source.DataSource;
  geofenceLayer: Atlas.layer.PolygonLayer;
  map: any;
  selectedCustomer: any;
  sortType = [];
  devices: any[];
  vehicles: any[];
  violations = [];
  isActive: boolean = true;
  selectedDevicesView: any[];
  selectedDeviceList: any[];
  selectedVehicleList: any[];
  dataCols = ['operationalStatus', 'activeFaults'];
  sortOptions = [
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_OPERATIONAL_STATUS',
      value: 'operationalStatus'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_FAULT_STATUS',
      value: 'faultStatus'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_AGENCY_NAME',
      value: 'agencyName'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_OPERATOR_NAME',
      value: 'operatorName'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_FACILITY_NAME',
      value: 'facilityName'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_BUS_ID',
      value: 'vehicleId'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DEVICE_POSITION',
      value: 'position'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_ASCENDING',
      value: 'title'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DESCENDING',
      value: 'title'
    }
  ];
  searchDevice: any;
  selectedVehicleView: any[];
  vehicleCols = ['vin'];
  searchVehicle: any;
  vehicleSortOptions = [
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_ASCENDING',
      value: 'chassisNo'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DESCENDING',
      value: 'chassisNo'
    }
  ];
  geofence_Id: any;
  mapCenterLat: any;
  mapCenterLng: any;
  shapeType: string;
  geofenceUsers = [];
  noDataFound: boolean = false;
  scheduleReports = [];
  filteredScheduleReports: any[];
  violationReportSummary: any[];
  violationReports: any[];
  currentActiveTabIndex: number = 0;
  activeTab: any;
  vehicleTabs = [this.MAPPED_VEHICLES, this.MAP_MORE_VEHICLES]
  DeviceTabs = [this.MAPPED_DEVICES, this.MAP_MORE_DEVICES]
  selectedVehicles: any = [];
  selectedAssetTypeOption: string;
  selectedDevices: any = [];
  selectedFilterTypeOption: string;
  filteredDevices = [];
  filteredVehicles = [];
  filteredUnmappedVehicles = [];
  assetIds: any;
  usersList: any[] = [];
  selectedUser: any;
  userId: number[];
  filteredUsers = [];
  showDropdown = false;
  searchQuery: string = '';
  filteredUsersList: any[] = [];
  displayViolationMap = false;
  authorities = [];
  editGeofencePermission:string = UserAuthority.GEOFENCE.UPDATE_GEOFENCE_CONFIG;
  createGeofencePermission:string = UserAuthority.GEOFENCE.CREATE_GEOFENCE_CONFIG;
  deletePermission:string = UserAuthority.GEOFENCE.DELETE_GEOFENCE_CONFIG;
  selectedCustomerSubscription: Subscription;
  selectedCustomerId;
  isDelete = false;
  isCreate = false;
  isEdit = false;

  // ---------------- Variables for Vehicle asset ----------------
  geofenceAssignedVehicleCount;
  totalVehicleCountForGeofence;
  mappedVehiclesForGeo = [];
  mappedVehiclesForGeoBackupVariable = [];
  paginatedMappedVehiclesForGeo = [[]];
  mappedVehiclesForGeoVins = [];
  unMappedVehiclesForGeo = [];
  unMappedVehiclesForGeoBackupVariable = [];
  paginatedUnMappedVehiclesForGeo = [];
  allVehiclesList: any = [];
  listOfVehiclesForUnMapping = [];
  listOfVehiclesForMapping = [];

  pageSizeOptionsForMapped = [
    { value: "10" },
    { value: "15" },
    { value: "20" },
    { value: "30" },
    { value: "50" },
  ];
  selectedPageSizeForMapped = 15;
  PAGES_MAPPED=0;
  CURR_PAGE_MAPPED = 1;

  pageSizeOptionsForUnMapped = [
    { value: "10" },
    { value: "15" },
    { value: "20" },
    { value: "30" },
    { value: "50" },
  ];
  selectedPageSizeForUnMapped = 15;
  PAGES_UNMAPPED=0;
  CURR_PAGE_UNMAPPED = 1;
  @ViewChild('snav3') public vehicleSideNav : MatSidenav;
  @ViewChild('sortByForMapped') public sortByForMapped : any;
  @ViewChild('sortByForUnMapped') public sortByForUnMapped : any;

  vehicleSortByForMapped = "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.SORT_BY"
  vehicleSortByForUnMapped = "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.SORT_BY"

  searchVehicleForMapped;
  searchVehicleForUnMapped;

  // geofence-list changes
  TOTAL_GEO_PAGE_MAPPED = 0;
  SELECTED_GEO_PAGE = 1;
  geofenceSearchText;
  private debounceGeofenceSearchFun = _.debounce(() => this.getAllGeofences(true), 1000, true);


  constructor(
    private router: Router,
    private intercom: IntercomService,
    private _formBuilder: UntypedFormBuilder,
    private dialog: MatDialog,
    private deviceController: DeviceControllerService,
    public vehicleResourceService: VehicleResourceService,
    private geofenceConfigControllerService: GeofenceConfigControllerService,
    private violationTypeDetailsService: TblViolationDetailsResourceService,
    private violationDetailsControllerService: TblViolationDetailsControllerService,
    private scheduleControllerService: TblScheduleControllerService,
    public errorHandlingService: ErrorHandlingService,
    public violationReportControllerService: TblViolationReportControllerService,
    private geofenceAssetMappingControllerService: GeofenceAssetMappingControllerService,
    private userService: UserResourceService,
    private geofenceUserMappingController: GeofenceUserMappingControllerService,
    public geofenceReportGeneratorControllerService: GeofenceReportGeneratorControllerService,
    public menuService : MenuService,
    private userPermission:UserPermissionService,
    private translateService:TranslateService,
    private ngxSpinnerService: NgxSpinnerService) {
    this.activeSlide = this.tabs[0];
    this.activeScheduleSlide = this.scheduleTabs[0];
  }
  
  ngAfterViewInit(): void {
    this.checkAuthorities();
  }
  
  checkAuthorities() {
    this.authorities = this.menuService.getClickedMenuItemAuthorities();
    this.isDelete = this.authorities.includes(this.deletePermission);
    this.isEdit = this.authorities.includes(this.editGeofencePermission);
    this.isCreate = this.authorities.includes(this.createGeofencePermission);
  }

  ngOnInit(): void {
    this.scheduleFormGroup = new UntypedFormGroup({
      scheduleName: new UntypedFormControl(null, [Validators.required]),
      recipient: new UntypedFormControl(null, [Validators.required, Validators.pattern(new RegExp(/^(\s?[^\s,]+@[^\s,]+\.[^\s,]+\s?,)*(\s?[^\s,]+@[^\s,]+\.[^\s,]+)$/)), Validators.minLength(3)]),
      mobile: new UntypedFormControl(null, [Validators.pattern(new RegExp(/^[+]?\d+(,[+]?\d+)*$/)), Validators.minLength(10)]),
      durationHours: new UntypedFormControl(null, [Validators.required])
    });
    // this.intercom.getPersist('selectedId');
    // setTimeout(() => {
    //   this.loadAllGeofenceMap();
    // }, 500);
    this.selectedCustomer = this.intercom.getPersist('selectedCustomer');
    this.intercom.setSelectedModule('geofence');
    this.intercom.setPersist('selectedGeofence', {});

    //customer Id integration
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      if(data && data?.customerId){
      this.selectedCustomerId = data.customerId;
        if (this.selectedCustomerId) {
          this.geofenceSearchText = '';
          this.SELECTED_GEO_PAGE = 1;
          this.getAllGeofences();
        }
      }
    });

    // this.selectedGeofence = this.intercom.getPersist('selectedGeofence');
    this.getVehicleList();
    // this.getAllGeofences();
    this.getAllTimezones();
    this.setAllGeofences();

    this.scheduleFormGroup = new UntypedFormGroup({
      scheduleName: new UntypedFormControl(null, [Validators.required]),
      recipient: new UntypedFormControl(null, [Validators.required, Validators.pattern(new RegExp(/^(\s?[^\s,]+@[^\s,]+\.[^\s,]+\s?,)*(\s?[^\s,]+@[^\s,]+\.[^\s,]+)$/)), Validators.minLength(3)]),
      mobile: new UntypedFormControl(null, [Validators.pattern(new RegExp(/^[+]?\d+(,[+]?\d+)*$/)), Validators.minLength(10)]),
      durationHours: new UntypedFormControl(null, [Validators.required])
    });
    this.vehicleCols = ['vin'];
    this.getAllUsers();
    this.getAllGeofenceUsers(this.selectedGeofence.geofenceId)
  }
  openAllGeofencesMap() {
    this.myNav1.open().then(() => {
      
      setTimeout(() => {
        this.loadAllGeofenceMap();
      }, 100);
    });
  }
  
  
  toggleAllGeofencesMap() {
    if (this.myNav1.opened) {
      this.myNav1.close();
      // Cleanup map when closing
      if (this.allgeofenceMap) {
        this.allgeofenceMap.markers.clear(); // Clear all markers
        this.allgeofenceMap.dispose();
        this.allgeofenceMap = null;
      }
      this.mapLoadingAttempts = 0;
    } else {
      this.openAllGeofencesMap();
    }
  }
  
  ngOnDestroy(): void {
    if (this.allgeofenceMap) {
      this.allgeofenceMap.markers.clear();
      this.allgeofenceMap.dispose();
      this.allgeofenceMap = null;
    }
    if (this.mapInitializationTimeout) {
      clearTimeout(this.mapInitializationTimeout);
    }
    this.selectedCustomerSubscription.unsubscribe();
  }

  getAllTimezones() {
    moment.tz.names().forEach(data => this.timezoneOptions.push({ name: data }));
  }

  getDeviceList(event) {
    if (event.assets && event.assets.mappedAssetsCount > 0) {
      let filter = {
        "filterCriteria": `{\"$and\":[{\"customer_id\":${this.selectedCustomer.customerId}},{\"device_type_id\":${parseInt(event.assets.mappedAssets[0].deviceTypeId)}}]}`
      }
      this.selectedDevicesView = []
      this.deviceController.getDeviceDetailsBySearchUsingPOST(filter, 0, 2000, this.sortType).subscribe((resp: any) => {
        this.devices = resp ? resp.content : [];
        // this.extractGeoFenceAssets(event);
      })
    }
  }

  getVehicleList() {
    this.selectedVehicleView = [];
    this.vehicleResourceService.getVehicleUsingGET().subscribe((resp: any) => {
      this.vehicles = resp ? resp : [];

    });
  }

  setDefaultGeofenceDetails() {
    this.geoFenceList = [];
    this.listOptions = {
      ...this.listOptions,
      list: []
    }
    const emptyRespJSON = {
      geofenceBaseConfig: {
        geofenceName: 'NA',
        geofenceDesc: 'NA',
        status: 'NA',
        startDate: 'NA',
        endDate: 'NA',
      },
      assetsCount: 'NA',
      violationTypeFormattedStr: 'NA',
      violationCount: 'NA'
    }
    this.selectedGeofence = emptyRespJSON;
  }

  setGeofenceDetails(resp) {
    const geoFenceList = resp;
    geoFenceList.forEach(data => {
      const geoFenceConfig = data.geofenceBaseConfig;
      let violationTypeFormattedStr = '';
      data['routerLink'] = '/screens/vehicle-mgmt/vehicle-monitoring';
      if (geoFenceConfig.violation.violationTypeName == 'INBOUND') {
        violationTypeFormattedStr = 'Incoming Vehicle '
      } else if (geoFenceConfig.violation.violationTypeName == 'OUTBOUND') {
        violationTypeFormattedStr = 'Outgoing Vehicle '
      } else if (geoFenceConfig.violation.violationTypeName == 'INBOUND_OUTBOUND') {
        violationTypeFormattedStr = 'Both'
      }
      if (data.assets && data.assets.mappedAssets[0].assetTypeName == 'DEVICE') {
        data['routerLink'] = '/screens/device-mgmt/view-device-monitoring';
      }
      data['assetsCount'] = data.assets ? data.assets.mappedAssetsCount : 0;
      data['assetType'] = data.assets ? data.assets.mappedAssets[0].assetTypeName : '';
      data['violationTypeFormattedStr'] = violationTypeFormattedStr;
      data['geofenceName'] = geoFenceConfig.geofenceName;
      data['geofenceShapeJson'] = JSON.parse(geoFenceConfig.geofenceShapeJson);
      data['violationCount'] = data.violations ? `${data.violations.violationsCount}` : '0';
    })
    this.geoFenceList = geoFenceList;
    this.listOptions = {
      ...this.listOptions,
      list: geoFenceList
    }
    this.selectedGeofence = geoFenceList[0];
    this.intercom.setPersist('selectedGeofence', geoFenceList[0]);
    this.selectedGeofence = this.intercom.getPersist('selectedGeofence');
    this.onSelectItem(this.selectedGeofence);
  }
  // All data of geofence map
  setAllGeofences() {
    this.geofenceConfigControllerService.getAllNonDeletedGeofenceConfigurationUsingGET(this.selectedCustomerId).subscribe((resp: any) => {
      const allgeofenceList = resp;
      allgeofenceList.forEach(dataa => {
        let geoId = dataa.geofenceId;
        let geocoordinates = JSON.parse(dataa.geofenceShapeJson)
        let shape = geocoordinates.properties.subType;
        if (shape === 'Polygon' && geocoordinates.geometry.type === 'MultiPolygon') {
          shape = geocoordinates.geometry.type
        }

        let mapCenter1 = geocoordinates.geometry.coordinates;
        if (shape === 'Circle') {
          mapCenter1 = this.getcircleCenter(mapCenter1)
        } else if (shape === 'Rectangle') {
          mapCenter1 = this.getRectangleCenter(mapCenter1);
        } else if (shape === 'Polygon') {
          mapCenter1 = this.getpolygoncenter(mapCenter1)
        } else if (shape === 'MultiPolygon') {
          mapCenter1 = this.getMultiPolygonCenter(mapCenter1)
        }
        const markerColor = dataa.status === 'ACTIVE' ? 'Blue' : dataa.status === 'INACTIVE' ? 'Yellow' : 'default_color';
        let markerClass = '';
        if (markerColor === 'Blue') {
          markerClass = 'active-marker';
        } else if (markerColor === 'Yellow') {
          markerClass = 'inactive-marker';
        }
        let markerss = new Atlas.HtmlMarker({
          position:[this.mapCenterLng, this.mapCenterLat],
          htmlContent: `<div><div class='pin ${markerClass}'></div><div class='pulse'></div></div>`,
          pixelOffset: [5, -18],
          draggable: false,
          popup: new Atlas.Popup({
            content: `
              <div class="atlas-popup">
                ${this.translateService.instant(this.GEOFENCE_NAME)}: ${this.selectedGeofence?.geofenceBaseConfig?.geofenceName}<br/>
                ${this.translateService.instant(this.LATITUDE)}: ${this.mapCenterLat}<br />
                ${this.translateService.instant(this.LONGITUDE)}: ${this.mapCenterLng}
              </div>
            `,
            pixelOffset: [0, -30]
          }),
        });
        this.allgeofenceMap.events.add('click', markerss, () => {
          let geofence_Namee = dataa.geofenceId
          this.onClickMarkerss(geofence_Namee);
        });
        this.allgeofenceMap.events.add('mouseover', markerss, () => {
          markerss.togglePopup();
        });
        this.allgeofenceMap.markers.add(markerss);
      })
    });
  }

  onClickMarkerss(geofence_Namee){
    // this.geofence_Id = geofence_Namee;
    // console.log("clickedd1", this.listOptions.list)
    // // let driverId = this.intercom.getPersist('selectedTripDetails')
    //        let tripsDriver = this.listOptions.list.filter(items => {
    //         // console.log("cc", items.geofenceId, this.geofence_Id)
    //         return items.geofenceId === this.geofence_Id;
    //         // items.driverId === driverId
    //        })
    //        this.selectedGeofence = tripsDriver[0];
    //        console.log("kkk1", this.selectedGeofence)
    //        this.intercom.setPersist('selectedGeofence', this.selectedGeofence);
         this.myNav1.close();

  }

  onGeofenceSearch(e){
    this.SELECTED_GEO_PAGE = 1;
    this.debounceGeofenceSearchFun();
  }

  afterPageSelectedForGeofence(e){
    this.SELECTED_GEO_PAGE = e;
    this.getAllGeofences();
  }

  getAllGeofences(showLoader = true) {
    if(showLoader){
      this.ngxSpinnerService.show();
    }
    this.geofenceConfigControllerService.viewAllNonDeletedGeofenceConfigurationUsingGET(
      this.selectedCustomerId,
      this.SELECTED_GEO_PAGE - 1,
      this.geofenceSearchText ? this.geofenceSearchText : undefined,
      15
    ).subscribe((resp: any) => {
      this.ngxSpinnerService.hide();
      if (resp.content && resp.content?.length) {
        this.setGeofenceDetails(resp.content);
        this.TOTAL_GEO_PAGE_MAPPED = resp.totalPages;

      } else {
        this.setDefaultGeofenceDetails();
      }
    }, (err) => {
      this.ngxSpinnerService.hide();
      this.setDefaultGeofenceDetails();
      let errorDetail = err?.error?.detail||'undefined';
      let title = this.translateService.instant(this.GEOFENCE_FETCH_FAILED);
      let desc = this.translateService.instant(this.GEOFENCE_FETCH_FAILED_DUE, { errorDetail });
      if (err.status === 403) {
        title = this.translateService.instant(this.ACCESS_DENIED);
        desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
      }
      this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
    });
  }



  extractGeoFenceAssets(value) {
    // Filter assigned devices or vehicles to geofence
    if (value.length > 0) {
      const assetsIds = value.map(data => data.assetId);
      if (value[0].assetTypeName == 'DEVICE') {
        this.selectedDevicesView = this.devices.filter(data => assetsIds.includes(data.deviceId.toString()));
        this.selectedDeviceList = this.selectedDevicesView;
      } else {
        this.selectedVehicleView = this.vehicles.filter(data => assetsIds.includes(data.vin));
        this.selectedVehicleList = this.selectedVehicleView;
      }
      this.filteredUnmappedVehicles = this.vehicles.filter(vehicle => {
        return !this.selectedVehicleView.some(selectedVehicle => selectedVehicle.vin === vehicle.vin);
      });
    }
  }

  onSelectItem(event) {
    if (event) {
      this.selectedGeofence = event;
      if (event.assetType == "DEVICE") {
        this.getDeviceList(event);
      } else {
        // this.extractGeoFenceAssets(event);
      }
      this.intercom.setPersist('selectedGeofence', event);
      // if (this.selectedGeofence && this.selectedGeofence.geofenceShapeJson) {
      //   this.shapeType = this.selectedGeofence.geofenceShapeJson.properties.subType;
      // }
      if (this.selectedGeofence && this.selectedGeofence.geofenceShapeJson) {
        if(this.selectedGeofence.geofenceShapeJson.geometry.type === 'MultiPolygon'){
          this.shapeType = this.selectedGeofence.geofenceShapeJson.geometry.type;
        } else {
          this.shapeType = this.selectedGeofence.geofenceShapeJson.properties.subType;
        }
      }
      this.getViolations(event.geofenceId);
      // Violation graph display
      this.selectedDaysOption = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.LAST_FIFTEEN_DAYS';
      if (this.elDays) {
        this.elDays.setValue(this.selectedDaysOption);
      }
      this.getAllAssetmappings();
      this.getViolationsForGraph(event.geofenceId, this.selectedDaysOption);
      this.showBarChart = true;
      // Geofence Active/Inactive status set 
      if (this.selectedGeofence.geofenceBaseConfig) {
        this.isActive = this.selectedGeofence.geofenceBaseConfig.status === "ACTIVE";
      }
      this.isActive = this.selectedGeofence.geofenceBaseConfig.status === "ACTIVE";
      this.geofenceUsers = this.selectedGeofence.users ? this.selectedGeofence.users.mappedUsers : [];
      this.createdBy = this.selectedGeofence?.users?.mappedUsers.length > 0 ? this.selectedGeofence?.users?.mappedUsers[0].username : ''
      setTimeout(() => { 
        this.loadVehicleLocationMap();
      }, 500);
    }
  }

  getViolations(geofenceId) {
    if (geofenceId) {
      this.violations = [];
      this.violationTypeDetailsService.getViolationDetailsByGeofenceIDUsingGET(geofenceId, 0, 1000).subscribe((resp: any) => {
        if (resp instanceof Array) {
          this.violations = resp;
          if (this.violations.length > 0) {
            this.violations.forEach(data => {
              data.violationType = data.violationType === "INBOUND" ? "ENTRY" : "EXIT";
            });
          }
        }
      });
    }
  }

  /**Method to display violation graph */
  getViolationsForGraph(geofenceId, daysCount) {
    const violations = this.translateService.instant(this.VIOLATIONS);

    if (geofenceId) {
      this.violationGraphData = [];
      this.violationBarGraphData = [];
      let selectedDaysOption = this.daysOptions.find(data => data.days === daysCount);
      this.violationDetailsControllerService.getViolationCountForGeofenceIdUsingGET(geofenceId, selectedDaysOption.count).subscribe((resp: any) => {
        if (resp instanceof Array) {
          if (resp.length) {
            let violationsData = resp.reverse();
            let series = [];
            violationsData.forEach((data) => {
              series.push({
                name: data.dayNo.toString(),
                value: data.count,
                extra: {
                  date: data.date,
                  mostViolatedAsset: data?.assetDetails[0]?.assetId,
                  count: data?.assetDetails[0]?.violated_count,
                  asset: data?.assetDetails[0]?.assetType,
                },
              });
            });
            this.violationBarGraphData = series;
            this.violationGraphData = [
              {
                name: violations,
                series
              }
            ];
          }
        }
      });
    }
  }
  toggleChart() {
    this.showBarChart = !this.showBarChart;
  }
  openConfirmPopup() {

  }

  redirectToCreateGeofence() {
    this.router.navigate(['screens/vehicle-mgmt/geofence-create']);
  }

  redirectToEditGeofence() {
    this.router.navigate(['screens/vehicle-mgmt/geofence-edit']);
  }

  afterTabSelected(tab: string) {
    this.activeSlide = tab;
    if (tab === this.GEOFENCE_DETAILS) {
      setTimeout(() => {
        this.loadVehicleLocationMap();
      }, 500);
    }
    else {
      this.getAllViolationReportsSummary();
    }
  }

  afterScheduleTabSelected(tab: string) {
    this.activeScheduleSlide = tab;
    if (tab !== this.ADD_NEW_SCHEDULE) {
      this.hideCalender();
    }
  }

  getRectangleCenter(coordinates) {
    //Calculate rectangle center point co-ordinates
    const x1 = coordinates[0][0][0];
    const y1 = coordinates[0][0][1];
    const x2 = coordinates[0][2][0];
    const y2 = coordinates[0][2][1];
    const x3 = (x1 + x2) / 2;
    const y3 = (y1 + y2) / 2;
    this.mapCenterLat = Number(y3);
    this.mapCenterLng = Number(x3);
    return ([this.mapCenterLng, this.mapCenterLat]);
  }
  getcircleCenter(coordinates) {
    this.mapCenterLat = coordinates[1];
    this.mapCenterLng = coordinates[0];
    return ([this.mapCenterLng, this.mapCenterLat]);
  }

  getpolygoncenter(coordinates) {
    this.mapCenterLat = coordinates[0][0][1];
    this.mapCenterLng = coordinates[0][0][0];
    return ([this.mapCenterLng, this.mapCenterLat]);
  }

  getMultiPolygonCenter(coordinates) {
    this.mapCenterLat = coordinates[0][0][0][1];
    this.mapCenterLng = coordinates[0][0][0][0];
    return ([this.mapCenterLng, this.mapCenterLat]);
  }

  getMapCenter() {
    let mapCenter = this.selectedGeofence.geofenceShapeJson.geometry.coordinates;
    if (this.shapeType === 'Circle') {
      this.mapCenterLat = mapCenter[1];
      this.mapCenterLng = mapCenter[0];
    } else if (this.shapeType === 'Rectangle') {
      mapCenter = this.getRectangleCenter(mapCenter);
    } else if (this.shapeType === 'Polygon') {
      //First point coordinate of the Polygon shape
      this.mapCenterLat = mapCenter[0][0][1];
      this.mapCenterLng = mapCenter[0][0][0];
      mapCenter = [this.mapCenterLng, this.mapCenterLat]
    } else if (this.shapeType === 'MultiPolygon'){
      //First point coordinate of the MultiPolygon shape
      this.mapCenterLat = mapCenter[0][0][0][1];
      this.mapCenterLng = mapCenter[0][0][0][0];
      mapCenter = [this.mapCenterLng, this.mapCenterLat]
   }
    return mapCenter;
  }

  loadVehicleLocationMap() {
    this.geoFenceMap?.dispose();
    if (this.selectedGeofence.geofenceShapeJson) {
      // console.log("tttt", this.selectedGeofence.geofenceShapeJson)
      const mapStyle = this.selectedGeofence.geofenceBaseConfig.mapThemeStyle || 'road';
      this.geoFenceMap = new Atlas.Map('azureGeoFenceMap', {
        center: this.getMapCenter(),
        zoom: this.selectedGeofence.geofenceBaseConfig.zoomLevel || this.defaultMapZoom,
        language: 'en-US',
        view: 'Auto',
        keyboardInteraction: true,
        showFeedbackLink: false,
        autoResize: true,
        style: mapStyle,
        // style: this.selectedGeofence.geofenceBaseConfig.mapThemeStyle,
        authOptions: {
          authType: Atlas.AuthenticationType.subscriptionKey,
          subscriptionKey: '3FWH_Lw3lndw8Pe2af_3lOydNCwgN5Mp7oJjCGw94cA'
        }
      });
      this.geoFenceMap.events.add('load', () => {
        //Construct a zoom control and add it to the map.
        this.geoFenceMap.controls.add(new Atlas.control.ZoomControl(), {
          position: Atlas.ControlPosition.BottomRight
        });
        this.geoFenceMap.controls.add(new FullscreenControl({
          style: 'auto'
        }), {
          position: Atlas.ControlPosition.BottomRight
        });
      });
      //Wait until the map resources are ready.
      this.geoFenceMap.events.add('ready', () => {
        /*Create a data source and add it to the map*/
        let dataSource = new Atlas.source.DataSource();
        this.geoFenceMap.sources.add(dataSource);
        // Add shape on the Azure map
        this.createShape(dataSource);
        // Create a polygon layer to render the filled in area
        // of the circle polygon, and add it to the map.
        this.geoFenceMap.layers.add(new Atlas.layer.PolygonLayer(dataSource, null, {
          fillColor: 'rgba(0, 0, 255, 0.7)'
        }));

        //Create a marker that has the default htmlContent.
        let markers = new Atlas.HtmlMarker({
          position: this.getMapCenter(),
          color: 'DarkBlue',
          draggable: true,
          popup: new Atlas.Popup({
            content: `
              <div class="atlas-popup">
                ${this.translateService.instant(this.GEOFENCE_NAME)}: ${this.selectedGeofence?.geofenceBaseConfig?.geofenceName}<br/>
                ${this.translateService.instant(this.LATITUDE)}: ${this.mapCenterLat}<br />
                ${this.translateService.instant(this.LONGITUDE)}: ${this.mapCenterLng}
              </div>
            `,
            pixelOffset: [0, -30]
          })
        });
        // Add a click event listener 
        this.geoFenceMap.events.add('click', markers, () => {
          this.geoFenceMap.setCamera({
            zoom: this.selectedGeofence.geofenceBaseConfig.zoomLevel || this.defaultMapZoom,
            center: markers.getOptions().position
          });
          markers.togglePopup();
        });
        //Add the marker to the map.
        this.geoFenceMap.markers.add(markers);
      });
    }
  }
  loadAllGeofenceMap() {
    // Clear any existing timeout
    if (this.mapInitializationTimeout) {
      clearTimeout(this.mapInitializationTimeout);
    }
  
    // Show loading spinner
    // this.ngxSpinnerService.show();
  
    // Wait for next frame to ensure container is ready
    window.requestAnimationFrame(() => {
      const container = document.getElementById('allgeofenceMap');
  
      // Store container dimensions 
      const width = container.offsetWidth;
      const height = container.offsetHeight;
  
      // Only initialize map if container has actual dimensions
      if (width > 0 && height > 0) {
        try {
          this.allgeofenceMap = new Atlas.Map('allgeofenceMap', {
            center: [-16.147870, 42.469661],
            language: 'en-US',
            view: 'Auto',
            keyboardInteraction: true,
            showFeedbackLink: false,
            autoResize: true,
            zoom: 1.75,
            authOptions: {
              authType: Atlas.AuthenticationType.subscriptionKey,
              subscriptionKey: '3FWH_Lw3lndw8Pe2af_3lOydNCwgN5Mp7oJjCGw94cA'
            }
          });
  
          this.allgeofenceMap.events.add('load', () => {
            this.allgeofenceMap.controls.add(new Atlas.control.ZoomControl(), {
              position: Atlas.ControlPosition.BottomRight
            });
            this.allgeofenceMap.controls.add(new FullscreenControl({
              style: 'auto'
            }), {
              position: Atlas.ControlPosition.BottomRight
            });
          });
          this.allgeofenceMap.events.add('ready', () => {
            this.setAllGeofences();
            this.ngxSpinnerService.hide();
          });
  
          // Handle map load errors
          this.allgeofenceMap.events.add('error', () => {
            
          });
  
        } catch (error) {
        }
      } else {
        // Container not ready, retry after delay if under max attempts
        this.retryMapLoading();
      }
    });
  }
  
  private retryMapLoading() {
    this.mapLoadingAttempts++;
    if (this.mapLoadingAttempts < this.MAX_LOADING_ATTEMPTS) {
      this.mapInitializationTimeout = setTimeout(() => {
        this.loadAllGeofenceMap();
      }, 100);
    } else {
      this.mapLoadingAttempts = 0;
    }
  }

  createShape(dataSource) {
    switch (this.shapeType) {
      case 'Circle':
        dataSource.add(new Atlas.data.Feature(new Atlas.data.Point(this.selectedGeofence.geofenceShapeJson.geometry.coordinates),
          {
            subType: this.selectedGeofence.geofenceShapeJson.properties.subType,
            radius: this.selectedGeofence.geofenceShapeJson.properties.radius
          }));
        break;
      case 'Rectangle':
      case 'Polygon':
        dataSource.add(new Atlas.Shape(new Atlas.data.Feature(new Atlas.data.Polygon(this.selectedGeofence.geofenceShapeJson.geometry.coordinates)
        )));
        break;
      case 'MultiPolygon':
        dataSource.add(new Atlas.Shape(new Atlas.data.Feature(new Atlas.data.MultiPolygon(this.selectedGeofence.geofenceShapeJson.geometry.coordinates)
        )));
        break;
    }
  }

  // private displayGeofence(geoFenceCoordinates, type?) {
  //   console.log("Inside displayGeofence - ", geoFenceCoordinates, type);
  //   let polygonPoints = []
  //   let geofencePolygon: any;
  //   if (type === 'circle') {
  //     console.log("Circle Map Show=========")
  //     polygonPoints = this.createCircularPolygon(geoFenceCoordinates?.center, geoFenceCoordinates?.radius, 100)
  //     geofencePolygon = new Atlas.Shape(new Atlas.data.Polygon([polygonPoints]));
  //   } else {
  //     console.log("Polygon Map Show=========")
  //     geofencePolygon = new Atlas.Shape(new Atlas.data.Polygon([geoFenceCoordinates]));
  //   }
  //   const dataSource = new Atlas.source.DataSource();
  //   dataSource.add(geofencePolygon);

  //   this.geoFenceMap.sources.add(dataSource);

  //   const polygonLayer = new Atlas.layer.PolygonLayer(dataSource, null, {
  //     fillColor: 'rgba(0, 0, 255, 0.5)',
  //     strokeColor: 'rgba(0, 0, 255, 1)',
  //     strokeWidth: 2
  //   });

  //   this.geoFenceMap.layers.add(polygonLayer);
  //   this.geofenceDataSource = dataSource;
  //   this.geofenceLayer = polygonLayer
  // }

  // private createCircularPolygon(center: Atlas.data.Position, radius: number, numPoints: number): Atlas.data.Position[] {
  //   const points: Atlas.data.Position[] = [];
  //   const angle = (360 / numPoints) * (Math.PI / 180);

  //   for (let i = 0; i < numPoints; i++) {
  //     const dx = radius * Math.cos(i * angle);
  //     const dy = radius * Math.sin(i * angle);

  //     // Convert the delta x and delta y to longitude and latitude.
  //     const lat = center[1] + (dy / 111000);
  //     const lon = center[0] + (dx / (111000 * Math.cos(center[1] * (Math.PI / 180))));

  //     points.push(new Atlas.data.Position(lon, lat));
  //   }

  //   points.push(points[0]); // Close the polygon by adding the first point as the last point.

  //   return points;
  // }

  private clearGeofence() {
    if (this.geofenceLayer && this.geofenceDataSource) {
      this.geoFenceMap.layers.remove(this.geofenceLayer);
      this.geoFenceMap.sources.remove(this.geofenceDataSource);
      this.geofenceLayer = null;
      this.geofenceDataSource = null;
    }
  }

  //Violation Report Search Bar
  updateCommandList(event: any) {
    this.violationReportSummary = this.searchResult
      ? this.violationReports.filter(row =>
        Object.values(row).some(value =>
          String(value).toLowerCase().includes(this.searchResult.toLowerCase())
        )
      )
      : [...this.violationReports]; // No search query, display all violationReports
  }

  @ViewChild('snav') public myNav: MatSidenav;
  @ViewChild('snav4') public myNav1: MatSidenav;

  clearSearchText() {
    this.searchFile = '';
    this.searchResult = '';
    this.showPrevious = false;
    this.searchQuery = '';

  }

  updateSelectedSearchModel(event: any) {
    this.filteredScheduleReports = this.searchFile
      ? this.scheduleReports.filter(row =>
        Object.values(row).some(value =>
          String(value).toLowerCase().includes(this.searchFile.toLowerCase())
        )
      )
      : [...this.scheduleReports]; // No search query, display all scheduleReports
  }

  openHierarchyNav() {
    this.showPrevious = false;
    this.myNav.toggle();
    this.getAllScheduleReports(this.selectedGeofence.geofenceId);
  }

  checkMultipleSpace(ele) {
    ele.value = ele.value.replace(/ {2,}/g, ' ').trim();
  }

  afterSelectingFrequency(event) {
    this.selectedFrequencyOption = event.type;
  }

  afterSelectingTimezone(event) {
    this.selectedTimezoneOption = event;
  }

  afterSelectingDays(event) {
    this.selectedDaysOption = event.days;
    this.getViolationsForGraph(this.selectedGeofence.geofenceId, this.selectedDaysOption);
  }

  afterSortTypeSelected(event) {
    if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DESCENDING') {
      this.selectedDevicesView = this.selectedDevicesView.sort((a, b) => (a[event.value] < b[event.value]) ? 1 : -1);
    } else if (['operationalStatus', 'faultStatus', 'title'].includes(event.value)) {
      this.selectedDevicesView = this.selectedDevicesView.sort((a, b) => (a[event.value] > b[event.value]) ? 1 : -1);
    } else {
      this.selectedDevicesView = this.selectedDevicesView.sort((a, b) => (a.hierarchy[event.value] > b.hierarchy[event.value]) ? 1 : -1);
    }
  }

  updateSelectedSearchModelForDevice(searchText: any) {
    if (searchText == "") {
      this.selectedDevicesView = [...this.selectedDeviceList];
    } else[
      this.selectedDevicesView = this.selectedDeviceList.filter(device => device["serialNo"].toLowerCase().indexOf(searchText.toLowerCase()) >= 0)
    ]
  }



  updateSelectedSearchModelForVehicle(searchText: any) {
    if (searchText == "") {
      this.selectedVehicleView = [...this.selectedVehicleList];
    } else[
      this.selectedVehicleView = this.selectedVehicleList.filter(vehicle => vehicle["chassisNo"].toLowerCase().indexOf(searchText.toLowerCase()) >= 0)
    ]
  }

  checkDateRange() {
    const updated_invalid_date = this.translateService.instant(this.INVALID_DATE);
    const updated_select_valid_date = this.translateService.instant(this.SELECT_VALID_DATE);

    if (Date.parse(this.fromDate) >= Date.parse(this.toDate)) {
      this.intercom.showToaster(updated_invalid_date, updated_select_valid_date, TOASTER_TYPES.ERROR);
      this.toDate = null;
      this.toDateTimeEl.clearDateTime();
      return;
    }
  }

  showCalender() {
    this.showCal2 = false;
    this.showCal = !this.showCal;
  }

  afterDateSelected(date) {
    const updated_invalid_date = this.translateService.instant(this.INVALID_DATE);
    const updated_past_date_selected = this.translateService.instant(this.PAST_DATE_SELECTED);

    this.fromDate = date;
    if (this.fromDate < new Date()) {
      this.intercom.showToaster(updated_invalid_date, updated_past_date_selected, TOASTER_TYPES.ERROR);
      this.fromDate = null;
      this.fromDateTimeEl.clearDateTime();
      return;
    }

  }

  showCalender2() {
    this.showCal = false;
    this.showCal2 = !this.showCal2;
  }

  hideCalender() {
    this.showCal = false;
    this.showCal2 = false;
  }

  afterDateSelected2(date) {
    const updated_invalid_date = this.translateService.instant(this.INVALID_DATE);
    const updated_past_date_selected = this.translateService.instant(this.PAST_DATE_SELECTED);

    this.toDate = date;
    if (this.toDate < new Date()) {
      this.intercom.showToaster(updated_invalid_date, updated_past_date_selected, TOASTER_TYPES.ERROR);
      this.toDate = null;
      this.toDateTimeEl.clearDateTime();
      return;
    }
    this.checkDateRange();
  }

  onGeofenceDelete(item: any) {
    const updated_please_wait = this.translateService.instant(this.PLEASE_WAIT);
    const updated_geo_deletion_progress = this.translateService.instant(this.GEO_DELETION_PROGRESS);
    const updated_success = this.translateService.instant(this.SUCCESS);
    const updated_geo_deleted_success = this.translateService.instant(this.GEO_DELETED_SUCCESS);
    const updated_proceed_with_geofence_deletion = this.translateService.instant(this.DO_U_WANT, { geofenceName: item.geofenceBaseConfig.geofenceName });

    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.CONFIRM_GEO_DELETION",
        description: updated_proceed_with_geofence_deletion,
        showLoading: false,
        showCompleted: false,
        showConfirm: true,
        type:TOASTER_TYPES.CONFIRMATION
      },
      disableClose: false
    });
    successPopup.afterClosed().subscribe((d) => {
      if (d?.data === "success") {
        this.intercom.showToaster(updated_please_wait, updated_geo_deletion_progress, TOASTER_TYPES.LOADING, 20);
        this.geofenceConfigControllerService.deleteGeofenceConfigurationUsingDELETE(item.geofenceId).subscribe((resp: any) => {
          if (resp) {
            let successMessage = resp.message ? resp.message : updated_geo_deleted_success;
            this.intercom.showToaster(updated_success, successMessage, TOASTER_TYPES.SUCCESS);
            this.getAllGeofences();
          }
        }, (err) => {
          let errorDetail = err?.error?.detail||'undefined';
          let title = this.translateService.instant(this.GEO_DELETION_FAILED);
          let desc = this.translateService.instant(this.GEO_DELETION_FAILED_DUE, { errorDetail });
          if (err.status === 403) {
            title = this.translateService.instant(this.ACCESS_DENIED);
            desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
          }
          this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
        });
      } else {
        console.log("failure");
      }
    });
  }

  onToggleClick(event: MouseEvent): void {
    event.preventDefault();
  }

  onSelectGeofenceStatus(item: any, event: MouseEvent) {
    const updated_please_wait = this.translateService.instant(this.PLEASE_WAIT);
    const updated_geo_updation_progress = this.translateService.instant(this.GEO_UPDATION_PROGRESS);
    const updated_success = this.translateService.instant(this.SUCCESS);
    const updated_geo_updated_success = this.translateService.instant(this.GEO_UPDATED_SUCCESS);

    event.preventDefault();
    const action = this.isActive ? this.translateService.instant('DEACTIVATE') : this.translateService.instant('ACTIVATE');
    const geofenceName = item.geofenceBaseConfig.geofenceName;

    this.translateService.get(this.GEOFENCE_CONFIRMATION, { action, geofenceName }).subscribe((translatedMessage: string) => {
        const successPopup = this.dialog.open(PopupComponent, {
            data: {
                title: "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.EDIT_GEOFENCE.CONFIRM_GEO_UPDATION",
                description: translatedMessage,
                showLoading: false,
                showCompleted: false,
                showConfirm: true,
                type:TOASTER_TYPES.CONFIRMATION
            },
            disableClose: false
        });

        successPopup.afterClosed().subscribe((t) => {
            if (t?.data === 'success') {
                this.intercom.showToaster(updated_please_wait, updated_geo_updation_progress, TOASTER_TYPES.LOADING, 20);
                if (this.isActive) {
                    this.geofenceConfigControllerService.deactivateGeofenceConfigurationUsingPUT(item.geofenceId).subscribe((resp: any) => {
                        if (resp) {
                            let successMessage = resp.message ? resp.message : updated_geo_updated_success;
                            this.intercom.showToaster(updated_success, successMessage, TOASTER_TYPES.SUCCESS);
                            this.isActive = false;
                            this.updateToggleStatus(item.geofenceId, this.isActive);
                        }
                    });
                } else {
                    this.geofenceConfigControllerService.activateGeofenceConfigurationUsingPUT(item.geofenceId).subscribe((resp: any) => {
                        if (resp) {
                            let successMessage = resp.message ? resp.message : updated_geo_updated_success;
                            this.intercom.showToaster(updated_success, successMessage, TOASTER_TYPES.SUCCESS);
                            this.isActive = true;
                            this.updateToggleStatus(item.geofenceId, this.isActive);
                        }
                    });
                }
            }
        });
    });
}


  updateToggleStatus(geofenceId, status) {
    this.listOptions.list.forEach(data => {
      if (data.geofenceId == geofenceId) {
        data.geofenceBaseConfig.status = status ? 'ACTIVE' : 'INACTIVE';
      }
    });
  }

  afterSelectingSMSAlert(event) {
    this.smsAlertSelected = event.checked;
    if (!this.smsAlertSelected) {
      this.scheduleFormGroup.controls['mobile'].setValue('');
    }
  }

  resetScheduleDetails() {
    this.scheduleFormGroup.reset();
    this.smsAlertSelected = false;
    this.selectedFrequencyOption = '';
    this.elFrequency.resetLabel();
    this.fromDate = null;
    this.toDate = null;
    this.selectedTimezoneOption = '';
    this.hideCalender();
  }

  saveScheduleDetails(requestBody) {
    const updated_please_wait = this.translateService.instant(this.PLEASE_WAIT);
    const updated_adding_new_schedule = this.translateService.instant(this.ADDING_NEW_SCHEDULE);
    const updated_success = this.translateService.instant(this.SUCCESS);
    const updated_schedule_added_success = this.translateService.instant(this.SCHEDULE_ADDED_SUCCESS);

    this.intercom.showToaster(updated_please_wait, updated_adding_new_schedule, TOASTER_TYPES.LOADING, 20);
    this.scheduleControllerService.createScheduleUsingPOST(requestBody).subscribe((resp) => {
      let successMessage = resp.message ? resp.message : updated_schedule_added_success;
      this.intercom.showToaster(updated_success, successMessage, TOASTER_TYPES.SUCCESS);
      this.myNav.close();
      this.resetScheduleDetails();
    }, (err) => {
      let errorDetail = err?.error?.detail||'undefined';
        let title = this.translateService.instant(this.SCHEDULE_CREATION_FAILED);
        let desc = this.translateService.instant(this.SCHEDULE_CREATION_FAILED_DUE, { errorDetail });
      if (err.status === 403) {
          title = this.translateService.instant(this.ACCESS_DENIED);
          desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
      }
      this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
    })
  }

  createSchedule() {
    const updated_geofence_error = this.translateService.instant(this.GEOFENCE_ERROR);
    const updated_geo_id_missing = this.translateService.instant(this.GEO_ID_MISSING);
    const updated_fill_missing_details = this.translateService.instant(this.FILL_MISSING_DETAILS);
    const updated_form_validation_failed = this.translateService.instant(this.FORM_VALIDATION_FAILED);
    const updated_enter_valid_data = this.translateService.instant(this.ENTER_VALID_DATA);
    const updated_select_start = this.translateService.instant(this.SELECT_START);
    const updated_select_end = this.translateService.instant(this.SELECT_END);

    const scheduleName = this.scheduleFormGroup.get('scheduleName').value;
    const email = this.scheduleFormGroup.get('recipient').value;
    const mobile = this.scheduleFormGroup.get('mobile').value;
    const durationHours = this.scheduleFormGroup.get('durationHours').value;
    if (!scheduleName ||
      !email ||
      !this.selectedFrequencyOption ||
      !this.selectedTimezoneOption ||
      !this.fromDate ||
      !this.toDate ||
      !durationHours) {
      this.scheduleFormGroup.markAllAsTouched();
      let invalidField = '';

      if (!this.selectedGeofence.geofenceId) {
        this.intercom.showToaster(updated_geofence_error, updated_geo_id_missing, TOASTER_TYPES.ERROR);
        return;
      }
      if (!scheduleName) {
        invalidField = this.translateService.instant(this.FILL_INFO_FOR);
      } else if (!this.selectedFrequencyOption) {
        invalidField = this.translateService.instant(this.SELECT_FREQUENCY);
      } else if (!this.fromDate || !this.toDate) {
        invalidField = this.fromDate ? updated_select_end : updated_select_start;
      } else if (!durationHours) {
        invalidField = this.translateService.instant(this.FILL_DURATION_HRS);
      } else if (!this.selectedTimezoneOption) {
        invalidField = this.translateService.instant(this.SELECT_TIMEZONE);
      } else if (!email) {
        invalidField = this.translateService.instant(this.FILL_INFO_FOR_RECIPIENTS);
      }
      this.intercom.showToaster(updated_fill_missing_details, invalidField, TOASTER_TYPES.ERROR);
      return;
    }
    if (this.scheduleFormGroup.invalid) {
      this.intercom.showToaster(updated_form_validation_failed, updated_enter_valid_data, TOASTER_TYPES.ERROR);
      return;
    }
    const startDate = moment(this.fromDate).format('YYYY-MM-DD HH:mm:ss');
    const endDate = moment(this.toDate).format('YYYY-MM-DD HH:mm:ss');
    let recipients = [];
    let mobileNumbers = [];
    if (email) {
      let emailList = email.replace(/\s*,\s*/g, ",");
      emailList.split(',').forEach(data => recipients.push({ recepient: data }));
    }
    if (mobile) {
      let mobileList = mobile.replace(/\s*,\s*/g, ",");
      mobileList.split(',').forEach(data => mobileNumbers.push({ mobileNumber: data }));
    }

    let requestJSON = {
      scheduleName: scheduleName,
      geofenceId: this.selectedGeofence.geofenceId,
      frequency: this.getFre(this.selectedFrequencyOption),
      timezone: this.selectedTimezoneOption,
      startDate: startDate,
      endDate: endDate,
      durationHours: durationHours,
      isSetupSMS: this.smsAlertSelected,
      recepients: recipients.length ? recipients : [{ recepient: '' }],
      mobileNumbers: mobileNumbers.length ? mobileNumbers : [{ mobileNumber: '' }]
    }
    this.saveScheduleDetails(requestJSON);
  }

  getFre(fre){
    switch (fre) {
      case 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.DAILY':
        return 'DAILY'
      case 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.WEEKLY':
        return 'WEEKLY'
      case 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.MONTHLY':
        return 'MONTHLY'
      case 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.CUSTOM':
        return 'CUSTOM'
    }
  }

  getAllScheduleReports(geofenceId) {
    this.scheduleReports = [];
    this.scheduleControllerService.getAllSchedulesUsingGET(geofenceId).subscribe((resp: any) => {
      if (resp && resp.length) {
        resp.forEach(data => {
          const emailList = data.recepients.map(data => data.recepient);
          data['recepientEmail'] = emailList.join(',');
        })
        this.scheduleReports = resp;
        this.filteredScheduleReports = [...this.scheduleReports]; // Assign all data to filteredScheduleReports
      }
    })
  }
  getAllViolationReportsSummary() {
    this.violationReportSummary = [];
    this.violationReportControllerService.getAllViolationReportsUsingGET().subscribe((resp: any) => {
      this.violationReportSummary = resp;
      this.violationReports = resp;
      this.violationReportSummary = [...this.violationReports]; // Assign all data to violationReportSummary
    }
    )
  }

  selectedTab(tab) {
    this.activeTab = tab;
    if (this.selectedGeofence.assetType === "DEVICE") {
      this.getAllAssetmappings();
      this.resetDeviceData();
    }
  }
  clearAllSelectedDevices() {
    this.devices?.forEach((x: any) => {
      if (x.isChecked) {
        this.onSelectDevice(x);
      }
      x.isChecked = false;
    });
    this.filteredDevices?.forEach((x: any) => {
      if (x.isChecked) {
        this.onSelectDevice(x);
      }
      x.isChecked = false;
    });
  }

  clearAllSelectedVehicles() {
    this.vehicles?.forEach((x: any) => {
      if (x.isChecked) {
        this.onSelectVehicle(x);
      }
      x.isChecked = false;
    });
    this.filteredVehicles?.forEach((x: any) => {
      if (x.isChecked) {
        this.onSelectVehicle(x);
      }
      x.isChecked = false;
    });
  }

  onSelectDevice(device) {
    let ind = this.selectedDevices.findIndex(ele => ele.deviceId === device.deviceId);
    if(ind === -1){
      this.selectedDevices.push(device)
    }else{
      this.selectedDevices.splice(ind,1)
    }
  }

  onSelectVehicle(vehicle) {
    if (this.selectedVehicles.length && this.selectedVehicles.some(e => e.vin === vehicle.vin)) {
      this.selectedVehicles = this.selectedVehicles.filter(e => e.vin !== vehicle.vin);
    }
    else if (this.selectedVehicles.filter((x: any) => { if (x.vin === vehicle.vin) { return x } }).length) {
      this.selectedVehicles = this.selectedVehicles.filter((x: any) => { if (x.vin !== vehicle.vin) { return x } });
    } else {
      this.selectedVehicles.push(vehicle)
    }
  }
  onSelectDeviceView(device) {
    if (this.selectedDevicesView.length && this.selectedDevicesView.some(e => e.deviceId === device.deviceId)) {
      this.selectedDevicesView = this.selectedDevicesView.filter(e => e.deviceId !== device.deviceId);
    }
    this.onSelectDevice(device)
  }
  onSelectVehicleView(vehicle) {
    if (this.selectedVehicleView.length && this.selectedVehicleView.some(e => e.vin === vehicle.vin)) {
      this.selectedVehicleView = this.selectedVehicleView.filter(e => e.vin !== vehicle.vin);
    }
    else {
      this.filteredUnmappedVehicles = this.vehicles.filter(vehicle => {
        return !this.selectedVehicleView.some(selectedVehicle => selectedVehicle.vin === vehicle.vin);
      });
    }
    this.onSelectVehicle(vehicle)
  }
  performVehicleAssetMapping() {

    if (this.selectedGeofence.assetType === 'VEHICLE') {
      this.mapVehicleForGeofence();
    } else {
      this.vehicleAssetMapping();
    }
  }

  performVehicleAssetUnMapping() {
    if (this.selectedGeofence.assetType === 'VEHICLE') {
      this.unMapVehicleForGeofence();
    } else {
      this.vehicleAssetUnMapping();
    }
  }

  vehicleAssetUnMapping() {
    const updated_please_wait = this.translateService.instant(this.PLEASE_WAIT);
    const updated_geo_unmap_progress = this.translateService.instant(this.GEO_UNMAP_PROGRESS);
    const updated_success = this.translateService.instant(this.SUCCESS);
    const updated_geo_unmap_success = this.translateService.instant(this.GEO_UNMAP_SUCCESS);

    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.CONFIRM_ASSET_UNMAPPING",
        description: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.CONFIRM_ASSET_UNMAPPING_DESC',
        showLoading: false,
        showCompleted: false,
        showConfirm: true,
        type:TOASTER_TYPES.CONFIRMATION
      },
      disableClose: false
    });
    successPopup.afterClosed().subscribe((d) => {
      if (d?.data === "success") {
        this.intercom.showToaster(updated_please_wait, updated_geo_unmap_progress, TOASTER_TYPES.LOADING, 20);

        const deleteAssetMappingsReqDTO: DeleteAssetMappingsReqDTO = {
          assetIds: [],
        };


        let vehicleIds = this.selectedVehicles.map(vehicle => vehicle.vin);
        let deviceIds = this.selectedDevices.map(device => device.deviceId);

        if (this.selectedGeofence.assetType == 'DEVICE') {
          deleteAssetMappingsReqDTO.assetIds = deviceIds;
        } else {
          deleteAssetMappingsReqDTO.assetIds = vehicleIds;
        }


        this.geofenceAssetMappingControllerService.deleteGeofenceAssetMappingsByGeoIdAndAssetIdListUsingPUT(deleteAssetMappingsReqDTO, this.selectedGeofence.geofenceId).subscribe((resp: any) => {
          if (resp) {
            this.resetDeviceData();
            this.getAllAssetmappings();
            let successMessage = resp.message ? resp.message : updated_geo_unmap_success;
            this.intercom.showToaster(updated_success, successMessage, TOASTER_TYPES.SUCCESS);
          }
        }, (err) => {
          let errorDetail = err?.error?.detail||'undefined';
          let title = this.translateService.instant(this.GEO_UNMAP_FAILED);
          let desc = this.translateService.instant(this.GEO_UNMAP_FAILED_DUE, { errorDetail });
          if (err.status === 403) {
            title = this.translateService.instant(this.ACCESS_DENIED);
            desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
          }
          this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
        });
      } else {
        console.log("failure");
      }
    });
  }
  afterResetAssetMapping() {
    this.clearAllSelectedDevices();
    this.clearAllSelectedVehicles();
    this.vehicles = [];
    this.filteredVehicles = [];
  }
  vehicleAssetMapping() {
    const updated_please_wait = this.translateService.instant(this.PLEASE_WAIT);
    const updated_map_asset_to_geofence = this.translateService.instant(this.MAP_ASSET_TO_GEOFENCE);
    const updated_asset_mapped = this.translateService.instant(this.ASSET_MAPPED);
    const updated_success = this.translateService.instant(this.SUCCESS);

    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.CONFIRM_ASSET_MAPPING",
        description: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.CONFIRM_ASSET_MAPPING_DESC',
        showLoading: false,
        showCompleted: false,
        showConfirm: true,
        type:TOASTER_TYPES.CONFIRMATION
      },
      disableClose: false
    });
    successPopup.afterClosed().subscribe((d) => {
      if (d?.data === "success") {
        this.intercom.showToaster(updated_please_wait, updated_map_asset_to_geofence, TOASTER_TYPES.LOADING, 20);
        const geofenceAssetMapppingReqDTO: GeofenceAssetMapppingReqDTO = {
          assetIds: [],
          assetTypeName: 'VEHICLE',
          deviceTypeId: this.selectedGeofence.deviceTypeId,
          geofenceId: this.selectedGeofence.geofenceId
        };

        let vehicleIds = this.selectedVehicles.map(vehicle => vehicle.vin);
        let deviceIds = this.selectedDevices.map(device => device.deviceId);
        if (this.selectedGeofence.assetType == 'DEVICE') {
          geofenceAssetMapppingReqDTO.assetIds = deviceIds;
          geofenceAssetMapppingReqDTO.assetTypeName = 'DEVICE';
        } else {
          geofenceAssetMapppingReqDTO.assetIds = vehicleIds;
        }
        this.geofenceAssetMappingControllerService.createGeofenceAssetMappingUsingPOST(geofenceAssetMapppingReqDTO).subscribe((resp) => {
          if (resp) {
            this.resetDeviceData();
            this.getAllAssetmappings()
            let successMessage = resp.msg ? resp.msg : updated_asset_mapped;
            this.intercom.showToaster(updated_success, successMessage, TOASTER_TYPES.SUCCESS);
          }
        }, (err) => {
          let errorDetail = err?.error?.detail||'undefined';
          let title = this.translateService.instant(this.GEO_ASSET_MAP_FAILED);
          let desc = this.translateService.instant(this.GEO_ASSET_MAP_FAILED_DUE, { errorDetail });
          if (err.status === 403) {
            title = this.translateService.instant(this.ACCESS_DENIED);
            desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
          }
          this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
        })
      } else {
        console.log("failure");
      }
    });
  }
  getAllUsers() {
    this.userService.usersWithCustomerIdUsingGET(this.selectedCustomer.customerId, 0, 1000).subscribe((response: any) => {
      this.usersList = response.content.map((z: any) => ({
        ...z,
        displayText: `${z.firstName} ${z.lastName}`,
        userRoles: z.roleName,
        imageUrl: !z.imageUrl ? Utility.getProfileLetters(z.firstName, z.lastName) : z.imageUrl,
        userId: z.userId,
      }));
    });
  }
  showDropdownList(): void {
    this.showDropdown = true;
  }
  getProfileLetters(firstName = ' ', lastName = ' ') {
    return (firstName[0] + lastName[0]).trim().toUpperCase();
  }
  onSearch(query: string) {
    if (query.trim() === '') {
      this.showDropdown = true;
      this.filteredUsersList = [];
      return;
    }

    this.filteredUsersList = this.usersList.filter((user) =>
      Object.values(user).some((value) =>
        String(value).toLowerCase().includes(query.toLowerCase())
      )
    );
    this.showDropdown = true;
  }

  getAllGeofenceUsers(geofenceId) {
    this.geofenceUsers = this.selectedGeofence.users ? this.selectedGeofence.users.mappedUsers : [];
    this.geofenceUserMappingController.getListGeofenceUsersMappingByGeofenceIdUsingGET(geofenceId).subscribe((resp) => {
      this.geofenceUsers = resp.map((user: any) => ({
        ...user,
        email: user.username, // Replace email with username
        displayText: `${user.firstName} ${user.lastName}`, // Set displayText using firstName and lastName
      }));
      this.createdBy = this.geofenceUsers.length > 0 ? this.geofenceUsers[0]?.username : ''
    })
  }
  addUser(user) {
    const updated_please_wait = this.translateService.instant(this.PLEASE_WAIT);
    const updated_user_to_geo = this.translateService.instant(this.USER_TO_GEO);
    const updated_success = this.translateService.instant(this.SUCCESS);
    const updated_mapped_to_geofence = this.translateService.instant(this.MAPPED_TO_GEOFENCE);

    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.CONFIRM_GEOFENCE_USER",
        description: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.CONFIRM_GEOFENCE_USER_DESC',
        showLoading: false,
        showCompleted: false,
        showConfirm: true,
        type:TOASTER_TYPES.CONFIRMATION
      },
      disableClose: false
    });
    successPopup.afterClosed().subscribe((d) => {
      if (d?.data === "success") {
        this.intercom.showToaster(updated_please_wait, updated_user_to_geo, TOASTER_TYPES.LOADING, 20);
        const geofenceUserMappingReqDTO: GeofenceUserMappingReqDTO = {
          usersIds: [this.selectedUser.userId],
          geofenceId: this.selectedGeofence.geofenceId
        };

        this.geofenceUserMappingController.createGeofenceUserMappingUsingPOST(geofenceUserMappingReqDTO).subscribe((resp) => {
          if (resp) {
            this.onRowsChange();
            let successMessage = resp.msg ? resp.msg : updated_mapped_to_geofence;
            this.intercom.showToaster(updated_success, successMessage, TOASTER_TYPES.SUCCESS);

          }
        }, (err) => {
          let errorDetail = err?.error?.detail||'undefined';
          let title = this.translateService.instant(this.GEO_USER_MAP_FAILED);
          let desc = this.translateService.instant(this.GEO_USER_MAP_FAILED_DUE, { errorDetail });
          if (err.status === 403) {
            title = this.translateService.instant(this.ACCESS_DENIED);
            desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
          }
          this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
        })
      } else {
        console.log("failure");
      }
    });
  }


  onRowsChange() {
    this.getAllScheduleReports(this.selectedGeofence.geofenceId);
    this.getAllGeofenceUsers(this.selectedGeofence.geofenceId);
  }

  getAllAssetmappings() {
    if (this.selectedGeofence?.geofenceId) {
      this.geofenceAssetMappingControllerService.getAllGeofenceAssetMappingUsingGET(this.selectedGeofence.geofenceId).subscribe((resp) => {
        // this.extractGeoFenceAssets(resp.content);
        this.geofenceAssignedVehicleCount = resp.totalElements;
        if (resp.content[0].assetTypeName == 'VEHICLE') {
          this.getCountOfAllVehicles();

        } else {
          this.extractGeoFenceAssets(resp.content);
        }
      });
    }
  }
  downloadReport(event: any) {
    const updated_report_not_found = this.translateService.instant(this.REPORT_NOT_FOUND);
    const updated_try_again = this.translateService.instant(this.TRY_AGAIN);

    this.geofenceReportGeneratorControllerService.downloadPdfReportUsingGET(event.violationReportId).subscribe((response: any) => {
      // Create a download link and trigger the download
      const downloadLink = document.createElement('a');
      downloadLink.href = URL.createObjectURL(response);
      downloadLink.download = `${event.reportName}.pdf`; // Specify a filename for the downloaded file
      downloadLink.click();
    }, error => {
      this.intercom.showToaster(updated_report_not_found, updated_try_again, TOASTER_TYPES.ERROR);
    });
  }

  toggleViolationMap() {
    this.displayViolationMap = !this.displayViolationMap;
    if (this.displayViolationMap && this.selectedGeofence.geofenceShapeJson) {
      setTimeout(() => {
        this.violationMap = new Atlas.Map('violationGeoFenceMap', {
          center: this.getMapCenter(),
          zoom: this.selectedGeofence.geofenceBaseConfig.zoomLevel || this.defaultMapZoom,
          language: 'en-US',
          view: 'Auto',
          keyboardInteraction: true,
          showFeedbackLink: false,
          autoResize: true,
          authOptions: {
            authType: Atlas.AuthenticationType.subscriptionKey,
            subscriptionKey: '3FWH_Lw3lndw8Pe2af_3lOydNCwgN5Mp7oJjCGw94cA'
          }
        });
        this.violationMap.events.add('load', () => {
          //Construct a zoom control and add it to the map.
          this.violationMap.controls.add(new Atlas.control.ZoomControl(), {
            position: Atlas.ControlPosition.BottomRight
          });
          this.violationMap.controls.add(new FullscreenControl({
            style: 'auto'
          }), {
            position: Atlas.ControlPosition.BottomRight
          });
        });
        //Wait until the map resources are ready.
        this.violationMap.events.add('ready', () => {
          /*Create a data source and add it to the map*/
          let dataSource = new Atlas.source.DataSource();
          this.violationMap.sources.add(dataSource);
          // Add shape on the Azure map
          this.createShape(dataSource);
          // Create a polygon layer to render the filled in area
          // of the circle polygon, and add it to the map.
          this.violationMap.layers.add(new Atlas.layer.PolygonLayer(dataSource, null, {
            fillColor: 'rgba(0, 0, 255, 0.7)'
          }));

          this.setAllViolationMarkers();
        });
      }, 1200)

    }
  }



  setValidationColor(violation: string) {
    if (violation === 'ENTRY' || violation === 'INBOUND')
      return '#7fff00'
    else if (violation === 'EXIT' || violation === 'OUTBOUND')
      return 'red';
    return 'red'
  }

  setAllViolationMarkers(){
    let mapCenter = this.getMapCenter();
    for(let i=-1;i<this.violations.length;i++){
      let markers;
      if(i < 0){//
        markers = new Atlas.HtmlMarker({
          position: this.getMapCenter(),
          color: 'DarkBlue',
          draggable: true,
          popup: new Atlas.Popup({
            content: `
              <div class="atlas-popup">
                ${this.translateService.instant(this.GEOFENCE_NAME)}: ${this.selectedGeofence?.geofenceBaseConfig?.geofenceName}<br/>
                ${this.translateService.instant(this.LATITUDE)}: ${this.mapCenterLat}<br />
                ${this.translateService.instant(this.LONGITUDE)}: ${this.mapCenterLng}
              </div>
            `,
            pixelOffset: [0, -30]
          })
        });
      }
      else{
        markers = new Atlas.HtmlMarker({
          // htmlContent: `<div><div class='pin' st="background:red"></div><div class='pulse'></div></div>`,
          color: this.setValidationColor(this.violations[i]?.violationType),
          position: [this.violations[i]?.longitude, this.violations[i]?.latitude],
          popup: new Atlas.Popup({
            content: `<div class="atlas-popup">VIN: ${this.violations[i]?.assetId}<br/>Datetime: ${this.violations[i]?.violatedAt}<br />Type: ${this.violations[i]?.violationType}</div>`,
            pixelOffset: [0, -30]
          })
        })
      }

      // Add a click event listener 
      this.violationMap.events.add('click', markers, () => {
        this.violationMap.setCamera({
          zoom: this.selectedGeofence.geofenceBaseConfig.zoomLevel || this.defaultMapZoom,
          center: markers.getOptions().position
        });
        markers.togglePopup();
      });
      //Add the marker to the map.
      this.violationMap.markers.add(markers);
    }
    
  }


  getCountOfAllVehicles() {
    this.vehicleResourceService.getAllVehicleDetailsUsingGET(
      this.selectedCustomerId,
      undefined,
      undefined,
      undefined,
      0,
      undefined,
      1, //size
      undefined, //sort
      undefined).subscribe((resp: any) => {
        this.totalVehicleCountForGeofence = resp.totalElements;
      }, (err) => {
        //Error Message
        let errorDetail = err?.error?.detail;
        let title = this.translateService.instant(this.VEHICLE_LOADING_FAILED);
        let desc = this.translateService.instant(this.VEHICLE_LOADING_FAILED_DUE, { errorDetail });
        this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
      });
  }


  onViewDetailsClick() {
    this.mappedVehiclesForGeo = [];
    this.mappedVehiclesForGeoBackupVariable = [];
    this.unMappedVehiclesForGeo = [];
    this.unMappedVehiclesForGeoBackupVariable = [];

    console.log(this.selectedGeofence.assetType);
    if (this.selectedGeofence.assetType === 'VEHICLE') {
      this.geofenceAssetMappingControllerService.getAllGeofenceAssetMappingUsingGET(this.selectedGeofence.geofenceId,0,this.geofenceAssignedVehicleCount).subscribe((resp) => {
        let mappedVehiclesVin = resp.content.map((ele:any) => {
          return ele.assetId;
        });
        this.mappedVehiclesForGeoVins = mappedVehiclesVin;
        this.getAllVehicleDetails();
      });
    }

    else if (this.selectedGeofence.assetType === 'DEVICE') {
      this.getAllAssetmappings();
    }
  }


  getAllVehicleDetails(){
    this.vehicleResourceService.getAllVehicleDetailsUsingGET(this.selectedCustomerId, undefined, undefined, undefined,
      0, undefined, this.totalVehicleCountForGeofence,['faultStatus,desc']).subscribe((resp: any) => {
        this.allVehiclesList = resp.content;
        this.createMappedVehicleArray();
      }, (err) => {
        //Error Message
        let errorDetail = err?.error?.detail;
        let title = this.translateService.instant(this.VEHICLE_LOADING_FAILED);
        let desc = this.translateService.instant(this.VEHICLE_LOADING_FAILED_DUE, { errorDetail });
        this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
      });
  }

  createMappedVehicleArray(){
    this.mappedVehiclesForGeoVins.forEach(ele => {
      let obj = this.allVehiclesList.find(element => ele === element.vin);
      if(obj){
        this.mappedVehiclesForGeo.push(obj);
      }
    });
    console.log('All mapped veh -> ', this.mappedVehiclesForGeo);
    this.mappedVehiclesForGeoBackupVariable = this.mappedVehiclesForGeo;

    this.unMappedVehiclesForGeo = this.allVehiclesList.filter(ele => !this.mappedVehiclesForGeoVins.includes(ele.vin));
    console.log('All unMappedVehiclesForGeo veh -> ', this.unMappedVehiclesForGeo);
    this.unMappedVehiclesForGeoBackupVariable = this.unMappedVehiclesForGeo

    this.handleMappedVehiclePagination();
    this.handleUnMappedVehiclePagination();

  }

  afterSelectingPageSizeForMapped(e){
    this.CURR_PAGE_MAPPED = 1;
    this.selectedPageSizeForMapped = e.value;
    this.handleMappedVehiclePagination();
  }

  afterPageSelectedForMapped(e){
    this.CURR_PAGE_MAPPED = e;
  }

  afterSelectingPageSizeForUnMapped(e){
    this.CURR_PAGE_UNMAPPED = 1;
    this.selectedPageSizeForUnMapped = e.value;
    this.handleUnMappedVehiclePagination();

  }

  afterPageSelectedForUnMapped(e){
    this.CURR_PAGE_UNMAPPED = e;
  }

  handleMappedVehiclePagination(){
    this.paginatedMappedVehiclesForGeo = PaginationComponent.processPages(this.mappedVehiclesForGeo,this.PAGES_MAPPED,this.selectedPageSizeForMapped);
    this.PAGES_MAPPED = this.paginatedMappedVehiclesForGeo.length;
  }

  handleUnMappedVehiclePagination(){
    this.paginatedUnMappedVehiclesForGeo = PaginationComponent.processPages(this.unMappedVehiclesForGeo,this.PAGES_UNMAPPED,this.selectedPageSizeForUnMapped);
    this.PAGES_UNMAPPED = this.paginatedUnMappedVehiclesForGeo.length;
  }

  onSelectMappedVehicle(item){
    let index = this.listOfVehiclesForUnMapping.findIndex(ele => ele === item.vin);
    if(index === -1){
      this.listOfVehiclesForUnMapping.push(item.vin);
    }else{
      this.listOfVehiclesForUnMapping.splice(index,1);
    }
    console.log(this.listOfVehiclesForUnMapping);
  }

  onSelectUnMappedVehicle(item){
    let index = this.listOfVehiclesForMapping.findIndex(ele => ele === item.vin);
    if(index === -1){
      this.listOfVehiclesForMapping.push(item.vin);
    }else{
      this.listOfVehiclesForMapping.splice(index,1);
    }
    console.log(this.listOfVehiclesForMapping);
  }


  unMapVehicleForGeofence(){

    if (this.listOfVehiclesForUnMapping.length === 0) {
      const updated_select_asset = this.translateService.instant(this.SELECT_ASSET);  
      this.intercom.showToaster(updated_select_asset, '', TOASTER_TYPES.ERROR);
      return;
    }else{
      this.unMapVehicleApiCall()
    }
  }

  unMapVehicleApiCall() {

    const updated_success = this.translateService.instant(this.SUCCESS);
    const updated_geo_unmap_success = this.translateService.instant(this.GEO_UNMAP_SUCCESS);

    const UnMapVehicleConfirmationPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.CONFIRM_ASSET_UNMAPPING",
        description: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.CONFIRM_ASSET_UNMAPPING_DESC',
        type: TOASTER_TYPES.CONFIRMATION
      },
      disableClose: false
    });
    UnMapVehicleConfirmationPopup.afterClosed().subscribe((d) => {
      if (d?.data === "success") {
        const requestObj = {
          assetIds: this.listOfVehiclesForUnMapping,
        };
        this.geofenceAssetMappingControllerService.deleteGeofenceAssetMappingsByGeoIdAndAssetIdListUsingPUT(requestObj, this.selectedGeofence.geofenceId).subscribe((resp: any) => {
          if (resp) {
            this.vehicleSideNav.close();
            this.getAllAssetmappings();
            let successMessage = resp.message ? resp.message : updated_geo_unmap_success;
            this.intercom.showToaster(updated_success, successMessage, TOASTER_TYPES.SUCCESS);
          }
        }, (err) => {
          let errorDetail = err?.error?.detail;
          let title = this.translateService.instant(this.GEO_UNMAP_FAILED);
          let desc = this.translateService.instant(this.GEO_UNMAP_FAILED_DUE, { errorDetail });
          this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
        });
      }
    });
  }


  mapVehicleForGeofence(){

    if (this.listOfVehiclesForMapping.length === 0) {
      const updated_select_asset = this.translateService.instant(this.SELECT_ASSET);  
      this.intercom.showToaster(updated_select_asset, '', TOASTER_TYPES.ERROR);
      return;
    }else{
      this.mapVehicleApiCall()
    }
  }

  mapVehicleApiCall() {

    const updated_asset_mapped = this.translateService.instant(this.ASSET_MAPPED);
    const updated_success = this.translateService.instant(this.SUCCESS);

    const mappingConfirmationPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.CONFIRM_ASSET_MAPPING",
        description: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.CONFIRM_ASSET_MAPPING_DESC',
        type: TOASTER_TYPES.CONFIRMATION
      },
      disableClose: false
    });
    mappingConfirmationPopup.afterClosed().subscribe((d) => {
      if (d?.data === "success") {
        const geofenceAssetMapppingReqDTO: GeofenceAssetMapppingReqDTO = {
          assetIds: this.listOfVehiclesForMapping,
          assetTypeName: 'VEHICLE',
          deviceTypeId: this.selectedGeofence.deviceTypeId,
          geofenceId: this.selectedGeofence.geofenceId
        };

        this.geofenceAssetMappingControllerService.createGeofenceAssetMappingUsingPOST(geofenceAssetMapppingReqDTO).subscribe((resp) => {
          if (resp) {
            this.vehicleSideNav.close();
            this.getAllAssetmappings();
            let successMessage = resp.msg ? resp.msg : updated_asset_mapped;
            this.intercom.showToaster(updated_success, successMessage, TOASTER_TYPES.SUCCESS);
          }
        }, (err) => {
          let errorDetail = err?.error?.detail;
          let title = this.translateService.instant(this.GEO_ASSET_MAP_FAILED);
          let desc = this.translateService.instant(this.GEO_ASSET_MAP_FAILED_DUE, { errorDetail });
          this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
        })
      }
    });
  }

  vehicleSideNavClose() {
    console.log('--------- close start ---------- ');

    this.mappedVehiclesForGeo = [];
    this.paginatedMappedVehiclesForGeo = [[]];
    this.mappedVehiclesForGeoVins = [];
    this.unMappedVehiclesForGeo = [];
    this.paginatedUnMappedVehiclesForGeo = [];
    this.listOfVehiclesForUnMapping = [];
    this.listOfVehiclesForMapping = [];
    this.mappedVehiclesForGeoBackupVariable = [];
    this.unMappedVehiclesForGeoBackupVariable = [];
    this.searchVehicleForMapped = '';
    this.searchVehicleForUnMapped = '';
    this.selectedPageSizeForMapped = 15;
    this.PAGES_MAPPED = 0;
    this.CURR_PAGE_MAPPED = 1;

    this.selectedPageSizeForUnMapped = 15;
    this.PAGES_UNMAPPED = 0;
    this.CURR_PAGE_UNMAPPED = 1;

    this.vehicleSortByForMapped = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.SORT_BY';
    this.vehicleSortByForUnMapped = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.SORT_BY';

    if (this.sortByForUnMapped) {
      this.sortByForUnMapped.setValue('ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.SORT_BY');
    }
    if (this.sortByForMapped) {
      this.sortByForMapped.setValue('ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.SORT_BY');
    }

  }


  afterVehicleSortTypeSelected(event) {
    if (this.activeTab === this.MAPPED_VEHICLES) {
      this.vehicleSortByForMapped = event.key;
      if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_ASCENDING') {
        this.mappedVehiclesForGeo = this.mappedVehiclesForGeo.sort((a, b) => (a[event.value] > b[event.value]) ? 1 : -1);
      } else {
        this.mappedVehiclesForGeo = this.mappedVehiclesForGeo.sort((a, b) => (a[event.value] < b[event.value]) ? 1 : -1);
      }
      this.handleMappedVehiclePagination();

    } else if (this.activeTab === this.MAP_MORE_VEHICLES) {
      this.vehicleSortByForUnMapped = event.key;
      if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_ASCENDING') {
        this.unMappedVehiclesForGeo = this.unMappedVehiclesForGeo.sort((a, b) => (a[event.value] > b[event.value]) ? 1 : -1);
      } else {
        this.unMappedVehiclesForGeo = this.unMappedVehiclesForGeo.sort((a, b) => (a[event.value] < b[event.value]) ? 1 : -1);
      }
      this.handleUnMappedVehiclePagination();
    }

  }

  handleSearchForVehicle(e) {
    const text = e.toLowerCase();
    if (this.activeTab === this.MAPPED_VEHICLES) {
      if (text){
        this.mappedVehiclesForGeo = this.mappedVehiclesForGeoBackupVariable.filter((x: any) => x.vin.toLowerCase().includes(text));
      } else {
        this.mappedVehiclesForGeo = this.mappedVehiclesForGeoBackupVariable;
      }
      this.CURR_PAGE_MAPPED = 1;
      this.handleMappedVehiclePagination();

    } else if (this.activeTab === this.MAP_MORE_VEHICLES) {
      if (text){
        this.unMappedVehiclesForGeo = this.unMappedVehiclesForGeoBackupVariable.filter((x: any) => x.vin.toLowerCase().includes(text));
      } else {
        this.unMappedVehiclesForGeo = this.unMappedVehiclesForGeoBackupVariable;
      }
      this.CURR_PAGE_UNMAPPED = 1;
      this.handleUnMappedVehiclePagination();
    }
  }

  resetDeviceData(){
    this.devices?.forEach((x: any) => {
      x.isChecked = false;
    });
    this.selectedDevices = [];
    this.selectedDevicesView = [];
  }


}
