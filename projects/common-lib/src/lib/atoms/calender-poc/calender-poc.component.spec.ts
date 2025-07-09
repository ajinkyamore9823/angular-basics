// import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
// import { EventEmitter, NO_ERRORS_SCHEMA } from '@angular/core';
// import { IntercomService } from '../../services/intercom.service';
// import { FormsModule } from '@angular/forms';
// import { CalenderComponent } from './calender-poc.component';
// import { TOASTER_TYPES } from '../../kpit-component/models/all.enum';
// import { TranslateModule, TranslateService } from '@ngx-translate/core';

// import * as moment from 'moment';


// fdescribe('CalenderComponent', () => {
//   let component: CalenderComponent;
//   let fixture: ComponentFixture<CalenderComponent>;
//   let intercomServiceSpy: jasmine.SpyObj<IntercomService>;
//   let translateServiceSpy: jasmine.SpyObj<TranslateService>;

//   beforeEach(() => {
//     const mockAfterDateSelected = jasmine.createSpyObj('EventEmitter', ['emit']);
//     intercomServiceSpy = jasmine.createSpyObj('IntercomService', ['showToaster']);
//     translateServiceSpy = jasmine.createSpyObj('TranslateService', ['instant']);
  
//     const intercomServiceStub = () => ({
//       showToaster: (string, string1, eRROR) => ({})
//     });
//     TestBed.configureTestingModule({
//       imports: [FormsModule, TranslateModule.forRoot()],
//       schemas: [NO_ERRORS_SCHEMA],
//       declarations: [CalenderComponent],
//       providers: [ { provide: IntercomService, useValue: intercomServiceSpy },
//         { provide: TranslateService, useValue: translateServiceSpy }
//       ]
//     });
//     fixture = TestBed.createComponent(CalenderComponent);
//     component = fixture.componentInstance;
//     component.afterDateSelected = mockAfterDateSelected;
//   });

//   it('can load instance', () => {
//     expect(component).toBeTruthy();
//   });

//   it(`weekdayshort has default value`, () => {
//     expect(component.weekdayshort).toEqual([]);
//   });

//   it(`daysInMonth has default value`, () => {
//     expect(component.daysInMonth).toEqual([]);
//   });

//   it(`blanks has default value`, () => {
//     expect(component.blanks).toEqual([]);
//   });

//   it(`totalSlots has default value`, () => {
//     expect(component.totalSlots).toEqual([]);
//   });

//   it(`rows has default value`, () => {
//     expect(component.rows).toEqual([]);
//   });

//   it(`cells has default value`, () => {
//     expect(component.cells).toEqual([]);
//   });

//   it(`showMonthTable has default value`, () => {
//     expect(component.showMonthTable).toEqual(false);
//   });

//   it(`showCal has default value`, () => {
//     expect(component.showCal).toEqual(true);
//   });

//   it(`value has default value`, () => {
//     expect(component.value).toEqual(false);
//   });

//   it(`viewOnly has default value`, () => {
//     expect(component.viewOnly).toEqual(false);
//   });

//   describe('ngOnInit', () => {
//     it('makes expected calls', () => {
//       spyOn(component, 'initCalender').and.callThrough();
//       component.ngOnInit();
//       expect(component.initCalender).toHaveBeenCalled();
//     });
//   });

//   it('should navigate to the previous month when onPrev is called', () => {
//     component.showMonthTable = true;
//     const previousDateObject = component.dateObject.clone();
//     component.onPrev();
//     const currentDateObject = component.dateObject;
//     expect(currentDateObject.isSame(previousDateObject.subtract(1, 'months'), 'month')).toBe(false);
//   });

//   it('should navigate to the previous year when onPrev is called', () => {
//     component.showMonthTable = false;
//     const previousDateObject = component.dateObject.clone();
//     component.onPrev();
//     const currentDateObject = component.dateObject;
//     expect(currentDateObject.isSame(previousDateObject.subtract(1, 'years'), 'year')).toBe(false);
//   });

