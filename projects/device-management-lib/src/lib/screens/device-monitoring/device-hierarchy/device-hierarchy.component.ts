import { Component, OnInit } from '@angular/core';
import { DeviceControllerService} from 'api-lib';
import { internal } from 'azure-maps-control';
import { data } from 'jquery';
import { ErrorHandlingService, IntercomService } from 'common-lib';


@Component({
  selector: 'lib-device-hierarchy',
  templateUrl: './device-hierarchy.component.html',
  styleUrls: ['./device-hierarchy.component.scss']
})
export class DeviceHierarchyComponent implements OnInit {
  deviceId:boolean=false;
  
  selectedDevice;
  content: any;
  selectedDeviceDetails: any;
  commandList: { subTitle: string; title: any; createdOn: any; }[];
  constructor(private deviceControllerService:DeviceControllerService,
    private intercom: IntercomService,) { 
      this.selectedDeviceDetails = {
        "agencyName" : "",
        "operatorName" : "",
        "facilityName": "",
        "vehicleId": "",
        "position": "",
        "stationName":"",
        "subStationName":"",
        "stationPositionName":"",
        "arrayId":""
      }
    }

  ngOnInit(): void {

    this.selectedDevice = this.intercom.getPersist('selectedDevice');
    this.fetchInfo(this.selectedDevice);
    // this.deviceControllerService.getDeviceHierarchyByDeviceIdUsingGET(this.selectedDevice.deviceId).subscribe(
    //   (data:any) => {
    //     this.content = data;
    //     console.log('Content received for events', this.content);
        
       
    //   },
    //   (err) => {
    //     console.log('EERS',err)
    //   }
    // );
  }

  // method overridding
  selectSidebarItem(device) {
    if (device.deviceId) {
      this.deviceControllerService.getDeviceByIdUsingGET(device.deviceId)
        .subscribe((data) => {
          this.intercom.setPersist('selectedDevice', data)
          this.selectedDevice = this.intercom.getPersist('selectedDevice');
          this.fetchInfo(this.selectedDevice);
          
          

        });
    } else {
      console.log("1>>>>>>>>>>>>>>", this.selectedDevice, device)
      this.selectedDevice = device[0];
      this.intercom.setPersist('selectedDevice', this.selectedDevice);
      this.fetchInfo(this.selectedDevice);
    }
  }

  fetchInfo(device) {
    console.log("Device: ", device);
    this.deviceControllerService.getDeviceHierarchyByDeviceIdUsingGET(device.deviceId).subscribe(data => {
      this.selectedDeviceDetails = data;
      console.log('selectedDeviceDetails', this.selectedDeviceDetails);
      // this.commandList = [
      // {
      //   subTitle: 'agencyName',
      //   title: this.selectedDeviceDetails.agencyName,
      //   createdOn: this.selectedDeviceDetails.agencyNameAt
      // },

      // {
      //   subTitle: 'operatorName',
      //   title: this.selectedDeviceDetails.operatorName,
      //   createdOn: this.selectedDeviceDetails.operatorNameAt
      // },
      // {
      //   subTitle: 'facilityName',
      //   title: this.selectedDeviceDetails.facilityName,
      //   createdOn: this.selectedDeviceDetails.facilityNameAt
      // },
      // {
      //   subTitle: 'busId',
      //   title: this.selectedDeviceDetails.busId,
      //   createdOn: this.selectedDeviceDetails.busIdAt
      // },
      // {
      //   subTitle: 'position',
      //   title: this.selectedDeviceDetails.position,
      //   createdOn: this.selectedDeviceDetails.positionAt
      // },



  
      // ]
    });
    
  }
}
