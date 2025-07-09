import { Component, OnInit, OnDestroy, ViewChild, ElementRef, HostListener } from '@angular/core';
import { IntercomService, PaginationComponent, TOASTER_TYPES, UserAuthorityPaccarPoc, TimezoneService, ScrollabelTabsComponent, PopupComponent, ColumnDefinition, UserPermissionService, PopupPocComponent } from 'common-lib';
import * as Atlas from 'azure-maps-control';
// import { DeviceControllerService } from 'api-lib';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import {
  DeviceControllerService, PackageVersionResourceService, VehicleResourceService,
  TrackVehicleControllerService, TrackDeviceControllerService, BlobFileResourceService,
  DeviceUpdateResourceService, ConfigVehicleMonitoringResourceService, UdsDataResourceService,
  StatusUpdateResourceService, VehicleConfigResourceService,
  GeocodingService,
  VehicleTypeResourceService, VehicleRegistrationControlllerService,
  DeviceConfigControllerService,
  CommonUtilityResourceService
} from 'api-lib-poc';
import { ConfirmationPopupComponent } from '../../confirmation-popup/confirmation-popup.component';
import { SuccessPopupComponent } from '../../success-popup/success-popup.component';
import { webSocket, WebSocketSubject } from 'rxjs/webSocket'

import { ColumnMode, SelectionType } from '@swimlane/ngx-datatable';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { saveAs } from 'file-saver';
import { assetUrl } from './../../../pipes/asset-url';
// const moment = _moment;

import { Subscription, concat, catchError, EMPTY } from 'rxjs';

declare let FullscreenControl;

import { RxStompService } from '../../services/rx-stomp.service';
import { Message } from '@stomp/stompjs';
import { MatTableDataSource } from '@angular/material/table';
import { HttpClient } from '@angular/common/http';
import { SlotBookingPopupComponent } from '../../slot-booking-popup/slot-booking-popup.component';
import { FilterReqDTO } from 'api-lib-poc/model/filterReqDTO';
import { SelectionModel } from '@angular/cdk/collections';
import { VehicleSignalDataDTO1 } from 'api-lib-poc';
import { NgxSpinnerService } from 'ngx-spinner';
import moment from 'moment';
import { VehicleSignalsLatestRecordReqDTO } from 'api-lib-poc/model/vehicleSignalsLatestRecordReqDTO';
import { FormGroup, FormControl, FormBuilder, Validators } from '@angular/forms';
import { DataTableNewComponent } from '../../data-table-new/data-table-new.component';
import { KpiFilterReqDTO } from 'api-lib-poc/model/kpiFilterReqDTO';
import * as Highcharts from 'highcharts';
import { CalculatedKpiDTO } from 'api-lib-poc/model/calculatedKpiDTO';
import NoDataToDisplay from 'highcharts/modules/no-data-to-display';
import { FilterVehicleSortRequestDTO } from 'api-lib-poc/model/filterVehicleSortRequestDTO';
import { VehicleMonitoringTabs } from './vehicle-monitoring-tabs.enum';
const VEHICLE = UserAuthorityPaccarPoc.VEHICLE;


enum DATA_EXPORT_TYPE {
  SIGNAL = 'SIGNAL',
  ACTIVE_FAULT = 'ACTIVE_FAULT',
  FAULT_HISTORY = 'FAULT_HISTORY',
  EVENT = 'EVENT',
  UDS = 'UDS',
  GPS = 'GPS',
  LOCATION ='LOCATION'
}

@Component({
  selector: 'lib-vehicle-monitoring',
  templateUrl: './vehicle-monitoring.component.html',
  styleUrls: ['./vehicle-monitoring.component.scss']
})
export class VehicleMonitoringComponent implements OnInit, OnDestroy {
  @ViewChild('tabComponent') tabComponent: ScrollabelTabsComponent;
  activeStatusIndex = 0;
  selected: any;
  alwaysShowCalendars: boolean;
  ranges: any = {
    'Last 7 Days': [moment().subtract(6, 'days'), moment()],
    'Last 15 Days': [moment().subtract(14, 'days'), moment()],
  }
  rangesForDataExport: any = {
    'Last 7 Days': [moment().subtract(6, 'days'), moment()],
    // 'Last 15 Days': [moment().subtract(14, 'days'), moment()],
  }
  rangesForDataExportGPS: any = {
    'Last 7 Days': [moment().subtract(6, 'days'), moment()],
    // 'Last 15 Days': [moment().subtract(14, 'days'), moment()],
  }
  dualChartDistanceData: { x: number; y: number }[] = [];
  dualChartPowerData: { x: number; y: number }[] = [];
  lineChartData: { x: number; y: number }[] = [];
  kpiFilterReqDTO: KpiFilterReqDTO;
  selectedDateRange: any = null;
  form: FormGroup;
  showCalendar: boolean = false;
  errorMessage: string | null = null;
  Highcharts: typeof Highcharts = Highcharts;
  chartOptions: Highcharts.Options;
  dataSource: CalculatedKpiDTO[] = [];
  isGraphLoaded = false;

  chasis_no: any
  showCal = false;
  showCal2 = false;
  filesFromDate: any;
  filesToDate: any;
  fromCal = false;
  toCal = false;
  toggleClicked: boolean
  filterFromDate: any;
  filterToDate: any;
  fromMaxDate = new Date();
  toMaxDate: any;
  toMinDate: any;
  calDateArry = [];
  rangeMaxDate = new Date();

  otherFileContents: string;
  selectedBlobFileName: any;
  blobFilesOfVehicle: any;
  selectedBlobFile: any;
  selectedBlobFileUrl = null;
  selectedBlobFileType = null;
  showContents = false;
  loading: boolean = false;
  isDownloading: boolean = false;
  filesTypes = ['ALL', 'Images', 'Videos', 'Others'];
  listOptionsForFiles = {
    sortKeys: ['extractedFileName'],
    sortLabels: ['Files'],
    list: [{}],
    onSelectItem: this.onSelectFileItem.bind(this),
  };
  // socket: WebSocketSubject<any>;
  // private readonly WS_EP = 'ws://localhost:8000';
  private topicSubscription: Subscription;
  vehicles = [];

  vehicleFaultData = []
  showMenu = false;

  faultdisplayedColumns: string[] = ['faults', 'vehicle Registration', 'date Time', 'information', ' '];

  faultDataSource = new MatTableDataSource<any>([
    { faults: 'Fault 1', 'vehicle Registration': 'ABC123', 'date Time': '2021-01-01 10:00', information: 'Some info 1' },
    { faults: 'Fault 2', 'vehicle Registration': 'DEF456', 'date Time': '2021-01-02 15:30', information: 'Some info 2' },

  ]);
  selectedPage: number;
  invalidGps: boolean = false;
  lastValidLocationTime: any;
  lastSyncTime: Date;
  selectedConfigType: any;
  configTypeList=[]
  dataLoggerLimit: number=150
  selectedSearchCriteria: any;
  isSelectedAll: boolean=false;
  selectedCustomer: any;
  toggleShowFaults() {
    this.showFaults = !this.showFaults;
  }
  longi;
  lati;
  showFaults = false;
  dataSourceForSort = [];
  content = [];
  displayedColumns = [
    'Trip Name',
    'Distance in Miles',
    'Duration in Hrs',
    'Avg Speed mph',
    'Status',
    'Start Time',
    'End Time',
    ''];
  columnView = ['Trip Name', 'Distance in Miles', 'Duration in Hrs', 'Avg Speed mph', 'Status', 'Start Time', 'End Time'];
  public displayedFaultColumns: string[] = ['device Name', 'device Type', 'station Level', 'status', 'shedule For'];

  listOptions = {
    sortKeys: ['vin', 'chassisNo'],
    sortLabels: ['vin', 'chassisNo'],
    list: [],
    onSelectItem: this.onSelectItem.bind(this),
    paginationEnabled: true,
    totalPages:0,
    totalElements:0
  };
  activeSlide: string;
  editBtnColor = 'bg-dark';
  // selectedDevice: any;
  mainContentOptions = {
    createBtn: 'Enable Tracking',
    tabs: [],
    onEditClicked: this.onEditClicked.bind(this),
    permissions: [UserAuthorityPaccarPoc.USER.CREATE_USER],
  };
  subContentOptions = {
    createBtn: 'Enable Tracking',
    tabs: ['Details', 'Route Map', 'Driver Alerts', 'Driver Scoring'],
  };
  breadHeight = 0;
  map: Atlas.Map;
  vehicleMap: Atlas.Map;
  CURR_PAGE = 1;
  PAGES = 1;
  PER_PAGE = 10;
  multi: any[];
  views: any[] = [450, 210];
  lng: any = [];
  lat: any = [];
  rows = [];
  statusLocationData: any;
  locationDataAvailable: boolean = false;
  theme: any;
  isDesc: boolean = true;
  sortKey = null;
  sortIndex = 0;
  sortOrder = true;
  high = ['ZDMGAHRWXKB000301', 'ZDMGAHRWXKB000309', 'MAT907086JNL00219', '1XKYDP9X6NJ484388'];
  medium = ['ZDMGAHRWXKB000123', 'ZDMGAHRWXKB000310'];


  @ViewChild('popupTemp') popupTempRef: ElementRef;
  @ViewChild('chart') chart: any;
  @ViewChild('tabsComp') tabsComp: any
  @ViewChild('toDateCal') toDateCalEl: any;
  @ViewChild('toDateChartCal') toDateChartCalEl: any;
  @ViewChild('chartDuration') elChartDuration: any;
  @ViewChild('snav') snav: any;
  dateRangePicker: any;
  @ViewChild('dateRangePicker') dateRangePickerEl: any;

  deviceTypeOptions = [
    {
      key: 'Trip Name',
      value: 'Trip Name',
      selected: true
    },
    {
      key: 'Distance in Km',
      value: 'Distance in Km',
      selected: true
    },
    {
      key: 'Duration in Hrs',
      value: 'Duration in Hrs',
      selected: true
    },
    {
      key: 'Avg Speed kph',
      value: 'Avg Speed kph',
      selected: true
    },
    {
      key: 'Status',
      value: 'Status',
      selected: true
    },
    {
      key: 'Start Time',
      value: 'Start Time',
      selected: false
    },
    {
      key: 'End Time',
      value: 'End Time',
      selected: false
    },
  ];
  fromDateOptions = [
    {
      keys: 'This week',
      values: 'week'
    },
    {
      keys: 'This month',
      values: 'month'
    },
    {
      keys: 'Today',
      values: 'today'
    }
  ];
  popupRef: any;
  trackingStarted = false;

  public view: any[] = [900, 400];
  public showXAxis = true;
  public showYAxis = true;
  public gradient = true;
  public showLegend = false;
  public showXAxisLabel = true;
  public xAxisLabel = "GPS Data Packet";
  public showYAxisLabel = true;
  public yAxisLabel = "Speed";
  public graphDataChart: any[];
  border = {
    width: 1.5
  }
  public colorScheme = {
    domain: ['rgb(18,122, 202, 0.4)', '#A10A28', '#C7B42C', '#AAAAAA']
  };
  selectedVehicle: any = {};
  startDialogRef: MatDialogRef<ConfirmationPopupComponent>;
  stopPopup: MatDialogRef<ConfirmationPopupComponent>;
  dataPop: MatDialogRef<SlotBookingPopupComponent>
  routeArr = [];
  speedArr: any = [];
  fSpeedArr = [];
  selectedTripDetails: any = {};
  fromDate: any = '';
  toDate: any;
  friendlyName: string;
  licenceNo: string;
  //subscription: Subscription;
  timer: any;
  recentLat = 0
  recentLong = 0
  searchModel: string;
  selectedCols = [];
  SelectionType = SelectionType;
  selectionCustomer: any;
  paccarJSON: any;
  fetchPaccarJSON: any;
  paccarFaults = [];
  isPaccarCard: boolean = false;
  paccarVehicleMarker: any;
  faultCount: number;
  enableTrackingPermission: string = UserAuthorityPaccarPoc.ASSET_TRACKING.START_TRACKING_SESSION;
  vehicleConfigurationTabs = ['Vehicle Location', 'Applied Configurations', 'Hardware Components'];
  activeVehicleConfSlide: string = 'Vehicle Location';

  //Applied config table
  fetchingAppliedConfiguration: boolean = true;
  appliedConfigurations = [];
  appliedConfigurations1 = [];
  appliedConfigurationCols = ['Config Id', 'Config Type', 'Config Name'];

  //Hardware Manifest table
  fetchingHardwareManifest: boolean = true;
  hardwareManifestDataSource = [];
  defaultHardwareManifestCols = ["Device Serial No.", "Device Type", "Software Version", "Campaign Id"];
  selectedHardwareManifestPageSize: number = 10;
  hardwareManifestContent = [];
  HARDWARE_MANIFEST_CURR_PAGE = 1;
  HARDWARE_MANIFEST_PAGES = 1;
  HARDWARE_MANIFEST_PER_PAGE = 10;
  downloadDisable:boolean=true

  //header
  headerRowFirst = [
    {
      name: 'SSN',
      value: ''
    },
    {
      name: 'VIN',
      value: ''
    },
    {
      name: 'Product ID',
      value: ''
    },
    {
      name: 'Accelera Model',
      value: '',
      link:true
    },
    {
      name: 'Marketing Name',
      value: ''
    }
  ];
  headerRowSecond = [
    {
      name: 'Calibration (updated on)',
      value: '',
      link:true
    },
    {
      name: 'SCM Run Time',
      value: ''
    },
    {
      name: 'Odometer',
      value: ''
    },
    {
      name: 'Total Energy',
      value: ''
    },
    {
      name: 'Total Trips',
      value: ''
    }
  ];


  vehicleStatusHeaderRowFirst = [
    {
      name: 'Last Sync Time',
      value: ''
    },
    {
      name: 'Signal Strength',
      value: ''
    },
    {
      name: "Today's Trips",
      value: ''
    },
    {
      name: 'SOC',
      value: '',
    },
    {
      name: 'SOH',
      value: ''
    }
  ];
  vehicleStatusHeaderRowSecond = [
    {
      name: 'Last known Location',
      value: ''
    },
    {
      name: 'Bus Status',
      value: ''
    },
    {
      name: 'Charging Status',
      value: ''
    },
    {
      name: 'Range Left',
      value: ''
    },
    {
      name: 'Efficiency (Avg. kWh/Mile)',
      value: ''
    }
  ];

  //Data logger tab
  selection = new SelectionModel<VehicleSignalDataDTO1>(true, []);
  fetchingSignalData: boolean = true;
  @ViewChild('dgnPagination') elPagination: any;
  signalChartHeight: Number = 680;
  dataLoggerContent = [];
  dataLoggerDataSource = [];
  dataLoggerDataSource1 = [];
  signalDataList = [];
  totalRecords = 0;
  searchResult: string;
  selectedVin: any;
  selectedConfigIds = [];
  selectedPageSize: number;
  pageSizeOptions = [

  ];
  signalCols = ['Select', 'Signal Name', 'Configuration Type', 'Latest Value', 'Signal Unit', 'Timestamp'];
  signalEventProcessing: boolean = true;
  signalEventData: any;
  selectedSignalList = [];

  //Faults tab
  fetchingFaultData: boolean = false;
  fetchingFaultVehicleLocation: boolean = false;
  vehicleLocationData: any;
  invalidVehicleLocation: boolean = false;
  selectedFault: any;
  @ViewChild('dgnFaultPagination') elFaultPagination: any;
  @ViewChild('dgnFaultHistoryPagination') elFaultHistoryPagination: any;
  @ViewChild('dgnFaultHistoryPagination') elOTAHistoryPagination: any;
  FAULT_CURR_PAGE = 1;
  FAULT_PAGES = 1;
  FAULT_PER_PAGE = 10;
  selectedFaultPageSize: number;
  faultTableContent;
  faultTableDataSource = [];
  faultTableDataSource1 = [];
  totalFaults = 0;
  searchFaultResult: string;
  customFaultTableColumns: ColumnDefinition[] = [
    { field: "noFilter" ,visible: true, width: '0px'},
    { field: "select",visible: true, width: '80px'},
    { field: "faultCd", header: "Fault Code", customTemplate: 'navi-link', sortable: true, searchable: true ,visible: true,width:'150px'},
    { field: "activeSince", header: "Date & Time", sortable: true, searchable: false ,visible: true,},
    { field: "occurrenceCount", header: "Count", sortable: true, searchable: true ,visible: true,width:'150px'},
    { field: "faultCdDesc", header: "Fault Code Description", sortable: true, searchable: true ,visible: true,width:'300px'},
    { field: "lmpClrName", header: "Lamp Color", sortable: true, searchable: true ,visible: true,},
    { field: "lmpDeviceName", header: "Lamp Status", sortable: true, searchable: true ,visible: true,},
    { field: "faultPriorityDesc", header: "Severity", sortable: true, searchable: true ,visible: true,},
  ];
  defaultFaultCols = ['Fault Code', 'Date & Time', 'Count', 'Fault Code Description', 'Severity'];
  faultTableCols = this.defaultFaultCols;

  //UDS tab
  fetchingUdsData: boolean = true;
  @ViewChild('udsPagination') elUdsPagination: any;
  UDS_CURR_PAGE = 1;
  UDS_PAGES = 1;
  UDS_PER_PAGE = 10;
  selectedUdsPageSize: number = 10;
  selectedOTAHistoryPageSize: number;
  udsTableContent;
  udsTableDataSource = [];
  udsTableDataSource1 = [];
  totalUds = 0;
  searchUdsResult: string;

  customUdsTableColumns: ColumnDefinition[] = [
    { field: "noFilter" ,visible: true, width: '0px'},
    { field: "select",visible: true, width: '80px'},
    { field: "didName", header: "DID Name", sortable: true, searchable: true ,visible: true},
    { field: "didValue", header: "DID Value", sortable: true, searchable: true ,visible: true,},
    { field: "status", header: "DID Status", sortable: true, searchable: true ,visible: true,},
    { field: "createdAt", header: "Received At", sortable: true, searchable: false ,visible: true,},
  ];
  defaultUdsCols = ['DID Name', 'DID Value', 'DID Status', 'Received At'];
  udsTableCols = this.defaultUdsCols;

