import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { PageOfUserDTO, UserResourceService } from 'api-lib';
import { GenericListSidebarComponent } from '../components/generics/generic-list-sidebar/generic-list-sidebar.component';
import { IntercomService } from '../services/intercom.service';
import { Utility } from '../utility';

export interface DeviceType {
  deviceType: string;
  deviceTypeName: string;
}

const DeviceType_DATA: DeviceType[] = [
  { deviceType: 'Software', deviceTypeName: 'SW File'},
  { deviceType: 'Writeback', deviceTypeName: 'WB file'},
  { deviceType: 'Hardware', deviceTypeName: 'HW file'},

];

@Component({
  selector: 'lib-device-list-sidebar',
  templateUrl: '../components/generics/generic-list-sidebar/generic-list-sidebar.component.html',
  styleUrls: ['../components/generics/generic-list-sidebar/generic-list-sidebar.component.scss', './device-list-sidebar.component.scss']
})

export class DeviceListSidebarComponent extends GenericListSidebarComponent implements OnInit {
  deviceTypeList: DeviceType[] = DeviceType_DATA;
  constructor(private intercom: IntercomService) {
    super();
    this.createNewBtnRouterLink = '/screens/device-mgmt/new-device';
    this.createNewBtnText = 'New Device Type';
  }

  ngOnInit(): void {
    // this.intercom.getISub('selectedCustomer').subscribe((d) => {
    //   if (d) {
    //     this.r.usersWithCustomerIdUsingGET(d.customerId).subscribe((c: any) => {
          const userListPage = { content: this.deviceTypeList, totalElements: this.deviceTypeList.length };

          if (userListPage.totalElements > 0) {
            this.allContents = userListPage.content.sort((a, b) => {

              if (a.deviceTypeName.toLowerCase() < b.deviceTypeName.toLowerCase()) { return -1; }
              if (a.deviceTypeName.toLowerCase() > b.deviceTypeName.toLowerCase()) { return 1; }
              return 0;
            });
            this.selectSidebarItem(this.allContents[0]);
            this.allContents.map((u) => {
              // console.log(u.imageUrl)
              // if (!u.imageUrl) {
              //   u.imageUrl = Utility.getProfileLetters(u.deviceTypeName, u.deviceType)
              // }
              u.deviceTypeName = `${u.deviceTypeName}`;
              u.deviceType = `${u.deviceType}`;

              console.log('display type', u.deviceType);
            });
          } else {
            this.selectSidebarItem({});
          }
      //  })
      }
  //   });
  // }
  // method overridding
  selectSidebarItem(device) {
    console.log('this is invoked on select device');
    if (device.deviceType) {
      // this.r.getUserDetailsByIdUsingGET(user.userId).subscribe((userDetails: any) => {
        this.intercom.setSelectedDevice(device);
        console.log('next', device);
     // });
    } else {
      this.intercom.setSelectedDevice(device);
    }
  }

}
