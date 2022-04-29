import { Component, Input, OnChanges, OnInit } from '@angular/core';
import { DeviceGroupControllerService,DeviceTypeControllerService } from 'api-lib';
import { PaginationComponent } from 'common-lib';

@Component({
  selector: 'lib-device-monitoring-filter',
  templateUrl: './device-monitoring-filter.component.html',
  styleUrls: ['./device-monitoring-filter.component.scss']
})
export class DeviceMonitoringFilterComponent implements OnInit,OnChanges {

  constructor(private deviceGroupControllerService : DeviceGroupControllerService,private deviceTypeControllerService :DeviceTypeControllerService) { }



  PAGES = 1;
  PER_PAGE = 10;
  CURR_PAGE = 1;
  deviceTypes : any;
  filteredDevices : any;
  searchModel: string;
  @Input() devices : any;
  paginatedDevices : any;

    sortOptions = [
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

  ngOnInit(): void {
    this.getDeviceTypes();
  }

  ngOnChanges(){
    if(this.devices){
      console.log("devices changes",this.devices)
          this.paginatedDevices  = PaginationComponent.processPages(this.devices, this.PAGES, this.PER_PAGE)
        this.PAGES = this.paginatedDevices.length;
        this.CURR_PAGE = 1;
    }
  }

  afterSelectingSortKey(key){
    console.log("sort key selected",key)
  }
  



  devicesForFilter : any;


  getDeviceTypes(){
    this.deviceTypeControllerService.getDeviceTypesUsingGET(1,100).subscribe((x:any)=>{
      this.deviceTypes = x.content;
            console.log("deviceTypes",this.deviceTypes);

    })
  }



  afterPageSelected(page: any) {
    this.CURR_PAGE = page;
  }
    onSelectDevice(device){

    }
   updateSearchModel($event: string) {
        const text = $event.toLowerCase();
    if (text) {
this.filteredDevices = this.devices.filter((x:any)=>{
  if(x.serialNo.toLowerCase().includes(text)){
   return x;
  }
})
console.log("filtered devices on search text",this.devices,this.filteredDevices)
    }
  }

}
