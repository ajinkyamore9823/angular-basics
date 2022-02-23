import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ErrorHandlingService, IntercomService, Page } from 'common-lib';
import { Router } from '@angular/router';
import { DeviceControllerService, DeviceGroupControllerService, DeviceTypeControllerService, EventDataDTO } from 'api-lib';
import { SelectionModel } from '@angular/cdk/collections';
import { MatTableDataSource } from '@angular/material/table';

const ELEMENT_DATA: Array<EventDataDTO> | any[] = [
  {
    "dateTime": {},
    "employeeId": 1,
    "eventCode": 1,
    "hardwareId": 1,
    "hardwarePosition": 0,
    "id": 100,
    "message": "Sample message to show",
    "reasonCode": 100
  }
];

@Component({
  selector: 'lib-device-mon-event-hist',
  templateUrl: './device-mon-event-hist.component.html',
  styleUrls: ['./device-mon-event-hist.component.css']
})
export class DeviceMonEventHistComponent implements OnInit {

  displayedColumns: string[] = [ 'eventCode', 'reasonCode', 'hardwareId', 'hardwarePosition', 'dateTime', 'employeeId', 'message' ];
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
      this.deviceController.getEventDataForDeviceUsingGET(1).subscribe (resp => {
        console.log('Response from API is ', resp, ELEMENT_DATA);
        // this.ELEMENT_DATA = resp;
        this.dataSource = new MatTableDataSource<any>(ELEMENT_DATA);
        console.log('data source ', this.dataSource );
      });
    });
  }

  afterPageSelected(page){
    console.log(page);
  }
}
