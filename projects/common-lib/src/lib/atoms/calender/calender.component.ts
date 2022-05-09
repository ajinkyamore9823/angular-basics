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
  selectedDay: any = null;
  @Input('show') showCal = true;
  @Input() value: any = false;
  @Input() description;
  @Output() afterDateSelected: EventEmitter<any> = new EventEmitter<any>();
  @Output() afterCancleClicked: EventEmitter<any> = new EventEmitter<any>();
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

  constructor() { }

  ngOnInit(): void {
    if (this.value) {
      this.dateObject = moment(this.value);
    }
    this.currentDay = this.dateObject;
    this.initCalender();
  }

  lastBlanks(lastRow: any[]) {
    return new Array(7 - lastRow.length);
  }

  onDaySelect(day: string) {
    this.currentDay = null;
    this.selectedDay = day;
  }

  afterDateSaved() {
    if (this.selectedDay) {
      this.afterDateSelected.emit(this.selectedDay);
    } else {
      this.afterDateSelected.emit(this.currentDay);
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

  onCancleClicked(){
    this.afterCancleClicked.emit(true);
    this.showCal = false;
  }

}
