import { Component, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { DeviceControllerService, DeviceGroupControllerService, DeviceTypeControllerService } from 'api-lib';
import { TOASTER_TYPES } from '../kpit-component/models/all.enum';
import { PaginationComponent } from '../pagination/pagination.component';
import { IntercomService } from '../services/intercom.service';
import * as Atlas from 'azure-maps-control';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { TranslateService } from '@ngx-translate/core';
@Component({
  selector: 'listing-sidebar',
  templateUrl: './listing-sidebar.component.html',
  styleUrls: ['./listing-sidebar.component.scss']
})
export class ListingSidebarComponent implements OnInit, OnChanges, OnDestroy {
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
    // {
    //   type: 'Specific Fault Code'
    // },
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

  @ViewChild('lsDeviceType') elDeviceType: any;
  @ViewChild('lsConnectionState') elConnectionState: any
  @ViewChild('lsFaultSelection') elFaultSelection: any
  @ViewChild('lsOperationalState') elOperationalState: any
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
  isdisabled:boolean=true
  constructor(private deviceTypeControllerService: DeviceTypeControllerService, private intercom: IntercomService, private deviceController: DeviceControllerService, private deviceGroupControllerService: DeviceGroupControllerService,public translateService: TranslateService) { }

  sideListOptions = {
    sortKeys: ['groupName', 'deviceCount'],
    sortLabels: ['DEVICE GROUP NAME', 'DEVICE COUNT'],
    list: [],
    onSelectItem: this.onSideSelectItem.bind(this),
    paginationEnabled: true
  };
  createCampaignData = {
    packageName: '',
    contentType: 'SOFTWARE',
    devices: [],
    packageData: {},
    deviceGroupId: null,
    targetType: '',
    targetTypeId: null
  }
  @Input() listOptions = {
    sortKeys: [],
    sortLabels: [],
    list: [],
    onSelectItem: (item) => { },
    paginationEnabled: true,
    showDelete: false,
    onDeleteItem: (item) => { }
  };
  deleteClicked = false; // default settings
  @Input() forDeviceMonitoring: boolean = false;
  // @Input() selectionCustomer : any;
  // @Input() selectedUser : any;
  @Output() mapClicked = new EventEmitter<any>();
  @Output() filterClicked = new EventEmitter<any>();
  @Output() updatedDevices = new EventEmitter<any>();
  @Output() getAllDevices = new EventEmitter<any>();
  @Input() sortOptionChanged: any;
  conStatus: String;
  // Sorting Variables
  sortKey = null;
  sortIndex = 0;
  sortOrder = true; // false = 'desc' & true = 'asc'
  favoriteSeason: string;
  seasons: string[] = ['Winter', 'Spring', 'Summer', 'Autumn'];
  searchModel: string;  // Search Value
  selectedItem = {};    // Selected Item
  content = [];         // Rendred Content
  paginatedContent = [];
  mapEnabled: boolean = false;
  // Pagination VARIABLES
  CURR_PAGE = 1;
  PER_PAGE = 18;
  PAGES = 1;
  selectedModule;
  selectedCustomer: any;
  selectedUser: any;
  selectedDevice = 'COMMON.DEVICE';
  sItem = {
    'user-mgmt': 'selectedUser',
    'role-mgmt': 'selectedRole',
    'customer-mgmt': 'selectedCustomer',
    // 'role-mgmt': 'selectedRole',
    // 'role-mgmt': 'selectedRole'
  };
  @Input() selectedDeviceGrp;
  @Output() viewDevicesSelect = new EventEmitter<any>();
  deviceOptions = [
    {
      device: "COMMON.DEVICE"
    },
    {
      device: "COMMON.DEVICE_GROUPS"
    }
  ];

  devices: any = [];
  deviceTypes: any = [];
  selectedDeviceOption: string;
  selectedDeviceType: string;
  deviceGroups = []
  filterCriteria = {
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
  };
  selectedConnectionStatus = 'COMMON.ANY_STATUS';
  selectedFaultsStatus: any;
  selectedOperationalStatus = 'COMMON.ANY_STATUS';
  sortType = [];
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
  selectedDeviceGroup: any;
  devicesForFilter: any = [];
  devicesFound = 0;
  map: Atlas.Map;
  selectedCustomerSubscription: Subscription;
  selectedCustomerId;
  initialData;


  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }
  ngOnChanges(changes: SimpleChanges) {
    if (changes.listOptions) {
      this.content = changes.listOptions.currentValue.list;
      if (this.listOptions.paginationEnabled) {
        this.sort(0, false);
        if (this.intercom.getPersist('selectionCustomer') && Object.keys(this.intercom.getPersist('selectionCustomer')).length > 0) {
          this.selectSidebarItem(this.intercom.getPersist('selectionCustomer'))
        } else {
          if (this.intercom.getPersist('selectedDevice') && Object.keys(this.intercom.getPersist('selectedDevice')).length > 0  && this.selectedModule ! == 'trip-mgmt'  && this.selectedModule !== 'driver-mgmt') {
            this.selectSidebarItem(this.intercom.getPersist('selectedDevice'))
          } else {
            this.selectSidebarItem(this.content[0]);
          }
          // this.intercom.setPersist('selectionCustomer', this.content[0])
        }
        this.paginatedContent = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
        this.PAGES = this.paginatedContent.length;
        if (this.paginatedContent && this.paginatedContent[0] !== undefined && this.paginatedContent[0][0] !== undefined && Object.keys(this.paginatedContent[0][0]).length > 0) {
          //this.selectSidebarItem(this.paginatedContent[0][0]);
        }
      } else {
        this.sort(0, false);
        // console.log(444444444444, this)
        if (Object.keys(this.content[0]).length > 0) {
          // this.selectSidebarItem(this.content[0]);
          if (this.intercom.getPersist('selectedDevice')) {
            this.selectSidebarItem(this.intercom.getPersist('selectedDevice'))
          } else {
            this.selectSidebarItem(this.content[0])
          }
        }

      }
    } else if (changes.sortOptionChanged) {
      this.sortType = changes.sortOptionChanged.currentValue
      this.searchDevices();
    }
    if (changes.selectedDeviceGrp && changes.selectedDeviceGrp.currentValue) {
      // console.log('############', changes)
      this.selectedItem = changes.selectedDeviceGrp.currentValue;
    }
  }
  selectSidebarItem(item) {
    if (this.deleteClicked === true) {
      this.deleteClicked = false;
      return;
    }
    this.selectedItem = item;
    if (this.selectedModule === 'device-mgmt') {
      this.intercom.setPersist('selectedDevice', item)
    }
    this.listOptions.onSelectItem(item);
    // console.log('item from bar', item);
    // console.log('item from bar1', this.selectedItem);
  }
  getDeviceByGroupId(deviceId) {
    this.deviceGroupControllerService.getDeviceGroupSummaryUsingGET(deviceId, 0, 2000, this.sortType).subscribe((x: any) => {
      // console.log('devices by groupId', x);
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
      // this.checkPageValidation();
      this.updatedDevices.emit(this.devices)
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
        subscriptionKey: '3FWH_Lw3lndw8Pe2af_3lOydNCwgN5Mp7oJjCGw94cA'
      }
    });
  }

  onSideSelectItem(item) {
    this.selectedDeviceGroup = item;
    if (this.selectedDevice === 'COMMON.DEVICE_GROUPS') {
      // console.log('selected device group', item);
      this.getDeviceByGroupId(item.deviceGroupId);
    } else {

    }

  }

  ngOnInit(): void {
    this.getDeviceTypes();
    this.getActiveFaults();
    this.getDeviceGroups();
    this.content = this.listOptions.list;
    this.sortIndex = 0;
    this.sortOrder = true;
    this.intercom.getISub('selectedModule').subscribe(data => {
      this.selectedModule = data;
    });
    if (this.selectedModule === 'user-mgmt') {
      this.selectedUser = this.intercom.getPersist('selectedUser');
      // console.log('this.user', this.selectedUser);
      // this.selectSidebarItem(this.selectedUser);
    }
    else if (this.selectedModule === 'customer-mgmt') {
      this.selectedCustomer = this.intercom.getPersist('selectionCustomer');
      // console.log('this.custom', this.selectedCustomer);
      this.selectSidebarItem(this.selectedCustomer);
    }
    // else if(this.selectedModule === 'device-mgmt'){
    //   this.selectedDevice = this.intercom.getPersist('selectedDevice');
    //   console.log('this.device',this.selectedCustomer);
    //   this.selectSidebarItem(this.selectedDevice);
    // } 
    // console.log('sideListOptions', this.sideListOptions);
    // console.log('listOptions', this.listOptions);
    // console.log('**********', this.selectedDeviceGrp)
  }

  getActiveFaults() {
    this.deviceController.getActiveFaultsUsingGET().subscribe((x: any) => {
      // this.faultsList = x.content;
    })
  }

  sort(i, stric = true) {
    this.CURR_PAGE = 1;
    if (this.sortIndex === i && stric) {
      this.sortOrder = !this.sortOrder;
    }
    this.sortIndex = i;
    if (this.listOptions.paginationEnabled) {
      if (this.listOptions.sortLabels[0] === "Device Name") {
        var ordering = {} // map for efficient lookup of sortIndex
        let sortOrder = []
        if (this.listOptions.sortLabels[this.sortIndex] == 'Fault Status') {
          if (this.sortOrder === true) {
            sortOrder = ['Out of Service', 'Degraded', 'None'];
          } else {
            sortOrder = ['None', 'Degraded', 'Out of Service'];
          }
          for (let i = 0; i < sortOrder.length; i++)
            ordering[sortOrder[i]] = i;
          this.content.sort(function (a: any, b: any) {
            return (ordering[a.faultStatus] - ordering[b.faultStatus]) || a.connectionState.localeCompare(b.connectionState);
          })
          this.paginatedContent = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
        }
        if (this.listOptions.sortLabels[this.sortIndex] == 'Connection State') {
          if (this.sortOrder === true) {
            sortOrder = ['Offline', 'COMMON.CONNECTED'];
          } else {
            sortOrder = ['COMMON.CONNECTED', 'Offline'];
          }
          for (let i = 0; i < sortOrder.length; i++)
            ordering[sortOrder[i]] = i;
          this.content.sort(function (a: any, b: any) {
            return (ordering[a.connectionState] - ordering[b.connectionState]) || a.faultStatus.localeCompare(b.faultStatus);
          })
          this.paginatedContent = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
        }
        if (this.listOptions.sortLabels[this.sortIndex] == 'Device Name') {
          this.sortAlphabateically(this.content, this.listOptions.sortKeys[this.sortIndex], this.sortOrder);
          this.paginatedContent = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
        }

      } else {
        this.sortAlphabateically(this.content, this.listOptions.sortKeys[this.sortIndex], this.sortOrder);
        this.paginatedContent = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
      }
    } else {
      this.sortAlphabateically(this.content, this.listOptions.sortKeys[this.sortIndex], this.sortOrder);
    }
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
              if (a[key].toLowerCase() < b[key].toLowerCase()) { return -1; }
              if (a[key].toLowerCase() > b[key].toLowerCase()) { return 1; }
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
              if (a[key].toLowerCase() > b[key].toLowerCase()) { return -1; }
              if (a[key].toLowerCase() < b[key].toLowerCase()) { return 1; }
            } else { return 0; }
          }
        });
      }
    } catch (error) {

    }
  }

  afterPageSelected(page) {
    this.CURR_PAGE = page;
    this.paginatedContent = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
    this.PAGES = this.paginatedContent.length;
  }



  deleteSidebarItem(item) {
    this.deleteClicked = true;
    this.listOptions.onDeleteItem(item);
  }

  afterSearch({ search, value }) {
    this.searchModel = search;
    if (this.listOptions.paginationEnabled) {
      this.sortOrder = true;
      if (this.searchModel === '') {
        this.content = this.listOptions.list;
        if (this.listOptions.sortKeys.length > 0) {
          this.sortAlphabateically(this.content, this.listOptions.sortKeys[0]);
        } else {
          this.sortAlphabateically(this.content, Object.keys(this.content[0])[this.sortIndex]);
        }
        this.paginatedContent = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
      } else {
        if (value.length > 0) {
          this.content = value;
          if (this.listOptions.sortKeys.length > 0) {
            this.sortAlphabateically(this.content, this.listOptions.sortKeys[0]);
          } else {
            this.sortAlphabateically(this.content, Object.keys(value[0])[this.sortIndex]);
          }
        } else {
          this.content = [];
        }
        this.paginatedContent = PaginationComponent.processPages(value, this.PAGES, this.PER_PAGE);
      }
      this.PAGES = this.paginatedContent.length;
    } else {
      if (this.searchModel === '') {
        this.content = this.listOptions.list;
      } else {
        this.content = value;
      }
      this.sortOrder = true;
      if (this.listOptions.sortKeys.length > 0) {
        this.sortAlphabateically(this.content, this.listOptions.sortKeys[0]);
      } else {
        this.sortAlphabateically(this.content, Object.keys(this.content[0])[this.sortIndex]);
      }

    }

  }
  showFilter: boolean = false;
  showMap: boolean = false;
  onMapClicked() {
    this.showMap = !this.showMap;
    this.mapClicked.emit(this.showMap);
  }

  onFilterClicked() {
    this.showFilter = !this.showFilter;
    if(this.showMap==true){
      this.showMap = !this.showMap;
      this.mapClicked.emit(this.showMap);
    }
    if (this.intercom.getPersist('selectedDevice')) {
      this.selectSidebarItem(this.intercom.getPersist('selectedDevice'))
    } else if (this.paginatedContent && this.paginatedContent[0] !== undefined && this.paginatedContent[0][0] !== undefined && Object.keys(this.paginatedContent[0][0]).length > 0) {
      this.selectSidebarItem(this.paginatedContent[0][0]);
    }
    this.filterClicked.emit(this.showFilter);
    this.showMap = false;
  }

  afterSelectingDevice(event) {
    this.selectedDevice = event.device;
    if (event.device !== 'COMMON.DEVICE_GROUPS') {
      this.selectedDeviceOption = event.device;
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
      };
      this.devices = [];
    } else {
      this.selectedDeviceOption = event.device;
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
      };
      this.devices = [];
    }
    this.updatedDevices.emit(this.devices);
    this.viewDevicesSelect.emit(event.device)
    this.resetFilter();
  }


  afterSelectingConnection(event) {
    
    this.currentSelectedFilter = '';
    const updatedEventStatus = this.translateService.instant(event.status);
    let connectedStatus = this.translateService.instant('COMMON.CONNECTED');
    this.selectedConnectionStatus = event.status;
    if (event.status === "COMMON.DISCONNECTED") {
      this.filterCriteria.selectedConnectionStatus = 'Offline';
    } else if (connectedStatus === updatedEventStatus) {
      this.filterCriteria.selectedConnectionStatus = 'Connected';
    } else {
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
    this.filterCriteria.location = {};
    this.filterCriteria.deviceTypeId = "" + event.deviceTypeId;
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
    this.filterCriteria.selectedConnectionStatus = "";
    this.filterCriteria.selectedFaultsStatus = "";
    this.filterCriteria.selectedOperationalStatus = "";
    this.faultSelectionType = 'COMMON.UNFILTERED';
    this.faultsList = [];
    this.selectedFaultsStatus = undefined;
    this.selectedConnectionStatus
    this.elFaultSelection.resetLabel();
    this.selectedConnectionStatus = undefined;
    this.selectedOperationalStatus = undefined;
    this.elConnectionState.resetLabel();
    this.elOperationalState.resetLabel();
    this.searchDevices();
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

  getDeviceGroups() {
    let selectedCustomer = this.intercom.getPersist('selectedCustomer');
    let dgSearchCriteria = "{\"customer_id\":" + selectedCustomer.customerId + "}";
    this.deviceGroupControllerService.getDevicesWithFilterUsingPOST({ filterCriteria: dgSearchCriteria } as any, 0, 1000).subscribe((x: any) => {
      // console.log('device groups>>>>>>>>>>>>>>>>>>>>>>', x);
      this.deviceGroups = x.content;
      this.sideListOptions.list = [...this.deviceGroups];
      // console.log('listoptn from listing bar', this.sideListOptions.list);
    })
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
      // this.searchDevices()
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

  searchDevices() {
    console.log('search devices');
    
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

    for (const property in this.filterCriteria) {
      if (typeof (this.filterCriteria[property]) !== 'object' && this.filterCriteria[property] !== '') {
        if (property === 'selectedFaultsStatus' && this.faultSelectionType == "COMMON.SELECT_FAULT_CODE") {
          queryArr.push(selectedFaultsStatus)
        }
        if (property === 'selectedFaultsStatus' && this.faultSelectionType == "COMMON.NO_FAULTS") {
          queryArr.push(`{\"fault_status\":\"None\"}`)
        }
        if (property === 'selectedFaultsStatus' && this.faultSelectionType == "COMMON.ANY_FAULT") {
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

    if (queryArr.length && this.filterCriteria.deviceTypeId != "") {
      this.selectedCustomer = this.intercom.getPersist('selectedCustomer');
      filter = {
        "filterCriteria": `{\"$and\":[{\"customer_id\":${this.selectedCustomer.customerId}},${queryArr}]}`
      }

      localStorage.setItem("filterCriteria", JSON.stringify(this.filterCriteria));
      // console.log("query array", filter);
      if (['deviceType', 'agency', 'operator', 'facility', 'station', 'subStation', 'stationDevicePosition', 'gateArray', 'arrayPosition'].includes(this.currentSelectedFilter)) {
        this.getHierarchyData(filter);
        // this.getBusIds(filter);
      }
      this.deviceController.getDeviceDetailsBySearchUsingPOST(filter, 0, 2000, this.sortType).subscribe((x: any) => {
        let devicesForfilter = x.content.map((y: any) => {
          return { ...y, isChecked: false }
        });

        this.devices = devicesForfilter;
        this.updatedDevices.emit(this.devices)
        //this.devicesForFilter = devicesForfilter;
        //   this.devices  = PaginationComponent.processPages(this.devices, this.PAGES, this.PER_PAGE)
        // this.PAGES = this.devices.length;
        // this.CURR_PAGE = 1;
        //this.createCampaignData.devices = this.devices;
        this.devices = PaginationComponent.processPages(this.devices, this.PAGES, this.PER_PAGE)
        this.PAGES = this.devices.length;
        this.CURR_PAGE = 1;
      })

    } else {
      this.intercom.showToaster('Please select Device Type', `Please select Device Type for filtering`, TOASTER_TYPES.ERROR);

      this.devices = []
    }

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
    this.selectedDeviceOption = '';
    this.updatedDevices.emit(this.devices)
    this.selectedDeviceType = undefined;
    // this.filterCriteria.deviceTypeId = "";
    // this.selectedDeviceType = undefined;
    this.selectedConnectionStatus = undefined;
    this.selectedFaultsStatus = undefined;
    this.selectedOperationalStatus = undefined;
    this.filterCriteria.location = {};
    this.faultSelectionType = undefined;
    this.elDeviceType?.resetLabel();
    this.elConnectionState?.resetLabel();
    this.elFaultSelection?.resetLabel();
    this.elOperationalState?.resetLabel();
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

  //   clickedRadioButton(val,type){
  //    if(type === 'selectedConnectionStatus' && val === this.filterCriteria.selectedConnectionStatus){
  //       this.filterCriteria.selectedConnectionStatus = "";
  //         this.selectedConnectionStatus = undefined;
  //                 console.log("selectedConnectionStatus clicked",this.filterCriteria.selectedConnectionStatus)

  //   }    
  //   if(type === 'selectedFaultsStatus'  && val === this.filterCriteria.selectedFaultsStatus){
  //               this.filterCriteria.selectedFaultsStatus = "";
  // this.selectedFaultsStatus =undefined;
  //       console.log("selectedFaultsStatus clicked",this.filterCriteria.selectedFaultsStatus)

  //   }
  //   if(type === 'selectedOperationalStatus'  && val === this.filterCriteria.selectedOperationalStatus){
  //               this.filterCriteria.selectedOperationalStatus = "";
  //               this.selectedOperationalStatus = undefined;
  //       console.log("selectedOperationalStatus clicked",this.filterCriteria.selectedOperationalStatus)

  //   }
  //       this.searchDevices();

  // }

  changeRadioButton(val, type) {
    if (type === 'selectedConnectionStatus') {
      if (val === "COMMON.DISCONNECTED") {
        this.filterCriteria.selectedConnectionStatus = 'Offline';
      } else {
        this.filterCriteria.selectedConnectionStatus = val;
      }
      //this.filterCriteria.selectedConnectionStatus = val;      
    }
    if (type === 'selectedFaultsStatus') {
      this.filterCriteria.selectedFaultsStatus = val;

    }
    if (type === 'selectedOperationalStatus') {
      this.filterCriteria.selectedOperationalStatus = val;

    }
    this.searchDevices();

  }
  getDeviceTypes() {
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data?.customerId;
      this.searchModel = '';
      this.showFilter = false;
      this.showMap = false;
      this.resetFilter();
      if (this.selectedCustomerId) {
        this.deviceTypeControllerService.getDeviceTypesUsingGET(this.selectedCustomerId, 1, 100).subscribe((x: any) => {
          this.deviceTypes = x.content;
        });
      }
    });
  }

  conStateChange(type: string, data: any) {
    // this.selectedConnectionStatus = data.value;
    this.changeRadioButton(data.value, type);
  }
  getStyle(item) {
    if (Object.keys(item).length > 0) {
      if (item?.operationalStatus?.toLowerCase() === 'not in operation' && (item?.faultStatus?.toLowerCase() === 'none')) {
        return 'solid 5px #FFD600';
      }
      if (item?.operationalStatus?.toLowerCase() === 'in operation' && (item?.faultStatus?.toLowerCase() === 'none')) {
        return 'solid 5px #00B918';
      }
      // tslint:disable-next-line: max-line-length
      if ((item?.operationalStatus?.toLowerCase() === 'in operation' || item?.operationalStatus?.toLowerCase() === 'not in operation') && (item?.faultStatus?.toLowerCase() === 'degraded')) {
        return 'solid 5px orange';
      }
      // tslint:disable-next-line: max-line-length
      if ((item?.operationalStatus?.toLowerCase() === 'in operation' || item?.operationalStatus?.toLowerCase() === 'not in operation') && (item?.faultStatus?.toLowerCase() === 'out of service')) {
        return 'solid 5px #DF1E16';
      }
    }
    else {
      return 'none';
    }
  }
  getConnectionColor(item) {
    if (item.deviceId === this.selectedItem['deviceId']) {
      return 'selected-card'
    } else {
      return item.connectionState === 'COMMON.CONNECTED' ? 'connected-card' : 'offline-card';
    }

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

  emitGetAllDevice(){
    this.getAllDevices.emit();
  }

  checkType(value: any): string {
    return typeof value;
  }
}