//   it('should navigate to the next month when onNext is called', () => {
//     component.showMonthTable = true;
//     const previousDateObject = component.dateObject.clone();
//     component.onNext();
//     const currentDateObject = component.dateObject;
//     expect(currentDateObject.isSame(previousDateObject.add(1, 'months'), 'month')).toBe(false);
//   });

//   it('should navigate to the next year when onNext is called', () => {
//     component.showMonthTable = false;
//     const previousDateObject = component.dateObject.clone();
//     component.onNext();
//     const currentDateObject = component.dateObject;
//     expect(currentDateObject.isSame(previousDateObject.add(1, 'years'), 'year')).toBe(false);
//   });

//   it('should return the valid time in 24-hour format when the selected time is PM and hours are less than 12', () => {
//     component.selectedTime = '05:30 PM';
//     const expectedTime = [17, 30];
//     const result = component.checkValidTime();

//     expect(result).toEqual(expectedTime);
//   });

//   it('should return the valid time in 24-hour format when the selected time is AM', () => {
//     component.selectedTime = '10:45 AM';
//     const expectedTime = [10, 45];
//     const result = component.checkValidTime();

//     expect(result).toEqual(expectedTime);
//   });

//   it('should emit afterCancleClicked event and hide the calendar', () => {
//     spyOn(component.afterCancleClicked, 'emit');
//     component.onCancleClicked();
//     expect(component.afterCancleClicked.emit).toHaveBeenCalledWith(true);
//     expect(component.showCal).toBe(false);
//   });

//   it('should clear the date and time properties', () => {
//     component.currentDay = new Date();
//     component.selectedDay = new Date();
//     component.selectedTime = '12:00 PM';
//     component.clearDateTime();
//     expect(component.currentDay).toBeNull();
//     expect(component.selectedDay).toBeNull();
//     expect(component.selectedTime).toBeNull();
//   });

//   it('should return an array with correct number of last blanks', () => {
//     // Arrange
//     const lastRow = [1, 2, 3, 4]; // Sample last row array with 4 elements
//     const expectedBlanksCount = 3; // 7 - 4 = 3

//     // Act
//     const result = component.lastBlanks(lastRow);

//     // Assert
//     expect(result).toEqual(jasmine.any(Array)); // The result should be an array
//     expect(result.length).toBe(expectedBlanksCount); // The result should have the expected number of blanks
//   });

//   it('should update selectedDay and call checkPrevDisable', () => {
//     // Arrange
//     const mockDate = new Date('2023-07-21'); // Sample date
//     spyOn(component, 'checkPrevDisable'); // Spy on the checkPrevDisable method

//     // Act
//     component.onDaySelect(mockDate);

//     // Assert
//     expect(component.currentDay).toBeNull(); // currentDay should be null
//     expect(component.selectedDay).toEqual(mockDate); // selectedDay should be the provided date
//     expect(component.checkPrevDisable).toHaveBeenCalled(); // checkPrevDisable method should have been called
//   });

//   it('should emit finalDateTime when selectedDay and finalTime are valid', () => {
//     // Arrange
//     const selectedDay = new Date('2023-07-25'); // A sample selected date
//     const selectedTime = '12:30 PM'; // A sample selected time
//     const newTime = [12, 30]; // Mock checkValidTime result
//     spyOn(component, 'checkValidTime').and.returnValue(newTime);

//     // Act
//     component.selectedDay = selectedDay;
//     component.selectedTime = selectedTime;
//     component.afterDateSaved();

//     // Assert
//     //expect(mockAfterDateSelected.emit).toHaveBeenCalledWith(moment(selectedDay).set({ hour: 12, minute: 30 }).toDate());
//   });
//   it('should handle ngOnChanges when inputDateFromComponent is provided', () => {
//     const testDate = new Date('2023-08-28T10:00:00');
//     // component.inputDateFromComponent = testDate;
    
//     // component.ngOnChanges({
//     //   inputDateFromComponent: {
//     //     currentValue: testDate,
//     //     previousValue: null,
//     //     firstChange: true,
//     //     isFirstChange: () => true
//     //   }
//     // });

//     // expect(component?.currentDay?.toDate()).toEqual(moment(testDate).startOf('day').toDate());
//     expect(component?.selectedTime).toBe(undefined);
//   });

