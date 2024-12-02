import { Component, EventEmitter, OnInit, Output, Renderer2, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { UserResourceService, DeviceControllerService, ReferenceDataFilesControllerService } from 'api-lib';
import { COMPONENT_STATE, IntercomService, LocalStorageService, MenuService, UserAuthority } from 'common-lib';
import { isString } from 'util';
import { Utility } from '../../utility';
import { CustomerDetailsHierarchyScreenComponent } from '../customer-details-hierarchy-screen/customer-details-hierarchy-screen.component';
import { DatePipe } from '@angular/common';
import { MatSidenav } from '@angular/material/sidenav';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'lib-customer-details-screen',
  templateUrl: './customer-details-screen.component.html',
  styleUrls: ['./customer-details-screen.component.scss']
})
export class CustomerDetailsScreenComponent implements OnInit {
  fileData: any = [];
  CURR_PAGE: any;
  PAGES = 2;
  PER_PAGE = 6;
  currentSortKey: string;
  currentSortOrder: string;
  searchFile: string;
  totalFiles: number;
  filteredFileData: any = [];
  filteredRefData: any[];
  searchModel = "";
  totalItems = 0
  agencyData: any;
  operatorData: any[];
  facilityData: any[];
  stationData: any[];
  subStationData: any[];
  arrayData: any[];
  vehicleData: any[];
  positionData: any[];
  stationPositionData: any[];
  breadHeight = 0;
  showHierarchy = false;
  hData: any[];
  hierarcyData: any[];
  colsData = [];
  colsD = [];
  showPrevious = false;
  totalHierarchy = 0;
  permission:string = UserAuthority.CUSTOMER.CREATE_CUSTOMER;
  loggedUser;


  constructor(private profileService: UserResourceService, private intercom: IntercomService, private router: Router, private deviceControllerService: DeviceControllerService,
    private referenceDataFilesControllerService: ReferenceDataFilesControllerService, private renderer: Renderer2,
    public menuService: MenuService,
    private userResourceService: UserResourceService,
    private localStorageService: LocalStorageService,
    private translateService: TranslateService
    ) {
    // this.activeSlide = this.tabs[0];
    // console.log('active tabs--->', this.activeSlide);
    this.cols = ['operationalStatus', 'activeFaults'];
  }

  // mainContentOptions = {
  //   createBtn: false,
  //   cancleBtn: false,
  //   // tabs: ['Agency', 'Operator Name', 'Stations', 'Facility', 'List of Vehicles', 'Position'],
  //   onCreateClicked: this.onCreateClicked.bind(this),
  //   onEditClicked: this.onEditClicked.bind(this),
  //   afterTabSelected: this.afterTabSelected.bind(this),
  // };
  cols = [];
  isBtnShow: boolean = false;
  isActiveAgency: boolean = true;
  selectedDevices: any = 10;
  selectedDevicesForFilter: any = [];
  selectionCustomer;
  sortType = [];
  allSortType = [];
  allDataView = [];
  showView = 'grid';
  isSortViewClicked = false;
  @Output() afterSortClicked: EventEmitter<any> = new EventEmitter();
  @ViewChild('child') child: CustomerDetailsHierarchyScreenComponent;
  listOptions = {
    sortKeys: ['name'],
    sortLabels: ["CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.CUSTOMER_NAME"],
    list: [{}],
    onSelectItem: this.onSelectItem.bind(this),
    paginationEnabled: true
  };
  // tabs: string[] = ['Agency', 'Operator Name', 'Stations', 'Facility', 'List of Vehicles','Position']


  refDataSet = [];

  refDataTyoe = [
    {
      key: "CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY"
    },
    {
      key: "CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR"
    },
    {
      key: "CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY"
    },
    {
      key: "CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION"
    },
    {
      key: "CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SUB_STATION"
    },
    {
      key: "CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE"
    },
    {
      key: "CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE_DEVICE_POSITION"
    },
    {
      key: "CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.GATE_ARRAY"
    }, {
      key: "CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION_DEVICE_POSITION"
    }
  ];

  selectedRefDataType = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY';


