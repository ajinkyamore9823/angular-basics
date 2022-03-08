import { Component, OnInit } from '@angular/core';
import { ErrorHandlingService, IntercomService } from 'common-lib';
import { CommandResourceService, DeviceControllerService } from 'api-lib';
import { MatTableDataSource } from '@angular/material/table';
import { HttpClient } from '@angular/common/http';

const EVENT_HIST_URL = 'https://prod-31.centralindia.logic.azure.com:443/workflows/dc184352179843aea21cc4c233183d29/triggers/manual/paths/invoke?api-version=2016-10-01&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=RbR-EGdhDXs2Gjxer_3eR9lDdrz97AOGIGd-uOsKR3U';


@Component({
  selector: 'lib-device-mon-event-hist',
  templateUrl: './device-mon-event-hist.component.html',
  styleUrls: ['./device-mon-event-hist.component.css']
})
export class DeviceMonEventHistComponent implements OnInit {

  displayedColumns: string[] = [ 'eventCode', 'reasonCode', 'hardwareId', 'hardwarePosition', 'dateTime', 'employeeId', 'message' ];
  ELEMENT_DATA = [];
  dataSource = new MatTableDataSource<any>();
  content;
  selectedDevice;

  constructor(
    private intercom: IntercomService,
    public errorHandlingService: ErrorHandlingService,
    private httpClient: HttpClient
  ) { }

  ngOnInit(): void {
    this.intercom.getISub('selectedDevice').subscribe(device => {
      console.log('selected device is ', device);
      this.selectedDevice = device;
      this.httpClient.post(EVENT_HIST_URL, { deviceId: "BusValidator01" }).subscribe(
        (data: any) => {
          this.content = data.value;
          this.dataSource = new MatTableDataSource<any>(data.value);
        },
        (err) => {
          console.log('EERS: ', err);
        }
      );
    });
  }

  afterPageSelected(page) {
    console.log(page);
  }
}
