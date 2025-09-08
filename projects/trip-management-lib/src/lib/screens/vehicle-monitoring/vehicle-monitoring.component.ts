import { Component, OnInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { IntercomService, PaginationComponent, PopupComponent, TOASTER_TYPES, UserAuthority } from 'common-lib';
import * as Atlas from 'azure-maps-control';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { PackageVersionResourceService, VehicleResourceService, TrackVehicleControllerService, TrackDeviceControllerService, BlobFileResourceService, DeviceUpdateResourceService, FleetResourceService, VehicleCampaignResourceService, Trace2FixControllerService } from 'api-lib';
import { ConfirmationPopupComponent } from '../../components/confirmation-popup/confirmation-popup.component';
import { SuccessPopupComponent } from '../../components/success-popup/success-popup.component';
import moment from 'moment';
import { ColumnMode, SelectionType } from '@swimlane/ngx-datatable';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { saveAs } from 'file-saver';


import { Subscription } from 'rxjs';

declare let FullscreenControl;

import { RxStompService } from '../../service/rx-stomp.service';
import { Message } from '@stomp/stompjs';
import { MatTableDataSource } from '@angular/material/table';
import { HttpClient } from '@angular/common/http';
import { SlotBookingPopupComponent } from '../../components/slot-booking-popup/slot-booking-popup.component';
import { TranslateService } from '@ngx-translate/core';
import { DownloadPopupComponent } from '../../components/download-popup/download-popup.component';
import { MatSelect } from '@angular/material/select';
import { NearRealTimeDeviceLogsResourceService } from 'api-lib';
import { file } from 'jszip';
import { T2FPopupComponent } from '../../components/T2F-popup/T2F-popup.component';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'lib-vehicle-monitoring',
  templateUrl: './vehicle-monitoring.component.html',
  styleUrls: ['./vehicle-monitoring.component.scss']
})
export class VehicleMonitoringComponent implements OnInit, OnDestroy {

  ColumnMode = ColumnMode;
  STATUS = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DASHBOARD.STATUS';
  SUMMARY = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DASHBOARD.SUMMARY';
  TRIPS = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DASHBOARD.TRIPS';
  DATA = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DASHBOARD.DATA';
  SERVICE_HISTORY = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DASHBOARD.SERVICE_HISTORY';
  ALL = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DATA.ALL';
  IMAGES = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DATA.IMAGES';
  VIDEOS = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DATA.VIDEOS';
  OTHERS = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DATA.OTHERS';
  LOGS = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DATA.LOGS';
  INVALID_DATE = 'COMMON.INVALID_DATE';
  SELECT_FUTURE_DATE = 'COMMON.SELECT_FUTURE_DATE';
  DOWNLOAD_COMPLETE = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.DOWNLOAD_COMPLETE';
  CSV_DOWNLOAD_SUCCESS = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.CSV_DOWNLOAD_SUCCESS';
  DATA_NOT_FOUND = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.DATA_NOT_FOUND';
  NO_DATA = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.NO_DATA';
  ERROR = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DASHBOARD.ERROR';
  START_END_DATE = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DASHBOARD.START_END_DATE';
  DISTANCE_IN_KM = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.DISTANCE_IN_KM';
  FUEL = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.STATUS.FUEL';
  BATTERY = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.STATUS.BATTERY';
  DISTANCE_IN_MILES = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.DISTANCE_IN_MILES';
  AVG_SPEED_MPH = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.AVG_SPEED_MPH';
  AVG_SPEED_KPH = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.AVG_SPEED_KPH';
  MILES = 'DRIVER_MANAGEMENT.DRIVER_HISTORY.MILES';
  KM = 'DRIVER_MANAGEMENT.DRIVER_HISTORY.KM';

  DIGITAL_TWIN = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DIGITAL_TWIN.DIGITAL_TWIN';
  ON_GOING_TRIPS = 'On Going Trips';
  vehicleHealthArray = [];
  vehicleHealthStatus;
  resolutionArray = [];
  faultArray = [];

  //DataLog Variables
  DATA_CURR_PAGE = 1;
  DATA_PAGES = 1;
  paginatedDataFiles = [];
  selectedFile = null;
  blobFilesOfVehicleFiltered = [];
  SearchFileText;

  showFilter: boolean = false;
  vehicleTypes = [];
  fuelTypes = [];
  vehicleBrands = [];
  filteredComponents = [];
  appliedFilterValues = {
    vehicleType: '',
    fuelType: '',
    vehicleBrands: []
  };
  vehicleImages = {
    'Car': 'assets/img/K.Car-vehicle.png',
    'Bike': 'assets/img/Bike.png',
    'Bus': 'assets/img/Bus.png',
    'Passenger Vehicle': 'assets/img/Passenger_Car.png',
    'Trailer': 'assets/img/trailer.png'
  };
  selectedVehicleType: any;
  selectedFuelType: any;
  selectedVehicleBrands: string[] = [];
  @ViewChild("vehicleTypeDrop") public vehicleTypeDrop: MatSelect;
  @ViewChild("fuelTypeDrop") public fuelTypeDrop: MatSelect;
  @ViewChild("vehicleBrandDrop") public vehicleBrandDrop: MatSelect;


  chasis_no: any
  showCal = false;
  showCal2 = false;
  filesFromDate: any;
  filesToDate: any;
  otherFileContents: string;
  fileContent: string;
  selectedBlobFileName: any;
  blobFilesOfVehicle: any;
  dataLogFiles = [];
  selectedBlobFile: any;
  selectedBlobFileUrl = null;
  selectedComponent: string | null = null;
  selectedBlobFileType = null;
  showContents = false;
  loading: boolean = false;
  isDownloading: boolean = false;
  filesTypes = [this.ALL, this.IMAGES, this.VIDEOS, this.LOGS, this.OTHERS];
  listOptionsForFiles = {
    sortKeys: ['extractedFileName'],
    sortLabels: ['ROUTE_MANAGEMENT.VEHICLE_MONITORING.DASHBOARD.FILES'],
    list: [{}],
    onSelectItem: this.onSelectFileItem.bind(this),
    paginationEnabled: true
  };
  topicSubscription: Subscription;
 
  showMenu = false;
  dataSource = [];
  faultdisplayedColumns: string[] = ['faults', 'vehicle Registration', 'date Time', 'information', ' '];

  faultDataSource = new MatTableDataSource<any>([
    { faults: 'Fault 1', 'vehicle Registration': 'ABC123', 'date Time': '2021-01-01 10:00', information: 'Some info 1' },
    { faults: 'Fault 2', 'vehicle Registration': 'DEF456', 'date Time': '2021-01-02 15:30', information: 'Some info 2' },
    // Add more data as needed
  ]);
  toggleShowFaults() {
    this.showFaults = !this.showFaults;
  }
  showFaults = false;
  dataSourceForSort = [];
  content = [];
  displayedColumns = [
    'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.TRIP_NAME',
    'Distance in Miles',
    'Duration in Hrs',
    'Avg Speed mph',
    'Status',
    'Start Time',
    'End Time',
    ''];
  columnView = ['Trip Name', 'Distance in Miles', 'Duration in Hrs', 'Avg Speed mph', 'Status', 'Start Time', 'End Time'];
  public displayedFaultColumns: string[] = ['device Name', 'device Type', 'station Level', 'status', 'shedule For'];

