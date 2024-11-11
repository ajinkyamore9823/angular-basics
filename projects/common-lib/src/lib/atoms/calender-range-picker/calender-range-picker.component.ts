import { ChangeDetectionStrategy, ChangeDetectorRef, Component, EventEmitter, Inject, Input, OnDestroy, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { DateAdapter, MAT_DATE_FORMATS, MatDateFormats } from '@angular/material/core';
import { DateRange, MatCalendar, MatDateRangeInput, MatDateRangePicker } from '@angular/material/datepicker';
import { MatIconModule } from '@angular/material/icon';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'lib-calender-range-picker',
  templateUrl: './calender-range-picker.component.html',
  styleUrls: ['./calender-range-picker.component.scss']
})
export class CalenderRangePickerComponent implements OnInit {

  @Output() dateRangeSelected = new EventEmitter();
  @Input('showCalenderIcon') showCalenderIcon:any;
  @Input('minDate') minDate:any;
  @Input('maxDate') maxDate:any;
  @ViewChild('picker') picker: MatDateRangePicker<Date>;
  dateRangeForm:FormGroup;
  exampleHeader = ExampleHeader;

  constructor(private fb:FormBuilder){}
  
  ngOnInit(): void {
      this.dateRangeForm = this.fb.group({
        startDate:[null],
        endDate:[null]
      });

      this.dateRangeForm.valueChanges.subscribe((value)=>{
        if(value?.startDate && value?.endDate)
        {
          this.dateRangeSelected.emit(new DateRange(value.startDate,value.endDate));
        }
      })
  }

  openDatePicker(): void {
    this.picker.open();
  }

  clearPeriod()
  {
    this.dateRangeForm.reset();
  }

}


@Component({
  selector: 'example-header',
  styleUrls: ['./calender-range-picker.component.scss'],
  templateUrl: "./range-picker-header.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [MatButtonModule, MatIconModule],
})
export class ExampleHeader<D> implements OnDestroy {
  private _destroyed = new Subject<void>();
  calenderRangePickerComponent=CalenderRangePickerComponent;

  constructor(
    private _calendar: MatCalendar<D>,
    private _dateAdapter: DateAdapter<D>,
    @Inject(MAT_DATE_FORMATS) private _dateFormats: MatDateFormats,
    cdr: ChangeDetectorRef,
    private picker: MatDateRangePicker<Date>
  ) {
    _calendar.stateChanges.pipe(takeUntil(this._destroyed)).subscribe(() => cdr.markForCheck());
  }

  ngOnDestroy() {
    this._destroyed.next();
    this._destroyed.complete();
  }

  get periodLabel() {
    return this._dateAdapter
      .format(this._calendar.activeDate, this._dateFormats.display.monthYearLabel)
      .toLocaleUpperCase();
  }

  closeCal()
  {
    this.picker.close();
  }

  previousMonthClicked() {
    this._calendar.activeDate = this._dateAdapter.addCalendarMonths(this._calendar.activeDate, -1)
  }

  nextMonthClicked() {
    this._calendar.activeDate =this._dateAdapter.addCalendarMonths(this._calendar.activeDate, 1);
  }
}