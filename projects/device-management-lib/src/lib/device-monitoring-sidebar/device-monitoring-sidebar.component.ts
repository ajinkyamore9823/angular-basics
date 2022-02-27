import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DeviceControllerService, DeviceTypeControllerService } from 'api-lib';
import { GenericListSidebarComponent, IntercomService } from 'common-lib';

@Component({
  selector: 'lib-device-monitoring-sidebar',
  templateUrl: '../../../../common-lib/src/lib/generics/generic-list-sidebar/generic-list-sidebar.component.html',
  styleUrls: [
    './device-monitoring-sidebar.component.css',
    '../../../../common-lib/src/lib/generics/generic-list-sidebar/generic-list-sidebar.component.scss'
  ]
})
export class DeviceMonitoringSidebarComponent extends GenericListSidebarComponent implements OnInit {
  private deviceMonitoringListData;
  private deviceMonitoringList = [];

  constructor(
    private intercom: IntercomService,
    private deviceTypeController: DeviceTypeControllerService,
    private deviceController: DeviceControllerService,
    private route: ActivatedRoute
  ) {
    super();
    // this.createNewBtnRouterLink = '/screens/device-mgmt/new-device';
    // this.createNewBtnText = 'New Device Type';
    this.createNewBtnText = '';
    this.genListHeaders = ['Device Name', 'Serial Number'];
    this.dataDisplayKeys = ['title', 'serialNo'];
    this.filterDataKeys = ['title', 'serialNo'];
  }

  ngOnInit(): void {
    this.deviceController.getDeviceListUsingGET().subscribe((resp: any) => {
      this.deviceMonitoringListData = resp;
      if (this.deviceMonitoringListData.length > 0) {
        this.deviceMonitoringListData.forEach(d => {
          this.deviceMonitoringList.push({
            deviceTypeName: d.deviceTypeName,
            deviceType: d.deviceType,
            deviceTypeId: d.deviceTypeId,
            data: d
          });
        });
        this.allContents = this.sortAlphabateically(this.deviceMonitoringListData, 'title');
        this.selectSidebarItem(this.allContents[0]);
        this.selectedSessionIndex = this.allContents[0];
        let selectedDevice;
        this.intercom.getISub('selectedDevice').subscribe((d) => {
          selectedDevice = d;
        });
        if (!selectedDevice) {
          selectedDevice = this.allContents[0];
        }
        this.selectSidebarItem(selectedDevice);
      } else {
        this.selectSidebarItem({});
      }
      this.route.queryParams.subscribe(d => {
        const active = this.deviceMonitoringListData.find(a => a.deviceId == d.deviceId);
        console.log(active);
        this.selectSidebarItem(active);
      });
    });
  }

  // method overridding
  selectSidebarItem(device) {
    if (!device) { return }
    if (device.deviceTypeId) {
      this.deviceTypeController.getDeviceTypeByIdUsingGET(device.deviceTypeId)
        .subscribe((resp) => {
          this.intercom.publish('selectedDevice', resp);
        });
    } else {
      this.intercom.publish('selectedDevice', device);
    }
    if (this.filteredContents) {
      this.selectedSessionIndex = this.filteredContents[this.filteredContents.indexOf(device)];
    } else {
      this.selectedSessionIndex = this.allContents[this.allContents.indexOf(device)];
    }
  }

}