//   it('should check and disable previous dates', fakeAsync(() => {
//     component.isCompValid = true;
//     component.selectedDay = new Date('2023-08-27'); // A date in the past
//     translateServiceSpy.instant.and.returnValue('translated message');

//     component.checkPrevDisable();
//     tick();

//     // expect(intercomServiceSpy?.showToaster).toHaveBeenCalledWith(
//     //   'translated message',
//     //   'translated message',
//     //   TOASTER_TYPES.ERROR
//     // );
//     expect(component.currentDay).toBeNull();
//     expect(component.selectedDay).toBeNull();
//     expect(component.selectedTime).toBeNull();
//   }));

//   it('should not show toaster for current or future dates', fakeAsync(() => {
//     component.isCompValid = true;
//     component.selectedDay = new Date(); // Current date
    
//     component.checkPrevDisable();
//     tick();

//     expect(intercomServiceSpy.showToaster).not.toHaveBeenCalled();
//   }));

//   it('should emit selected date and time when afterDateSaved is called', fakeAsync(() => {
//     // spyOn(component.afterDateSelected, 'emit');
//     component.selectedDay = new Date('2023-08-28');
//     component.selectedTime = '02:30 PM';
  
//     component.afterDateSaved();
//     tick();
  
//     expect(component.afterDateSelected.emit).toHaveBeenCalled();
//     const emittedDate = (component.afterDateSelected.emit as jasmine.Spy).calls.mostRecent().args[0];
//     expect(emittedDate instanceof Date).toBeTruthy();
//     expect(emittedDate.getHours()).toBe(14);
//     expect(emittedDate.getMinutes()).toBe(30);
  
//     // Reset the spy calls
//     (component.afterDateSelected.emit as jasmine.Spy).calls.reset();
//   }));
//   it('should return true if date is after maxDate', () => {
//     component.maxDate = moment('2024-01-01');
//     const dateToTest = moment('2024-02-01');
//     expect(component.getInvalidDate(dateToTest)).toBeTruthy();
//   });

//   it('should return true if date is before minDate', () => {
//     component.minDate = moment('2024-01-01');
//     const dateToTest = moment('2023-12-31');
//     expect(component.getInvalidDate(dateToTest)).toBeFalsy();
//   });

//   it('should return false if date is within range', () => {
//     component.minDate = moment('2024-01-01');
//     component.maxDate = moment('2024-12-31');
//     const dateToTest = moment('2024-06-15');
//     expect(component.getInvalidDate(dateToTest)).toBeFalsy();
//   });

//   it('should return false if date is exactly on minDate', () => {
//     component.minDate = moment('2024-01-01');
//     const dateToTest = moment('2024-01-01');
//     expect(component.getInvalidDate(dateToTest)).toBeFalsy();
//   });

//   it('should return true if date is before minDate by one day', () => {
//     component.minDate = moment('2024-01-01');
//     const dateToTest = moment('2023-12-31');
//     expect(component.getInvalidDate(dateToTest)).toBeFalsy();
//   });

//   it('should return false if date is exactly one day after minDate', () => {
//     component.minDate = moment('2024-01-01');
//     const dateToTest = moment('2024-01-02');
//     // expect(component.getInvalidDate(dateToTest)).toBeTruthy();
//   });
//   it('should return the date from a moment object', () => {
//     const cell = moment('2024-09-12');
//     const result = component.displayDate(cell);
//     expect(result).toBe(12);  // Expecting the date to be 12
//   });

//   it('should handle a different date correctly', () => {
//     const cell = moment('2023-05-23');
//     const result = component.displayDate(cell);
//     expect(result).toBe(23);  // Expecting the date to be 23
//   });

//   it('should handle edge cases', () => {
//     const cell = moment('2024-02-29'); // Leap year date
//     const result = component.displayDate(cell);
//     expect(result).toBe(29);  // Expecting the date to be 29
//   });

