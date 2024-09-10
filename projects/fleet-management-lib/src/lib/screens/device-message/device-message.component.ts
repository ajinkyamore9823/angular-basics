/*
    // jscpd:ignore-start
  */
import { Component, Input, OnInit, Renderer2, ViewChild } from '@angular/core';
import { DeviceResourcesService, MessageDataReqDTO } from 'api-lib';
import { IntercomService, TOASTER_TYPES } from 'common-lib';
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
  showC = false;
  displayedColumns: string[] = [ 'calendar', 'fileName', 'download' ];
  dataSource: any [];

  @Input() selectedDevice;

  messageTypeOptions = [
    {value: 'vehicleReport', messageType: 'Vehicle Report'},
    {value: 'assetReport', messageType: 'Asset Report'},
    {value: 'combustionVehicle', messageType: 'Combustion Vehicle Fleet Report'},
  ];
  messageType = {value: 'vehicleReport', messageType: 'Vehicle Report'};
  defaultMessageType = 'Vehicle Report';
  selectedMessageType = 'vehicleReport';
  fileDetails: any = [];
/*
    // jscpd:ignore-end
  */

    /*
    // jscpd:ignore-start
  */
  dateObject = moment(moment().toISOString().split('T')[0]);
  weekdayshort: any = [];
  daysInMonth: any = [];
  blanks: any = [];
  totalSlots: any = [];
  rows: any = [];
  cells: any = [];
  showMonthTable = false;
  selectedDay: any = null;
  @Input('show') showCal = false;
  @Input() value: any = false;
  @Input() description;
  currentDay: any = null;
  @Input() viewOnly = false;
  @ViewChild('toDateTime') toDateTimeEl: any;
  isCompValid : boolean = false;
  fromDate:any;
  toDate:any;
  showCal2 = false;

  parseFileName(val: string) {
    let retval = '';
    if (val) {
      retval = val.substring(val.lastIndexOf('/') + 1);
    }
    return retval;
  }

  afterSelectingMessageType(event) {
    this.messageType = event;
    let td = this.toDate;
    let fd = this.fromDate;
    if(fd === undefined || fd === null){
      this.intercom.showToaster('Validation Error', 'Please select from date.', TOASTER_TYPES.ERROR);
      return;
    }
    if(td === undefined || td === null){
      this.intercom.showToaster('Validation Error', 'Please select to date.', TOASTER_TYPES.ERROR);
      return;
    }
    this.checkDateRange();
    fd = moment(fd).format('YYYY-MM-DD HH:mm:ss');
    td = moment(td).format('YYYY-MM-DD HH:mm:ss');
    //let selDate = (this.selectedDay?this.selectedDay:this.currentDay).format('YYYY-MM-DD');
    //  this.deviceResourcesService.getWithFilterCriteriaUsingPOST2({ 'fromDate': fd, 'toDate': td }, this.selectedDevice.serialNo, this.selectedMessageType).subscribe(resp => {
    //    this.fileDetails = [...resp];
    //  });
    console.log('fromdate',this.fromDate,this.toDate);
  }

  checkDateRange(){
    if (Date.parse(this.fromDate) >= Date.parse(this.toDate)) {
      this.intercom.showToaster('Invalid Date', 'Invalid Date Range!\n Please select a valid to date!', TOASTER_TYPES.ERROR);
      this.toDate = null;
      if (this.toDateTimeEl && typeof this.toDateTimeEl.clearDateTime === 'function') {
        this.toDateTimeEl.clearDateTime();
      }
      return;     
      }
  }