  //Events tab
  fetchingEventData: boolean = true;
  @ViewChild('dgnEventPagination') elEventPagination: any;
  EVENT_CURR_PAGE = 1;
  EVENT_PAGES = 1;
  EVENT_PER_PAGE = 10;
  selectedEventPageSize: number;
  eventTableContent;
  eventTableDataSource = [];
  eventTableDataSource1 = [];
  totalEvents = 0;
  searchEventResult: string;
  defaultEventCols = ['Signal Name', 'Signal Value', 'Vehicle Type', 'Config Id', 'Received At'];
  customEventTableColumns: ColumnDefinition[] = [
    { field: "noFilter" ,visible: true, width: '0px'},
    { field: "select",visible: true, width: '80px'},
    { field: "signalName", header: "Signal Name", sortable: true, searchable: true ,visible: true,width:'250px' },
    { field: "signalValue", header: "Signal Value", sortable: true, searchable: true ,visible: true,},
    { field: "vehicleType", header: "Vehicle Type", sortable: true, searchable: true ,visible: true},
    { field: "configId", header: "Config Id", sortable: false, searchable: false ,visible: true,},
    { field: "receivedAt", header: "Received At", sortable: true, searchable: false ,visible: true,},
  ];
  eventTableCols = this.defaultEventCols;

  // Fault history variable
  faultHistoryTableDataSource = [];
  faultHistoryTableDataSource1 = [];


  customFaultHistoryTableColumns: ColumnDefinition[] = [
    { field: "noFilter" ,visible: true, width: '0px'},
    { field: "select",visible: true, width: '80px'},
    { field: "faultCd", header: "Fault Code",customTemplate: 'navi-link', sortable: true, searchable: true ,visible: true,width:'250px' },
    { field: "statusDate", header: "Date & Time", sortable: true, searchable: false ,visible: true,},
    { field: "occurrenceCount", header: "Count", sortable: true, searchable: true ,visible: true,},
    { field: "faultPriorityDesc", header: "Severity", sortable: true, searchable: true ,visible: true},
    { field: "lmpClrName", header: "Lamp Color", sortable: true, searchable: true ,visible: true,},
    { field: "lmpDeviceName", header: "Lamp Status", sortable: true, searchable: true ,visible: true,},
    { field: "status", header: "Fault Status", sortable: true, searchable: true ,visible: true,},
  ];
  faultHistoryTableCols = [
    'Fault Code',
    'Date & Time',
    'Count',
    'Severity',
    'Fault Status',
  ];

  fetchingFaultHistoryData: boolean = false;
  selectedFaultHistoryPageSize: number;
  totalFaultHistory = 0;
  FAULT_HISTORY_CURR_PAGE = 1;
  FAULT_HISTORY_PAGES = 1;
  FAULT_HISTORY_PER_PAGE = 10;
  faultHistoryOriginalDataSource = JSON.parse(JSON.stringify(this.faultHistoryTableDataSource));
  faultHistoryTableContent;
  isPanelOpen = false;
  searchFaultHistoryResult: string = '';
  getFaultAdditionalDetails: any;

  //Vehicle Info
  fetchingVehicleInfo: boolean = false;
  defaultVehicleInfoCols = ['Component', 'Serial No.', 'Calibration', 'Updated On'];

  //OTA History
  @ViewChild('dataTableNew') dataTableNewComponent: DataTableNewComponent;
  fetchingOTAHistory: boolean = false;
  defaultOTAHistoryCols = ['Component', 'From Calibration', 'To Calibration', 'Calibration Updated Date', 'Campaign Name', 'Software Package Name'];
  otaHistoryFilterDataSource = [];
  OTA_HISTORY_CURR_PAGE = 1;
  OTA_HISTORY_PAGES = 1;
  OTA_HISTORY_PER_PAGE = 10;
  dateRange: { startDate?: Date, endDate?: Date } = {};
  dateRangeGPS: { startDate?: Date, endDate?: Date } = {};
  //Data export type flag
  asyncDownloadType: boolean = true;

  userType = '';

  searchStringData=
  { searchString: '',
    pageNumber: 0
  };

  dropdownValues={
    accleramodel:'',
    customerAccount:''
  }
 customColumns: ColumnDefinition[] = [
      { field: "filter" ,customTemplate: 'select-checkbox',visible: true, width: '60px',padding:'15px'},
      { field: "select",visible: true, width: '80px'},
      { field: "signalName", header: "Signal Name", sortable: true, searchable: true ,visible: true,width:'250px' },
      { field: "configType", header: "Configuration Type", sortable: true, searchable: false ,visible: true,},
      { field: "signalValue", header: "Latest Value", sortable: true, searchable: false ,visible: true},
      { field: "unit", header: "Signal Unit", sortable: true, searchable: true ,visible: true,},
      { field: "receivedAt", header: "Timestamp", sortable: true, searchable: false ,visible: true,},
    ];

    elementData = [
    ];
    sortCondition : any =  [];
    searchCondition : any = {};

    screenWidth: number;

    VEHICLE_SUMMARY_PERMISSION:string = VEHICLE.VIEW_VEHICLE_SUMMARY;



  customOTAHistoryTableColumns: ColumnDefinition[] = [
    { field: "noFilter" ,visible: true, width: '0px'},
    { field: "select",visible: true, width: '80px'},
    { field: "deviceType", header: 'Component',sortable: true, searchable: true ,visible: true,width:'250px' },
    { field: "prevVersion", header: 'From Calibration', sortable: true, searchable: true ,visible: true,},
    { field: "updatedVersion", header: 'To Calibration', sortable: true, searchable: true ,visible: true,},
    { field: "updatedAt", header: 'Calibration Updated Date', sortable: true, searchable: false ,visible: true},
    { field: "campaignName", header: 'Campaign Name', sortable: true, searchable: true ,visible: true,},
    { field: "packageName", header: 'Software Package Name', sortable: true, searchable: true ,visible: true,},
  ];

 defaultConfigTypeList =[
    {
    configType:"DEFAULT",
    configDataId:554
    },
    {
    configType:"EVENT_BASED",
    configDataId:553
    },
    {
    configType:"ON_DEMAND",
    configDataId:555
    },
    ]

  constructor(private intercom: IntercomService,
    private fb: FormBuilder,
    private spinnerService: NgxSpinnerService,
    private timezoneService: TimezoneService,
    private deviceControllerService: DeviceControllerService,
    public packageService: PackageVersionResourceService,
    public vehicleResourceService: VehicleResourceService,
    public trackVehicleControllerService: TrackVehicleControllerService,
    private trackDeviceControllerService: TrackDeviceControllerService,
    private blobFileResourceService: BlobFileResourceService,
    private deviceUpdateResourceService: DeviceUpdateResourceService,
    private configVehicleMonitoringResourceService: ConfigVehicleMonitoringResourceService,
    private udsDataResourceService: UdsDataResourceService,
    private statusUpdateResourceService: StatusUpdateResourceService,
    private vehicleConfigResourceService: VehicleConfigResourceService,
    private dialog: MatDialog,
    private rxStompService: RxStompService,
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private geocoding: GeocodingService,
    private vehicleRegistrationControlllerService: VehicleRegistrationControlllerService,
    private deviceConfigControllerService: DeviceConfigControllerService,
    private vehicleTypeResourceService: VehicleTypeResourceService,
  private commonAppUtilityService:CommonUtilityResourceService,
  private userPermissionService:UserPermissionService) {
      NoDataToDisplay(Highcharts);
    this.selectedDateRange = null;
    //this.socket = webSocket(this.WS_EP);
    this.deviceTypeOptions.map((item) => {
      if (item.selected) {
        this.selectedCols.push(item.key)
      }
    })
    this.selectedCols.push(' ')
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    this.screenWidth = window.innerWidth;
    this.adjustColumnWidth();
  }

  adjustColumnWidth(){
    if(this.screenWidth <= 1537){
      // for smaller screen
      this.customColumns[2].width = '125px'; 
      this.customColumns[0].width = '40px';
      this.customColumns[1].width = '59px';
      this.customColumns[3].width = '120px';
      this.customFaultTableColumns[1].width = '60px'
      this.customFaultTableColumns[2].width = '105px'
      this.customFaultTableColumns[5].width = '230px'
    }
    else {
      // or your default width
      this.customColumns[1].width = '80px';
      this.customColumns[2].width = '250px';
      this.customColumns[3].width = 'auto';
      this.customFaultTableColumns[1].width = '80px'
      this.customFaultTableColumns[2].width = '150px'
      this.customFaultTableColumns[5].width = '300px'
    }
  }

  openDialog() {
    this.dataPop = this.dialog.open(SlotBookingPopupComponent, {
      data: { chasis_no: this.chasis_no }
    });
  }

  afterSelectingColumns(e) {
    this.selectedCols = [...e.split(',')];
    this.selectedCols.push(' ');
  }