  vehicleList = [];
  allVehicles = [];
  totalVehicles; 
  activeSlide: string;
  editBtnColor = 'bg-dark';
  // selectedDevice: any;
  mainContentOptions = {
    createBtn: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DASHBOARD.ENABLE_TRACKING',
    tabs: [this.SUMMARY, this.TRIPS, this.DATA, this.SERVICE_HISTORY, this.ON_GOING_TRIPS],
    onEditClicked: this.onEditClicked.bind(this),
    permissions: [UserAuthority.USER.CREATE_USER],
  };
  subContentOptions = {
    createBtn: 'Enable Tracking',
    tabs: ['Details', 'Route Map', 'Driver Alerts', 'Driver Scoring'],
  };
  breadHeight = 0;
  map: Atlas.Map;
  vehicleMap: any;
  VEHICLE_CURR_PAGE = 1;
  VEHICLE_PAGES = 1;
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
  high = ['ZDMGAHRWXKB000301', 'ZDMGAHRWXKB000309', 'MAT907086JNL00219', '1XKYDP9X6NJ484388'];
  medium = ['ZDMGAHRWXKB000123', 'ZDMGAHRWXKB000310'];
  displayUnitDistance: string;

  @ViewChild('popupTemp') popupTempRef: ElementRef;
  @ViewChild('chart') chart: any;
  @ViewChild('tabsComp') tabsComp: any
  deviceTypeOptions = [
    {
      key: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.TRIP_NAME',
      value: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.TRIP_NAME',
      selected: true
    },
    {
      key: this.DISTANCE_IN_KM,
      value: this.DISTANCE_IN_KM,
      selected: true
    },
    {
      key: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.DURATION_IN_HRS',
      value: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.DURATION_IN_HRS',
      selected: true
    },
    {
      key: this.AVG_SPEED_KPH,
      value: this.AVG_SPEED_KPH,
      selected: true
    },
    {
      key: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.STATUS',
      value: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.STATUS',
      selected: true
    },
    {
      key: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.START_TIME',
      value: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.START_TIME',
      selected: false
    },
    {
      key: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.END_TIME',
      value: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.END_TIME',
      selected: false
    },
  ];
  fromDateOptions = [
    {
      keys: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.THIS_WEEK',
      values: 'week'
    },
    {
      keys: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.THIS_MONTH',
      values: 'month'
    },
    {
      keys: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.TODAY',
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
  // isPaccarCard: boolean = false;
  paccarVehicleMarker: any;
  faultCount: number;
  enableTrackingPermission: string = UserAuthority.ASSET_TRACKING.START_TRACKING_SESSION;
  SearchTextVin;
  selectedCustomerSubscription: Subscription;
  selectedCustomerId;
  fleetId;
  userPreDistance = '';
  // pagination
  HISTORY_CURR_PAGE = 1;
  HISTORY_PAGES = 0;
  selectedPageSize = 10;
  pageSizeOptions = [
    { value: "5" },
    { value: "10" },
    { value: "15" },
    { value: "20" },
    { value: "25" },
  ];
  paginatedTableData = [];
  tableData = [];

  dataLogFileSetInterval;
  selectedFileType = this.ALL;
  routePlanned = 0;
  routeOngoing = 0;
  otaUpdates = { lastOTACampaign: [], activeOTACampaigns: [] };

  dtcListCritical = [];
  dtcListOk = [];
  dtcListGood = [];
  vinSNH = "WSM00000XSV024294";
  showScheduleNowBool = false;


  constructor(private intercom: IntercomService,
    public packageService: PackageVersionResourceService,
    public vehicleResourceService: VehicleResourceService,
    public trackVehicleControllerService: TrackVehicleControllerService,
    private trackDeviceControllerService: TrackDeviceControllerService,
    private blobFileResourceService: BlobFileResourceService,
    private nearRealTimeDeviceLogsResourceService: NearRealTimeDeviceLogsResourceService,
    private deviceUpdateResourceService: DeviceUpdateResourceService,
    private dialog: MatDialog,
    private rxStompService: RxStompService,
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private fleetResourceService: FleetResourceService,
    private http: HttpClient,
    private translateService: TranslateService,
    private trace2FixControllerService: Trace2FixControllerService,
    private ngxSpinnerService: NgxSpinnerService,
    private vehicleCampaignResourceService: VehicleCampaignResourceService) {
    //this.socket = webSocket(this.WS_EP);
    this.deviceTypeOptions.map((item) => {
      if (item.selected) {
        this.selectedCols.push(item.key)
      }
    })
    this.selectedCols.push(' ')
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
    this.router.navigateByUrl('/screens/vehicle-mgmt/edit-vehicle-monitoring');
  }

  ngOnInit(): void {
    // this.getBlobFilesOfDataLogs();
    this.activatedRoute.paramMap.subscribe((params: ParamMap) => {
      const vin = params.get('vin');
      if(vin?.length){
        // this will work in case of vin and fleet route
        this.SearchTextVin = vin;
      }
      // this.activatedRoute.queryParams.subscribe(params => {
      //   // this will work in case of vin only in queryParams
      //   this.SearchTextVin = params['vin'];
      // });
      this.activeSlide = this.SUMMARY;
      this.getToFromDates('month');
      this.intercom.setSelectedModule('trip-mgmt');
      const fleetId = params.get('fleetId');
      if(fleetId?.length){
        this.fleetId = fleetId;
      }
      this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
        if(data && data?.customerId){
        this.selectedCustomerId = data.customerId;
        this.refreshData();
        this.getFilterVehicles();
        this.getFiltersForSort();
        }
      });

    });
  }

  getFilterVehicles(){
    this.vehicleResourceService.getAllVehicleDetailsUsingGET(
      this.selectedCustomerId,
      this.selectedVehicleBrands.length ? this.selectedVehicleBrands : undefined,
      this.fleetId?.length ? parseInt(this.fleetId) : undefined,
      this.selectedFuelType ? this.selectedFuelType : undefined,
      this.VEHICLE_CURR_PAGE - 1,
      this.SearchTextVin?.length ? this.SearchTextVin : undefined,
      undefined, //size
      undefined, //sort
      this.selectedVehicleType ? this.selectedVehicleType : undefined).subscribe((resp: any) => {
        this.allVehicles = resp.content;
        this.VEHICLE_PAGES = resp.totalPages;
        this.totalVehicles = resp.totalElements;
        this.selectedVehicle = this.allVehicles[0];
        this.routePlanned = this.selectedVehicle?.routePlanned ? this.selectedVehicle?.routePlanned : 0;
        this.routeOngoing = this.selectedVehicle?.routeOngoing ? this.selectedVehicle?.routeOngoing : 0;
        this.intercom.setPersist('selectedVehicle', this.selectedVehicle)
        this.onSelectItem(this.selectedVehicle);
        this.subscribeToVehicleLocation();
      });
  }

  afterVehicleSearch(searchText: string) {
    this.SearchTextVin = searchText; 
    this.VEHICLE_CURR_PAGE = 1;
    this.getFilterVehicles();
  }

