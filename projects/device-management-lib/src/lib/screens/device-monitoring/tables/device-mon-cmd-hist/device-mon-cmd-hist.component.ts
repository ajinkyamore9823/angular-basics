import { Component, OnInit } from '@angular/core';
import { ErrorHandlingService, IntercomService } from 'common-lib';
import { CommandResourceService } from 'api-lib';
import { MatTableDataSource } from '@angular/material/table';


@Component({
  selector: 'lib-device-mon-cmd-hist',
  templateUrl: './device-mon-cmd-hist.component.html',
  styleUrls: ['./device-mon-cmd-hist.component.css']
})
export class DeviceMonCmdHistComponent implements OnInit {
  displayedColumns: string[] = [ 'commandName', 'commandData', 'timeStamp' ];
  dataSource = new MatTableDataSource<any>();
  selectedDevice;
  content;

  constructor(
    private intercom: IntercomService,
    public errorHandlingService: ErrorHandlingService,
    private commandResourceService: CommandResourceService
  ) { }

  ngOnInit(): void {
    this.selectedDevice = this.intercom.getPersist('selectedDevice');
    this.commandResourceService.getByDeviceIDUsingGET(this.selectedDevice.deviceId).subscribe(
      (data) => {
        // console.log('Data: ', data);
        data.sort((a:any,b:any) => b.statusOn.localeCompare(a.statusOn));
        this.dataSource.data = data;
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
