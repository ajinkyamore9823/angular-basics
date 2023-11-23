import { Component, OnInit } from '@angular/core';
import { ErrorHandlingService, IntercomService } from 'common-lib';
import { DeviceGroupControllerService } from 'api-lib';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'lib-device-group-list',
  templateUrl: './device-group-list.component.html',
  styleUrls: ['./device-group-list.component.scss']
})
export class DeviceGroupListComponent implements OnInit {
  displayedColumns: string[] = [ 'groupName', 'groupID', 'timeStamp' ];
  dataSource = new MatTableDataSource<any>();
  selectedDevice;
  content;

  constructor(
    private intercom: IntercomService,
    public errorHandlingService: ErrorHandlingService,
    private deviceGroupControlService: DeviceGroupControllerService
  ) { }

  ngOnInit(): void {
    this.selectedDevice = this.intercom.getPersist('selectedDevice');
    this.deviceGroupControlService.getDeviceGroupsByDeviceUsingGET(this.selectedDevice.deviceId).subscribe(
      (data) => {
        console.log('Data: ', data);
        this.dataSource.data = data['deviceGroups'];
      },
      (err) => {
        this.dataSource.data = []
      }
    );
  }

  afterPageSelected(page) {
    console.log(page);
  }
}
