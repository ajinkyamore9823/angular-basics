import { Component, OnInit } from '@angular/core';
import { ErrorHandlingService, IntercomService } from 'common-lib';
import { CommandResourceService, DeviceControllerService, DeviceResourcesService } from 'api-lib';
import { MatTableDataSource } from '@angular/material/table';
import { HttpClient } from '@angular/common/http';

const EVENT_HIST_URL = 'https://prod-31.centralindia.logic.azure.com:443/workflows/dc184352179843aea21cc4c233183d29/triggers/manual/paths/invoke?api-version=2016-10-01&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=RbR-EGdhDXs2Gjxer_3eR9lDdrz97AOGIGd-uOsKR3U';


@Component({
  selector: 'lib-device-mon-event-hist',
  templateUrl: './device-mon-event-hist.component.html',
  styleUrls: ['./device-mon-event-hist.component.css']
})
export class DeviceMonEventHistComponent implements OnInit {

  displayedColumns: string[] = [ 'dateTime', 'eventCode', 'message', 'reasonCode', 'hardwareId', 'hardwarePosition' ];
  // ELEMENT_DATA = [
  //   {
  //     'dateTime': '2022-04-13T16:57',
  //     'eventCode': 101,
  //     'data': 'Voltage Dropout',
  //     'reasonCode': 12,
  //     'hardwareId': 1858185,
  //     'hardwarePosition': 1
  //   }
  // ];
  dataSource = new MatTableDataSource<any>();
  content;
  selectedDevice;

  constructor(
    private intercom: IntercomService,
    public errorHandlingService: ErrorHandlingService,
    private deviceResourcesService: DeviceResourcesService,
    private httpClient: HttpClient
  ) { }

  ngOnInit(): void {
    this.selectedDevice = this.intercom.getPersist('selectedDevice');
    // this.httpClient.post(EVENT_HIST_URL, { deviceId: this.selectedDevice.serialNo }).subscribe(
    this.deviceResourcesService.getDeviceEventsUsingPOST(this.selectedDevice.serialNo).subscribe(
      (data: any) => {
        this.content = data.value;
        console.log('Content received for events', this.content);
        this.dataSource = new MatTableDataSource<any>(this.content);
      },
      (err) => {
        console.log('EERS: ', err);
      });
  }

  afterPageSelected(page) {
    console.log(page);
  }
}