  onEditClicked() {
    this.router.navigateByUrl('/screens/trip-mgmt/edit-vehicle-monitoring');
  }

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
    this.adjustColumnWidth();
    this.spinnerService.show()
    this.selectedDateRange = null;
    this.selectedCustomer = this.intercom.getPersist('selectedCustomer');
    this.userType = this.intercom.getPersist("userData")?.userType || '';
    this.generateTabsBasedOnAuthorities();
    this.activatedRoute?.paramMap?.subscribe?.((params: ParamMap) => {
      const vin = params.get('vin');
      this.intercom.setPersist('selectedVIN', vin)
      // this.activeSlide = 'Status';
      this.activeSlide = 'Data Logger';
      this.getToFromDates('month');
      this.intercom.setSelectedModule('trip-mgmt');
      this.selectedVehicle = this.intercom.getPersist('selectedVehicle');
      this.breadHeight = this.intercom.getPersist('breadHeight');

       if (history?.state?.data == 'Active Fault') {
            this.activeSlide = history.state.data;
          }


      let filter:FilterVehicleSortRequestDTO = {
        "filterCriteria": "{}",
      }
      if(this.userType === "EXTERNAL"){
        this.headerRowFirst = [...this.headerRowFirst.filter(item =>
          item.name !== 'Product ID' && item.name !== 'Accelera Model'
        )];
        this.vehicleResourceService.getCustomerVehiclesUsingPOST(filter,this.selectedCustomer.customerId,this.userType).subscribe((resp: any) => {
          let vehicle = resp.content.filter(item => item.vin === vin)
          this.selectedVehicle = vehicle && vehicle.length ? vehicle[0] : resp.content[0]
          if (!this.intercom.getPersist('selectedVehicle')) {
            this.intercom.setPersist('selectedVehicle', this.selectedVehicle);
          }
          this.listOptions = {
            ...this.listOptions,
            list: resp.content,
            totalPages:resp.totalPages,
            totalElements:resp.totalElements
          }
          this.vehicles = resp.content;
          // this.selectedDateRange = null;
          this.resetDateRange();
          this.spinnerService.hide()
          setTimeout(() => {
            this.loadVehicleLocationMap();
          }, 3000);
        }, (error)=>{
          this.spinnerService.hide()
        });
      }else{
        this.vehicleResourceService.getVehicleWithPaginationUsingGET(filter).subscribe((resp: any) => {
          let vehicle = resp.content.filter(item => item.vin === vin)
          this.selectedVehicle = vehicle && vehicle.length ? vehicle[0] : resp.content[0]
          if (!this.intercom.getPersist('selectedVehicle')) {
            this.intercom.setPersist('selectedVehicle', this.selectedVehicle);
          }
          this.listOptions = {
            ...this.listOptions,
            list: resp.content,
            totalPages:resp.totalPages,
            totalElements:resp.totalElements
          }
          this.vehicles = resp.content;
          // this.selectedDateRange = null;
          this.resetDateRange();
          this.spinnerService.hide()
          setTimeout(() => {
            this.loadVehicleLocationMap();
          }, 3000);
        }, (error)=>{
          this.spinnerService.hide()
        });
      }
    })
    this.form = this.fb.group({
      selectedDateRange: [''],
    });
  }

  generateTabsBasedOnAuthorities() {
    if(this.userPermissionService.checkAuthority(VEHICLE.VIEW_STATUS)){
      this.mainContentOptions.tabs.push(VehicleMonitoringTabs.STATUS);
    }
    if (this.userPermissionService.checkAuthority(VEHICLE.VIEW_VEHICLE_INFO)) {
      this.mainContentOptions.tabs.push(VehicleMonitoringTabs.INFO);
    }
    // if(this.userPermissionService.checkAuthority(VEHICLE.VIEW_DATA_LOGGER)){
    this.mainContentOptions.tabs.push(VehicleMonitoringTabs.LOGGER);
    // }
    // if(this.userPermissionService.checkAuthority(VEHICLE.VIEW_EVENTS)){
    this.mainContentOptions.tabs.push(VehicleMonitoringTabs.EVENTS);
    // }
    // if(this.userPermissionService.checkAuthority(VEHICLE.VIEW_ACTIVE_FAULTS)){
    this.mainContentOptions.tabs.push(VehicleMonitoringTabs.ACTIVE);
    // }
    // if(this.userPermissionService.checkAuthority(VEHICLE.VIEW_FAULT_HISTORY)){
    this.mainContentOptions.tabs.push(VehicleMonitoringTabs.FAULT);
    // }
    if (this.userPermissionService.checkAuthority(VEHICLE.VIEW_OTA_HISTORY)) {
      this.mainContentOptions.tabs.push(VehicleMonitoringTabs.OTA);
    }
    // if(this.userPermissionService.checkAuthority(VEHICLE.VIEW_UDS)){
    this.mainContentOptions.tabs.push(VehicleMonitoringTabs.UDS);
    // }
    if (this.userPermissionService.checkAuthority(VEHICLE.VIEW_DATA_EXPORT)) {
      this.mainContentOptions.tabs.push(VehicleMonitoringTabs.EXPORT);
    }
    if (this.userPermissionService.checkAuthority(VEHICLE.VIEW_ANALYTICS)) {
      this.mainContentOptions.tabs.push(VehicleMonitoringTabs.ANALYTICS);
    }
  }

  fetchLastSyncData() {
    this.deviceConfigControllerService.getLastSyncUsingGET(this.selectedVehicle?.vehicleId).subscribe(resp => {
      if(resp?.lastSyncTime){
        this.vehicleStatusHeaderRowFirst.forEach((data)=>{
          if(data.name == 'Last Sync Time'){
            data.value = resp.lastSyncTime
            ? moment(resp.lastSyncTime).format('MMMM D, yyyy, h:mm A')
            : '';
          }
        })
      }
    },error=>{
      console.error('Error fetching sync data:', error);
    });
  }

  fetchTodaysTrips(){
    this.deviceControllerService.getTodaysTripUsingVehicleIdGET(this.selectedVehicle?.vehicleId).subscribe(trips => {
        this.vehicleStatusHeaderRowFirst.forEach((data)=>{
          if(data.name == "Today's Trips"){
            data.value = trips?.tripCount !== null && trips?.tripCount !== undefined ? trips?.tripCount.toString() : '-';
          }
        })
    },error=>{
      console.error('Error fetching sync data:', error);
    });
  }

  getVehicleStatusData() {
    this.fetchLastSyncData();
    this.fetchTodaysTrips();
    this.configVehicleMonitoringResourceService.getAdditionalVehicleInfoUsingGET(this.selectedVehicle?.vin).subscribe({
      next: (res) => {
        this.invalidGps = res.invalidGps;
        this.lastValidLocationTime = res.lastValidLocationTime
          ? moment(res.lastValidLocationTime).format('MMMM D, yyyy, h:mm A')
          : 'Invalid date';

        // Updating vehicleStatusHeaderRowFirst
        this.vehicleStatusHeaderRowFirst.forEach((data) => {
          switch (data.name) {
            case 'Signal Strength':
              data.value = res?.signalStrength ? `${res.signalStrength} dBm` : '';
              break;
          }
        });

        this.configVehicleMonitoringResourceService.getSohSochRangeLeftUsingGET(this.selectedVehicle.vin).subscribe({
          next: (sohRes) => {

            this.vehicleStatusHeaderRowFirst.forEach((data) => {
              switch (data.name) {
                case 'SOC':
                  data.value = sohRes.soc !== null && sohRes.soc !== undefined ? sohRes.soc.toString() : '';
                  break;

                case 'SOH':
                  data.value = sohRes.soh !== null && sohRes.soh !== undefined ? sohRes.soh.toString() : '';
                  break;
              }
            });

            // Update Range Left in vehicleStatusHeaderRowSecond
            this.vehicleStatusHeaderRowSecond.forEach((data) => {
              if (data.name === 'Range Left') {
                data.value = sohRes.rangeLeft !== null && sohRes.rangeLeft !== undefined ? sohRes.rangeLeft.toString() : '';
              }
            });
          },
          error: (error) => {
            console.error('Error fetching SOC, SOH, and Range Left:', error);
          }
        });

        this.configVehicleMonitoringResourceService.getEfficencyUsingGET(this.selectedVehicle.vin).subscribe({
          next: (efficiencyRes) => {
            console.log('Efficiency:', efficiencyRes);

            // Update Efficiency in vehicleStatusHeaderRowSecond
            this.vehicleStatusHeaderRowSecond.forEach((data) => {
              if (data.name === 'Efficiency (Avg. kWh/Mile)') {
                data.value = efficiencyRes !== null && efficiencyRes !== undefined ? efficiencyRes.toString() : '';
              }
            });
          },
          error: (error) => {
            console.error('Error fetching Efficiency:', error);
          }
        });

        // Updating vehicleStatusHeaderRowSecond
        this.vehicleStatusHeaderRowSecond.forEach((data) => {
          switch (data.name) {
            case 'Last known Location':
              this.geocoding.getLocation(res.latitude, res.longitude).subscribe({
                next: (resp) => {
                  let loc =
                    resp.addresses[0]?.address?.freeformAddress +
                    ', ' +
                    resp.addresses[0]?.address?.country +
                    '. Reported at: ' +
                    this.lastValidLocationTime;

                  data.value = loc;
                },
                error: () => {
                  data.value = '';
                }
              });
              break;

            case 'Bus Status':
              data.value = res.busStatus;
              break;

              case 'Charging Status':
                this.vehicleRegistrationControlllerService
                  .getChargingStatusUsingGET(this.selectedVehicle.vehicleId)
                  .subscribe({
                    next: (chargingStatus) => {
                      data.value = chargingStatus || '-';
                    },
                    error: () => {
                      data.value = '-';
                    }
                  });
                break;

            case 'Efficiency (Avg. kWh/Mile)':
              break;
          }
        });
      },
      error: (error) => {
        console.error('Error fetching vehicle data:', error);
      }
    });
  }
  loadMap(event, currentRow) {
    this.selectedTripDetails = currentRow;
    let vehicleId = this.isPaccarCard ? 60 : this.selectedVehicle.vehicleId;
    this.configVehicleMonitoringResourceService?.getVehicleLocationUsingGET(vehicleId).subscribe(response => {
      this.routeArr = response.content;
      if (this.isPaccarCard) {
        this.loadVehicleLocationMap(true);
        this.getSpeedPoint(response);
        this.showDots(this.chart);
      } else {
        setTimeout(() => {
          this.map = new Atlas.Map('geoFenceMap', {
            center: [11.267991, 44.514372],
            zoom: 15,
            language: 'en-US',
            view: 'Auto',
            keyboardInteraction: true,
            showFeedbackLink: false,
            autoResize: true,
            authOptions: {
              authType: Atlas.AuthenticationType.subscriptionKey,
              subscriptionKey: '3FWH_Lw3lndw8Pe2af_3lOydNCwgN5Mp7oJjCGw94cA'
            },
            getToken: function (resolve, reject, map) {
              var tokenServiceUrl = "https://azuremapscodesamples.azurewebsites.net/Common/TokenService.ashx";
              fetch(tokenServiceUrl).then(r => r.text()).then(token => resolve(token));
            }
          });

          this.map.events.add('load', () => {
            this.map.imageSprite.add('green-vehicle-icon', 'assets/img/icon/connectedvehicle.svg');
            this.map.imageSprite.add('red-vehicle-icon', 'assets/img/icon/notinoperationvehicle.svg');
            this.map.imageSprite.add('orange-vehicle-icon', 'assets/img/icon/faultyvehicle.svg');
            this.map.imageSprite.add('grey-vehicle-icon', 'assets/img/icon/disconnectedvehicle.svg');

            let vaControls = this.map.controls.getControls();
            this.map.controls.remove(vaControls);
            setTimeout(() => {
              this.map.controls.add(new Atlas.control.ZoomControl(), { position: Atlas.ControlPosition.BottomLeft });
              this.map.controls.add(new FullscreenControl({ style: 'auto' }), { position: Atlas.ControlPosition.BottomLeft });
            }, 50);

            let dataSource = new Atlas.source.DataSource();
            this.map.sources.add(dataSource);

            let length = this.routeArr.length / 10;
            let chunk = Number.isInteger(length) ? length : parseInt((`${length}`).split('.')[0]);
            this.getSpeedPoint(this.routeArr);
            let c = [];
            this.routeArr.forEach((item, i) => {
              c.push([item.longitude, item.latitude]);
            });

            var startPoint = new Atlas.data.Point([c[0][0], c[0][1]]);
            var startPin = new Atlas.data.Feature(startPoint, { icon: "pin-round-blue" });
            var destinationPoint = new Atlas.data.Point([c[c.length - 1][0], c[c.length - 1][1]]);
            var destinationPin = new Atlas.data.Feature(destinationPoint, { icon: "pin-blue" });

            dataSource.add([startPin, destinationPin]);
            dataSource.add(new Atlas.data.LineString(c));

            this.map.layers.add(new Atlas.layer.LineLayer(dataSource, null, {
              strokeColor: '#2272B9',
              strokeWidth: 5,
              lineJoin: 'round',
              lineCap: 'round'
            }), 'labels');

            this.map.layers.add(new Atlas.layer.SymbolLayer(dataSource, null, {
              iconOptions: {
                image: 'pin-round-blue',
                allowOverlap: true
              },
              textOptions: {
                textField: ['get', 'title'],
                offset: [0, 1.2]
              },
              filter: ['any', ['==', ['geometry-type'], 'Point'], ['==', ['geometry-type'], 'MultiPoint']]
            }));

            var swLon = Math.min(c[0][0], c[c.length - 1][0]);
            var swLat = Math.min(c[0][1], c[c.length - 1][1]);
            var neLon = Math.max(c[0][0], c[c.length - 1][0]);
            var neLat = Math.max(c[0][1], c[c.length - 1][1]);
            this.map.setCamera({
              bounds: [swLon, swLat, neLon, neLat],
              padding: 35
            });

            var url = "https://atlas.microsoft.com/route/directions/json?";
            url += "&api-version=1.0&subscription-key=3FWH_Lw3lndw8Pe2af_3lOydNCwgN5Mp7oJjCGw94cA";
            url += "&query=" + c[0][1] + "," + c[0][0] + ":" + c[c.length - 1][1] + "," + c[c.length - 1][0];
            this.showDots(this.chart);
            this.rows = [{ ...this.selectedVehicle }];
          });
        }, 100);
      }
    }, (err) => {
      console.log(err);
      this.routeArr = [];
    });
  }

  loadVehicleLocationMap(fromPaccarCard = false, vehicleObj?) {
    const vehicleData = vehicleObj ? vehicleObj : this.selectedVehicle;
    if (vehicleData?.longitude || vehicleData?.latitude) {
      const faultVehicleIcon = vehicleObj ? 'faults-icon' : null;
      const popupTemplate = '<div style="padding:10px;background:black;color:white;border-radius:5px">Vin: {vindet}<br />Latitude: {latid}<br />Longitude: {lonid}</div>'
      let mapCenter = this.isPaccarCard ? [-81.449168, 35.1665817] : [vehicleData.longitude, vehicleData.latitude];
      let mapId = fromPaccarCard ? 'geoFenceMap' : 'vehicleLocationMap';
      this.vehicleMap = new Atlas.Map(mapId, {
        center: mapCenter,
        zoom: 15,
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
      this.locationDataAvailable = false;
      this.vehicleMap.events.add('load', () => {
        let img1 = assetUrl('img/icon/connectedvehicle.svg');
        let img2 = assetUrl('img/icon/notinoperationvehicle.svg');
        let img3 = assetUrl('img/icon/faultyvehicle.svg');
        let img4 = assetUrl('img/icon/disconnectedvehicle.svg');
        let img5 = assetUrl('img/icon/vehicle-location-icon.svg');
        let img6 = assetUrl('img/icon/faults.svg');

        this.vehicleMap.imageSprite.add('green-vehicle-icon', img1);
        this.vehicleMap.imageSprite.add('red-vehicle-icon', img2);
        this.vehicleMap.imageSprite.add('orange-vehicle-icon', img3);
        this.vehicleMap.imageSprite.add('grey-vehicle-icon', img4);
        this.vehicleMap.imageSprite.add('blue-vehicle-icon', img5);
        this.vehicleMap.imageSprite.add('faults-icon', img6);

        setTimeout(() => {

          let vaControls = this.vehicleMap.controls.getControls();
          this.vehicleMap.controls.remove(vaControls);
          setTimeout(() => {
            this.vehicleMap.controls.add(new Atlas.control.ZoomControl(), {
              position: Atlas.ControlPosition.BottomRight
            });
            this.vehicleMap.controls.add(new FullscreenControl({
              style: 'auto'
            }), {
              position: Atlas.ControlPosition.BottomRight
            });
          }, 50)
        }, 50);

        let filteredVeh = this.vehicles.filter(veh => veh.vin == vehicleData.vin)
        if (filteredVeh.length > 0) {
          this.addMarker(vehicleData.vin, vehicleData.longitude, vehicleData.latitude, faultVehicleIcon)
          this.vehicleMap.setCamera({ zoom: 15, center: [vehicleData.longitude, vehicleData.latitude] });

        }

      });
      this.longi = vehicleData.longitude;
      this.lati = vehicleData.latitude;

      this.vehicleMap.events.add('ready', () => {
        if (!this.isPaccarCard && this.locationDataAvailable) {
          //Create an HTML marker and add it to the map.
          this.paccarVehicleMarker = new Atlas.HtmlMarker({
            color: 'DarkBlue',
            text: '',
            position: [this.longi, this.lati],
            popup: new Atlas.Popup({
              content: popupTemplate.replace(/{vindet}/, vehicleData.vin).replace(/{latid}/, this.longi).replace(/{lonid}/, this.lati),
              pixelOffset: [0, -30]
            })
          });

          this.vehicleMap.markers.add(this.paccarVehicleMarker);

          //Add a click event to toggle the popup.
          this.vehicleMap.events.add('click', this.paccarVehicleMarker, () => {
            this.paccarVehicleMarker.togglePopup();
          });
          this.vehicleMap.setCamera({
            center: [this.longi, this.lati],
            zoom: 15
          });
        }
      });
    }
  }

  updateHearderData(res) {
    this.headerRowFirst.forEach(data => {
      if (data.name === 'VIN') {
        data.value = res?.vin;
      } else if (data.name === 'SSN') {
        data.value = res?.ssn;
      } else if (data.name === 'Product ID') {
        data.value = res?.productId;
      } else if (data.name === 'Accelera Model') {
        data.value = res?.serviceModelName;
      } else if (data.name === 'Marketing Name') {
        data.value = res?.marketingName;
      }
    });
  }

  fetchTotalTrips(vehicleId){
    this.deviceControllerService.getTotalTripUsingGET(vehicleId).subscribe({
      next: (trips) => {
        this.headerRowSecond.forEach((data)=>{
          if (data.name === 'Total Trips') {
            data.value = trips !== null && trips !== undefined ? trips.toString() : '-';
          }
        })
      },
    });
  }

  updateSecondHearderData(res) {
    const packageTimestamp = res.packageTimestamp ? moment(res.packageTimestamp).format('DD-MM-YYYY HH:mm:ss').toString() : '-';
    this.headerRowSecond.forEach(data => {
      if (data.name === 'Calibration (updated on)') {
        data.value = res.packageVersion ? `${res.packageVersion} (${packageTimestamp})` : '';
      } else if (data.name === 'SCM Run Time') {
        data.value = res?.scmRunTime?.toString();
      } else if (data.name === 'Odometer') {
        data.value = res?.odometer?.toString();
      } else if (data.name === 'Total Energy') {
        data.value = res?.totalEnergy?.toString();
      }
    });
  }

  clearHeaderData() {
    this.headerRowFirst.forEach(data => {
      data.value = "";
    })
  }

  resetVehicleStatusHeaders(){
    this.vehicleStatusHeaderRowFirst.forEach(data => {
      data.value = "";
    })
    this.vehicleStatusHeaderRowSecond.forEach(data => {
      data.value = "";
    })

    this.invalidGps = false;
  }

  clearSecondHeaderData() {
    this.headerRowSecond.forEach(data => {
      data.value = "";
    })
  }

  getHeaderData(vehicleId) {
    this.clearHeaderData();
    this.vehicleConfigResourceService.getVehicleUsingGET(vehicleId).subscribe(x => {
      this.updateHearderData(x);
    }, error => {
      this.clearHeaderData();
    })
  }

  getSecondHeaderData(vehicleId) {
    this.clearSecondHeaderData();
    this.fetchTotalTrips(vehicleId);
    this.configVehicleMonitoringResourceService.getAnalyticalDetailsUsingGET(vehicleId).subscribe(x => {
      this.updateSecondHearderData(x);
    }, error => {
      this.clearSecondHeaderData();
    })
  }

  getVehicleLocationData() {
    this.locationDataAvailable = false;
    this.statusLocationData = null;
    this.selectedVehicle?.vin?this.configVehicleMonitoringResourceService.getVehicleLocationUsingGET(this.selectedVehicle?.vin).subscribe(respd => {
      if (respd.content.length) {
        const data = respd.content[0];
        if ((data.lattitude != null || data.lattitude != undefined) &&
          (data.longitude != null || data.longitude != undefined)) {
          this.statusLocationData = data;
        }
        if (data && data.lattitude && data.longitude) {
          this.selectedVehicle.latitude = data.lattitude;
          this.selectedVehicle.longitude = data.longitude;
          this.locationDataAvailable = true;
        }

        // this.invalidGps = data?.invalidGps;
        // this.lastValidLocationTime = data?.lastValidLocationTime;
        // this.lastSyncTime = data?.lastSyncTime;
      }
      setTimeout(() => {
        this.toggleClicked = true;
      }, 100)
      setTimeout(() => {
        this.loadVehicleLocationMap();
      }, 100);
    }, err => {
      this.statusLocationData = null;
    }):''
  }

  onSelectItem(event) {
    if(!this.listOptions.list.length){
      return;
    }
    this.chasis_no = event?.chassisNo;
    this.toggleClicked = false;
    if (event && event.vehicleId) {
      this.selectedVin = event.vin;
      this.isPaccarCard = false;
      this.getHeaderData(event.vehicleId);
      this.getSecondHeaderData(event.vehicleId);
      let filter:FilterVehicleSortRequestDTO = {
        "filterCriteria": "{}"
      }
      this.vehicleResourceService.getVehicleWithPaginationUsingGET(filter, event.vehicleId).subscribe(response => {
        this.selectedVehicle = response['content'][0];
        this.isGraphLoaded = false;
        this.intercom.setPersist('selectedVehicle', response['content'][0]);

        if(!history?.state?.data){
          this.afterTabSelected(this.mainContentOptions.tabs[0]);
        }else{
          if (history?.state?.data == 'Active Fault') {
            this.afterTabSelected(history.state.data);
            history.state.data = null;
          }
        }
      })
    }
  }

  getDistance() {
    return '-';
  }
  getAvgSpeed() {
    return '-'
  }

  getToFromDates(timeSpan) {

    if (timeSpan === 'month' || timeSpan === 'week') {
      const from_date = moment().utc().startOf(timeSpan);

      this.fromDate = from_date.format('YYYY-MM-DD HH:mm:ss');
      this.toDate = moment().utc().format('YYYY-MM-DD 00:00:00');
    } else {
      this.fromDate = moment().utc().format('YYYY-MM-DD 00:00:00');
      this.toDate = moment().utc().format('YYYY-MM-DD HH:mm:ss');
    }
  }


  showTripsTab() {
    this.tabsComp.onClick('Trips');
  }

  afterTabSelected(tab) {
    this.resetVehicleStatusHeaders();
    this.activeSlide = tab;
    this.isPanelOpen = false;
    this.isDesc = true;
    this.sortCondition=[]
    this.searchCondition={}
    this.resetCalendar();
    this.resetDateRange();
    if (tab === 'Status') {
      this.getVehicleStatusData();
      this.activeVehicleConfSlide = 'Vehicle Location';
      this.tabComponent.selectTab(0);
    }
    else if (tab === 'Data') {
      this.getBlobFilesOfVehicle();
    }
    else if (tab === 'Vehicle Info') {
      this.getAllVehicleInfo();
    }
    else if (tab == 'Data Logger') {
      this.getAllDataLoggerDetails();
      setTimeout(() => {
        this.updateSignalChartContainerHeight();
      }, 200);
    }
    else if (tab == 'Active Fault') {
      this.selectedPage = 1
      this.FAULT_PAGES = 0;
      this.FAULT_CURR_PAGE = 1;
      this.selectedFaultPageSize = 10;
      this.getAllFaults();
    }
    else if (tab == 'Events') {
      this.EVENT_PAGES = 0;
      this.selectedEventPageSize = 10;
      this.getAllEvents();
    }
    else if (tab == 'UDS') {
      this.UDS_PAGES = 0;
      this.selectedUdsPageSize = 10;
      this.getAllUds();
    }
    else if (tab == 'Fault History') {
      this.FAULT_HISTORY_PAGES = 0;
      this.selectedFaultHistoryPageSize = 10;
      this.filterFromDate = null;
      this.filterToDate = null;
      this.getAllFaultsHistoryData();
    }
    else if (tab === 'OTA History') {
      this.OTA_HISTORY_PAGES = 0;
      this.selectedOTAHistoryPageSize = 10;
      this.getAllOTAHistoryCall();
    }
  }

  getSasTokenForBlobFile(blob: any) {
    const blobDetailsReqDTO = {
      blobName: blob.fileName,
      blobUrl: blob.fileUrl
    }
    this.deviceUpdateResourceService.generateDownloadURLForBlobUsingPUT(blobDetailsReqDTO).subscribe((resp: any) => {
      this.selectedBlobFileUrl = resp.blobUrl + '?' + resp.sastoken;
      this.selectedBlobFileType = this.getFileType(blob.fileName);
      this.selectedBlobFileName = blob.extractedFileName;
      if (this.isVideo(this.selectedBlobFileType)) {
        const videoElement = document.querySelector('video') as HTMLVideoElement;
        if (videoElement) {
          videoElement.load();
          videoElement.play();
        }
      }
      if (this.isOtherFile(this.selectedBlobFileType)) {
        this.fetchOtherFileContents();
      }
      this.showContents = true;
    }, (error: any) => {

    });
  }

  getBlobFilesOfVehicle() {
    this.blobFileResourceService.getBlobFilesOfVehicleUsingGET().subscribe((resp: any) => {
      this.blobFilesOfVehicle = resp.blobDetailDTOList;
      this.blobFilesOfVehicle = this.blobFilesOfVehicle.map(item => {
        const extractedFileName = item.fileName.split('/').pop();
        const fileType = this.getFileType(extractedFileName);
        let imageUrl;
        if (this.isImage(fileType)) {
          imageUrl = 'assets/img/image.svg';
        } else if (this.isVideo(fileType)) {
          imageUrl = 'assets/img/play-circle.svg';
        } else {
          imageUrl = 'assets/img/file-earmark-text.svg';
        }
        return { ...item, extractedFileName, imageUrl };
      });

      this.listOptionsForFiles = {
        ...this.listOptionsForFiles,
        list: this.blobFilesOfVehicle
      };
    }, (error: any) => {
    });
  }

  onSelectFileItem(event) {
    if (event && event.fileName && event.fileUrl) {
      this.loading = true; // Show loader
      this.selectedBlobFile = event;
      // Pause the currently playing video
      const videoElement = document.querySelector('video') as HTMLVideoElement;
      if (videoElement) {
        videoElement.pause();
      }
      this.getSasTokenForBlobFile(event);
    }
  }

  getFileType(fileName: string): string {
    const lastDotIndex = fileName.lastIndexOf('.');
    if (lastDotIndex !== -1) {
      // Extract the file type (extension) from the file name
      return fileName.substring(lastDotIndex + 1).toLowerCase();
    }
    return ''; // Return an empty string if no file type is found
  }

  isImage(fileType: string): boolean {
    const imageFileTypes = ['png', 'svg', 'jpeg', 'jpg', 'gif', 'bmp'];
    const lowerCaseFileType = fileType.toLowerCase();
    return imageFileTypes.some(type => lowerCaseFileType.includes(type));
  }

  isVideo(fileType: string): boolean {
    const videoFileTypes = ['mp4', 'webm', 'ogg', 'avi', 'mkv'];
    const lowerCaseFileType = fileType.toLowerCase();
    return videoFileTypes.some(type => lowerCaseFileType.includes(type));
  }

  isOtherFile(fileType: string): boolean {
    const otherFileTypes = ['json', 'log', 'xml', 'cfg', 'conf', 'config'];
    const lowerCaseFileType = fileType.toLowerCase();
    return otherFileTypes.some(type => lowerCaseFileType.includes(type));
  }

  onImageOrVideoLoad() {
    this.loading = false;
  }

  fetchOtherFileContents() {
    this.http.get(this.selectedBlobFileUrl, { responseType: 'text' })
      .subscribe(
        data => {
          this.otherFileContents = data;
          this.loading = false;
        },
        error => {
          console.error('Error fetching text file content:', error);
          this.loading = false; // Hide loader even in case of an error
        }
      );
  }

  downloadFile(fileUrl: string, fileName: string): void {
    if (fileUrl) {
      this.isDownloading = true;
      // Use Angular HttpClient to fetch the file as a Blob
      this.http.get(fileUrl, { responseType: 'blob' }).subscribe(
        (blob: Blob) => {
          // Use file-saver library to initiate the download
          saveAs(blob, fileName);
          this.isDownloading = false;
        },
        (error) => {
          console.error('Error downloading file:', error);
          this.isDownloading = false;
        }
      );
    }
  }

  showFromCalendar() {
    this.showCal2 = false;
    this.showCal = !this.showCal;
  }

  showToCalendar() {
    this.showCal = false;
    this.showCal2 = !this.showCal2;
  }

  afterFromDateSelected(date) {
    this.filesFromDate = date;
  }

  afterToDateSelected(date) {
    this.filesToDate = date;
  }

  subscribeToVehicleLocation() {
    if (this.selectedVehicle['vin'] != undefined) {
      this.trackDeviceControllerService.subscribeByTopicUsingPUT(this.selectedVehicle['vin']).subscribe(data => {
      })
      this.topicSubscription = this.rxStompService
        .watch('/topic/' + this.selectedVehicle['vin'])
        .subscribe((message: Message) => {
          let msg = {}
          if (message.body != undefined) {
            msg = JSON.parse(message.body)
          }
          this.recentLat = 0
          this.recentLong = 0
          if (msg['latitude'] != undefined && msg['longitude'] != undefined) {
            this.recentLat = parseFloat(msg['latitude']);
            this.recentLong = parseFloat(msg['longitude']);
            this.addMarker(this.selectedVehicle.vin, this.recentLong, this.recentLat)
            this.vehicleMap.setCamera({ zoom: 15, center: [this.recentLong, this.recentLat] });
          }
        });
    }
  }

  afterSelectingTimePeriod(event) {
    this.getToFromDates(event);
    this.afterTabSelected('Trips');

  }

  afterDrawerTabSelected(tab) {
  }

  downloadEventsDetails() {
    let requestJSON = this.getDateRangeReqObj();
    if (requestJSON.startDate && requestJSON.endDate) {
      const startDate = new Date(requestJSON.startDate);
      const endDate = new Date(requestJSON.endDate);
      const timeDifference = (endDate.getTime() - startDate.getTime()) / (1000 * 3600 * 24);


      if (timeDifference > 14) {
        this.intercom.showToaster(
          'Invalid Date Range',
          'Date range should not be greater than 15 days!',
          TOASTER_TYPES.ERROR
        );
        return;
      }
    }
    if (this.asyncDownloadType) {
      requestJSON['exportType'] = DATA_EXPORT_TYPE.EVENT;
      requestJSON['engineSerialNumber']=this.selectedVehicle?.ssn,
      requestJSON['signalName']=null,
      requestJSON['allSignalsSelected']=null,
      requestJSON['allConfigsSelected']=null,
      requestJSON['configId']=null
      this.asyncDataBricksDownloadAPICall(requestJSON);
    } else {
      this.configVehicleMonitoringResourceService.getEventDataByFilterCriteriaUsingPOST(requestJSON).subscribe((data: any) => {
        this.filterFromDate = null;
        this.filterToDate = null;
        if (data.length !== 0) {
          const headers = Object.keys(data[0]).toString();
          const main = data.map((item) => {
            return Object.values(item).toString();
          });
          const csv = [headers, ...main].join('\n');
          const timestamp = this.timezoneService.getCurrentTimestamp();
          const fileName = `Events_${this.selectedVin}_${timestamp}`
          this.startCSVDownload(csv, fileName); // Pass the csv data to the startCSVDownload function
          this.intercom
            .showToaster(
              'Download Complete',
              `The Events Data Details of CSV file Download Successfully`,
              TOASTER_TYPES.SUCCESS);
        } else {
          this.intercom.showToaster('Data Not Found',
            'Currently there is no data to download! Please try again later.', TOASTER_TYPES.ERROR);
        }
      },

        (error: any) => {
          this.filterFromDate = null;
          this.filterToDate = null;
          this.intercom.showToaster('Data Not Found',
            'Currently there is no data to download! Please try again later.', TOASTER_TYPES.ERROR);
        });
    }
  }



  downloadFaultHistoryDetails() {
    let requestJSON = this.getDateRangeReqObj();
    if (requestJSON.startDate && requestJSON.endDate) {
      const startDate = new Date(requestJSON.startDate);
      const endDate = new Date(requestJSON.endDate);
      const timeDifference = (endDate.getTime() - startDate.getTime()) / (1000 * 3600 * 24);

      if (timeDifference > 14) {
        this.intercom.showToaster(
          'Invalid Date Range',
          'Date range should not be greater than 15 days!',
          TOASTER_TYPES.ERROR
        );
        return;
      }
    }
    if (this.asyncDownloadType) {
      requestJSON['exportType'] = DATA_EXPORT_TYPE.FAULT_HISTORY;
      requestJSON['signalName']=null,
      requestJSON['engineSerialNumber']=this.selectedVehicle?.ssn,
      requestJSON['allSignalsSelected']=null,
      requestJSON['allConfigsSelected']=null,
      requestJSON['configId']=null
      this.asyncDataBricksDownloadAPICall(requestJSON);
    } else {
      this.configVehicleMonitoringResourceService.downloadInactiveFaultsByFilterUsingPOST(requestJSON).subscribe((x: any) => {
        this.filterFromDate = null;
        this.filterToDate = null;
        if (x.length !== 0) {
          const timestamp = this.timezoneService.getCurrentTimestamp();
          const fileName = `Fault_History_${this.selectedVin}_${timestamp}`
          const headers = 'VIN,FMI,SPN,Inactive Since,Occurence Count,Severity,Status';
          const main = x.map((item) => {
            return `${this.selectedVin},${item.fmi},${item.spn},${item.inactiveAt},${item.occurrenceCount},${item.severity},${item.status}`;
          });
          const csv = [headers, ...main].join('\n');

          this.startCSVDownload(csv, fileName);
          this.intercom.showToaster(
            'Download Complete',
            `The Fault History Details of CSV file Download Successfully`,
            TOASTER_TYPES.SUCCESS);
        } else {
          this.intercom.showToaster('Data Not Found',
            'Currently there is no data to download! Please try again later.', TOASTER_TYPES.ERROR);
        }
      }, error => {
        this.filterFromDate = null;
        this.filterToDate = null;
        this.intercom.showToaster('Data Not Found',
          'Currently there is no data to download! Please try again later.', TOASTER_TYPES.ERROR);
      })
    }
  }

  startCSVDownload(csv, filename) {
    // Create a Blob with the CSV data
    const csvBlob = new Blob([csv], { type: 'text/csv' });

    // Create a download link and trigger the download
    const downloadLink = document.createElement('a');
    downloadLink.href = URL.createObjectURL(csvBlob);
    downloadLink.download = filename + '.csv'; // Specify a filename for the downloaded file
    downloadLink.click();
    this.resetCalendar();
  }


  sort(property) {
    this.isDesc = !this.isDesc; //change the direction
    // this.column = property;
    let direction = this.isDesc ? 1 : -1;
    if (property == 'Start Time' || property === 'End Time') {
      this.dataSourceForSort.sort((a, b) => {
        let aDate = new Date(a[property]).toISOString();
        let bDate = new Date(b[property]).toISOString();
        if (direction === -1) {
          return bDate.localeCompare(aDate);
        } else {
          return aDate.localeCompare(bDate);
        }
      });
    } else {
      this.dataSourceForSort.sort(function (a, b) {
        if (a[property] < b[property]) {
          return -1 * direction;
        }
        else if (a[property] > b[property]) {
          return 1 * direction;
        }
        else {
          return 0;
        }
      });
    }
    this.dataSourceForSort = [...this.dataSourceForSort]
    this.dataSource = PaginationComponent.processPages(this.dataSourceForSort, this.PAGES, this.PER_PAGE)
  }
  afterDateSelected(e) {

  }
  closeCalc(e) {

  }

  showDots(chart) {
    let index = 0;
    const paths = chart.chartElement.nativeElement.getElementsByClassName(
      'area-series'
    );
    const color = chart.chartElement.nativeElement.getElementsByClassName(
      'area-series'
    );

    for (let path of paths) {
      const chrtColor = color[index].getAttribute('ng-reflect-fill');
      const pathElement = path.getElementsByTagName('path')[0];
      const pathAttributes = {
        'marker-start': `url(#dot${index})`,
        'marker-mid': `url(#dot${index})`,
        'marker-end': `url(#dot${index})`
      };
      this.createMarker(chart, chrtColor, index);
      this.setAttributes(pathElement, pathAttributes);
      index += 1;
    }
  }

  createMarker(chart, color, index) {
    const svg = chart.chartElement.nativeElement.getElementsByTagName('svg');
    var marker = document.createElementNS(
      'http://www.w3.org/2000/svg',
      'marker'
    );
    var circle = document.createElementNS(
      'http://www.w3.org/2000/svg',
      'circle'
    );
    svg[0].getElementsByTagName('defs')[0].append(marker);
    marker.append(circle);
    const m = svg[0].getElementsByTagName('marker')[0];
    const c = svg[0].getElementsByTagName('circle')[0];

    const markerAttributes = {
      id: `dot${index}`,
      viewBox: '0 0 10 10',
      refX: 5,
      refY: 5,
      markerWidth: 5,
      markerHeight: 5
    };

    const circleAttributes = {
      cx: 5,
      cy: 5,
      r: 5,
      fill: '#C1D82F',
      stroke: '#127ACA',

    };
    m.append(circle);

    this.setAttributes(m, markerAttributes);
    this.setAttributes(c, circleAttributes);
  }

  /**
   * set multiple attributes
   */
  setAttributes(element, attributes) {
    for (const key in attributes) {
      element.setAttribute(key, attributes[key]);
    }
  }

  openConfirmPopup() {
    this.startDialogRef = this.dialog.open(ConfirmationPopupComponent, {
      data: {
        title: 'Enable Tracking',
        message: 'Do you want to track the selected device? Please click yes to proceed.',
        subText: '',
        popupType: 'start'
      }
    });
    this.startDialogRef.afterClosed().subscribe((res) => {
      if (res.popupType === 'start' && res.action === 'ok') {
        this.showSuccessStart();
      } else if (res.popupType === 'stop' && res.action === 'ok') {
        this.showSuccessStop();
        this.startDialogRef.close();
        this.popupTempRef.nativeElement.style.visibility = 'hidden';
      }
    })

  }
  openStopConfirmPopup() {
    this.stopPopup = this.dialog.open(ConfirmationPopupComponent, {
      data: {
        title: 'Disable Tracking',
        message: 'Do you want to stop the tracking? Please click yes to proceed.',
        popupType: 'stop'
      }
    });
    this.stopPopup.afterClosed().subscribe((res) => {
      if (res.popupType === 'start' && res.action === 'ok') {
        this.showSuccessStart();
      } else if (res.popupType === 'stop' && res.action === 'ok') {
        this.showSuccessStop();
        this.stopPopup.close();
        this.startDialogRef.close();
        this.popupTempRef.nativeElement.style.visibility = 'hidden';
        this.popupRef.close();
      }
    })
  }
  showSuccessStart() {
    let data = {
      customerId: 0,
      deviceId: 0,
      deviceGroupId: 0,
      durationHours: 12,
    }
    let vehicleId = this.selectedVehicle.vehicleId; //1002
    this.trackVehicleControllerService.initiateTrackingSessionUsingPOST1(data, vehicleId).subscribe(response => {
      // this.getTripSessions();
      this.dialog.open(SuccessPopupComponent, {
        data: {
          message: `Trip_${response.trackingSessionId} Tracking started successfully`
        }
      });
    }, (e) => {
      if (e.error.title === 'VEHICLE_ACTIVE_TRACK_SESSION_ALREADY_EXIST') {
        this.dialog.open(SuccessPopupComponent, {
          data: {
            isError: true,
            message: 'Vehicle active track session already exist.'
          }
        });
      }
    });
  }

  afterSearch({ search, value }) {
    this.searchModel = search;
    this.sortOrder = true;
    if (this.searchModel === '') {
      if (this.displayedColumns.length > 0) {
        this.sortAlphabateically(this.dataSourceForSort, this.displayedColumns[0]);
      } else {
        this.sortAlphabateically(this.dataSourceForSort, Object.keys(this.dataSourceForSort[0])[this.sortIndex]);
      }
      this.dataSource = PaginationComponent.processPages(this.dataSourceForSort, this.PAGES, this.PER_PAGE);
    } else {
      if (value.length > 0) {
        this.content = value;
        if (this.displayedColumns.length > 0) {
          this.sortAlphabateically(this.dataSourceForSort, this.displayedColumns[0]);
        } else {
          this.sortAlphabateically(this.dataSourceForSort, Object.keys(value[0])[this.sortIndex]);
        }
      } else {
        this.content = [];
      }
      this.dataSource = PaginationComponent.processPages(value, this.PAGES, this.PER_PAGE);
    }
    this.PAGES = this.dataSource.length;
  }

  sortAlphabateically(data, key, sortOrder = true) {
    this.CURR_PAGE = 1;
    try {
      this.sortKey = key;
      if (sortOrder) {
        return data.sort((a, b) => {
          if (parseInt(a[key], 0)) {
            if (a[key] && b[key]) {
              if (parseInt(a[key], 0) < parseInt(b[key], 0)) { return -1; }
              if (parseInt(a[key], 0) > parseInt(b[key], 0)) { return 1; }
            } else { return 0; }
          } else {
            if (a[key] && b[key]) {
              if (a[key].includes(b[key])) { return 1 }
            } else { return 0; }
          }
        });
      } else {
        return data.sort((a, b) => {
          if (parseInt(a[key], 0)) {
            if (a[key] && b[key]) {
              if (parseInt(a[key], 0) > parseInt(b[key], 0)) { return -1; }
              if (parseInt(a[key], 0) < parseInt(b[key], 0)) { return 1; }
            } else { return 0; }
          } else {
            if (a[key] && b[key]) {
              if (a[key].includes(b[key])) { return 1 }
            } else { return 0; }
          }
        });
      }
    } catch (error) {

    }
  }

  showSuccessStop() {
    let trackingSessionId = this.selectedTripDetails.trackingSessionId;
    let customerId = 0;
    let vehicleId = this.selectedVehicle.vehicleId;//1002;
    this.trackVehicleControllerService.stopTrackingSessionForVehicleUsingPUT(vehicleId, customerId, trackingSessionId).subscribe(response => {
      this.selectedTripDetails.sessionStatus = 'TERMINATED';
      this.dialog.open(SuccessPopupComponent, {
        data: {
          message: 'Tracking stopped successfully for Trip_' + response[0]?.trackingSessionId
        }
      });
      // this.getTripSessions();
    });
  }

  afterPageSelected(page) {
    this.CURR_PAGE = page;
    if (this.activeSlide == 'Data Logger') {
      this.getAllDataLoggerAPICall(this.selectedConfigIds)
      this.calDateArry = [];
      setTimeout(() => {
        // this.fetchSignalLatestValue();
        // this.fetchLatestSignalData();
        this.updateSignalChartContainerHeight();
      }, 200);
    }

    this.searchStringData={
      searchString:'',
      pageNumber:page-1

    }
  }

  afterFaultPageSelected(page) {
    this.FAULT_CURR_PAGE = page;
    this.getAllFaults()
  }

  afterEventPageSelected(page) {
    this.EVENT_CURR_PAGE = page;
    this.getAllEvents()
  }

  afterFaultHistoryPageSelected(page) {
    this.FAULT_HISTORY_CURR_PAGE = page;
    this.getAllFaultsHistoryData()
  }

  afterUdsPageSelected(page) {
    this.UDS_CURR_PAGE = page;
    this.getAllUds()
  }

  afterOTAHistoryPageSelected(page) {
    this.OTA_HISTORY_CURR_PAGE = page;
    this.getAllOTAHistoryCall()
  }

  spliceIntoChunks(arr, chunkSize) {
    const res = [];
    arr.forEach(element => {
      const chunk = arr.splice(0, chunkSize);
      res.push(chunk);
    });
    return res;
  }
  splitToChunks(array, parts) {
    let result = [];
    for (let i = parts; i > 0; i--) {
      result.push(array.splice(0, Math.ceil(array.length / i)));
    }
    return result;
  }

  getSpeedPoint(arr) {
    let p = []
    arr.forEach((element, i) => {
      p.push({
        value: element.speed,//element[element.length - 1].speed,
        name: i + 1
      })
    });
    this.fSpeedArr = [{
      "name": this.selectedVehicle.vehicleId,
      "series": p
    }]
  }


  addMarker(vin, long, lat, iconName?) {
    const dataSource = new Atlas.source.DataSource(null, {});
    const popupTemplateWithoutMessage =
    '<div class="map-popover-css"><div>VIN: <span class="title-value">{vin}</span></div> <div>Location: <span class="title-value">{loc}</span></div>  <div>Latitude: <span class="title-value">{lat}</span></div> <div>Longitude: <span class="title-value">{log}</span></div>';

   this.vehicleMap.sources.add(dataSource);
    const point = new Atlas.Shape(new Atlas.data.Feature(new Atlas.data.Point([long, lat]), {
      id: vin,
      icon: iconName ? iconName : 'blue-vehicle-icon',
      vin: this.selectedVin,
      lat: lat,
      long: long,
    }));

    // Add the symbol to the dataSource
    dataSource.add(point);

    let clusterColor = '#23036A';
    if (this.theme === 'old') {
      clusterColor = '#3F51B5';
    }

    const symbolLayer = new Atlas.layer.SymbolLayer(dataSource, 'icon-marker', {
      iconOptions: {
        image: ['get', 'icon'],
        // rotation: vehicle.heading,
        anchor: 'center',
        ignorePlacement: true,
        // For smoother animation, allow symbol to overlap all other symbols on the map.
        allowOverlap: true,
        size: 1
      },
      textOptions: {
        // For smoother animation, ignore the placement of the text. This skips the label collision calculations.
        ignorePlacement: true,

        // For smoother animation, allow text to overlap all other symbols on the map.
        allowOverlap: true
      },
      fadeDuration: 0,
      filter: ['!', ['has', 'point_count']] // Filter out clustered points from this layer.
    });

    // Add a layer for rendering point data as symbols.
    this.vehicleMap.layers.add([
      // Create a symbol layer to render the count of locations in a cluster.
      new Atlas.layer.SymbolLayer(dataSource, 'symbol-layer', {
        iconOptions: {
          image: 'none' // Hide the icon image.
        },
        textOptions: {
          textField: ['get', 'point_count_abbreviated'],
          offset: [0, 0.4],
          color: 'white'
        }
      }),
      symbolLayer
    ]);

    const popup = new Atlas.Popup({
      pixelOffset: [0, -18],
      fillColor: '#FFF',
      closeButton: false
    });

    const vegicleMapRef = this.vehicleMap;
    let markerClicked = false;

    // Add a click event to the symbol layer.

    this.vehicleMap.events.add("click", symbolLayer, (e: any) => {
      markerClicked = true;
      // Make sure that the point exists.
      if (e.shapes && e.shapes?.length > 0) {
        const properties = e.shapes[0].getProperties();
        let loc = "";

        let content, coordinate;

        content = popupTemplateWithoutMessage
          .replace(/{vin}/g, properties.vin)
          .replace(/{loc}/g, "Loading...")
          .replace(/{lat}/g, properties.lat)
          .replace(/{log}/g, properties.long)
        coordinate = e.shapes[0].getCoordinates();

        popup.setOptions({
          // Update the content of the popup.
          content,

          // Update the popup's position with the symbol's coordinate.
          position: coordinate,
        });
        // Open the popup.
        popup.open(vegicleMapRef);
        // Using 'this.geocoding' inside the arrow function will work correctly
        this.geocoding
          .getLocation(properties.lat, properties.long)
          ?.subscribe({
            next: (resp) => {
              loc =
              resp.addresses[0].address.freeformAddress +
              ", " +
              resp.addresses[0].address.country;
            content =
              popupTemplateWithoutMessage
              .replace(/{vin}/g, properties.vin)
              .replace(/{loc}/g, loc)
              .replace(/{lat}/g, properties.lat)
              .replace(/{log}/g, properties.long)
              coordinate = e.shapes[0].getCoordinates();

              popup.setOptions({
                // Update the content of the popup.
                content,

                // Update the popup's position with the symbol's coordinate.
                position: coordinate,
              });
            },
            error: (err) => {
              console.log(err);
              loc = "Unable to fetch vehicle's location.";
              content = popupTemplateWithoutMessage
                .replace(/{vin}/g, properties.vin)
                .replace(/{loc}/g, loc)
                .replace(/{lat}/g, properties.lat)
                .replace(/{log}/g, properties.long);
              coordinate = e.shapes[0].getCoordinates();

              popup.setOptions({
                // Update the content of the popup.
                content,

                // Update the popup's position with the symbol's coordinate.
                position: coordinate,
              });
            },
          });
      }
    });

    // Add a click event on the map to close the popup if no marker is clicked
    this.vehicleMap.events.add("click", (e: any) => {
      if (!markerClicked) {
        popup.close(); // Close the popup when the map is clicked outside markers
      }
      markerClicked = false; // Reset the flag after processing the click
    });
  }

  unSubscribeLiveLocation(): void {
    if (this.selectedVehicle?.vin && this.selectedVehicle['vin'] !== undefined) {
      this.trackDeviceControllerService.unSubscribeByTopicUsingPUT(this.selectedVehicle['vin']).subscribe(data => {
      })
    }
    if (this.topicSubscription) {
      this.topicSubscription.unsubscribe();
    }
  }

  ngOnDestroy(): void {
    localStorage.removeItem('selectedVehicle');
    this.unSubscribeLiveLocation();
  }

  handleMsg(msg: any): void {
    let loc = JSON.parse(msg['msg'])
    let vin = msg['topic']
    this.addMarker(vin, loc['longitude'], loc['latitude'])
  }

  getEventGraphArr() {
    let min = this.selectedTripDetails['Duration in Hrs'] * 60;
    let length = min / 5;
    const res = [];
    let chunkSize = Number.isInteger(length) ? length : parseInt((`${length}`).split('.')[0]);
    this.routeArr.forEach(element => {
      const chunk = this.routeArr.splice(0, chunkSize);
      res.push(chunk);
    })
  }

  getFault(type?) {
    let filterFaults = []
    this.configVehicleMonitoringResourceService.getFaultDataByVinUsingGET(this.selectedVin, 0, 1000).subscribe((faultData: any) => {
      this.vehicleFaultData = faultData.content;
      if (this.selectedVehicle?.vin) {
        filterFaults = this.vehicleFaultData.filter(fault => fault.vin === this.selectedVehicle?.vin)
      }
      if (type == 'length')
        return filterFaults.length
      else
        return filterFaults
    })
  }

  uptoTwoDecimalData(num) {
    return (Math.round(num * 100) / 100).toFixed(2);
  }

  getFaultCount() {
    this.trackVehicleControllerService.getAllFaultsUsingGET(this.selectedVehicle.vehicleId).subscribe((response: any) => {
      this.faultCount = response;
    })
  }

  afterConfigTypeSelected(event){

    if(event){
    this.resetPagination()
    this.selection.clear()
    this.isSelectedAll=false
    this.selectedConfigType={
      type:event
    }
    this.getAllDataLoggerAPICall(this.selectedConfigIds)
  }else{
    this.resetPagination()
    this.selection.clear()
    this.isSelectedAll=false
    this.selectedConfigType={
      type:this.configTypeList[0].configDataId
    }
    this.getAllDataLoggerAPICall(this.selectedConfigIds)
  }
  }

  getAllDataLoggerDetails() {
    this.resetTableData();
    this.fetchingSignalData = true;
    this.configVehicleMonitoringResourceService?.getConfigDetailByStatusUsingGET?.(this.selectedVin)?.subscribe((y: any) => {
      y.forEach(item => {
        item.configType = item.configType.replace(/_/g, ' ').toLowerCase();
        item.configType = item.configType.charAt(0).toUpperCase() + item.configType.slice(1); // Capitalize the first letter
    });
      this.configTypeList=y
      this.selectedConfigType={
        type:y[0].configDataId
      }
      const configurationIdsArr = y.map(data => data.configDataId);
      this.selectedConfigIds = configurationIdsArr;
      this.getAllDataLoggerAPICall(configurationIdsArr);
    }, error => {
      this.selectedConfigIds=[]
      this.fetchingSignalData = false;
      this.configTypeList=this.defaultConfigTypeList
      this.getAllDataLoggerAPICall([0]);
    })
  }


  getAllDataLoggerAPICall(configurationIds) {
    this.fetchingSignalData = true;
    this.dataLoggerDataSource=[]
    let payload = {"configIds":configurationIds,"selectedConfig":this.selectedConfigType?.type,"vin":this.selectedVin,"filterMap":this.searchCondition,"page":{"page":this.CURR_PAGE -1,"size":this.PER_PAGE},"sortList":[...this.sortCondition]}
    this.configVehicleMonitoringResourceService.getLatestSignalConfigMappingUsingPOST(payload).subscribe((x: any) => {
      this.fetchingSignalData = false;
      this.dataLoggerContent = x.content.map(item => {
        return {
          data: item,
          'filter': '',
          'signalName': item.signalName,
          'configType': item.configType,
          'unit': item.unit,
          'signalValue': item.signalValue?.toString(),
          'receivedAt': this.timezoneService.formatDateToString(item?.receivedAt)
        };
      });

      this.dataLoggerDataSource = this.dataLoggerContent;
      // this.dataLoggerDataSource = PaginationComponent.processPages(this.dataLoggerContent, this.PAGES, this.PER_PAGE);
      this.PAGES = x.totalPages
      this.totalRecords = x.totalElements
      this.intercom.setPersist('totalRecords', this.totalRecords);
      this.fetchingSignalData = false;
      // this.fetchLatestSignalData();
      if(this.isSelectedAll){
        this.checkSelectedItem()
      }
      // this.fetchSignalLatestValue();
      setTimeout(() => {
        this.updateSignalChartContainerHeight();
      }, 200);
    }, (err) => {
      this.fetchingSignalData = false;
      this.totalRecords = 0
      this.resetTableData();
      this.handleError('Error fetching signal config mapping:', err);
    });
  }

  resetTableData() {
    this.CURR_PAGE = 1;
    this.PER_PAGE = 10;
    this.PAGES = 0;
    this.totalRecords = 0;
    this.selectedPageSize = 10;

    // ota history
    this.OTA_HISTORY_CURR_PAGE = 1;
    this.OTA_HISTORY_PER_PAGE = 10;
    this.OTA_HISTORY_PAGES = 0;
    this.selectedOTAHistoryPageSize = 10;

    this.selectedSignalList = [];
    this.selection.clear();
    this.dataLoggerContent = [];
    this.dataLoggerDataSource = [];
    this.dataLoggerDataSource1 = [];

    this.calDateArry = [];
    this.searchResult = '';
  }

  fetchLatestSignalData() {
    let signalArray = [];
    this.dataLoggerDataSource.forEach((item, i) => {
      this.spinnerService.show(`latest-signal-${item?.data?.signalName}`);
      item['loading'] = true;
      signalArray.push(item?.data?.signalName);
    })
    const reqDTO: VehicleSignalsLatestRecordReqDTO = {
      signals: signalArray,
      vin: this.selectedVin
    };
    this.configVehicleMonitoringResourceService.getLatestSignalRecordUsingPOST(reqDTO).subscribe({next:(res)=>{
      this.onLatestSignalAPISuccess(res);
    },
  error:(error)=>{
    // console.log(error);
  }})
  }


  // TODO remove the commented code after testing has been done #45420
  // fetchSignalLatestValue() {
  //   const requestAPICalls = [];
  //   this.dataLoggerDataSource[this.CURR_PAGE - 1].forEach((item, i) => {
  //     this.spinnerService.show(`latest-signal-${item.data.signalName}`);
  //     item['Latest Value'] = '';
  //     item['Timestamp'] = '';
  //     item['loading'] = true;
  //     const reqDTO: VehicleSignalsLatestRecordReqDTO = {
  //       signals: [item.data.signalName],
  //       vin: this.selectedVin
  //     };
  //     requestAPICalls.push(this.configVehicleMonitoringResourceService.getLatestSignalRecordUsingPOST(reqDTO))
  //   });
  //   concat(...requestAPICalls.map((data, i) => data.pipe(
  //     catchError(error => {
  //       this.onLatestSignalAPIError(error, i);
  //       return EMPTY;
  //     })
  //   ))).subscribe(
  //     res => {
  //       this.onLatestSignalAPISuccess(res);
  //     }
  //   );
  // }

  // onLatestSignalAPIError(err, index) {
  //   if (err.status !== 504) {
  //     this.dataLoggerDataSource[this.CURR_PAGE - 1].forEach((item, i) => {
  //       if (index === i) {
  //         item['loading'] = false;
  //         this.spinnerService.hide(`latest-signal-${item.data.signalName}`);
  //       }
  //     });
  //   }
  // }

  onLatestSignalAPISuccess(res) {
    if (Array.isArray(res) && res.length > 0) {
      this.dataLoggerDataSource.forEach((item, i) => {
          item['loading'] = false;
          this.spinnerService.hide(`latest-signal-${item?.data?.signalName}`);
      });

      this.dataLoggerDataSource.forEach(item => {
        const latestRecord = res.find(record => record?.signalName === item?.data?.signalName);
        if (latestRecord) {
          item['latestValue'] = latestRecord?.signalValue?.toString();
          item['timeStamp'] = this.timezoneService.formatDateToString(latestRecord?.receivedAt);
        }
        // if (res[0].signalName === item.data.signalName) {
        //   item['loading'] = false;
        // }
      });
    } else {
      // const index = this.dataLoggerDataSource[this.CURR_PAGE - 1].findIndex(item => item.loading === true);
      this.dataLoggerDataSource.forEach((item, i) => {
        // if (index === i) {
          item['loading'] = false;
          this.spinnerService.hide(`latest-signal-${item?.data?.signalName}`);
        // }
      });
    }
  }

  handleError(message: string, err: any) {
    this.fetchingSignalData = false;
    this.totalRecords = 0;
    this.dataLoggerDataSource = [];
    this.dataLoggerDataSource1 = [];
    console.error(message, err);
  }

  openSignalEventPopup(row) {
    this.signalEventProcessing = true;
    const configId = row.data.configId;
    const signalName = row.data.signalName;
    this.configVehicleMonitoringResourceService.getVehicleLoggedEventDataUsingGET(configId, signalName).subscribe((x: any) => {
      this.signalEventProcessing = false;
      this.signalEventData = x;
    }, (err) => {
      this.signalEventProcessing = false;
      this.signalEventData = null;
    })
  }

  onDataLoggerSearch() {
    if (this.searchResult.trim() === '') {
      this.dataLoggerContent = this.dataLoggerDataSource1;
    } else {
      const searchTerm = this.searchResult.toLowerCase();
      this.dataLoggerContent = this.dataLoggerDataSource1.filter(row =>
        Object.values(row).some(value =>
          String(value).toLowerCase().includes(searchTerm)
        )
      )
    }
    this.resetPagination();
    if (this.activeSlide === 'Data Logger') {
      setTimeout(() => {
        // this.fetchLatestSignalData();
        this.fetchLastSyncData();
        this.updateSignalChartContainerHeight();
      }, 200);
    }
  }

  onFaultSearch() {
    if (this.searchFaultResult.trim() === '') {
      this.faultTableContent = this.faultTableDataSource1;
    } else {
      const searchTerm = this.searchFaultResult.toLowerCase();
      this.faultTableContent = this.faultTableDataSource1.filter(row =>
        Object.values(row).some(value =>
          String(value).toLowerCase().includes(searchTerm)
        )
      )
    }
    this.resetFaultPagination();
  }


  onFaultHistorySearch() {
    if (this.searchFaultHistoryResult.trim() === '') {
      this.faultHistoryTableContent = this.faultHistoryTableDataSource1;
    } else {
      const searchTerm = this.searchFaultHistoryResult.toLowerCase();
      this.faultHistoryTableContent = this.faultHistoryTableDataSource1.filter(row =>
        Object.values(row).some(value =>
          String(value).toLowerCase().includes(searchTerm)
        )
      )
    }
    this.resetFaultHistoryPagination();
  }

  onSearch(tabName) {
    switch (tabName) {
      case "EVENT":
        if (this.searchEventResult.trim() === "") {
          this.eventTableContent = this.eventTableDataSource1;
        } else {
          const searchTerm = this.searchEventResult.toLowerCase();
          this.eventTableContent = this.eventTableDataSource1.filter((row) =>
            Object.values(row).some((value) =>
              String(value).toLowerCase().includes(searchTerm)
            )
          );
        }
        this.resetEventPagination();
        break;

      case "UDS":
        if (this.searchUdsResult.trim() === "") {
          this.udsTableContent = this.udsTableDataSource1;
        } else {
          const searchTerm = this.searchUdsResult.toLowerCase();
          this.udsTableContent = this.udsTableDataSource1.filter((row) =>
            Object.values(row).some((value) =>
              String(value).toLowerCase().includes(searchTerm)
            )
          );
        }
        this.resetUdsPagination();
        break;
    }
  }

  resetPagination() {
    this.dataLoggerDataSource = PaginationComponent.processPages(this.dataLoggerContent, this.PAGES, this.selectedPageSize)
    this.CURR_PAGE = 1;
    this.PAGES = this.dataLoggerDataSource.length;
    if (this.elPagination) {
      this.elPagination.resetPage();
    }
    if (this.activeSlide !== 'Data Logger') {
      this.dataTableNewComponent.resetPaginationPages();
    }
  }

  resetFaultPagination() {
    this.faultTableDataSource = PaginationComponent?.processPages?.(this.faultTableContent, this.FAULT_PAGES, this.selectedFaultPageSize)
    this.FAULT_CURR_PAGE = 1;
    this.FAULT_PAGES = this.faultTableDataSource.length;
    if (this.elFaultPagination) {
      this.elFaultPagination.resetPage();
    }
  }

  resetEventPagination() {
    this.eventTableDataSource = PaginationComponent?.processPages(this.eventTableContent, this.EVENT_PAGES, this.selectedEventPageSize)
    this.EVENT_CURR_PAGE = 1;
    this.EVENT_PAGES = this.eventTableDataSource.length;
    if (this.elEventPagination) {
      this.elEventPagination.resetPage();
    }
  }

  resetUdsPagination() {
    this.udsTableDataSource = PaginationComponent.processPages(this.udsTableContent, this.UDS_PAGES, this.selectedUdsPageSize)
    this.UDS_CURR_PAGE = 1;
    this.UDS_PAGES = this.udsTableDataSource.length;
    if (this.elUdsPagination) {
      this.elUdsPagination.resetPage();
    }
  }

  resetFaultHistoryPagination() {
    this.faultHistoryTableDataSource = PaginationComponent.processPages(this.faultHistoryTableContent, this.FAULT_HISTORY_PAGES, this.selectedFaultHistoryPageSize)
    this.FAULT_HISTORY_CURR_PAGE = 1;
    this.FAULT_HISTORY_PAGES = this.faultHistoryTableDataSource.length;
    if (this.elFaultHistoryPagination) {
      this.elFaultHistoryPagination.resetPage();
    }
  }

  resetOTAHistoryPagination() {
    // this.faultHistoryTableDataSource = PaginationComponent.processPages(this.dataLoggerContent, this.OTA_HISTORY_PAGES, this.selectedOTAHistoryPageSize)
    this.OTA_HISTORY_CURR_PAGE = 1;
    this.OTA_HISTORY_PAGES = this.otaHistoryFilterDataSource.length;
    if (this.elOTAHistoryPagination) {
      this.elOTAHistoryPagination.resetPage();
    }
  }

  downloadDataLogger() {

    let getFilterDateObj = this.getDateRangeReqObj();
    if (getFilterDateObj.startDate && getFilterDateObj.endDate) {
      const startDate = new Date(getFilterDateObj.startDate);
      const endDate = new Date(getFilterDateObj.endDate);
      const timeDifference = (endDate.getTime() - startDate.getTime()) / (1000 * 3600 * 24);

      if (timeDifference > 14) {
        this.intercom.showToaster(
          'Invalid Date Range',
          'Date range should not be greater than 15 days!',
          TOASTER_TYPES.ERROR
        );
        return;
      }
    }
    if (getFilterDateObj.startDate && getFilterDateObj.endDate) {
      let selectedSignalNameList = this.selection?.selected?.map(x => x['signalName']);
      if (selectedSignalNameList.length == 0) {
        this.intercom.showToaster('Error', 'Please select signal !', TOASTER_TYPES.ERROR);
        return;
      }
      let requestJSON:any
      if(this.isSelectedAll){
         requestJSON = {
          signalName: [],
          allSignalsSelected:this.isSelectedAll,
          allConfigsSelected:false,
          configId:this.selectedConfigType?.type,

          ...getFilterDateObj
        }

      }else{
       requestJSON = {
        signalName: selectedSignalNameList,
        allSignalsSelected:this.isSelectedAll,
        allConfigsSelected:false,
        configId:this.selectedConfigType?.type,
        ...getFilterDateObj
      }
    }
      if (this.asyncDownloadType) {
        requestJSON['exportType'] = DATA_EXPORT_TYPE.SIGNAL;
        requestJSON['engineSerialNumber'] = this.selectedVehicle?.ssn;
        this.asyncDataBricksDownloadAPICall(requestJSON);
      } else {
        this.configVehicleMonitoringResourceService.downloadVehicleLoggedDataUsingPOST(requestJSON).subscribe((x: any) => {
          // this.filterFromDate = null;
          // this.filterToDate = null;
          if (x.length !== 0) {
            const timestamp = this.timezoneService.getCurrentTimestamp();
            const fileName = `Signals_${this.selectedVin}_${timestamp}`
            const headers = 'VIN,Signal Name,Signal Value,Unit,Config Type,Data fetched from ECM at,Data stored in database at';
            const main = x.map((item) => {
              return `${item.vin},${item.signalName},${item.signalValue},${item.unit},${item.configType},${item.receivedAt},${item.createdAt}`;
            });
            const csv = [headers, ...main].join('\n');

            this.startCSVDownload(csv, fileName); // Pass the csv data to the startCSVDownload function
            this.intercom.showToaster(
              'Download Complete',
              `The Signal Details of CSV file Download Successfully`,
              TOASTER_TYPES.SUCCESS);
          } else {
            this.intercom.showToaster('Data Not Found',
              'Currently there is no data to download! Please try again later.', TOASTER_TYPES.ERROR);
          }
        }, error => {
          // this.filterFromDate = null;
          // this.filterToDate = null;
          this.intercom.showToaster('Data Not Found',
            'Currently there is no data to download! Please try again later.', TOASTER_TYPES.ERROR);
        })
      }
    }
  }

  asyncDataDownloadAPICall(requestJSON) {
    if (requestJSON) {
      this.configVehicleMonitoringResourceService.downloadAsyncUsingPOST(requestJSON).subscribe(resp => {
        const message = resp['message'] ? resp['message'] : `Your file is being processed and will be email to you once ready.`;
        this.intercom.showToaster('Success', message, TOASTER_TYPES.SUCCESS);
        this.resetDateRange();
        setTimeout(() => {
          const event = new CustomEvent('triggerNotification', {});
          window.dispatchEvent(event);
        }, 100);
      }, err => {
        this.resetDateRange();
        this.intercom.showToaster('Data Not Found',
          'Currently there is no data to download! Please try again later.', TOASTER_TYPES.ERROR);
      });
    }
  }

  asyncDataBricksDownloadAPICall(requestJSON) {
    if (requestJSON) {
      this.commonAppUtilityService.downloadAsyncDataBricksUsingPOST(requestJSON).subscribe(resp => {
        const message = resp['message'] ? resp['message'] : `Your file is being processed and will be email to you once ready.`;
        this.intercom.showToaster('Success', message, TOASTER_TYPES.SUCCESS);
        this.resetDateRange();
        setTimeout(() => {
          const event = new CustomEvent('triggerNotification', {});
          window.dispatchEvent(event);
        }, 100);
      }, err => {
        this.resetDateRange();
        this.intercom.showToaster('Data Not Found',
          'Currently there is no data to download! Please try again later.', TOASTER_TYPES.ERROR);
      });
    }
  }

  updateSignalChartContainerHeight() {
    const tableHeight = document.getElementById('dlSignalTbl').clientHeight;
    this.signalChartHeight = tableHeight + 1;
  }

  afterSelectingPageSize(event) {
    this.selectedPageSize = event.value;
    this.PER_PAGE = event.value;
    this.CURR_PAGE=1
    this.getAllDataLoggerAPICall(this.selectedConfigIds)
    this.resetPagination();
    setTimeout(() => {
      // this.fetchSignalLatestValue();
      // this.fetchLatestSignalData();
      this.updateSignalChartContainerHeight();
    }, 200);
  }

  afterSelectingFaultPageSize(event) {
    this.selectedFaultPageSize = event.value;
    this.FAULT_CURR_PAGE = 1;
    this.getAllFaults()
    this.elFaultPagination?.resetPage()
  }

  afterSelectingFaultHistoryPageSize(event) {
    this.selectedFaultHistoryPageSize = event.value;
    this.FAULT_HISTORY_CURR_PAGE=1
    this.getAllFaultsHistoryData()
    this.elFaultHistoryPagination?.resetPage()
  }

  afterSelectingEventPageSize(event) {
    this.selectedEventPageSize = event.value;
    this.EVENT_CURR_PAGE = 1;
    this.getAllEvents()
    this.elEventPagination?.resetPage();
  }

  afterSelectingUdsPageSize(event) {
    this.selectedUdsPageSize = event.value;
    this.UDS_CURR_PAGE=1
    this.getAllUds()
    this.elUdsPagination?.resetPage();
  }

  afterSelectingOTAHistoryPageSize(event) {
    this.resetTableData();
    this.selectedOTAHistoryPageSize = event.value;
    this.getAllOTAHistoryCall()
    this.elOTAHistoryPagination?.resetPage();
  }

  getAppliedConfigurations() {
    const configTypes = ['DEFAULT', 'EVENT_BASED', 'ON_DEMAND'];
    this.fetchingAppliedConfiguration = true;
    this.configVehicleMonitoringResourceService.getConfigDetailByStatusUsingGET(this.selectedVin).subscribe((x: any) => {
      this.fetchingAppliedConfiguration = false;
      let appliedConfigList = x;
      configTypes.forEach(value => {
        const availableConfig = appliedConfigList.find(x => x.configType === value);
        if (!availableConfig) {
          appliedConfigList.push({
            configType: value,
            configDataId: '0',
            configName: 'NA'
          })
        }
      });
      appliedConfigList = appliedConfigList.map(x => {
        return {
          data: x,
          'Config Id': x.configDataId,
          'Config Type': x.configType,
          'Config Name': x.configName,
        }
      });
      this.appliedConfigurations[0] = appliedConfigList;
      this.appliedConfigurations1 = appliedConfigList;
    }, (err) => {
      this.fetchingAppliedConfiguration = false;
      this.appliedConfigurations = [];
      this.appliedConfigurations1 = [];
    })
  }

  resetFaultTableData() {
    this.totalFaults = 0;
    this.faultTableContent = [];
    this.faultTableDataSource = [];
    this.faultTableDataSource1 = [];
    this.searchFaultResult = '';
    this.selectedFault = null;
    this.selectedPage = 0;
  }

  getAllFaults() {
    this.resetFaultTableData();
    this.fetchingFaultData = true;
    let payload = {"vin":this.selectedVin,"filterMap":this.searchCondition,"page":{"page":this.FAULT_CURR_PAGE -1,"size":this.selectedFaultPageSize},"sortList":[...this.sortCondition]}
    this.configVehicleMonitoringResourceService?.getActiveFaultDataByVinUsingPOST?.(payload)?.subscribe?.((x: any) => {
      this.fetchingFaultData = false;
      this.faultTableContent = x.content.map(x => {
        return {
          data: x,
          'faultCd': x.faultCd || '-999',
          'activeSince': this.timezoneService.formatDateToString(x.activeSince),
          'occurrenceCount': x.occurrenceCount.toString(),
          'faultCdDesc': x.faultCdDesc,
          'faultPriorityDesc': x?.severity ? x.severity :'-',
          'lmpClrName':x.lmpClrName,
          'lmpDeviceName':x.lmpDeviceName

        }
      });
      this.faultTableDataSource1 = this.faultTableContent; // Stored for sorting
      this.faultTableDataSource = this.faultTableContent;
      this.FAULT_PAGES = x?.totalPages;
      this.totalFaults =  x?.totalElements;
    }, error => {
      this.fetchingFaultData = false;
      this.FAULT_PAGES = 0;
      this.totalFaults =  0;
      this.resetFaultTableData();
    })
  }

  scrollToElement() {
    var elmntToView = document.getElementById("dgnRowPerPage");
    elmntToView?.scrollIntoView();
  }

  resetEventTableData() {
    this.totalEvents = 0;
    this.eventTableContent = [];
    this.eventTableDataSource = [];
    this.eventTableDataSource1 = [];
    this.searchEventResult = '';
  }

  getAllEvents() {
    this.resetEventTableData();
    this.fetchingEventData = true;
    let payload = {"vin":this.selectedVin,"filterMap":this.searchCondition,"page":{"page":this.EVENT_CURR_PAGE -1,"size":this.selectedEventPageSize},"sortList":[...this.sortCondition]}
    this.configVehicleMonitoringResourceService?.getEventDataByVinUsingPost?.(payload).subscribe?.((eventData: any) => {
      this.fetchingEventData = false;
      this.eventTableContent = eventData.content.map(x => {
        return {
          data: x,
          'signalName': x.signalName,
          'signalValue': x.signalValue ? x.signalValue : '0',
          'vehicleType': x.vehicleType,
          'configId': x.configId,
          'receivedAt': this.timezoneService.formatDateToString(x.receivedAt),
          'active': x.active
        }
      }
      );
      this.eventTableDataSource1 = this.eventTableContent; // Stored for sorting
      this.eventTableDataSource = this.eventTableContent;
      this.EVENT_PAGES = eventData?.totalPages;
      this.totalEvents = eventData?.totalElements;
    }, error => {
      this.fetchingEventData = false;
      this.EVENT_PAGES = 0;
      this.totalEvents = 0;
      this.resetEventTableData();
    })
  }

  resetUDSTableDate() {
    this.totalUds = 0;
    this.udsTableContent = [];
    this.udsTableDataSource = [];
    this.udsTableDataSource1 = [];
    this.searchUdsResult = '';
  }

  getAllUds() {
    this.resetUDSTableDate();
    this.fetchingUdsData = true;
    let payload = {"vin":this.selectedVin,"filterMap":this.searchCondition,"page":{"page":this.UDS_CURR_PAGE -1,"size":this.selectedUdsPageSize},"sortList":[...this.sortCondition]}
    this.udsDataResourceService.getVehicleUdsDataUsingPost(payload).subscribe((x: any) => {
      this.fetchingUdsData = false;
      this.udsTableContent = x.content.map(x => {
        return {
          data: x,
          'didName': x.didName,
          'didValue': (x.didValue && x.didValue !== "0") ? x.didValue : '-',
          'status': x.status,
          'createdAt': this.timezoneService.formatDateToString(x.createdAt),
        }
      });
      this.udsTableDataSource1 = this.udsTableContent; // Stored for sorting
      this.udsTableDataSource = this.udsTableContent;
      this.UDS_PAGES = x.totalPages;
      this.totalUds = x.totalElements;
    }, error => {
      this.fetchingUdsData = false;
      this.UDS_PAGES = 0;
      this.totalUds = 0;
      this.resetUDSTableDate();
    })
  }

  /**DataLogger/Faults/Events calendar start here */
  showFilterFromCal() {
    this.toCal = false;
    this.fromCal = !this.fromCal;
  }

  showFilterToCal() {
    this.fromCal = false;
    if (!this.filterFromDate) {
      this.intercom.showToaster('Error', 'Please select start date!', TOASTER_TYPES.ERROR);
      return;
    }
    this.toCal = !this.toCal;
  }

  filterFromDateSelected(date) {
    this.filterFromDate = date;
    this.filterToDate = null;
    this.toMinDate = moment(this.filterFromDate);
    this.toMaxDate = moment(this.filterFromDate).add(6, 'days').isAfter(new Date())
      ? new Date() : moment(this.filterFromDate).add(6, 'days');
  }

  filterToDateSelected(date) {
    this.filterToDate = date;
    this.checkFilterDateRange();
  }

  clearFilterFromDate(e) {
    e.stopPropagation();
    this.filterFromDate = null;
    this.filterToDate = null;
    this.showCal = false;
    this.showCal2 = false;
  }

  clearFilterToDate(e) {
    e.stopPropagation();
    this.filterToDate = null;
    this.showCal2 = false;
  }

  checkFilterDateRange() {
    if (Date.parse(this.filterFromDate) >= Date.parse(this.filterToDate)) {
      this.intercom.showToaster('Invalid Date', 'Invalid Date Range!\n Please select a valid end date!', TOASTER_TYPES.ERROR);
      this.filterToDate = null;
      this.toDateCalEl.clearDateTime();
      return;
    } else if (Date.parse(this.filterToDate) > Date.parse(this.toMaxDate)) {
      if (this.filterToDate > new Date()) {
        this.intercom.showToaster('Invalid Date', 'End date should not be greater than current date and time!', TOASTER_TYPES.ERROR);
        this.filterToDate = null;
        this.toDateCalEl.clearDateTime();
      } else {
        this.intercom.showToaster('Invalid Date', 'End date should not be greater than 7 days date range!', TOASTER_TYPES.ERROR);
        this.filterToDate = null;
        this.toDateCalEl.clearDateTime();
      }
    }
  }
  onStartDateChange(value: any): void {
    // Reset the end date if the start date is cleared
    if (!value?.startDate) {
      this.filterToDate = null;
      return;
    }
    if(!this.startDateOneYearCheck(value?.startDate)){
      this.filterFromDate = null;
      return;
    }
  }

  startDateOneYearCheck(startDate){
    const currentDate = new Date();
    const startDatetoDate = new Date(startDate);

    // Calculate the difference in milliseconds
    const timeDifference = currentDate.getTime() - startDatetoDate.getTime();

    // Convert milliseconds to days
    const daysDifference = timeDifference / (1000 * 3600 * 24);

    // Check if the start date is more than 1 year ago
    if (daysDifference > 365) {
      this.intercom.showToaster(
        'Invalid Date Range',
        'Start date cannot be less than 1 year from the current date!',
        TOASTER_TYPES.ERROR
      );
      return false;
    }
    return true;
  }

  /**DataLogger/Faults/Events calendar end here */
  handleEndDateClick(event: MouseEvent) {
    // Check if the start date is selected when the user clicks on the end date input
    if (!this.filterFromDate?.startDate) {
      this.filterToDate = null;
      this.intercom.showToaster('Error', 'Please select start date first!', TOASTER_TYPES.ERROR);
      event.stopPropagation();
      return;
    }
  }

  getDateRangeReqObj() {
    if (!this.filterFromDate.startDate) {
      this.intercom.showToaster('Error', 'Please select start date!', TOASTER_TYPES.ERROR);
      return;
    }
    if (!this.filterToDate.endDate) {
      this.intercom.showToaster('Error', 'Please select end date!', TOASTER_TYPES.ERROR);
      return;
    }


    const startDate = this.filterFromDate?.startDate;
    const endDate = this.filterToDate?.endDate;
    if (endDate < startDate) {
      this.intercom.showToaster(
        'Invalid Date Range',
        'End date must be greater than start date!',
        TOASTER_TYPES.ERROR
      );
      return; // Stop further execution
    }

    let requestJSON = {
      vin: this.selectedVin,
      startDate: startDate,
      endDate: endDate
    }
    return requestJSON;
  }

  downloadActiveFaults() {

    let requestJSON = this.getDateRangeReqObj();
    if (requestJSON.startDate && requestJSON.endDate) {
      const startDate = new Date(requestJSON.startDate);
      const endDate = new Date(requestJSON.endDate);
      const timeDifference = (endDate.getTime() - startDate.getTime()) / (1000 * 3600 * 24);

      if (timeDifference > 14) {
        this.intercom.showToaster(
          'Invalid Date Range',
          'Date range should not be greater than 15 days!',
          TOASTER_TYPES.ERROR
        );
        return;
      }
    }
    if (this.asyncDownloadType) {
      requestJSON['exportType'] = DATA_EXPORT_TYPE.ACTIVE_FAULT;
      requestJSON['engineSerialNumber'] = this.selectedVehicle?.ssn;
      requestJSON['signalName']=null,
      requestJSON['allSignalsSelected']=null,
      requestJSON['allConfigsSelected']=null,
      requestJSON['configId']=null

      this.asyncDataBricksDownloadAPICall(requestJSON);
    } else {
      this.configVehicleMonitoringResourceService?.downloadActiveFaultsByFilterUsingPOST?.(requestJSON)?.subscribe?.((x: any) => {
        this.filterFromDate = null;
        this.filterToDate = null;
        if (x.length !== 0) {
          const timestamp = this.timezoneService.getCurrentTimestamp();
          const fileName = `Active_Fault_${this.selectedVin}_${timestamp}`
          const headers = 'VIN,Fmi,Spn,Active Since,Occurence Count,Fault Code Description,Severity';
          const main = x.map((item) => {
            return `${this.selectedVin},${item.fmi},${item.spn},${item.activeSince},${item.occurrenceCount},${item.faultCdDesc},${item.severity}`;
          });
          const csv = [headers, ...main].join('\n');

          this.startCSVDownload(csv, fileName);
          this.intercom.showToaster(
            'Download Complete',
            `The Active Fault Details of CSV file Download Successfully`,
            TOASTER_TYPES.SUCCESS);
        } else {
          this.intercom.showToaster('Data Not Found',
            'Currently there is no data to download! Please try again later.', TOASTER_TYPES.ERROR);
        }
      }, error => {
        this.filterFromDate = null;
        this.filterToDate = null;
        this.intercom.showToaster('Data Not Found',
          'Currently there is no data to download! Please try again later.', TOASTER_TYPES.ERROR);
      })
    }
  }

  downloadUds() {
    let requestJSON = this.getDateRangeReqObj();
    if (requestJSON.startDate && requestJSON.endDate) {
      const startDate = new Date(requestJSON.startDate);
      const endDate = new Date(requestJSON.endDate);
      const timeDifference = (endDate.getTime() - startDate.getTime()) / (1000 * 3600 * 24);

      if (timeDifference > 14) {
        this.intercom.showToaster(
          'Invalid Date Range',
          'Date range should not be greater than 15 days!',
          TOASTER_TYPES.ERROR
        );
        return;
      }
    }
    if (this.asyncDownloadType) {
      requestJSON['exportType'] = DATA_EXPORT_TYPE.UDS;
      requestJSON['engineSerialNumber']=this.selectedVehicle?.ssn,
      requestJSON['signalName']=null,
      requestJSON['allSignalsSelected']=null,
      requestJSON['allConfigsSelected']=null,
      requestJSON['configId']=null
      this.asyncDataBricksDownloadAPICall(requestJSON);
    } else {
      this.udsDataResourceService.downloadVehicleUdsDataUsingPOST(requestJSON).subscribe((x: any) => {
        this.filterFromDate = null;
        this.filterToDate = null;
        if (x.length !== 0) {
          const timestamp = this.timezoneService.getCurrentTimestamp();
          const fileName = `UDS_${this.selectedVin}_${timestamp}`
          const headers = 'VIN,DID Name,DID Value,DID Status,Received At';
          const main = x.map((item) => {
            return `${this.selectedVin},${item.didName},${item.didValue},${item.status},${item.createdAt}`;
          });
          const csv = [headers, ...main].join('\n');

          this.startCSVDownload(csv, fileName); // Pass the csv data to the startCSVDownload function
          this.intercom.showToaster(
            'Download Complete',
            `The UDS Details of CSV file Download Successfully`,
            TOASTER_TYPES.SUCCESS);
        } else {
          this.intercom.showToaster('Data Not Found',
            'Currently there is no data to download! Please try again later.', TOASTER_TYPES.ERROR);
        }
      }, error => {
        this.filterFromDate = null;
        this.filterToDate = null;
        this.intercom.showToaster('Data Not Found',
          'Currently there is no data to download! Please try again later.', TOASTER_TYPES.ERROR);
      })
    }
  }

  resetCalendar() {
    this.filterFromDate = null;
    this.filterToDate = null;
    this.fromCal = false;
    this.toCal = false;
  }

  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = Math.min(this.dataLoggerLimit, this.dataLoggerContent.length);
    return numSelected >= numRows;
  }


  masterToggle() {
    const rowsToSelect = this.dataLoggerContent.slice(0, this.dataLoggerLimit);
    this.isAllSelected()
      ? this.selection.clear()
      : rowsToSelect.forEach((row) => this.selection.select(row));
    console.log("this.selection - ", this.selection);

    if(this.selection.selected.length>this.dataLoggerLimit){
      const rowsTOUnSelect = this.dataLoggerContent.slice(this.dataLoggerLimit);
      rowsTOUnSelect.forEach((row) => this.selection.deselect(row));
    }

    if(this.selection.selected.length===this.dataLoggerLimit){
       const dialogRef = this.dialog.open(PopupPocComponent, {
                data: {
                  title: 'Warning',
                  description: 'The maximum signal selection limit reached to 150.',
                  type:TOASTER_TYPES.INFO
                }
              });
    }

    this.updateSignalListForCharts();
  }


  signalClick(row) {

    console.log(this.selection);
    console.log(row);
    
    const foundSignal = this.selection.selected.find(signal => signal.data.signalName === row.data.signalName);

    if (foundSignal) {
      // If a matching signal is found, directly deselect the row
      this.selection.deselect(foundSignal);
    }else{
    this.selection.select(row);
   }
    this.checkmaxlimit(row)
    this.updateSignalListForCharts();
  }

  checkmaxlimit(row){

    if(this.selection.selected.length>this.dataLoggerLimit){
      setTimeout(() => {
        this.selection.deselect(row);
    }, 100);

      const dialogRef = this.dialog.open(PopupPocComponent, {
       data: {
         title: 'Warning',
         description: 'The maximum signal selection limit reached to 150.',
         type:TOASTER_TYPES.INFO
       }
     });
  }
  this.checkIsAllSelected()
}

checkIsAllSelected(){
  if(this.selection.selected.length===0){
    this.isSelectedAll=false
  } else if(this.totalRecords===this.selection.selected.length ){
    this.isSelectedAll=true
  }else if(this.totalRecords >this.selection.selected.length){
    this.isSelectedAll=false
  }
  }


  updateSignalListForCharts() {
    if (this.selection.selected.length > 3) {
      this.selectedSignalList = [];
    } else {
      this.selectedSignalList = [];
      this.selection.selected.map(signal => {
        this.selectedSignalList.unshift(signal.data);
      });
    }
  }

  getSelectedSignal(row) {
    return this.selection.selected.find(signal => signal.data.signalName === row.data.signalName) ? true : false;
  }

  onResized(event) {
    this.vehicleMap.resize();
  }

  getFaultVehicleLocation(row) {
    this.selectedFault = row;
    const requestJSON = {
      fmi: row.data.fmi,
      receivedAt: row.data.receivedAt,
      spn: row.data.spn,
      vin: row.data.vin
    }
    this.fetchingFaultVehicleLocation = true;
    this.invalidVehicleLocation = false;
    this.spinnerService.show('faultVehicleMap');
    this.configVehicleMonitoringResourceService.getFaultsLocationUsingPOST(requestJSON).subscribe(resp => {
      this.spinnerService.hide('faultVehicleMap');
      this.vehicleLocationData = resp;
      this.fetchingFaultVehicleLocation = false;
      if (resp.latitude === 0 && resp.longitude === 0) {
        this.invalidVehicleLocation = true;
      }
      setTimeout(() => {
        this.loadVehicleLocationMap(false, resp);
      }, 500);
    }, err => {
      this.spinnerService.hide('faultVehicleMap');
      this.vehicleLocationData = null;
      this.fetchingFaultVehicleLocation = false;
      this.invalidVehicleLocation = false;
    });
  }

  selectVehicleConfigurationTab(tab: string) {
    this.isDesc = true;
    this.activeVehicleConfSlide = tab;
    this.appliedConfigurations = [];
    this.resetHardwareManifestData();
    if (tab === 'Vehicle Location') {
      this.getVehicleLocationData();
    } else if (tab === 'Applied Configurations') {
      this.getAppliedConfigurations();
    } else {
      this.getAllHardwareManifestData();
    }
  }

  getAllHardwareManifestData() {
    this.fetchingHardwareManifest = true;
    this.deviceControllerService.getVehicleActiveDeviceByVehicleIdUsingGET(this.selectedVehicle.vehicleId).subscribe((x: any) => {
      this.fetchingHardwareManifest = false;
      this.hardwareManifestContent = x.map(x => {
        return {
          data: x,
          'Device Serial No.': x.ssn ?? x.deviceSerialNo ?? '-',
          'Device Type': x.deviceType,
          'Software Version': x.packageVersion,
          'Campaign Id': x.campaignId
        }
      });
      this.hardwareManifestDataSource = PaginationComponent.processPages(this.hardwareManifestContent, this.HARDWARE_MANIFEST_PAGES, this.HARDWARE_MANIFEST_PER_PAGE);
      this.HARDWARE_MANIFEST_PAGES = this.hardwareManifestDataSource.length;
    }, error => {
      this.fetchingHardwareManifest = false;
      this.hardwareManifestDataSource = [];
    })
  }

  resetHardwareManifestData() {
    this.HARDWARE_MANIFEST_CURR_PAGE = 1;
    this.HARDWARE_MANIFEST_PAGES = 0;
    this.selectedHardwareManifestPageSize = 10;
    this.hardwareManifestDataSource = [];
  }

  onHardwareManifestTableRowClick(event) {
    this.navigateToDeviceMonitoring(event);
  }

  navigateToDeviceMonitoring(row) {
    this.deviceControllerService.getActiveDeviceByIdUsingGET(row.data.deviceId)
      .subscribe((resp) => {
        this.intercom.setPersist('selectedDevice', resp);
        this.router.navigateByUrl(`/screens/device-mgmt/view-device-monitoring`);
      })
  }

  getFaultCodePanelData(status, row) {
    const reqJSON = {
      fmi: row.data.fmi,
      spn: row.data.spn,
      status: status,
      vin: this.selectedVin
    }
    this.configVehicleMonitoringResourceService.getAdditionalFaultsDetailsUsingPOST(reqJSON).subscribe((x: any) => {
      this.spinnerService.hide('fetchFaultDetails');
      this.getFaultAdditionalDetails = x;
      this.getFaultAdditionalDetails['formattedDate'] = this.timezoneService.formatDateToString(x.statusTimestamp);
    }, (err) => {
      this.getFaultAdditionalDetails = null;
      this.spinnerService.hide('fetchFaultDetails');
      this.isPanelOpen = false;
      this.intercom.showToaster('Fault Data Not Found',
        `No data available for selected fault code: ${row.data.faultCd}`, TOASTER_TYPES.ERROR);
    });
  }

  openPanel(tab, row): void {
    this.isPanelOpen = true;
    this.spinnerService.show('fetchFaultDetails');
    const status = tab === 'ACTIVE_FAULT' ? 'ACTIVE' : row.data.status;
    this.getFaultCodePanelData(status, row);
  }

  closePanel(): void {
    this.isPanelOpen = false;
  }



  sortColumn(event, allDataSource) {
    this.isDesc = !this.isDesc;
    const property = event;
    const sortOrder = this.isDesc ? -1 : 1;
    let dataSourceForSort = [...allDataSource];
    if (property == 'Start Date' || property === 'End Date') {
      dataSourceForSort.sort((a, b) => {
        let aDate = new Date(a[property]).toISOString();
        let bDate = new Date(b[property]).toISOString();
        if (sortOrder === -1) {
          return bDate.localeCompare(aDate);
        } else {
          return aDate.localeCompare(bDate);
        }
      });
    } else {
      dataSourceForSort.sort(function (a, b) {
        if (a[property] < b[property]) {
          return -1 * sortOrder;
        }
        else if (a[property] > b[property]) {
          return 1 * sortOrder;
        }
        else {
          return 0;
        }
      });
    }
    return dataSourceForSort;
  }

  resetFaultHistoryTableData() {
    this.totalFaultHistory = 0;
    this.faultHistoryTableContent = [];
    this.faultHistoryTableDataSource = [];
    this.faultHistoryTableDataSource1 = [];
    this.searchFaultHistoryResult = '';
  }

  getAllFaultsHistoryData() {
    this.resetFaultHistoryTableData();
    this.fetchingFaultHistoryData = true;
    let payload = {"vin":this.selectedVin,"filterMap":this.searchCondition,"page":{"page":this.FAULT_HISTORY_CURR_PAGE -1,"size":this.selectedFaultHistoryPageSize},"sortList":[...this.sortCondition]}
    this.configVehicleMonitoringResourceService.getInactiveFaultDataByVinUsingPost(payload).subscribe((x: any) => {
      this.fetchingFaultHistoryData = false;
      this.faultHistoryTableContent = x.content.map(x => {
        return {
          data: x,
          'occurrenceCount': x.occurrenceCount.toString(),
          'faultCd': x.faultCd || '-999',
          'statusDate': x?.statusDate ? this.timezoneService.formatDateToString(x.statusDate):'-',
          'faultPriorityDesc': x?.severity ? x.severity :'-',
          'status': x.status,
          'lmpClrName':x.lmpClrName,
          'lmpDeviceName':x.lmpDeviceName
        }
      });
      this.faultHistoryTableDataSource1 = this.faultHistoryTableContent; // Stored for sorting
      this.faultHistoryTableDataSource = this.faultHistoryTableContent;
      this.FAULT_HISTORY_PAGES = x?.totalPages;
      this.totalFaultHistory = x?.totalElements;
    }, error => {
      this.fetchingFaultHistoryData = false;
      this.FAULT_HISTORY_PAGES = 0;
      this.totalFaultHistory = 0;
      this.resetFaultHistoryTableData();
    })
  }

  getAllVehicleInfo() {
    this.resetTableData();
    this.fetchingVehicleInfo = true;
    this.deviceControllerService.getVehicleActiveDeviceByVehicleIdUsingGET(this.selectedVehicle.vehicleId).subscribe((x: any) => {
      this.fetchingVehicleInfo = false;
      this.dataLoggerContent = x.map(item => {
        return {
          'Component': item.deviceType,
          'Serial No.': item.ssn ?? item.deviceSerialNo ?? '-',
          'Calibration': item.packageVersion,
          'Updated On': this.timezoneService.formatDateToString(item.deviceUpdatedOn),
        }
      });
      this.dataLoggerDataSource = PaginationComponent.processPages(this.dataLoggerContent, this.PAGES, this.PER_PAGE);
      this.dataLoggerDataSource1 = this.dataLoggerContent;
      this.PAGES = this.dataLoggerDataSource.length;
    }, error => {
      this.fetchingVehicleInfo = false;
      this.resetTableData();
    })
  }

  getAllOTAHistoryCall() {
    this.otaHistoryFilterDataSource = [];
    this.fetchingOTAHistory = true;
    let payload = {"vin":this.selectedVin,"filterMap":this.searchCondition,
      "page":{"page":this.OTA_HISTORY_CURR_PAGE -1,"size":this.selectedOTAHistoryPageSize}
    ,"sortList":[...this.sortCondition]}
    this.statusUpdateResourceService.getOtaHistorySearchSort(payload,this.selectedVin).subscribe((x: any) => {
      this.fetchingOTAHistory = false;
      this.dataLoggerContent = x.content.map(item => {
        return {
          'deviceType': item?.deviceType || '-',
          'prevVersion': item?.prevVersion || '-',
          'updatedVersion': item?.updatedVersion || '-',
          'updatedAt': item.updatedAt?this.timezoneService.formatDateToString(item.updatedAt):'-',
          'campaignName': item?.campaignName || '-',
          'packageName': item?.packageName || '-'
        };
      });
      this.dataLoggerDataSource1 = this.dataLoggerContent;
      this.otaHistoryFilterDataSource = this.dataLoggerContent;
      this.OTA_HISTORY_PAGES = x.totalPages;
      this.totalRecords = this.dataLoggerContent.length;
    }, (err) => {
      this.fetchingOTAHistory = false;
      this.resetTableData();
    })
  }

  resetDateRange() {
    // this.filterFromDate = null;
    // this.filterToDate = null;
    this.dateRange = null;
    this.dateRangeGPS = null;
    this.selectedDateRange = null;
    this.clearChartData();

  }

  dateRangeChanges(exportType) {
    const dateRangeValue = exportType == 'gps'?this.dateRangeGPS:this.dateRange;
    if (!dateRangeValue || !dateRangeValue.startDate || !dateRangeValue.endDate) {
      console.log("Invalid Date Range: startDate or endDate is missing");
      return;
    }

    if(!this.startDateOneYearCheck(dateRangeValue?.startDate)){
      this.resetDateRange();
      return;
    }

    let startDate = dateRangeValue.startDate;
    let endDate = dateRangeValue.endDate;

    if (!(startDate instanceof Date)) {
      startDate = new Date(startDate);
    }
    if (!(endDate instanceof Date)) {
      endDate = new Date(endDate);
    }

    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
      console.log("Invalid Dates: startDate or endDate is not a valid Date", startDate, endDate);
      return;
    }

    const timeDifference = (endDate.getTime() - startDate.getTime()) / (1000 * 3600 * 24);

    if (moment(endDate).subtract(1, 'days').isAfter(moment())) {
      this.intercom.showToaster(
        'Invalid Date Range',
        'End date should not be greater than the current date.',
        TOASTER_TYPES.ERROR
      );
      this.resetDateRange();
      return;
    }

    if (timeDifference > 15) {
      this.intercom.showToaster(
        'Invalid Date Range',
        'Date range should not be greater than 15 days!',
        TOASTER_TYPES.ERROR
      );

      this.resetDateRange();
      return;
      }
    }

  onDataExportClick(exportType) {
    const dateRangeValue = exportType == 'gps'?this.dateRangeGPS:this.dateRange;
    if (!dateRangeValue?.startDate || !dateRangeValue?.endDate) {
      this.intercom.showToaster('Error', 'Please select date range!', TOASTER_TYPES.ERROR);
      return;
    }
    const startDate = dateRangeValue.startDate;
    let endDate = dateRangeValue.endDate;
    if(exportType == 'gps') {
      const requestJSON = {
        vin: this.selectedVin,
        exportType: DATA_EXPORT_TYPE.LOCATION,
        startDate: startDate,
        endDate: endDate,
        engineSerialNumber:this.selectedVehicle?.ssn,
        allSignalsSelected: null,
        allConfigsSelected: null,
        signalName: null,
        configId: null

      };
      this.asyncDataBricksDownloadAPICall(requestJSON);
      return;
    }

    const requestJSON = {
      vin: this.selectedVin,
      exportType: DATA_EXPORT_TYPE.SIGNAL,
      startDate: startDate,
      endDate: endDate,
      engineSerialNumber:this.selectedVehicle?.ssn,
      allSignalsSelected: true,
      allConfigsSelected: true,
      signalName: [],
      configId: null
      };
      this.asyncDataBricksDownloadAPICall(requestJSON);
  }


  onComponentFilterSelected(event) {
    if (this.otaHistoryFilterDataSource.length > 0) {
      const selectedFilterOptions = [];
      event.forEach(item => {
        if (item.checked === true) {
          selectedFilterOptions.push(item.value);
        }
      })
      this.dataLoggerContent = this.otaHistoryFilterDataSource.filter(item => selectedFilterOptions.includes(item['Component']));
      this.dataLoggerDataSource1 = this.dataLoggerContent;
      this.dataLoggerDataSource = PaginationComponent.processPages(this.dataLoggerContent, 1, this.selectedPageSize)
      this.PAGES = this.dataLoggerDataSource.length;
      this.CURR_PAGE = 1;
    }
  }

  onPageSizeSelected(event) {
    if (this.activeSlide !== 'Data Logger') {
      this.selectedPageSize = event;
    }
  }

  getVehicleStatusBorder(vin, type?) {
    if (this.high.includes(vin)) {
      return '4px solid #df1e16'
    } else if (this.medium.includes(vin) || type != undefined) {
      return '4px solid #ffa400'
    } else {
      return '4px solid #239237'
    }
  }

  getVehicleType(vin) {
    if (this.high.includes(vin)) {
      return 'Fuel'
    } else {
      return 'Battery'
    }
  }

  getBatteryFuelVal(vin) {
    if (this.high.includes(vin)) {
      return 200 - this.content?.length + ' km remaining'
    } else {
      return 50 - this.content?.length + '% remaining'
    }
  }



  fetchCalculatedData() {
    const payload: KpiFilterReqDTO = {
      startDate: this.selectedDateRange.startDate.toDate(),
      endDate: this.selectedDateRange.endDate.toDate(),
      vin: this.selectedVin,
      kpiTitle: ''
    };

    this.configVehicleMonitoringResourceService.getCalculatedDataUsingPOST(payload)
      .subscribe(
        (data: CalculatedKpiDTO[]) => {

          this.dataSource = data.map(item => ({
            ...item,
            calculatedAt: new Date(item.calculatedAt)
          }));
          this.vehicleFaultData = data.map(item => item.value);
          this.errorMessage = null;
        },

      );
  }


  setQuickRange(range: string) {
    const endDate = moment().endOf('day');
    let startDate = moment().startOf('day');
    switch (range) {
      case '7':
        startDate = endDate.clone().subtract(6, 'days');
        break;
      case '15':
        startDate = endDate.clone().subtract(14, 'days');
        break;

      case 'custom':
        this.showCalendar = true;
        return;
      default:
        return;
    }

    this.selectedDateRange = { startDate, endDate };
    this.showCalendar = false;
    ///  this.onDateRangeSelected(this.selectedDateRange);
  }

  onDateRangeSelected(event: any) {
    this.isGraphLoaded =  true;
    if (event && event.startDate && event.endDate) {
     // this.isGraphLoaded =  true;
      this.selectedDateRange = event;
      const startDate = this.selectedDateRange?.startDate?.toDate();
      const endDate = this.selectedDateRange?.endDate?.toDate();
      const dateDifference = moment(endDate).diff(moment(startDate), 'days');
      this.clearChartData();
      if (dateDifference > 15) {
        this.intercom.showToaster(
          'Invalid Date Range',
          'Date range should not be greater than 15 days!',
          TOASTER_TYPES.ERROR
        );
        return;
      }
      this.fetchLineChartData(startDate, endDate);
      this.fetchDualChartData(startDate, endDate);
      this.fetchDistanceData(startDate, endDate);
    } else {
      this.selectedDateRange = null;  // Ensure it clears if invalid or null range is selected
    }

  }
  clearChartData() {
    console.log("clearingg")
    this.dualChartDistanceData = [];
    this.dualChartPowerData = [];
    this.lineChartData = [];
    this.isGraphLoaded =  false;
  }

  renderLineChart(): void {
    Highcharts.chart('lineChartContainer', {
      chart: { type: 'line' },
      title: { text: 'Average Power Consumption' , style: {
        fontSize: '16px',
        color: '#1C1C1C',
        fontFamily: 'AvenirNextLTPro-Demi'
      }},
      xAxis: {
        type: 'datetime',
        tickInterval: 24 * 3600 * 1000, // One day
        dateTimeLabelFormats: {
          day: '%e %b',

        },
        labels: {
          style: {
            fontSize: '14px',
            color: '#1C1C1C',
            fontFamily: 'AvenirNextLTPro-Regular', // Apply font-family to x-axis labels
          }
        }
      },
      yAxis: {
        title: { text: 'Power Consumption', style: {
          fontSize: '14px',
          color: '#1C1C1C',
          fontFamily: 'AvenirNextLTPro-Regular'
        } },
        labels: {
          style: {
            fontSize: '14px', // Apply font size to y-axis values
            color: '#1C1C1C', // Apply font color to y-axis values
            fontFamily: 'AvenirNextLTPro-Regular', // Apply font family to y-axis values
          }
        }
      },
      series: [
        {
          name: 'kWh/mi',
          type: 'line',
          data: this.lineChartData
        }
      ],
      legend: {
        itemStyle: {
          fontSize: '14px',  // Font size for legend
          color: '#1C1C1C',  // Font color
          fontFamily: 'AvenirNextLTPro-Regular',  // Font family
        }
      },

      lang: {
        noData: 'No data available', // Custom message
      },
      noData: {
        style: {
          fontSize: '14px',
          color: '#1C1C1C',
          fontFamily: 'AvenirNextLTPro-Regular',
          fontWeight: 'normal'
        }
      }
    });
  }

  renderDualAxisChart() {
    this.chartOptions = {
      chart: {},
      title: { text: 'Total Consumption Over Distance Driven' ,style: {
        fontSize: '16px',
        color: '#1C1C1C',
        fontFamily: 'AvenirNextLTPro-Demi'
      }},
      xAxis: {
        type: 'datetime',
        tickInterval: 24 * 3600 * 1000,
        dateTimeLabelFormats: {
          day: '%e %b'
        },
        labels: {
          style: {
            fontSize: '14px',
            color: '#1C1C1C',
            fontFamily: 'AvenirNextLTPro-Regular', // Apply font-family to x-axis labels
          }
        }
      },
      yAxis: [
        {
          labels: {
            format: '{value} kWh',
            style: {
              fontSize: '14px',
              color: '#1C1C1C',
              fontFamily: 'AvenirNextLTPro-Regular', // Apply font-family to y-axis labels (kWh)
            }
          },
          title: {
            text: 'kWh',
            style: {
              fontSize: '14px',
               color: '#1C1C1C',
              fontFamily: 'AvenirNextLTPro-Regular', // Apply font-family to y-axis title (kWh)
            }
          }
        },
        {
          title: {
            text: 'Miles',
            style: {
              fontSize: '14px',
               color: '#1C1C1C',
              fontFamily: 'AvenirNextLTPro-Regular', // Apply font-family to y-axis title (kWh)
            }
          },
          labels: {
            format: '{value}mi',
            style: {
              fontSize: '14px',
               color: '#1C1C1C',
              fontFamily: 'AvenirNextLTPro-Regular', // Apply font-family to y-axis title (kWh)
            }
          },
          opposite: true
        }
      ],
      tooltip: { shared: true, style: {
        fontSize: '14px',
        color: '#1C1C1C',
        fontFamily: 'AvenirNextLTPro-Regular', // Apply font-family to tooltip
      } },
      legend: {
        layout: 'horizontal',
        align: 'center',
        verticalAlign: 'bottom',
        itemMarginTop: 5,
        itemMarginBottom: 5,
        itemStyle: {
          fontSize: '14px',
          color: '#1C1C1C',
          fontFamily: 'AvenirNextLTPro-Regular', // Apply font-family to legend items
        }
      },
      series: [
        {
          name: 'Miles',
          type: 'column',
          pointWidth: 50,
          yAxis: 0,
          data: this.dualChartDistanceData,
          tooltip: { valueSuffix: ' mi' }
        },
        {
          name: 'kWh',
          type: 'line',
          yAxis: 1,
          data: this.dualChartPowerData,
          tooltip: { valueSuffix: 'kWh' }
        }
      ],
      lang: {
        noData: 'No data available',
      },
      noData: {
        style: {
          fontSize: '14px',
          color: '#1C1C1C',
          fontFamily: 'AvenirNextLTPro-Regular',
          fontWeight: 'normal'
        }
      }
    };
  }


  fetchLineChartData(startDate: Date, endDate: Date) {
    const kpiTitle = 'power_consumed_per_miles'; //  line chart

    const payLoadForLine = { startDate, endDate, vin: this.selectedVin, kpiTitle };

    this.configVehicleMonitoringResourceService.getCalculatedDataUsingPOST(payLoadForLine).subscribe(
      (data: CalculatedKpiDTO[]) => {
        console.log("power_consumed_per_miles")

        this.lineChartData = data.map(item => ({
          x: new Date(item.calculatedAt).getTime(),
          y: item.value
        }));
        this.renderLineChart();
      },

    );
  }

  fetchDualChartData(startDate: Date, endDate: Date) {
    const kpiTitle1 = 'total_power_consumption';
    const payload1 = {
      startDate: startDate,
      endDate: endDate,
      vin: this.selectedVin,
      kpiTitle: kpiTitle1
    };

    this.configVehicleMonitoringResourceService.getCalculatedDataUsingPOST(payload1).subscribe(
      (data: CalculatedKpiDTO[]) => {

        this.dualChartPowerData = data.map(item => ({
          x: new Date(item.calculatedAt).getTime(),
          y: item.value
        }));
        console.log('Fetched total power consumption data:', this.dualChartPowerData);
        this.renderDualAxisChart();

      },
    );
  }

  fetchDistanceData(startDate: Date, endDate: Date) {
    const kpiTitle2 = 'total_distance_travelled';
    const payload2 = {
      startDate: startDate,
      endDate: endDate,
      vin: this.selectedVin,
      kpiTitle: kpiTitle2
    };

    this.configVehicleMonitoringResourceService.getCalculatedDataUsingPOST(payload2).subscribe(
      (data: CalculatedKpiDTO[]) => {
        this.dualChartDistanceData = data.map(item => ({
          x: new Date(item.calculatedAt).getTime(),
          y: item.value
        }));
        console.log('Fetched total power consumption data:', this.dualChartDistanceData);
        this.renderDualAxisChart();
      },

    );
  }

  redirect(){
    this.vehicleTypeResourceService.getVehicleTypeByIdUsingGET(this.selectedVehicle.tblVehicleType.vehicleTypeId)
    .subscribe((x) => {
      this.intercom.setPersist('selectedVehicleType',x);
      this.router.navigateByUrl(`/screens/device-mgmt/vehicle-type`);
    })
  }

  redirectWithCalibration(){
      this.router.navigateByUrl(`screens/campaign-management/ota-software-tcu`);
  }


  getAllVehicleList(){
    let filterCriteria = {}
    if(this.searchStringData.searchString){
        filterCriteria = {type:this.selectedSearchCriteria,
          value:this.searchStringData.searchString}
    }
    if(this.dropdownValues.accleramodel){
      filterCriteria = {...filterCriteria,'accleramodel':this.dropdownValues.accleramodel};
    }
    // if(this.dropdownValues.customerAccount){
    //   filterCriteria = {...filterCriteria,'customerAccount':this.dropdownValues.customerAccount};
    // }

    let filter:FilterVehicleSortRequestDTO = {
      "filterCriteria": JSON.stringify(filterCriteria),
        "page": {
          "page": this.searchStringData.pageNumber,
          "size": 10
        }
    }
    if(this.dropdownValues.customerAccount !== "" && parseInt(this.dropdownValues.customerAccount) != 1){
      this.vehicleResourceService.getCustomerVehiclesUsingPOST(filter,parseInt(this.dropdownValues.customerAccount),"EXTERNAL").subscribe((resp: any) => {
        this.selectedVehicle = resp.content[0]
        if (!this.intercom.getPersist('selectedVehicle')) {
          this.intercom.setPersist('selectedVehicle', this.selectedVehicle);
        }

        this.listOptions = {
          ...this.listOptions,
          list: resp.content,
          totalPages:resp.totalPages,
          totalElements:resp.totalElements
        }
        this.vehicles = resp.content;
        // this.selectedDateRange = null;
        this.resetDateRange();
        this.spinnerService.hide()
        setTimeout(() => {
          this.loadVehicleLocationMap();
        }, 3000);
      }, (error)=>{
        this.spinnerService.hide()
      });
    }
    else if(this.userType === "EXTERNAL"){
      this.vehicleResourceService.getCustomerVehiclesUsingPOST(filter,this.selectedCustomer.customerId,"EXTERNAL").subscribe((resp: any) => {
        this.selectedVehicle = resp.content[0]
        if (!this.intercom.getPersist('selectedVehicle')) {
          this.intercom.setPersist('selectedVehicle', this.selectedVehicle);
        }

        this.listOptions = {
          ...this.listOptions,
          list: resp.content,
          totalPages:resp.totalPages,
          totalElements:resp.totalElements
        }
        this.vehicles = resp.content;
        // this.selectedDateRange = null;
        this.resetDateRange();
        this.spinnerService.hide()
        setTimeout(() => {
          this.loadVehicleLocationMap();
        }, 3000);
      }, (error)=>{
        this.spinnerService.hide()
      });
    }else{
      this.vehicleResourceService.getVehicleWithPaginationUsingGET(filter).subscribe((resp: any) => {
        this.selectedVehicle = resp.content[0]
        if (!this.intercom.getPersist('selectedVehicle')) {
          this.intercom.setPersist('selectedVehicle', this.selectedVehicle);
        }

        this.listOptions = {
          ...this.listOptions,
          list: resp.content,
          totalPages:resp.totalPages,
          totalElements:resp.totalElements
        }
        this.vehicles = resp.content;
        // this.selectedDateRange = null;
        this.resetDateRange();
        this.spinnerService.hide()
        setTimeout(() => {
          this.loadVehicleLocationMap();
        }, 3000);
      }, (error)=>{
        this.spinnerService.hide()
      });
    }
  }


  getSearchPagination(event){
    console.log(event)

    this.dropdownValues = {
      accleramodel:event?.accleramodel || '',
      customerAccount:event.customerAccount || ''
    }

    this.searchStringData={
    searchString:event?.searchString || '',
    pageNumber:event?.pageNumber || 0
  }
  this.getAllVehicleList()

  }


  setSelectedSearchCriteria(event){
    this.selectedSearchCriteria = event;
  }
  onSingleCheckboxClicked(event){

    console.log('checkarun',event)
    this.signalClick(event)

  }

  onSelectAllCheckboxClicked(event){

   this.isSelectedAll=event
   console.log('isSelectedAll-afterallselected',this.isSelectedAll),
   this.checkSelectedItem()

}

