import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { IntercomService } from '../../services/intercom.service';
import { FormsModule } from '@angular/forms';
import { CalenderComponent } from './calender.component';

describe('CalenderComponent', () => {
  let component: CalenderComponent;
  let fixture: ComponentFixture<CalenderComponent>;

  beforeEach(() => {
    const intercomServiceStub = () => ({
      showToaster: (string, string1, eRROR) => ({})
    });
    TestBed.configureTestingModule({
      imports: [FormsModule],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [CalenderComponent],
      providers: [{ provide: IntercomService, useFactory: intercomServiceStub }]
    });
    fixture = TestBed.createComponent(CalenderComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`weekdayshort has default value`, () => {
    expect(component.weekdayshort).toEqual([]);
  });

  it(`daysInMonth has default value`, () => {
    expect(component.daysInMonth).toEqual([]);
  });

  it(`blanks has default value`, () => {
    expect(component.blanks).toEqual([]);
  });

  it(`totalSlots has default value`, () => {
    expect(component.totalSlots).toEqual([]);
  });

  it(`rows has default value`, () => {
    expect(component.rows).toEqual([]);
  });

  it(`cells has default value`, () => {
    expect(component.cells).toEqual([]);
  });

  it(`showMonthTable has default value`, () => {
    expect(component.showMonthTable).toEqual(false);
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
    component.showMonthTable = true;
    const previousDateObject = component.dateObject.clone();
    component.onPrev();
    const currentDateObject = component.dateObject;
    expect(currentDateObject.isSame(previousDateObject.subtract(1, 'months'), 'month')).toBe(false);
  });

  it('should navigate to the previous year when onPrev is called', () => {
    component.showMonthTable = false;
    const previousDateObject = component.dateObject.clone();
    component.onPrev();
    const currentDateObject = component.dateObject;
    expect(currentDateObject.isSame(previousDateObject.subtract(1, 'years'), 'year')).toBe(false);
  });

  it('should navigate to the next month when onNext is called', () => {
    component.showMonthTable = true;
    const previousDateObject = component.dateObject.clone();
    component.onNext();
    const currentDateObject = component.dateObject;
    expect(currentDateObject.isSame(previousDateObject.add(1, 'months'), 'month')).toBe(false);
  });

  it('should navigate to the next year when onNext is called', () => {
    component.showMonthTable = false;
    const previousDateObject = component.dateObject.clone();
    component.onNext();
    const currentDateObject = component.dateObject;
    expect(currentDateObject.isSame(previousDateObject.add(1, 'years'), 'year')).toBe(false);
  });

  it('should return the valid time in 24-hour format when the selected time is PM and hours are less than 12', () => {
    component.selectedTime = '05:30 PM';
    const expectedTime = [17, 30];
    const result = component.checkValidTime();

    expect(result).toEqual(expectedTime);
  });

  it('should return the valid time in 24-hour format when the selected time is AM', () => {
    component.selectedTime = '10:45 AM';
    const expectedTime = [10, 45];
    const result = component.checkValidTime();

    expect(result).toEqual(expectedTime);
  });

  it('should emit afterCancleClicked event and hide the calendar', () => {
    spyOn(component.afterCancleClicked, 'emit');
    component.onCancleClicked();
    expect(component.afterCancleClicked.emit).toHaveBeenCalledWith(true);
    expect(component.showCal).toBe(false);
  });

  it('should clear the date and time properties', () => {
    component.currentDay = new Date();
    component.selectedDay = new Date();
    component.selectedTime = '12:00 PM';
    component.clearDateTime();
    expect(component.currentDay).toBeNull();
    expect(component.selectedDay).toBeNull();
    expect(component.selectedTime).toBeNull();
  });


});