  selectColsHierarchy = []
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
      value: 'busId'
    },
    {
      name: 'Device Position',
      value: 'position'
    }
  ];
  dataViewOptions = [
    {
      key: 'Operational Status'
    },
    {
      key: 'Fault Status'
    }
  ];

  sortOptionsByAgency = [
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_AGENCY_ID'),
      value: 'agency_id'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_AGENCY_NAME'),
      value: 'agency_name'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_GEOGRAPHICAL_AREA'),
      value: 'geographical_area'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_CUSTOMER_ID'),
      value: 'customer_id'
    }
  ];
  sortOptionsByOperator = [
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_OPERATOR_ID'),
      value: 'operator_id'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_CUSTOMER_ID'),
      value: 'customer_id'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_OPERATOR_NAME'),
      value: 'operator_name'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_OPERATOR_TYPE'),
      value: 'operator_type'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_GEOGRAPHICAL_AREA'),
      value: 'geographical_area'
    }
  ];
  sortOptionsByStations = [
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_STATION_ID'),
      value: 'station_id'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_OPERATOR_ID'),
      value: 'operator_id'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_STATION_NAME'),
      value: 'station_name'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_GEOGRAPHICAL_AREA'),
      value: 'geographical_area'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_LONGITUDE'),
      value: 'longitute'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_LATITUDE'),
      value: 'latitute'
    }
  ];
  sortOptionsByFacility = [
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_FACILITY_ID'),
      value: 'facility_id'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_OPERATOR_ID'),
      value: 'operator_id'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_FACILITY_NAME'),
      value: 'facility_name'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_GEOGRAPHICAL_AREA'),
      value: 'geographical_area'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_LONGITUDE'),
      value: 'longitute'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_LATITUDE'),
      value: 'latitute'
    }
  ];
  sortOptionsByListOfVehicles = [
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_FACILITY_ID'),
      value: 'facility_id'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_OPERATOR_ID'),
      value: 'operator_id'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_VEHICLE_ID'),
      value: 'vehicle_id'
    }
  ];
  sortOptionsByPosition = [
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_LOGICAL_DEVICE_ID'),
      value: 'logical_device_id'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_DEVICE_TYPE'),
      value: 'device_type'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_OPERATOR_ID'),
      value: 'operator_id'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_VEHICLE_ID'),
      value: 'vehicle_id'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_POSITION'),
      value: 'position'
    }
  ];
  sortOptionsByGateArrays = [
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_ARRAY_ID'),
      value: 'array_id'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_STATION_ID'),
      value: 'station_id'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_SUB_STATION_ID'),
      value: 'sub_station_id'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_ARRAY_NAME'),
      value: 'array_name'
    }
  ];

  sortOptionsBySubStation = [
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_SUB_STATION_ID'),
      value: 'subStationId'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_STATION_ID'),
      value: 'stationId'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_SUB_STATION_NAME'),
      value: 'subStationName'
    }
  ]

  sortOptionsByStationDevicePosition = [
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_LOGICAL_DEVICE_ID'),
      value: 'logical_device_id'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_DEVICE_TYPE'),
      value: 'device_type'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_HOST_DEVICE'),
      value: 'host_device'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_STATION_ID'),
      value: 'station_id'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_SUB_STATION_ID'),
      value: 'sub_station_id'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_ARRAY_ID'),
      value: 'array_id'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_POSITION_NAME'),
      value: 'position_name'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_HOST_DEVICE_ID'),
      value: 'host_device_id'
    },
    {
      key: ('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SORT_BY_ARRAY_POSITION'),
      value: 'array_position'
    }
  ]

  sortOptions2 = [
    {
      key: "Device Logical Id"
    },
    {
      key: "Status"
    },
    {
      key: "Timestamp"
    },
    {
      key: "Ascending"
    },
    {
      key: "Descending"
    }

  ];
  selectColsForAgency = [
    {
      name: "Agency Id",
      value: 'agencyId',
      selected: true
    },
    {
      name: 'Agency Name',
      value: 'agencyName',
      selected: true
    },
    {
      name: 'Geographical Area',
      value: 'geographicalArea',
      selected: true
    },
    {
      name: 'Customer Id',
      value: 'customerId',
      selected: true
    }
  ];
  selectColsForOperator = [
    {
      name: 'Operator Id',
      value: 'operatorId',
      selected: false
    },
    {
      name: 'Customer Id',
      value: 'customerId',
      selected: true
    },
    {
      name: 'Operator Name',
      value: 'operatorName',
      selected: true
    },
    {
      name: 'Geographical Area',
      value: 'geographicalArea',
      selected: true
    },
    {
      name: 'Operator Type',
      value: 'operatorTypeStatus',
      selected: true
    }
  ];
  selectColsForStation = [
    {
      name: 'Station Id',
      value: 'stationId',
      selected: false
    },
    {
      name: 'Station Name',
      value: 'stationName',
      selected: true
    },
    {
      name: 'Geographical Area',
      value: 'geograpichalArea',
      selected: true
    },
    {
      name: 'Operator Id',
      value: 'operatorId',
      selected: true
    },
    {
      name: 'Longitute',
      value: 'longitute',
      selected: true
    },
    {
      name: 'Latitute',
      value: 'latitute',
      selected: true
    }
  ];
  selectColsForFacility = [
    {
      name: 'Facility Id',
      value: 'facilityId',
      selected: false
    },
    {
      name: 'Operator Id',
      value: 'operatorId',
      selected: true
    },
    {
      name: 'Facility Name',
      value: 'facilityName',
      selected: true
    },
    {
      name: 'Geographical Area',
      value: 'geograpichalArea',
      selected: true
    },
    {
      name: 'Longitute',
      value: 'longitute',
      selected: true
    },
    {
      name: 'Latitute',
      value: 'latitute',
      selected: true
    }
  ];
  selectColsForListOfVehicles = [
    {
      name: 'Facility Id',
      value: 'facilityId',
      selected: true
    },
    {
      name: 'Operator Id',
      value: 'operatorId',
      selected: true
    },
    {
      name: 'Vehicle Id',
      value: 'vehicleId',
      selected: true
    }
  ];
  selectColsForPosition = [
    {
      name: 'Logical Device Id',
      value: 'logicalDeviceId',
      selected: true
    },
    {
      name: 'Device Type',
      value: 'deviceType',
      selected: true
    },
    {
      name: 'Operator Id',
      value: 'operatorId',
      selected: true
    },
    {
      name: 'Vehicle Id',
      value: 'vehicleId',
      selected: true
    },
    {
      name: 'Position',
      value: 'position',
      selected: true
    }
  ];
  selectColsForGateArrays = [
    {
      name: 'Array Id',
      value: 'arrayId',
      selected: false
    },
    {
      name: 'Station Id',
      value: 'stationId',
      selected: true
    },
    {
      name: 'Sub-Station Id',
      value: 'subStationId',
      selected: true
    },
    {
      name: 'Array Name',
      value: 'arrayName',
      selected: true
    }
  ];

  selectColsForSubStation = [
    {
      name: 'Sub-Station ID',
      value: 'subStationId',
      selected: false
    },
    {
      name: 'Station Id',
      value: 'stationId',
      selected: true
    },
    {
      name: 'Sub-Station Name',
      value: 'subStationId',
      selected: true
    }
  ]

  selectColsForStationDevicePosition = [
    {
      name: 'Logical Device ID',
      value: 'logicalDeviceId',
      selected: true
    },
    {
      name: 'Device Type',
      value: 'deviceType',
      selected: true
    },
    {
      name: 'Host Device',
      value: 'hostDevice',
      selected: true
    },
    {
      name: 'Station Id',
      value: 'stationId',
      selected: true
    },
    {
      name: 'Sub-Station ID',
      value: 'subStationId',
      selected: false
    },
    {
      name: 'Array ID',
      value: 'arrayId',
      selected: true
    },
    {
      name: 'Position Name',
      value: 'positionName',
      selected: true
    },
    {
      name: 'Host Device ID',
      value: 'hostDeviceId',
      selected: true
    },
    {
      name: 'Array Position',
      value: 'arrayPosition',
      selected: true
    }
  ]

  selectColsForFile = [{
    name: "File Id",
    value: "fileId",
    selected: false
  },
  {
    name: "File Name",
    value: "filename",
    selected: true
  },
  {
    name: "Uploaded By",
    value: "uploadedBy",
    selected: true
  },
  {
    name: "Uploaded On",
    value: "uploadedBy",
    selected: true
  }
  ]

  activeSlide: string = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY';
  selectedCustomerView: any;
  showNewCustomer = false;
  authorities: any;

  cardKeys = [];
  selectableCols = [];
  cardKeys1 = []
  createPermission:string = UserAuthority.CUSTOMER.CREATE_CUSTOMER;

  afterSelectingRefDataType(event: any) {
    this.activeSlide = event?.key;
    this.cardKeys.length = 0;
    this.CURR_PAGE = 1;
    this.currentSortKey = "";
    this.currentSortOrder = "";
    this.getRefDataForKey(event?.key);
    this.clearSearchText(); // Clear search text when changing view
  }


   getRefDataForKey(key: any, sort?: string) {
    this.totalItems = 0;
    if(key === 'Agency') {
      key = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY';
    }

    switch (key) {
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY': this.getAgencyData(sort);
        this.allSortType = [...this.sortOptionsByAgency]
        break;
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR': this.getOperatorData(sort);
        this.allSortType = [...this.sortOptionsByOperator]
        break;
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY': this.getFacilityData(sort);
        this.allSortType = [...this.sortOptionsByFacility]
        break;
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION': this.getStationData(sort);
        this.allSortType = [...this.sortOptionsByStations]
        break;
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SUB_STATION': this.getSubstationData(sort)
        this.allSortType = [...this.sortOptionsBySubStation]
        break;
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE': this.getVehicleData(sort);
        this.allSortType = [...this.sortOptionsByListOfVehicles]
        break;
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE_DEVICE_POSITION': this.getVehiclePositonData(sort);
        this.allSortType = [...this.sortOptionsByPosition]
        break;
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.GATE_ARRAY': this.getGateArrayyData(sort);
        this.allSortType = [...this.sortOptionsByGateArrays]
        break;
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION_DEVICE_POSITION': this.getStationDevicePositionData(sort);
        this.allSortType = [...this.sortOptionsByStationDevicePosition]
        break;
    }
  }

  getAgencyData(sort?: String) {
    if (this.selectionCustomer?.customerId) {
      let sortOption;
      if (sort !== undefined && isString(sort)) {
        sortOption = []
        sortOption.push(sort);
      }
      this.deviceControllerService.getAllAgencyByCustomerIdUsingGET(this.selectionCustomer.customerId, this.CURR_PAGE - 1, this.PER_PAGE, sortOption).subscribe((data: any) => {
        if (data?.content) {
          this.agencyData = data?.content
          this.PAGES = data?.totalPages
          this.CURR_PAGE = parseInt(localStorage.getItem('currentPage'))
          this.totalItems = data?.totalElements;
          //this.agencyData = [...data.content];
          this.updateRefDataView('Agency');
        }
      })
    }
  }

  getOperatorData(sort?: String) {
    if (this.selectionCustomer?.customerId) {
      let sortOption;
      if (sort !== undefined && isString(sort)) {
        sortOption = []
        sortOption.push(sort);
      }
      this.deviceControllerService.getAllOperatorByCustomerIdUsingGET(this.selectionCustomer.customerId, this.CURR_PAGE - 1, this.PER_PAGE, sortOption).subscribe((data: any) => {
        if (data?.content) {
          this.PAGES = data?.totalPages
          this.operatorData = [...data.content];
          this.CURR_PAGE = parseInt(localStorage.getItem('currentPage'))
          this.totalItems = data?.totalElements;
          this.updateRefDataView('Operator')
        }
      })
    }
  }

  getFacilityData(sort?: String) {
    if (this.selectionCustomer?.customerId) {
      let sortOption
      if (sort !== undefined && isString(sort)) {
        sortOption = []
        sortOption.push(sort);
      }
      this.deviceControllerService.getAllFacilityByCustomerIdUsingGET(this.selectionCustomer.customerId, this.CURR_PAGE - 1, this.PER_PAGE, sortOption).subscribe((data: any) => {
        if (data?.content) {
          this.PAGES = data?.totalPages
          this.facilityData = [...data.content];
          this.CURR_PAGE = parseInt(localStorage.getItem('currentPage'))
          this.totalItems = data?.totalElements;
          this.updateRefDataView('Facility')
        }
      })
    }
  }

  getStationData(sort?: String) {
    if (this.selectionCustomer?.customerId) {
      let sortOption
      if (sort !== undefined && isString(sort)) {
        sortOption = []
        sortOption.push(sort);
      }
      this.deviceControllerService.getAllStationByCustomerIdUsingGET(this.selectionCustomer.customerId, this.CURR_PAGE - 1, this.PER_PAGE, sortOption).subscribe((data: any) => {
        if (data?.content) {
          this.PAGES = data?.totalPages
          this.stationData = [...data.content];
          this.CURR_PAGE = parseInt(localStorage.getItem('currentPage'))
          this.totalItems = data?.totalElements;
          this.updateRefDataView('Station')
        }
      })
    }
  }

  getSubstationData(sort?: String) {
    if (this.selectionCustomer?.customerId) {
      let sortOption
      if (sort !== undefined && isString(sort)) {
        sortOption = []
        sortOption.push(sort);
      }
      this.deviceControllerService.getAllSubStationByCustomerIdUsingGET(this.selectionCustomer.customerId, this.CURR_PAGE - 1, this.PER_PAGE, sortOption).subscribe((data: any) => {
        if (data?.content) {
          this.PAGES = data?.totalPages
          this.subStationData = [...data.content];
          this.CURR_PAGE = parseInt(localStorage.getItem('currentPage'))
          this.totalItems = data?.totalElements;
          this.updateRefDataView('Sub Station')
        }
      })
    }
  }

  getGateArrayyData(sort?: String) {
    if (this.selectionCustomer?.customerId) {
      let sortOption
      if (sort !== undefined && isString(sort)) {
        sortOption = []
        sortOption.push(sort);
      }
      this.deviceControllerService.getAllGateArrayByCustomerIdUsingGET(this.selectionCustomer.customerId, this.CURR_PAGE - 1, this.PER_PAGE, sortOption).subscribe((data: any) => {
        if (data?.content) {
          this.PAGES = data?.totalPages
          this.arrayData = [...data.content];
          this.CURR_PAGE = parseInt(localStorage.getItem('currentPage'))
          this.totalItems = data?.totalElements;
          this.updateRefDataView('Gate Array')
        }
      })
    }
  }

  getVehicleData(sort?: String) {
    if (this.selectionCustomer?.customerId) {
      let sortOption
      if (sort !== undefined && isString(sort)) {
        sortOption = []
        sortOption.push(sort);
      }
      this.deviceControllerService.getAllVehicleByCustomerIdUsingGET(this.selectionCustomer.customerId, this.CURR_PAGE - 1, this.PER_PAGE, sortOption).subscribe((data: any) => {
        if (data?.content) {
          this.PAGES = data?.totalPages
          this.vehicleData = [...data.content];
          this.CURR_PAGE = parseInt(localStorage.getItem('currentPage'))
          this.totalItems = data?.totalElements;
          this.updateRefDataView('Vehicle')
        }
      })
    }
  }

  getVehiclePositonData(sort?: String) {
    if (this.selectionCustomer?.customerId) {
      let sortOption
      if (sort !== undefined && isString(sort)) {
        sortOption = []
        sortOption.push(sort);
      }
      this.deviceControllerService.getAllVehicleDevicePositionByCustomerIdUsingGET(this.selectionCustomer.customerId, this.CURR_PAGE - 1, this.PER_PAGE, sortOption).subscribe((data: any) => {
        if (data?.content) {
          this.PAGES = data?.totalPages
          this.positionData = [...data.content];
          this.CURR_PAGE = parseInt(localStorage.getItem('currentPage'))
          this.totalItems = data?.totalElements;
          this.updateRefDataView('Vehicle Device Position')
        }
      })
    }
  }

  getStationDevicePositionData(sort?: String) {
    if (this.selectionCustomer?.customerId) {
      let sortOption
      if (sort !== undefined && isString(sort)) {
        sortOption = []
        sortOption.push(sort);
      }
      this.deviceControllerService.getAllStationDevicePositionByCustomerIdUsingGET(this.selectionCustomer.customerId, this.CURR_PAGE - 1, this.PER_PAGE, sortOption).subscribe((data: any) => {
        if (data?.content) {
          this.PAGES = data?.totalPages
          this.stationPositionData = [...data.content];
          this.totalItems = data?.totalElements;
          this.CURR_PAGE = parseInt(localStorage.getItem('currentPage'))
          this.updateRefDataView('Station Device Position')
        }
      })
    }
  }

  updateRefDataView(key: any) {
    switch (key) {
      case 'Agency':
        this.cardKeys = [...this.RefDataVieCols[key]];
        this.selectableCols = [...this.selectColsForAgency];
        this.refDataSet = this.agencyData;
        this.filteredRefData = [...this.refDataSet];
        localStorage.setItem('upload title', 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY');
        break;
      case 'Operator':
        this.cardKeys = [...this.RefDataVieCols[key]];
        this.selectableCols = [...this.selectColsForOperator];
        this.refDataSet = this.operatorData;
        this.filteredRefData = [...this.refDataSet];
        localStorage.setItem('upload title', 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR');
        break;
      case 'Facility':
        //this.cardKeys = [...this.RefDataVieCols[key]];
        this.selectableCols = [...this.selectColsForFacility];
        this.refDataSet = this.facilityData;
        this.cardKeys = [...this.RefDataVieCols[key]];
        this.filteredRefData = [...this.refDataSet];
        localStorage.setItem('upload title', 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY');
        break;
      case 'Station':
        //this.cardKeys = [...this.RefDataVieCols[key]];
        this.selectableCols = [...this.selectColsForStation];
        this.refDataSet = this.stationData;
        this.cardKeys = [...this.RefDataVieCols[key]];
        this.filteredRefData = [...this.refDataSet];
        localStorage.setItem('upload title', 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION');
        break;
      case 'Sub Station':
        this.cardKeys = [...this.RefDataVieCols[key]];
        this.selectableCols = [...this.selectColsForStation];
        this.refDataSet = this.subStationData;
        this.cardKeys = [...this.RefDataVieCols[key]];
        this.filteredRefData = [...this.refDataSet];
        localStorage.setItem('upload title', 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SUB_STATION');
        break;
      case 'Vehicle':
        this.cardKeys = [...this.RefDataVieCols[key]];
        this.selectableCols = [...this.selectColsForListOfVehicles];
        this.refDataSet = this.vehicleData;
        //this.cardKeys = [...this.RefDataVieCols[key]];
        this.filteredRefData = [...this.refDataSet];
        localStorage.setItem('upload title', 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE');
        break;
      case 'Vehicle Device Position':
        this.cardKeys = [...this.RefDataVieCols[key]];
        this.selectableCols = [...this.selectColsForPosition];
        this.refDataSet = this.positionData;
        this.cardKeys = [...this.RefDataVieCols[key]];
        this.filteredRefData = [...this.refDataSet];
        localStorage.setItem('upload title', 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE_DEVICE_POSITION');
        break;
      case 'Gate Array':
        //this.cardKeys = [...this.RefDataVieCols[key]];
        this.selectableCols = [...this.selectColsForGateArrays];
        this.refDataSet = this.arrayData;
        this.cardKeys = [...this.RefDataVieCols[key]];
        this.filteredRefData = [...this.refDataSet];
        localStorage.setItem('upload title', 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.GATE_ARRAY');
        break;
      case 'Station Device Position':
        //this.cardKeys = [...this.RefDataVieCols[key]];
        this.selectableCols = [...this.selectColsForStationDevicePosition];
        this.refDataSet = this.stationPositionData;
        this.cardKeys = [...this.RefDataVieCols[key]];
        this.filteredRefData = [...this.refDataSet];
        localStorage.setItem('upload title', 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION_DEVICE_POSITION');
        break;
    }
  }

  RefDataVieCols = {
    'Agency': ['agencyName', 'geographicalArea', 'customerId', 'agencyId'],
    'Operator': ['operatorName', 'geographicalArea', 'customerId', 'operatorTypeStatus', 'operatorId'],
    'Facility': ['facilityName', 'geographicalArea', 'operatorId', 'latitude', 'longitude', 'facilityId'],
    'Station': ['stationName', 'geographicalArea', 'operatorId', 'latitude', 'longitude', 'stationId'],
    'Sub Station': ['subStationName', 'stationId', 'subStationId'],
    'Gate Array': ['arrayName', 'stationId', 'subStationId', 'arrayId'],
    'Vehicle': ['vehicleId', 'facilityId', 'operatorId'],
    'Vehicle Device Position': ['position', 'vehicleId', 'operatorId', 'logicalDeviceId', 'devcieType'],
    'Station Device Position': ['positionName', 'stationId', 'logicalDeviceId', 'arrayPosition', 'subStationId', 'hostDevice', 'arrayId', 'deviceType', 'hostDeviceId'],
  }


  onCreateClicked() {
    this.router.navigateByUrl('/screens/identity-and-governance/new-customer');
  }

  // onEditClicked() {
  // }

  getRefDataCol(key) {
    return this.RefDataVieCols[key];
  }

  // afterTabSelected(tab: string) {
  //   this.activeSlide = tab;
  //   if (this.activeSlide !== 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY') {
  //     this.isActiveAgency = true;
  //   }
  //   else {
  //     this.isActiveAgency = false;
  //   }
  //   this.checkSortOptions();
  //   this.checkDataView();
  // }

  onSelectItem(customer) {
    if (customer.customerId) {
      this.profileService.getCustomersByIdUsingGET(customer.customerId).subscribe((customerDetails: any) => {
        this.intercom.setPersist('selectionCustomer', customerDetails);
        customer['contactNo']= customerDetails?.contactNo;
        this.updateCustomerContent(customer);
      });
    } else {
      this.intercom.setPersist('selectionCustomer', customer);
      this.updateCustomerContent(customer);
    }
  }



  ngOnInit(): void {
    this.breadHeight = this.intercom.getPersist('breadHeight');

    this.selectionCustomer = this.intercom.getPersist('selectionCustomer');
    this.intercom.setComponentState('lib-customer-selection-dropdown', COMPONENT_STATE.SHOW);
    this.intercom.setSelectedModule('customer-mgmt');
    if (this.selectionCustomer && Object.keys(this.selectionCustomer).length > 0) {
      this.updateCustomerContent(this.selectionCustomer);
    }
    if (this.localStorageService.getItem('authTokens') !== null && this.localStorageService.getItem('userData') !== null) {
      this.loggedUser = JSON.parse(this.localStorageService.getItem('userData'));
  }
  
  if (this.loggedUser) {
      this.userResourceService.getSpecificDetailsForCustomerUsingGET(this.loggedUser.id).subscribe((customerDTO) => {
          const customerList = customerDTO.content;
          customerList.map((cust: any) => {
            if (!cust.imageUrl) {
              cust.imageUrl = Utility.getCustomerProfileLetters(cust.name);
            }
          });
          this.listOptions = { ...this.listOptions, list: customerList };
          if (!this.selectionCustomer || Object.keys(this.selectionCustomer).length == 0) {
              this.selectionCustomer = customerList[0];
              this.updateCustomerContent(customerList[0]);
          }
  
          // Fetch agency data for the selected customer
          this.deviceControllerService.getAllAgencyByCustomerIdUsingGET(this.selectionCustomer.customerId, this.CURR_PAGE - 1, this.PER_PAGE).subscribe((data: any) => {
              this.agencyData = [...data?.content];
              this.PAGES = data?.totalPages;
              this.totalItems = data?.totalElements;
              this.updateRefDataView('Agency');
              this.getHierarchyData(this.agencyData[0].agencyId);
          });
      });
  }
  
    this.selectedCustomerView = [
      {
        "deviceId": 129,
        "activationDate": "2022-09-06T06:15:58.537+0000",
        "createdAt": "2022-09-06T06:15:58.537+0000",
        "createdBy": "ADMIN",
        "serialNo": "TESTOTA021",
        "title": "TESTOTA021",
        "status": "ACTIVE",
        "isDeleted": false,
        "logicalDeviceId": "ussanqnycncs23",
        "customerId": 68,
        "deviceTypeId": 12,
        "deviceType": "47",
        "connectionState": "Connected",
        "faultStatus": "Out of Service",
        "operationalStatus": "Not in operation",
        "latitude": 36.01039864,
        "longitude": 139.0054965,
        "activeFaults": [
          {
            "description": "Out Of Service",
            "reasonCode": "107"
          },
          {
            "description": "DAP taps table full",
            "reasonCode": "2206"
          },
          {
            "description": "UTT DAC Failure",
            "reasonCode": "310"
          }
        ],
        "hierarchy": {
          "agencyId": 1,
          "agencyName": "Victoria Regional Transit System System",
          "operatorId": 1,
          "operatorName": "HandyDART-1",
          "facilityId": 1,
          "facilityName": "Victoria Station",
          "busId": 1002,
          "position": 2
        }
      },
      {
        "deviceId": 130,
        "activationDate": "2022-09-06T06:19:37.659+0000",
        "createdAt": "2022-09-06T06:19:37.659+0000",
        "createdBy": "ADMIN",
        "serialNo": "TESTOTA022",
        "title": "TESTOTA022",
        "status": "ACTIVE",
        "isDeleted": false,
        "logicalDeviceId": "ussanqnycncs81",
        "customerId": 68,
        "deviceTypeId": 12,
        "deviceType": "47",
        "connectionState": "Connected",
        "faultStatus": "Out of Service",
        "operationalStatus": "Not in operation",
        "latitude": 36.0770956,
        "longitude": 139.7157937,
        "activeFaults": [
          {
            "description": "Mars Coin Checksum Error",
            "reasonCode": "540"
          }
        ],
        "hierarchy": {
          "agencyId": 2,
          "agencyName": "Cowichan Valley Regional Transit DMS ",
          "operatorId": 2,
          "operatorName": "HandyDART-2",
          "facilityId": 2,
          "facilityName": "Prince George Depot",
          "busId": 1005,
          "position": 2
        }
      },
      {
        "deviceId": 131,
        "activationDate": "2022-09-06T06:19:42.193+0000",
        "createdAt": "2022-09-06T06:19:42.193+0000",
        "createdBy": "ADMIN",
        "serialNo": "TESTOTA023",
        "title": "TESTOTA023",
        "status": "ACTIVE",
        "isDeleted": false,
        "logicalDeviceId": "ussanqnycncs55",
        "customerId": 68,
        "deviceTypeId": 12,
        "deviceType": "47",
        "connectionState": "Connected",
        "faultStatus": "Out of Service",
        "operationalStatus": "Not in operation",
        "latitude": 36.76145502,
        "longitude": 139.1647912,
        "activeFaults": [
          {
            "description": "PID Commanded OOS",
            "reasonCode": "1702"
          },
          {
            "description": "Software Error",
            "reasonCode": "143"
          },
          {
            "description": "EU Dispenser Jam",
            "reasonCode": "2602"
          },
          {
            "description": "Coin Handling Unit Comms Error",
            "reasonCode": "511"
          },
          {
            "description": "Receipt Issue Fail",
            "reasonCode": "905"
          }
        ],
        "hierarchy": {
          "agencyId": 1,
          "agencyName": "Victoria Regional Transit System System",
          "operatorId": 1,
          "operatorName": "HandyDART-1",
          "facilityId": 1,
          "facilityName": "Victoria Station",
          "busId": 1002,
          "position": 2
        }
      },
      {
        "deviceId": 132,
        "activationDate": "2022-09-18T11:12:49.455+0000",
        "createdAt": "2022-09-06T06:19:55.740+0000",
        "createdBy": "ADMIN",
        "serialNo": "TESTOTA024",
        "title": "TESTOTA024",
        "status": "ACTIVE",
        "isDeleted": false,
        "logicalDeviceId": "ussanqnycncs35",
        "customerId": 68,
        "deviceTypeId": 12,
        "deviceType": "47",
        "connectionState": "Connected",
        "faultStatus": "Out of Service",
        "operationalStatus": "Not in operation",
        "latitude": 36.38255634,
        "longitude": 139.7559731,
        "activeFaults": [
          {
            "description": "Door Target OOS",
            "reasonCode": "223"
          },
          {
            "description": "DAP Tap MAC Error",
            "reasonCode": "2229"
          },
          {
            "description": "Vault Exception",
            "reasonCode": "2012"
          },
          {
            "description": "Aisle Sensor Blocked",
            "reasonCode": "1206"
          },
          {
            "description": "Incorrect Tables",
            "reasonCode": "132"
          }
        ],
        "hierarchy": {
          "agencyId": 2,
          "agencyName": "Cowichan Valley Regional Transit DMS ",
          "operatorId": 2,
          "operatorName": "HandyDART-2",
          "facilityId": 2,
          "facilityName": "Prince George Depot",
          "busId": 1005,
          "position": 2
        }
      },
      {
        "deviceId": 133,
        "activationDate": "2022-09-06T11:23:25.244+0000",
        "createdAt": "2022-09-06T11:23:25.244+0000",
        "createdBy": "ADMIN",
        "serialNo": "TESTOTA025",
        "title": "TESTOTA025",
        "status": "ACTIVE",
        "isDeleted": false,
        "logicalDeviceId": "ussanqnycncs94",
        "customerId": 68,
        "deviceTypeId": 12,
        "deviceType": "47",
        "connectionState": "Connected",
        "faultStatus": "None",
        "operationalStatus": "In Operation",
        "latitude": 36.05317236,
        "longitude": 139.0967888,
        "activeFaults": [],
        "hierarchy": {
          "agencyId": 1,
          "agencyName": "Victoria Regional Transit System System",
          "operatorId": 1,
          "operatorName": "HandyDART-1",
          "facilityId": 1,
          "facilityName": "Victoria Station",
          "busId": 1002,
          "position": 2
        }
      },
      {
        "deviceId": 138,
        "activationDate": "2022-09-12T14:52:01.009+0000",
        "createdAt": "2022-09-12T14:52:01.009+0000",
        "createdBy": "ADMIN",
        "serialNo": "TESTOTA026",
        "title": "TESTOTA026",
        "status": "ACTIVE",
        "isDeleted": false,
        "logicalDeviceId": "ussanqnycncs49",
        "customerId": 68,
        "deviceTypeId": 12,
        "deviceType": "47",
        "connectionState": "Connected",
        "faultStatus": "None",
        "operationalStatus": "In Operation",
        "latitude": 36.28045869,
        "longitude": 139.149479,
        "activeFaults": [],
        "hierarchy": {
          "agencyId": 1,
          "agencyName": "Victoria Regional Transit System System",
          "operatorId": 1,
          "operatorName": "HandyDART-1",
          "facilityId": 1,
          "facilityName": "Victoria Station",
          "busId": 1002,
          "position": 2
        }
      },
      {
        "deviceId": 162,
        "activationDate": "2022-09-18T11:12:49.455+0000",
        "createdAt": "2022-09-18T11:12:49.455+0000",
        "createdBy": "ADMIN",
        "serialNo": "Device0004DH",
        "title": "Device0004DH",
        "status": "ACTIVE",
        "isDeleted": false,
        "logicalDeviceId": "ussanqnycncs38",
        "customerId": 68,
        "deviceTypeId": 12,
        "deviceType": "47",
        "connectionState": "Connected",
        "faultStatus": "None",
        "operationalStatus": "In Operation",
        "latitude": 33.60646436,
        "longitude": -84.74282059,
        "activeFaults": [],
        "hierarchy": {
          "agencyId": 2,
          "agencyName": "Cowichan Valley Regional Transit DMS ",
          "operatorId": 2,
          "operatorName": "HandyDART-2",
          "facilityId": 2,
          "facilityName": "Prince George Depot",
          "busId": 1004,
          "position": 3
        }
      },
      {
        "deviceId": 177,
        "activationDate": "2022-09-21T10:06:22.444+0000",
        "createdAt": "2022-09-21T10:06:22.444+0000",
        "createdBy": "ADMIN",
        "serialNo": "TESTDH013",
        "title": "TESTDH013",
        "status": "ACTIVE",
        "isDeleted": false,
        "logicalDeviceId": "ussanqnycncs59",
        "customerId": 68,
        "deviceTypeId": 12,
        "deviceType": "47",
        "connectionState": "Connected",
        "faultStatus": "None",
        "operationalStatus": "In Operation",
        "latitude": 36.30000727,
        "longitude": 138.5447875,
        "activeFaults": [],
        "hierarchy": {
          "agencyId": 1,
          "agencyName": "Victoria Regional Transit System System",
          "operatorId": 1,
          "operatorName": "HandyDART-1",
          "facilityId": 1,
          "facilityName": "Victoria Station",
          "busId": 1002,
          "position": 2
        }
      },
      {
        "deviceId": 179,
        "activationDate": "2022-09-22T06:26:51.321+0000",
        "createdAt": "2022-09-22T06:26:51.321+0000",
        "createdBy": "ADMIN",
        "serialNo": "Device0001HBM",
        "title": "Device0001HBM",
        "status": "ACTIVE",
        "isDeleted": false,
        "logicalDeviceId": "ussanqnycncs87",
        "customerId": 68,
        "deviceTypeId": 12,
        "deviceType": "47",
        "connectionState": "Offline",
        "faultStatus": "None",
        "operationalStatus": "In Operation",
        "latitude": 33.58240669,
        "longitude": -83.18553682,
        "activeFaults": [],
        "hierarchy": {
          "agencyId": 2,
          "agencyName": "Cowichan Valley Regional Transit DMS ",
          "operatorId": 2,
          "operatorName": "HandyDART-2",
          "facilityId": 2,
          "facilityName": "Prince George Depot",
          "busId": 1004,
          "position": 2
        }
      },
      {
        "deviceId": 181,
        "activationDate": "2022-09-22T07:14:58.313+0000",
        "createdAt": "2022-09-22T07:14:58.313+0000",
        "createdBy": "ADMIN",
        "serialNo": "TESTHBM001",
        "title": "TESTHBM001",
        "status": "ACTIVE",
        "isDeleted": false,
        "logicalDeviceId": "ussanqnycncs33",
        "customerId": 68,
        "deviceTypeId": 12,
        "deviceType": "47",
        "connectionState": "Connected",
        "faultStatus": "Out of Service",
        "operationalStatus": "Not in operation",
        "latitude": 36.41450289,
        "longitude": 139.7814305,
        "activeFaults": [
          {
            "description": "P2PE Device Key Expired",
            "reasonCode": "191"
          },
          {
            "description": "Swipe Reader Init Error",
            "reasonCode": "321"
          },
          {
            "description": "No Paddle Response",
            "reasonCode": "1225"
          },
          {
            "description": "P2PE Device Clock Failure",
            "reasonCode": "193"
          }
        ],
        "hierarchy": {
          "agencyId": 1,
          "agencyName": "Victoria Regional Transit System System",
          "operatorId": 1,
          "operatorName": "HandyDART-1",
          "facilityId": 1,
          "facilityName": "Victoria Station",
          "busId": 1002,
          "position": 2
        }
      },

    ]
    this.allSortType = [...this.sortOptionsByAgency];
    this.allDataView.push(this.selectColsForAgency)
  }

  updateCustomerContent(customer) {
    this.profileService.getSummaryByIdUsingGET(customer.customerId).subscribe((customerSummary) => {
      localStorage.setItem('activeCustomer', customer.customerId)
      this.selectionCustomer = { ...customer, ...customerSummary };
      if (!this.selectionCustomer.imageUrl) {
        this.selectionCustomer.imageUrl = Utility.getCustomerProfileLetters(this.selectionCustomer.name);
      }
      this.getRefDataForKey(this.activeSlide);
    });
  }
  afterSelectingSortKey(key) {
    if (this.currentSortKey === key?.value && this.currentSortOrder === ',asc') {
      this.getRefDataForKey(this.activeSlide, key?.value + ',desc')
      this.currentSortKey = key?.value;
      this.currentSortOrder = ',desc';
    } else {
      this.getRefDataForKey(this.activeSlide, key?.value + ',asc')
      this.currentSortKey = key?.value;
      this.currentSortOrder = ',asc';
    }

  }

  checkSortOptions() {
    this.allSortType = [];
    if (this.activeSlide === 'Agency') {
      this.allSortType.push(this.sortOptionsByAgency);
    }
    else if (this.activeSlide === 'Operator Name') {
      this.allSortType.push(this.sortOptionsByOperator);
    }
    else if (this.activeSlide === 'Stations') {
      this.allSortType.push(this.sortOptionsByStations);
    }
    else if (this.activeSlide === 'Facility') {
      this.allSortType.push(this.sortOptionsByFacility);
    }
    else if (this.activeSlide === 'List of Vehicles') {
      this.allSortType.push(this.sortOptionsByListOfVehicles);
    }
    else if (this.activeSlide === 'Vehicle Device Position') {
      this.allSortType.push(this.sortOptionsByPosition);
    }
    else if (this.activeSlide === 'Gate Arrays') {
      this.allSortType.push(this.sortOptionsByGateArrays);
    }
    else if (this.activeSlide === 'Station Device Position') {
      this.allDataView.push(this.sortOptionsByStationDevicePosition);
    }
  }
  checkDataView() {
    this.allDataView = [];
    if (this.activeSlide === 'Agency') {
      this.allDataView.push(this.selectColsForAgency)
    }
    else if (this.activeSlide === 'Operator Name') {
      this.allDataView.push(this.selectColsForOperator)
    }
    else if (this.activeSlide === 'Stations') {
      this.allDataView.push(this.selectColsForStation)
    }
    else if (this.activeSlide === 'Facility') {
      this.allDataView.push(this.selectColsForFacility)
    }
    else if (this.activeSlide === 'List of Vehicles') {
      this.allDataView.push(this.selectColsForListOfVehicles)
    }
    else if (this.activeSlide === 'Vehicle Device Position') {
      this.allDataView.push(this.selectColsForPosition);
    }
    else if (this.activeSlide === 'Gate Arrays') {
      this.allDataView.push(this.selectColsForGateArrays);
    }
    else if (this.activeSlide === 'Station Device Position') {
      this.allDataView.push(this.selectColsForStationDevicePosition);
    }
  }
  onHumbergClick() {
    // console.log('clicked from cusotmer');

    this.router.navigateByUrl("/screens/identity-and-governance/upload-ref-data");
  }
  afterSelectingSortParams(event) {
    this.sortType = [];
    if (event.key === 'Sort by Operational Status') {
      this.sortType.push('operational_status,asc');
    } else if (event.key === 'Sort by Fault Status') {
      this.sortType.push('fault_status,asc');
    } else if (event.key === 'Sort by Ascending') {
      this.sortType.push('title,asc');
    } else if (event.key === 'Sort by Descending') {
      this.sortType.push('title,desc');
    } else if (event.key === 'Sort by Agency Name') {
      this.sortType.push('agency_name,asc');
    } else if (event.key === 'Sort by Operator Name') {
      this.sortType.push('operator_name,asc');
    } else if (event.key === 'Sort by Facility Name') {
      this.sortType.push('facility_name,asc');
    } else if (event.key === 'Sort by Bus ID') {
      this.sortType.push('vehicle_id,asc');
    } else if (event.key === 'Sort by Device Position') {
      this.sortType.push('position,asc');
    }
    this.isSortViewClicked = true;
    this.afterSortClicked.emit(this.sortType);
  }

  afterColSelect(event) {
    this.cols = [...event.split(',')];
  }
  onSelectDevice(device) {
    if (this.selectedDevices.length && this.selectedDevices.some(e => e.deviceId === device.deviceId)) {
      this.selectedDevices = this.selectedDevices.filter(e => e.deviceId !== device.deviceId);
    }
    else if (this.selectedDevices.length && this.selectedDevices.some(e => e.deviceId !== device.deviceId)) {
      this.selectedDevices.push(device);
    } else if (!this.selectedDevices.length) {
      this.selectedDevices.push(device);
    }
    this.selectedDevicesForFilter = this.selectedDevices;
  }
  changeView(view: string) {
    this.showView = view;
  }

  ss(event: any) {
    // console.log(event);
  }

  getReferenceDataType(type) {
    switch (type) {
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY': return 'agency'
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR': return 'operator'
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY': return 'facility'
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION': return 'station'
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SUB_STATION': return 'substation'
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE': return 'vehicle'
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE_DEVICE_POSITION': return 'vehicle-device-position'
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.GATE_ARRAY': return 'gate-array'
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION_DEVICE_POSITION': return 'station-device-position'
    }
  }

  onViewExistingFiles() {
    this.showPrevious = true;
    this.showHierarchy = false;
    // if (this.showView != 'files') {
    //   this.showView = 'files'
    // } else {
    //   this.showView = 'grid'
    //   return;
    // }
    this.selectCols = [...this.selectColsForFile]
    this.cardKeys1 = ["filename", "uploadedBy", "uploadedOn", 'download']
    this.totalFiles = 0;
    let type = this.getReferenceDataType(localStorage.getItem('upload title'));
    this.referenceDataFilesControllerService.getAllFileDetailsUsingGET(this.selectionCustomer.customerId, type).subscribe(data => {
      this.fileData = data?.content
      this.fileData = this.fileData.sort((a, b) => (new Date(b.uploadedOn).getTime()) - (new Date(a.uploadedOn).getTime()))
      const dt = new DatePipe('en-US');
      const fData = this.fileData.map(p => {
        return { ...p, 'uploadedOn': dt.transform(p.uploadedOn, 'MMM d, y, h:mm:ss a') }
      });
      this.fileData = fData;
      this.filteredFileData = [...this.fileData]
      this.totalFiles = data?.totalElements
    })
  }

  downloadFile(event: any) {
    if (event?.fileId) {
      let type = this.getReferenceDataType(localStorage.getItem('upload title'));
      this.deviceControllerService.downloadFileUsingGET(this.selectionCustomer.customerId, event?.fileId, type, 'DEVICE_HIERARCHY').subscribe(data => {
        const link = this.renderer.createElement('a');
        link.setAttribute('target', '_blank');
        link.setAttribute('href', data['downloadUrl']);
        window.open(data['downloadUrl'], "_blank");
      }
        , error => {
          if (error?.url) {
            const link = this.renderer.createElement('a');
            link.setAttribute('target', '_blank');
            link.setAttribute('href', error['error']['text']);
            window.open(error['error']['text'], "_blank");
          }
        })
    }

  }

  afterPageSelected(page) {
    // console.log(page);
    this.CURR_PAGE = page;
    localStorage.setItem('currentPage', this.CURR_PAGE)
    let sortOrder = this.currentSortKey + this.currentSortOrder
    this.getRefDataForKey(this.activeSlide, sortOrder)
  }

  updateSelectedSearchModel(data: any) {
    if (this.showPrevious) {
      if (data == "") {
        this.filteredFileData = [...this.fileData]
      } else {
        this.filteredFileData = this.fileData.filter(file => file?.filename.toLowerCase().indexOf(data.toLowerCase()) >= 0);
      }
    } else {
      if (data == "") {
        this.hData = [...this.hierarcyData]
      } else {
        let id;
        switch (this.activeSlide) {
          case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY': id = 'operatorName';
            break;
          case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR': id = 'name';
            break;
          case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY': id = 'vehicleId';
            break;
          case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION': id = 'subStationName';
            break;
        }
        this.hData = this.hierarcyData.filter(file => {
         return  (`${file?.[id]}`.toLowerCase()).indexOf(`${data}`.toLowerCase()) >= 0
        });
        // console.log(this.hData)
      }
    }

  }

  updateSelectedSearchModelForData(searchText: string) {
    this.searchModel = searchText;
    if (searchText === "") {
      this.filteredRefData = [...this.refDataSet];
    } else {
      const lowerCaseSearch = searchText.toLowerCase();
      this.filteredRefData = this.refDataSet.filter(item => {
        switch (this.activeSlide) {
          case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY':
            return (
              item.agencyName.toLowerCase().includes(lowerCaseSearch) ||
              item.geographicalArea.toLowerCase().includes(lowerCaseSearch) ||
              item.customerId.toString().includes(lowerCaseSearch) ||
              item.agencyId.toString().includes(lowerCaseSearch)
            );
          case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR':
            return (
              item.operatorName.toLowerCase().includes(lowerCaseSearch) ||
              item.geographicalArea.toLowerCase().includes(lowerCaseSearch) ||
              item.customerId.toString().includes(lowerCaseSearch) ||
              item.operatorId.toString().includes(lowerCaseSearch) ||
              item.operatorTypeStatus.toLowerCase().includes(lowerCaseSearch)
            );
          case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY':
            return (
              item.facilityName.toLowerCase().includes(lowerCaseSearch) ||
              item.geographicalArea.toLowerCase().includes(lowerCaseSearch) ||
              item.operatorId.toString().includes(lowerCaseSearch) ||
              item.facilityId.toString().includes(lowerCaseSearch) ||
              item.latitude.toString().includes(lowerCaseSearch) ||
              item.longitude.toString().includes(lowerCaseSearch)
            );
          case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION':
            return (
              item.stationName.toLowerCase().includes(lowerCaseSearch) ||
              item.geographicalArea.toLowerCase().includes(lowerCaseSearch) ||
              item.operatorId.toString().includes(lowerCaseSearch) ||
              item.stationId.toString().includes(lowerCaseSearch) ||
              item.latitude.toString().includes(lowerCaseSearch) ||
              item.longitude.toString().includes(lowerCaseSearch)
            );
          case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SUB_STATION':
            return (
              item.subStationName.toLowerCase().includes(lowerCaseSearch) ||
              item.stationId.toString().includes(lowerCaseSearch) ||
              item.subStationId.toString().includes(lowerCaseSearch)
            );
          case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE':
            return (
              item.vehicleId.toString().includes(lowerCaseSearch) ||
              item.facilityId.toString().includes(lowerCaseSearch) ||
              item.operatorId.toString().includes(lowerCaseSearch)
            );
          case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE_DEVICE_POSITION':
            return (
              item.position.toLowerCase().includes(lowerCaseSearch) ||
              item.vehicleId.toString().includes(lowerCaseSearch) ||
              item.operatorId.toString().includes(lowerCaseSearch) ||
              item.logicalDeviceId.toLowerCase().includes(lowerCaseSearch) ||
              item.deviceType.toLowerCase().includes(lowerCaseSearch)
            );
          case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.GATE_ARRAY':
            return (
              item.arrayName.toLowerCase().includes(lowerCaseSearch) ||
              item.stationId.toString().includes(lowerCaseSearch) ||
              item.subStationId.toString().includes(lowerCaseSearch) ||
              item.arrayId.toString().includes(lowerCaseSearch)
            );
          case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION_DEVICE_POSITION':
            return (
              item.positionName.toLowerCase().includes(lowerCaseSearch) ||
              item.stationId.toString().includes(lowerCaseSearch) ||
              item.logicalDeviceId.toLowerCase().includes(lowerCaseSearch) ||
              item.arrayPosition.toString().includes(lowerCaseSearch) ||
              item.subStationId.toString().includes(lowerCaseSearch) ||
              item.hostDevice.toLowerCase().includes(lowerCaseSearch) ||
              item.arrayId.toString().includes(lowerCaseSearch) ||
              item.deviceType.toLowerCase().includes(lowerCaseSearch) ||
              item.hostDeviceId.toLowerCase().includes(lowerCaseSearch)
            );
          default:
            return false;
        }
      });
    }
    this.totalItems = this.filteredRefData.length;
  }

  clearSearchText() {
    this.searchModel = '';
    this.filteredRefData = [...this.refDataSet];
    this.totalItems = this.filteredRefData.length;
  }
  @ViewChild('snav') public myNav: MatSidenav;

  getAgencyHierarchy(data) {
    let arr = [];
    if (data && data.length) {
      data.map(item => {
        arr.push({
          'agencyId': item.agencyId,
          'operatorId': item.operatorId,
          'operatorName': item.operatorName,
        })
      })
    }
    return arr;
  }

  getOperatorHierarchy(data, id) {
    let arr = [];
    if (data.facility && data.facility.length) {
      data.facility.map(item => {
        arr.push({
          'operatorId': id,
          'id': item.facilityId,
          'name': item.facilityName,
        })
      })
    }
    if (data.station && data.station.length) {
      data.station.map(item => {
        arr.push({
          'operatorId': id,
          'id': item.stationId,
          'name': item.stationName,
        })
      })
    }
    return arr;
  }
  getFacilityHierarchy(data) {
    let arr = [];
    if (data && data.length) {
      data.map(item => {
        arr.push({
          'facilityId': item.facilityId,
          'vehicleId': item.vehicleId,
          // 'vehicleName': item.vehicleName,
        })
      })
    }
    return arr;
  }
  getStationHierarchy(data) {
    let arr = [];
    if (data && data.length) {
      data.map(item => {
        arr.push({
          'stationId': item.stationId,
          'subStationId': item.subStationId,
          'subStationName': item.subStationName,
        })
      })
    }
    return arr;
  }
  //code not completed for all heirarchy types
  getHierarchyData(id) {
    let activeComp = this.getReferenceDataType(this.activeSlide);
    this.deviceControllerService.getIntermediateHierarchyUsingGET(this.selectionCustomer.customerId, activeComp, id).subscribe(response => {
      // console.log(22222222, response, this);

      switch (this.activeSlide) {
        case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY':
          this.hData = this.getAgencyHierarchy(response.operator);
          this.colsData = Object.keys(this.hData[0]);;
          this.selectColsHierarchy = ['Agency Id', 'Operator Id', 'Operator Name']
          break;
        case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR':
          this.hData = this.getOperatorHierarchy(response, id);
          this.colsData = Object.keys(this.hData[0]);
          this.selectColsHierarchy = [{
            name: 'Operator Id',
            value: 'operatorId',
            selected: false
          },
          {
            name: 'Id',
            value: 'id',
            selected: false
          },
          {
            name: 'Name',
            value: 'name',
            selected: true
          }]
          break;
        case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY':
          this.hData = this.getFacilityHierarchy(response.vehicle);
          this.colsData = ['facilityId', 'vehicleId', 'vehicleName']//Object.keys(this.hData[0]);
          // this.colsData = Object.keys(response.vehicle[0]);
          // this.hData = response.vehicle;
          break;
        case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION':
          this.hData = this.getStationHierarchy(response.subStation);
          this.colsData = Object.keys(this.hData[0]);
          break;
      }
      this.totalHierarchy = this.hData.length
      this.hierarcyData = this.hData;
    })
  }

  openHierarchyNav(event) {
    this.totalHierarchy = 0;
    let id;
    switch (this.activeSlide) {
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY': id = event.agencyId;
        break;
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR': id = event.operatorId;
        break;
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY': id = event.facilityId;
        break;
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION': id = event.stationId;
        break;
    }
    this.getHierarchyData(id);
    this.showHierarchy = true;
    this.showPrevious = false;
    this.myNav.toggle();
  }
  
  getLabel(size, label){
    if(size <= 1){
      return label
    }else if(label != undefined){
      switch (this.activeSlide) {
        case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY': return 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY'
        case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR': return 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR'        
        case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY': return 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY'
        case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION': return 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION'
        case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SUB_STATION': return 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SUB_STATION'
        case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE': return 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE'
        case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE_DEVICE_POSITION': return 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE_DEVICE_POSITION'
        case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.GATE_ARRAY': return 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.GATE_ARRAY'
        case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION_DEVICE_POSITION': return 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION_DEVICE_POSITION'
      }
    }
  }

  ngAfterViewInit(): void {
    this.checkAuthorities();
  }
  
  checkAuthorities() {
    this.authorities = this.menuService.getClickedMenuItemAuthorities();
    this.showNewCustomer = this.authorities.includes('customers:create-customer');
  }
}