checkSelectedItem(){

  if(this.isSelectedAll){
   if(this.selection.selected.length===0){
        this.dataLoggerDataSource.forEach((row) => this.selection.select(row));
      }
      this.selectedItemCheck()

    }else{

      this.selection.clear()
    }

    this.updateSignalListForCharts()

    if(this.selection.selected.length === this.dataLoggerLimit){

      const dialogRef = this.dialog.open(PopupPocComponent, {
        data: {
          title: 'Warning',
          description: 'The maximum signal selection limit reached to 150.',
          type:TOASTER_TYPES.INFO
        }
      });
    }
}


selectedItemCheck(){

  this.dataLoggerDataSource.forEach(dataItem => {
    // Check if an object with the same signalName is already in dataLoggerDataSource
    const existingItem = this.selection.selected.find(selectedItem => selectedItem?.data?.signalName === dataItem?.data?.signalName);

    if (existingItem) {

    } else {
      // Select the dataItem if it doesn't exist
      this.selection.select(dataItem);
    }
  });
}


onSortTriggerClicked(event:any){
  this.sortCondition = this.transformSortingObject(event)
  this.getAllDataLoggerAPICall(this.selectedConfigIds)
}

onSearchTriggerClicked(event:any){
  this.searchCondition = this.transformSearchPayload(event)
  this.CURR_PAGE = 1;
  this.getAllDataLoggerAPICall(this.selectedConfigIds)
  this.elPagination?.resetPage();
}


