import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { DeviceTypeControllerService, DeviceTypeResponseDTO, PageOfUserDTO, UserResourceService } from 'api-lib';
import { GenericListSidebarComponent } from 'common-lib';
import { IntercomService } from '../services/intercom.service';
import { Utility } from '../utility';

export interface DeviceType {
  deviceType: string;
  deviceTypeName: string;
}

@Component({
  selector: 'lib-device-list-sidebar',
  templateUrl: '../../../../common-lib/src/lib/generics/generic-list-sidebar/generic-list-sidebar.component.html',
  styleUrls: [
    './device-list-sidebar.component.scss',
    '../../../../common-lib/src/lib/generics/generic-list-sidebar/generic-list-sidebar.component.scss'
    ]
})

export class DeviceListSidebarComponent extends GenericListSidebarComponent implements OnInit {
  private deviceTypeList: Array<DeviceTypeResponseDTO> | any;
  constructor(private intercom: IntercomService, private deviceTypeController: DeviceTypeControllerService) {
    super();
    this.createNewBtnRouterLink = '/screens/device-mgmt/new-device';
    this.createNewBtnText = 'New Device Type';
    this.genListHeaders = ['Device Type Name', 'Device Type'];
    this.dataDisplayKeys = ['deviceTypeName', 'deviceType'];
    this.filterDataKeys = ['deviceTypeName', 'deviceType'];
  }

  ngOnInit(): void {
    this.deviceTypeController.getDeviceTypesUsingGET().subscribe((resp) => {
      this.deviceTypeList = resp;
      console.log('response from API for device type mgmt ', resp);
      if (this.deviceTypeList.length > 0) {
        this.allContents = this.deviceTypeList.sort((a, b) => {
          if (a.deviceTypeName && b.deviceTypeName) {
            if (a.deviceTypeName.toLowerCase() < b.deviceTypeName.toLowerCase()) { return -1; }
            if (a.deviceTypeName.toLowerCase() > b.deviceTypeName.toLowerCase()) { return 1; }
          }
          return 0;
        });
        this.selectSidebarItem(this.allContents[0]);
        this.selectedSessionIndex = this.allContents[0];
      } else {
        console.log();
        this.selectSidebarItem({});
      }
    });
  }

  // method overridding
  selectSidebarItem(device) {
    console.log('this is invoked on select device', device);
    if (device.deviceTypeId) {
      // this.r.getUserDetailsByIdUsingGET(user.userId).subscribe((userDetails: any) => {
      this.deviceTypeController.getDeviceTypeByIdUsingGET(device.deviceTypeId).subscribe((resp) => {
        this.intercom.setSelectedDevice(resp);
        console.log('next', resp);
     });
    } else {
      this.intercom.setSelectedDevice(device);
    }

    if (this.filteredContents) {
      this.selectedSessionIndex = this.filteredContents[this.filteredContents.indexOf(device)];
    } else {
      this.selectedSessionIndex = this.allContents[this.allContents.indexOf(device)];
    }

  }

}
