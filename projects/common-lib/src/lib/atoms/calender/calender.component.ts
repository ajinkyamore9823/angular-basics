import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import * as moment_ from 'moment';

const moment = moment_;

@Component({
  selector: 'calender',
  templateUrl: './calender.component.html',
  styleUrls: ['./calender.component.scss']
})
export class CalenderComponent implements OnInit {
  dateObject = moment(moment().toISOString().split('T')[0]);
  weekdayshort: any = [];
  daysInMonth: any = [];
  blanks: any = [];
  totalSlots: any = [];
  rows: any = [];
  cells: any = [];
  showMonthTable = false;
  selectedDay = new Date();
  tt = new Date();
  selectedTime: any;
  @Input('show') showCal = true;
  @Input() value: any = false;
  @Input() description;
  @Output() afterDateSelected: EventEmitter<any> = new EventEmitter<any>();
  @Output() afterCancleClicked: EventEmitter<any> = new EventEmitter<any>();
  currentDay: any = null;
  // currentTime: any = null;
  @Input() viewOnly = false;
  beforeTime: any;
  hours: any;
  minutes: any;
  afterTime: any;
  finalTime: any;
  // finalhrs : any;

  firstDayOfMonth = () => Number(moment(this.dateObject).startOf('month').format('d'));
  year = () => this.dateObject.format('Y');
  month = () => this.dateObject.format('MMMM');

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

  constructor() { }

  ngOnInit(): void {
    console.log('value from', this.value);
    // this.checkValidTime();
    console.log("afterTime", this.afterTime);
    if (this.value) {
      this.dateObject = moment(this.value);
      console.log('value from datepicker', this.dateObject);
    }
    this.currentDay = this.dateObject;
    console.log('currentdayfrominit',this.currentDay);
    // this.currentTime = this.dateObject;
    this.initCalender();
  }

  lastBlanks(lastRow: any[]) {
    return new Array(7 - lastRow.length);
  }

  onDaySelect(day: Date) {
    this.currentDay = null;
    // this.currentTime = null;
    this.selectedDay = day;
    // this.selectedTime = time;
    console.log('timetime',this.selectedDay);
  }

  checkValidTime() {
    console.log('selectedtime-->',this.selectedTime);
    this.beforeTime = this.selectedTime;
    console.log('this.before', this.selectedTime);
    this.afterTime = this.beforeTime.split(':');
    console.log('afterTime', this.finalTime);
    this.hours = this.afterTime[0];
    this.minutes = this.afterTime[1].split(' ');
    console.log('minssss',this.minutes);
    //  console.log('afterTime min', this.minutes,this.hours);
    if (this.minutes[1].includes('PM') && this.hours < 12) {
      this.finalTime = parseInt(this.hours, 10) + 12;
      return [this.finalTime, parseInt(this.minutes[0], 10)];
      // return this.beforeTime.join(':').replace(/(am|pm)/, '');
    }
    else if (this.minutes[1].includes('AM')) {
      this.finalTime =  parseInt(this.hours, 10);
      console.log('this.final1--',this.finalTime);
      return [this.finalTime, parseInt(this.minutes[0], 10)];
    }

  }

  afterDateSaved() {    
    const newTime = this.checkValidTime();
   console.log('newTime---',newTime);
      if (this.selectedDay && this.finalTime) {     
      console.log('selectedDay0--?',(this.selectedDay));   
      this.tt = new Date(this.selectedDay);   
      // this.selectedDay.setHours(newTime[0] - 5,newTime[1] - 30);
      this.tt.setUTCHours(newTime[0] - 5,newTime[1] - 30);
            this.afterDateSelected.emit(this.tt);
      console.log('selectedDay1--?', (this.selectedDay));
      console.log('value from time', newTime);
    } else {
      this.afterDateSelected.emit({ currentDay: this.currentDay });
      console.log('value from datepicker3', this.currentDay);
    }
    this.showCal = false;
    console.log('value from datepicker4', this.selectedTime);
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

}

