import { ChangeDetectionStrategy, ChangeDetectorRef, Component, EventEmitter, Inject, Input, OnDestroy, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { DateAdapter, MAT_DATE_FORMATS, MatDateFormats } from '@angular/material/core';
import { DateRange, MatCalendar, MatDateRangeInput, MatDateRangePicker } from '@angular/material/datepicker';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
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
  @ViewChild('picker') picker:any;
  dateRangeForm:FormGroup;
  lastValidRange = { startDate: null, endDate: null };
  skipReset = false;
  calenderHeader = CalenderHeader;

  constructor(private fb:FormBuilder,
    private translateService: TranslateService,
    private snackBar: MatSnackBar){}
  
  ngOnInit(): void {
    this.dateRangeForm = this.fb.group({
        startDate:[null],
        endDate:[null]
    });

    this.dateRangeForm.get('endDate')?.valueChanges.subscribe((endDateValue) => {
      if(this.skipReset || !endDateValue) return;

      const startDateValue = this.dateRangeForm.get('startDate')?.value;

      const startDate = startDateValue ? new Date(startDateValue) : null;
      const endDate = endDateValue ? new Date(endDateValue) : null;

      if (startDate && endDate) {
        const dayDifference = ((endDate.getTime() - startDate.getTime()) / (1000 * 3600 * 24)) + 1;

        if (dayDifference >= 7) {
          this.lastValidRange = { startDate, endDate };
          this.dateRangeSelected.emit(new DateRange(startDate, endDate));
        } else {
          this.restoreLastValidRange();
        }
      }
      else {
        this.restoreLastValidRange();
      }
    })
  }

  restoreLastValidRange() {

    const errorStr = this.translateService.instant('COMMON.MIN_RANGE_VALIDATION_MESSAGE')
      this.snackBar.open(errorStr, '', {
        duration: 3000,
        verticalPosition: 'bottom',
        horizontalPosition: 'right',
        panelClass: 'snackbar-error'
      });

      this.skipReset=true;
      this.dateRangeForm.setValue({
        startDate: this.lastValidRange.startDate,
        endDate: this.lastValidRange.endDate
      }, { emitEvent: false });
      this.skipReset=false;
  }

  openDatePicker(): void {
    this.picker.open();
  }

  clearPeriod()
  {
    this.skipReset=true;
    this.dateRangeForm.reset();
    this.lastValidRange = { startDate: null, endDate: null };
    this.skipReset=false;
  }

  onRangeClose(){
    if(!this.dateRangeForm.controls['startDate'].value || !this.dateRangeForm.controls['endDate'].value ){
      this.skipReset=true;
      this.dateRangeForm.setValue({
        startDate: this.lastValidRange.startDate,
        endDate: this.lastValidRange.endDate
      }, { emitEvent: false });
      this.skipReset=false;
    }
  }
}


@Component({
  selector: 'example-header',
  styleUrls: ['./calender-range-picker.component.scss'],
  templateUrl: "./range-picker-header.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [MatButtonModule, MatIconModule,TranslateModule],
})
export class CalenderHeader<D> implements OnDestroy {
  private _destroyed = new Subject<void>();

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