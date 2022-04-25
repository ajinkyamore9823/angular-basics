import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { DeviceResourcesService } from 'api-lib';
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
    // private deviceResourcesService: DeviceResourcesService,
  ) { }
  showDeviceMessage = true;
  showC = true;
  displayedColumns: string[] = [ 'commandName', 'commandData', 'timeStamp' ];
  dataSource: any [];

  @Input() selectedDevice;

  deviceTypeOptions = [
    {value: 'applicationlogs', messageType: 'Application Logs'},
    {value: 'configuration', messageType: 'Configuration Logs'},
    {value: 'c3emetrics', messageType: 'C3E Metrics Logs'},
  ];

  fileDetails = [
    {filename: 'File Name1', date: '25 Dec 2022', url: 'link'},
    {filename: 'File Name2', date: '25 Dec 2022', url: 'link'},
    {filename: 'File Name3', date: '25 Dec 2022', url: 'link'},
    {filename: 'File Name4', date: '25 Dec 2022', url: 'link'}
  ];

  afterSelectingMessageType(event) {
    // console.log('selected day', this.selectedDay?.format('YYYY-MM-DD'));
    // console.log('current day', this.currentDay?.format('YYYY-MM-DD'));
    let selDate = (this.selectedDay?this.selectedDay:this.currentDay).format('YYYY-MM-DD');
    console.log('Selected message type:', event.value);
    console.log('Selected device', this.selectedDevice);
    console.log('Selected Date is ', selDate)
    // this.deviceResourcesService.getWithFilterCriteriaUsingGET(selDate, this.selectedDevice.serialNo, event.value).subscribe(resp => {
    // set values for 'fileDetails' from resp
    // console.log('response', resp);
    // });
    console.log(event);
  }

  afterDateSelected(event) {
    console.log(event);
  }
  onPrevClick() {
    this.showDeviceMessage = false;
    console.log('prev clicked');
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
  // @Output() afterDateSelected: EventEmitter<any> = new EventEmitter<any>();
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
    this.selectedDevice = this.intercom.getPersist('selectedDevice');

    this.currentDay = this.dateObject;
    this.initCalender();
  }

  lastBlanks(lastRow: any[]) {
    return new Array(7 - lastRow.length);
  }

  onDaySelect(day: string) {
    this.currentDay = null;
    this.selectedDay = day;
    console.log('selected day ', day);
  }

  afterDateSaved() {
    // if (this.selectedDay) {
    //   this.afterDateSelected.emit(this.selectedDay);
    // } else {
    //   this.afterDateSelected.emit(this.currentDay);
    // }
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