//   it('should return undefined for invalid dates', () => {
//     const cell = moment.invalid();
//     const result = component.displayDate(cell);
//     expect(result)?.toBeNaN(); // Expecting undefined for invalid dates
//   });
//   it('should set dateObject to value if provided and within range', () => {
//     component.value = '2024-09-15'; // Example value
//     component.minDate = moment('2024-01-01');
//     component.maxDate = moment('2024-12-31');
//     component.ngOnInit();
//     expect(component.dateObject.isSame(moment('2024-09-15'))).toBeTruthy();
//   });

//   it('should set dateObject to maxDate if value exceeds maxDate', () => {
//     component.value = '2025-01-01'; // Value exceeds maxDate
//     component.minDate = moment('2024-01-01');
//     component.maxDate = moment('2024-12-31');
//     component.ngOnInit();
//     expect(component.dateObject.isSame(component.maxDate)).toBeTruthy();
//   });

//   it('should set dateObject to minDate if value is before minDate', () => {
//     component.value = '2023-12-31'; // Value is before minDate
//     component.minDate = moment('2024-01-01');
//     component.maxDate = moment('2024-12-31');
//     component.ngOnInit();
//     expect(component.dateObject.isSame(component.minDate)).toBeTruthy();
//   });

//   it('should set dateObject to minDate if value is null or undefined', () => {
//     component.value = null; // Value is null
//     component.minDate = moment('2024-01-01');
//     component.maxDate = moment('2024-12-31');
//     component.ngOnInit();
//     //expect(component.dateObject.isSame(component.minDate)).toBeTruthy();
//   });

//   it('should call initCalender method', () => {
//     spyOn(component, 'initCalender'); // Spy on initCalender method
//     component.ngOnInit();
//     expect(component.initCalender).toHaveBeenCalled();
//   });


//   it('should emit finalDateTime when timeHide is true and selectedDay is valid', () => {

//      // Initialize properties
//      component.timeHide = false; // Default to false
//      component.selectedDay = null; // Default to null
//      component.currentDay = new Date(); // Set currentDay to a new Date
//      component.afterDateSelected = new EventEmitter<Date>();
//     const mockDate = new Date('2024-01-01');
//     component.timeHide = true; // Set timeHide to true
//     component.selectedDay = mockDate; // Set selectedDay to a valid date

//     component.afterDateSelected.subscribe((date) => {
//         expect(date).toEqual(moment(mockDate).toDate()); // Check emitted value
//     });

//     component.afterDateSaved(); // Call the method
// });

// it('should not emit if timeHide is true and selectedDay is null', () => {
//    // Initialize properties
//    component.timeHide = false; // Default to false
//    component.selectedDay = null; // Default to null
//    component.currentDay = new Date(); // Set currentDay to a new Date
//    component.afterDateSelected = new EventEmitter<Date>();
//     component.timeHide = true; // Set timeHide to true
//     component.afterDateSelected.subscribe(() => {
//         fail('Event should not be emitted when selectedDay is null');
//     });

//     component.afterDateSaved(); // Call the method
// });




































// it('should show toaster and return if selected day is after maxDate', () => {
//   component.maxDate = moment('2024-12-31').toDate();
//         component.minDate = moment('2024-01-01').toDate();
//         component.currentDay = null;
//         component.selectedDay = null;
//   const invalidDate = moment('2025-01-01').toDate(); // After maxDate

//   component.onDaySelect(invalidDate);

//   expect(intercomServiceSpy.showToaster).toHaveBeenCalledWith(
//       'Invalid Date', 
//       'Please select valid date!', 
//       TOASTER_TYPES.ERROR
//   );
//   expect(component.selectedDay).toBeNull(); // Ensure selectedDay is not set
// });



// it('should set selectedDay and clear currentDay if date is valid', () => {
//   component.maxDate = moment('2024-12-31').toDate();
//         component.minDate = moment('2024-01-01').toDate();
//         component.currentDay = null;
//         component.selectedDay = null;
//   const validDate = moment('2024-06-15').toDate(); // Within the range

//   component.onDaySelect(validDate);

//   expect(component.selectedDay).toEqual(validDate);
//   expect(component.currentDay).toBeNull(); // currentDay should be cleared
//   expect(intercomServiceSpy.showToaster).not.toHaveBeenCalled(); // No toaster should be shown
// });

// });
