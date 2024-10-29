import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { IntercomService } from '../../services/intercom.service';
import { FormsModule } from '@angular/forms';
import { CalenderComponent } from './calender.component';
import { TOASTER_TYPES } from '../../kpit-component/models/all.enum';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

import * as moment_ from 'moment';

const moment = moment_;

describe('CalenderComponent', () => {
  let component: CalenderComponent;
  let fixture: ComponentFixture<CalenderComponent>;
  let intercomServiceSpy: jasmine.SpyObj<IntercomService>;
  let translateServiceSpy: jasmine.SpyObj<TranslateService>;

  beforeEach(() => {
    const mockAfterDateSelected = jasmine.createSpyObj('EventEmitter', ['emit']);
    intercomServiceSpy = jasmine.createSpyObj('IntercomService', ['showToaster']);
    translateServiceSpy = jasmine.createSpyObj('TranslateService', ['instant']);
  
    TestBed.configureTestingModule({
      imports: [FormsModule, TranslateModule.forRoot()],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [CalenderComponent],
      providers: [
        { provide: IntercomService, useValue: intercomServiceSpy },
        { provide: TranslateService, useValue: translateServiceSpy }
      ]
    });
    fixture = TestBed.createComponent(CalenderComponent);
    component = fixture.componentInstance;
    component.afterDateSelected = mockAfterDateSelected;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`weekdayshort has default value`, () => {
    expect(component.weekdayshort.length).toBe(7);
  });

  it(`totalSlots has default value`, () => {
    expect(component.totalSlots).toEqual([]);
  });

  it(`rows has default value`, () => {
    expect(component.rows).toEqual([]);
  });

  it(`showCal has default value`, () => {
    expect(component.showCal).toEqual(true);
  });

  it(`value has default value`, () => {
    expect(component.value).toEqual(false);
  });

  it(`viewOnly has default value`, () => {
    expect(component.viewOnly).toEqual(false);
  });

  describe('ngOnInit', () => {
    it('makes expected calls', () => {
      spyOn(component, 'initCalender').and.callThrough();
      component.ngOnInit();
      expect(component.initCalender).toHaveBeenCalled();
    });
  });

  it('should navigate to the previous month when onPrev is called', () => {
    const previousDateObject = component.dateObject.clone();
    component.onPrev();
    expect(component.dateObject.isSame(previousDateObject.subtract(1, 'month'), 'month')).toBe(true);
  });

  it('should navigate to the next month when onNext is called', () => {
    const previousDateObject = component.dateObject.clone();
    component.onNext();
    expect(component.dateObject.isSame(previousDateObject.add(1, 'month'), 'month')).toBe(true);
  });

  it('should emit afterCancleClicked event and hide the calendar', () => {
    spyOn(component.afterCancleClicked, 'emit');
    component.onCancleClicked();
    expect(component.afterCancleClicked.emit).toHaveBeenCalledWith(true);
    expect(component.showCal).toBe(false);
  });

  it('should clear the date and time properties', () => {
    component.currentDay = moment();
    component.selectedDay = moment();
    component.selectedTime = '12:00 PM';
    component.clearDateTime();
    expect(component.currentDay).toBeNull();
    expect(component.selectedDay).toBeNull();
    expect(component.selectedTime).toBeNull();
  });

  it('should handle ngOnChanges when inputDateFromComponent is provided', () => {
    const testDate = new Date('2023-08-28T10:00:00');
    component.inputDateFromComponent = testDate;
    
    component.ngOnChanges({
      inputDateFromComponent: {
        currentValue: testDate,
        previousValue: null,
        firstChange: true,
        isFirstChange: () => true
      }
    });

    expect(component.currentDay!.isSame(moment(testDate), 'day')).toBe(true);
    expect(component.selectedTime).toBe('10:00 AM');
  });

  it('should check and disable previous dates', fakeAsync(() => {
    component.isCompValid = true;
    component.selectedDay = moment('2023-08-27');
    translateServiceSpy.instant.and.returnValue('translated message');

    component.checkPrevDisable();
    tick();

    expect(intercomServiceSpy.showToaster).toHaveBeenCalledWith(
      'translated message',
      'translated message',
      TOASTER_TYPES.ERROR
    );
    expect(component.currentDay).toBeNull();
    expect(component.selectedDay).toBeNull();
    expect(component.selectedTime).toBeNull();
  }));

  it('should not show toaster for current or future dates', fakeAsync(() => {
    component.isCompValid = true;
    component.selectedDay = moment();
    
    component.checkPrevDisable();
    tick();

    expect(intercomServiceSpy.showToaster).not.toHaveBeenCalled();
  }));

  it('should emit selected date and time when afterDateSaved is called', fakeAsync(() => {
    // Setup
    const testDate = moment('2023-08-28');
    component.selectedDay = testDate;
    component.selectedTime = '02:30 PM';
    component.startDate = new Date('2023-08-27');
  
    // Act
    component.afterDateSaved();
    tick();
  
    // Assert
    expect(component.afterDateSelected.emit).toHaveBeenCalled();
    const emittedDate = (component.afterDateSelected.emit as jasmine.Spy).calls.mostRecent().args[0];
    expect(emittedDate instanceof Date).toBeTruthy();
    expect(emittedDate.getHours()).toBe(14);
    expect(emittedDate.getMinutes()).toBe(30);
    expect(emittedDate.getDate()).toBe(28);
    expect(emittedDate.getMonth()).toBe(7); // August is 7 in JavaScript Date (0-indexed)
    expect(emittedDate.getFullYear()).toBe(2023);
  }));

  it('should initialize the calendar correctly', () => {
    component.initCalender();
    expect(component.totalSlots.length).toBe(42);
    expect(component.rows.length).toBe(6);
    expect(component.rows[0].length).toBe(7);
  });

  it('should select a day correctly', () => {
    const mockDay = {
      date: 15,
      month: 7,
      year: 2023,
      isCurrentMonth: true,
      isEmpty: false
    };
    component.onDaySelect(mockDay);
    expect(component.selectedDay!.date()).toBe(15);
    expect(component.selectedDay!.month()).toBe(7);
    expect(component.selectedDay!.year()).toBe(2023);
  });

  it('should validate end date correctly', () => {
    component.startDate = new Date('2023-08-01');
    expect(component.isValidEndDate(moment('2023-08-02'))).toBe(true);
    expect(component.isValidEndDate(moment('2023-07-31'))).toBe(false);
  });

  it('should show invalid end date error', () => {
    component.showInvalidEndDateError();
    expect(intercomServiceSpy.showToaster).toHaveBeenCalled();
  });

  it('should check if a day is the selected day', () => {
    component.selectedDay = moment('2023-08-15');
    const mockDay = {
      date: 15,
      month: 7,
      year: 2023
    };
    expect(component.isSelectedDay(mockDay)).toBe(true);
  });

  it('should check if a day is the current day', () => {
    component.currentDay = moment('2023-08-15');
    const mockDay = {
      date: 15,
      month: 7,
      year: 2023
    };
    expect(component.isCurrentDay(mockDay)).toBe(true);
  });

  it('should return the correct year', () => {
    component.dateObject = moment('2023-08-15');
    expect(component.year()).toBe('2023');
  });

  it('should return the correct month', () => {
    component.dateObject = moment('2023-08-15');
    expect(component.month()).toBe('August');
  });

  it('should set dateObject to the provided value if value is truthy', () => {
    const testValue = '2023-08-28';
    component.value = testValue;
    
    component.ngOnInit();
  
    expect(component.dateObject.format()).toBe(moment(testValue).format());
  });

  it('should show invalid end date error if the selected date is invalid', () => {
    const mockDay = {
      date: 15,
      month: 7,
      year: 2023,
      isCurrentMonth: true,
      isEmpty: false
    };
  
    spyOn(component, 'isValidEndDate').and.callFake(() => false);
    spyOn(component, 'showInvalidEndDateError');
  
    component.onDaySelect(mockDay);
  
    expect(component.showInvalidEndDateError).toHaveBeenCalledTimes(1);
  });

  it('should show invalid end date error if the saved date is invalid', () => {
    const testDate = moment('2023-08-28');
    component.selectedDay = testDate;
    component.selectedTime = '02:30 PM';
    component.startDate = new Date('2023-09-01'); 
  
    spyOn(component, 'isValidEndDate').and.callFake(() => false);
    spyOn(component, 'showInvalidEndDateError');
  
    component.afterDateSaved();
  
    expect(component.showInvalidEndDateError).toHaveBeenCalledTimes(1);
  });

});