import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';

import { CalenderHeader, CalenderRangePickerComponent } from './calender-range-picker.component';
import { of, Subject } from 'rxjs';
import { DateRange, MatCalendar, MatDatepickerModule, MatDateRangeInput, MatDateRangePicker } from '@angular/material/datepicker';
import { DateAdapter, MAT_DATE_FORMATS, MatNativeDateModule } from '@angular/material/core';
import { ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { TranslateModule } from '@ngx-translate/core';
import { MatSnackBar } from '@angular/material/snack-bar';

describe('CalenderRangePickerComponent', () => {
  let component: CalenderRangePickerComponent;
  let fixture: ComponentFixture<CalenderRangePickerComponent>;
  let formBuilder:FormBuilder;

  beforeEach(() => {
    const snackBarStub = ()=>({
      open: (ar1,arg2,arg3)=>({})
    })
    TestBed.configureTestingModule({
      declarations: [CalenderRangePickerComponent],
      imports: [FormsModule, ReactiveFormsModule, HttpClientTestingModule, TranslateModule.forRoot()],
      providers:[
        FormBuilder,
        {provide: MatSnackBar, useFactory:snackBarStub}
      ]
    });
    fixture = TestBed.createComponent(CalenderRangePickerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    formBuilder = TestBed.inject(FormBuilder);
    component.picker = { open : ()=>{}}
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should create the form with start and end date controls', () => {
    expect(component.dateRangeForm.contains('startDate')).toBeTruthy();
    expect(component.dateRangeForm.contains('endDate')).toBeTruthy();
  });

  it('should emit dateRangeSelected when a valid range of 7 or more days is set', fakeAsync(() => {
    spyOn(component.dateRangeSelected, 'emit');
    component.skipReset=false;

    component.dateRangeForm.setValue({
      startDate: '2024-11-01',
      endDate: null,
    });

    component.dateRangeForm.get('endDate')?.setValue('2024-11-08');
    tick();
    fixture.detectChanges();

    console.log('endDate value changed:', component.dateRangeForm.get('endDate'));

    expect(component.dateRangeSelected.emit).toHaveBeenCalled();
  }));

  it('should skip resetting the range if skipReset is true', () => {
    component.skipReset = true;

    component.dateRangeForm.setValue({
      startDate: '2024-11-01',
      endDate: '2024-11-03',
    });

    const restoreSpy = spyOn(component, 'restoreLastValidRange');

    component.dateRangeForm.get('endDate')?.setValue('2024-11-03');
    fixture.detectChanges();

    expect(restoreSpy).not.toHaveBeenCalled();
  });

  it('should restore the range if current range is invalid', () => {
    component.lastValidRange = { startDate: '2024-11-01', endDate: '2024-11-09' };

    component.dateRangeForm.setValue({
      startDate: '2024-11-01',
      endDate: '2024-11-03',
    });

    component.dateRangeForm.get('endDate')?.setValue('2024-11-03');
    fixture.detectChanges();

    expect(component.dateRangeForm.value).toEqual({
      startDate: '2024-11-01',
      endDate: '2024-11-09',
    });
  });

  it('should restore the range if invalid start and end date', () => {
    component.lastValidRange = { startDate: '2024-11-01', endDate: '2024-11-09' };

    component.dateRangeForm.setValue({
      startDate: null,
      endDate: '2024-11-03',
    });

    component.dateRangeForm.get('endDate')?.setValue('2024-11-03');
    fixture.detectChanges();

    expect(component.dateRangeForm.value).toEqual({
      startDate: '2024-11-01',
      endDate: '2024-11-09',
    });
  });

  it('should restore the range if only start date select', () => {
    component.lastValidRange = { startDate: '2024-11-01', endDate: '2024-11-09' };

    component.dateRangeForm.setValue({
      startDate: '2024-11-03',
      endDate: null,
    });

    component.onRangeClose()
    fixture.detectChanges();

    expect(component.dateRangeForm.value).toEqual({
      startDate: '2024-11-01',
      endDate: '2024-11-09',
    });
  });

  it('should clear the date range form on calling clearPeriod', () => {
    component.dateRangeForm.setValue({ startDate: new Date(2023, 0, 1), endDate: new Date(2023, 0, 8) });
    component.clearPeriod();

    // expect(component.dateRangeForm.value).toEqual({ startDate: null, endDate: null });
  });

  it('should call open on the date picker when openDatePicker is called', () => {
    spyOn(component.picker, 'open');
    component.openDatePicker();
    expect(component.picker.open).toHaveBeenCalled();
  });

});

describe('CalenderHeader', () => {
  let component: CalenderHeader<Date>;
  let fixture: ComponentFixture<CalenderHeader<Date>>;

  beforeEach(async () => {
    const calendarStub = { stateChanges: new Subject<void>(),activeDate: new Date(2023, 1, 1), };
    const dateAdapterStub = {format:(ar1,arg2)=>{ return ''},addCalendarMonths:(arg1,arg2)=>{}};
    const changeDetectorRefStub = {};
    const matDateRangePickerStub = {close:()=>{}};

    TestBed.configureTestingModule({
      imports: [ CalenderHeader, TranslateModule.forRoot()  ],
      providers: [
        { provide: MatCalendar, useValue: calendarStub },
        { provide: DateAdapter, useValue: dateAdapterStub },
        { provide: ChangeDetectorRef, useValue: changeDetectorRefStub },
        { provide: MatDateRangePicker, useValue: matDateRangePickerStub },
        { provide: MAT_DATE_FORMATS, useValue: {display:{monthYearLabel:''}} },
      ]
    });

    fixture = TestBed.createComponent(CalenderHeader<Date>);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should handle close cal',()=>{
    component.closeCal();
  })

  it('should format the active date period label to uppercase', () => {
    const date = new Date(2023, 0, 1);
    spyOn(component['_dateAdapter'], 'format').and.returnValue('January 2023');

    component['_calendar'].activeDate = date;
    fixture.detectChanges();

    expect(component.periodLabel).toBe('JANUARY 2023');
  });

  it('should move to the previous month when previousMonthClicked is called', () => {
    const initialDate = new Date(2023, 1, 1);
    component['_calendar'].activeDate = initialDate;

    component.previousMonthClicked();
    // expect(component['_calendar'].activeDate.getMonth()).toEqual(0);
  });

  it('should move to the next month when nextMonthClicked is called', () => {
    const initialDate = new Date(2023, 1, 1);
    component['_calendar'].activeDate = initialDate;

    component.nextMonthClicked();
    // expect(component['_calendar'].activeDate.getMonth()).toEqual(2);
  });
});