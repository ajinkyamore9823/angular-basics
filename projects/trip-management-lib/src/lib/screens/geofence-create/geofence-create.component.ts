import { Component, OnInit, ChangeDetectionStrategy, ElementRef, ViewChild, Input, OnDestroy } from '@angular/core';
import {UntypedFormBuilder, UntypedFormGroup, FormControl, Validators} from '@angular/forms';
import { Router } from '@angular/router';
import { ErrorHandlingService, IntercomService,PaginationComponent, TOASTER_TYPES, PopupComponent, UserAuthority } from 'common-lib';
import {STEPPER_GLOBAL_OPTIONS} from '@angular/cdk/stepper';
import { MatStepper } from '@angular/material/stepper';
import {DeviceControllerService, VehicleResourceService, GeofenceConfigControllerService, GeofenceAssetMappingControllerService, DeviceTypeControllerService} from 'api-lib';
import { GeofenceConfigurationRequestDTO, GeofenceAssetMapppingReqDTO } from 'api-lib';
import * as Atlas from 'azure-maps-control';
import * as AtlasDrawingTools from 'azure-maps-drawing-tools';
import  moment from 'moment';
import { MatDialog } from '@angular/material/dialog';
import * as AtlasRest from 'azure-maps-rest';
import { Subscription } from 'rxjs';
import { TranslateService } from '@ngx-translate/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { MatSelect } from '@angular/material/select';
import * as _ from 'lodash';

// const moment = moment_;

export interface PeriodicElement {
  name: string;
  mobile: string;
  email: string;
  registerOn: string;
}

const DRIVER_DATA: PeriodicElement[] = [
  {name: 'Robert', mobile: '02123', email: 'robert@test.com', registerOn: '01/11/22'},
  {name: 'Sam', mobile: '02123', email: 'sam@test.com', registerOn: '01/11/22'},
  {name: 'Peter', mobile: '02123', email: 'peter@test.com', registerOn: '01/11/22'},
  {name: 'Rohan', mobile: '02123', email: 'rohan@test.com', registerOn: '01/11/22'},
  {name: 'Jai', mobile: '02123', email: 'jai@test.com', registerOn: '01/11/22'},
];

declare let FullscreenControl;
@Component({
  selector: 'lib-geofence-create',
  templateUrl: './geofence-create.component.html',
  styleUrls: ['./geofence-create.component.scss'],
  providers: [
    {
      provide: STEPPER_GLOBAL_OPTIONS,
      useValue: {displayDefaultIndicatorType: false},
    },
  ],
  changeDetection: ChangeDetectionStrategy.Default
})
export class GeofenceCreateComponent implements OnInit, OnDestroy {

  GEO_ASSET_MAP_FAILED = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEO_ASSET_MAP_FAILED';
  GEO_ASSET_MAP_FAILED_DUE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEO_ASSET_MAP_FAILED_DUE';
  SELECT_DEVICE_TYPE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SELECT_DEVICE_TYPE';
  SELECT_DEVICE_TYPE_FILTER = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SELECT_DEVICE_TYPE_FILTER';
  DEVICES_LOAD_FAILED = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.DEVICES_LOAD_FAILED';
  DEVICES_LOAD_FAILED_DUE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.DEVICES_LOAD_FAILED_DUE';
  VEHICLE_LOADING_FAILED = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.VEHICLE_LOADING_FAILED';
  VEHICLE_LOADING_FAILED_DUE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.VEHICLE_LOADING_FAILED_DUE';
  INVALID_SEARCH = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.INVALID_SEARCH';
  NO_SEARCH_FOUND = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.NO_SEARCH_FOUND';
  INVALID_GEOFENCE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.INVALID_GEOFENCE';
  PLS_DRAW_SHAPE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.PLS_DRAW_SHAPE';
  GEO_NAME = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEO_NAME';
  GEO_DESC = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEO_DESC';
  PLEASE_WAIT = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.PLEASE_WAIT';
  CREATING_NEW_GEO = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.CREATING_NEW_GEO';
  SUCCESS = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SUCCESS';
  GEO_CREATED_SUCCESS = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEO_CREATED_SUCCESS';
  GEO_CREATION_FAILED = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEO_CREATION_FAILED';
  GEO_CREATION_FAILED_DUE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEO_CREATION_FAILED_DUE';
  UPDATING_GEO_DETAILS = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.UPDATING_GEO_DETAILS';
  GEO_UPDATED_SUCCESS = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEO_UPDATED_SUCCESS';
  GEO_UPDATION_FAILED = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEO_UPDATION_FAILED';
  GEO_UPDATION_FAILED_DUE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEO_UPDATION_FAILED_DUE';
  PLEASE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.PLEASE';
  SELECT_START_DATE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SELECT_START_DATE';
  DRAW_SHAPE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.DRAW_SHAPE';
  SELECT_CORRECT_SHAPE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SELECT_CORRECT_SHAPE';
  SELECT_VIOLATION_REPORT = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SELECT_VIOLATION_REPORT';
  SELECT_ALERT_TYPE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SELECT_ALERT_TYPE';
  GEO_ID_MISSING_DESC = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEO_ID_MISSING_DESC';
  SELECT_ASSET_VEHICLE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SELECT_ASSET_VEHICLE';
  INVALID_DATE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.INVALID_DATE';
  SELECT_VALID_END = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SELECT_VALID_END';
  PAST_START_SELECTED = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.PAST_START_SELECTED';
  PAST_END_SELECTED = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.PAST_END_SELECTED';
  ACCESS_DENIED = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.ACCESS_DENIED';
  NOT_HAVE_PERMISSION = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.NOT_HAVE_PERMISSION';
  FILL_MISSING_DETAILS = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.FILL_MISSING_DETAILS';
  FILL_INFO_FOR_FORM = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.FILL_INFO_FOR_FORM';
  MAP_ASSET_TO_GEOFENCE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.MAP_ASSET_TO_GEOFENCE';
  ASSET_MAPPED = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.ASSET_MAPPED';
  VEHICLE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.VEHICLE';
  CONFIRM_ASSET_RESET = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.CONFIRM_ASSET_RESET';
  CONFIRM_ASSET_RESET_DESC = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.CONFIRM_ASSET_RESET_DESC';
  DEVICE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.DEVICE';
  DEVICES = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.DEVICES';
  DEVICE_GROUPS = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.DEVICE_GROUPS';
  CIRCLE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.CIRCLE';
  RECTANGLE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.RECTANGLE';
  POLYGON = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.POLYGON';
  CONFIRM_RESET = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.CONFIRM_RESET';
  CONFIRM_RESET_DESC = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.CONFIRM_RESET_DESC';

