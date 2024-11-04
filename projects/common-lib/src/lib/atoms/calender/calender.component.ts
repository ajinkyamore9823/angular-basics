import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';

import  moment from 'moment';
import { TOASTER_TYPES } from '../../kpit-component/models/all.enum';
import { IntercomService } from '../../services/intercom.service';
import { TranslateService } from '@ngx-translate/core';

// const moment:any = moment_;

@Component({
  selector: 'calender',
  templateUrl: './calender.component.html',
  styleUrls: ['./calender.component.scss']
})
export class CalenderComponent implements OnInit, OnChanges {
  dateObject = moment(moment().toISOString().split('T')[0]);
  weekdayshort: any = moment.weekdaysShort().map(day => day.charAt(0));
  totalSlots: any = [];
  PLEASE_SELECT_TODAY_OR_FUTURE_DATE = 'COMMON.PLEASE_SELECT_TODAY_OR_FUTURE_DATE';
  INVALID_DATE = 'COMMON.INVALID_DATE';
  END_DATE_BEFORE_START_DATE = 'COMMON.END_DATE_BEFORE_START_DATE';
  rows: any = [];
  selectedDay: moment.Moment | null = null;
  
  finalDateTime = new Date();
  selectedTime: any = "10:00 AM";
  @Input() inputDateFromComponent;
  @Input('show') showCal = true;
  @Input() value: any = false;
  @Input() description;
  @Input() startDate: Date; // Add this input for start date
  @Output() afterDateSelected: EventEmitter<any> = new EventEmitter<any>();
  @Output() afterCancleClicked: EventEmitter<any> = new EventEmitter<any>();
  currentDay: moment.Moment | null = null;
  @Input() viewOnly = false;
  @Input() isCompValid: boolean;

  constructor(
    private intercom: IntercomService,
    private translateService: TranslateService,
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (this.inputDateFromComponent) {
      this.currentDay = moment(this.inputDateFromComponent);
      this.selectedDay = moment(this.inputDateFromComponent);
      this.selectedTime = moment(this.inputDateFromComponent).format('hh:mm A');
    }
  }

  ngOnInit(): void {
    if (this.value) {
      this.dateObject = moment(this.value);
    }
    this.currentDay = moment(this.inputDateFromComponent);
    this.selectedDay = moment(this.inputDateFromComponent);
    this.selectedTime = moment(this.inputDateFromComponent).format('hh:mm A');
    this.initCalender();
  }

  initCalender(): void {
    this.totalSlots = [];
    this.rows = [];

    const firstDayOfMonth = this.dateObject.clone().startOf('month').day();
    const daysInMonth = this.dateObject.daysInMonth();

    // Previous month's days
    const prevMonth = this.dateObject.clone().subtract(1, 'month');
    const prevMonthDays = prevMonth.daysInMonth();
    for (let i = firstDayOfMonth - 1; i >= 0; i--) {
      this.totalSlots.push({
        date: prevMonthDays - i,
        month: prevMonth.month(),
        year: prevMonth.year(),
        isCurrentMonth: false,
        isEmpty: false
      });
    }

    // Current month's days
    for (let i = 1; i <= daysInMonth; i++) {
      this.totalSlots.push({
        date: i,
        month: this.dateObject.month(),
        year: this.dateObject.year(),
        isCurrentMonth: true,
        isEmpty: false
      });
    }

    // Fill the remaining slots of the last week with empty cells
    const remainingSlots = 42 - this.totalSlots.length; // 6 rows * 7 days = 42
    for (let i = 0; i < remainingSlots; i++) {
      this.totalSlots.push({
        date: null,
        month: null,
        year: null,
        isCurrentMonth: false,
        isEmpty: true
      });
    }

    // Create rows
    for (let i = 0; i < this.totalSlots.length; i += 7) {
      this.rows.push(this.totalSlots.slice(i, i + 7));
    }
  }

  onDaySelect(day: any): void {
    if (day.isCurrentMonth && !day.isEmpty) {
      const selectedDate = moment(`${day.year}-${day.month + 1}-${day.date}`, 'YYYY-MM-DD');
      if (this.isValidEndDate(selectedDate)) {
        this.selectedDay = selectedDate;
        this.checkPrevDisable();
      } else {
        this.showInvalidEndDateError();
      }
    }
  }

  isValidEndDate(date: moment.Moment): boolean {
    if (!this.startDate) return true; // If no start date is set, any date is valid
    return date.isSameOrAfter(moment(this.startDate), 'day');
  }

  showInvalidEndDateError(): void {
    const errorMessage = this.translateService.instant(this.END_DATE_BEFORE_START_DATE);
    this.intercom.showToaster(this.INVALID_DATE, errorMessage, TOASTER_TYPES.ERROR);
  }


  checkPrevDisable(): void {
    const pleaseSelectToday = this.translateService.instant(this.PLEASE_SELECT_TODAY_OR_FUTURE_DATE);
    const invalidDate = this.translateService.instant(this.INVALID_DATE);
    if (this.isCompValid) {
      if (this.selectedDay && this.selectedDay.isBefore(moment().startOf('day'))) {
        this.intercom.showToaster(invalidDate, pleaseSelectToday, TOASTER_TYPES.ERROR);
        this.clearDateTime();
      }
    }
  }

  clearDateTime(): void {
    this.currentDay = null;
    this.selectedDay = null;
    this.selectedTime = null;
  }

  onPrev = () => {
    this.dateObject = this.dateObject.subtract(1, 'month');
    this.initCalender();
  }

  onNext = () => {
    this.dateObject = this.dateObject.add(1, 'month');
    this.initCalender();
  }

  afterDateSaved(): void {
    if (this.selectedDay && this.selectedTime) {
      const [time, period] = this.selectedTime.split(' ');
      const [hours, minutes] = time.split(':');
      let hour = parseInt(hours);
      if (period === 'PM' && hour !== 12) hour += 12;
      if (period === 'AM' && hour === 12) hour = 0;

      this.finalDateTime = this.selectedDay.clone().set({
        hour: hour,
        minute: parseInt(minutes)
      }).toDate();

      if (this.isValidEndDate(moment(this.finalDateTime))) {
        this.afterDateSelected.emit(this.finalDateTime);
        this.showCal = false;
      } else {
        this.showInvalidEndDateError();
      }
    } else {
      this.afterDateSelected.emit({ currentDay: this.currentDay });
      this.showCal = false;
    }
  }

  onCancleClicked(): void {
    this.afterCancleClicked.emit(true);
    this.clearDateTime();
    this.showCal = false;
  }

  isSelectedDay(day: any): boolean {
    return this.selectedDay && this.selectedDay.isSame(moment(`${day.year}-${day.month + 1}-${day.date}`, 'YYYY-MM-DD'), 'day');
  }

  isCurrentDay(day: any): boolean {
    return this.currentDay && this.currentDay.isSame(moment(`${day.year}-${day.month + 1}-${day.date}`, 'YYYY-MM-DD'), 'day');
  }

  year = () => this.dateObject.format('Y');
  month = () => this.dateObject.format('MMMM');
}