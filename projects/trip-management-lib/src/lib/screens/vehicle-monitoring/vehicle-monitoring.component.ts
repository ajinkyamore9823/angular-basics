import { Component, OnInit, OnDestroy, ViewChild, ElementRef} from '@angular/core';
import { IntercomService, PaginationComponent, ErrorHandlingService, TOASTER_TYPES, UserAuthority } from 'common-lib';
import * as Atlas from 'azure-maps-control';
// import { DeviceControllerService } from 'api-lib';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { DeviceControllerService, PackageVersionResourceService, VehicleResourceService, TrackVehicleControllerService, TrackDeviceControllerService, BlobFileResourceService, DeviceUpdateResourceService } from 'api-lib';
import { ConfirmationPopupComponent } from '../../components/confirmation-popup/confirmation-popup.component';
import { SuccessPopupComponent } from '../../components/success-popup/success-popup.component';
import { webSocket, WebSocketSubject } from 'rxjs/webSocket'
import * as _moment from 'moment';
import { ColumnMode, SelectionType } from '@swimlane/ngx-datatable';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { saveAs } from 'file-saver';

const moment = _moment;

import { timer, Subscription } from 'rxjs';

declare let FullscreenControl;

import { RxStompService } from '../../service/rx-stomp.service';
import { Message } from '@stomp/stompjs';
import { MatTableDataSource } from '@angular/material/table';
import { HttpClient } from '@angular/common/http';
import { SlotBookingPopupComponent } from '../../components/slot-booking-popup/slot-booking-popup.component';

