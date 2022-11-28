import { Component, EventEmitter, OnInit, Output, Renderer2, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { CustomerDetailsDTO, CustomerDTO, CustomerInfoDTO, CustomerSummaryDTO, UserResourceService, DeviceControllerService, ReferenceDataFilesControllerService } from 'api-lib';
import { COMPONENT_STATE, IntercomService } from 'common-lib';
import { Utility } from '../../utility';
import { CustomerDetailsHierarchyScreenComponent } from '../customer-details-hierarchy-screen/customer-details-hierarchy-screen.component';

@Component({
  selector: 'lib-customer-details-screen',
  templateUrl: './customer-details-screen.component.html',
  styleUrls: ['./customer-details-screen.component.scss']
})
export class CustomerDetailsScreenComponent implements OnInit {
  fileData: any = [];

  constructor(private profileService: UserResourceService, private intercom: IntercomService, private router: Router, private deviceControllerService: DeviceControllerService,
  private referenceDataFilesControllerService: ReferenceDataFilesControllerService,  private renderer: Renderer2) {
    // this.activeSlide = this.tabs[0];
    console.log('active tabs--->', this.activeSlide);
    this.cols = ['operationalStatus', 'activeFaults'];
  }
  snakeToHypen = str => str.toLowerCase().replace(/([-_ ][a-z])/g, group =>
    group
      .toLowerCase()
      .replace(' ', '-')
  )
  mainContentOptions = {
    createBtn: false,
    cancleBtn: false,
    // tabs: ['Agency', 'Operator Name', 'Stations', 'Facility', 'List of Vehicles', 'Position'],
    onCreateClicked: this.onCreateClicked.bind(this),
    onEditClicked: this.onEditClicked.bind(this),
    afterTabSelected: this.afterTabSelected.bind(this),
  };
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
    sortLabels: ['Customer Name'],
    list: [{}],
    onSelectItem: this.onSelectItem.bind(this),
    paginationEnabled: true
  };
  // tabs: string[] = ['Agency', 'Operator Name', 'Stations', 'Facility', 'List of Vehicles','Position']


  refDataSet = [];

  refDataTyoe = [
    {
      key: "Agency"
    },
    {
      key: "Operator"
    },
    {
      key: "Facility"
    },
    {
      key: "Station"
    },
    {
      key: "Sub Station"
    },
    {
      key: "Vehicle"
    },
    {
      key: "Poition"
    },
    {
      key: "Gate Array"
    }
  ];

  selectedRefDataType = 'Agency';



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
      key: 'Sort by Agency Id',
      value: 'agency_id'
    },
    {
      key: 'Sort by Agency Name',
      value: 'agency_name'
    },
    {
      key: 'Sort by Geographical Area',
      value: 'geograpichal_area'
    },
    {
      key: 'Sort by Customer Id',
      value: 'customer_id'
    }
  ];
  sortOptionsByOperator = [
    {
      key: 'Sort by Operator Id',
      value: 'operator_id'
    },
    {
      key: 'Sort by Agency Id',
      value: 'agency_id'
    },
    {
      key: 'Sort by Operator Name',
      value: 'operator_name'
    },
    {
      key: 'Sort by Operator Type',
      value: 'operator_type'
    },
    {
      key: 'Sort by Geographical Area',
      value: 'geograpichal_area'
    }
  ];
  sortOptionsByStations = [
    {
      key: 'Sort by Station Id',
      value: 'station_id'
    },
    {
      key: 'Sort by Operator Id',
      value: 'operator_id'
    },
    {
      key: 'Sort by Station Name',
      value: 'station_name'
    },
    {
      key: 'Sort by Geographical Area',
      value: 'geographical_area'
    },
    {
      key: 'Sort by Longitute',
      value: 'longitute'
    },
    {
      key: 'Sort by Latitute',
      value: 'latitute'
    }
  ];
  sortOptionsByFacility = [
    {
      key: 'Sort by Facility Id',
      value: 'facility_id'
    },
    {
      key: 'Sort by Operator Id',
      value: 'operator_id'
    },
    {
      key: 'Sort by Facility Name',
      value: 'facility_name'
    },
    {
      key: 'Sort by Geographical Area',
      value: 'geographical_area'
    },
    {
      key: 'Sort by Longitute',
      value: 'longitute'
    },
    {
      key: 'Sort by Latitute',
      value: 'latitute'
    }
  ];
  sortOptionsByListOfVehicles = [
    {
      key: 'Sort by Facility Id',
      value: 'facility_id'
    },
    {
      key: 'Sort by Operator Id',
      value: 'operator_id'
    },
    {
      key: 'Sort by Vehicle Id',
      value: 'vehicle_id'
    }
  ];
  sortOptionsByPosition = [
    {
      key: 'Sort by Logical Device Id',
      value: 'logical_device_id'
    },
    {
      key: 'Sort by Device Type',
      value: 'device_type'
    },
    {
      key: 'Sort by Operator Id',
      value: 'operator_id'
    },
    {
      key: 'Sort by Vehicle Id',
      value: 'vehicle_id'
    },
    {
      key: 'Sort by Position',
      value: 'position'
    }
  ];
  sortOptionsByGateArrays = [
    {
      key: 'Sort by Array Id',
      value: 'array_id'
    },
    {
      key: 'Sort by Station Id',
      value: 'station_id'
    },
    {
      key: 'Sort by Sub Station Id',
      value: 'sub_station_id'
    },
    {
      key: 'Sort by Array Name',
      value: 'array_name'
    }
  ];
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
      name: 'Agency Id',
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
      selected: true
    },
    {
      name: 'Agency Id',
      value: 'agencyId',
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
      selected: true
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
      selected: true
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
      selected: true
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

  searchModel: string;
  activeSlide: string = 'Agency';
  selectedCustomerView: any;


  agencyData = [
    {
      "agencyId": 1,
      "agencyName": "Victoria Regional Transit System System",
      "geographicalArea": "Greater Victoria",
      "customerId": 68,
      "fileId": null
    },
    {
      "agencyId": 4,
      "agencyName": "Whistler Transit System",
      "geographicalArea": " Southwest British Columbia",
      "customerId": 68,
      "fileId": null
    },
    {
      "agencyId": 6,
      "agencyName": "Campbell River Transit System",
      "geographicalArea": "Southwest British Columbia",
      "customerId": 68,
      "fileId": null
    },
    {
      "agencyId": 7,
      "agencyName": "Sydney Trains",
      "geographicalArea": "Australia",
      "customerId": 68,
      "fileId": null
    },
    {
      "agencyId": 2,
      "agencyName": "Cowichan Valley Regional Transit DMS ",
      "geographicalArea": "Cowichan Valley",
      "customerId": 68,
      "fileId": null
    }
  ]

  operatorData = [
    {
      "agencyId": 0,
      "customerId": 0,
      "fileId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "geographicalArea": "G1",
      "operatorId": 0,
      "operatorName": "O1",
      "operatorTypeStatus": "VEHICLE"
    },
    {
      "agencyId": 1,
      "customerId": 0,
      "fileId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "geographicalArea": "G2",
      "operatorId": 1,
      "operatorName": "O2",
      "operatorTypeStatus": "VEHICLE"
    }
  ]


  facilityData = [
    {
      "customerId": 0,
      "facilityId": 0,
      "facilityName": "F1",
      "fileId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "geographicalArea": "string",
      "latitude": 0,
      "longitude": 0,
      "operatorId": 0
    },
    {
      "customerId": 0,
      "facilityId": 0,
      "facilityName": "F2",
      "fileId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "geographicalArea": "string",
      "latitude": 0,
      "longitude": 0,
      "operatorId": 0
    }
  ]

  stationData = [
    {
      "customerId": 0,
      "fileId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "geographicalArea": "string",
      "latitude": 0,
      "longitude": 0,
      "stationId": 0,
      "stationName": "S1"
    },
    {
      "customerId": 0,
      "fileId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "geographicalArea": "string",
      "latitude": 0,
      "longitude": 0,
      "stationId": 0,
      "stationName": "S2"
    }
  ]

  subStationData = [
    {
      "customerId": 0,
      "fileId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "stationId": 0,
      "subStationId": 0,
      "subStationName": "Sub1"
    },
    {
      "customerId": 0,
      "fileId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "stationId": 0,
      "subStationId": 0,
      "subStationName": "Sub2"
    }
  ]

  arrayData = [
    {
      "arrayId": 0,
      "arrayName": "A1",
      "customerId": 0,
      "fileId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "stationId": 0,
      "subStationId": 0
    },
    {
      "arrayId": 0,
      "arrayName": "A2",
      "customerId": 0,
      "fileId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "stationId": 0,
      "subStationId": 0
    }
  ]

  vehicleData = [
    {
      "customerId": 0,
      "facilityId": 0,
      "fileId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "operatorId": 0,
      "vehicleId": 'V1'
    },
    {
      "customerId": 0,
      "facilityId": 0,
      "fileId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "operatorId": 0,
      "vehicleId": 'V2'
    }
  ]

  positionData = [
    {

      "customerId": 0,
      "devcieType": "string",
      "fileId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "id": 0,
      "logicalDeviceId": "string",
      "operatorId": 0,
      "position": 0,
      "vehicleId": 0
    },
    {
      "customerId": 0,
      "devcieType": "string",
      "fileId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "id": 0,
      "logicalDeviceId": "string",
      "operatorId": 0,
      "position": 0,
      "vehicleId": 0
    }
  ]

  cardKeys = [];
  selectableCols = [];

  afterSelectingRefDataType(event: any) {
    console.log(event);
    this.cardKeys.length = 0;
    switch (event?.key) {
      case 'Agency': this.getAgencyData();
        break;
      case 'Operator': this.getOperatorData();
        break;
      case 'Facility': this.getFacilityData();
        break;
      case 'Station': this.getStationData();
        break;
      case 'Sub Station': this.getSubstationData();
        break;
      case 'Vehicle': this.getVehicleData();
        break;
      case 'Poition': this.getVehiclePositonData();
        break;
      case 'Gate Array': this.getGateArrayyData();
        break;
    }
  }

  getAgencyData() {
    if (this.selectionCustomer?.customerId) {
      this.deviceControllerService.getAllAgencyByCustomerIdUsingGET(this.selectionCustomer.customerId).subscribe((data: any) => {
        if (data?.content) {
          this.agencyData = [...data.content];
          this.updateRefDataView('Agency')
        }
      })
    }
  }

  getOperatorData() {
    if (this.selectionCustomer?.customerId) {
      this.deviceControllerService.getAllOperatorByCustomerIdUsingGET(this.selectionCustomer.customerId).subscribe((data: any) => {
        if (data?.content) {
          this.operatorData = [...data.content];
          this.updateRefDataView('Operator')
        }
      })
    }
  }

  getFacilityData() {
    if (this.selectionCustomer?.customerId) {
      this.deviceControllerService.getAllFacilityByCustomerIdUsingGET(this.selectionCustomer.customerId).subscribe((data: any) => {
        if (data?.content) {
          this.facilityData = [...data.content];
          this.updateRefDataView('Facility')
        }
      })
    }
  }

  getStationData() {
    if (this.selectionCustomer?.customerId) {
      this.deviceControllerService.getAllStationByCustomerIdUsingGET(this.selectionCustomer.customerId).subscribe((data: any) => {
        if (data?.content) {
          this.stationData = [...data.content];
          this.updateRefDataView('Station')
        }
      })
    }
  }

  getSubstationData() {
    if (this.selectionCustomer?.customerId) {
      this.deviceControllerService.getAllSubStationByCustomerIdUsingGET(this.selectionCustomer.customerId).subscribe((data: any) => {
        if (data?.content) {
          this.subStationData = [...data.content];
          this.updateRefDataView('Sub Station')
        }
      })
    }
  }

  getGateArrayyData() {
    if (this.selectionCustomer?.customerId) {
      this.deviceControllerService.getAllGateArrayByCustomerIdUsingGET(this.selectionCustomer.customerId).subscribe((data: any) => {
        if (data?.content) {
          this.arrayData = [...data.content];
          this.updateRefDataView('Gate Array')
        }
      })
    }
  }

  getVehicleData() {
    if (this.selectionCustomer?.customerId) {
      this.deviceControllerService.getAllVehicleByCustomerIdUsingGET(this.selectionCustomer.customerId).subscribe((data: any) => {
        if (data?.content) {
          this.vehicleData = [...data.content];
          this.updateRefDataView('Vehicle')
        }
      })
    }
  }

  getVehiclePositonData() {
    if (this.selectionCustomer?.customerId) {
      this.deviceControllerService.getAllVehicleDevicePositionByCustomerIdUsingGET(this.selectionCustomer.customerId).subscribe((data: any) => {
        if (data?.content) {
          this.positionData = [...data.content];
          this.updateRefDataView('Poition')
        }
      })
    }
  }

  updateRefDataView(key: any) {
    switch (key) {
      case 'Agency': this.refDataSet = this.agencyData;
        this.cardKeys = [...this.RefDataVieCols[key]];
        this.selectableCols = [...this.selectColsForAgency];
        localStorage.setItem('upload title', key);
        break;
      case 'Operator': this.refDataSet = this.operatorData;
        this.cardKeys = [...this.RefDataVieCols[key]];
        this.selectableCols = [...this.selectColsForOperator];
        localStorage.setItem('upload title', key);
        break;
      case 'Facility': this.refDataSet = this.facilityData;
        this.cardKeys = [...this.RefDataVieCols[key]];
        localStorage.setItem('upload title', key);
        break;
      case 'Station': this.refDataSet = this.stationData;
        this.cardKeys = [...this.RefDataVieCols[key]];
        localStorage.setItem('upload title', key);
        break;
      case 'Sub Station': this.refDataSet = this.subStationData;
        this.cardKeys = [...this.RefDataVieCols[key]];
        localStorage.setItem('upload title', key);
        break;
      case 'Vehicle': this.refDataSet = this.vehicleData;
        this.cardKeys = [...this.RefDataVieCols[key]];
        localStorage.setItem('upload title', key);
        break;
      case 'Poition': this.refDataSet = this.positionData;
        this.cardKeys = [...this.RefDataVieCols[key]];
        localStorage.setItem('upload title', key);
        break;
      case 'Gate Array': this.refDataSet = this.arrayData;
        this.cardKeys = [...this.RefDataVieCols[key]];
        localStorage.setItem('upload title', key);
        break;
    }
  }

  RefDataVieCols = {
    'Agency': ['agencyName', 'geographicalArea', 'customerId'],
    'Operator': ['operatorName', 'geographicalArea', 'customerId', 'operatorTypeStatus', 'operatorId'],
    'Facility': ['facilityName', 'geographicalArea', 'operatorId', 'latitude', 'latitude'],
    'Station': ['stationName', 'geographicalArea', 'operatorId', 'latitude', 'latitude'],
    'Sub Station': ['subStationName', 'stationId', 'subStationId'],
    'Gate Array': ['arrayName', 'stationId', 'subStationId'],
    'Vehicle': ['vehicleId', 'facilityId', 'operatorId'],
    'Position': ['logicalDeviceId', 'vehicleId', 'position', 'operatorId', 'devcieType'],
  }


  onCreateClicked() {
    this.router.navigateByUrl('/screens/user-mgmt/new-customer');
  }

  onEditClicked() {
  }

  getRefDataCol(key) {
    return this.RefDataVieCols[key];
  }

  afterTabSelected(tab: string) {
    this.activeSlide = tab;
    if (this.activeSlide !== 'Agency') {
      this.isActiveAgency = true;
    }
    else {
      this.isActiveAgency = false;
    }
    console.log('slide', this.activeSlide);
    this.checkSortOptions();
    this.checkDataView();
  }

  onSelectItem(customer) {
    if (customer.customerId) {
      this.profileService.getCustomersByIdUsingGET(customer.customerId).subscribe((customerDetails: any) => {
        this.intercom.setPersist('selectionCustomer', customerDetails);
        this.updateCustomerContent(customer);
      });
    } else {
      this.intercom.setPersist('selectionCustomer', customer);
      this.updateCustomerContent(customer);
    }
  }



  ngOnInit(): void {
    this.selectionCustomer = this.intercom.getPersist('selectionCustomer');
    this.intercom.setComponentState('lib-customer-selection-dropdown', COMPONENT_STATE.SHOW);
    this.intercom.setSelectedModule('customer-mgmt');
    if (this.selectionCustomer && Object.keys(this.selectionCustomer).length > 0) {
      this.updateCustomerContent(this.selectionCustomer);
    }
    this.profileService.getCustomersUsingGET().subscribe((customers: CustomerInfoDTO[]) => {
      const customerList = customers;
      customerList.map((cust: any) => {
        if (!cust.imageUrl) {
          cust.imageUrl = Utility.getCustomerProfileLetters(cust.name);
        }
      });
      this.listOptions = { ...this.listOptions, list: customerList };
      if (!this.selectionCustomer || Object.keys(this.selectionCustomer).length == 0) {
        this.intercom.setPersist('selectionCustomer', customerList[0]);
        // this.intercom.selectionCustomer = customerList[0];
        this.selectionCustomer = customerList[0];
        this.updateCustomerContent(customerList[0]);
      }
      console.log('all customers', customers);

      this.deviceControllerService.getAllAgencyByCustomerIdUsingGET(68).subscribe((data: any) => {
        this.agencyData = [...data?.content];
        this.updateRefDataView('Agency');
      }
      );

    });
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
    this.allSortType.push(this.sortOptionsByAgency);
    this.allDataView.push(this.selectColsForAgency)
  }

  updateCustomerContent(customer) {
    this.profileService.getSummaryByIdUsingGET(customer.customerId).subscribe((customerSummary) => {
      localStorage.setItem('activeCustomer', customer.customerId)
      this.selectionCustomer = customerSummary;
      if (!this.selectionCustomer.imageUrl) {
        this.selectionCustomer.imageUrl = Utility.getCustomerProfileLetters(this.selectionCustomer.name);
      }
    });
  }
  afterSelectingSortKey(key) {
    console.log("sort key selected", key)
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
    else if (this.activeSlide === 'Position') {
      this.allSortType.push(this.sortOptionsByPosition);
    }
    else if (this.activeSlide === 'Gate Arrays') {
      this.allSortType.push(this.sortOptionsByGateArrays);
    }
    console.log('allSortType', this.allSortType);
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
    else if (this.activeSlide === 'Position') {
      this.allDataView.push(this.selectColsForPosition);
    }
    else if (this.activeSlide === 'Gate Arrays') {
      this.allDataView.push(this.selectColsForGateArrays);
    }
    console.log('allDataView', this.allDataView);
  }
  onHumbergClick() {
    console.log('clicked from cusotmer');

    this.router.navigateByUrl("/screens/user-mgmt/upload-ref-data");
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
      this.sortType.push('td.bus_id,asc');
    } else if (event.key === 'Sort by Device Position') {
      this.sortType.push('td.position,asc');
    }
    console.log('event.key--->', event.key);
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
    console.log('selectedDevicesForFilter from customer', this.selectedDevicesForFilter)
  }
  changeView(view: string) {
    this.showView = view;
  }

  ss(event: any) {
    console.log(event);
  }

  onViewExistingFiles() {
    if(this.showView != 'files'){
      this.showView = 'files'
    }else{
      this.showView = 'grid'
      return;
    }
    this.selectCols = [...this.selectColsForFile]
    this.cardKeys = ["filename", "uploadedBy", "uploadedOn", 'downnload']

    this.referenceDataFilesControllerService.getAllFileDetailsUsingGET(this.selectionCustomer.customerId,this.snakeToHypen(localStorage.getItem('upload title'))).subscribe(data =>{
      this.fileData = data?.content
    })
  }

  downloadFile(event:any){
    console.log(event);
    if(event?.fileId){
      this.deviceControllerService.downloadFileUsingGET(this.selectionCustomer.customerId,event?.fileId,this.snakeToHypen(localStorage.getItem('upload title')),'DEVICE_HIERARCHY').subscribe(data =>{
        console.log(data);
      },error =>{
        if(error?.url){
          const link = this.renderer.createElement('a');
      link.setAttribute('target', '_blank');
      link.setAttribute('href', error['error']['text']);
      window.open(error['error']['text'], "_blank");
      console.log('File download completed');
        }
      })
    }
    
  }

  
}
