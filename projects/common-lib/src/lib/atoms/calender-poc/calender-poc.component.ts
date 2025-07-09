import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

import moment from 'moment';
import { TOASTER_TYPES } from '../../kpit-component/models/all.enum';
import { IntercomService } from '../../services/intercom.service';


@Component({
  selector: 'calender-poc',
  templateUrl: './calender-poc.component.html',
  styleUrls: ['./calender-poc.component.scss']
})
export class CalenderPocComponent implements OnInit {
  dateObject = moment(moment().toISOString().split('T')[0]);
  weekdayshort: any = [];
  daysInMonth: any = [];
  blanks: any = [];
  totalSlots: any = [];
  rows: any = [];
  cells: any = [];
  showMonthTable = false;
  selectedDay = new Date();
  finalDateTime = new Date();
  selectedTime: any;
  @Input('show') showCal = true;
  @Input() value: any = false;
  @Input() description;
  @Output() afterDateSelected: EventEmitter<any> = new EventEmitter<any>();
  @Output() afterCancleClicked: EventEmitter<any> = new EventEmitter<any>();
  currentDay: any = null;
  // currentTime: any = null;
  @Input() viewOnly = false;
  @Input() timeHide = false;
  beforeTime: any;
  hours: any;
  minutes: any;
  afterTime: any;
  finalTime: any;
  // finalhrs : any;
  @Input() isCompValid: boolean;
  firstDayOfMonth = () => Number(moment(this.dateObject).startOf('month').format('d'));
  year = () => this.dateObject.format('Y');
  month = () => this.dateObject.format('MMMM');
  @Input() maxDate;
  @Input() minDate;

  onPrev = () => {
    this.currentDay = null;
    // this.currentTime = null;
    const curr: string = this.showMonthTable ? 'years' : 'months';
    this.dateObject = this.dateObject.subtract(1, curr as any);
    this.initCalender();
  }

  onNext = () => {
    this.currentDay = null;
    // this.currentTime = null;
    const curr = this.showMonthTable ? 'years' : 'months';
    this.dateObject = this.dateObject.add(1, curr as any);
    this.initCalender();
  }

  constructor(private intercom: IntercomService,) { }

  ngOnInit(): void {
    console.log('firstDayOfMonth',this.firstDayOfMonth);
    if (this.value) {
      this.dateObject = moment(this.value);
    }
    if (this.maxDate && moment(this.dateObject).isAfter(this.maxDate)) {
      this.dateObject = moment(this.maxDate);
    }
    if (this.minDate && moment(this.dateObject).isBefore(this.minDate)) {
      this.dateObject = moment(this.minDate);
    }
    this.currentDay = this.dateObject;
    this.initCalender();
  }

  lastBlanks(lastRow: any[]) {
    return new Array(7 - lastRow.length);
  }

  onDaySelect(day: Date) {
    if(this.maxDate && moment(day).isAfter(this.maxDate)) {
      this.intercom.showToaster('Invalid Date', 'Please select valid date!', TOASTER_TYPES.ERROR);
      return;
    }
    
    if(this.minDate && moment(day).isBefore(moment(this.minDate).subtract(1,'days'))) {
      this.intercom.showToaster('Invalid Date', 'Please select valid date!', TOASTER_TYPES.ERROR);
      return;
    }
    this.currentDay = null;
    this.selectedDay = day;
    this.checkPrevDisable();
  }

  checkValidTime() {
    this.beforeTime = this.selectedTime;
    this.afterTime = this.beforeTime.split(':');
    this.hours = this.afterTime[0];
    this.minutes = this.afterTime[1].split(' ');
    if (this.minutes[1].includes('PM') && this.hours < 12) {
      this.finalTime = parseInt(this.hours, 10) + 12;
      return [this.finalTime, parseInt(this.minutes[0], 10)];
    }
    else if (this.minutes[1].includes('AM')) {
      this.finalTime = parseInt(this.hours, 10);
      return [this.finalTime, parseInt(this.minutes[0], 10)];
    }

  }
  checkPrevDisable() {
    if (this.isCompValid) {     
      if (new Date(this.selectedDay).setUTCHours(0,0,0,0) < new Date().setUTCHours(0,0,0,0)) {   
        this.intercom.showToaster('Invalid Date', 'Please select future date as Activation Date!', TOASTER_TYPES.ERROR);
        this.clearDateTime();
      }
    }
  }

  afterDateSaved() {
    console.log('currdate', this.currentDay);
    if(this.timeHide) {
      if (this.selectedDay) {
        this.finalDateTime = moment(this.selectedDay).toDate()
        this.afterDateSelected.emit(this.finalDateTime);
      }
     } else {
      const newTime = this.checkValidTime();
      if (this.selectedDay && this.finalTime) {
        //this.finalDateTime = new Date(this.selectedDay);
        this.finalDateTime = moment(this.selectedDay).toDate()
        this.finalDateTime.setHours(newTime[0], newTime[1]);
        this.afterDateSelected.emit(this.finalDateTime);
      } else {
        this.afterDateSelected.emit({ currentDay: this.currentDay });
      }
    }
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
    this.daysInMonth = [...this.daysInMonth].map(d => moment(`${this.dateObject.year()}-${this.dateObject.month() + 1}-${++d}`));
    this.blanks = new Array(this.firstDayOfMonth()).keys();
    this.blanks = [...this.blanks].reverse().map(d => ({ prev: true, date: this.dateObject.daysInMonth() - d }));
    this.totalSlots = [...this.blanks, ...this.daysInMonth];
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

  onCancleClicked() {
    this.afterCancleClicked.emit(true);
    this.showCal = false;
  }

  clearDateTime() {
    this.currentDay = null;
    this.selectedDay = null;
    this.selectedTime = null;
  }

  getInvalidDate(date) {
    let invalidDate = false;
    if(this.maxDate && date.isAfter(this.maxDate)) {
      invalidDate = true;
    }
    if(this.minDate && date.isBefore(moment(this.minDate).subtract(1,'days'))) {
      invalidDate = true;
    }
    return invalidDate;
  }

  displayDate(cell) {
    return cell.local().date();
  }
}