  onSearchClear(){
    this.SearchTextVin = undefined; 
    this.VEHICLE_CURR_PAGE = 1;
    this.getFilterVehicles();
  }

  afterPageSelectedSidebar(page:any){
    this.VEHICLE_CURR_PAGE = page;
    this.getFilterVehicles();
  }

  //Service History Tab
  serviceHistoryTableData() {
    this.vehicleResourceService.getLatestServiceHistoriesByVehicleIdUsingGET(this.selectedCustomerId, this.selectedVehicle.vehicleId).subscribe((resp: any) => {
      this.tableData = resp.content;
      this.createPagination();
    }, (err) => {
        const errorDetail = err?.error.detail || 'undefined';
        const title = this.translateService.instant('COMMON.ERROR_TITLE');
        const desc = this.translateService.instant(errorDetail);
        this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
        this.tableData = [];
        this.paginatedTableData = [];
        this.HISTORY_PAGES = 0;
    });
  }

  createPagination() {
    if (this.tableData.length) {
      this.paginatedTableData = PaginationComponent.processPages(this.tableData, this.HISTORY_PAGES, this.selectedPageSize);
      this.HISTORY_PAGES = this.paginatedTableData.length;
    } else {
      this.paginatedTableData = [[]];
      this.HISTORY_PAGES = this.paginatedTableData.length;
      this.HISTORY_CURR_PAGE = 1;
    }
  }

  afterSelectingPageSize(event) {
    this.selectedPageSize = event.value;
    this.HISTORY_CURR_PAGE = 1;
    this.serviceHistoryTableData();
  }

  afterTablePageSelected(page: any) {
    this.HISTORY_CURR_PAGE = page;
  }

  faluts() {

  }
  loadVehicleLocationMap(fromPaccarCard = false) {
    this.vehicleMap?.dispose();
    let mapCenter = [this.selectedVehicle.longitude || 73.52747, this.selectedVehicle.latitude || 18.74951];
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
    this.vehicleMap.events.add('load', () => {
      this.vehicleMap.imageSprite.add('green-vehicle-icon', 'assets/img/icon/connectedvehicle.svg');
      this.vehicleMap.imageSprite.add('red-vehicle-icon', 'assets/img/icon/notinoperationvehicle.svg');
      this.vehicleMap.imageSprite.add('orange-vehicle-icon', 'assets/img/icon/faultyvehicle.svg');
      this.vehicleMap.imageSprite.add('grey-vehicle-icon', 'assets/img/icon/disconnectedvehicle.svg');
      this.vehicleMap.imageSprite.add('blue-vehicle-icon', 'assets/img/icon/activeVehicle.svg');
      this.vehicleMap.imageSprite.add('vehicle-monitoring-pin', 'assets/img/vehicle_monitoring_pin.png', { pixelRatio: .6 })

      let vaControls = this.vehicleMap.controls.getControls();
      this.vehicleMap.controls.remove(vaControls);
      this.vehicleMap.controls.add(new Atlas.control.ZoomControl(), {
        position: Atlas.ControlPosition.BottomLeft
      });
      this.vehicleMap.controls.add(new FullscreenControl({
        style: 'auto'
      }), {
        position: Atlas.ControlPosition.BottomLeft
      });

    });

    this.vehicleMap.events.add('ready', () => {
      this.rows = [{
        ...this.selectedVehicle
      }];

      if (this.selectedVehicle.latitude && this.selectedVehicle.longitude) {
        this.AddMarkerToTheMap(this.selectedVehicle)
      }

    });
  }


  AddMarkerToTheMap(selectedVehicle) {

    const dataSource = new Atlas.source.DataSource(null, {
      cluster: false,
    });
    this.vehicleMap.sources.add(dataSource);
    let iconName = 'vehicle-monitoring-pin';

    const point = new Atlas.Shape(new Atlas.data.Feature(new Atlas.data.Point([selectedVehicle.longitude, selectedVehicle.latitude]), {
      id: selectedVehicle.vin,
      icon: iconName,
      description: selectedVehicle.vin,
      deviceDetails: selectedVehicle.vin
    }));
    dataSource.add([point]);

    const symbolLayer = new Atlas.layer.SymbolLayer(dataSource, 'icon-marker', {
      iconOptions: {
        image: ['get', 'icon'],
        anchor: 'center',
        ignorePlacement: true,
        allowOverlap: true,
        size: 1
      },
      textOptions: {
        ignorePlacement: true,
        allowOverlap: true
      },
      fadeDuration: 0,
      filter: ['!', ['has', 'point_count']] // Filter out clustered points from this layer.
    });

    this.vehicleMap.layers.add([
      new Atlas.layer.SymbolLayer(dataSource, 'symbol-layer', {
        iconOptions: {
          image: 'none' // Hide the icon image.
        },
        textOptions: {
          textField: ['get', 'point_count_abbreviated'],
          offset: [0, 0],
          color: 'white'
        }
      }),
      symbolLayer
    ]);

    const popup = new Atlas.Popup({
      pixelOffset: [0, 0],
      fillColor: '#172A3F',
      closeButton: false,
    })
    this.popupRef = popup;
    const map2 = this.vehicleMap;
    const popupTemp = this.popupTempRef.nativeElement;

    this.vehicleMap.events.add('mouseover', symbolLayer, function (e: any) {
      popup.close();
      let coordinate = e.shapes[0].getCoordinates();
      popup.setOptions({
        content: popupTemp,
        position: coordinate
      });

      popup.open(map2);
      popupTemp.style.visibility = 'visible';
    });

    this.vehicleMap.events.add('mouseleave', symbolLayer, function (e: any) {
      popup.close();
      popupTemp.style.visibility = 'hidden';
    });


  }

  loadMap(event, currentRow) {
    this.selectedTripDetails = currentRow;
    let vehicleId = this.selectedVehicle.vehicleId;
    this.trackVehicleControllerService.getAllLocationsForVehicleSessionUsingGET(currentRow.trackingSessionId, vehicleId).subscribe(response => {
      this.routeArr = response;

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
          url += "&api-version=1.0&subscription-key=3FWH_Lw3lndw8Pe2af_3lOydNCwgN5Mp7oJjCGw94cA";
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
          //   //   "Authorization" : "3FWH_Lw3lndw8Pe2af_3lOydNCwgN5Mp7oJjCGw94cA", //+ this.map.authentication.getToken(),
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

    }, (err) => {
      this.routeArr = [];
      // NO_LOCATION_DATA_FOUND_FOR_VEHICLE
    });
  }

  refreshCal(){
    this.filesFromDate = null;
    this.filesToDate = null;
    this.showCal = false;
    this.showCal2 = false;
    
  }