@Component({
  selector: 'lib-vehicle-monitoring',
  templateUrl: './vehicle-monitoring.component.html',
  styleUrls: ['./vehicle-monitoring.component.scss']
})
export class VehicleMonitoringComponent implements OnInit, OnDestroy {
 chasis_no : any  
  showCal = false;
  showCal2 = false;
  filesFromDate: any;
  filesToDate: any;
  otherFileContents: string;
  selectedBlobFileName: any;
  blobFilesOfVehicle: any;
  selectedBlobFile: any;
  selectedBlobFileUrl = null;
  selectedBlobFileType = null;
  showContents = false;
  loading: boolean = false;
  isDownloading: boolean = false;
  filesTypes = ['ALL','Images', 'Videos', 'Others'];
  listOptionsForFiles = {
    sortKeys: ['extractedFileName'],
    sortLabels: ['Files'],
    list: [{}],
    onSelectItem: this.onSelectFileItem.bind(this),
    paginationEnabled: true
  };
  // socket: WebSocketSubject<any>;
  // private readonly WS_EP = 'ws://localhost:8000';
  private topicSubscription: Subscription;
  vehicles = [
    {
      "deviceId": 110001,
      "vin": "ZDMGAHRWXKB000301",
      "createdAt": "2022-01-19T11:48:16.000+0000",
      "dateAdded": "2021-12-10T10:40:24.000+0000",
      "serialNo": "Device110001",
      "title": "Device110001",
      "logicalDeviceId": "assanqnycncs110001",
      "customerId": 1,
      "operationalStatus": "active",
      "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
      "faultStatus": "Degraded",
      "faultStatusAt": "2022-04-17T09:33:45.598+0000",
      "deviceTypeId": null,
      "deviceType": null,
      "deviceTypeName": null,
      "connectionState": "Connected",
      "connectionStateAt": "2022-04-17T09:33:45.598+0000",
      "locationAt": "2022-04-17T09:33:45.598+0000",
      "latitude": 37.127617,
      "longitude": -121.647249,
      "id": 110001,
      "deleted": false
    },
    {
      "deviceId": 110002,
      "vin": "ZDMGAHRWXKB000309",
      "createdAt": "2022-01-23T18:21:42.000+0000",
      "dateAdded": "2021-10-25T05:25:28.000+0000",
      "serialNo": "Device110002",
      "title": "Device110002",
      "logicalDeviceId": "assanqnycncs110002",
      "customerId": 1,
      "operationalStatus": "active",
      "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
      "faultStatus": "Out of Service",
      "faultStatusAt": "2022-04-17T09:33:45.598+0000",
      "deviceTypeId": null,
      "deviceType": null,
      "deviceTypeName": null,
      "connectionState": "Connected",
      "connectionStateAt": "2022-04-17T09:33:45.598+0000",
      "locationAt": "2022-04-17T09:33:45.598+0000",
      "latitude": 37.130887,
      "longitude": -121.647992,
      "id": 110002,
      "deleted": false
    },
    {
      "deviceId": 110003,
      "vin": "MAT907086JNL00219",
      "createdAt": "2022-02-07T05:37:14.000+0000",
      "dateAdded": "2021-10-29T06:19:04.000+0000",
      "serialNo": "Device110003",
      "title": "Device110003",
      "logicalDeviceId": "assanqnycncs110003",
      "customerId": 1,
      "operationalStatus": "active",
      "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
      "faultStatus": "Degraded",
      "faultStatusAt": "2022-04-17T09:33:45.598+0000",
      "deviceTypeId": null,
      "deviceType": null,
      "deviceTypeName": null,
      "connectionState": "Offline",
      "connectionStateAt": "2022-04-17T09:33:45.598+0000",
      "locationAt": "2022-04-17T09:33:45.598+0000",
      "latitude": 37.131173,
      "longitude": -121.650778,
      "id": 110003,
      "deleted": false
    },
    {
      "deviceId": 110004,
      "vin": "ZDMGAHRWXKB000123",
      "createdAt": "2022-03-19T21:17:18.000+0000",
      "dateAdded": "2022-01-02T05:21:13.000+0000",
      "serialNo": "Device110004",
      "title": "Device110004",
      "logicalDeviceId": "assanqnycncs110004",
      "customerId": 1,
      "operationalStatus": "active",
      "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
      "faultStatus": "Out of Service",
      "faultStatusAt": "2022-04-17T09:33:45.598+0000",
      "deviceTypeId": null,
      "deviceType": null,
      "deviceTypeName": null,
      "connectionState": "Connected",
      "connectionStateAt": "2022-04-17T09:33:45.598+0000",
      "locationAt": "2022-04-17T09:33:45.598+0000",
      "latitude": 18.58592,
      "longitude": 73.7918,
      "id": 110004,
      "deleted": false
    },
    {
      "deviceId": 110005,
      "vin": "ZDMGAHRWXKB000310",
      "createdAt": "2022-03-04T23:34:08.000+0000",
      "dateAdded": "2021-12-13T21:59:51.000+0000",
      "serialNo": "Device110005",
      "title": "Device110005",
      "logicalDeviceId": "assanqnycncs110005",
      "customerId": 1,
      "operationalStatus": "active",
      "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
      "faultStatus": "None",
      "faultStatusAt": "2022-04-17T09:33:45.598+0000",
      "deviceTypeId": null,
      "deviceType": null,
      "deviceTypeName": null,
      "connectionState": "Connected",
      "connectionStateAt": "2022-04-17T09:33:45.598+0000",
      "locationAt": "2022-04-17T09:33:45.598+0000",
      "latitude": 18.59761,
      "longitude": 73.78166,
      "id": 110005,
      "deleted": false
    },
    {
      "deviceId": 110006,
      "vin": "MAT904086JNL10301",
      "createdAt": "2022-02-20T04:53:35.000+0000",
      "dateAdded": "2021-11-18T16:13:24.000+0000",
      "serialNo": "Device110006",
      "title": "Device110006",
      "logicalDeviceId": "assanqnycncs110006",
      "customerId": 1,
      "operationalStatus": "available",
      "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
      "faultStatus": "Degraded",
      "faultStatusAt": "2022-04-17T09:33:45.598+0000",
      "deviceTypeId": null,
      "deviceType": null,
      "deviceTypeName": null,
      "connectionState": "Connected",
      "connectionStateAt": "2022-04-17T09:33:45.598+0000",
      "locationAt": "2022-04-17T09:33:45.598+0000",
      "latitude": 18.6084,
      "longitude": 73.77112,
      "id": 110006,
      "deleted": false
    },
    {
      "deviceId": 110007,
      "vin": "4AAVZ23S9A5903460",
      "createdAt": "2022-03-23T22:55:17.000+0000",
      "dateAdded": "2022-01-08T03:45:12.000+0000",
      "serialNo": "Device110007",
      "title": "Device110007",
      "logicalDeviceId": "assanqnycncs110007",
      "customerId": 1,
      "operationalStatus": "available",
      "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
      "faultStatus": "Out of Service",
      "faultStatusAt": "2022-04-17T09:33:45.598+0000",
      "deviceTypeId": null,
      "deviceType": null,
      "deviceTypeName": null,
      "connectionState": "Offline",
      "connectionStateAt": "2022-04-17T09:33:45.598+0000",
      "locationAt": "2022-04-17T09:33:45.598+0000",
      "latitude": 18.61976,
      "longitude": 73.76157,
      "id": 110007,
      "deleted": false
    },
    {
      "deviceId": 110008,
      "vin": "ZDMGAHRWXKB000311",
      "createdAt": "2022-03-16T15:15:33.000+0000",
      "dateAdded": "2021-10-02T19:41:52.000+0000",
      "serialNo": "Device110008",
      "title": "Device110008",
      "logicalDeviceId": "assanqnycncs110008",
      "customerId": 1,
      "operationalStatus": "available",
      "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
      "faultStatus": "Degraded",
      "faultStatusAt": "2022-04-17T09:33:45.598+0000",
      "deviceTypeId": null,
      "deviceType": null,
      "deviceTypeName": null,
      "connectionState": "Offline",
      "connectionStateAt": "2022-04-17T09:33:45.598+0000",
      "locationAt": "2022-04-17T09:33:45.598+0000",
      "latitude": 18.63473,
      "longitude": 73.75068,
      "id": 110008,
      "deleted": false
    },
    {
      "deviceId": 110009,
      "vin": "ZDMGAHRWXKB000312",
      "createdAt": "2022-01-29T01:06:30.000+0000",
      "dateAdded": "2021-10-19T08:04:07.000+0000",
      "serialNo": "Device110009",
      "title": "Device110009",
      "logicalDeviceId": "assanqnycncs110009",
      "customerId": 1,
      "operationalStatus": "available",
      "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
      "faultStatus": "Out of Service",
      "faultStatusAt": "2022-04-17T09:33:45.598+0000",
      "deviceTypeId": null,
      "deviceType": null,
      "deviceTypeName": null,
      "connectionState": "Offline",
      "connectionStateAt": "2022-04-17T09:33:45.598+0000",
      "locationAt": "2022-04-17T09:33:45.598+0000",
      "latitude": 18.64428,
      "longitude": 73.74453,
      "id": 110009,
      "deleted": false
    },
    {
      "deviceId": 110010,
      "vin": "ZDMGAHRWXKB000313",
      "createdAt": "2022-03-02T06:35:47.000+0000",
      "dateAdded": "2021-10-31T06:45:40.000+0000",
      "serialNo": "Device110010",
      "title": "Device110010",
      "logicalDeviceId": "assanqnycncs110010",
      "customerId": 1,
      "operationalStatus": "available",
      "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
      "faultStatus": "Degraded",
      "faultStatusAt": "2022-04-17T09:33:45.598+0000",
      "deviceTypeId": null,
      "deviceType": null,
      "deviceTypeName": null,
      "connectionState": "Offline",
      "connectionStateAt": "2022-04-17T09:33:45.598+0000",
      "locationAt": "2022-04-17T09:33:45.598+0000",
      "latitude": 18.66184,
      "longitude": 73.72861,
      "id": 110010,
      "deleted": false
    },
    {
      "deviceId": 110011,
      "vin": "ZDMGAHRWXKB000122",
      "createdAt": "2022-04-07T12:31:07.000+0000",
      "dateAdded": "2021-10-24T21:12:53.000+0000",
      "serialNo": "Device110011",
      "title": "Device110011",
      "logicalDeviceId": "assanqnycncs110011",
      "customerId": 1,
      "operationalStatus": "available",
      "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
      "faultStatus": "Out of Service",
      "faultStatusAt": "2022-04-17T09:33:45.598+0000",
      "deviceTypeId": null,
      "deviceType": null,
      "deviceTypeName": null,
      "connectionState": "Offline",
      "connectionStateAt": "2022-04-17T09:33:45.598+0000",
      "locationAt": "2022-04-17T09:33:45.598+0000",
      "latitude": 18.68277,
      "longitude": 73.69322,
      "id": 110011,
      "deleted": false
    },
    {
      "deviceId": 110012,
      "vin": "SB1AAVZ23S9A5903",
      "createdAt": "2022-02-22T11:01:08.000+0000",
      "dateAdded": "2021-11-13T19:52:38.000+0000",
      "serialNo": "Device110012",
      "title": "Device110012",
      "logicalDeviceId": "assanqnycncs110012",
      "customerId": 1,
      "operationalStatus": "not available",
      "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
      "faultStatus": "None",
      "faultStatusAt": "2022-04-17T09:33:45.598+0000",
      "deviceTypeId": null,
      "deviceType": null,
      "deviceTypeName": null,
      "connectionState": "Connected",
      "connectionStateAt": "2022-04-17T09:33:45.598+0000",
      "locationAt": "2022-04-17T09:33:45.598+0000",
      "latitude": 18.71094,
      "longitude": 73.65234,
      "id": 110012,
      "deleted": false
    }]

