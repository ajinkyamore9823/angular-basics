import { Component, OnInit } from '@angular/core';
import { DeviceGroupControllerService, DeviceGroupResponseDTO } from 'api-lib';
import { GenericListSidebarComponent, IntercomService } from 'common-lib';

@Component({
  selector: 'lib-device-group-sidebar',
  templateUrl: '../../../../common-lib/src/lib/generics/generic-list-sidebar/generic-list-sidebar.component.html',
  styleUrls: [
    './device-group-sidebar.component.scss',
    '../../../../common-lib/src/lib/generics/generic-list-sidebar/generic-list-sidebar.component.scss'
  ]
})
export class DeviceGroupSidebarComponent extends GenericListSidebarComponent implements OnInit {
  private deviceTypeListData: Array<DeviceGroupResponseDTO> | any;
  private deviceTypeList: Array<DeviceGroupResponseDTO> | any = [];

  constructor(
    private intercom: IntercomService,
    private deviceGroupController: DeviceGroupControllerService
  ) {
    super();
    this.createNewBtnRouterLink = '/screens/device-mgmt/new-device-group';
    this.createNewBtnText = 'New Device Group';
    this.genListHeaders = ['Device Group Name', 'Device Count'];
    this.dataDisplayKeys = ['deviceGroupName', 'deviceCount'];
    this.filterDataKeys = ['deviceGroupName', 'deviceCount'];
  }

  ngOnInit(): void {
    this.deviceGroupController.getDeviceGroupsUsingGET().subscribe((resp) => {
      console.log("device groups",resp.content)
      this.deviceTypeListData = resp.content;
      if (this.deviceTypeListData.length > 0) {
        this.deviceTypeListData.forEach(d => {
          this.deviceTypeList.push({
            deviceGroupName: d.groupName,
            deviceCount: d.deviceCount,
            deviceGroupId: d.deviceGroupId,
            data: d
          });
        });
        this.allContents = this.sortAlphabateically(this.deviceTypeList, 'deviceGroupName');
        this.selectSidebarItem(this.allContents[0]);
        this.selectedSessionIndex = this.allContents[0];
        let selectedDevice;
        this.intercom.getISub('selectedDeviceGroup').subscribe((d) => {
          console.log(">>>>>>>>>>>>>>>>",d)
          selectedDevice = d;
        });
        if (!selectedDevice) {
          selectedDevice = this.allContents[0];
        }
        this.selectSidebarItem(selectedDevice);
      } else {
        this.selectSidebarItem({});
      }
    });
  }

  // method overridding
  selectSidebarItem(device) {
          console.log("selected group",device)

    if (device.deviceGroupId) {
      this.deviceGroupController.getDeviceGroupByIdUsingGET(device.deviceGroupId)
        .subscribe((resp) => {
          this.intercom.publish('selectedDeviceGroup', resp);
        });
    } else {
      this.intercom.publish('selectedDeviceGroup', device);
    }
    if (this.filteredContents) {
      this.selectedSessionIndex = this.filteredContents[this.filteredContents.indexOf(device)];
    } else {
      this.selectedSessionIndex = this.allContents[this.allContents.indexOf(device)];
    }

  }

}
