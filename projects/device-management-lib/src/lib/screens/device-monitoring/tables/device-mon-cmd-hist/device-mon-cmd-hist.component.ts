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

    this.intercom.getISub('selectedDevice').subscribe(device => {
      console.log('selected device is ', device);
      this.selectedDevice = device;
      this.commandResourceService.getByDeviceIDUsingGET(device.deviceId).subscribe(
        (data) => {
          console.log('Data: ', data);
          this.dataSource.data = data;
        },
        (err) => {
          this.dataSource.data = []
        }
      );
      // this.deviceController.getEventDataForDeviceUsingGET(this.selectedDevice.deviceId).subscribe (resp => {
      //   console.log('Response from API is ', resp);
      //   this.ELEMENT_DATA = resp;
      // });
    });
  }

  afterPageSelected(page) {
    console.log(page);
  }
}