//NO USE
  // downloadFile(file) {
  //   if (file && file.url) {
  //     this.downloadFileUrl(file);
  //   }
  // }
  /*
    // jscpd:ignore-end
  */


  /*
    // jscpd:ignore-start
  */

    //NO USE
  // downloadFileUrl(file) {
  //   let downloadReq: MessageDataReqDTO | any;
  //   downloadReq = {
  //     fileUrl: file.url
  //   };
  //   this.deviceResourcesService.getDownlaodUrlForFileUsingPOST(downloadReq, file.deviceID, file.messageType).subscribe(resp => {
  //     const link = this.renderer.createElement('a');
  //     link.setAttribute('target', '_blank');
  //     link.setAttribute('href', resp['downloadUrl']);
  //     window.open(resp['downloadUrl'], "_blank");
  //     console.log('File download completed');
  //   }, error => {
  //     console.log('error ', error);
  //   });
  // }

  firstDayOfMonth = () => Number(moment(this.dateObject).startOf('month').format('d'));
  year = () =>  this.dateObject.format('Y');
  month = () => this.dateObject.format('MMMM');

  // onPrev = () => {
  //   this.currentDay = null;
  //   const curr: string = this.showMonthTable ? 'years' : 'months';
  //   this.dateObject = this.dateObject.subtract(1, curr as any);
  //   this.initCalender();
  // }

  // onNext = () => {
  //   this.currentDay = null;
  //   const curr = this.showMonthTable ? 'years' : 'months';
  //   this.dateObject = this.dateObject.add(1, curr as any);
  //   this.initCalender();
  // }


  ngOnInit(): void {
    if (this.value) {
      this.dateObject = moment(this.value);
    }
    this.currentDay = this.dateObject;
    //this.initCalender();

    this.selectedDevice = this.intercom.getPersist('selectedDevice');
    let selDate = (this.selectedDay?this.selectedDay:this.currentDay).format('YYYY-MM-DD');
    // this.deviceResourcesService.getWithFilterCriteriaUsingPOST2(selDate, this.selectedDevice.serialNo, this.messageType.value).subscribe(resp => {
    //   // set values for 'fileDetails' from resp
    //   console.log('response', resp);
    //   this.fileDetails = [...resp];
    // });
    this.toDate = new Date();
    this.fromDate = new Date(new Date().setDate(this.toDate.getDate() - 1))
  }

  lastBlanks(lastRow: any[]) {
    return new Array(7 - lastRow.length);
  }

  // onDaySelect(day: string) {
  //   this.currentDay = null;
  //   this.selectedDay = day;
  //   let selDate = (this.selectedDay?this.selectedDay:this.currentDay).format('YYYY-MM-DD');
  //   this.deviceResourcesService.getWithFilterCriteriaUsingGET(selDate, this.selectedDevice.serialNo, this.messageType.value).subscribe(resp => {
  //     this.fileDetails = [...resp];
  //   });

  // }

  // afterDateSaved() {
  //   this.showCal = false;
  // }

  // initCalender() {
  //   this.weekdayshort = [];
  //   this.daysInMonth = [];
  //   this.blanks = [];
  //   this.totalSlots = [];
  //   this.rows = [];
  //   this.cells = [];
  //   this.weekdayshort = moment.weekdaysMin().map(d => d[0]);
  //   this.daysInMonth = new Array(this.dateObject.daysInMonth()).keys();
  //   this.daysInMonth = [...this.daysInMonth].map(d => moment(`${this.dateObject.year()}-${this.dateObject.month() + 1}-${++d}`) );
  //   this.blanks = new Array(this.firstDayOfMonth()).keys();
  //   this.blanks = [...this.blanks].reverse().map(d => ({ prev: true, date: this.dateObject.daysInMonth() - d}));
  //   this.totalSlots = [...this.blanks , ...this.daysInMonth];
  //   this.totalSlots.forEach((day: any, i: number) => {
  //     if (i % 7 !== 0) {
  //       this.cells.push(day); // if index not equal 7 that means not go to next week
  //     } else {
  //       if (this.cells.length > 0) {
  //         this.rows.push(this.cells); // when reach next week we contain all td in last week to rows
  //       }
  //       this.cells = []; // empty container
  //       this.cells.push(day); // in current loop we still push current day to new container
  //     }
  //     if (i === this.totalSlots.length - 1) { // when end loop we add remain date
  //       this.rows.push(this.cells);
  //     }
  //   });
  // }

  showCalender(){
    this.showCal2 = false;
    this.showCal = !this.showCal;
  }

  afterDateSelected(date) {
    this.fromDate = date;
    // this.selectedTime = time;
    // this.formData.activationDate = date;
    // this.checkPageValidation();
    // console.log('selected--',this.fromDate);
    // console.log('newSWPkgForm',this.newSWPkgForm);
  }

  showCalender2(){
    this.showCal = false;
    this.showCal2 = !this.showCal2;
  }

  afterDateSelected2(date) {
    this.toDate = date;
    this.checkDateRange();
    // this.selectedTime = time;
    // this.formData.activationDate = date;
    // this.checkPageValidation();
    // console.log('selected--',this.fromDate);
    // console.log('newSWPkgForm',this.newSWPkgForm);
  }

  setMessageType(event:any){
    this.selectedMessageType = event.value
  }
}
/*
      // jscpd:ignore-end
*/