import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ErrorHandlingService, IntercomService, Page } from 'common-lib';
import { Router } from '@angular/router';
import { DeviceControllerService, DeviceGroupControllerService, DeviceTypeControllerService, EventDataDTO } from 'api-lib';
import { SelectionModel } from '@angular/cdk/collections';
import { MatTableDataSource } from '@angular/material/table';

const ELEMENT_DATA: Array<EventDataDTO> | any[] = [];
@Component({
  selector: 'lib-device-mon-cmd-hist',
  templateUrl: './device-mon-cmd-hist.component.html',
  styleUrls: ['./device-mon-cmd-hist.component.css']
})
export class DeviceMonCmdHistComponent implements OnInit {
  displayedColumns: string[] = [ 'commandName', 'commandData', 'timeStamp' ];
  ELEMENT_DATA: EventDataDTO[];
  dataSource = new MatTableDataSource<any>(ELEMENT_DATA);
  selectedDevice;

  constructor( private intercom: IntercomService,
    public errorHandlingService: ErrorHandlingService,
    private router: Router,
    private deviceTypeController: DeviceTypeControllerService,
    private deviceController: DeviceControllerService,
    private deviceGroupController: DeviceGroupControllerService) { }

  ngOnInit(): void {

    this.intercom.getISub('selectedDevice').subscribe(device => {
      console.log('selected device is ', device);
      this.selectedDevice = device;
      // this.deviceController.getEventDataForDeviceUsingGET(this.selectedDevice.deviceId).subscribe (resp => {
      //   console.log('Response from API is ', resp);
      //   this.ELEMENT_DATA = resp;
      // });
    });
  }

  afterPageSelected(page){
    console.log(page);
  }
}