  @ViewChild('stepper') public myStepper: MatStepper;
  @ViewChild('dgnShape') elShape: any;
  @ViewChild('dgnViolation') elViolation: any;
  @ViewChild('dgnAlert') elAlert: any;
  @ViewChild('dgnAssetType') elAssetType: any;
  @ViewChild('dgnFilter') elFilter: any;
  @ViewChild('dgnConnection') elConnection: any;
  @ViewChild('dgnFaultCode') elFaultCode: any;
  @ViewChild('dgnOperationalState') elOperationalState: any;
  @ViewChild('dgnPagePer') elPagePer: any;
  @ViewChild('menu') menu;
  @ViewChild('vehicleMenu') vehicleMenu;
  @Input() public showMenu = false;
  @Input() public showVehicleMenu = false;
  //calendar parameters
  @Input('show') showCal = false;
  @ViewChild('toDateTime') toDateTimeEl: any;
  @ViewChild('fromDateTime') fromDateTimeEl: any;
  @ViewChild('ndgFPg') elPagination: any
  isCompValid : boolean = false;
  fromDate:any = new Date(new Date().getTime() + 5 * 60000).toLocaleString('en-US', { hour12: true });
  toDate:any;
  showCal2 = false;  
  geoFenceId: any;
  map: Atlas.Map;
  mapKey: string;
  mapCenter: any;
  defaultMapZoom = 2;
  defaultMapCenter = [-100.000000, 41.500000];
  defaultMapStyle = 'road'
  mapZoom: any;
  drawingManager: AtlasDrawingTools.drawing.DrawingManager;
  shapeCircleRadius: any;
  shapeCenterLat: any;
  shapeCenterLng: any;
  searchName: any;
  mapShapeJSON: any;
  location = '';
  firstFormGroup: UntypedFormGroup;
  secondFormGroup: UntypedFormGroup;
  thirdFormGroup: UntypedFormGroup;
  contentOptions = {
    createBtn: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.NEXT',
    cancleBtn: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.CANCEL',
    tab: ['ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.CREATE_GEOFENCE'],
    onCreateClicked: this.saveGeoFence.bind(this),
    onCancleClicked: this.cancelClicked.bind(this),
    permissions:[UserAuthority.GEOFENCE.CREATE_GEOFENCE_CONFIG,UserAuthority.GEOFENCE.CREATE_GEOFENCE_CONFIG],
  };
  shapeOptions = [
    {
      key: 'Circle',
      value: 'CIRCLE'
    },
    {
      key: 'Rectangle',
      value: 'RECTANGLE'
    },
    {
      key: 'Polygon',
      value: 'POLYGON'
    },
    // {
    //   key: 'Custom',
    //   value: 'CUSTOM'
    // }
  ];
  selectedShapeOption: string;
  violationTypeOptions = [
    {
      key: 'Incoming Vehicle',
      value: 'INBOUND'
    },
    {
      key: 'Outgoing Vehicle',
      value: 'OUTBOUND'
    },
    {
      key: 'Both',
      value: 'INBOUND_OUTBOUND'
    }
  ];
  selectedViolationTypeOption = this.violationTypeOptions[2].key;
  alertTypeOptions = [
    // {
    //   alertType: 'SMS'
    // },
    {
      alertType: 'EMAIL'
    }
  ];
  selectedAlertTypeOption = this.alertTypeOptions[0].alertType;
  assetTypeOptions = [
    {
      assetType: this.VEHICLE
    },
    {
      assetType: this.DEVICE
    }
  ];
  selectedAssetTypeOption: string;
  filterTypeOptions = [
    {
      filterType: this.DEVICES
    },
    {
      filterType: this.DEVICE_GROUPS
    },
    // {
    //   filterType: 'Assigned Drivers'
    // }
  ];
  selectedFilterTypeOption: string;
  deviceTypeOptions: any = [];
  selectedDeviceTypeOption: string;
  deviceType: any = false;
  connectionStatusOptions = [
    {
      key: 'COMMON.ANY_STATUS',
      value: ''
    },
    {
      key: 'COMMON.CONNECTED',
      value:'Connected'
    },
    {
      key: 'COMMON.DISCONNECTED',
      value:'Offline'
    },
  ];
  selectedConnectionStatusOption: string;
  faults = [
    {
      type: 'None'
    },
    {
      type: 'Degraded'
    },
    {
      type: 'Out of Service'
    }
  ];
  faultsList: any = [];
  faultCodeOptions = [
    {
      type: 'COMMON.ANY_FAULT'
    },
    {
      type: 'COMMON.SELECT_FAULT_CODE'
    },
    {
      type: 'COMMON.NO_FAULTS'
    },
    {
      type: 'COMMON.UNFILTERED'
    },
  ];
  operationalStatuses = [
    {
      status: 'COMMON.ANY_STATUS'
    },
    {
      status: 'In Operation'
    },
    {
      status: 'Not In Operation'
    }
  ]
  selectedOperationalStatus: string ;
  faultSelectionType = '';
  selectedFaultCode: any;
  selectedFaultCodeOption: string;
  driverTypeOptions = [];
  selectedDriverTypeOption:string;
  selectedAlerts: any[];
  alertList: string[] = ['Notification', 'Email', 'SMS'];
  rangeMin: 0;
  rangeMax: 2000;
  searchModel = "";
  searchSelectedDeviceModel: string;
  searchSelectedVehicleModel: string;
  searchDevices = [];
  searchVehicles = [];
  showView = 'grid';
  deviceCardList = [
    {
      deviceId: '0001',
      status: 'Not in Opertation',
      faultCode: '4246'
    },
    {
      deviceId: '0002',
      status: 'Not in Opertation',
      faultCode: '4247'
    },
    {
      deviceId: '0003',
      status: 'Not in Opertation',
      faultCode: 'None'
    },
    {
      deviceId: '0004',
      status: 'Not in Opertation',
      faultCode: '4246'
    },
    {
      deviceId: '0005',
      status: 'Not in Opertation',
      faultCode: 'None'
    }
  ];
  selectOptions = [
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SELECT_ALL_SHOWN_ON_PAGE'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SELECT_ALL_DEVICES'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.CLEAR_PAGE_SELECTION'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.CLEAR_ALL_SELECTION'
    }
  ];
  selectVehicleOptions = [
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SELECT_ALL_SHOWN_ON_PAGE'
    },
    {
      key: 'COMMON.SELECT_ALL_VEHICLES'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.CLEAR_PAGE_SELECTION'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.CLEAR_ALL_SELECTION'
    }
  ];
  vehicles: any = [];
  displayedColumns: string[] = ['name', 'mobile', 'email', 'registerOn'];
  dataSource = DRIVER_DATA;
  devices: any = [];
  deviceList: any = [];
  selectedCustomer: any;
  sortType = [];
  selectedDevices: any = [];
  selectedVehicles: any = [];
  deviceCols = [];
  vehicleCols = [];
  agencies: any = [];
  selectedAgency: any;
  operators:any = [];
  selectedOperator:any;
  devicePositions = [];
  selectedDevicePosition: any;
  filteredDevices = [];
  filteredVehicles = [];
  filteredSelectedDevices: any;
  selectedDevicesView: any;
  selectedVehicleView: any;
  vehicleSortOptions = [
    {
      key: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SORT_BY_ASCENDING',
      value: 'chassisNo'
    },
    {
      key: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SORT_BY_DESCENDING',
      value: 'chassisNo'
    }
  ];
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
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_AGENCY_NAMESort by Agency Name',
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
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DESCENDINGSort by Descending',
      value: 'title'
    }
  ];
  selectCols = [
    {
      name: 'Operational Status',
      value: 'operationalStatus',
      selected: true
    },
    {
      name: 'Fault Codes',
      value: 'activeFaults',
      selected: true
    },
    {
      name: 'Agency Name',
      value: 'agencyName'
    },
    {
      name: 'Operator Name',
      value: 'operatorName'
    },
    {
      name: 'Facility Name',
      value: 'facilityName'
    },
    {
      name: 'Bus ID',
      value: 'vehicleId'
    },
    {
      name: 'Device Position',
      value: 'position'
    },
    {
      name: 'Station Name',
      value: 'stationName'
    },
    {
      name: 'Sub Station Name',
      value: 'subStationName'
    },
    {
      name: 'Station Device Position',
      value: 'stationDevicePosition'
    },
    {
      name: 'Gate Array Name',
      value: 'arrayName'
    }
  ];
  filterCriteriaForDevices = {
    deviceTypeId: "",
    selectedConnectionStatus: "",
    selectedAgencies: "",
    selectedDevicePositions: "",
    selectedOperators: "",
    selectedFaultsStatus:"",
    selectedOperationalStatus:""
  };

  // Pagination VARIABLES
  CURR_PAGE = 1;
  PAGES = 0;
  pageSizeOptions = [];
  selectedPageSize = 100;

  //Edit geofence
  selectedGeofence: any;
  editPageOpen: boolean = false;

  //map params
  @ViewChild('mapSearchInput') public mapSearchInput: ElementRef;
  @ViewChild('resultList') public resultList: ElementRef;
  @ViewChild('loadingIcon') public loadingIcon: ElementRef;
  mapSearchURL: any;
  mapDatasource: any;
  mapLayer: any;
  mapPopup: any;
  mapSearchResults = [];
  shapeType: any;
  selectedCustomerSubscription: Subscription;
  selectedCustomerId;

  //---------------- VEHICLE variables start here ----------------
  originalTotalRecordSizeOfVehicle;
  selectedVehicleBrands: any;
  selectedFuelType: any;
  VEHICLE_CURR_PAGE: number = 1;
  SearchTextForVehicle: any;
  selectedVehicleType: any;
  totalVehicleCount = 0;
  PAGES_FOR_VEHICLE = 0;
  pageSizeOptionsForVehicle = [{ value: 10 }, { value: 15 }, { value: 20 },{ value: 30 }, { value: 50 },{ value: 100 }];
  selectedPageSizeForVehicle = 15;
  selectedVehiclesList = [];
  @ViewChild('paginationOfVehicle') paginationOfVehicle: any
  selectedVehicleViewOriginalData

  vehicleTypes = [];
  vehicleBrands = [];
  fuelTypes = [];
  @ViewChild("vehicleTypeDrop") public vehicleTypeDrop: MatSelect;
  @ViewChild("fuelTypeDrop") public fuelTypeDrop: MatSelect;
  @ViewChild("vehicleBrandDrop") public vehicleBrandDrop: MatSelect;
  private debounceVehicleSearchFun = _.debounce(() => this.getVehicleList(true), 1000, true);

  pageSizeOptionsForSelectedVeh = [
    { value: "10" },
    { value: "15" },
    { value: "20" },
    { value: "30" },
    { value: "50" },
  ];
  selectedPageSizeForSelectedVeh = 20;
  PAGES_FOR_SELECTED_VEH = 10;
  CURR_PAGE_SELECTED_VEH = 1;
  paginatedSelectedVehicles = [[]];


  //---------------- VEHICLE variables ends here ----------------

  // selectedCustomerSubscription: Subscription;
  // selectedCustomerId;
  
  constructor(
    private router: Router,
    private _formBuilder: UntypedFormBuilder, 
    private dialog: MatDialog,
    public intercom: IntercomService,
    public errorHandlingService: ErrorHandlingService,
    private deviceController: DeviceControllerService,
    public vehicleResourceService: VehicleResourceService,
    private geofenceConfigControllerService: GeofenceConfigControllerService,
    private geofenceAssetMappingControllerService: GeofenceAssetMappingControllerService,
    private deviceTypeControllerService: DeviceTypeControllerService,
    public translateService :TranslateService,
    private ngxSpinnerService: NgxSpinnerService) { 

      this.firstFormGroup = this._formBuilder.group({
        geoFenceName: ['', Validators.required],
        geoFenceDescription: ['', Validators.required]
      });
      this.secondFormGroup = this._formBuilder.group({
        location: ['', Validators.required]
      });
      this.thirdFormGroup = this._formBuilder.group({
        //Form controls
      }); 
      this.deviceCols = ['operationalStatus', 'activeFaults'];
      this.vehicleCols = ['vin'];
    }


    ngOnDestroy(): void {
      this.selectedCustomerSubscription.unsubscribe();
    }
  
  ngOnInit(): void {
    this.getDeviceTypes();
    this.fetchMap();
    this.selectedCustomer = this.intercom.getPersist('selectedCustomer');
    //customer Id integration
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      if(data && data?.customerId){
        this.selectedCustomerId = data.customerId;
      }
    });
    this.editPageOpen = this.checkEditPageOpen();
    if(this.editPageOpen) {
      this.selectedGeofence = this.intercom.getPersist('selectedGeofence');
      this.contentOptions.tab = ['Edit GeoFence'];
      this.setEditGeofenceDetails();
    }
    document.addEventListener('click', (e) => {
      if (this.menu && !this.menu.nativeElement.contains(e.target)) {
        this.showMenu = false;
      }
    });
    document.addEventListener('click', (e) => {
      if (this.vehicleMenu && !this.vehicleMenu.nativeElement.contains(e.target)) {
        this.showVehicleMenu = false;
      }
    });
  }

  // ngOnDestroy(): void {
  //   this.selectedCustomerSubscription.unsubscribe();
  // }

  ngAfterViewInit() {
    //Set stepper header width
    const stepperHeaderWidth = this.editPageOpen ? '30%' : '60%';
    document.documentElement.style.setProperty('--stepper-width', stepperHeaderWidth);
  }

  checkEditPageOpen() {
    let routeDetails = this.router.url.split('/');
    return routeDetails[routeDetails.length - 1] === 'geofence-edit' ? true : false;
  }

  setEditGeofenceDetails() {
    const geofenceName = this.selectedGeofence.geofenceBaseConfig.geofenceName;
    const geofenceDesc = this.selectedGeofence.geofenceBaseConfig.geofenceDesc;
    const location = this.selectedGeofence.geofenceBaseConfig.location;
    const shapeType = this.selectedGeofence.geofenceBaseConfig.shape.geofenceShapeName;
    const violationType = this.selectedGeofence.geofenceBaseConfig.violation.violationTypeName;
    const alertType = this.selectedGeofence.geofenceBaseConfig.alert.alertTypeName;

    this.firstFormGroup.controls['geoFenceName'].setValue(geofenceName);
    this.firstFormGroup.controls['geoFenceDescription'].setValue(geofenceDesc);
    this.secondFormGroup.controls['location'].setValue(location);
    this.firstFormGroup.get('geoFenceName').disable();
    this.fromDate = moment(this.selectedGeofence.geofenceBaseConfig.startDate, 'YYYY-MM-DD HH:mm:ss');
    this.toDate = this.selectedGeofence.geofenceBaseConfig.endDate ? moment(this.selectedGeofence.geofenceBaseConfig.endDate, 'YYYY-MM-DD HH:mm:ss') : this.selectedGeofence.geofenceBaseConfig.endDate;
    this.selectedShapeOption = this.shapeOptions.find(shape => shape.value === shapeType).key;
    this.selectedViolationTypeOption = this.violationTypeOptions.find(violation => violation.value === violationType).key;
    this.selectedAlertTypeOption = alertType;
    this.mapShapeJSON = this.selectedGeofence.geofenceShapeJson;
    this.mapZoom = this.selectedGeofence.geofenceBaseConfig.zoomLevel;
  }

  getDeviceList() {
    const updated_select_device_type = this.translateService.instant(this.SELECT_DEVICE_TYPE);
    const updated_select_device_type_filter = this.translateService.instant(this.SELECT_DEVICE_TYPE_FILTER);

    if(!this.filterCriteriaForDevices.deviceTypeId) {
      this.elConnection.resetLabel();
      this.elFaultCode.resetLabel();
      this.elOperationalState.resetLabel();
      this.intercom.showToaster(updated_select_device_type, updated_select_device_type_filter, TOASTER_TYPES.ERROR);
      return;
    }
    this.getFilterCriteriaDevices();
    const filter = this.createFilterCriteria();
    this.deviceController.getDeviceDetailsBySearchUsingPOST(filter, 0, 2000, this.sortType).subscribe((x: any) => {
      this.selectedDevices = [];
      let devicesForfilter = x.content.map((y: any) => {
        return { ...y, isChecked: false }
      });
      this.filteredDevices = devicesForfilter;
      this.pageSizeOptionsSelection();
      this.resetPagination();
    }, (err) => {
      //Error Message
      let errorDetail = err?.error?.detail||'undefined';
      let title = this.translateService.instant(this.DEVICES_LOAD_FAILED);
      let desc = this.translateService.instant(this.DEVICES_LOAD_FAILED_DUE, { errorDetail });
      if(err.status === 403){
        title = this.translateService.instant(this.ACCESS_DENIED);
        desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
      }
      this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
    })
  }

  getVehicleList(showLoader = true) {
    if(showLoader){
      this.ngxSpinnerService.show();
    }
    this.vehicleResourceService.getAllVehicleDetailsUsingGET(
      this.selectedCustomerId,
      this.selectedVehicleBrands?.length ? this.selectedVehicleBrands : undefined,
      undefined,
      this.selectedFuelType ? this.selectedFuelType : undefined,
      this.VEHICLE_CURR_PAGE - 1,
      this.SearchTextForVehicle?.length ? this.SearchTextForVehicle : undefined,
      this.selectedPageSizeForVehicle, //size
      ['faultStatus,desc'], //sort
      this.selectedVehicleType ? this.selectedVehicleType : undefined).subscribe((resp: any) => {

        this.ngxSpinnerService.hide();
        let vehiclesForFilter = resp.content.map((y: any) => {
          return { ...y, isChecked: false }
        });
        this.vehicles = vehiclesForFilter;
        this.totalVehicleCount = resp.totalElements;
        this.PAGES_FOR_VEHICLE = resp.totalPages;
        if (!this.originalTotalRecordSizeOfVehicle) {
          this.originalTotalRecordSizeOfVehicle = resp.totalElements
        }
        this.handleSelectedVehicle();
      }, (err) => {
        //Error Message
        this.ngxSpinnerService.hide();
        let errorDetail = err?.error?.detail || 'undefined';
        let title = this.translateService.instant(this.VEHICLE_LOADING_FAILED);
        let desc = this.translateService.instant(this.VEHICLE_LOADING_FAILED_DUE, { errorDetail });
        if (err.status === 403) {
          title = this.translateService.instant(this.ACCESS_DENIED);
          desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
        }
        this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
      })
  }

  getFiltersForSort() {
    const brands = this.selectedVehicleBrands?.length ? this.selectedVehicleBrands.join(',') : undefined;
    const fuelType = this.selectedFuelType ? this.selectedFuelType : undefined;
    const vehicleType = this.selectedVehicleType ? this.selectedVehicleType : undefined;
    this.vehicleResourceService.getFilteredDropdownDataUsingGET(this.selectedCustomerId, brands,fuelType,vehicleType).subscribe((resp: any) => {
      this.vehicleTypes = resp.vehicleTypes;
      this.vehicleBrands = resp.brands;
      this.fuelTypes = resp.fuelTypes;
    });
  }

  afterPageSelected(page) {
    this.CURR_PAGE = page;
  }

  ss(x: any) {
    this.selectedDevices = [...x];
    this.selectedDevicesView = this.selectedDevices;
  }

  setSelectedVehicles(x: any){
    this.selectedVehicles = [...x];
    this.selectedVehicleView = this.selectedVehicles;
  }

  onSelectDevice(device) {
    if (this.selectedDevices.length && this.selectedDevices.some(e => e.deviceId === device.deviceId)) {
      this.selectedDevices = this.selectedDevices.filter(e => e.deviceId !== device.deviceId);
      // this.isDisabled = false;
    }
    else if (this.selectedDevices.filter((x: any) => { if (x.deviceId === device.deviceId) { return x } }).length) {
      this.selectedDevices = this.selectedDevices.filter((x: any) => { if (x.deviceId !== device.deviceId) { return x } });
      console.log("device removed", this.selectedDevices)
      // this.selectedDevicesView = this.selectedDevicesView.filter((x: any) => { if (x.deviceId !== device.deviceId) { return x } })
    } else {
      this.selectedDevices.push(device)
      console.log("device added", this.selectedDevices)
    }
  }

  onSelectVehicle(vehicle) {
    if (this.selectedVehicles.length && this.selectedVehicles.some(e => e.vin === vehicle.vin)) {
      this.selectedVehicles = this.selectedVehicles.filter(e => e.vin !== vehicle.vin);
    } 
    else if (this.selectedVehicles.filter((x: any) => { if (x.vin === vehicle.vin) { return x } }).length) {
      this.selectedVehicles = this.selectedVehicles.filter((x: any) => { if (x.vin !== vehicle.vin) { return x } });
      console.log("vehicle removed", this.selectedVehicles)
    } else {
      this.selectedVehicles.push(vehicle)
      console.log("vehicle added", this.selectedVehicles)
    }
  }

  checkMultipleSpace(ele) {
    ele.value = ele.value.replace(/ {2,}/g, ' ').trim();
  }
  clearSearchSuggestions() {
    this.mapSearchResults = [];
  }

  afterSelectingShape(event) {
    this.selectedShapeOption = event.key;
    this.drawingManager.getSource().clear();
    this.secondFormGroup.controls['location'].setValue('');
  }

  afterSelectingViolationType(event) {
    this.selectedViolationTypeOption = event.key;
  }

  afterSelectingAlertType(event) {
    this.selectedAlertTypeOption = event.alertType;
  }

  afterSelectingAssetType(event) {
    this.selectedAssetTypeOption = event.assetType;
    this.selectedFilterTypeOption = '';
    this.selectedDeviceTypeOption = '';
    this.selectedConnectionStatusOption = '';
    this.clearAllSelectedDevices();
    this.clearAllSelectedVehicles();
    if(this.selectedAssetTypeOption === this.VEHICLE){
      this.getFiltersForSort();
      this.getVehicleList();
    }
  }

  afterSelectingFilterType(event) {
    this.selectedFilterTypeOption = event.filterType;
  }

  afterSelectingDeviceType(event) {
    this.deviceType = event;
    this.selectedDeviceTypeOption = event.deviceType;
    this.filterCriteriaForDevices.deviceTypeId =  event.deviceTypeId;
    this.getDeviceList();
  }

  getFilterCriteriaDevices(){
    const filter = this.createFilterCriteria();
    this.deviceController.getDeviceWithFilterUsingPOST(filter).subscribe((response: any) => {
      this.faultsList = response.activeFaultCodes ? response.activeFaultCodes : [];
      this.agencies = response.agencies ? response.agencies : [];
      this.operators = response.operators ? response.operators : [];
      if (response.devicePositions) {
        this.devicePositions = response.devicePositions.map(item => {
          return { key: item }
        });
      }
    })
  }

  afterSelectingConnectionStatus(event) {
    if(this.filterCriteriaForDevices.deviceTypeId) {
      this.selectedConnectionStatusOption = event.value;
      if(event.key !== 'COMMON.ANY_STATUS'){
        this.filterCriteriaForDevices.selectedConnectionStatus =  event.value;
      }else{
        this.filterCriteriaForDevices.selectedConnectionStatus =  '';
      }
    }
    this.getDeviceList();
  }

  afterSelectingFaultCode(event){
    if(this.filterCriteriaForDevices.deviceTypeId) {
      this.faultSelectionType = event.type;
    }
    this.getDeviceList();
  }

  afterSelectingFaults(event){
    this.selectedFaultCode = event.reasonCode;
    if (event) {
      this.filterCriteriaForDevices.selectedFaultsStatus = JSON.stringify(event.split(','));
    } else {
      this.filterCriteriaForDevices.selectedFaultsStatus = "";
    }
    this.getDeviceList();
  }

  afterSelectingOperationalStatus(event){
    if(this.filterCriteriaForDevices.deviceTypeId) {
      this.selectedOperationalStatus = event.status;
      event.status = event.status.replace("Not In Operation", "Not in operation");
      if(event.status !== 'COMMON.ANY_STATUS'){
        this.filterCriteriaForDevices.selectedOperationalStatus = event.status;
      }else{
        this.filterCriteriaForDevices.selectedOperationalStatus =  '';
      }
    }
    this.getDeviceList();
  }

  afterSelectingDriverType(event){
    this.selectedDriverTypeOption = event.driverType;
  }

  resetFilterCrieteria() {
    for(let key in this.filterCriteriaForDevices) {
      this.filterCriteriaForDevices[key] = '';
    }
  }

  openConfirmationPopup(type, title, desc) {
    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: title,
        description: desc,
        showLoading: false,
        showCompleted: false,
        showConfirm: true,
        type:TOASTER_TYPES.CONFIRMATION
      },
      disableClose: false
    });
    successPopup.afterClosed().subscribe((d) => {
      if(d?.data === "success"){
        if(type === 'GEOFENCE_DETAILS') {
          this.afterResetMapSetting();
        } else if(type === 'ASSET_MAPPING') {
          this.afterResetAssetMapping();
        }
      }
    });
  }

  afterResetAssetMapping() {
    this.elAssetType.resetLabel();
    if(this.selectedAssetTypeOption == this.DEVICE) {
      this.elFilter.resetLabel();
    }
    this.selectedAssetTypeOption = '';
    this.selectedFilterTypeOption = '';
    this.selectedDeviceTypeOption = '';
    this.selectedConnectionStatusOption = '';
    this.faultSelectionType = '';
    this.selectedFaultCode = '';
    this.selectedAgency = '';
    this.selectedOperator = '';
    this.faultSelectionType = '';
    this.selectedOperationalStatus = '';
    this.selectedDevicePosition = '';
    this.selectedDriverTypeOption = '';
    this.faultsList = [];
    this.agencies = [];
    this.operators = [];
    this.devicePositions = [];
    this.driverTypeOptions = [];
    this.clearAllSelectedDevices();
    this.devices = [];
    this.filteredDevices = [];
    this.searchDevices = [];
    this.clearAllSelectedVehicles();
    this.vehicles = [];
    this.filteredVehicles = [];
    this.searchVehicles = [];
    this.resetFilterCrieteria();
    //---------------------- Asset Vehicle reset ----------------------
    this.vehicles = [];
    this.selectedVehiclesList = [];
    this.searchModel = ''
    this.selectedVehicleView = [];
    this.selectedVehicleViewOriginalData = [];
    this.selectedVehicleType = '';
    this.selectedFuelType = '';
    this.selectedVehicleBrands = [];
    this.vehicleTypeDrop.value = null;
    this.fuelTypeDrop.value = null;
    this.vehicleBrandDrop.value = [];
    this.originalTotalRecordSizeOfVehicle = null;
  }

  resetAssetMappingFilters() {
    const updated_confirm_asset_reset = this.translateService.instant(this.CONFIRM_ASSET_RESET);
    const updated_confirm_asset_reset_desc = this.translateService.instant(this.CONFIRM_ASSET_RESET_DESC);

    if(this.selectedAssetTypeOption) {
      const type = 'ASSET_MAPPING';
      this.openConfirmationPopup(type, updated_confirm_asset_reset, updated_confirm_asset_reset_desc);
    }
  }

  fetchMap() {
    setTimeout(() => {
      this.loadMap();
    }, 500);
  }

  getZoomLevel() {
    return this.editPageOpen ? this.selectedGeofence.geofenceBaseConfig.zoomLevel : this.defaultMapZoom;
  }

  getRectangleCenter(coordinates) {
    //Calculate rectangle center point co-ordinates
    const x1 = coordinates[0][0][0];
    const y1 = coordinates[0][0][1];
    const x2 = coordinates[0][2][0];
    const y2 = coordinates[0][2][1];
    const x3 = (x1 + x2)/2;
    const y3 = (y1 + y2)/2;
    const mapCenterLat = Number(y3);
    const mapCenterLng = Number(x3);
    return([mapCenterLng,mapCenterLat]);
  }

  getMapCenter() {
    let mapCenter = this.selectedGeofence.geofenceShapeJson.geometry.coordinates;
    if (this.selectedGeofence && this.selectedGeofence.geofenceShapeJson) {
      if(this.selectedGeofence.geofenceShapeJson.geometry.type === 'MultiPolygon'){
        this.shapeType = this.selectedGeofence.geofenceShapeJson.geometry.type;
      } else {
        this.shapeType = this.selectedGeofence.geofenceBaseConfig.shape.geofenceShapeName;
      }
    }
    let mapCenterLat, mapCenterLng;
    if(this.shapeType === 'CIRCLE') {
      mapCenterLat = mapCenter[1];
      mapCenterLng = mapCenter[0];  
    } else if (this.shapeType === 'RECTANGLE') {
      mapCenter = this.getRectangleCenter(mapCenter);
    } else if (this.shapeType === 'POLYGON') {
      //First point coordinate of the Polygon shape
      mapCenterLat = mapCenter[0][0][1];
      mapCenterLng = mapCenter[0][0][0];
      mapCenter = [mapCenterLng,mapCenterLat]
    }
    else if (this.shapeType === 'MultiPolygon'){
      //First point coordinate of the MultiPolygon shape
      mapCenterLat = mapCenter[0][0][0][1];
      mapCenterLng = mapCenter[0][0][0][0];
      mapCenter = [mapCenterLng, mapCenterLat]
   }
    return mapCenter;
  }
  selectedMapStyle: any;

  loadMap() {
    console.log("Map start loaded!!!!");
    const mapStyles = this?.selectedGeofence?.geofenceBaseConfig?.mapThemeStyle
    const mapElement = document.getElementById('geoFenceMap');
    if (mapElement) {
      this.map = new Atlas.Map('geoFenceMap', {
        center: this.editPageOpen ? this.getMapCenter() : this.defaultMapCenter,
        zoom: this.getZoomLevel(),
        language: 'en-US',
        view: 'Auto',
        keyboardInteraction: true,
        showFeedbackLink: false,
        autoResize: true,
        style: this.editPageOpen ? mapStyles : this.defaultMapStyle,
        authOptions: {
          authType: Atlas.AuthenticationType.subscriptionKey,
          subscriptionKey: '3FWH_Lw3lndw8Pe2af_3lOydNCwgN5Mp7oJjCGw94cA'
        }
      });
      this.map.controls.add(new Atlas.control.StyleControl({
        mapStyles: ['road', 'grayscale_dark', 'night', 'road_shaded_relief', 'satellite_road_labels'],
      }), {
        position: Atlas.ControlPosition.BottomRight
      });
      this.map.events.add('styledata', (e: any) => {
        this.selectedMapStyle = this.map.getStyle().style;
        console.log('Current Map Style:', this.selectedMapStyle);
      });


      //Create a pipeline using the Azure Maps subscription key.
      var pipeline = AtlasRest.MapsURL.newPipeline(new AtlasRest.SubscriptionKeyCredential(Atlas.getSubscriptionKey()));

      //Create an instance of the SearchURL client.
      this.mapSearchURL = new AtlasRest.SearchURL(pipeline);

      this.map.events.add('ready', () => {
        // Create an instance of the drawing manager and set drawing mode.
        this.drawingManager = new AtlasDrawingTools.drawing.DrawingManager(this.map, {
          toolbar: new AtlasDrawingTools.control.DrawingToolbar({
            position: 'top-right',
            style: 'light',
            buttons: ['draw-circle', 'draw-rectangle', 'draw-polygon', 'edit-geometry', 'erase-geometry']
          })
        });

        //Get the source from the drawing manager.
        if (this.editPageOpen) {
          if (!this.mapShapeJSON.properties.mapSearch) {
            //Create a data source and add it to the map.
            this.mapDatasource = new Atlas.source.DataSource();
            this.map.sources.add(this.mapDatasource);
            //Add a layers for rendering the boundaries as polygons.
            this.mapLayer = new Atlas.layer.PolygonLayer(this.mapDatasource, null, {
              fillColor: 'rgba(0, 0, 255, 0.7)'
            });
            this.map.layers.add(this.mapLayer, 'labels');
            let source = this.drawingManager.getSource();
            source.add(this.selectedGeofence.geofenceShapeJson);
          } else {
            let source = new Atlas.source.DataSource();
            this.map.sources.add(source);
            if (this.selectedGeofence.geofenceShapeJson.geometry.type === 'MultiPolygon') {
              source.add(new Atlas.Shape(new Atlas.data.Feature(new Atlas.data.MultiPolygon(this.selectedGeofence.geofenceShapeJson.geometry.coordinates)
              )));
            } else {
              source.add(new Atlas.Shape(new Atlas.data.Feature(new Atlas.data.Polygon(this.selectedGeofence.geofenceShapeJson.geometry.coordinates)
              )));
            }
            //Add a layers for rendering the boundaries as polygons.
            this.mapLayer = new Atlas.layer.PolygonLayer(source, null, {
              fillColor: 'rgba(0, 0, 255, 0.7)'
            });
            this.map.layers.add(this.mapLayer, 'labels');
            this.mapDatasource = source;
          }
        } else {
          //Create a data source and add it to the map.
          this.mapDatasource = new Atlas.source.DataSource();
          this.map.sources.add(this.mapDatasource);
          //Add a layers for rendering the boundaries as polygons.
          this.mapLayer = new Atlas.layer.PolygonLayer(this.mapDatasource, null, {
            fillColor: 'rgba(0, 0, 255, 0.7)'
          });
          this.map.layers.add(this.mapLayer, 'labels');
        }

        //Create a popup but leave it closed so we can update it and display it later.
        this.mapPopup = new Atlas.Popup({
          position: [0, 0],
          pixelOffset: [0, -18]
        });

        //Add a click event to the results symbol layer.
        //Remember to bind the event to 'this' or the this.popup and this.map
        //lines of the symbolClicked function will return undefined!
        this.map.events.add('click', this.mapLayer, this.mapLayerClicked.bind(this));
      });

      this.map.events.add('load', () => {
        this.map.controls.add(new Atlas.control.ZoomControl(), {
          position: Atlas.ControlPosition.BottomRight
        });

        this.map.controls.add(new FullscreenControl({
          style: 'auto'
        }), {
          position: Atlas.ControlPosition.BottomRight
        });

        this.map.events.add('drawingmodechanged', this.drawingManager, (e: any) => {
          if (e === 'draw-circle' || e === 'draw-rectangle' || e === 'draw-polygon') {
            this.resetShapeDetails();
          }
        });
        this.map.events.add('drawingerased', this.drawingManager, (e: any) => {
          this.resetShapeDetails();

          if (e === 'erase-geometry') {
            // console.log("This drawingerased event");
          }
        });

        this.map.events.add('zoomend', (e: any) => {
          this.mapZoom = this.map.getCamera().zoom;
          // this.mapZoom = this.map.getStyle();
        });
        this.map.events.add('drawingcomplete', this.drawingManager, (e: any) => {
          let source = this.drawingManager.getSource().toJson();
          if (source.features.length > 0) {
            const data = source.features[source.features.length - 1];
            this.mapShapeJSON = data;
            console.log("map data - ", data);
            this.setShapeDetails(data);
          }

          this.drawingManager.setOptions({ mode: AtlasDrawingTools.drawing.DrawingMode.idle });
        });
      });
    } else {
      console.error("Map container 'geoFenceMap' not found");
    }
  }

  /**Method to fetch map search data  */
  mapSearch() {
    const updated_invalid_search = this.translateService.instant(this.INVALID_SEARCH);
    const updated_no_search_found = this.translateService.instant(this.NO_SEARCH_FOUND);

    //Remove any previous results from the map.
    this.resetShapeDetails(true);

    // Hide toolbar option
    const mapToolbar = this.drawingManager.getOptions();
    mapToolbar.toolbar.setOptions({'visible': false});

    const query = this.mapSearchInput.nativeElement.value;
    if(!query) {
      return;
    }

    //Show the loading icon.
    this.loadingIcon.nativeElement.style.display = '';

    //Search for locations
    this.mapSearchURL.searchAddress(AtlasRest.Aborter.timeout(10000), query, {
      view: 'Auto'
    }).then(results => {
      let r = results.rawResponse.parsedBody.results;
      var geomIds = [];
      r.forEach(data => {
        if(data.dataSources && data.dataSources.geometry && data.dataSources.geometry.id) {
          //Store the bounady id.
          geomIds.push(data.dataSources.geometry.id);
          //Create a link to select and zoom into the boundary.
          this.mapSearchResults.push({
            name: data.address.freeformAddress,
            id: data.dataSources.geometry.id
          })
        }
      })

      if (geomIds.length > 0) {
        //Filter the polygon layer to the first polygon.
        this.mapLayer.setOptions({ filter: ['==', ['get', 'providerID'], geomIds[0]] });

        //Retrieve the boudary polygons. The response may be large, so allow a longer abort time.
        this.mapSearchURL.searchPolygon(AtlasRest.Aborter.timeout(60000), geomIds).then(boundaries => {
          //html.push(`Response size: ${Math.round(boundaries.rawResponse.bodyAsText.length/1024/1024 * 100)/100}MB`);

          //Get the results in GeoJSON format and add it to the data source.
          const shapeData = boundaries.geojson.getFeatures();
          this.mapDatasource.add(shapeData);

          //Focus on the first polygon in the list.
          this.mapViewPolygon(shapeData.features[0].properties.providerID);

          //Hide the loading icon.
          this.loadingIcon.nativeElement.style.display = 'none';

          //Add layer
          this.map.layers.add(this.mapLayer, 'labels');
        })
      } else {
        //Hide the loading icon.
        this.loadingIcon.nativeElement.style.display = 'none';
        this.intercom.showToaster(updated_invalid_search, `${updated_no_search_found} ${query}`, TOASTER_TYPES.ERROR);
      }
    })
  }

  mapViewPolygon(geomId) {
    this.mapPopup.close();
    this.searchName = this.mapSearchResults.find(item => item.id === geomId).name;
    //Filter the polygon layer to only display the boundary with the specified geometry id.
    this.mapLayer.setOptions({ filter: ['==', ['get', 'providerID'], geomId] });

    //Retrieve the boundary shape from the data source that has the required geometry id.
    const s = this.mapDatasource.getShapes().find(x => x.getProperties().providerID === geomId);

    //Add shape JSON
    this.mapShapeJSON = s.data;
    this.setShapeDetails(s.data);

    //Update the map camera so that it focuses on the geometry.
    this.map.setCamera({
      bounds: Atlas.data.BoundingBox.fromData(s),
      padding: 40
    });
  }

  mapLayerClicked(e) {
    //Get the GeoJSON version of the feature.
    const f = e.shapes[0].toJson();

    //Calculate stats for the boundary.
    let numPos = 0, numPolygons = 0, i, j;

    if (f.geometry.type === 'Polygon') {
      numPolygons = 1;

      //Count the number of positions in the polygons.
      for (i = 0; i < f.geometry.coordinates.length; i++) {
        numPos += f.geometry.coordinates[i].length;
      }
    } else {
      //Must by MultiPolygon

      //Count the number of polygons in the MultiPolygon
      numPolygons = f.geometry.coordinates.length;

      //Count the number of positions in all the polygons.
      for (i = 0; i < f.geometry.coordinates.length; i++) {
        for (j = 0; j < f.geometry.coordinates[i].length; j++) {
          numPos += f.geometry.coordinates[i][j].length;
        }
      }
    }

    //Set the popup options.
    this.mapPopup.setOptions({
      //Update the content of the popup.
      content: `<div class="map-popup-content">Type: ${f.geometry.type}<br/># polygons: ${numPolygons.toLocaleString()}<br/># positions: ${numPos.toLocaleString()}</div>`,

      //Place the popup where the user clicked.
      position: e.position
    });

    //Open the popup.
    this.mapPopup.open(this.map);
  }

  resetShapeDetails(mapSearch?) {
    const mapToolbar = this.drawingManager.getOptions();
    mapToolbar.toolbar.setOptions({'visible': true});
    this.drawingManager.getSource().clear();
    this.secondFormGroup.controls['location'].setValue('');
    this.elShape.resetLabel();
    this.selectedShapeOption = '';
    this.shapeCenterLat = '';
    this.shapeCenterLng = '';
    this.shapeCircleRadius = '';
    this.mapDatasource.clear();
    this.mapPopup.close();
    this.mapSearchResults = [];
    if (this.map.layers.getLayerById(this.mapLayer.id)) {
      this.map.layers.remove(this.mapLayer);
    }
    if(!mapSearch) {
      this.mapSearchInput.nativeElement.value = '';
    }
  }

  setShapeDetails(data) {
    if(data.properties.subType == 'Circle') {
      this.elShape.setValue('Circle');
      this.selectedShapeOption = 'Circle';
      if (data.geometry.coordinates.length) {
        this.shapeCenterLat = Number(data.geometry.coordinates[1]);
        this.shapeCenterLng = Number(data.geometry.coordinates[0]);
      }
      if (data.properties.radius) {
        this.shapeCircleRadius = data.properties.radius;
      }
    } else if(data.properties.subType == 'Rectangle') {
      this.elShape.setValue('Rectangle');
      this.selectedShapeOption = 'Rectangle';
      if (data.geometry.coordinates.length) {
        //Calculate rectangle center point co-ordinates
        const x1 = data.geometry.coordinates[0][0][0];
        const y1 = data.geometry.coordinates[0][0][1];
        const x2 = data.geometry.coordinates[0][2][0];
        const y2 = data.geometry.coordinates[0][2][1];
        const x3 = (x1 + x2)/2;
        const y3 = (y1 + y2)/2;
        this.shapeCenterLat = Number(y3);
        this.shapeCenterLng = Number(x3);
      }
    } else {
      this.elShape.setValue('Polygon');
      this.selectedShapeOption = 'Polygon';
      if (data.geometry.coordinates.length) {
        //Polygon first point co-ordinates
        this.shapeCenterLat = data.geometry.coordinates[0][0][1];
        this.shapeCenterLng = data.geometry.coordinates[0][0][0];
        //Set sub type for Polygon shape JSON
        this.mapShapeJSON.properties["subType"] = "Polygon";
      }
      //Flag to indicate search area shape JSON
      if(this.mapSearchResults.length) {
        this.mapShapeJSON.properties["mapSearch"] = true;
      }
    }
    // Fetch location using center point of the shape
    this.getLocationDetails();
  }

  getLocationDetails() {
    if(this.shapeCenterLat && this.shapeCenterLng) {
    /* Send a request to the route API */
    let url = "https://atlas.microsoft.com/search/address/reverse/json?";
    url += "&api-version=1.0&subscription-key=3FWH_Lw3lndw8Pe2af_3lOydNCwgN5Mp7oJjCGw94cA";
    url += `&query=${this.shapeCenterLat},${this.shapeCenterLng}`;

    /*Process request*/
    fetch(url, {
            headers: {
            "Authorization" : "3FWH_Lw3lndw8Pe2af_3lOydNCwgN5Mp7oJjCGw94cA", //+ this.map.authentication.getToken(),
            "x-ms-client-id" : "35267128-0f1e-41de-aa97-f7a7ec8c2dbd"
          } 
        }).then(function (response) {
          return response.json();
        }).then(function (res) {
          let getAddress = res.addresses[0].address.freeformAddress;
          return getAddress;
        }).then((res) => this.setLocationDetails(res))
        .catch(error => {
          console.error('Error during fetch:', error);
          this.setLocationDetails(this.searchName);
        });
    }
  }

  setLocationDetails(location) {
    const updated_invalid_geofence = this.translateService.instant(this.INVALID_GEOFENCE);
    const updated_pls_draw_shape = this.translateService.instant(this.PLS_DRAW_SHAPE);

    if(location) {
      this.secondFormGroup.controls['location'].setValue(location ? location : '');
    } else {
      this.intercom.showToaster(updated_invalid_geofence, updated_pls_draw_shape, TOASTER_TYPES.ERROR);
      this.resetShapeDetails();
    }
  }

  onResized(event) {
    this.map.resize();
  }

  updateSearchModel($event: string) {
    const text = $event.toLowerCase();
    if(this.selectedAssetTypeOption === this.DEVICE){
      if (text) {
        this.searchDevices = this.filteredDevices.filter((x: any) => x.serialNo.toLowerCase().includes(text));
        this.devices = PaginationComponent.processPages(this.searchDevices, 0, this.selectedPageSize)
      } else {
        this.devices = PaginationComponent.processPages(this.filteredDevices, 0, this.selectedPageSize)
      }
      this.PAGES = this.devices.length;
      this.CURR_PAGE = 1;
      if(this.elPagination) {
        this.elPagination.resetPage();
      }
    } else if(this.selectedAssetTypeOption === this.VEHICLE) {
      this.VEHICLE_CURR_PAGE = 1;
      if(this.paginationOfVehicle){
        this.paginationOfVehicle.resetPage();
      }
      this.SearchTextForVehicle = text;
      // this.getVehicleList(false);
      this.debounceVehicleSearchFun();
    }
  }
  
  //view Interaction search sort methods
  updateSelectedSearchModelForDevice($event: string) {
    const text = $event.toLowerCase();
    if (text) {
      this.selectedDevicesView = this.selectedDevices.filter((x: any) => x.serialNo.toLowerCase().includes(text));

    } else {
      this.selectedDevicesView = this.selectedDevices;
    }
  }

  updateSelectedSearchModelForVehicle($event:string){
    this.CURR_PAGE_SELECTED_VEH = 1;
    const text = $event.toLowerCase();
    if (text){
      this.selectedVehicleView = this.selectedVehicleViewOriginalData.filter((x: any) => x.vin.toLowerCase().includes(text));
    } else {
      this.selectedVehicleView = this.selectedVehicleViewOriginalData;
    }
    this.handlePaginationForSelectedVehicle();
  }

  onSelectDeviceView(device) {
    console.log("device", device)
    if (this.selectedDevicesView.length && this.selectedDevicesView.some(e => e.deviceId === device.deviceId)) {
      this.selectedDevicesView = this.selectedDevicesView.filter(e => e.deviceId !== device.deviceId);
    }
    this.onSelectDevice(device)
  }

  onSelectVehicleView(vehicle){
    console.log("Vehicle",vehicle);
    if (this.selectedVehicleView.length && this.selectedVehicleView.some(e => e.vin === vehicle.vin)) {
      this.selectedVehicleView = this.selectedVehicleView.filter(e => e.vin !== vehicle.vin);
    }
    this.onSelectVehicle(vehicle)
  }

  afterSortTypeSelected(event) {
    if (event.key === 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SORT_BY_DESCENDING') {
      this.selectedDevicesView = this.selectedDevicesView.sort((a, b) => (a[event.value] < b[event.value]) ? 1 : -1);
    } else if (['operationalStatus', 'faultStatus', 'title'].includes(event.value)) {
      this.selectedDevicesView = this.selectedDevicesView.sort((a, b) => (a[event.value] > b[event.value]) ? 1 : -1);
    } else {
      this.selectedDevicesView = this.selectedDevicesView.sort((a, b) => (a.hierarchy[event.value] > b.hierarchy[event.value]) ? 1 : -1);
    }
  }

  afterVehicleSortTypeSelected(event){
    if (event.key === 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SORT_BY_DESCENDING') {
      this.selectedVehicleView = this.selectedVehicleView.sort((a, b) => (a[event.value] < b[event.value]) ? 1 : -1);
    } else if (['chassisNo'].includes(event.value)) {
      this.selectedVehicleView = this.selectedVehicleView.sort((a, b) => (a[event.value] > b[event.value]) ? 1 : -1);
    } else {
      this.selectedVehicleView = this.selectedVehicleView.sort((a, b) => (a.hierarchy[event.value] > b.hierarchy[event.value]) ? 1 : -1);
    }
    this.handlePaginationForSelectedVehicle();
  }

  changeView(view: string) {
    this.showView = view;
  }

  resetToDate() {
    this.toDate = "";
    this.toDateTimeEl.clearDateTime();
  }

  afterResetMapSetting() {
    this.resetShapeDetails();
    this.toDate = null;
    this.toDateTimeEl.clearDateTime();
    this.selectedAlertTypeOption = this.alertTypeOptions[0].alertType;
    //this.elAlert.resetLabel();
    if(!this.editPageOpen) {
      this.fromDate = new Date(new Date().getTime() + 5 * 60000).toLocaleString('en-US', { hour12: true });
      //this.fromDateTimeEl.clearDateTime();
      this.selectedViolationTypeOption = this.violationTypeOptions[2].key;
      //this.elViolation.resetLabel();
    }
  }

  resetMapSetting() {
    const updated_confirm_reset = this.translateService.instant(this.CONFIRM_RESET);
    const updated_confirm_reset_desc = this.translateService.instant(this.CONFIRM_RESET_DESC);

    if(this.fromDate || this.toDate || this.secondFormGroup.valid || this.selectedViolationTypeOption
      || this.selectedAlertTypeOption ) {
        const type = 'GEOFENCE_DETAILS';
        this.openConfirmationPopup(type, updated_confirm_reset, updated_confirm_reset_desc);
    }
  }

  geoFenceDetailsFormValidation() {
    const updated_fill_missing_details = this.translateService.instant(this.FILL_MISSING_DETAILS);
    const updated_fill_info_for_form = this.translateService.instant(this.FILL_INFO_FOR_FORM);
    const updated_geo_name = this.translateService.instant(this.GEO_NAME);
    const updated_geo_desc = this.translateService.instant(this.GEO_DESC);

    if(!this.firstFormGroup.valid) {
      this.firstFormGroup.markAllAsTouched();
      const geoFenceName = this.firstFormGroup.controls['geoFenceName'].value;
      const invalidField = !geoFenceName ? updated_geo_name : updated_geo_desc;
      this.intercom.showToaster(updated_fill_missing_details, `${updated_fill_info_for_form} ${invalidField}`, TOASTER_TYPES.ERROR);
      return;
    } else {
      this.myStepper.next();
    }
  }

  getFormattedDropdownValue(option, selectedValue) {
    let formattedValue = '';
    switch(option) {
      case 'shape':
        const shapeObj = this.shapeOptions.find(shape => shape.key === selectedValue);
        // formattedValue = shapeObj.value;
        formattedValue = shapeObj ? shapeObj.value : '';
        break;
      case 'violation':
        const violationObj = this.violationTypeOptions.find(violation => violation.key === selectedValue);
        // formattedValue = violationObj.value;
        formattedValue = violationObj ? violationObj.value : '';
        break;
    }
    return formattedValue;
  }

  saveGeoFenceConfigDetails(requestBody) {
    const updated_please_wait = this.translateService.instant(this.PLEASE_WAIT);
    const updated_creating_new_geo = this.translateService.instant(this.CREATING_NEW_GEO);
    const updated_success = this.translateService.instant(this.SUCCESS);
    const updated_geo_created_success = this.translateService.instant(this.GEO_CREATED_SUCCESS);
  
    this.intercom.showToaster(updated_please_wait, updated_creating_new_geo, TOASTER_TYPES.LOADING, 20);
    this.geofenceConfigControllerService.createGeofenceConfigurationUsingPOST(requestBody).subscribe((resp) => {
      this.geoFenceId = resp.id;
      let successMessage = resp.message ? resp.message : updated_geo_created_success;
      this.intercom.showToaster(updated_success, successMessage, TOASTER_TYPES.SUCCESS);
      this.myStepper.next();
    }, (err) => {
      let errorDetail = err?.error?.detail||'undefined';
      let title = this.translateService.instant(this.GEO_CREATION_FAILED);
      let desc = this.translateService.instant(this.GEO_CREATION_FAILED_DUE, { errorDetail });
      if(err.status === 403){
        title = this.translateService.instant(this.ACCESS_DENIED);
        desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
      }
      this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
    });
}

  updateGeoFenceConfigDetails(requestBody) {
    const updated_please_wait = this.translateService.instant(this.PLEASE_WAIT);
    const updated_updating_geo_details = this.translateService.instant(this.UPDATING_GEO_DETAILS);
    const updated_success = this.translateService.instant(this.SUCCESS);
    const updated_geo_updated_success = this.translateService.instant(this.GEO_UPDATED_SUCCESS);

    const restoreConfirmPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.EDIT_GEOFENCE.CONFIRM_EDIT_GEOFENCE",
        description: `ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.EDIT_GEOFENCE.CONFIRM_EDIT_GEOFENCE_DESC`,
        confirmationMsg: 'COMMON.CONFIRM_MSG',
        confirmButtonText: 'COMMON.YES',
        type: TOASTER_TYPES.CONFIRMATION
      }
    });
  
    restoreConfirmPopup.afterClosed().subscribe(result => {
      if (result?.data === "success") {
    this.intercom.showToaster(updated_please_wait, updated_updating_geo_details, TOASTER_TYPES.LOADING, 20);
    this.geofenceConfigControllerService.updateGeofenceConfigurationUsingPOST(requestBody).subscribe((resp) => {
      this.geoFenceId = resp.id;
      let successMessage = resp.message ? resp.message : updated_geo_updated_success;
      this.intercom.showToaster(updated_success, successMessage, TOASTER_TYPES.SUCCESS);
      this.router.navigate(['screens/vehicle-mgmt/vehicle-geofence']);
    }, (err) => {
      let errorDetail = err?.error?.detail||'undefined';
      let title = this.translateService.instant(this.GEO_UPDATION_FAILED);
      let desc = this.translateService.instant(this.GEO_UPDATION_FAILED_DUE, { errorDetail });
      if(err.status === 403){
        title = this.translateService.instant(this.ACCESS_DENIED);
        desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
      }
      this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
    });
  } 
});
}

  geoFenceMapSettingFormValidation() {
    const updated_fill_missing_details = this.translateService.instant(this.FILL_MISSING_DETAILS);
    const updated_please = this.translateService.instant(this.PLEASE);

    const location = this.secondFormGroup.value.location;

    if(!this.secondFormGroup.valid 
      || !this.selectedViolationTypeOption
      || !this.selectedAlertTypeOption) {
      let invalidField = '';
      if(!this.fromDate) {
        invalidField = this.translateService.instant(this.SELECT_START_DATE);
      } else if(!this.selectedShapeOption || !location) {
        invalidField = this.translateService.instant(this.DRAW_SHAPE);
      } else if(this.selectedShapeOption !== this.mapShapeJSON.properties.subType) {
        invalidField = this.translateService.instant(this.SELECT_CORRECT_SHAPE);
      } else if(!this.selectedViolationTypeOption) {
        invalidField = this.translateService.instant(this.SELECT_VIOLATION_REPORT);
      } else if(!this.selectedAlertTypeOption) {
        invalidField = this.translateService.instant(this.SELECT_ALERT_TYPE);
      }
      this.intercom.showToaster(updated_fill_missing_details, `${updated_please} ${invalidField}`, TOASTER_TYPES.ERROR);
      return;
    } else {
      const startDate = moment(this.fromDate).format('YYYY-MM-DD HH:mm:ss');
      const endDate = this.toDate ? moment(this.toDate).format('YYYY-MM-DD HH:mm:ss') : "";
      if(this.editPageOpen) {
        //Update geofence API request
        let requestJSON;
        requestJSON = {
          geofenceId: this.selectedGeofence.geofenceId,
          alertType: this.selectedAlertTypeOption,
          coverageUnit: 'SQ-METERS',
          coverageValue: Math.round(this.shapeCircleRadius),
          endDate,
          geofenceDesc: this.firstFormGroup.value.geoFenceDescription,
          geofenceShape: this.getFormattedDropdownValue('shape', this.selectedShapeOption),
          geofenceShapeJson: this.mapShapeJSON,
          location: location,
          zoomLevel: this.mapZoom ? Math.round(this.mapZoom) : this.defaultMapZoom,
          mapThemeStyle: this.selectedMapStyle, // added theme style
          customerId: this.selectedCustomerId,

        }
        this.updateGeoFenceConfigDetails(requestJSON);
      } else {
        //Create geofence API request
        let requestJSON: GeofenceConfigurationRequestDTO | any;
        requestJSON = {
          alertType: this.selectedAlertTypeOption,
          coverageUnit: 'SQ-METERS',
          coverageValue: Math.round(this.shapeCircleRadius),
          endDate,
          geofenceDesc: this.firstFormGroup.value.geoFenceDescription,
          geofenceName: this.firstFormGroup.value.geoFenceName,
          geofenceShape: this.getFormattedDropdownValue('shape', this.selectedShapeOption),
          geofenceShapeJson: this.mapShapeJSON,
          location: location,
          startDate: startDate,
          violationType: this.getFormattedDropdownValue('violation', this.selectedViolationTypeOption),
          zoomLevel: this.mapZoom ? Math.round(this.mapZoom) : this.defaultMapZoom,
          mapThemeStyle: this.selectedMapStyle, // added theme style
          customerId: this.selectedCustomerId,
        }
        this.saveGeoFenceConfigDetails(requestJSON);
      }
    }
  }

  saveAssetMappingDetails(requestBody) {
    const updated_please_wait = this.translateService.instant(this.PLEASE_WAIT);
    const updated_map_asset_to_geofence = this.translateService.instant(this.MAP_ASSET_TO_GEOFENCE);
    const updated_asset_mapped = this.translateService.instant(this.ASSET_MAPPED);
    const updated_success = this.translateService.instant(this.SUCCESS);

    this.intercom.showToaster(updated_please_wait, updated_map_asset_to_geofence, TOASTER_TYPES.LOADING, 20);
    this.geofenceAssetMappingControllerService.createGeofenceAssetMappingUsingPOST(requestBody).subscribe((resp) => {
      let successMessage = resp.msg ? resp.msg : updated_asset_mapped;
      this.intercom.showToaster(updated_success, successMessage, TOASTER_TYPES.SUCCESS);
      this.router.navigate(['screens/vehicle-mgmt/vehicle-geofence']);
    }, (err) => {
      let errorDetail = err?.error?.detail||'undefined';
        let title = this.translateService.instant(this.GEO_ASSET_MAP_FAILED);
        let desc = this.translateService.instant(this.GEO_ASSET_MAP_FAILED_DUE, { errorDetail });
      if(err.status === 403){
        title = this.translateService.instant(this.ACCESS_DENIED);
        desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
      }
      this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
    })
  }

  geoFenceAssetMappingValidation() {
    const updated_fill_missing_details = this.translateService.instant(this.FILL_MISSING_DETAILS);
    const updated_geo_id_missing_desc = this.translateService.instant(this.GEO_ID_MISSING_DESC);
    const updated_select_asset_vehicle = this.translateService.instant(this.SELECT_ASSET_VEHICLE);

    if(!this.geoFenceId) {
      this.intercom.showToaster(updated_fill_missing_details, updated_geo_id_missing_desc, TOASTER_TYPES.ERROR);
      return;
    } else if(this.selectedFilterTypeOption == this.DEVICES && this.selectedDevices.length === 0) {
      this.intercom.showToaster(updated_fill_missing_details, updated_select_asset_vehicle, TOASTER_TYPES.ERROR);
      return;
    } else if(this.selectedAssetTypeOption == this.VEHICLE && this.selectedVehiclesList.length === 0) {
      this.intercom.showToaster(updated_fill_missing_details, updated_select_asset_vehicle, TOASTER_TYPES.ERROR);
      return;
    } else {
      let requestJSON = {
        assetTypeName: this.selectedAssetTypeOption=== this.VEHICLE ? 'VEHICLE' : 'DEVICE',
        geofenceId: this.geoFenceId
      };
      if(this.selectedFilterTypeOption == this.DEVICES) {
        let deviceIds = this.selectedDevices.map(device => device.deviceId);
        //Remove duplicate device Ids
        deviceIds = deviceIds.filter((item, index) => deviceIds.indexOf(item) === index);
        requestJSON['assetIds'] = deviceIds;
        requestJSON['deviceTypeId'] = parseInt(this.filterCriteriaForDevices.deviceTypeId);
      }
      if(this.selectedAssetTypeOption == this.VEHICLE) {
        requestJSON['assetIds'] = this.selectedVehiclesList;
      }
      this.saveAssetMappingDetails(requestJSON);
      console.log('requestJSON before saveAssetMappingDetails:', requestJSON);
    }
  }

  saveGeoFence() {
    if(this.myStepper.selectedIndex === 0) {
      this.geoFenceDetailsFormValidation();
    } else if(this.myStepper.selectedIndex === 1) {
      this.geoFenceMapSettingFormValidation();
    } else if(this.myStepper.selectedIndex === 2) {
      this.geoFenceAssetMappingValidation();
    }
  }

  cancelClicked() {
    if(this.myStepper.selectedIndex === 1) {
      this.myStepper.previous();
    } else {
      this.router.navigate(['screens/vehicle-mgmt/vehicle-geofence']);
    }
  }

  selectedViewOptions(event, option) {
    if (option.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SELECT_ALL_SHOWN_ON_PAGE') {
      this.devices[this.CURR_PAGE - 1].forEach((x: any) => {
        if (!x.isChecked) {
          this.onSelectDevice(x);
        }
        x.isChecked = true;
      });
    } else if (option.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SELECT_ALL_DEVICES') {
      this.filteredDevices.forEach((x: any) => {
        if (!x.isChecked) {
          this.onSelectDevice(x);
        }
        x.isChecked = true;
      });
    } else if (option.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.CLEAR_PAGE_SELECTION') {
      this.devices[this.CURR_PAGE - 1].forEach((x: any) => {
        if (x.isChecked) {
          this.onSelectDevice(x);
        }
        x.isChecked = false;
      });
    } else if (option.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.CLEAR_ALL_SELECTION') {
      this.filteredDevices.forEach((x: any) => {
        if (x.isChecked) {
          this.onSelectDevice(x);
        }
        x.isChecked = false;
      });
    }
    this.showMenu = false;
  }

  selectedVehicleViewOptions(event, option) {
    if (option.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SELECT_ALL_SHOWN_ON_PAGE') {
      this.vehicles.forEach(element => {
        let ind = this.selectedVehiclesList.findIndex(ele => ele === element.vin);
        if (ind === -1) {
          this.selectedVehiclesList.push(element.vin);
        }
      });
      this.handleSelectedVehicle();

    } else if (option.key === 'COMMON.SELECT_ALL_VEHICLES') {
      this.ngxSpinnerService.show();
      this.vehicleResourceService.getVehicleVinListUsingGET(
        this.selectedCustomerId,
        this.selectedVehicleBrands?.length ? this.selectedVehicleBrands : undefined,
        undefined,
        this.selectedFuelType ? this.selectedFuelType : undefined,
        this.SearchTextForVehicle?.length ? this.SearchTextForVehicle : undefined,
        this.selectedVehicleType ? this.selectedVehicleType : undefined
      ).subscribe(res => {
        this.ngxSpinnerService.hide();
        this.selectedVehiclesList = res.vins;
        this.handleSelectedVehicle();
      },(error) => {
        this.ngxSpinnerService.hide();
      });

    } else if (option.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.CLEAR_PAGE_SELECTION') {
      this.vehicles.forEach(element => {
        let ind = this.selectedVehiclesList.findIndex(ele => ele === element.vin);
        if (ind !== -1) {
          this.selectedVehiclesList.splice(ind, 1);
        }
      });
      this.handleSelectedVehicle();

    } else if (option.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.CLEAR_ALL_SELECTION') {
      this.selectedVehiclesList = [];
      this.handleSelectedVehicle();
    }

    this.showVehicleMenu = false;
  }

  clearAllSelectedDevices() {
    this.selectedDevices = [];
    this.devices.forEach((x: any) => {
      if (x.isChecked) {
        this.onSelectDevice(x);
      }
      x.isChecked = false;
    });
    this.filteredDevices.forEach((x: any) => {
      if (x.isChecked) {
        this.onSelectDevice(x);
      }
      x.isChecked = false;
    });
  }

  clearAllSelectedVehicles() {
    this.selectedVehicles = [];
    this.vehicles.forEach((x: any) => {
      if (x.isChecked) {
        this.onSelectVehicle(x);
      }
      x.isChecked = false;
    });
    this.filteredVehicles.forEach((x: any) => {
      if (x.isChecked) {
        this.onSelectVehicle(x);
      }
      x.isChecked = false;
    });
  }

  checkDateRange(){
    const updated_invalid_date = this.translateService.instant(this.INVALID_DATE);
    const updated_select_valid_end = this.translateService.instant(this.SELECT_VALID_END);

    if (Date.parse(this.fromDate) >= Date.parse(this.toDate)) {
      this.intercom.showToaster(updated_invalid_date, updated_select_valid_end, TOASTER_TYPES.ERROR);
      this.toDate = null;
      this.toDateTimeEl.clearDateTime();
      return;     
    }
  }

  showFromCalendar(){
    if(!this.editPageOpen) {
      this.showCal2 = false;
      this.showCal = !this.showCal;
    }
  }

  afterDateSelected(date) {
    const updated_invalid_date = this.translateService.instant(this.INVALID_DATE);
    const updated_past_start_selected = this.translateService.instant(this.PAST_START_SELECTED);

    this.fromDate = date;
    if(this.fromDate < new Date()) {
      this.intercom.showToaster(updated_invalid_date, updated_past_start_selected, TOASTER_TYPES.ERROR);
      this.fromDate = null;
      this.fromDateTimeEl.clearDateTime();
      return;  
    }

  }

  showToCalendar(){
    this.showCal = false;
    this.showCal2 = !this.showCal2;
  }

  afterToDateSelected(date) {
    const updated_invalid_date = this.translateService.instant(this.INVALID_DATE);
    const updated_past_end_selected = this.translateService.instant(this.PAST_END_SELECTED);

    this.toDate = date;
    if(this.toDate < new Date()) {
      this.intercom.showToaster(updated_invalid_date, updated_past_end_selected, TOASTER_TYPES.ERROR);
      this.toDate = null;
      this.toDateTimeEl.clearDateTime();
      return;  
    }
    this.checkDateRange();
  }

  selectionChange(event) {
    if(event.selectedIndex == 2) {
      this.contentOptions.createBtn = 'Submit';
    } else {
      this.contentOptions.createBtn = 'Next';
    }
    if(event.selectedIndex == 1) {
      this.contentOptions.cancleBtn = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.BACK';
      this.contentOptions.createBtn = this.editPageOpen ? 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SUBMIT' : 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.NEXT';
    } else {
      this.contentOptions.cancleBtn = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.CANCEL';
    }
  }
  
  getDeviceTypes() {
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data.customerId;
      if (this.selectedCustomerId) {
        this.deviceTypeControllerService.getDeviceTypesUsingGET(this.selectedCustomerId, 1, 100).subscribe((x: any) => {
          this.deviceTypeOptions = x.content;
          console.log("device Types", this.deviceTypeOptions);
        });
      }
    });
  }

  afterSelectingAgency(event) {
    this.selectedAgency = event.agencyName;
    if (event) {
      this.filterCriteriaForDevices.selectedAgencies = JSON.stringify(event.split(','));
    } else {
      this.filterCriteriaForDevices.selectedAgencies = "";
    }
    this.getDeviceList();
  }

  afterSelectingOperator(event){
    this.selectedOperator = event.operatorName;
    if (event) {
      this.filterCriteriaForDevices.selectedOperators = JSON.stringify(event.split(','));
    } else {
      this.filterCriteriaForDevices.selectedOperators = "";
    }
    this.getDeviceList();
  }

  afterSelectingPositions(event) {
    this.selectedDevicePosition = event.key;
    if (event) {
      let arr = []
      if (typeof event === 'number') {
        arr.push(event);
      } else {
        arr = event.split(',');
      }
      arr = arr.map(Number);
      let str = JSON.stringify(arr);
      this.filterCriteriaForDevices.selectedDevicePositions = str;
    }
    else {
      this.filterCriteriaForDevices.selectedDevicePositions = ""
    }
    this.getDeviceList();
  }

  createFilterCriteria(){
    let filter = {
      "filterCriteria": `{\"$and\":[{\"customer_id\":${this.selectedCustomerId}}]}`
    }
    const queryParms = []
      if(this.filterCriteriaForDevices.deviceTypeId){
        queryParms.push(
          `{\"device_type_id\":${parseInt(this.filterCriteriaForDevices.deviceTypeId)}}`
        )   
      }
      if(this.filterCriteriaForDevices.selectedConnectionStatus){
        queryParms.push(
          `{\"connection_state\":\"${this.filterCriteriaForDevices.selectedConnectionStatus}\"}`
        )   
      }
      if(this.faultSelectionType === 'COMMON.SELECT_FAULT_CODE'){
        if(this.filterCriteriaForDevices.selectedFaultsStatus) {
          queryParms.push(
            `{\"reason_code\":{\"$in\":${this.filterCriteriaForDevices.selectedFaultsStatus}}}`
          )  
        } 
      }
      if(this.faultSelectionType === 'COMMON.NO_FAULTS'){
        queryParms.push(
          `{\"fault_status\":\"None\"}`
        )   
      }
      if(this.faultSelectionType === 'COMMON.ANY_FAULT'){
        queryParms.push(
          `{\"fault_status\":{\"$in\":[\"Out of Service\",\"degraded\"]}}`
        )   
      }
      if(this.filterCriteriaForDevices.selectedOperationalStatus){
        queryParms.push(
          `{\"operational_status\":\"${this.filterCriteriaForDevices.selectedOperationalStatus}\"}`
        )   
      }
      if(this.filterCriteriaForDevices.selectedAgencies){
        queryParms.push(
          `{\"agency_name\":{\"$in\":${this.filterCriteriaForDevices.selectedAgencies}}}`
        )   
      }
      if(this.filterCriteriaForDevices.selectedOperators){
        queryParms.push(
          `{\"operator_name\":{\"$in\":${this.filterCriteriaForDevices.selectedOperators}}}`
        )   
      }
      if(this.filterCriteriaForDevices.selectedDevicePositions){
        queryParms.push(
          `{\"position\":{\"$in\":${this.filterCriteriaForDevices.selectedDevicePositions}}}`
        )   
      }

    if(queryParms.length) {
      filter = {
        "filterCriteria": `{\"$and\":[{\"customer_id\":${this.selectedCustomerId}},${queryParms}]}`
      }
    }
    return filter;
  }

  showDevicePositionFilter() {
    if (!this.deviceType || this.deviceType.deviceTypeName === 'Bus Validator_v2') {
      return true;
    }
  }

  afterSelectingSortParams(event) {
    let previousSortKey = []
    previousSortKey = [...this.sortType]
    this.sortType = [];
    // const isSortViewClicked = true;
    if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_OPERATIONAL_STATUS') {
      this.sortType.push('operational_status:asc');
    } else if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_FAULT_STATUS') {
      this.sortType.push('fault_status:asc');
    } else if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_ASCENDING') {
      this.sortType.push('title:asc');
    } else if (event.key === 'Sort by DescendingDEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DESCENDING') {
      this.sortType.push('title:desc');
    } else if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_AGENCY_NAME') {
      this.sortType.push('agency_name:asc');
    } else if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_OPERATOR_NAME') {
      this.sortType.push('operator_name:asc');
    } else if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_FACILITY_NAME') {
      this.sortType.push('facility_name:asc');
    } else if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_BUS_ID') {
      this.sortType.push('vehicle_id:asc');
    } else if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DEVICE_POSITION') {
      this.sortType.push('position:asc');
    } else if (event.key === 'Sort by Station Name') {
      this.sortType.push('station_name:asc');
    } else if (event.key === 'Sort by Substation Name') {
      this.sortType.push('sub_station_name:asc');
    } else if (event.key === 'Sort by Station Device Position') {
      this.sortType.push('position_name:asc');
    } else if (event.key === 'Sort by Gate Array') {
      this.sortType.push('array_name:asc');
    }
    if(event.key !== 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_ASCENDING' && event.key !== 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DESCENDING'){
      if (this.sortType.length > 0 && previousSortKey[0] === this.sortType[0]) {
        this.sortType[0] = this.sortType[0].replace(":asc", ":desc");
      }
    }
    this.clearAllSelectedDevices();
    this.getDeviceList();
  }

  afterColSelect(event) {
    this.deviceCols = [...event.split(',')];
  }

  showSelectAssetTypeMessage(){
    let show = true;
    if(this.selectedAssetTypeOption === this.DEVICE){
      if(this.selectedDeviceTypeOption){
        show = false;
      }
      if(this.selectedFilterTypeOption === 'Assigned Drivers'){
        show = false;
      }
    }
    if(this.selectedAssetTypeOption === this.VEHICLE){
      show = false;
    }
    return show;
  }

  afterSelectingPageSize(event) {
    this.selectedPageSize = event.value;
    this.resetPagination();
  }

  resetPagination() {
    if(this.selectedAssetTypeOption === this.VEHICLE) {
      this.vehicles = PaginationComponent.processPages(this.filteredVehicles, this.PAGES, this.selectedPageSize)
      this.PAGES = this.vehicles.length;
    } else {
      this.devices = PaginationComponent.processPages(this.filteredDevices, this.PAGES, this.selectedPageSize)
      this.PAGES = this.devices.length; 
    }
    this.CURR_PAGE = 1;
    if(this.elPagination) {
      this.elPagination.resetPage();
    }
  }

  pageSizeOptionsSelection(){
    this.pageSizeOptions = [];
    let count = 0;
    if(this.selectedAssetTypeOption === this.DEVICE ){
    count = this.filteredDevices.length;
    } else {
    count = this.filteredVehicles.length;
    }
    if (count <= 10) {
      this.pageSizeOptions.push({ value: 10 });
      this.selectedPageSize = 10;
    } else if (count <= 20) {
      this.pageSizeOptions.push({ value: 10 }, { value: 20 });
      this.selectedPageSize = 20;
    } else if (count <= 30) {
      this.pageSizeOptions.push({ value: 10 }, { value: 20 },{ value: 30 });
      this.selectedPageSize = 30;
    } else if (count <= 50) {
      this.pageSizeOptions.push({ value: 10 }, { value: 20 },{ value: 30 },{ value: 50 });
      this.selectedPageSize = 50;
    } else if (count > 50) {
      this.pageSizeOptions.push({ value: 10 }, { value: 20 },{ value: 30 }, { value: 50 },{ value: 100 });
      this.selectedPageSize = 100;
    }
    if(this.elPagePer){
      this.elPagePer.setValue(this.selectedPageSize);
  }
  }


  afterSelectingPageSizeForVehicle(event){
    this.selectedPageSizeForVehicle = event.value;
    this.getVehicleList();
  }

  afterPageSelectedForVehicle(page){
    this.VEHICLE_CURR_PAGE = page;
    this.getVehicleList();
  }

  handleSelectedVehicle(){
    this.vehicles.forEach(element => {
        if(this.selectedVehiclesList.includes(element.vin) ){
          element.isChecked = true;
        }else{
          element.isChecked = false;
        }
    });
  }

  onClickOfVehicleCheckBox(event){
    let ind = this.selectedVehiclesList.findIndex(ele => ele === event.vin);
    if(ind === -1){
      this.selectedVehiclesList.push(event.vin);
    }else{
      this.selectedVehiclesList.splice(ind,1);
    }
    this.handleSelectedVehicle();
    // this.handlePaginationForSelectedVehicle();
  }

  viewSelectedForVehicleClick() {
    this.selectedVehicleView = [];
    this.vehicleResourceService.getAllVehicleDetailsUsingGET(
      this.selectedCustomerId,
      undefined,
      undefined,
      undefined,
      0,
      undefined,
      this.originalTotalRecordSizeOfVehicle, //size
      undefined, //sort
      undefined).subscribe((resp: any) => {
        this.selectedVehicleView = resp.content.filter(ele => this.selectedVehiclesList.includes(ele.vin)).map((element:any) => {
          return { ...element, isChecked: true }
        });

        this.selectedVehicleViewOriginalData = this.selectedVehicleView;
        this.handlePaginationForSelectedVehicle()

      }, (err) => {
        //Error Message
        this.ngxSpinnerService.hide();
        let errorDetail = err?.error?.detail;
        let title = this.translateService.instant(this.VEHICLE_LOADING_FAILED);
        let desc = this.translateService.instant(this.VEHICLE_LOADING_FAILED_DUE, { errorDetail });
        this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
      });

    this.searchSelectedDeviceModel = '';
    this.searchSelectedVehicleModel = '';
  }

  afterSelectingVehicleType(e) {
    this.selectedVehicleType = e.value;
    this.fuelTypes = [];
    this.vehicleBrands = [];
    this.selectedFuelType = '';
    this.selectedVehicleBrands = [];
    this.getFiltersForSort();
  }

  afterSelectingFuelType(e) {
    this.selectedFuelType = e.value
    this.vehicleBrands = [];
    this.selectedVehicleBrands = [];
    this.getFiltersForSort();
  }

  afterSelectingVehicleBrand(e) {
    this.selectedVehicleBrands = e.value
  }

  onCloseVehicleBrand(){
    this.getFiltersForSort();
  }

  applyAssetMappingFilters(){
    this.VEHICLE_CURR_PAGE = 1;
    if(this.paginationOfVehicle){
      this.paginationOfVehicle.resetPage();
    }
    this.getVehicleList();
  }

  preventKeyEvents(event){
    if(event.key == 'Enter')
    {
      event.preventDefault();
      this.mapSearch();
    }
  }

  afterPageSelectedForSelectedVeh(e){
    this.CURR_PAGE_SELECTED_VEH = e;
  }

  afterSelectingPageSizeForSelectedVeh(e){
    this.CURR_PAGE_SELECTED_VEH = 1;
    this.selectedPageSizeForSelectedVeh = e.value;
    this.handlePaginationForSelectedVehicle();
  }

  handlePaginationForSelectedVehicle(){
    this.paginatedSelectedVehicles = PaginationComponent.processPages(this.selectedVehicleView,this.PAGES_FOR_SELECTED_VEH,this.selectedPageSizeForSelectedVeh);
    this.PAGES_FOR_SELECTED_VEH = this.paginatedSelectedVehicles.length;

  }

  onEnter(event: KeyboardEvent) {
    // Prevent form submission or other default actions when Enter is pressed
    event.preventDefault();
    // You can add any logic you'd like here (like logging or other actions).
  }

}