  vehicleFaultData = [
    // {
    //   "fault_name": "CYLINDER 3 MISFIRE DETECTION",
    //   "fault_code": "P0303",
    //   "severity": "Medium",
    //   "prescription": "Visit service station",
    //   "vin": "MAT907086JNL00219"
    // },
    // {
    //   "fault_name": "CYLINDER 1 MISFIRE DETECTION",
    //   "fault_code": "P0301",
    //   "severity": "High",
    //   "prescription": "Visit service station",
    //   "vin": "MAT907086JNL00219"
    // },
    // {
    //   "fault_name": "CYLINDER 2 MISFIRE DETECTION",
    //   "fault_code": "P0302",
    //   "severity": "High",
    //   "prescription": "Visit service station",
    //   "vin": "MAT907086JNL00219"
    // },
    // {
    //   "fault_name": "CYLINDER 4 MISFIRE DETECTION",
    //   "fault_code": "P0304",
    //   "severity": "Medium",
    //   "prescription": "Visit service station",
    //   "vin": "MAT907086JNL00219"
    // },
  //  OLD DATA
  {
    "fault_name": "Cylinder 1 Missfire Detection",
    "fault_code": "P0301",
    "severity": "High",
    "prescription": "Visit service station",
    "vin": "ZDMGAHRWXKB000301"
  },
  {
    "fault_name": "Cylinder 2 Missfire Detection",
    "fault_code": "P0302",
    "severity": "High",
    "prescription": "Visit service station",
    "vin": "ZDMGAHRWXKB000301"
  },
  {
    "fault_name": "Cylinder 3 Missfire Detection",
    "fault_code": "P0303",
    "severity": "High",
    "prescription": "Visit service station",
    "vin": "ZDMGAHRWXKB000301"
  },
  {
    "fault_name": "Cam Sensor Circuit Range Performance",
    "fault_code": "P0341",
    "severity": "High",
    "prescription": "Visit service station",
    "vin": "ZDMGAHRWXKB000301"
  },
  {
    "fault_name": "Cylinder 2 Missfire Detection",
    "fault_code": "P0302",
    "severity": "High",
    "prescription": "Visit service station",
    "vin": "ZDMGAHRWXKB000309"
  },
  {
    "fault_name": "Cylinder 1 Missfire Detection",
    "fault_code": "P0301",
    "severity": "High",
    "prescription": "Visit service station",
    "vin": "ZDMGAHRWXKB000309"
  },
  {
    "fault_name": "Cylinder 3 Missfire Detection",
    "fault_code": "P0303",
    "severity": "High",
    "prescription": "Visit service station",
    "vin": "ZDMGAHRWXKB000309"
  },
  {
    "fault_name": "Cam Sensor Circuit Range Performance",
    "fault_code": "P0341",
    "severity": "High",
    "prescription": "Visit service station",
    "vin": "ZDMGAHRWXKB000309"
  },
  {
    "fault_name": "Cam Sensor Circuit Range Performance",
    "fault_code": "P0341",
    "severity": "High",
    "prescription": "Visit service station",
    "vin": "MAT907086JNL00219"
  },
  {
    "fault_name": "Cylinder 1 Missfire Detection",
    "fault_code": "P0301",
    "severity": "High",
    "prescription": "Visit service station",
    "vin": "MAT907086JNL00219"
  },
  {
    "fault_name": "Cylinder 2 Missfire Detection",
    "fault_code": "P0302",
    "severity": "High",
    "prescription": "Visit service station",
    "vin": "MAT907086JNL00219"
  },
  {
    "fault_name": "Cylinder 3 Missfire Detection",
    "fault_code": "P0303",
    "severity": "High",
    "prescription": "Visit service station",
    "vin": "MAT907086JNL00219"
  } ,
    {
      "fault_name": "Left Front Wheel Pressure Phase Monitoring - Incorrect operation",
      "fault_code": "C1046-92",
      "severity": "Medium",
      "prescription": "Visit service station",
      "vin": "ZDMGAHRWXKB000123"
    },
    {
      "fault_name": "Battery Voltage Low",
      "fault_code": "U0700-00",
      "severity": "Low",
      "prescription": "Charge battery",
      "vin": "ZDMGAHRWXKB000123"
    },
    {
      "fault_name": "Left Front Wheel Speed Sensor - Signal Erratic",
      "fault_code": "C0031-2F",
      "severity": "Low",
      "prescription": "Visit service station",
      "vin": "ZDMGAHRWXKB000123"
    },
    {
      "fault_name": "CAN Acknowledgement Error",
      "fault_code": "U0600-00",
      "severity": "Medium",
      "prescription": "Try reconnecting the VCI wire",
      "vin": "ZDMGAHRWXKB000310"
    },
    {
      "fault_name": "Battery Voltage Low",
      "fault_code": "U0700-00",
      "severity": "Low",
      "prescription": "Charge battery",
      "vin": "ZDMGAHRWXKB000310"
    }
  ]
  showMenu = false;
  dataSource = [];
  faultdisplayedColumns: string[] = ['faults', 'vehicle Registration', 'date Time', 'information' ,' '];

  faultDataSource = new MatTableDataSource<any>([
    { faults: 'Fault 1', 'vehicle Registration': 'ABC123', 'date Time': '2021-01-01 10:00', information: 'Some info 1' },
    { faults: 'Fault 2', 'vehicle Registration': 'DEF456', 'date Time': '2021-01-02 15:30', information: 'Some info 2' },
    // Add more data as needed
  ]);
  toggleShowFaults() {
    this.showFaults = !this.showFaults;
  }
showFaults=false;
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
  public displayedFaultColumns: string[] = [ 'device Name', 'device Type', 'station Level','status','shedule For' ];