onSortEventTriggerClicked(event:any){
  this.sortCondition = this.transformSortingObject(event)
  this.getAllEvents()
}

onSearchEventTriggerClicked(event:any){
  this.searchCondition = this.transformSearchPayload(event)
  this.EVENT_CURR_PAGE = 1;
  this.getAllEvents()
  this.elEventPagination?.resetPage();
}


onSortFaultTriggerClicked(event:any){
  this.sortCondition = this.transformSortingObject(event)
  this.getAllFaults()
}

onSearchFaultTriggerClicked(event:any){
  this.searchCondition = this.transformSearchPayload(event)
  this.FAULT_CURR_PAGE = 1;
  this.getAllFaults()
  this.elFaultPagination?.resetPage();
}

onSortFaultHistoryTriggerClicked(event:any){
  this.sortCondition = this.transformSortingObject(event)
  this.getAllFaultsHistoryData()
}

onSortOTAHistoryTriggerClicked(event:any){
  this.sortCondition = this.transformSortingObject(event)
  this.getAllOTAHistoryCall();
}

onSearchFaultHistoryClicked(event:any){
  this.searchCondition = this.transformSearchPayload(event)
  this.FAULT_HISTORY_CURR_PAGE = 1;
  this.getAllFaultsHistoryData()
  this.elFaultHistoryPagination?.resetPage();
}

