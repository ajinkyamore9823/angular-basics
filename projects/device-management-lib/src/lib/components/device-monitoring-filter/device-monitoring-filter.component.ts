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
      key : "Device Logical Id"
    },
    {
      key : "Status"
    },
    {
      key : "Timestamp"
    },
    {
      key : "Ascending"
    },
    {
      key : "Descending"
    }
    
  ];
  @Output() afterSortClicked: EventEmitter<any> = new EventEmitter();
  sortOptions = [
    {
      key: 'Sort by Operational Status',
      value: 'operationalStatus'
    },
    {
      key: 'Sort by Fault Status',
      value: 'faultStatus'
    },
    {
      key: 'Sort by Agency Name',
      value: 'agencyName'
    },
    {
      key: 'Sort by Operator Name',
      value: 'operatorName'
    },
    {
      key: 'Sort by Facility Name',
      value: 'facilityName'
    },
    {
      key: 'Sort by Bus ID',
      value: 'busId'
    },
    {
      key: 'Sort by Device Position',
      value: 'position'
    },
    {
      key: 'Sort by Ascending',
      value: 'title'
    },
    {
      key: 'Sort by Descending',
      value: 'title'
    }
  ];
  // showMenu = false;
  selectOptions = [
    {
      key: 'Select all shown on page'
    },
    {
      key: 'Select all devices'
    },
    {
      key: 'Clear page selection'
    },
    {
      key: 'Clear all selection'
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
      this.sortType.push('bus_id,asc');
    } else if (event.key === 'Sort by Device Position') {
      this.sortType.push('position,asc');
    }
    this.isSortViewClicked = true;
    this.afterSortClicked.emit(this.sortType);
  }
  afterSortTypeSelected(event) {
    if (event.key === 'Sort by Descending') {
      this.selectedDevicesView = this.selectedDevicesView.sort((a, b) => (a[event.value] < b[event.value]) ? 1 : -1);
    } else if (['operationalStatus', 'faultStatus', 'title'].includes(event.value)) {
      this.selectedDevicesView = this.selectedDevicesView.sort((a, b) => (a[event.value] > b[event.value]) ? 1 : -1);
    } else {
      this.selectedDevicesView = this.selectedDevicesView.sort((a, b) => (a.hierarchy[event.value] > b.hierarchy[event.value]) ? 1 : -1);
    }
  }
  selectedViewOptions(event, option) {
    if (option.key === 'Select all shown on page') {
      this.paginatedDevices[this.CURR_PAGE - 1].forEach((x: any) => {
        if (!x.isChecked) {
          this.onSelectDevice(x);
        }
        x.isChecked = true;
      });
    } else if (option.key === 'Select all devices') {
      this.devices.forEach((x: any) => {
        if (!x.isChecked) {
          this.onSelectDevice(x);
        }
        x.isChecked = true;
      });
    } else if (option.key === 'Clear page selection') {
      this.paginatedDevices[this.CURR_PAGE - 1].forEach((x: any) => {
        if (x.isChecked) {
          this.onSelectDevice(x);
        }
        x.isChecked = false;
      });
    } else if (option.key === 'Clear all selection') {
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