  onSelectItem(event) {
    console.log('event',event);
    // To-Do Need to remove after demo
    this.showScheduleNowBool = false;
    if (this.vinSNH === event?.vin) {
      this.showScheduleNowBool = true;
    } 
    
    this.chasis_no = event?.chassisNo;
    this.refreshCal();
    this.routePlanned = event?.routePlanned ? event?.routePlanned : 0;
    this.routeOngoing = event?.routeOngoing ? event.routeOngoing : 0;

    // this.intercom.getPersist('selectedVehicle')
    if (event && event.vehicleId) {
      this.vehicleResourceService.getVehicleUsingGET(event.vehicleId).subscribe(response => {
        this.userPreDistance = this.selectedVehicle.userPrefUnitDistance || this.selectedVehicle.systemDefaultUnitDistance;
        if (this.topicSubscription != undefined) {
          this.unSubscribeLiveLocation();
        }
        this.selectedVehicle = response[0];

        if (this.activeSlide === this.SUMMARY) {
          this.getVehicleCardsData(event);
          this.loadVehicleLocationMap();
        }


        this.subscribeToVehicleLocation();
        this.trackVehicleControllerService.getVehicleAdtnlDetailsUsingGET(this.selectedVehicle.vin).subscribe(respd => {
          this.selectedVehicle.friendlyName = respd.friendlyName;
          this.selectedVehicle.licenceNo = respd.licenceNo

        });
        if (this.activeSlide === this.TRIPS) {
          this.PAGES = 0;
          this.CURR_PAGE = 1;
          this.afterTabSelected(this.TRIPS);
        }
      });
      this.intercom.setPersist('selectedVehicle', event);
      this.getTripSessions();
      if (this.activeSlide === this.SERVICE_HISTORY) {
        this.serviceHistoryTableData();
      }
      this.getOtaUpdateStatus();
    }
  }


  getVehicleCardsData(vehicleData) {
    this.refreshData();
    this.getVehicleHealthData(vehicleData);
    this.getResolutionData(vehicleData);
    this.getActiveFaultData(vehicleData);
    this.getVehicleDtcData(vehicleData);
  }

  refreshData() {
    this.faultArray = [];
    this.resolutionArray = [];
    this.vehicleHealthArray = [];
    this.selectedTripDetails ={};
    this.filteredComponents = [];
  }

  getVehicleDtcData(vehicleData) {
    this.dtcListCritical = [];
    this.dtcListOk = [];
    this.dtcListGood = [];

    this.vehicleResourceService.getVehicleConditionUsingGet(vehicleData.vehicleId).subscribe((res: any) => {
      const excluded = ["Washing", "Software Update", "LVB"];
      this.dtcListCritical = res?.conditions['CRITICAL']?.map(element => {
        return {
          dtcType: excluded.includes(element) ? element : `DTC - ${element}`,
          dtcDescription: ''
        };
      });

      this.dtcListOk = res?.conditions['ATTENTION']?.map(element => {
        return {
         dtcType: excluded.includes(element) ? element : `DTC - ${element}`,
          dtcDescription: ''
        }
      });

      this.dtcListGood = res?.conditions['GOOD']?.map(element => {
        return {
          dtcType: excluded.includes(element) ? element : `DTC - ${element}`,
          dtcDescription: ''
        }
      });
    });

  }

  getActiveFaultData(vehicleData) {
    this.fleetResourceService.getActiveFaultsByVINUsingGET(vehicleData.vin).subscribe(res => {
      this.faultArray = res.activeFaultsDTO;
    })
  }

  getResolutionData(vehicleData) {
    this.fleetResourceService.getResolutionByVinUsingGET(vehicleData.vin).subscribe(res => {
      this.resolutionArray = res.resolutionDtoList;
    })
  }