onSearchOTAHistoryClicked(event:any){
  this.searchCondition = this.transformSearchPayload(event)
  this.OTA_HISTORY_CURR_PAGE = 1;
  this.getAllOTAHistoryCall();
  this.elOTAHistoryPagination?.resetPage();
}


onSortUdsTriggerClicked(event:any){
  this.sortCondition = this.transformSortingObject(event)
  this.getAllUds()
}

onSearchUdsTriggerClicked(event:any){
  this.searchCondition = this.transformSearchPayload(event)
  this.UDS_CURR_PAGE = 1;
  this.getAllUds()
  this.elUdsPagination?.resetPage();
}

transformSortingObject(source) {
if(source?.direction !== null && source?.direction !== undefined && source?.direction !== ""){
  return [{
    direction: source.direction,  // Keep direction value as is
    field: source.active          // Assign active value to field
}];
}else{

  if(this.activeSlide==='Data Logger' || this.activeSlide=== 'Events'){
  return [{direction: "desc", field: "receivedAt"}];
  }else if(this.activeSlide==='Active Fault'){

    return [{direction: "desc", field: "activeSince"}];
  }
  else if(this.activeSlide==='Fault History'){

    return [{direction: "desc", field: "activeSince"}];
  }
  else if(this.activeSlide==='UDS'){

    return [{direction: "desc", field: "createdAt"}];
  }

}

}

transformSearchPayload(source) {
let transformed = {};
let skipSearch = ["campaignType","contentType","otaCampaignType","priority"]
Object.keys(source).forEach(key => {
  if(skipSearch.indexOf(key) === -1){
    if (source[key] !== null && source[key] !== undefined && source[key] !== "") {
      transformed[key] = { field: key, value: source[key] };
    }
  }
});
return transformed;
}


}


