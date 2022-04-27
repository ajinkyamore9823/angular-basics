import { Component, EventEmitter, Input, OnInit, Output, Renderer2 } from '@angular/core';
import { DeviceResourcesService, MessageDataReqDTO } from 'api-lib';
import { IntercomService } from 'common-lib';
import * as moment_ from 'moment';

const moment = moment_;

@Component({
  selector: 'lib-device-message',
  templateUrl: './device-message.component.html',
  styleUrls: ['./device-message.component.scss']
})
export class DeviceMessageComponent implements OnInit {

  constructor(
    private intercom: IntercomService,
    private deviceResourcesService: DeviceResourcesService,
    private renderer: Renderer2
  ) { }
  showDeviceMessage = true;
  showC = true;
  displayedColumns: string[] = [ 'calendar', 'fileName', 'download' ];
  dataSource: any [];

  @Input() selectedDevice;

  messageTypeOptions = [
    {value: 'applicationlogs', messageType: 'Application Logs'},
    {value: 'configuration', messageType: 'Configuration Logs'},
    {value: 'c3emetrics', messageType: 'C3E Metrics Logs'},
  ];
  messageType = {value: 'applicationlogs', messageType: 'Application Logs'};
  defaultMessageType = 'Application Logs'

  parseFileName(val:string) {
    let retval = '';
    if (val) {
      retval = val.substring(val.lastIndexOf('/')+1);
    }
    return retval;
  }
  fileDetails: any = [
      {
      "id": "device00012022-03-29 16:47:25.324638",
      "deviceID": "device0001",
      "url": "https://sadmsstgwestus01.blob.core.windows.net/applicationlogs/device0001/applicationlogs_device0001_2022-03-29 16:32:21.239505.json",
      "createdTime": "2022-03-29 16:47:25.324647",
      "messageType": "applicationlogs"
      },
      {
      "id": "device00012022-03-29 17:02:21.044747",
      "deviceID": "device0001",
      "url": "https://sadmsstgwestus01.blob.core.windows.net/applicationlogs/device0001/applicationlogs_device0001_2022-03-29 16:47:21.543425.json",
      "createdTime": "2022-03-29 17:02:21.044759",
      "messageType": "applicationlogs"
      },
      {
      "id": "device00012022-03-29 17:17:31.913584",
      "deviceID": "device0001",
      "url": "https://sadmsstgwestus01.blob.core.windows.net/applicationlogs/device0001/applicationlogs_device0001_2022-03-29 17:02:22.022528.json",
      "createdTime": "2022-03-29 17:17:31.913609",
      "messageType": "applicationlogs"
      },
      {
      "id": "device00012022-03-29 17:32:31.696636",
      "deviceID": "device0001",
      "url": "https://sadmsstgwestus01.blob.core.windows.net/applicationlogs/device0001/applicationlogs_device0001_2022-03-29 17:17:22.322509.json",
      "createdTime": "2022-03-29 17:32:31.696647",
      "messageType": "applicationlogs"
      }
  ];

  afterSelectingMessageType(event) {
    // console.log('selected day', this.selectedDay?.format('YYYY-MM-DD'));
    // console.log('current day', this.currentDay?.format('YYYY-MM-DD'));
    this.messageType = event;
    let selDate = (this.selectedDay?this.selectedDay:this.currentDay).format('YYYY-MM-DD');
    console.log('Selected message type:', event.value);
    console.log('Selected device', this.selectedDevice);
    console.log('Selected Date is ', selDate)
    this.deviceResourcesService.getWithFilterCriteriaUsingGET(selDate, this.selectedDevice.serialNo, this.messageType.value).subscribe(resp => {
    // set values for 'fileDetails' from resp
    // this.processFileData(this.fileDetails);
    console.log('response', resp);
    this.fileDetails = [...resp];
    // this.processFileData(this.fileDetails);
  });
    console.log(event);
  }

  afterDateSelected(event) {
    console.log(event);
  }

  downloadFile(file) {
    console.log('file download url', file);
    if (file && file.url) {
      this.downloadFileUrl(file);
      // console.log('file download url', file.downloadUrl);
      // const link = this.renderer.createElement('a');
      //   link.setAttribute('target', '_blank');
      //   link.setAttribute('href', file.downloadUrl);
      //   link.click();
      //   link.remove();
      //   console.log('File download completed');
    }
  }

