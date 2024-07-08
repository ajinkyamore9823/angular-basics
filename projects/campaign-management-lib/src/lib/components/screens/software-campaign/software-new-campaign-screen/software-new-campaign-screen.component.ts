import { ThrowStmt } from '@angular/compiler';
import { AfterViewInit, Component, OnChanges, OnInit, SimpleChange, SimpleChanges, ViewChild, Input, EventEmitter, Output, OnDestroy } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { CampaignRequestResourceService, PackageVersionResourceService, DeviceTypeControllerService, DeviceGroupControllerService, DeviceControllerService } from 'api-lib';
import * as Atlas from 'azure-maps-control';
import * as AtlasDrawingTools from 'azure-maps-drawing-tools';
import { PaginationComponent } from 'common-lib';
import { IntercomService } from 'common-lib';
import { TOASTER_TYPES } from 'common-lib';
import { CreateCampaignPopupComponent } from '../../../shared/create-campaign-popup/create-campaign-popup.component';
import { CreateSoftwareCampaignComponent } from '../create-software-campaign/create-software-campaign.component';
import { FormGroup } from '@angular/forms';
import { Subscription } from "rxjs";
import { TranslateService } from '@ngx-translate/core';
declare let FullscreenControl;

@Component({
  selector: 'lib-soft-new-campaign-screen',
  templateUrl: './software-new-campaign-screen.component.html',
  styleUrls: ["../../common-screen.scss", "./software-new-campaign-screen.component.scss"]
})
export class SoftwareNewCampaignScreenComponent implements OnInit, OnChanges, AfterViewInit, OnDestroy {

  PACKAGE_REPOSITORIES = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.PACKAGE_REPOSITORIES';
  DEVICES = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.DEVICES';
  CAMPAIGN = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.CAMPAIGN';
  PACKAGE_ERROR = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.PACKAGE_ERROR';
  PACKAGE_ERROR_DESC = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.PACKAGE_ERROR_DESC';
  SELECT_DEVICE_TYPE = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.SELECT_DEVICE_TYPE';
  SELECT_DEVICE_TYPE_DESC = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.SELECT_DEVICE_TYPE_DESC';

  selectedCustomerSubscription: Subscription;
  selectedCustomerId;
  isDisabled: boolean = true;
  createDBtn = 'Create Campaign'
  contentOptions = {
    createBtn: this.createDBtn,
    cancleBtn: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.CANCEL',
    tab: ['SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.NEW_CAMPAIGN'],
    onCreateClicked: this.createCampaign.bind(this), // Bind the method here
    onCancleClicked: this.goBack.bind(this),
    isDisabled: this.isDisabled
  };
  @Input() newCampaignForm: FormGroup;
  @ViewChild('swcDeviceType') elDeviceType: any;
  @ViewChild('swcConnectionState') elConnectionState: any
  @ViewChild('swcFaultSelection') elFaultSelection: any
  @ViewChild('swcOperationalState') elOperationalState: any
  @ViewChild('ndgFPg') elPagination: any

  showView = 'grid';
  showMtCheckbox = true;
  selectedConState: string;
  map: Atlas.Map;
  mapKey: string;
  mapCenter: any;
  drawingManager: AtlasDrawingTools.drawing.DrawingManager;
  lng: any = [];
  lat: any = [];
  activeTab: string = this.PACKAGE_REPOSITORIES;
  tabs = [this.PACKAGE_REPOSITORIES, this.DEVICES, this.CAMPAIGN];
  packageDetails = [];
  deviceOptions = [
    {
      device: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.DEVICES'
    },
    {
      device: 'COMMON.DEVICE_GROUPS'
    }
  ];
  selectedDeviceOption: string;
  selectedDeviceType: string;
  devices = [];
  filteredDevices: any;
  deviceGroups = []
  selectedConnectionStatus = 'COMMON.ANY_STATUS';
  selectedFaultsStatus: any;
  selectedOperationalStatus = 'COMMON.ANY_STATUS';
  searchModel: string;
  mapEnabled = false;
  goClicked = false;
  checked: any;
  deviceTypes = [];
  isLoading: boolean = true;
  packageDataSource = new MatTableDataSource<any>();
  filterCriteria = {
    deviceTypeId: '',
    selectedConnectionStatus: '',
    selectedFaultsStatus: '',
    selectedOperationalStatus: '',
    location: {},
    selectedBusIds: "",
    selectedAgencies: "",
    selectedFacilities: "",
    selectedDevicePositions: "",
    selectedOperators: "",
    selectedStations: "",
    selectedSubStations: "",
    selectedStationDevicePosition: "",
    selectedGateArray: "",
    selectedArrayPosition: ""
  };
  selectedDevice = this.DEVICES;
  listOptions = {
    sortKeys: ['groupName', 'deviceCount'],
    sortLabels: ['DEVICE GROUP NAME', 'DEVICE COUNT'],
    list: [{}],
    onSelectItem: this.onSelectItem.bind(this),
    paginationEnabled: true
  };
  rows = [];
  theme: any;

  selectedDevicesView: any;
  createCampaignData = {
    packageName: '',
    contentType: 'SOFTWARE',
    devices: [],
    packageData: {},
    deviceGroupId: null,
    targetType: '',
    targetTypeId: null
  }
  packageDataCount: number = null;
  PAGES = 1;
  PER_PAGE = 18;
  CURR_PAGE = 1;


