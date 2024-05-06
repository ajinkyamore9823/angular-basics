import { Component, Input, OnChanges, OnInit, Output, EventEmitter, ViewChild, OnDestroy } from '@angular/core';
import { DeviceGroupControllerService,DeviceTypeControllerService } from 'api-lib';
import { IntercomService, PaginationComponent } from 'common-lib';
import { Subscription } from 'rxjs';

@Component({
  selector: 'lib-device-monitoring-filter',
  templateUrl: './device-monitoring-filter.component.html',
  styleUrls: ['./device-monitoring-filter.component.scss']
})
export class DeviceMonitoringFilterComponent implements OnInit,OnChanges, OnDestroy {

  constructor(private deviceGroupControllerService : DeviceGroupControllerService,private deviceTypeControllerService :DeviceTypeControllerService,    private intercom: IntercomService,
  ) {
    this.cols = [ 'operationalStatus',  'activeFaults'];
   }

  selectCols = [
    {
      name: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.OPERATIONAL_STATUS_COL',
      value: 'operationalStatus',
      selected: true
    },
    {
      name: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.FAULT_CODES',
      value: 'activeFaults',
      selected: true
    },
    {
      name: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.AGENCY_NAME',
      value: 'agencyName'
    },
    {
      name: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.OPERATOR_NAME',
      value: 'operatorName'
    },
    {
      name: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.FACILITY_NAME',
      value: 'facilityName'
    },
    {
      name: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.BUS_ID',
      value: 'busId'
    },
    {
      name: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.DEVICE_POSITION',
      value: 'position'
    },
    {
      name: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.STATION_NAME',
      value: 'stationName'
    },
    {
      name: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SUB_STATION_NAME',
      value: 'subStationName'
    },
    {
      name: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.STATION_DEVICE_POSITION',
      value: 'stationDevicePosition'
    },
    {
      name: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.GATE_ARRAY_NAME',
      value: 'arrayName'
    }
    ];
    cols = [];
    selectedTableColumn: any = "2 : Values Selected";
  selectedDevicesView:any;
  PAGES = 1;
  PER_PAGE = 18;
  CURR_PAGE = 1;
  deviceTypes : any;
  filteredDevices : any;
  searchModel: string;
  @Input() devices : any;
  paginatedDevices : any;