  listOptions = {
    sortKeys: ['vin', 'chassisNo'],
    sortLabels: ['vin', 'chassisNo'],
    list: [],
    onSelectItem: this.onSelectItem.bind(this),
    paginationEnabled: true
  };
  activeSlide: string;
  editBtnColor = 'bg-dark';
  // selectedDevice: any;
  mainContentOptions = {
    createBtn: 'Enable Tracking',
    tabs: ['Status', 'Trips','Data'],
    onEditClicked: this.onEditClicked.bind(this),
    permissions:[UserAuthority.USER.CREATE_USER],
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
  theme: any;
  isDesc: boolean = false;
  sortKey = null;
  sortIndex = 0;
  sortOrder = true;
  high = ['ZDMGAHRWXKB000301', 'ZDMGAHRWXKB000309', 'MAT907086JNL00219','1XKYDP9X6NJ484388'];
  medium = ['ZDMGAHRWXKB000123', 'ZDMGAHRWXKB000310'];

  @ViewChild('popupTemp') popupTempRef: ElementRef;
  @ViewChild('chart') chart: any;
  @ViewChild('tabsComp') tabsComp: any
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
  friendlyName:string;
  licenceNo:string;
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
  faultCount: number ;
  enableTrackingPermission:string = UserAuthority.ASSET_TRACKING.START_TRACKING_SESSION;
  selectedCustomerSubscription: Subscription;
  selectedCustomerId;
  
  constructor(private intercom: IntercomService,
    private deviceController: DeviceControllerService,
    public packageService: PackageVersionResourceService,
    public vehicleResourceService: VehicleResourceService,
    public trackVehicleControllerService: TrackVehicleControllerService,
    private errorHandlingService: ErrorHandlingService,
    private trackDeviceControllerService: TrackDeviceControllerService,
    private blobFileResourceService: BlobFileResourceService,
    private deviceUpdateResourceService: DeviceUpdateResourceService,
    private dialog: MatDialog,
    private rxStompService: RxStompService,
    private activatedRoute: ActivatedRoute,
    private router:Router,
    private http : HttpClient,) {
    //this.socket = webSocket(this.WS_EP);
    this.deviceTypeOptions.map((item) => {
      if (item.selected) {
        this.selectedCols.push(item.key)
      }
    })
    this.selectedCols.push(' ')
  }

  openDialog(){
    console.log("check2",this.chasis_no)
    // this.dataPop = this.dialog.open(SlotBookingPopupComponent);
    this.dataPop = this.dialog.open(SlotBookingPopupComponent, {
      data: { chasis_no: this.chasis_no }
    });
  }

  afterSelectingColumns(e) {
    console.log(999999999, e);
    this.selectedCols = [...e.split(',')];
    this.selectedCols.push(' ');
  }

  onEditClicked() {
    this.router.navigateByUrl('/screens/trip-mgmt/edit-vehicle-monitoring');
    // item.onEditClicked=true;
  }

  /**Method to mapped PACCAR vehcicle data to match display JSON */
  formattedPaccarData(data) {
    this.paccarJSON = {
      "vehicleId": data._id,
      "chassisNo": "PACCAR-VEHICLE",
      "createdAt": "2021-06-08T13:20:19.342+0000",
      "createdBy": null,
      "engineNo": "DU-01-WVC-100001",
      "tags": null,
      "updatedAt": "2021-06-08T13:20:19.342+0000",
      "updatedBy": null,
      "vin": data.miscHeader.vin,
      "tblManufacturer": {
        "createdAt": "2020-10-29T15:50:13.659+0000",
        "createdBy": "JK",
        "updatedAt": "2020-10-29T15:50:13.659+0000",
        "updatedBy": "JK",
        "isActive": true,
        "tblVehicles": null,
        "manufaturerId": 7,
        "manufacturerName": "KPIT"
      },
      "isActive": true,
      "tblVehicleType": {
        "vehicleTypeId": 3,
        "createdAt": "2020-10-29T15:52:32.831+0000",
        "createdBy": "jk",
        "description": "Bike",
        "updatedAt": "2020-10-29T15:52:32.831+0000",
        "updatedBy": "jk",
        "vehicleType": "Bike",
        "isActive": true,
        "tblVehicles": null
      },
      "tblVehicleModel": {
        "modelId": 21,
        "tblManufacturer": {
          "createdAt": "2020-10-29T15:50:13.659+0000",
          "createdBy": "JK",
          "updatedAt": "2020-10-29T15:50:13.659+0000",
          "updatedBy": "JK",
          "isActive": true,
          "tblVehicles": null,
          "manufaturerId": 7,
          "manufacturerName": "KPIT"
        },
        "model": "STREETFIGHTER V4 S",
        "make": data.miscHeader.make,
        "year": 2019,
        "seats": 2,
        "capacity": 2,
        "noOfAxle": 1,
        "createdAt": "2021-06-08T13:37:00.000+0000",
        "createdBy": "admin",
        "updatedAt": "2021-06-08T13:37:00.000+0000",
        "updatedBy": "admin",
        "tblProtocol": {
          "protocolId": 1,
          "protocolName": "IOT",
          "createdAt": "2023-05-24T16:23:44.005+0000",
          "createdBy": "admin",
          "updatedBy": null,
          "updatedAt": null,
          "isActive": true
        },
        "tblOtaType": {
          "otaTypeId": 1,
          "otaTypeName": "PULL",
          "createdAt": null,
          "createdBy": null,
          "updatedAt": null,
          "updatedBy": null,
          "isActive": true,
          "active": true
        }
      },
      "tblFabrication": null
    };
    //Add faults
    this.paccarFaults = data.activeFaults.faultList;
  }
  

  ngOnInit(): void {
    console.log("check1", this.chasis_no)
    // this.getActiveCols()
    // this.selectedCols =
    this.activatedRoute.paramMap.subscribe((params: ParamMap) => {
      const vin = params.get('vin');
      this.intercom.setPersist('selectedVIN', vin)
      console.log(moment(), moment().format('YYYY-MM-DD HH:mm:ss'), this.selectedCols)
      this.activeSlide = 'Status';
      this.getToFromDates('month');
      this.intercom.setSelectedModule('trip-mgmt');
      this.selectedVehicle = this.intercom.getPersist('selectedVehicle');
      this.breadHeight = this.intercom.getPersist('breadHeight');

      // add user id check
      this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(customer => {
        this.selectedCustomerId = customer.customerId;
        console.log('customer',customer);
        
        if (this.selectedCustomerId) {
          this.getVehicleUsingGet(vin, this.selectedCustomerId);
        }
      });

      // this.socket.subscribe(
      //   msg => this.handleMsg(msg),
      //   err => console.log("WS Error: "),
      //   () => console.warn("Socket Closed")
      // )
      // this.socket.next("1")

      //Get PACCAR vehicle data
      // this.http.get('assets/data/paccar-vehicle.json')
      // .subscribe({
      //   next : (paccarVehicle : any[]) => {
      //   console.log("See paccarVehicle - ", paccarVehicle);
      //   this.fetchPaccarJSON = paccarVehicle;
      //   this.formattedPaccarData(paccarVehicle);

       
      // }})
    })
  }

  public getVehicleUsingGet(vin, customerId) {
    console.log('customerId',customerId);
    
    this.vehicleResourceService.getVehicleUsingGET(customerId,customerId).subscribe((resp: any) => {
      let vehicle = resp.filter(item => item.vin === vin)
      this.selectedVehicle = vehicle && vehicle.length ? vehicle[0] : resp[0]
      this.intercom.setPersist('selectedVehicle', this.selectedVehicle)
      // console.log("Before resp paccar -- ", resp);
      //Add PACCAR vehicle card
      // resp.push(this.paccarJSON);
      // console.log("After resp paccar -- ", resp);

      this.listOptions = {
        ...this.listOptions,
        list: resp
      }
      //this.timer = timer(1, 120000);
      this.subscribeToVehicleLocation()
      // if (this.selectedVehicle['vin'] != undefined) {
      //   this.topicSubscription = this.rxStompService
      //     .watch('/topic/'+ this.selectedVehicle['vin'])
      //     .subscribe((message: Message) => {
      //       let msg = {}
      //       if (message.body != undefined) {
      //         msg = JSON.parse(message.body)
      //         console.log("Location :" + msg['latitude'] + '-' + msg['longitude'])
      //       }
      //       console.log(JSON.stringify(msg))
      //       this.recentLat = 0
      //       this.recentLong = 0
      //       if (msg['latitude'] != undefined  && msg['longitude'] != undefined) {
      //         this.recentLat = parseFloat(msg['latitude']);
      //         this.recentLong = parseFloat(msg['longitude']);
      //         this.addMarker(this.selectedVehicle.vin, this.recentLong, this.recentLat)
      //         this.vehicleMap.setCamera({ zoom: 15, center: [this.recentLong, this.recentLat] });
      //       }
      //     });
      // }
      setTimeout(() => {
        this.loadVehicleLocationMap();
      }, 3000);
    });
  }

  faluts(){

  }
  loadVehicleLocationMap(fromPaccarCard = false) {
    let mapCenter = this.isPaccarCard ? [-81.449168, 35.1665817] : [73.52747, 18.74951];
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
        subscriptionKey: 'c_qbw-6pnKIOqGoFKhRFeZcLXVRa0j9Ka-ocrxeMz2M'
      }
    });
    this.vehicleMap.events.add('load', () => {
      this.vehicleMap.imageSprite.add('green-vehicle-icon', 'assets/img/icon/connectedvehicle.svg');
      this.vehicleMap.imageSprite.add('red-vehicle-icon', 'assets/img/icon/notinoperationvehicle.svg');
      this.vehicleMap.imageSprite.add('orange-vehicle-icon', 'assets/img/icon/faultyvehicle.svg');
      this.vehicleMap.imageSprite.add('grey-vehicle-icon', 'assets/img/icon/disconnectedvehicle.svg');
      this.vehicleMap.imageSprite.add('blue-vehicle-icon', 'assets/img/icon/activeVehicle.svg');


      setTimeout(() => {
        let vaControls = this.vehicleMap.controls.getControls();
        this.vehicleMap.controls.remove(vaControls);
        setTimeout(() => {
          this.vehicleMap.controls.add(new Atlas.control.ZoomControl(), {
            position: Atlas.ControlPosition.BottomLeft
          });
          this.vehicleMap.controls.add(new FullscreenControl({
            style: 'auto'
          }), {
            position: Atlas.ControlPosition.BottomLeft
          });
        }, 50)
      }, 50);
      this.rows = [{
        ...this.selectedVehicle
      }];
      let filteredVeh  = this.vehicles.filter(veh => veh.vin == this.selectedVehicle.vin)
    if(filteredVeh.length > 0){
      this.addMarker(filteredVeh[0].vin, filteredVeh[0].longitude, filteredVeh[0].latitude)
      this.vehicleMap.setCamera({ zoom: 15, center: [filteredVeh[0].longitude, filteredVeh[0].latitude] });
    }
      //this.addMarker(this.selectedVehicle.vin,this.recentLat, this.recentLong);
    });

    this.vehicleMap.events.add('ready', () => {
      if(this.isPaccarCard) {
          //Create an HTML marker and add it to the map.
          this.paccarVehicleMarker = new Atlas.HtmlMarker({
            color: 'DarkBlue',
            text: '',
            position: [-81.449168, 35.1665817],
            popup: new Atlas.Popup({
                content: '<div style="padding:10px;background:black;color:white;border-radius:5px">Latitude: 35.1665817 <br />Longitude: -81.449168</div>',
                pixelOffset: [0, -30]
            })
          });

          this.vehicleMap.markers.add(this.paccarVehicleMarker);

          //Add a click event to toggle the popup.
          this.vehicleMap.events.add('click',this.paccarVehicleMarker, () => {
            this.paccarVehicleMarker.togglePopup();
          });
      }
    });
  }

  loadMap(event, currentRow) {
    this.selectedTripDetails = currentRow;
    let vehicleId = this.isPaccarCard ? 60 : this.selectedVehicle.vehicleId;
    this.trackVehicleControllerService.getAllLocationsForVehicleSessionUsingGET(currentRow.trackingSessionId, vehicleId).subscribe(response => {
      console.log('SELECTED TRIP LOCATIONS===>', response);
      this.routeArr = response;
      // })
      if(this.isPaccarCard){
        this.loadVehicleLocationMap(true);
        this.getSpeedPoint(response);
        this.showDots(this.chart)
      }
      else {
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
            subscriptionKey: 'c_qbw-6pnKIOqGoFKhRFeZcLXVRa0j9Ka-ocrxeMz2M'
          },
          getToken: function (resolve, reject, map) {
            //URL to your authentication service that retrieves an Azure Active Directory Token.
            var tokenServiceUrl = "https://azuremapscodesamples.azurewebsites.net/Common/TokenService.ashx";

            fetch(tokenServiceUrl).then(r => r.text()).then(token => resolve(token));
          }
        });

        this.map.events.add('load', () => {
          this.map.imageSprite.add('green-vehicle-icon', 'assets/img/icon/connectedvehicle.svg');
          this.map.imageSprite.add('red-vehicle-icon', 'assets/img/icon/notinoperationvehicle.svg');
          this.map.imageSprite.add('orange-vehicle-icon', 'assets/img/icon/faultyvehicle.svg');
          this.map.imageSprite.add('grey-vehicle-icon', 'assets/img/icon/disconnectedvehicle.svg');



          // setTimeout(() => {
          let vaControls = this.map.controls.getControls();
          this.map.controls.remove(vaControls);
          setTimeout(() => {
            this.map.controls.add(new Atlas.control.ZoomControl(), {
              position: Atlas.ControlPosition.BottomLeft
            });
            this.map.controls.add(new FullscreenControl({
              style: 'auto'
            }), {
              position: Atlas.ControlPosition.BottomLeft
            });
          }, 50);

          let dataSource = new Atlas.source.DataSource();
          this.map.sources.add(dataSource);


          let length = this.routeArr.length / 10;
          let chunk = Number.isInteger(length) ? length : parseInt((`${length}`).split('.')[0])
          // this.speedArr = this.spliceIntoChunks([...this.routeArr], chunk);
          // this.getEventGraphArr();
          // this.speedArr = this.getEventGraphArr()
          // this.speedArr =  this.test();
          console.log('5555555', this.speedArr);
          this.getSpeedPoint(this.routeArr);
          let c = [];
          this.routeArr.forEach((item, i) => {
            c.push([item.longitude, item.latitude])
          })
          /* Create pins to represent the start and end point of the route and add them to the map2*/
          var startPoint = new Atlas.data.Point([c[0][0], c[0][1]]);
          var startPin = new Atlas.data.Feature(startPoint, {
            // title: "Pune",
            icon: "pin-round-blue"
          });
          var destinationPoint = new Atlas.data.Point([c[c.length - 1][0], c[c.length - 1][1]]);
          var destinationPin = new Atlas.data.Feature(destinationPoint, {
            // title: "Mumbai",
            icon: "pin-blue"
          });

          //Add the data to the data source.
          dataSource.add([startPin, destinationPin]);
          dataSource.add(new Atlas.data.LineString(c));
          //Add a layer for rendering the route lines and have it render under the map2 labels.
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
            filter: ['any', ['==', ['geometry-type'], 'Point'], ['==', ['geometry-type'], 'MultiPoint']] //Only render Point or MultiPoints in this layer.
          }));

          var swLon = Math.min(
            c[0][0],
            c[c.length - 1][0]
          );
          var swLat = Math.min(
            c[0][1],
            c[c.length - 1][1]
          );
          var neLon = Math.max(
            c[0][0],
            c[c.length - 1][0]
          );
          var neLat = Math.max(
            c[0][1],
            c[c.length - 1][1]
          );
          this.map.setCamera({
            bounds: [swLon, swLat, neLon, neLat],
            padding: 35
          });

          /* Send a request to the route API */
          var url = "https://atlas.microsoft.com/route/directions/json?";
          url += "&api-version=1.0&subscription-key=c_qbw-6pnKIOqGoFKhRFeZcLXVRa0j9Ka-ocrxeMz2M";
          url +=
            "&query=" +
            c[0][1] +
            "," +
            c[0][0] +
            ":" +
            c[c.length - 1][1] +
            "," +
            c[c.length - 1][0];

          /*Process request*/
          // fetch(url, {
          //   // headers: {
          //   //   "Authorization" : "c_qbw-6pnKIOqGoFKhRFeZcLXVRa0j9Ka-ocrxeMz2M", //+ this.map.authentication.getToken(),
          //   //   "x-ms-client-id" : "35267128-0f1e-41de-aa97-f7a7ec8c2dbd"
          //   // }
          // }).then(function (response) {
          //   return response.json();
          // }).then(function (res) {
          //   var route = res.routes[0];
          //   //create an array to store the coordinates of each turn
          //   var routeCoordinates = [];
          //   for (var legIndex = 0; legIndex < route.legs.length; legIndex++) {
          //     var leg = route.legs[legIndex];
          //     var legCoordinates = leg.points.map(function (point) {
          //       return [point.longitude, point.latitude];
          //     });
          //     //add each turn coordinate to the array
          //     routeCoordinates = routeCoordinates.concat(c);
          //   }
          //   /*add route line to the dataSource*/
          //   dataSource.add(new Atlas.data.Feature(new Atlas.data.LineString(routeCoordinates)));
          // });
          this.showDots(this.chart)

          // }, 50);
          this.rows = [{
            ...this.selectedVehicle
          }];

          // this.addMarker();
        });
      }, 100)
    }
    }, (err) => {
      console.log(err);
      this.routeArr = [];
      // NO_LOCATION_DATA_FOUND_FOR_VEHICLE
    });
  }
  onSelectItem(event) {
    this.chasis_no = event.chassisNo;
    console.log("check55555", event)
   // this.intercom.getPersist('selectedVehicle')
   if (event && event.vehicleId) {
      //Get PACCAR vehicle card details
      if(event.vehicleId === '64d09520964ac25af7d4f734') {
        this.isPaccarCard = true;
        this.selectedVehicle = event;
        this.licenceNo = "-";
        this.friendlyName = "";
        if (this.activeSlide === 'Trips') {
          this.PAGES = 0;
          this.CURR_PAGE = 1;
          this.afterTabSelected('Trips');
        }
      } else {
        this.isPaccarCard = false;
        this.vehicleResourceService.getVehicleUsingGET(event.vehicleId).subscribe(response => {
          if (this.topicSubscription != undefined) {
            this.unSubscribeLiveLocation();
          }
          this.selectedVehicle = response[0];
          //   this.paginatedContent = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
          //   this.PAGES = this.paginatedContent.length;
          console.log(response, this);
          this.getTripSessions();

          this.subscribeToVehicleLocation();
          this.trackVehicleControllerService.getVehicleAdtnlDetailsUsingGET(this.selectedVehicle.vin).subscribe(respd =>{
            this.selectedVehicle.friendlyName=respd.friendlyName;
            this.selectedVehicle.licenceNo=respd.licenceNo

          });
          if (this.activeSlide === 'Trips') {
            this.PAGES = 0;
            this.CURR_PAGE = 1;
            this.afterTabSelected('Trips');
          }
        })
      }
      if (this.activeSlide === 'Status') {
        setTimeout(() => {
          this.loadVehicleLocationMap();
        }, 3000);
      }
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
    console.log(this.fromDate, this.toDate);
  }

  getTripSessions() {
    let vehicleId = this.isPaccarCard ? 60 : this.selectedVehicle.vehicleId;
    this.trackVehicleControllerService.getTrackingSessionsForVehicleUsingGET(vehicleId, null, null, null, null, null).subscribe(response => {
      console.log('trip sessions', response);
      if(this.isPaccarCard){
      response.content = response.content.filter(x => x.trackingSessionId === 565)
    }
      this.content = response.content.map(x => {
        return {
          'Trip Name': this.isPaccarCard ? 'Trip_2433' : `Trip_${x.trackingSessionId}`,
          'Distance in Km': this.uptoTwoDecimalData(x.distance),
          'Duration in Hrs': x.durationHours,
          'Avg Speed kph': x.avgSpeed,
          'trackingSessionId': x.trackingSessionId,
          'Status': this.isPaccarCard ? 'COMPLETED' : x.sessionStatus,
          'Start Time': moment(x.sessionStartedAt).format('MMM D, YYYY, h:mm:ss a'),//x.sessionStartedAt,
          'End Time': moment(x.sessionEndedAt).format('MMM D, YYYY, h:mm:ss a'),
          'FuelConsumption':x.fuelConsumption,
          'Alerts':x.alerts,
          'Driver Name': x.driverName,
          'Trip Score': x.tripScore
        };
      });
      this.selectedTripDetails = this.content[0];
      console.log("selected fuel",this.selectedTripDetails)
      //   this.content.sort((a,b) => b.data.updatedOn.localeCompare(a.data.updatedOn));
      //this.content.sort((a,b) => b.data.createdOn.localeCompare(a.data.createdOn));
      this.dataSourceForSort = this.content;
      this.dataSource = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
      this.PAGES = this.dataSource.length;

    }, (e) => {
      console.log('Error===>', e);
      if (e.error.title === 'INVALID_VEHICLE_ID') {
        this.dataSource = [];
        this.PAGES = 0;
        this.content = []
        // this.selectedTripDetails = {}
      }
    })
  }

  showTripsTab() {
    console.log(this.tabsComp);
    this.tabsComp.onClick('Trips');
  }

  afterTabSelected(tab) {
    this.activeSlide = tab;
    if (tab === 'Trips') {
      this.getTripSessions();
      this.getFaultCount();
      if (this.topicSubscription) {
        this.unSubscribeLiveLocation()
      }
      this.getTripSessions();
    }
    else if (tab === 'Status') {
      this.subscribeToVehicleLocation();
      setTimeout(() => {
        this.loadVehicleLocationMap();

      }, 2000);
    }
    else if (tab === 'Data') {
      this.getBlobFilesOfVehicle();
    }
  }

  getSasTokenForBlobFile(blob: any) {
    const blobDetailsReqDTO = {
      blobName: blob.fileName,
      blobUrl: blob.fileUrl
    }
    this.deviceUpdateResourceService.generateDownloadURLForBlobUsingPUT(blobDetailsReqDTO).subscribe((resp: any) => {
      console.log('getSasTokenForBlobFile response', resp);
      this.selectedBlobFileUrl = resp.blobUrl+'?'+resp.sastoken;
      this.selectedBlobFileType = this.getFileType(blob.fileName);
      this.selectedBlobFileName = blob.extractedFileName;
      if(this.isVideo(this.selectedBlobFileType)) {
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
    },(error: any) => {
      console.log('getSasTokenForBlobFile API error', error);
    });
  }

  getBlobFilesOfVehicle() {
    this.blobFileResourceService.getBlobFilesOfVehicleUsingGET().subscribe((resp: any) => {
      console.log('getBlobFilesOfVehicle response', resp);
      this.blobFilesOfVehicle = resp.blobDetailDTOList;
      this.blobFilesOfVehicle = this.blobFilesOfVehicle.map(item => {
        const extractedFileName = item.fileName.split('/').pop(); // Get the last part of the string after the last "/"
        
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
    },(error: any) => {
      console.log('getBlobFilesOfVehicle API error', error);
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

  showFromCalendar(){
    this.showCal2 = false;
    this.showCal = !this.showCal;
  }

  showToCalendar(){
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
    // this.subscription = this.timer.subscribe(() => {
    //   if (this.selectedVehicle != undefined && this.selectedVehicle.vin) {
    //     //this.map.sources.clear();
    //     this.traceDeviceControllerService.getAssetLastReportedLocationUsingGET(this.selectedVehicle.vin)
    //       .subscribe((resp) => {
    //         console.log(resp)
    //         this.recentLat = 0
    //         this.recentLong = 0
    //         if (resp != undefined && resp.locationCount > 0 && resp.locations != undefined) {
    //           this.recentLat = parseFloat(resp.locations[0]['lat']);
    //           this.recentLong = parseFloat(resp.locations[0]['lng']);
    //           this.addMarker(this.selectedVehicle.vin, this.recentLong, this.recentLat)
    //           this.vehicleMap.setCamera({ zoom: 15, center: [this.recentLong, this.recentLat] });
    //         }
    //       });
    //   }
    // });
    if (this.selectedVehicle['vin'] != undefined) {
      this.trackDeviceControllerService.subscribeByTopicUsingPUT(this.selectedVehicle['vin']).subscribe(data => {
        console.log('Subscribed to topic : ', JSON.stringify(data))
      })
      this.topicSubscription = this.rxStompService
        .watch('/topic/' + this.selectedVehicle['vin'])
        .subscribe((message: Message) => {
          let msg = {}
          if (message.body != undefined) {
            msg = JSON.parse(message.body)
            console.log("Location :" + msg['latitude'] + '-' + msg['longitude'])
          }
          console.log(JSON.stringify(msg))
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
    console.log(event);
    this.getToFromDates(event);
    this.afterTabSelected('Trips');

  }

  afterDrawerTabSelected(tab) {
    console.log(111, event)
  }


  getPackageData() {
    const params = { filter_criteria: '{"content_type":"CONFIG"}' };
    // this.packageService.getPackageVersionBySearchCriteriaUsingPOST(params as any, 0, 1000).subscribe((data: any) => {
    // this.trackDeviceControllerService.getTrackingSessions(110007, '2023-04-01 00:00:00').subscribe(response=>{
    //     console.log(22222, response)
    // })


    // this.content = data.map(x => {

    //   return {
    //     'Trip Name': x.tripName,
    //     'Distance': x.distance,
    //     'Duration': x.duration,
    //     'Avg Speed': x.avgSpeed,
    //     'Scoring': x.scoring,
    //     'Driver': x.driver
    //   };
    // });
    // //   this.content.sort((a,b) => b.data.updatedOn.localeCompare(a.data.updatedOn));
    // //this.content.sort((a,b) => b.data.createdOn.localeCompare(a.data.createdOn));
    // this.dataSource = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
    // this.PAGES = this.dataSource.length;
    // });
  }
  mouseEnter(e) {

  }
  mouseLeave(e) {

  }

  downloadTripDetails() {
    this.selectionCustomer = JSON.parse(localStorage.getItem('selectedCustomer'));
    this.trackVehicleControllerService.getTrackingSessionsForVehicleUsingGET(this.selectedVehicle.vehicleId).subscribe((resp: any) => {
      console.log('trip sessions', resp);
      const headers = Object.keys(resp.content[0]).toString();
      console.log(headers);
      const main = resp.content.map((item) => {
        return Object.values(item).toString();
      });
      console.log(main);
      const csv = [headers, ...main].join('\n');
      console.log(csv);

      this.startCSVDownload(csv); // Pass the csv data to the startCSVDownload function
      this.intercom
        .showToaster(
          'Download Complete',
          `The Trip Details of CSV file Download Successfully`,
          TOASTER_TYPES.SUCCESS);
    },

    (error: any) => {
      this.intercom.showToaster('Data Not Found',
      'Currently there is no data in Trip Details to download! Please try again later.', TOASTER_TYPES.ERROR);
    });
  }

  startCSVDownload(csv) {
    // Create a Blob with the CSV data
    const csvBlob = new Blob([csv], { type: 'text/csv' });

    // Create a download link and trigger the download
    const downloadLink = document.createElement('a');
    downloadLink.href = URL.createObjectURL(csvBlob);
    downloadLink.download = 'Trip_Details.csv'; // Specify a filename for the downloaded file
    downloadLink.click();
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
    // console.log("sort",this.dataSourceForSort)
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
      console.log(222222, res);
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
      console.log('START===>', response, response.trackingSessionId)
      this.getTripSessions();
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
    // if (this.listOptions.paginationEnabled) {
    this.sortOrder = true;
    if (this.searchModel === '') {
      // this.content = this.listOptions.list;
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
    // } else {
    //   if (this.searchModel === '') {
    //     // this.content = this.listOptions.list;
    //   } else {
    //     this.content = value;
    //   }
    //   this.sortOrder = true;
    //   if (this.listOptions.sortKeys.length > 0) {
    //     this.sortAlphabateically(this.content, this.listOptions.sortKeys[0]);
    //   } else {
    //     this.sortAlphabateically(this.content, Object.keys(this.content[0])[this.sortIndex]);
    //   }

    // }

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
              // if (a[key].toLowerCase() < b[key].toLowerCase()) { return -1; }
              // if (a[key].toLowerCase() > b[key].toLowerCase()) { return 1; }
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
              // if (a[key].toLowerCase() > b[key].toLowerCase()) { return -1; }
              // if (a[key].toLowerCase() < b[key].toLowerCase()) { return 1; }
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
      console.log('89898', response);
      this.selectedTripDetails.sessionStatus = 'TERMINATED';
      this.dialog.open(SuccessPopupComponent, {
        data: {
          message: 'Tracking stopped successfully for Trip_' + response[0]?.trackingSessionId
        }
      });
      this.getTripSessions();
    });
  }

  afterPageSelected(page) {
    console.log(page);
    this.CURR_PAGE = page;
  }

  spliceIntoChunks(arr, chunkSize) {
    const res = [];
    // while (arr.length > 0) {
    arr.forEach(element => {
      const chunk = arr.splice(0, chunkSize);
      res.push(chunk);
    });

    // }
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
      // {...element[element.length-1],
      //     index: i+1}
    });
    this.fSpeedArr = [{
      "name": this.selectedVehicle.vehicleId,
      "series": p
    }]
    console.log('!!!!!!!!!!!!!!!', this.fSpeedArr)
  }


  addMarker(vim, lat, long) {
    // this.vehicleMap.setCamera({
    //   center: [long,lat],
    // });
    /*Create a data source and add it to the map*/
    const dataSource = new Atlas.source.DataSource(null, {
      cluster: false,
      // The radius in pixels to cluster points together.
      clusterRadius: 50,
    });
    this.vehicleMap.sources.add(dataSource);
    // this.rows.forEach(device => {
    //   if (device.latitude !== null && device.longitude !== null) {
    //     const longitude = device.longitude;
    //     const latitude = device.latitude;

    //     this.lng.push(longitude);
    //     this.lat.push(latitude);

    //     let iconName = '';
    //     let status = '';
    //     // if(f>no>nc>healty)
    //     // if (device.faultStatus != 'None') {
    //     //   iconName = 'orange-vehicle-icon';
    //     //   status = 'Faulty';
    //     // } else if (device.operationalStatus != 'In Operation') {
    //     //   iconName = 'red-vehicle-icon';
    //     //   status = 'Not In Operation';
    //     // } else if (device.connectionState != 'Connected') {
    //     //   iconName = 'grey-vehicle-icon';
    //     //   status = 'Disconnected';
    //     // } else {
    //     //   iconName = 'green-vehicle-icon';
    //     //   status = 'Healthy';
    //     // }
    //     const point = new Atlas.Shape(new Atlas.data.Feature(new Atlas.data.Point([longitude, latitude]), {
    //       id: vim,
    //       icon: 'green-vehicle-icon',
    //       description: 'Healthy'
    //     }));

    //     // Add the symbol to the dataSource
    //     dataSource.add([point]);
    //   }
    // });

    const point = new Atlas.Shape(new Atlas.data.Feature(new Atlas.data.Point([lat, long]), {
      id: vim,
      icon: 'blue-vehicle-icon',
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

    // if (long !== undefined && lat !== undefined) {
    //   this.vehicleMap.setCamera({
    //     center: [lat,long],
    //     zoom: 5,
    //   });
  }
  // const popup = new Atlas.Popup({
  //   pixelOffset: [0, -18],
  //   fillColor: '#172A3F',
  //   closeButton: false
  // })
  // this.popupRef = popup;
  // const map2 = this.vehicleMap;
  // const popupTemp = this.popupTempRef.nativeElement;
  // // Add a hover event to the symbol layer.
  // const _this = this;
  // this.vehicleMap.events.add('click', symbolLayer, function (e: any) {
  //   // Make sure that the point exists.
  //   console.log(_this)
  //   if (e.shapes && e.shapes.length > 0) {
  //     let content, coordinate;
  //     const properties = e.shapes[0].getProperties();
  //     // content = popupTemplate.replace(/{id}/g, properties.id).replace(/{description}/g, properties.description);
  //     coordinate = e.shapes[0].getCoordinates();

  //     popup.setOptions({
  //       // Update the content of the popup.
  //       content: popupTemp,
  //       // Update the popup's position with the symbol's coordinate.
  //       position: coordinate

  //     })
  //     // Open the popup.
  //     popup.open(map2);


  //     // _this.showPopup = true;
  //     popupTemp.style.visibility = 'visible';



  //   }
  // });


  unSubscribeLiveLocation(): void {
    if (this.selectedVehicle['vin'] !== undefined) {
      this.trackDeviceControllerService.unSubscribeByTopicUsingPUT(this.selectedVehicle['vin']).subscribe(data => {
        console.log('Subscribed to topic : ', JSON.stringify(data))
      })
    }
    this.topicSubscription.unsubscribe();
  }

  ngOnDestroy(): void {
    //this.socket.complete();
    // if (this.subscription != undefined) {
    //   this.subscription.unsubscribe();
    // }
    this.unSubscribeLiveLocation();
    this.selectedCustomerSubscription.unsubscribe();
  }

  handleMsg(msg: any): void {
    let loc = JSON.parse(msg['msg'])
    let vin = msg['topic']
    this.addMarker(vin, loc['latitude'], loc['longitude'])
  }

  getEventGraphArr() {
    console.log(this);
    let min = this.selectedTripDetails['Duration in Hrs'] * 60;
    let length = min / 5;
    const res = [];
    let chunkSize = Number.isInteger(length) ? length : parseInt((`${length}`).split('.')[0])
    console.log('%%%%%%%%%%%%%', chunkSize);
    // for(let i=0;i<min;i++){
    this.routeArr.forEach(element => {
      const chunk = this.routeArr.splice(0, chunkSize);
      res.push(chunk);
    })
    console.log(res)
  }

  getFault(type?) {
    let filterFaults = []
    if (this.selectedVehicle?.vin) {
      filterFaults = this.vehicleFaultData.filter(fault => fault.vin === this.selectedVehicle?.vin)
    }
    if (type == 'length')
      return filterFaults.length
    else
      return filterFaults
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

  uptoTwoDecimalData(num) {
    return (Math.round(num * 100) / 100).toFixed(2);
  }

  getFaultCount(){
    this.trackVehicleControllerService.getAllFaultsUsingGET(this.selectedVehicle.vehicleId).subscribe((response: any) => {
      this.faultCount = response;
    })
  }

  redirectToTripDetails(){
    console.log("clicked")
    this.router.navigate(['screens/trip-mgmt/trip-details']);
  }
}