  conectionStatuses = [
    {
      status: 'COMMON.ANY_STATUS'
    },
    {
      status: 'COMMON.CONNECTED'
    },
    {
      status: 'COMMON.DISCONNECTED'
    }
  ];
  operationalStatuses = [
    {
      status: 'COMMON.ANY_STATUS'
    },
    {
      status: 'COMMON.IN_OPERATION'
    },
    {
      status: 'COMMON.NOT_IN_OPERATION'
    }
  ]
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
  faultsList: [];
  faultSelectionArr = [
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
    }];

  faultSelectionType = 'COMMON.UNFILTERED';
  packageSelectedCheck: boolean = false;
  @ViewChild('child') child: any;
  @ViewChild('forCampBtnValue') forCampBtnValue: any;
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
      value: 'busId'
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
  sortOptionsForBusValidator = [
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

  sortOptionsForTVM = [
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
      key: 'COMMON.SORT_BY_STATION_NAME',
      value: 'stationName'
    },
    {
      key: 'COMMON.SORT_BY_SUBSTATION_NAME',
      value: 'substationName'
    },
    {
      key: 'COMMON.SORT_BY_STATION_DEVICE_POSITION',
      value: 'stationDevicePosiition'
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

  sortOptionsForGATE = [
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
      key: 'COMMON.SORT_BY_STATION_NAME',
      value: 'stationName'
    },
    {
      key: 'COMMON.SORT_BY_SUBSTATION_NAME',
      value: 'substationName'
    },
    {
      key: 'COMMON.SORT_BY_STATION_DEVICE_POSITION',
      value: 'stationDevicePosiition'
    },
    {
      key: 'COMMON.SORT_BY_GATE_ARRAY',
      value: 'arrayName'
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
  // showMenu = false;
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
  dataViewOptions = [
    {
      key: 'COMMON.OPERATIONAL_STATUS'
    },
    {
      key: 'COMMON.FAULT_STATUS'
    },
    {
      key: 'COMMON.AGENCY_NAME'
    },
    {
      key: 'COMMON.OPERATIOR_NAME'
    },
    {
      key: 'COMMON.FACILITY_NAME'
    },
    {
      key: 'COMMON.BUS_ID'
    },
    {
      key: 'COMMON.DEVICE_POSITION'
    }
  ];
  sortType = [];
  searchSelectedModel: string;
  filteredSelectedDevices: any;
  selectedDevicesForFilter: any = [];
  devicesForFilter: any = [];
  @ViewChild('menu') menu;
  @ViewChild(CreateSoftwareCampaignComponent)
  private childComponent: CreateSoftwareCampaignComponent;

  @Input() public showMenu = false;
  selectedBusIds = [];
  agencies = []
  selectedAgency: any;
  selectedOperator: any
  operators = []
  busIds = []
  selectedBusId: any;
  facilities = []
  selectedFacility: any;
  busPositions = [];
  devicePositions = [];
  isHierarchyDisabled = true;
  isDevicePosition = true;
  currentSelectedFilter = '';
  hierarchyOrder = ['agency', 'operator', 'facility', 'busId', 'devicePosition'];
  devicesFound = 0;
  selectedDeviceGroup: any;
  selectCols = [
    {
      name: 'COMMON.OPERATIONAL_STATUS',
      value: 'operationalStatus',
      selected: true
    },
    {
      name: 'COMMON.FAULT_CODES',
      value: 'activeFaults',
      selected: true
    },
    {
      name: 'COMMON.AGENCY_NAME',
      value: 'agencyName'
    },
    {
      name: 'COMMON.OPERATIOR_NAME',
      value: 'operatorName'
    },
    {
      name: 'COMMON.FACILITY_NAME',
      value: 'facilityName'
    },
    {
      name: 'COMMON.BUS_ID',
      value: 'busId'
    },
    {
      name: 'COMMON.DEVICE_POSITION',
      value: 'position'
    },
    {
      name: 'COMMON.STATION_NAME',
      value: 'stationName'
    },
    {
      name: 'COMMON.SUB_STATION_NAME',
      value: 'subStationName'
    },
    {
      name: 'COMMON.STATION_DEVICE_POSITION_BOX',
      value: 'stationDevicePosition'
    },
    {
      name: 'COMMON.GATE_ARRAY_NAME',
      value: 'arrayName'
    }
  ];
  cols = [];
  selectedTableColumn: any = "2 : Values Selected";
  currentDeviceType: any;
  stations = [];
  selectedStation: any;
  subStation = [];
  selectedSubStation: any;
  stationDevicePositions = [];
  selectedStationDevicePosition: any;
  gateArray = [];
  selectedGateArray: any;
  arrayPositions = [];
  selectedArrayPosition: any;
  selectedPackage: {};
  selectedDevicesCount: number;

  constructor(private intercom: IntercomService,
    private route: ActivatedRoute, private router: Router, private dialog: MatDialog
    , private deviceGroupControllerService: DeviceGroupControllerService, private packageVersionResourceService: PackageVersionResourceService, private deviceTypeControllerService: DeviceTypeControllerService, private deviceController: DeviceControllerService, private translateService:TranslateService
  ) {
    this.cols = ['operationalStatus', 'activeFaults']
  }
  ngAfterViewInit(): void {
    if (localStorage.getItem('selectedPackageVersionId') !== undefined) {
      this.createCampaignData['packageData'] = JSON.parse(localStorage.getItem('selectedPackageVersionId'))['data'];
      this.packageDataCount = 1;
    }
    console.log('Selected Package ng:', this.selectedPackage);
    console.log('Selected Devices Count:', this.selectedDevicesCount);
  }

  afterColSelect(event) {
    this.cols = [...event.split(',')];
  }

  changeView(view: string) {
    this.showView = view;
  }

  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }

  ngOnInit(): void {

    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data?.customerId
      this.getAllPackages();
    });
    console.log('crefilenameateCampaignData11:', this.createCampaignData);

    this.intercom.setSelectedModule('software-mgmt');

    this.getDeviceTypes();
    //this.getDeviceGroups();
    this.getActiveFaults();

    document.addEventListener('click', (e) => {
      if (this.menu && !this.menu.nativeElement.contains(e.target)) {
        this.showMenu = false;
      }
    });
  }

  ngOnChanges(changes: SimpleChanges) {


  }


  getActiveFaults() {
    this.deviceController.getActiveFaultsUsingGET().subscribe((x: any) => {
      // this.faultsList = x.content;
    })
  }

  changeRadioButton(val, type) {
    if (type === 'selectedConnectionStatus') {
      console.log('selectedConnectionStatus changed', val)
      if (val === 'COMMON.DISCONNECTED') {
        this.filterCriteria.selectedConnectionStatus = 'Offline';
      } else {
        this.filterCriteria.selectedConnectionStatus = val;
      }
    }
    if (type === 'selectedFaultsStatus') {
      console.log('selectedFaultsStatus changed', val)
      this.filterCriteria.selectedFaultsStatus = val;

    }
    if (type === 'selectedOperationalStatus') {
      console.log('selectedOperationalStatus changed', val)
      this.filterCriteria.selectedOperationalStatus = val;

    }
    this.searchDevices();

  }

  clickedRadioButton(val, type) {
    if (type === 'selectedConnectionStatus' && val === this.filterCriteria.selectedConnectionStatus) {
      this.filterCriteria.selectedConnectionStatus = '';
      this.selectedConnectionStatus = undefined;
      console.log('selectedConnectionStatus clicked', this.filterCriteria.selectedConnectionStatus)

    }
    if (type === 'selectedFaultsStatus' && val === this.filterCriteria.selectedFaultsStatus) {
      this.filterCriteria.selectedFaultsStatus = '';
      this.selectedFaultsStatus = undefined;
      console.log('selectedFaultsStatus clicked', this.filterCriteria.selectedFaultsStatus)

    }
    if (type === 'selectedOperationalStatus' && val === this.filterCriteria.selectedOperationalStatus) {
      this.filterCriteria.selectedOperationalStatus = '';
      this.selectedOperationalStatus = undefined;
      console.log('selectedOperationalStatus clicked', this.filterCriteria.selectedOperationalStatus)

    }
    this.searchDevices();

  }

  createCampaign() {
    const updated_package_error = this.translateService.instant(this.PACKAGE_ERROR);
    const updated_package_error_desc = this.translateService.instant(this.PACKAGE_ERROR_DESC);

    console.log('createCampaign method called');
    if (this.activeTab === this.PACKAGE_REPOSITORIES) {
      if (this.packageDataCount === null || this.packageDataCount === 0) {
        this.intercom.showToaster(updated_package_error, updated_package_error_desc, TOASTER_TYPES.ERROR);
        return;
      }


      this.selectedPackage = this.createCampaignData.packageData;
      this.selectedDevicesCount = this.createCampaignData.devices.length;
      console.log('selectedDevicesCount in Parent:', this.selectedDevicesCount);
      console.log('selectedPackageData in parent', this.selectedPackage);
      this.activeTab = this.DEVICES;
      this.selectedTab(this.DEVICES);

      // this.contentOptions.createBtn = 'Create Campaign';
      this.child.selectTab(1);
      this.forCampBtnValue.changeSftCampBtn();
      this.checkPageValidation();


    } else if (this.activeTab === this.DEVICES) {
      this.contentOptions.createBtn = 'Create Campaign';
      this.child.selectTab(2);
      this.activeTab = this.CAMPAIGN;
      this.selectedTab(this.CAMPAIGN);

    }

    this.childComponent.onCreateCampaignClicked();
  }


  goBack() {
    this.router.navigateByUrl('/screens/campaign-management/software-list');
  }

  selectedTab(tab) {
    this.activeTab = tab;
    if (tab === this.DEVICES) {
      //this.packageDataCount = 0;
      //this.createCampaignData.devices = []
      setTimeout(() => {
        this.checkPageValidation();
      }, 500);
      this.getDeviceGroups();
      this.PAGES = this.devices.length;
      this.CURR_PAGE = 1;
    } else if (tab === this.CAMPAIGN) {
      this.CURR_PAGE = 1;
      this.PAGES = this.packageDataSource.data.length;

    }


  }

  getAllPackages() {
    this.isLoading = true;
    this.packageVersionResourceService.getPackageVersionBySearchCriteriaUsingPOST({ filter_criteria: '{"content_type":"SOFTWARE"}' } as any, this.selectedCustomerId, null, 'APPROVED', 0, 1000).subscribe((x: any) => {
      x.content.sort((a, b) => b.updatedOn.localeCompare(a.updatedOn));
      this.packageDetails = x.content;
      this.packageDataSource.data = this.packageDetails.map((x: any) => {
        return { 'NAME': x.title, 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.DESCRIPTION': x.description, 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.DEVICE_TYPE': x.targetType, 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.EFFECTIVE_DATE': new Date(x.activationTime).toLocaleTimeString('en-US', { year: "numeric", month: "short", day: "numeric" }), 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.UPLOADED_BY': x.createdBy, data: x }

      });
      this.packageDataSource.data = PaginationComponent.processPages(this.packageDataSource.data, this.PAGES, this.PER_PAGE);
      this.PAGES = this.packageDataSource.data.length;
      console.log('package data', x, this.packageDataSource.data);
      this.isLoading = false;
    });
  }

  afterSelectingDevice(event) {
    this.selectedDevice = event.device;
    if (event.device !== 'Device Groups') {
      this.selectedDeviceOption = event.device;
      this.createCampaignData.deviceGroupId = null;
      this.devices = [];
      this.createCampaignData.devices = []
      this.showMtCheckbox = true;
    } else {
      this.selectedDeviceOption = event.device;
      this.devices = [];
      this.createCampaignData.devices = []
      this.showMtCheckbox = false;
      this.getDeviceGroups();
    }
    this.checkPageValidation();
    this.devicesFound = this.devices.length;
    this.resetFilter();
    // console.log("device selected",event.device,this.createCampaignData.deviceGroupId);

  }
  afterSelectingConnection(event) {
    this.currentSelectedFilter = '';
    this.selectedConnectionStatus = event.status;
    const updatedEventStatus = this.translateService.instant(event.status);
    let connectedStatus = this.translateService.instant('COMMON.CONNECTED');
    if (event.status === 'COMMON.DISCONNECTED') {
      this.filterCriteria.selectedConnectionStatus = 'Offline';
    } else if (connectedStatus === updatedEventStatus) {
      this.filterCriteria.selectedConnectionStatus = 'Connected';
    }
    else {
      this.filterCriteria.selectedConnectionStatus = event.status;
    }
    this.searchDevices();

  }
  afterFaultSelection(event) {
    this.currentSelectedFilter = '';
    this.faultSelectionType = event.type;
    if (this.faultSelectionType === "COMMON.SELECT_FAULT_CODE") {
      this.getActiveFaults();
    } else {
      this.filterCriteria.selectedFaultsStatus = event.type;
      this.searchDevices()
    }
  }
  afterSelectingFaults(event) {
    this.currentSelectedFilter = '';
    if (event) {
      this.filterCriteria.selectedFaultsStatus = JSON.stringify(event.split(',')); //event.type;
    } else {
      this.filterCriteria.selectedFaultsStatus = "";
    }
    this.searchDevices();
  }
  afterSelectingOperationalStatus(event) {
    this.currentSelectedFilter = '';
    // event.status = event.status.replace("Not In Operation", "Not in operation");
    // this.filterCriteria.selectedOperationalStatus = event.status;
    // this.selectedOperationalStatus = event.status;
    let updatedStatus = this.translateService.instant(event.status);
    let notInOperation = this.translateService.instant('COMMON.NOT_IN_OPERATION');
    let InOperation = this.translateService.instant('COMMON.IN_OPERATION');
    let anyStatus = this.translateService.instant('COMMON.ANY_STATUS');
    if (updatedStatus === notInOperation) {
      updatedStatus = 'Not in operation';
    } else if (updatedStatus === InOperation) {
      updatedStatus = 'In Operation';
    } else if (updatedStatus === anyStatus) {
      updatedStatus = 'Any Status';
    }
    this.filterCriteria.selectedOperationalStatus = updatedStatus;
    this.selectedOperationalStatus = updatedStatus;
    this.searchDevices();
  }
  afterSelectingDeviceType(event) {
    this.currentSelectedFilter = 'deviceType';
    this.currentDeviceType = event;
    this.selectedDeviceType = event.deviceType;
    this.filterCriteria.location = {}
    this.createCampaignData.targetType = event.deviceType;
    this.createCampaignData.targetTypeId = event.deviceTypeId;
    this.filterCriteria.deviceTypeId = '' + event;
    this.filterCriteria.selectedAgencies = "";
    this.selectedAgency = undefined;
    this.agencies = [];
    this.filterCriteria.selectedOperators = "";
    this.selectedOperator = undefined;
    this.operators = [];
    this.filterCriteria.selectedStations = "";
    this.stations = [];
    this.selectedStation = undefined;
    this.filterCriteria.selectedSubStations = "";
    this.subStation = [];
    this.selectedSubStation = undefined;
    this.filterCriteria.selectedStationDevicePosition = "";
    this.stationDevicePositions = [];
    this.selectedStationDevicePosition = undefined;
    this.filterCriteria.selectedGateArray = "";
    this.gateArray = [];
    this.selectedGateArray = undefined;
    this.filterCriteria.selectedFacilities = "";
    this.selectedFacility = undefined;
    this.facilities = [];
    this.filterCriteria.selectedBusIds = "";
    this.selectedBusId = undefined;
    this.busIds = [];
    this.filterCriteria.selectedDevicePositions = "";
    this.devicePositions = [];
    if (this.selectedDeviceType == "27") {
      this.sortOptions = [...this.sortOptionsForGATE]
    } else if (this.selectedDeviceType == "30") {
      this.sortOptions = [...this.sortOptionsForTVM]
    } else {
      this.sortOptions = [...this.sortOptionsForBusValidator]
    }
    this.filterCriteria.selectedConnectionStatus = "";
    this.filterCriteria.selectedFaultsStatus = "";
    this.filterCriteria.selectedOperationalStatus = "";
    this.selectedConnectionStatus = undefined;
    this.selectedFaultsStatus = undefined;
    this.selectedOperationalStatus = undefined;
    this.faultSelectionType = undefined;
    this.elConnectionState.resetLabel();
    this.elOperationalState.resetLabel();
    this.elFaultSelection.resetLabel();
    this.searchDevices();
    this.checkPageValidation();
    console.log("this.filterCriteria.deviceTypeId",this.filterCriteria.deviceTypeId)

  }
  updateSearchModel($event: string) {
    const text = $event.toLowerCase();
    if (text) {
      let filterData = this.devicesForFilter.filter((x: any) => {
        if (x.serialNo.toLowerCase().includes(text)) {
          return x;
        }
      });
      this.devices = PaginationComponent.processPages(filterData, 0, this.PER_PAGE)
      this.PAGES = this.devices.length;
      this.CURR_PAGE = 1;
      this.elPagination.resetPage();
      this.devicesFound = filterData.length;
      console.log('filtered devices on search text', this.devices, this.filteredDevices);
    } else {
      this.devices = PaginationComponent.processPages(this.devicesForFilter, 0, this.PER_PAGE)
      this.PAGES = this.devices.length;
      this.CURR_PAGE = 1;
      this.elPagination.resetPage();
      this.devicesFound = this.devicesForFilter.length;
    }
  }

  updateSelectedSearchModel($event: string) {
    const text = $event.toLowerCase();
    if (text) {
      this.selectedDevicesView = this.selectedDevicesForFilter.filter((x: any) => {
        if (x.serialNo.toLowerCase().includes(text)) {
          return x;
        }
      });
    } else {
      this.selectedDevicesView = this.createCampaignData.devices; //this.selectedDevices;
    }
  }

  afterSelectingSortParams(event, type?: any) {
    let previousSortKey = []
    previousSortKey = [...this.sortType]
    this.sortType = [];
    const isSortViewClicked = true;
    if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_OPERATIONAL_STATUS') {
      this.sortType.push('operational_status:asc');
    } else if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_FAULT_STATUS') {
      this.sortType.push('fault_status:asc');
    } else if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_ASCENDING') {
      if (type === 'deviceGroup') {
        this.sortType.push('serial_no,asc');
      } else {
        this.sortType.push('serial_no,asc');
      }
    } else if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DESCENDING') {
      if (type === 'deviceGroup') {
        this.sortType.push('serial_no,desc');
      } else {
        this.sortType.push('serial_no,desc');
      }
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
    } else if (event.key === 'COMMON.SORT_BY_STATION_NAME') {
      this.sortType.push('station_name:asc');
    } else if (event.key === 'COMMON.SORT_BY_SUBSTATION_NAME') {
      this.sortType.push('sub_station_name:asc');
    } else if (event.key === 'COMMON.SORT_BY_STATION_DEVICE_POSITION') {
      this.sortType.push('position_name:asc');
    } else if (event.key === 'COMMON.SORT_BY_GATE_ARRAY') {
      this.sortType.push('array_name:asc');
    }
    if (this.sortType.length > 0 && previousSortKey[0] === this.sortType[0]) {
      this.sortType[0] = this.sortType[0].replace(":asc", ":desc");
    }
    if (type !== 'deviceGroup') {
      this.searchDevices(isSortViewClicked);
    } else {
      console.log('current roup', this);
      this.getDeviceByGroupId(this.selectedDeviceGroup.deviceGroupId);
    }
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
  selectedViewOptions(event, option) {
    if (option.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SELECT_ALL_SHOWN_ON_PAGE') {
      this.devices[this.CURR_PAGE - 1].forEach((x: any) => {
        if (!x.isChecked) {
          this.onSelectDevice(x);
        }
        x.isChecked = true;
      });
    } else if (option.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SELECT_ALL_DEVICES') {
      this.devicesForFilter.forEach((x: any) => {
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
      this.devicesForFilter.forEach((x: any) => {
        if (x.isChecked) {
          this.onSelectDevice(x);
        }
        x.isChecked = false;
      });
    }
    this.showMenu = false;
  }

  afterSelectingDataView(event) {
  }

  onGoClicked() {
    this.onFilter()
  }

  checkPageValidation() {
    if (this.packageDataCount > 0 && this.createCampaignData.devices.length > 0) {
      this.isDisabled = false;
    }
    else {
      this.isDisabled = true;
    }
    this.contentOptions.isDisabled = this.isDisabled;
  }


  onMapClicked() {
    this.mapEnabled = !this.mapEnabled;

    setTimeout(() => {
      this.loadMap();
    }, 500);
  }

  getDeviceTypes() {
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data?.customerId;
      if (this.selectedCustomerId) {
        this.deviceTypeControllerService.getDeviceTypesUsingGET(this.selectedCustomerId,1, 100).subscribe((x: any) => {
          this.deviceTypes = x.content;
          console.log('deviceTypes', this.deviceTypes);

        });
      }
    });
  }

  getDeviceGroups() {
    // this.deviceGroupControllerService.getDeviceGroupsUsingGET(1, 1000).subscribe((x: any) => {
    this.deviceGroups.length = 0;
    this.listOptions.list.length = 0;
    let selectedCustomer = this.intercom.getPersist('selectedCustomer');
    let packageDetails = localStorage.getItem('selectedPackageVersionId');
    if (packageDetails !== null) {
      packageDetails = JSON.parse(packageDetails);
    }
    let dgSearchCriteria = `{\"$and\":[{\"customer_id\":${selectedCustomer.customerId}},{\"\device_type":\"${packageDetails['data']['targetType']}\"}]}`;
    this.deviceGroupControllerService.getDevicesWithFilterUsingPOST({ filterCriteria: dgSearchCriteria } as any, 0, 1000).subscribe((x: any) => {
      console.log('device groups>>>>>>>>>>>>>>>>>>>>>>', x);
      this.deviceGroups = x.content;
      this.listOptions.list = this.deviceGroups;
    })
  }

  locationQueryGen(loc) {
    let qeuryArr = []
    if (loc.long != null) {
      qeuryArr.push(`\"long\":${loc.long}`)
    }
    if (loc.lat != null) {
      qeuryArr.push(`\"lat\":${loc.lat}`)
    }
    if (loc.radius != null) {
      qeuryArr.push(`\"radius\":${loc.radius}`)
    }
    return `{\"location\":{${qeuryArr.join(',')}}}`

  }
  objectExists(key, value, arr) {
    return arr.some(function (el) {
      return el[key] === value;
    });
  }


  afterSelectingAgency(event) {
    this.currentSelectedFilter = 'agency';
    if (event) {
      this.filterCriteria.selectedAgencies = JSON.stringify(event.split(','));
    } else {
      this.filterCriteria.selectedAgencies = "";
    }
    this.searchDevices();
  }
  afterSelectingOperator(event) {
    this.currentSelectedFilter = 'operator';
    if (event) {
      this.filterCriteria.selectedOperators = JSON.stringify(event.split(','));
    } else {
      this.filterCriteria.selectedOperators = "";
    }
    this.searchDevices();
  }
  afterSelectingFacility(event) {
    this.currentSelectedFilter = 'facility';
    if (event) {
      this.filterCriteria.selectedFacilities = JSON.stringify(event.split(','));
    } else {
      this.filterCriteria.selectedFacilities = "";
    }
    this.searchDevices();
  }
  afterSelectingStation(event) {
    this.currentSelectedFilter = 'station';
    if (event) {
      this.filterCriteria.selectedStations = JSON.stringify(event.split(','));
    } else {
      this.filterCriteria.selectedStations = "";
    }
    this.searchDevices();
  }
  afterSelectingSubStation(event) {
    this.currentSelectedFilter = 'subStation';
    if (event) {
      this.filterCriteria.selectedSubStations = JSON.stringify(event.split(','));
    } else {
      this.filterCriteria.selectedSubStations = "";
    }
    this.searchDevices();
  }
  afterSelectingStDevicePositions(event) {
    this.currentSelectedFilter = 'stationDevicePosition';
    if (event) {
      this.filterCriteria.selectedStationDevicePosition = JSON.stringify(event.split(','));
    } else {
      this.filterCriteria.selectedStationDevicePosition = "";
    }
    this.searchDevices();
  }
  afterSelectingGateArray(event) {
    this.currentSelectedFilter = 'gateArray';
    if (event) {
      this.filterCriteria.selectedGateArray = JSON.stringify(event.split(','));
    } else {
      this.filterCriteria.selectedGateArray = "";
    }
    this.searchDevices();
  }
  afterSelectingArrayPosition(event) {

    this.currentSelectedFilter = 'arrayPosition';
    if (event) {
      let arr = []

      if (typeof event === 'number') {
        arr.push(event);
      } else {
        arr = event.split(',');
      }
      arr = arr.map(Number);
      let str = JSON.stringify(arr);
      this.filterCriteria.selectedArrayPosition = str;
    }
    else {
      this.filterCriteria.selectedArrayPosition = ""
    }
    this.searchDevices();
  }
  afterSelectingBusId(event) {
    this.currentSelectedFilter = 'busId';
    if (event) {
      let arr = []
      if (typeof event === 'number') {
        arr.push(event);
      } else {
        arr = event.split(',');
      }
      arr = arr.map(Number);
      this.selectedBusIds = arr;
      let str = JSON.stringify(arr);
      this.filterCriteria.selectedBusIds = str;
      // this.getBusPositions(arr);
    } else {
      this.selectedBusIds = [];
      this.filterCriteria.selectedBusIds = "";
      this.devicePositions = [];
      this.filterCriteria.selectedDevicePositions = "";
      // this.getBusPositions([]);
    }
    this.searchDevices();
  }

  afterSelectingPositions(event) {
    this.currentSelectedFilter = 'devicePosition';
    if (event) {
      let arr = []

      if (typeof event === 'number') {
        arr.push(event);
      } else {
        arr = event.split(',');
      }
      arr = arr.map(Number);
      let str = JSON.stringify(arr);
      this.filterCriteria.selectedDevicePositions = str;
    }
    else {
      this.filterCriteria.selectedDevicePositions = ""
    }
    this.searchDevices();
  }

  getHierarchyData(filter) {
    this.isHierarchyDisabled = false;
    this.deviceController.getDeviceWithFilterUsingPOST(filter).subscribe((response: any) => {


      if (response.gateArray && response.gateArray.length) {
        response.gateArray = response.gateArray.filter(item => {
          return item.arrayName !== null
        })
      }


      switch (this.currentSelectedFilter) {
        case 'deviceType': this.agencies = response.agencies;
          this.operators = response.operators;
          this.facilities = response.facilities;
          this.stations = response.station;
          this.subStation = response.subStation;
          this.gateArray = response.gateArray;
          if (response.positionName) {
            this.stationDevicePositions = response.positionName.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          if (response.vehicleId) {
            this.busIds = response.vehicleId.map(item => {
              if (item) {
                return { busId: item }
              }
            });
          }
          if (response.devicePositions) {

            this.devicePositions = response.devicePositions.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          if (response.arrayPosition) {
            this.arrayPositions = response.arrayPosition.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          break;
        case 'agency': this.operators = response.operators;
          this.facilities = response.facilities;
          this.stations = response.station;
          this.subStation = response.subStation;

          this.gateArray = response.gateArray;
          if (response.positionName) {
            this.stationDevicePositions = response.positionName.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          if (response.vehicleId) {
            this.busIds = response.vehicleId.map(item => {
              if (item) {
                return { busId: item }
              }
            });
          }
          if (response.devicePositions) {

            this.devicePositions = response.devicePositions.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          if (response.arrayPosition) {
            this.arrayPositions = response.arrayPosition.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          break;
        case 'operator':
          this.facilities = response.facilities;
          this.stations = response.station;
          this.subStation = response.subStation;

          this.gateArray = response.gateArray;
          if (response.positionName) {
            this.stationDevicePositions = response.positionName.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          if (response.vehicleId) {
            this.busIds = response.vehicleId.map(item => {
              if (item) {
                return { busId: item }
              }
            });
          }
          if (response.devicePositions) {

            this.devicePositions = response.devicePositions.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          if (response.arrayPosition) {
            this.arrayPositions = response.arrayPosition.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          break;
        case 'facility':

          if (response.vehicleId) {
            this.busIds = response.vehicleId.map(item => {
              if (item) {
                return { busId: item }
              }
            });
          }
          if (response.devicePositions) {

            this.devicePositions = response.devicePositions.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          break;
        case 'busId': if (response.devicePositions) {

          this.devicePositions = response.devicePositions.map(item => {
            if (item) {
              return { key: item }
            }
          });
        }
        case 'station':
          this.subStation = response.subStation;
          this.gateArray = response.gateArray;
          if (response.positionName) {
            this.stationDevicePositions = response.positionName.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          if (response.arrayPosition) {
            this.arrayPositions = response.arrayPosition.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          break;
        case 'subStation': this.gateArray = response.gateArray;
          if (response.positionName) {
            this.stationDevicePositions = response.positionName.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          if (response.arrayPosition) {
            this.arrayPositions = response.arrayPosition.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          break;
        case 'gateArray':
          if (response.arrayPosition) {
            this.arrayPositions = response.arrayPosition.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          break;
      }


      if (response.agencies && response.agencies.length === 0) {
        this.filterCriteria.selectedAgencies = "";
        this.agencies = []
      }
      if (response.operators && response.operators.length === 0) {
        this.operators = []
        this.filterCriteria.selectedOperators = ""
      }
      if (response.facilities && response.facilities.length === 0) {
        this.facilities = []
        this.filterCriteria.selectedFacilities = ""
      }
      if (response.vehicleId && response.vehicleId.length === 0) {
        this.busIds = []
        this.filterCriteria.selectedBusIds = ""
      }
      if (response.devicePositions && response.devicePositions.length === 0) {
        this.devicePositions = []
        this.filterCriteria.selectedDevicePositions = ""
      }
      if (response.station && response.station.length === 0) {
        this.stations = []
        this.filterCriteria.selectedStations = ""
      }
      if (response.subStation && response.subStation.length === 0) {
        this.subStation = []
        this.filterCriteria.selectedSubStations = ""
      }
      if (response.positionName && response.positionName.length === 0) {
        this.stationDevicePositions = []
        this.filterCriteria.selectedStationDevicePosition = ""
      }
      if (response.gateArray && response.gateArray.length === 0) {
        this.gateArray = []
        this.filterCriteria.selectedGateArray = ""
      }
      if (response.arrayPosition && response.arrayPosition.length === 0) {
        this.arrayPositions = []
        this.filterCriteria.selectedArrayPosition = ""
      }

    });
  }
  getBusIds(filter) {
    this.deviceController.getDeviceWithBusPositionUsingPOST(filter).subscribe((response: any) => {
      this.busIds = response.vehicleId.map(item => {
        return { busId: item }
      });
      // this.getBusPositions(this.selectedBusIds, true);
      this.devicePositions = response.vehicleId.map(item => {
        return { key: item }
      });
      if (response.devicePositions.length === 0) {
        this.devicePositions = [];
        this.isDevicePosition = true;
        this.selectedBusIds = [];
        this.filterCriteria.selectedBusIds = "";
        this.filterCriteria.selectedDevicePositions = "";
      }
    })
  }
  getBusPositions(busIds, refreshList?: any) {
    if (busIds && busIds.length) {
      this.isDevicePosition = false;

      let devicePos = []
      busIds.forEach((item) => {
        const arr = this.busIds.filter(el => el.busId === parseInt(item));
        if (arr && arr.length) {
          devicePos.push(...arr[0].devicePositions)
        }
      });
      devicePos = devicePos.filter((item, i, ar) => ar.indexOf(item) === i);

      let arr = devicePos.map(item => {
        return { key: item }
      });
      this.devicePositions = arr;
    } else {
      this.isDevicePosition = true;
      this.devicePositions = [];
    }
    if (!refreshList) {
      this.searchDevices();
    }
  }


  searchDevices(isSortViewClicked?: boolean) {
    const updated_select_device_type = this.translateService.instant(this.SELECT_DEVICE_TYPE);
    const updated_select_device_type_desc = this.translateService.instant(this.SELECT_DEVICE_TYPE_DESC);

    this.mapEnabled = false;
    var filter: any
    let selectedFaultsStatus = `{\"reason_code\":{\"$in\":${this.filterCriteria.selectedFaultsStatus}}}`;
    let selectedOperationalStatus = `{\"operational_status\":\"${this.filterCriteria.selectedOperationalStatus}\"}`;
    let selectedConnectionStatus = `{\"connection_state\":\"${this.filterCriteria.selectedConnectionStatus}\"}`;
    let deviceTypeId = `{\"device_type_id\":${parseInt(this.filterCriteria.deviceTypeId)}}`;
    let selectedAgencies = `{\"agency_name\":{\"$in\":${this.filterCriteria.selectedAgencies}}}`;
    let selectedFacilities = `{\"facility_name\":{\"$in\":${this.filterCriteria.selectedFacilities}}}`;
    let selectedOperators = `{\"operator_name\":{\"$in\":${this.filterCriteria.selectedOperators}}}`;
    let selectedBusIds = `{\"vehicle_id\":{\"$in\":${this.filterCriteria.selectedBusIds}}}`;
    let selectedDevicePositions = `{\"position\":{\"$in\":${this.filterCriteria.selectedDevicePositions}}}`;
    let selectedStations = `{\"station_name\":{\"$in\":${this.filterCriteria.selectedStations}}}`;
    let selectedSubStations = `{\"sub_station_name\":{\"$in\":${this.filterCriteria.selectedSubStations}}}`;
    let selectedStationDevicePosition = `{\"position_name\":{\"$in\":${this.filterCriteria.selectedStationDevicePosition}}}`;
    let selectedGateArray = `{\"array_name\":{\"$in\":${this.filterCriteria.selectedGateArray}}}`;
    let selectedArrayPosition = `{\"array_position\":{\"$in\":${this.filterCriteria.selectedArrayPosition}}}`;
    let queryArr = []
    this.createCampaignData.devices = [];
    for (const property in this.filterCriteria) {
      if (typeof (this.filterCriteria[property]) !== 'object' && this.filterCriteria[property] !== '') {
        if (property === 'selectedFaultsStatus' && this.faultSelectionType == "COMMON.SELECT_FAULT_CODE") {
          queryArr.push(selectedFaultsStatus)
        }
        if (property === 'selectedFaultsStatus' && this.faultSelectionType == "COMMON.NO_FAULTS") {
          queryArr.push(`{\"fault_status\":\"None\"}`)
        }
        if (property === 'selectedFaultsStatus' && (this.faultSelectionType == "COMMON.ANY_FAULT" || this.faultSelectionType == "COMMON.SELECT_FAULT_CODE")) {
          // queryArr.push(`{\"fault_status\":\"Out of Service\"}`)
          queryArr.push(`{\"fault_status\":{\"$in\":[\"Out of Service\",\"degraded\"]}}`)
        }
        if (property === 'selectedOperationalStatus' && this.selectedOperationalStatus !== 'COMMON.ANY_STATUS') {
          queryArr.push(selectedOperationalStatus)
        }
        if (property === 'selectedConnectionStatus' && this.selectedConnectionStatus !== 'COMMON.ANY_STATUS') {
          queryArr.push(selectedConnectionStatus)
        }
        if (property === 'deviceTypeId') {
          queryArr.push(deviceTypeId)
        }
        if (property === 'selectedAgencies') {
          queryArr.push(selectedAgencies)
        }
        if (property === 'selectedFacilities') {
          queryArr.push(selectedFacilities)
        }
        if (property === 'selectedOperators') {
          queryArr.push(selectedOperators)
        }
        if (property === 'selectedBusIds') {
          queryArr.push(selectedBusIds)
        }
        if (property === 'selectedDevicePositions') {
          queryArr.push(selectedDevicePositions)
        }
        if (property === 'selectedStations') {
          queryArr.push(selectedStations)
        }
        if (property === 'selectedSubStations') {
          queryArr.push(selectedSubStations)
        }
        if (property === 'selectedStationDevicePosition') {
          queryArr.push(selectedStationDevicePosition)
        }
        if (property === 'selectedGateArray') {
          queryArr.push(selectedGateArray)
        }
        if (property === 'selectedArrayPosition') {
          queryArr.push(selectedArrayPosition)
        }
      }
      if (typeof (this.filterCriteria[property]) === 'object' && Object.keys(this.filterCriteria[property]).length) {
        queryArr.push(this.locationQueryGen(this.filterCriteria[property]))
      }
    }
    let selectedCustomer = this.intercom.getPersist('selectedCustomer');
    if (queryArr.length && this.filterCriteria.deviceTypeId !== '') {
      filter = {
        'filterCriteria': `{\"$and\":[{\"customer_id\":${selectedCustomer.customerId}},${queryArr}]}`
      }
      console.log('query array', filter);
      if (['deviceType', 'agency', 'operator', 'facility', 'station', 'subStation', 'stationDevicePosition', 'gateArray', 'arrayPosition'].includes(this.currentSelectedFilter)) {
        this.getHierarchyData(filter);
        // this.getBusIds(filter);
      }
      this.deviceController.getDeviceDetailsBySearchUsingPOST(filter, 0, 2000, this.sortType).subscribe((x: any) => {
        //this.mapEnabled = false;
        let devicesForfilter = x.content.map((y: any) => {
          return { ...y, isChecked: false }
        });
        if (isSortViewClicked) {
          const arr = [];
          devicesForfilter.forEach(item => {
            const isExist = this.objectExists('deviceId', item.deviceId, this.selectedDevicesForFilter);
            if (isExist) {
              item.isChecked = true;
              arr.push(item);
            }
          });
          arr.forEach(item => {
            item.isChecked = true;
            this.onSelectDevice(item);
          });
        }
        this.devices = devicesForfilter;
        this.devicesForFilter = devicesForfilter;
        this.devicesFound = this.devicesForFilter.length;
        this.devices = PaginationComponent.processPages(this.devices, this.PAGES, this.PER_PAGE)
        this.PAGES = this.devices.length;
        this.CURR_PAGE = 1;
        //this.createCampaignData.devices = this.devices;
        console.log('search devices', this.devices, this.mapEnabled, this.CURR_PAGE);
        this.mapEnabled = true;
        if (this.mapEnabled) {
          //this.mapEnabled = false;
          setTimeout(() => {
            //this.mapEnabled = true;
            setTimeout(() => {
              this.loadMap();
            }, 100)
          }, 50);
        }
        this.filterCriteria.location = {};
      })

    } else {
      this.intercom.showToaster(updated_select_device_type, updated_select_device_type_desc, TOASTER_TYPES.ERROR);
      this.devices = []
    }

  }

  ss(x: any) {
    this.createCampaignData.devices = [...x];
    this.selectedDevicesView = this.createCampaignData.devices;
    this.selectedDevicesForFilter = this.createCampaignData.devices;
    this.filteredSelectedDevices = this.createCampaignData.devices;
    this.updatePaginatedSelection();
    this.checkPageValidation();
  }

  updatePaginatedSelection() {
    for (let i of this.devices) {
      for (let j of i) {
        if (this.createCampaignData.devices.map(({ deviceId }) => deviceId).indexOf(j.deviceId) >= 0) {
          j.isChecked = true
        } else {
          j.isChecked = false
        }
      }
    }
  }

  onSelectDevice(device) {
    console.log("testing", this.createCampaignData.devices);
  
    if (this.createCampaignData.devices.some(e => e.deviceId === device.deviceId)) {
      this.createCampaignData.devices = this.createCampaignData.devices.filter(e => e.deviceId !== device.deviceId);
    } else {
      this.createCampaignData.devices.push(device);
    }
  
    this.selectedDevicesCount = this.createCampaignData.devices.length;
    console.log("count", this.selectedDevicesCount);
    console.log('device selected', this.createCampaignData.devices, '>>>>>>>>>>>>', device);
  
    this.selectedDevicesForFilter = this.createCampaignData.devices;
    this.checkPageValidation();
  }
  

  onSelectDeviceView(device) {
    console.log("device", device)
    console.log(" this.selectedDevicesView .filter((x:any)=>{if(x.deviceId === device.deviceId){ return x}})", this.selectedDevicesView.filter((x: any) => { if (x.deviceId === device.deviceId) { return x } }).length)

    if (this.selectedDevicesView.length && this.selectedDevicesView.some(e => e.deviceId === device.deviceId)) {
      this.selectedDevicesView = this.selectedDevicesView.filter(e => e.deviceId !== device.deviceId);
      // this.isDisabled = false;
    }
    this.onSelectDevice(device)
    //this.selectedDevicesView = this.filteredSelectedDevices;
    //this.checkPageValidation();
  }

  getDeviceByGroupId(deviceId) {
    this.deviceGroupControllerService.getDeviceGroupSummaryUsingGET(deviceId, 0, 2000, this.sortType).subscribe((x: any) => {
      console.log('devices by groupId', x);
      let devices = x.content.map(device => {
        device.activeFaults = (device.activeFaults != undefined && device.activeFaults != null) ? device.activeFaults : []
        return device;
      })
      this.devices = devices;
      this.devicesForFilter = devices;
      this.devicesFound = devices.length;
      if (this.devices.length) {
        this.createCampaignData.targetType = this.devices[0].deviceType;
        this.createCampaignData.targetTypeId = this.devices[0].deviceTypeId;
      }
      this.createCampaignData.devices = [...this.devices];
      this.checkPageValidation();
      this.devices = PaginationComponent.processPages(this.devices, this.PAGES, this.PER_PAGE)
      this.PAGES = this.devices.length;
      if (this.mapEnabled) {
        this.mapEnabled = false;
        setTimeout(() => {
          this.mapEnabled = true;
          setTimeout(() => {
            this.loadMap();
          }, 100)
        }, 50);
      }

    })
  }

  onSelectItem(item) {
    this.selectedDeviceGroup = item;
    if (this.selectedDevice === 'Device Groups') {
      this.createCampaignData.devices = [];
      console.log('selected device group', item);
      this.getDeviceByGroupId(item.deviceGroupId);
      this.createCampaignData.deviceGroupId = item.deviceGroupId;
    } else {
      this.createCampaignData.devices = [];

    }
  }

  loadMap() {
    this.map = new Atlas.Map('geoFenceMap', {
      center: [-100.000000, 41.500000],
      zoom: 2,
      language: 'en-US',
      view: 'Auto',
      keyboardInteraction: true,
      showFeedbackLink: false,
      autoResize: true,
      // style: 'grayscale_light',
      authOptions: {
        authType: Atlas.AuthenticationType.subscriptionKey,
        subscriptionKey: 'c_qbw-6pnKIOqGoFKhRFeZcLXVRa0j9Ka-ocrxeMz2M'
      }
    });

    this.map.events.add('load', () => {
      this.map.imageSprite.add('green-vehicle-icon', 'assets/img/icon/connectedvehicle.svg');
      this.map.imageSprite.add('red-vehicle-icon', 'assets/img/icon/notinoperationvehicle.svg');
      this.map.imageSprite.add('orange-vehicle-icon', 'assets/img/icon/faultyvehicle.svg');
      this.map.imageSprite.add('grey-vehicle-icon', 'assets/img/icon/disconnectedvehicle.svg');
      let mapControls = this.map.controls.getControls();
      this.map.controls.remove(mapControls);
      // Construct a zoom control and add it to the map.
      this.map.controls.add(new Atlas.control.ZoomControl(), {
        position: Atlas.ControlPosition.BottomRight
      });

      this.map.controls.add(new FullscreenControl({
        style: 'auto'
      }), {
        position: Atlas.ControlPosition.BottomRight
      });

      // Create an instance of the drawing manager and set drawing mode.
      this.drawingManager = new AtlasDrawingTools.drawing.DrawingManager(this.map, {
        toolbar: new AtlasDrawingTools.control.DrawingToolbar({
          position: 'top-right',
          style: 'light',
          // buttons: ['draw-circle']
          buttons: ['draw-circle', 'edit-geometry', 'erase-geometry']
        })
      });

      this.map.events.add('drawingmodechanged', this.drawingManager, (e: any) => {
        if (e === 'draw-circle') {
          this.drawingManager.getSource().clear();
        }
      });
      this.map.events.add('drawingerased', this.drawingManager, (e: any) => {
        if (e === 'erase-geometry') {
          this.drawingManager.getSource().clear();
        }
      });
      this.map.events.add('drawingcomplete', this.drawingManager, (e: any) => {
        this.drawingManager.setOptions({ mode: AtlasDrawingTools.drawing.DrawingMode.idle });
      });

      this.getDevicessByGeofence();



    });
  }




  getDevicessByGeofence() {
    this.onClear();
    // Remove custom map layers if exists
    this.removeMapLayers();
    // this.isLoading = true;
    console.log(this.filterCriteria);
    // this.vehicleListSubscription = this.vehicleCampaignResourceService.
    //   viewApplicableVehiclesUsingPOST({ filter_criteria: JSON.stringify(this.filterCriteria) },
    //     this.page.page, this.page.size, null, 'response')
    //   .subscribe((response) => {
    //     const responseData = response.body;
    //     if (responseData && (responseData.length > 0)) {
    //       // fetch the X-Total-Count header from response headers since we don't get this total record count in response body
    //       if (response.headers.get('X-Total-Count')) {
    //         this.page.totalElements = +response.headers.get('X-Total-Count');
    //       } else {
    //         this.page.totalElements = 50; // fallback count
    //       }
    //       this.rows = responseData;
    //       this.addMarker();
    //     } else {
    //       this.rows = [];
    //     }
    //     this.isLoading = false;
    //   }, (error) => {
    //     this.rows = [];
    //     //this.errorHandlingService.errorHandling(error.status, '', 'No vehicles found');
    //     this.isLoading = false;
    //   });

    const responseData = [...this.devicesForFilter];
    const response = {};
    if (responseData && (responseData.length > 0)) {
      // fetch the X-Total-Count header from response headers since we don't get this total record count in response body
      // if (response != null && response.headers.get('X-Total-Count')) {
      //   this.page.totalElements = +response.headers.get('X-Total-Count');
      // } else {
      //this.page.totalElements = 50; // fallback count
      // }
      this.rows = responseData;
      this.addMarker();
    } else {
      this.rows = [];
    }
  }

  onClear(isIdle?: boolean) {
    // code to clear drawn shapes
    if (this.drawingManager) {
      // if (isIdle) {
      //   this.drawingManager.setOptions({ mode: AtlasDrawingTools.drawing.DrawingMode.idle });
      // } else {
      //   this.drawingManager.setOptions({ mode: AtlasDrawingTools.drawing.DrawingMode.drawCircle });
      // }
      this.drawingManager.setOptions({ mode: AtlasDrawingTools.drawing.DrawingMode.idle });
      this.drawingManager.getSource().clear();
    }
  }

  removeMapLayers() {
    if (this.map.layers.getLayerById('icon-marker')) {
      this.map.layers.remove('icon-marker');
    }
    if (this.map.layers.getLayerById('symbol-layer')) {
      this.map.layers.remove('symbol-layer');
    }
    if (this.map.layers.getLayerById('cluster-bubble')) {
      this.map.layers.remove('cluster-bubble');
    }
  }
  addMarker() {
    this.lng = [];
    this.lat = [];
    const popupTemplate = '<div class="customInfobox marker-popup-template"><div class="name">Device ID: {id}</div> Status: {description}</div>';
    /*Create a data source and add it to the map*/
    const dataSource = new Atlas.source.DataSource(null, {
      cluster: true,
      // The radius in pixels to cluster points together.
      clusterRadius: 50,
    });
    this.map.sources.add(dataSource);

    this.rows.forEach(device => {
      if (device.latitude !== null && device.longitude !== null) {
        const longitude = device.longitude;
        const latitude = device.latitude;

        this.lng.push(longitude);
        this.lat.push(latitude);

        let iconName = '';
        let description = '';
        // if(f>no>nc>healty)
        if (device.faultStatus != 'None') {
          iconName = 'orange-vehicle-icon';
          description = 'Faulty';
        } else if (device.operationalStatus != 'COMMON.IN_OPERATION') {
          iconName = 'red-vehicle-icon';
          description = 'COMMON.NOT_IN_OPERATION';
        } else if (device.connectionState != 'COMMON.CONNECTED') {
          iconName = 'grey-vehicle-icon';
          description = 'COMMON.DISCONNECTED';
        } else {
          iconName = 'green-vehicle-icon';
          description = 'Healthy';
        }
        const point = new Atlas.Shape(new Atlas.data.Feature(new Atlas.data.Point([longitude, latitude]), {
          id: device.deviceId,
          icon: iconName,
          description: description
        }));

        // Add the symbol to the dataSource
        dataSource.add([point]);
      }
    });

    let clusterColor = '#23036A';
    if (this.theme === 'old') {
      clusterColor = '#3F51B5';
    }
    // Create a bubble layer for rendering clustered data points.
    const clusterBubbleLayer = new Atlas.layer.BubbleLayer(dataSource, 'cluster-bubble', {
      radius: 20,
      color: clusterColor,
      strokeWidth: 0,
      filter: ['has', 'point_count'] // Only rendered data points which have a point_count property, which clusters do.
    });

    const symbolLayer = new Atlas.layer.SymbolLayer(dataSource, 'icon-marker', {
      iconOptions: {
        image: ['get', 'icon'],
        // rotation: vehicle.heading,
        anchor: 'center',
        ignorePlacement: true,
        // For smoother animation, allow symbol to overlap all other symbols on the map.
        allowOverlap: true,
        size: 1
      }, textOptions: {
        // For smoother animation, ignore the placement of the text. This skips the label collision calculations.
        ignorePlacement: true,

        // For smoother animation, allow text to overlap all other symbols on the map.
        allowOverlap: true
      },
      fadeDuration: 0,
      filter: ['!', ['has', 'point_count']] // Filter out clustered points from this layer.
    });

    // Add a layer for rendering point data as symbols.
    this.map.layers.add([
      clusterBubbleLayer,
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
      fillColor: '#172A3F',
      closeButton: false
    });

    const map2 = this.map;

    // Add a hover event to the symbol layer.
    this.map.events.add('mouseover', symbolLayer, function (e: any) {
      // Make sure that the point exists.
      if (e.shapes && e.shapes.length > 0) {
        let content, coordinate;
        const properties = e.shapes[0].getProperties();
        content = popupTemplate.replace(/{id}/g, properties.id).replace(/{description}/g, properties.description);
        coordinate = e.shapes[0].getCoordinates();

        popup.setOptions({
          // Update the content of the popup.
          content,

          // Update the popup's position with the symbol's coordinate.
          position: coordinate

        });
        // Open the popup.
        popup.open(map2);
      }
    });

    this.map.events.add('mouseleave', symbolLayer, function () {
      popup.close();
    });

    this.updateMapCenter();
  }

  updateMapCenter() {
    if (this.lng.length > 1) {
      const mapBounds = this.calculateBounds();
      this.map.setCamera({
        bounds: mapBounds,
        padding: 125,
        duration: 200,
        type: 'fly'
      });
    } else if (this.lng.length === 1) {
      this.map.setCamera({
        center: [this.lng[0], this.lat[0]],
        zoom: 10,
        duration: 200,
        type: 'fly'
      });
    }
  }

  calculateBounds() {
    const deviceWithTrackingInfo = this.rows.filter(item => item.latitude !== null);

    let north = deviceWithTrackingInfo[0].latitude;
    let south = deviceWithTrackingInfo[0].latitude;
    let east = deviceWithTrackingInfo[0].longitude;
    let west = deviceWithTrackingInfo[0].longitude;

    deviceWithTrackingInfo.forEach(element => {
      if (element.latitude > north) {
        north = element.latitude;
      }
      if (element.latitude < south) {
        south = element.latitude;
      }
      if (element.longitude > east) {
        east = element.longitude;
      }
      if (element.longitude < west) {
        west = element.longitude;
      }
    });

    return [west, south, east, north];
  }

  onResized(event) {
    this.map.resize();
  }

  packageSelectedEvent(event) {
    console.log('packageSelectedEvent triggered with event:', event);

    if (event != undefined) {
      this.createCampaignData.packageData = event?.data;
      this.packageDataCount = [event].length;
      console.log('package selected', this.packageDataCount, event);
      localStorage.setItem('selectedPackageVersionId', JSON.stringify(event));
      this.packageSelectedCheck = true;
    } else {
      this.packageSelectedCheck = false;
      this.packageDataCount = 0;
      localStorage.removeItem('selectedPackageVersionId');
    }
    // this.checkPageValidation();
  }

  afterPageSelected(page: any) {
    this.CURR_PAGE = page;
  }

  resetFilter() {
    this.filterCriteria = {
      deviceTypeId: "",
      selectedConnectionStatus: "",
      selectedFaultsStatus: "",
      selectedOperationalStatus: "",
      location: {},
      selectedBusIds: "",
      selectedAgencies: "",
      selectedFacilities: "",
      selectedDevicePositions: "",
      selectedOperators: "",
      selectedStations: "",
      selectedSubStations: "",
      selectedStationDevicePosition: "",
      selectedGateArray: "",
      selectedArrayPosition: ""
    }
    this.devices = [];
    this.devicesForFilter = [];
    this.selectedDevicesView = [];
    this.createCampaignData.devices = [];
    this.selectedDeviceType = undefined;
    this.selectedConnectionStatus = undefined;
    this.selectedFaultsStatus = undefined;
    this.selectedOperationalStatus = undefined;
    this.filterCriteria.location = {};
    this.faultSelectionType = undefined;
    this.elDeviceType.resetLabel();
    this.elConnectionState.resetLabel();
    this.elFaultSelection.resetLabel();
    this.elOperationalState.resetLabel();
    this.selectedAgency = undefined;
    this.selectedBusId = undefined;
    this.selectedFacility = undefined;
    this.selectedOperator = undefined;
    this.agencies = [];
    this.facilities = []
    this.operators = []
    this.busIds = [];
    this.busPositions = [];
    this.devicePositions = [];
    this.filterCriteria.selectedStations = "";
    this.stations = [];
    this.selectedStation = undefined;
    this.filterCriteria.selectedSubStations = "";
    this.subStation = [];
    this.selectedSubStation = undefined;
    this.filterCriteria.selectedStationDevicePosition = "";
    this.stationDevicePositions = [];
    this.selectedStationDevicePosition = undefined;
    this.filterCriteria.selectedGateArray = "";
    this.gateArray = [];
    this.selectedGateArray = undefined;
    this.arrayPositions = [];
    this.selectedArrayPosition = undefined;
    //this.searchDevices();
  }
  onFilter() {
    const source = this.drawingManager.getSource().toJson();
    console.log('on filter', source.features);
    if (source.features.length > 0) {
      const data = source.features[source.features.length - 1];
      console.log(data);

      if (data.geometry.coordinates) {
        this.filterCriteria.location['lat'] = Number(data.geometry.coordinates[1]);
        this.filterCriteria.location['long'] = Number(data.geometry.coordinates[0]);
      }
      if (data.properties.radius) {
        this.filterCriteria.location['radius'] = data.properties.radius;
      }
      console.log(this.filterCriteria);
      // this.getVehiclesByGeofence();
      this.searchDevices();
    } else {
      // this.snackBarService.openSnackBar('Please select geo-fence in the map', 'error');
    }
  }

  conStateChange(type: string, data: any) {
    // this.selectedConnectionStatus = data.value;
    this.changeRadioButton(data.value, type);
  }
  checkTabAfterValue(createDBtn) {
    this.contentOptions.createBtn = createDBtn.createBtn
    this.contentOptions.isDisabled = createDBtn.isDisabled
    if (this.showView === 'map') {
      this.onMapClicked();
    }

    console.log('tabsss', this.contentOptions);

  }

  showBusFilters() {
    if (!this.currentDeviceType || this.currentDeviceType.deviceTypeName === 'Bus Validator_v2') {
      return true;
    }
  }
  showTvmGateFilters() {
    if (this.currentDeviceType && (this.currentDeviceType.deviceTypeName === 'Reversible Gate Barrier' || this.currentDeviceType.deviceTypeName === 'Ticket Vending Machine')) {
      return true;
    }
  }

}