  getVehicleHealthData(vehicleData) {
    // this.fleetResourceService.getVehicleHealthByVinUsingGET(vehicleData.vin).subscribe((res:any) => {
    //   this.vehicleHealthArray = res.healthAspects;
    //   this.vehicleHealthStatus = res.vehicleHealthStatus
    // })
    this.vehicleResourceService.getVehicleComponentsByVehicleIdUsingGET(this.selectedCustomerId,vehicleData.vehicleId).subscribe((resp:any) => {
      this.userPreDistance = resp.userPrefUnitDistance;
      this.filteredComponents = resp.componentDetailsDTO;
    });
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

  getTripSessions() {
    this.content = [];
    this.dataSource = [];
    this.selectedVehicle = this.intercom.getPersist('selectedVehicle');
    let vehicleId = this.selectedVehicle.vehicleId;
    this.trackVehicleControllerService.getTrackingSessionsForVehicleUsingGET(vehicleId, null, null, null, null, null).subscribe(response => {
      this.showDropdownOptions(response);
      // check unit
      this.userPreDistance = response.content[0].userPrefUnitDistance || response.content[0].systemDefaultUnitDistance;
      if(this.userPreDistance === 'miles') {
        this.content = response.content.map(x => {
          return {
            'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.TRIP_NAME': `Trip_${x.trackingSessionId}`,
            'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.DISTANCE_IN_MILES': this.uptoTwoDecimalData(x.distance),
            'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.DURATION_IN_HRS': x.durationHours,
            'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.AVG_SPEED_MPH': x.avgSpeed,
            'trackingSessionId': x.trackingSessionId,
            'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.STATUS': x.sessionStatus,
            'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.START_TIME': moment(x.sessionStartedAt).format('MMM D, YYYY, h:mm:ss a'),//x.sessionStartedAt,
            'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.END_TIME': moment(x.sessionEndedAt).format('MMM D, YYYY, h:mm:ss a'),
            'FuelConsumption': x.fuelConsumption,
            'Alerts': x.alerts,
            'Driver Name': x.driverName,
            'Trip Score': x.tripScore
          };
        });
      } else  {
        this.content = response.content.map(x => {
          return {
            'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.TRIP_NAME': `Trip_${x.trackingSessionId}`,
            'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.DISTANCE_IN_KM': this.uptoTwoDecimalData(x.distance),
            'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.DURATION_IN_HRS': x.durationHours,
            'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.AVG_SPEED_KPH': x.avgSpeed,
            'trackingSessionId': x.trackingSessionId,
            'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.STATUS': x.sessionStatus,
            'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.START_TIME': moment(x.sessionStartedAt).format('MMM D, YYYY, h:mm:ss a'),//x.sessionStartedAt,
            'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.END_TIME': moment(x.sessionEndedAt).format('MMM D, YYYY, h:mm:ss a'),
            'FuelConsumption': x.fuelConsumption,
            'Alerts': x.alerts,
            'Driver Name': x.driverName,
            'Trip Score': x.tripScore
          };
        });
      }

      this.selectedTripDetails = this.content[0];
      //   this.content.sort((a,b) => b.data.updatedOn.localeCompare(a.data.updatedOn));
      //this.content.sort((a,b) => b.data.createdOn.localeCompare(a.data.createdOn));
      this.dataSourceForSort = this.content;
      this.dataSource = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
      this.PAGES = this.dataSource.length;

    }, (e) => {
      if (e.error.title === 'INVALID_VEHICLE_ID') {
        this.dataSource = [];
        this.PAGES = 0;
        this.content = []
        // this.selectedTripDetails = {}
      }
    })
  }

  showDropdownOptions(res) {
    this.deviceTypeOptions = [];
    this.selectedCols = [];
    let distancePref = res.content[0].userPrefUnitDistance || res.content[0].systemDefaultUnitDistance;
    this.deviceTypeOptions = [
      {
        key: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.TRIP_NAME',
        value: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.TRIP_NAME',
        selected: true
      },
      {
        key: distancePref === 'miles' ? this.DISTANCE_IN_MILES : this.DISTANCE_IN_KM,
        value: distancePref === 'miles' ? this.DISTANCE_IN_MILES : this.DISTANCE_IN_KM,
        selected: true
      },
      {
        key: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.DURATION_IN_HRS',
        value: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.DURATION_IN_HRS',
        selected: true
      },
      {
        key: distancePref === 'miles' ? this.AVG_SPEED_MPH : this.AVG_SPEED_KPH,
        value: distancePref === 'miles' ? this.AVG_SPEED_MPH : this.AVG_SPEED_KPH,
        selected: true
      },
      {
        key: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.STATUS',
        value: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.STATUS',
        selected: true
      },
      {
        key: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.START_TIME',
        value: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.START_TIME',
        selected: false
      },
      {
        key: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.END_TIME',
        value: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.END_TIME',
        selected: false
      },
    ];
    this.deviceTypeOptions.map((item) => {
      if (item.selected) {
        this.selectedCols.push(item.key)
      }
    })
    this.selectedCols.push(' ');
  }

  showTripsTab() {
    this.tabsComp.onClick(this.TRIPS);
  }

  afterTabSelected(tab) {
    
    if(this.activeSlide === tab){
      return;
    }
    this.refreshCal();
    this.activeSlide = tab;
    // if (tab === this.TRIPS) {
    //   // this.getTripSessions();
    //   // this.getFaultCount();
    //   if (this.topicSubscription) {
    //     this.unSubscribeLiveLocation()
    //   }
    //   this.getTripSessions();
    // }
    // else 
    if (tab === this.SUMMARY) {
      this.subscribeToVehicleLocation();
      this.getVehicleCardsData(this.selectedVehicle);
      setTimeout(() => {
        this.loadVehicleLocationMap();

      }, 2000);
      if(this.dataLogFileSetInterval){
        clearInterval(this.dataLogFileSetInterval);
      }
    }
    else if (tab === this.DATA) {
      this.getBlobFilesOfVehicle();
    }
    else if (tab === this.SERVICE_HISTORY) {
      this.serviceHistoryTableData();
      if(this.dataLogFileSetInterval){
        clearInterval(this.dataLogFileSetInterval);
      }
    }
    else if (tab === this.ON_GOING_TRIPS) {
      
    }
  }

  //new data logs
  getSasTokenForDataLogFile(blob: any){
    const blobDetailsReqDTO = {
      blobName: blob.fileName,
      blobUrl: blob.fileUrl
    }
    this.nearRealTimeDeviceLogsResourceService.generateDownloadURLForNearRealTimeLogsUsingPUT(blobDetailsReqDTO).subscribe((resp: any) => {
      this.selectedBlobFileUrl = resp.blobUrl + '?' + resp.sastoken;
      this.selectedBlobFileType = this.getFileType(blob.fileName);
      this.selectedBlobFileName = blob.extractedFileName;
      if(this.isLogFile(this.selectedBlobFileType)) { 
        this.fetchLogFileData();
      }
      this.showContents = true;
    });
  }

  fetchLogFileData() {
    this.http.get(this.selectedBlobFileUrl, { responseType: 'text' }).subscribe(
      data => {
        this.fileContent = data;
        this.loading = false;
      },
      error => {
        this.loading = false; // Hide loader even in case of an error
      }
    );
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
      if (this.isLogFile(this.selectedBlobFileType)) {
        this.fetchLogFileData();
      }
      this.showContents = true;
    }, (error: any) => {
    });
  }

  onFileTypeFilter(event) {
    let files = [];
    if(this.dataLogFileSetInterval){
      clearInterval(this.dataLogFileSetInterval);
    }
    switch (event.value) {
      case this.IMAGES: {
        files = this.blobFilesOfVehicle.filter((ele: any) => this.isImage(this.getFileType(ele.extractedFileName)));
        this.blobFilesOfVehicleFiltered = files;
        this.dataLogPagination();
        // this.listOptionsForFiles = {
        //   ...this.listOptionsForFiles,
        //   list: files
        // };
        break;
      }

      case this.VIDEOS: {
        files = this.blobFilesOfVehicle.filter((ele: any) => this.isVideo(this.getFileType(ele.extractedFileName)));
        this.blobFilesOfVehicleFiltered = files;
        this.dataLogPagination();
        // this.listOptionsForFiles = {
        //   ...this.listOptionsForFiles,
        //   list: files
        // };
        break;
      }

      case this.ALL: {
        this.blobFilesOfVehicleFiltered = this.blobFilesOfVehicle;
        this.dataLogPagination();
        this.getBlobFilesOfDataLogs();
        // this.listOptionsForFiles = {
        //   ...this.listOptionsForFiles,
        //   list: this.blobFilesOfVehicle
        // };
        break;
      }

      case this.LOGS: {
        files = this.blobFilesOfVehicle.filter((ele: any) => this.isLogFile(this.getFileType(ele.extractedFileName)));
        this.blobFilesOfVehicleFiltered = files;
        this.dataLogPagination();

        // this.listOptionsForFiles = {
        //   ...this.listOptionsForFiles,
        //   list: files
        // };
        break;
      }

      case this.OTHERS: {
        files = this.blobFilesOfVehicle.filter((ele: any) => this.isOtherFile(this.getFileType(ele.extractedFileName)));
        this.blobFilesOfVehicleFiltered = files;
        this.dataLogPagination();
        // this.listOptionsForFiles = {
        //   ...this.listOptionsForFiles,
        //   list: files
        // };
        break;
      }
    }
  }

  //new data logs
  getBlobFilesOfDataLogs() {

    this.nearRealTimeDeviceLogsResourceService.getNearRealTimeDeviceLogsUsingGET().subscribe((resp: any) => {
      this.dataLogFiles = resp.blobDetailDTOList;

      resp.blobDetailDTOList?.forEach(ele => {
        let ind = this.blobFilesOfVehicle.findIndex(data => data.fileName === ele.fileName && data.fileUrl === ele.fileUrl);
        if (ind === -1) {
          this.blobFilesOfVehicle.push(ele);
        }
      });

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
      this.blobFilesOfVehicleFiltered = this.blobFilesOfVehicle;
      if (!this.selectedFile) {
        this.selectedFile = this.blobFilesOfVehicleFiltered[0];
        this.onSelectFileItem(this.selectedFile);
      }
      this.dataLogPagination();

      this.listOptionsForFiles = {
        ...this.listOptionsForFiles,
        list: this.blobFilesOfVehicle
      };

    });


    this.dataLogFileSetInterval = setInterval(() => {
      this.nearRealTimeDeviceLogsResourceService.getNearRealTimeDeviceLogsUsingGET().subscribe((resp: any) => {
        this.dataLogFiles = resp.blobDetailDTOList;

        resp.blobDetailDTOList.forEach(ele => {
          let ind = this.blobFilesOfVehicle.findIndex(data => data.fileName === ele.fileName && data.fileUrl === ele.fileUrl);
          if (ind === -1) {
            this.blobFilesOfVehicle.push(ele);
          }
        });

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
        this.blobFilesOfVehicleFiltered = this.blobFilesOfVehicle;
        if (!this.selectedFile) {
          this.selectedFile = this.blobFilesOfVehicleFiltered[0];
          this.onSelectFileItem(this.selectedFile);
        }
        this.dataLogPagination();

        this.listOptionsForFiles = {
          ...this.listOptionsForFiles,
          list: this.blobFilesOfVehicle
        };

      });
    }, 30000);

  }

  getBlobFilesOfVehicle() {
    this.blobFilesOfVehicle = [];
    this.blobFileResourceService.getBlobFilesOfVehicleUsingGET().subscribe((resp: any) => {
      this.blobFilesOfVehicle = [...resp.blobDetailDTOList].filter((item, index, self) =>
        index === self.findIndex((t) => (t.fileName === item.fileName && t.fileUrl === item.fileUrl)));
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
      this.blobFilesOfVehicleFiltered = this.blobFilesOfVehicle;
      if (!this.selectedFile) {
        this.selectedFile = this.blobFilesOfVehicleFiltered[0];
        this.onSelectFileItem(this.selectedFile);
      }
      this.onSelectFileItem(this.selectedFile);
      this.dataLogPagination();
      this.listOptionsForFiles = {
        ...this.listOptionsForFiles,
        list: this.blobFilesOfVehicle
      };

      this.getBlobFilesOfDataLogs();
    }, (error: any) => {
    });
  }

  
  afterFileSearch(searchText: string) {
    if (!searchText) {
      this.getBlobFilesOfDataLogs()
    } else {
      if (this.dataLogFileSetInterval) {
        clearInterval(this.dataLogFileSetInterval);
      }
      this.blobFilesOfVehicleFiltered = this.blobFilesOfVehicle.filter(file => file.extractedFileName.toLowerCase().includes(searchText.toLowerCase()));
    }
    this.DATA_CURR_PAGE = 1;
    this.dataLogPagination();
  }

  dataTabAfterPageSelecting(page) {
    this.DATA_CURR_PAGE = page;
  }

  dataLogPagination() {
    this.paginatedDataFiles = PaginationComponent.processPages(this.blobFilesOfVehicleFiltered, this.DATA_PAGES, 10);
    this.DATA_PAGES = this.paginatedDataFiles.length;
  }

  onSelectFileItem(event) {
    this.isDownloading = false;
    if (event && event.fileName && event.fileUrl) {
      this.loading = true; // Show loader
      this.selectedFile = event;
      this.selectedBlobFile = event;
      // Pause the currently playing video
      const videoElement = document.querySelector('video') as HTMLVideoElement;
      if (videoElement) {
        videoElement.pause();
      }
      const isNewLogFile = this.dataLogFiles.some(
        (file: any) =>
          file.fileName === event.fileName && file.fileUrl === event.fileUrl
      );
      if(isNewLogFile) {
        this.getSasTokenForDataLogFile(event); // handle new log files 
      } else {
        this.getSasTokenForBlobFile(event); //handle old files 
      }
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

  isLogFile(fileType: string): boolean {
    return fileType.toLowerCase().includes('log');
  }

  isOtherFile(fileType: string): boolean {
    const otherFileTypes = ['json', 'xml', 'cfg', 'conf', 'config'];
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
    const updated_error = this.translateService.instant(this.ERROR);
    const updated_start_end_date = this.translateService.instant(this.START_END_DATE);

    if (moment(this.filesFromDate).isAfter(this.filesToDate)) {
      this.intercom.showToaster(updated_error, updated_start_end_date, TOASTER_TYPES.ERROR);
      return;
    }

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
    const updated_invalid_date = this.translateService.instant(this.INVALID_DATE);
    const updated_select_future_date = this.translateService.instant(this.SELECT_FUTURE_DATE);

    this.filesFromDate = date;
    if (this.filesFromDate > new Date()) {
      this.intercom.showToaster(
        updated_invalid_date,
        updated_select_future_date,
        TOASTER_TYPES.ERROR
      );
      this.filesFromDate = null;
      return;
    }
  }

  afterToDateSelected(date) {
    const updated_invalid_date = this.translateService.instant(this.INVALID_DATE);
    const updated_select_future_date = this.translateService.instant(this.SELECT_FUTURE_DATE);
    this.filesToDate = date;
    if (this.filesToDate > new Date()) {
      this.intercom.showToaster(
        updated_invalid_date,
        updated_select_future_date,
        TOASTER_TYPES.ERROR
      );
      this.filesToDate = null;
      return;
    }

  }

  subscribeToVehicleLocation() {
    // this.subscription = this.timer.subscribe(() => {
    //   if (this.selectedVehicle != undefined && this.selectedVehicle.vin) {
    //     //this.map.sources.clear();
    //     this.traceDeviceControllerService.getAssetLastReportedLocationUsingGET(this.selectedVehicle.vin)
    //       .subscribe((resp) => {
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
    if (this.selectedVehicle && this.selectedVehicle['vin']){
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
}

  afterSelectingTimePeriod(event) {
    this.getToFromDates(event);
    this.afterTabSelected(this.TRIPS);

  }

  // afterDrawerTabSelected(tab) {
  // }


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
    const updated_download_complete = this.translateService.instant(this.DOWNLOAD_COMPLETE);
    const updated_csv_download_success = this.translateService.instant(this.CSV_DOWNLOAD_SUCCESS);
    const data_not_found = this.translateService.instant(this.DATA_NOT_FOUND);
    const no_data = this.translateService.instant(this.NO_DATA);

    this.selectionCustomer = JSON.parse(localStorage.getItem('selectedCustomer'));
    this.trackVehicleControllerService.getTrackingSessionsForVehicleUsingGET(this.selectedVehicle.vehicleId).subscribe((resp: any) => {
      const headers = Object.keys(resp.content[0]).toString();
      const main = resp.content.map((item) => {
        return Object.values(item).toString();
      });
      const csv = [headers, ...main].join('\n');

      this.startCSVDownload(csv); // Pass the csv data to the startCSVDownload function
      this.intercom
        .showToaster(
          updated_download_complete,
          updated_csv_download_success,
          TOASTER_TYPES.SUCCESS);
    },

      (error: any) => {
        this.intercom.showToaster(data_not_found,
          no_data, TOASTER_TYPES.ERROR);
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
    this.dataSourceForSort = [...this.dataSourceForSort]
    this.dataSource = PaginationComponent.processPages(this.dataSourceForSort, this.PAGES, this.PER_PAGE)
  }
  afterDateSelected(e) {

  }
  // closeCalc(e) {

  // }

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
    // this.startDialogRef = this.dialog.open(ConfirmationPopupComponent, {
    //   data: {
    //     title: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DASHBOARD.ENABLE_TRACKING',
    //     message: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DASHBOARD.ENABLE_MESSAGE',
    //     subText: '',
    //     popupType: 'start'
    //   }
    // });
    // this.startDialogRef.afterClosed().subscribe((res) => {
    //   if (res.popupType === 'start' && res.action === 'ok') {
    //     this.showSuccessStart();
    //   } else if (res.popupType === 'stop' && res.action === 'ok') {
    //     this.showSuccessStop();
    //     this.startDialogRef.close();
    //     this.popupTempRef.nativeElement.style.visibility = 'hidden';
    //   }
    // })


    const dialogRef = this.dialog.open(PopupComponent, {
      data: {
        title: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DASHBOARD.ENABLE_TRACKING',
        description: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DASHBOARD.ENABLE_MESSAGE',
        confirmButtonText: 'COMMON.YES',
        type: TOASTER_TYPES.CONFIRMATION
      }
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result?.data === "success") {
        this.showSuccessStart();
      }
    });

  }
  openStopConfirmPopup() {
    // this.stopPopup = this.dialog.open(ConfirmationPopupComponent, {
    //   data: {
    //     title: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DASHBOARD.DISABLE_TRACKING',
    //     message: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DASHBOARD.DISABLE_MESSAGE',
    //     popupType: 'stop'
    //   }
    // });
    // this.stopPopup.afterClosed().subscribe((res) => {
    //   if (res.popupType === 'start' && res.action === 'ok') {
    //     this.showSuccessStart();
    //   } else if (res.popupType === 'stop' && res.action === 'ok') {
    //     this.showSuccessStop();
    //     this.stopPopup.close();
    //     this.startDialogRef.close();
    //     this.popupTempRef.nativeElement.style.visibility = 'hidden';
    //     this.popupRef.close();
    //   }
    // })

    const dialogRef = this.dialog.open(PopupComponent, {
      data: {
        title: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DASHBOARD.DISABLE_TRACKING',
        description: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DASHBOARD.DISABLE_MESSAGE',
        confirmButtonText: 'COMMON.YES',
        type: TOASTER_TYPES.CONFIRMATION
      }
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result?.data === "success") {
        this.showSuccessStop();
      }
    });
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
      this.getTripSessions();
      const trackingSessionId = response.trackingSessionId;
      const title = this.translateService.instant('COMMON.SUCCESS');
      const desc = this.translateService.instant('ROUTE_MANAGEMENT.VEHICLE_MONITORING.DASHBOARD.TRACKING_STARTED_SUCCESSFULLY',{id:trackingSessionId} );
      this.intercom.showToaster(title, desc,TOASTER_TYPES.SUCCESS);
    }, (e) => {
      if (e.error.title === 'Vehicle active track session already exist') {
        const title = this.translateService.instant('COMMON.ERROR_TITLE');
        const desc = this.translateService.instant('ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.VEHICLE_ACTIVE');
        this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
      }
    });
  }

  afterSearch({ search, value }) {
    this.searchModel = search;
    this.sortOrder = true;
    if (this.searchModel === '') {
      this.content = this.dataSourceForSort;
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
      this.selectedTripDetails.sessionStatus = 'TERMINATED';
      const trackingSessionId = response[0]?.trackingSessionId;
      const title = this.translateService.instant('COMMON.SUCCESS');
      const desc = this.translateService.instant('ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.TRACKING_STOPPED',{id:trackingSessionId});
      this.intercom.showToaster(title, desc,TOASTER_TYPES.SUCCESS);
      this.getTripSessions();
    });
  }

  afterPageSelected(page) {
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
    if (this.selectedVehicle && this.selectedVehicle['vin']){
    if (this.selectedVehicle['vin'] !== undefined) {
      this.trackDeviceControllerService.unSubscribeByTopicUsingPUT(this.selectedVehicle['vin']).subscribe(data => {
      })
    }
    this.topicSubscription.unsubscribe();
  }
  }

  ngOnDestroy(): void {

    this.unSubscribeLiveLocation();
    this.selectedCustomerSubscription.unsubscribe();
    if(this.dataLogFileSetInterval){
      clearInterval(this.dataLogFileSetInterval);
    }
  }

  handleMsg(msg: any): void {
    let loc = JSON.parse(msg['msg'])
    let vin = msg['topic']
    this.addMarker(vin, loc['latitude'], loc['longitude'])
  }

  getEventGraphArr() {
    let min = this.selectedTripDetails['Duration in Hrs'] * 60;
    let length = min / 5;
    const res = [];
    let chunkSize = Number.isInteger(length) ? length : parseInt((`${length}`).split('.')[0])
    // for(let i=0;i<min;i++){
    this.routeArr.forEach(element => {
      const chunk = this.routeArr.splice(0, chunkSize);
      res.push(chunk);
    })
  }


  // getVehicleStatusBorder(vin, type?) {
  //   if (this.high.includes(vin)) {
  //     return '4px solid #df1e16'
  //   } else if (this.medium.includes(vin) || type != undefined) {
  //     return '4px solid #ffa400'
  //   } else {
  //     return '4px solid #239237'
  //   }
  // }

  getVehicleType() {
    if (this.selectedVehicle) {
      if (this.selectedVehicle.vehicleFuelTypeDTO?.fuelTypeName === 'Electric') {
        return this.translateService.instant(this.BATTERY)
      } else {
        return this.translateService.instant(this.FUEL)
      }
    } 
  }

  getBatteryFuelVal() {
    if (this.selectedVehicle) {
      const value = this.selectedVehicle.vehicleFuelTypeDTO?.fuelBatteryRemaining;
      const unit = this.selectedVehicle.vehicleFuelTypeDTO?.fuelTypeName === 'Electric' ? 
                   '%' : this.selectedVehicle.vehicleFuelTypeDTO?.fuelUnit;
      return value + ' ' + unit;
    }
  }

  uptoTwoDecimalData(num) {
    return (Math.round(num * 100) / 100).toFixed(2);
  }


  redirectToTripDetails() {
    this.router.navigate(['screens/vehicle-mgmt/trip-details']);
  }

  getBorderColorForFault() {
    if (this.selectedVehicle?.faultStatus?.toLowerCase() === 'Out of Service'.toLocaleLowerCase()) {
      return '4px solid #F67570'
    } else if (this.selectedVehicle?.faultStatus?.toLowerCase() === 'Degraded'.toLocaleLowerCase()) {
      return '4px solid #ffa400'
    } else {
      return '4px solid #00B918'
    }
  }

  getBorderColorForHealth(item) {
    if (item?.toLowerCase() === 'LOW'.toLocaleLowerCase()) {
      return '4px solid #F67570'
    } else if (item?.toLowerCase() === 'AVERAGE'.toLocaleLowerCase()) {
      return '4px solid #ffa400'
    } else {
      return '4px solid #00B918'
    }
  }

  getConnectionColor(item) {
    if (this.selectedVehicle && item?.vehicleId === this.selectedVehicle['vehicleId']) {
      return 'selected-card';
  } else {
      return '';
  }
}

  getBorderColor(item) {    
    if (item?.faultStatus?.toLowerCase() === 'Out of Service'.toLocaleLowerCase()) {
      return '5px solid #df1e16'
    } else if (item?.faultStatus?.toLowerCase() === 'Degraded'.toLocaleLowerCase()) {
      return '5px solid #ffa400'
    } else {
      return '5px solid #239237'
    }
  }

  getFiltersForSort() {
    const brands = this.selectedVehicleBrands.length ? this.selectedVehicleBrands.join(',') : undefined;
    const fuelType = this.selectedFuelType ? this.selectedFuelType : undefined;
    const vehicleType = this.selectedVehicleType ? this.selectedVehicleType : undefined;
    this.vehicleResourceService.getFilteredDropdownDataUsingGET(this.selectedCustomerId, brands,fuelType,vehicleType).subscribe((resp: any) => {
      this.vehicleTypes = resp.vehicleTypes;
      this.vehicleBrands = resp.brands;
      this.fuelTypes = resp.fuelTypes;
    });
  }

  toggleFilter() {
    this.showFilter = !this.showFilter;
  }

  closeFilter() {
    this.showFilter = !this.showFilter;
    this.resetLatestFilter();
    this.getFiltersForSort();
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

  resetLatestFilter() {
    if (this.appliedFilterValues.vehicleType !== this.selectedVehicleType ||
      this.appliedFilterValues.fuelType !== this.selectedFuelType ||
      this.appliedFilterValues.vehicleBrands.toString() !== this.selectedVehicleBrands.toString()) {
      this.selectedVehicleType = this.appliedFilterValues.vehicleType;
      this.selectedFuelType = this.appliedFilterValues.fuelType;
      this.selectedVehicleBrands = this.appliedFilterValues.vehicleBrands;
      this.vehicleTypeDrop.value = this.appliedFilterValues.vehicleType;
      this.fuelTypeDrop.value = this.appliedFilterValues.fuelType;
      this.vehicleBrandDrop.value = this.appliedFilterValues.vehicleBrands;
    } else {
      this.selectedVehicleType = '';
      this.selectedFuelType = '';
      this.selectedVehicleBrands = [];
      this.vehicleTypeDrop.value = null;
      this.fuelTypeDrop.value = null;
      this.vehicleBrandDrop.value = [];
    }
  }

  onCloseVehicleBrand(){
    this.getFiltersForSort();
  }
 
  resetFilters() {
    this.appliedFilterValues = {
      vehicleType: '',
      fuelType: '',
      vehicleBrands: []
    };
    this.selectedVehicleType = '';
    this.selectedFuelType = '';
    this.selectedVehicleBrands = [];
    this.vehicleTypeDrop.value = null;
    this.fuelTypeDrop.value = null;
    this.vehicleBrandDrop.value = []; 
    this.getFilterVehicles();
    this.getFiltersForSort();
  }

  onApplyClick() {
    this.appliedFilterValues.vehicleType = this.selectedVehicleType;
    this.appliedFilterValues.fuelType = this.selectedFuelType;
    this.appliedFilterValues.vehicleBrands = this.selectedVehicleBrands;
    this.getFilterVehicles();
    this.showFilter = !this.showFilter;
  }

  onDownloadClick(format: string,event:any) {
    const vehicleCount = this.totalVehicles;
    const fileFormat = format;
    const translatedDescription = this.translateService.instant(
      'ROUTE_MANAGEMENT.VEHICLE_MONITORING.STATUS.VEHICLES_DOWNLOAD_MSG',
      { vehicleCount, fileFormat }, 
    );
    event.target.blur();
    const dialogRef = this.dialog.open(DownloadPopupComponent, {
      data: {
        msg: translatedDescription,
        vehicleCount: this.totalVehicles,
        format: format  
      },
      backdropClass: "blur-background"
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.vehicleResourceService.downloadVehicleComponentsUsingGET(
          this.selectedCustomerId,
          this.selectedVehicleBrands.length ? this.selectedVehicleBrands : undefined,
          this.fleetId?.length ? parseInt(this.fleetId) : undefined,
          format, 
          this.selectedFuelType ? this.selectedFuelType : undefined,
          this.SearchTextVin?.length ? this.SearchTextVin : undefined,
          undefined,  //sort
          undefined,  //Status Filter
          undefined,  // passing vehicleId as undefined for main screen as we need to download data for all vehicles 
          this.selectedVehicleType ? this.selectedVehicleType : undefined
        ).subscribe((resp: any) => {
          if (resp) {
            let fileformat = this.getExtension(format)
            const downloadLink = document.createElement('a');
            downloadLink.href = URL.createObjectURL(resp);
            downloadLink.download = `Total-Vehicle-${this.totalVehicles}.${fileformat}`;
            downloadLink.click();
            this.intercom.showToaster(
              this.translateService.instant('COMMON.SUCCESS'),
              this.translateService.instant('ROUTE_MANAGEMENT.VEHICLE_MONITORING.STATUS.VEHICLE_SUCCESS_MSG',{ vehicleCount, fileFormat: fileFormat.toLowerCase() }),
              TOASTER_TYPES.SUCCESS
            );
          }
        }, (err: any) => {
          if (err.status === 404 && err.error instanceof Blob) {
            // Convert the Blob to text and then parse it as JSON
            err.error.text().then((text: string) => {
              const errorJson = JSON.parse(text);
              const errorDetail = errorJson?.detail || 'undefined';
              const title = this.translateService.instant('COMMON.ERROR_TITLE');
              const desc = this.translateService.instant(errorDetail);
              this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
            });
          }
        });
      }
    });
  }

  getExtension(format) {
    if (format === 'XLS') {
      return 'xlsx'
    }
    else if (format === 'CSV') {
      return 'csv'
    }
    else {
      return 'pdf'
    }
  }

  onViewClick() {
    this.selectedVehicle = this.intercom.getPersist('selectedVehicle');
    if (this.selectedVehicle.vehicleId) {
      this.router.navigate(['/screens/vehicle-mgmt/vehicle-monitoring/comp-list'], {
        queryParams: {
          vehicleId: this.selectedVehicle.vehicleId,
          model: this.selectedVehicle.model,
          fleetId: this.fleetId,
          searchVin: this.SearchTextVin
        }
      });      
    }
  }

  onGoingTrips() {
    this.tabsComp.onClick(this.ON_GOING_TRIPS); 
  }

  onPlanningClick(){
    this.router.navigate(
      ['/screens/driver-mgmt/tms-dashboard/' + this.selectedVehicle?.vin],
      { queryParams: { vehicleId: this.selectedVehicle.vehicleId } }
    );
  }


  // get OTA updates 
  getOtaUpdateStatus() {
    this.vehicleCampaignResourceService.getVehicleIdListUsingGET(this.selectedVehicle.vehicleId).subscribe(
      (resp: any) => {
        this.otaUpdates = resp;
      }, (err) => {
        console.error(err);
      }
    );
  }

  onFaultClick(fault) {
    // use fault.reasonCode in future
    this.ngxSpinnerService.show();
    this.trace2FixControllerService.getDtcDetailsUsingGET(fault.reasonCode).subscribe(res => {
      this.ngxSpinnerService.hide();
      const vehicleFaultConditionPopup = this.dialog.open(T2FPopupComponent, {
        data: {
          resolutionList: res.details,
          timeRequired: res.timeRequired,
          faultHeading: fault.reasonCode
        }
      });
    }, (error) => {
      this.ngxSpinnerService.hide();
      this.intercom.showToaster(error.error.detail, '', TOASTER_TYPES.ERROR);
    });

  }

}