    sortOptions2 = [
    {
      key : "DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.DEVICE_LOGICAL_ID"
    },
    {
      key : "DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.STATUS"
    },
    {
      key : "DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.TIMESTAMP"
    },
    {
      key : "DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.ASCENDING"
    },
    {
      key : "DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.DESCENDING"
    }
    
  ];
  @Output() afterSortClicked: EventEmitter<any> = new EventEmitter();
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
      key: 'Operational Status'
    },
    {
      key: 'Fault Status'
    }
  ];
  sortType = [];
  searchSelectedModel: string;
  filteredSelectedDevices: any;
  selectedDevicesForFilter: any = [];
  devicesForFilter: any = [];
  mapEnabled = false;
  @ViewChild('menu') menu;
  @ViewChild('ndgFPg') elPagination: any
  @Input() public showMenu = false;
  isSortViewClicked = false;
  devicesFound = 0;
  @Input() selectedViewDevicesOption: any;
  selectedCustomerSubscription: Subscription;
  selectedCustomerId;

  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }

  ngOnInit(): void {
    this.devicesForFilter = this.devices;
    this.getDeviceTypes();
    document.addEventListener('click', (e) => {
      if (this.menu && !this.menu.nativeElement.contains(e.target)) {
        this.showMenu = false;
      }
    });
  }
  objectExists(key, value, arr) {
    return arr.some(function(el) {
      return el[key] === value;
    }); 
  }
  ngOnChanges(){
    if (this.devices) {
      this.paginatedDevices = PaginationComponent.processPages(this.devices, this.PAGES, this.PER_PAGE);
      this.PAGES = this.paginatedDevices.length;
      this.CURR_PAGE = 1;
      this.devicesForFilter = this.paginatedDevices;
      this.selectedDevices = [];
      this.devicesFound = this.devices.length;

      if (this.isSortViewClicked) {
        const arr = [];
        this.devices.forEach(item => {
          const isExist = this.objectExists('deviceId', item.deviceId, this.selectedDevicesForFilter);
          if (isExist) {
            item.isChecked = true;
            arr.push(item);
          }
        });
        arr.forEach(item => {
          // item.isChecked = true;
          this.onSelectDevice(item);
        });
        this.isSortViewClicked = false;
      }
    }
  }

  afterSelectingSortKey(key){
    console.log("sort key selected",key)
  }

  afterColSelect(event) {
    this.cols = [...event.split(',')];
  }
  
  getDeviceTypes() {
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data.customerId;
      if (this.selectedCustomerId) {
        this.deviceTypeControllerService.getDeviceTypesUsingGET(this.selectedCustomerId, 1, 100).subscribe((x: any) => {
          this.deviceTypes = x.content;
          console.log("deviceTypes", this.deviceTypes);

        });
      }
    });
  }



  afterPageSelected(page: any) {
    this.CURR_PAGE = page;
  }

  updateSearchModel($event: string) {
    const text = $event.toLowerCase();
    if (text) {
      let filterData = this.devices.filter((x: any) => {
        if (x.serialNo.toLowerCase().includes(text)) {
          return x;
        }
      });
      this.paginatedDevices = PaginationComponent.processPages(filterData, 0, this.PER_PAGE)
      this.PAGES  = this.paginatedDevices.length;
      this.CURR_PAGE = 1;
      this.elPagination.resetPage();
      this.devicesFound = filterData.length;
      //console.log('filtered devices on search text', this.devices, this.filteredDevices);
    } else {
      this.paginatedDevices = PaginationComponent.processPages( this.devices, 0, this.PER_PAGE)
      this.PAGES  = this.paginatedDevices.length;
      this.CURR_PAGE = 1;
      this.elPagination.resetPage();
      this.devicesFound = this.devices.length;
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
      this.selectedDevicesView = this.selectedDevices;
    }
  }

  afterSelectingSortParams(event) {
    this.sortType = [];
    if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_OPERATIONAL_STATUS') {
      this.sortType.push('operational_status,asc');
    } else if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_FAULT_STATUS') {
      this.sortType.push('fault_status,asc');
    } else if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_ASCENDING') {
      this.sortType.push('title,asc');
    } else if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DESCENDING') {
      this.sortType.push('title,desc');
    } else if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_AGENCY_NAME') {
      this.sortType.push('agency_name,asc');
    } else if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_OPERATOR_NAME') {
      this.sortType.push('operator_name,asc');
    } else if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_FACILITY_NAME') {
      this.sortType.push('facility_name,asc');
    } else if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_BUS_ID') {
      this.sortType.push('bus_id,asc');
    } else if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DEVICE_POSITION') {
      this.sortType.push('position,asc');
    }
    this.isSortViewClicked = true;
    this.afterSortClicked.emit(this.sortType);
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
      this.paginatedDevices[this.CURR_PAGE - 1].forEach((x: any) => {
        if (!x.isChecked) {
          this.onSelectDevice(x);
        }
        x.isChecked = true;
      });
    } else if (option.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SELECT_ALL_DEVICES') {
      this.devices.forEach((x: any) => {
        if (!x.isChecked) {
          this.onSelectDevice(x);
        }
        x.isChecked = true;
      });
    } else if (option.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.CLEAR_PAGE_SELECTION') {
      this.paginatedDevices[this.CURR_PAGE - 1].forEach((x: any) => {
        if (x.isChecked) {
          this.onSelectDevice(x);
        }
        x.isChecked = false;
      });
    } else if (option.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.CLEAR_ALL_SELECTION') {
      this.devices.forEach((x: any) => {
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
  selectedDevices: any = [];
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
    //this.filteredSelectedDevices = this.selectedDevices;
  }

  onSelectDeviceView(device) {
    console.log("device", device)
    console.log(" this.selectedDevicesView .filter((x:any)=>{if(x.deviceId === device.deviceId){ return x}})",  this.selectedDevicesView .filter((x: any) => { if (x.deviceId === device.deviceId) { return x } }).length)

    if ( this.selectedDevicesView .length &&  this.selectedDevicesView .some(e => e.deviceId === device.deviceId)) {
       this.selectedDevicesView  =  this.selectedDevicesView .filter(e => e.deviceId !== device.deviceId);
      // this.isDisabled = false;
    }    
    this.onSelectDevice(device)
    //this.selectedDevicesView = this.filteredSelectedDevices;
    //this.checkPageValidation();
  }
}