  downloadFileUrl(file) {
    console.log('download clicked', file);
    let downloadReq: MessageDataReqDTO | any;
    downloadReq = {
      fileUrl: file.url
    };
    this.deviceResourcesService.getDownlaodUrlForFileUsingPOST(downloadReq, file.deviceID, file.messageType).subscribe(resp => {
      console.log('response from download file', resp["downloadUrl"]);
      // console.log(typeof resp);
      // file.downloadUrl = resp.downloadUrl;
      const link = this.renderer.createElement('a');
        link.setAttribute('target', '_blank');
        link.setAttribute('href', resp["downloadUrl"]);
        link.setAttribute('download', this.parseFileName(file.url))
        link.click();
        link.remove();
        console.log('File download completed');
    }, error => {
      console.log('error ', error);
    });
  }

  dateObject = moment(moment().toISOString().split('T')[0]);
  weekdayshort: any = [];
  daysInMonth: any = [];
  blanks: any = [];
  totalSlots: any = [];
  rows: any = [];
  cells: any = [];
  showMonthTable = false;
  selectedDay: any = null;
  @Input('show') showCal = true;
  @Input() value: any = false;
  @Input() description;
  currentDay: any = null;
  @Input() viewOnly = false;


  firstDayOfMonth = () => Number(moment(this.dateObject).startOf('month').format('d'));
  year = () =>  this.dateObject.format('Y');
  month = () => this.dateObject.format('MMMM');

  onPrev = () => {
    this.currentDay = null;
    const curr: string = this.showMonthTable ? 'years' : 'months';
    this.dateObject = this.dateObject.subtract(1, curr as any);
    this.initCalender();
  }

  onNext = () => {
    this.currentDay = null;
    const curr = this.showMonthTable ? 'years' : 'months';
    this.dateObject = this.dateObject.add(1, curr as any);
    this.initCalender();
  }


  ngOnInit(): void {
    if (this.value) {
      this.dateObject = moment(this.value);
    }
    this.currentDay = this.dateObject;
    this.initCalender();

    this.selectedDevice = this.intercom.getPersist('selectedDevice');
    let selDate = (this.selectedDay?this.selectedDay:this.currentDay).format('YYYY-MM-DD');
    // console.log('Selected message type:', this.messageType);
    // console.log('Selected device', this.selectedDevice);
    // console.log('Selected Date is ', selDate)
    this.deviceResourcesService.getWithFilterCriteriaUsingGET(selDate, this.selectedDevice.serialNo, this.messageType.value).subscribe(resp => {
      // set values for 'fileDetails' from resp
      console.log('response', resp);
      // this.processFileData(this.fileDetails);
      this.fileDetails = [...resp];
      // this.processFileData(this.fileDetails);
    });

  }

  // processFileData(fileData) {
  //   if (fileData && fileData.length > 0) {
  //     fileData.forEach(element => {
  //       element.downloadUrl = this.downloadFileUrl(element);
  //     });
  //     fileData = [...fileData];
  //   }
  // }

  lastBlanks(lastRow: any[]) {
    return new Array(7 - lastRow.length);
  }

  onDaySelect(day: string) {
    this.currentDay = null;
    this.selectedDay = day;
    console.log('selected day ', day);
    let selDate = (this.selectedDay?this.selectedDay:this.currentDay).format('YYYY-MM-DD');
    this.deviceResourcesService.getWithFilterCriteriaUsingGET(selDate, this.selectedDevice.serialNo, this.messageType.value).subscribe(resp => {
    // set values for 'fileDetails' from resp
      console.log('response', resp);
      this.fileDetails = [...resp];
      // this.processFileData(this.fileDetails);
    });

  }

  afterDateSaved() {
    this.showCal = false;
  }

  initCalender() {
    this.weekdayshort = [];
    this.daysInMonth = [];
    this.blanks = [];
    this.totalSlots = [];
    this.rows = [];
    this.cells = [];
    this.weekdayshort = moment.weekdaysMin().map(d => d[0]);
    this.daysInMonth = new Array(this.dateObject.daysInMonth()).keys();
    this.daysInMonth = [...this.daysInMonth].map(d => moment(`${this.dateObject.year()}-${this.dateObject.month() + 1}-${++d}`) );
    this.blanks = new Array(this.firstDayOfMonth()).keys();
    this.blanks = [...this.blanks].reverse().map(d => ({ prev: true, date: this.dateObject.daysInMonth() - d}));
    this.totalSlots = [...this.blanks , ...this.daysInMonth];
    this.totalSlots.forEach((day: any, i: number) => {
      if (i % 7 !== 0) {
        this.cells.push(day); // if index not equal 7 that means not go to next week
      } else {
        if (this.cells.length > 0) {
          this.rows.push(this.cells); // when reach next week we contain all td in last week to rows
        }
        this.cells = []; // empty container
        this.cells.push(day); // in current loop we still push current day to new container
      }
      if (i === this.totalSlots.length - 1) { // when end loop we add remain date
        this.rows.push(this.cells);
      }
    });
  }


}
