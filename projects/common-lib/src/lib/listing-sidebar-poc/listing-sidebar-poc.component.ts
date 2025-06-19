import { Component, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { DeviceControllerService, DeviceGroupControllerService, DeviceTypeControllerService, RegistrationFormResourceService } from 'api-lib-poc';
import { TOASTER_TYPES } from '../kpit-component/models/all.enum';
import { PaginationComponent } from '../pagination/pagination.component';
import { IntercomService } from '../services/intercom.service';
import * as Atlas from 'azure-maps-control';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { ShowHideDirective } from '@angular/flex-layout';
import { TimezoneService } from '../services/timezone.service';
import { BehaviorSubject, debounceTime, skip } from 'rxjs';
import { NgxSpinnerService } from 'ngx-spinner';

const enum DEVICE_MONITORING_TAB {
  DEFAULT = 'TCU'
}
@Component({
  selector: 'listing-sidebar-poc',
  templateUrl: './listing-sidebar.component.html',
  styleUrls: ['./listing-sidebar.component.scss']
})
export class ListingSidebarPocComponent implements OnInit, OnChanges {
  conectionStatuses = [
    {
      status: 'Any Status'
    },
    {
      status: "Connected"
    },
    {
      status: "Disconnected"
    }
  ];
  operationalStatuses = [
    {
      status: 'Any Status'
    },
    {
      status: 'In Operation'
    },
    {
      status: 'Not In Operation'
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
      type: 'Any Fault'
    },
    // {
    //   type: 'Specific Fault Code'
    // },
    {
      type: 'Select Fault Code'
    },
    {
      type: 'No Faults'
    },
    {
      type: 'Unfiltered'
    }];

  faultSelectionType = 'Unfiltered';

  @ViewChild('lsDeviceType') elDeviceType: any;
  @ViewChild('lsConnectionState') elConnectionState: any
  @ViewChild('lsFaultSelection') elFaultSelection: any
  @ViewChild('lsOperationalState') elOperationalState: any
  @ViewChild('s1') searchbarComponent1: any;
  @ViewChild('s2') searchbarComponent2: any;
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
  isdisabled: boolean = true
  debouncer:BehaviorSubject<any> =  new BehaviorSubject<any>({searchString:undefined,pageNumber:0});
  debouncerObservable = this.debouncer.asObservable();
  totalCount: any;
  fetchingData: boolean=false
  constructor(
    private deviceTypeControllerService: DeviceTypeControllerService, 
    private intercom: IntercomService, 
    private deviceController: DeviceControllerService, 
    private deviceGroupControllerService: DeviceGroupControllerService,
    private timezoneService: TimezoneService,
    private activatedRoute: ActivatedRoute,
    private spinnerService: NgxSpinnerService,
    private registrationFormService: RegistrationFormResourceService
  ) { 
    this.debouncerObservable.pipe(debounceTime(700),skip(1)).subscribe(
      (value)=> this.fetchListData.emit(value)
      )
  }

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
    onDeleteItem: (item) => { },
    radioOptions:[],
    totalPages:0,
    totalElements:0
  };
  deleteClicked = false; // default settings
  @Input() forDeviceMonitoring: boolean = false;
  @Input() forProductRegistration: boolean = false;
  // @Input() selectionCustomer : any;
  // @Input() selectedUser : any;
  @Output() mapClicked = new EventEmitter<any>();
  @Output() filterClicked = new EventEmitter<any>();
  @Output() updatedDevices = new EventEmitter<any>();
  @Output() fetchListData = new EventEmitter<any>();
  @Input() sortOptionChanged: any;
  conStatus: String;
  // Sorting Variables
  sortKey = null;
  sortIndex = 0;
  sortOrder = true; // false = 'desc' & true = 'asc'
  favoriteSeason: string;
  seasons: string[] = ['Winter', 'Spring', 'Summer', 'Autumn'];
  searchModel: string;  // Search Value
  selectedItem = {deviceId: null};    // Selected Item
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
  selectedDevice = 'Devices';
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
      device: "Devices"
    },
    {
      device: "Device Groups"
    }
  ];

  devices: any = [];
  deviceTypes: any = [];
  selectedDeviceOption: string;
  selectedDeviceType: any;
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
  selectedConnectionStatus = 'Any Status';
  selectedFaultsStatus: any;
  selectedOperationalStatus = 'Any Status';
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
  //For device monitoring
  @Input() tabOptions;
  @Input() activeTab:string = DEVICE_MONITORING_TAB.DEFAULT;
  @Output() tabClicked = new EventEmitter<any>();
  @Output() userTypeClicked = new EventEmitter<any>();
  @Output() customerTypeClicked = new EventEmitter<any>();
  @Output() customerClicked = new EventEmitter<any>();
  userTypeSelected: string = "Internal Users";
  customerAccountList = [];
  componentFilterOptions = [    
    {name:'Connected'},
    {name:'Disconnected'},
    {name:'Created'},
    {name:'Rejected'},
    {name:'All'}
  ]

  selectedConnectionType='All'


  ngOnChanges(changes: SimpleChanges) {
    if (changes.listOptions) {
      this.content = changes.listOptions.currentValue.list;
      if(this.intercom.getPersist('selectedModule')==='device-mgmt'){

        this.PAGES=changes.listOptions.currentValue.totalPages
        this.totalCount=changes.listOptions.currentValue.totalElements
        this.spinnerService.hide('fetchingDataSpinner');
        this.fetchingData=false
        
      }
      
      if (this.listOptions.paginationEnabled) {
        if(this.intercom.getPersist('selectedModule')!='device-mgmt'){
        this.sort(0, false);
        }
        if (this.intercom.getPersist('selectionCustomer') && Object.keys(this.intercom.getPersist('selectionCustomer')).length > 0) {
          this.selectSidebarItem(this.intercom.getPersist('selectionCustomer'))
        } else {
          if (this.intercom.getPersist('selectedDevice') && Object.keys(this.intercom.getPersist('selectedDevice')).length > 0) {
            this.selectSidebarItem(this.intercom.getPersist('selectedDevice'))
          }else if(this.intercom.getPersist('selectedUser') && Object.keys(this.intercom.getPersist('selectedUser')).length > 0  && this.selectedModule === 'user-mgmt' ){
            this.selectSidebarItem(this.intercom.getPersist('selectedUser'))
          
          }else if(this.intercom.getPersist('selectedVehicleType') && Object.keys(this.intercom.getPersist('selectedVehicleType')).length > 0){
            this.selectSidebarItem(this.intercom.getPersist('selectedVehicleType'))
          }else {
            this.selectSidebarItem(this.content[0]);
          }
          // this.intercom.setPersist('selectionCustomer', this.content[0])
        }
        if(this.intercom.getPersist('selectedModule')!='device-mgmt'){
        this.paginatedContent = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
        this.PAGES = this.paginatedContent.length;
        this.totalCount=this.listOptions.list.length
        if (this.paginatedContent && this.paginatedContent[0] !== undefined && this.paginatedContent[0][0] !== undefined && Object.keys(this.paginatedContent[0][0]).length > 0) {
          //this.selectSidebarItem(this.paginatedContent[0][0]);
        }
      }
      } else {
        this.sort(0, false);
        if (Object.keys(this.content[0]).length > 0) {
          // this.selectSidebarItem(this.content[0]);
          if (this.intercom.getPersist('selectedDevice') && this.selectedModule === 'device-mgmt') {
            this.selectSidebarItem(this.intercom.getPersist('selectedDevice'))
          } else if(this.intercom.getPersist('selectedSCMDetail') && this.selectedModule === 'scm-details') {
            this.selectSidebarItem(this.intercom.getPersist('selectedSCMDetail'))
          }else {
            this.selectSidebarItem(this.content[0]);
          }
        }
      }
    } else if (changes.sortOptionChanged) {
      this.sortType = changes.sortOptionChanged.currentValue
      this.searchDevices();
    }
    if (changes.selectedDeviceGrp && changes.selectedDeviceGrp.currentValue) {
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
  }
  getDeviceByGroupId(deviceId) {
    this.deviceGroupControllerService.getDeviceGroupSummaryUsingGET(deviceId, 0, 2000, this.sortType).subscribe((x: any) => {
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
    if (this.selectedDevice === 'Device Groups') {
      this.getDeviceByGroupId(item.deviceGroupId);
    } else {

    }

  }

  ngOnInit(): void {
    this.content = this.listOptions.list;
    this.sortIndex = 0;
    this.sortOrder = true;
    this.intercom.getISub('selectedModule').subscribe(data => {
      this.selectedModule = data;
    });
    if (this.selectedModule === 'user-mgmt') {
      this.selectedUser = this.intercom.getPersist('selectedUser');
      this.selectSidebarItem(this.selectedUser);
      this.getAllCustomers();
    }
    else if (this.selectedModule === 'customer-mgmt') {
      this.selectedCustomer = this.intercom.getPersist('selectionCustomer');
      this.selectSidebarItem(this.selectedCustomer);
    }
    else if (this.selectedModule === 'device-mgmt') {
      this.getDeviceTypes();
      this.selectSidebarItem(this.intercom.getPersist('selectedDevice'));
    }

    this.activatedRoute.queryParams.subscribe((params: ParamMap) => {
      const userType = params['userType'];
      if(userType){
        setTimeout(() => {
          this.userTypeSelected = userType
          this.afterUserTypeSelected({'value' : userType})
        }, 500)
      }
    });
  }

  getAllCustomers(){
    this.registrationFormService.getAllCustomerUsingGET(0,null,2000).subscribe((data: any) => {
      this.customerAccountList = data.content;
    }, error => {
      this.customerAccountList = [];
    })
  }

  sort(i, stric = true) {
    if(this.intercom.getPersist('selectedModule')!='device-mgmt'){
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
            sortOrder = ['Offline', 'Connected'];
          } else {
            sortOrder = ['Connected', 'Offline'];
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
}

  sortAlphabateically(data, key, sortOrder = true) {
    if(this.intercom.getPersist('selectedModule')!='device-mgmt'){
      this.CURR_PAGE = 1;
      }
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
    if(this.intercom.getPersist('selectedModule')==='device-mgmt'){
    this.debouncer.next({searchString:(this.searchModel == '')?undefined:this.searchModel,pageNumber: page-1,connectionState:this.selectedConnectionType.toUpperCase()})
    }else{
    this.paginatedContent = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
    this.PAGES = this.paginatedContent.length;
    }
  }

  onConnectionStateChange(event){
    this.selectedConnectionType=event.name
    const upperName=event.name.toUpperCase()
    this.CURR_PAGE=1
    this.debouncer.next({searchString:(this.searchModel == '')?undefined:this.searchModel,pageNumber:0,connectionState:upperName})
  }



  deleteSidebarItem(item) {
    this.deleteClicked = true;
    this.listOptions.onDeleteItem(item);
  }

  afterSearch({ search, value }) {
    this.searchModel = search;
    if(this.intercom.getPersist('selectedModule')==='device-mgmt'){
      this.fetchingData=true
      this.spinnerService.show('fetchingDataSpinner');
      this.debouncer.next({searchString:(this.searchModel == '')?undefined:this.searchModel,pageNumber: 0,connectionState:this.selectedConnectionType.toUpperCase()})
      this.CURR_PAGE = 1
      
    }
    else{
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

  }
  showFilter: boolean = false;
  showMap: boolean = false;
  // onMapClicked() {
  //   this.showMap = !this.showMap;
  //   this.mapClicked.emit(this.showMap);
  // }

  // onFilterClicked() {
  //   this.showFilter = !this.showFilter;
  //   if (this.showMap == true) {
  //     this.showMap = !this.showMap;
  //     this.mapClicked.emit(this.showMap);
  //   }
  //   if (this.intercom.getPersist('selectedDevice')) {
  //     this.selectSidebarItem(this.intercom.getPersist('selectedDevice'))
  //   } else if (this.paginatedContent && this.paginatedContent[0] !== undefined && this.paginatedContent[0][0] !== undefined && Object.keys(this.paginatedContent[0][0]).length > 0) {
  //     this.selectSidebarItem(this.paginatedContent[0][0]);
  //   }
  //   this.filterClicked.emit(this.showFilter);
  //   this.showMap = false;
  // }

  afterSelectingDevice(event) {
    this.selectedDevice = event.device;
    if (event.device !== 'Device Groups') {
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
    this.selectedConnectionStatus = event.status;
    if (event.status === "Disconnected") {
      this.filterCriteria.selectedConnectionStatus = 'Offline';
    } else {
      this.filterCriteria.selectedConnectionStatus = event.status;
    }
    this.searchDevices();
  }

  afterFaultSelection(event) {
    this.currentSelectedFilter = '';
    this.faultSelectionType = event.type;

      this.filterCriteria.selectedFaultsStatus = event.type;
      this.searchDevices();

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
    event.status = event.status.replace("Not In Operation", "Not in operation");
    this.filterCriteria.selectedOperationalStatus = event.status;
    this.selectedOperationalStatus = event.status;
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
    this.faultSelectionType = 'Unfiltered';
    this.faultsList = [];
    this.selectedFaultsStatus = undefined;
    this.selectedConnectionStatus
    //this.elFaultSelection.resetLabel();
    this.selectedConnectionStatus = undefined;
    this.selectedOperationalStatus = undefined;
    // this.elConnectionState.resetLabel();
    // this.elOperationalState.resetLabel();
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
        if (property === 'selectedFaultsStatus' && this.faultSelectionType == "Select Fault Code") {
          queryArr.push(selectedFaultsStatus)
        }
        if (property === 'selectedFaultsStatus' && this.faultSelectionType == "No Faults") {
          queryArr.push(`{\"fault_status\":\"None\"}`)
        }
        if (property === 'selectedFaultsStatus' && this.faultSelectionType == "Any Fault") {
          queryArr.push(`{\"fault_status\":{\"$in\":[\"Out of Service\",\"degraded\"]}}`)
        }
        if (property === 'selectedOperationalStatus' && this.selectedOperationalStatus !== 'Any Status') {
          queryArr.push(selectedOperationalStatus)
        }
        if (property === 'selectedConnectionStatus' && this.selectedConnectionStatus !== 'Any Status') {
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
      if (['deviceType', 'agency', 'operator', 'facility', 'station', 'subStation', 'stationDevicePosition', 'gateArray', 'arrayPosition'].includes(this.currentSelectedFilter)) {
        this.getHierarchyData(filter);
        // this.getBusIds(filter);
      }
      this.deviceController.getDeviceDetailsBySearchUsingPOST(filter).subscribe((x: any) => {
        let devicesForfilter = x.content.map((y: any) => {
          return { ...y, isChecked: false }
        });
        this.devices = devicesForfilter;
        this.updatedDevices.emit(this.devices)
        this.devices = PaginationComponent.processPages(this.devices, this.PAGES, this.PER_PAGE)
        this.PAGES = this.devices.length;
        if(this.intercom.getPersist('selectedModule')!='device-mgmt'){
          this.CURR_PAGE = 1;
          }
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
    this.devices = []
    this.updatedDevices.emit(this.devices)
    this.selectedDeviceType = undefined;
    // this.filterCriteria.deviceTypeId = "";
    // this.selectedDeviceType = undefined;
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
  changeRadioButton(val, type) {
    if (type === 'selectedConnectionStatus') {
      if (val === "Disconnected") {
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
    this.deviceTypeControllerService.getDeviceTypesUsingGET(0, 2000).subscribe((response: any) => {
      this.deviceTypes = response.content;    
      if (this.deviceTypes.length > 0) {
        this.selectedDeviceType = this.deviceTypes[0].deviceTypeName + ' - ' + this.deviceTypes[0].deviceType;
        this.filterCriteria.deviceTypeId = this.deviceTypes[0].deviceTypeId;
        //this.searchDevices();
      }
    });
  }
  conStateChange(type: string, data: any) {

    this.changeRadioButton(data.value, type);
  }
  getStyle(item) {
    if (Object.keys(item).length > 0) {
      if (item.connectionState?.toLowerCase() === 'connected') {
        return 'solid 5px #3CBD7A';
      }
      if (item.connectionState?.toLowerCase() === 'created') {
        return 'solid 5px #188FA7';
      }
      if (item.connectionState?.toLowerCase() === 'disconnected') {
        return 'solid 5px #A4A4A4';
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
      return item.connectionState === 'CONNECTED' ? 'connected-card' : 'offline-card';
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

  getFormattedDateString(date) {
    return date ? this.timezoneService.formatDateToString(date) : 'No data available';
  }

  afterTabSelected(event) {
    this.searchModel=''
    this.selectedConnectionType='All'
    this.CURR_PAGE=1
    this.tabClicked.emit(event)
  }

  setSearchLabel(event){
    this.searchbarComponent1?.setSearchLabel(event);
    this.searchbarComponent2?.setSearchLabel(event);
  }

  afterUserTypeSelected(event) {
    this.userTypeClicked.emit(event)
  }

  afterSelectingCustomer(event) {
    this.customerClicked.emit(event);
  }
}
