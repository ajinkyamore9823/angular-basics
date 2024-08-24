import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Renderer2 } from '@angular/core';
import { DeviceResourcesService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { DeviceMessageComponent } from './device-message.component';
import * as moment from 'moment';
import { TranslateModule } from '@ngx-translate/core';

describe('DeviceMessageComponent', () => {
  let component: DeviceMessageComponent;
  let fixture: ComponentFixture<DeviceMessageComponent>;
  
  
  beforeEach(() => {
        const renderer2Stub = () => ({
      createElement: string => ({ setAttribute: () => ({}) })
    });
    const deviceResourcesServiceStub = () => ({
      getWithFilterCriteriaUsingPOST2: (
        object,
        serialNo,
        selectedMessageType
      ) => ({ subscribe: f => f({}) }),
      getDownlaodUrlForFileUsingPOST: (downloadReq, deviceID, messageType) => ({
        subscribe: f => f({})
      })
    });
    const intercomServiceStub = () => ({
      showToaster: (string, string1, eRROR) => ({}),
      getPersist: string => ({})
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [DeviceMessageComponent],
      imports:[TranslateModule.forRoot()],
      providers: [
        { provide: Renderer2, useFactory: renderer2Stub },
        {
          provide: DeviceResourcesService,
          useFactory: deviceResourcesServiceStub
        },
        { provide: IntercomService, useFactory: intercomServiceStub }
      ]
    });
    fixture = TestBed.createComponent(DeviceMessageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.destroy();
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`showDeviceMessage has default value`, () => {
    expect(component.showDeviceMessage).toEqual(true);
  });

  it(`showC has default value`, () => {
    expect(component.showC).toEqual(false);
  });

  it(`displayedColumns has default value`, () => {
    expect(component.displayedColumns).toEqual([
      `calendar`,
      `fileName`,
      `download`
    ]);
  });

  // it(`messageTypeOptions has default value`, () => {
  //   expect(component.messageTypeOptions).toEqual([, ,]);
  // });

  it(`defaultMessageType has default value`, () => {
    expect(component.defaultMessageType).toEqual(`DEVICE_MANAEMENT.DEVICE_MONITORING.STATUS.APPLICATION_LOGS`);
  });

  it(`selectedMessageType has default value`, () => {
    expect(component.selectedMessageType).toEqual(`applicationlogs`);
  });

  it(`fileDetails has default value`, () => {
    expect(component.fileDetails).toEqual([]);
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
    expect(component.showCal).toEqual(false);
  });

  it(`value has default value`, () => {
    expect(component.value).toEqual(false);
  });

  it(`viewOnly has default value`, () => {
    expect(component.viewOnly).toEqual(false);
  });

  it(`isCompValid has default value`, () => {
    expect(component.isCompValid).toEqual(false);
  });

  it(`showCal2 has default value`, () => {
    expect(component.showCal2).toEqual(false);
  });

  // describe('checkDateRange', () => {
  //   it('makes expected calls', () => {
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(intercomServiceStub, 'showToaster').and.callThrough();
  //     component.checkDateRange();
  //     expect(intercomServiceStub.showToaster).toHaveBeenCalled();
  //   });
  // });

  describe('ngOnInit', () => {
    it('makes expected calls', () => {
      const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
        IntercomService
      );
      spyOn(intercomServiceStub, 'getPersist').and.callThrough();
      component.ngOnInit();
      expect(intercomServiceStub.getPersist).toHaveBeenCalled();
    });
  });

  describe('parseFileName', () => {
    it('should return an empty string if input is undefined', () => {
      const result = component.parseFileName(undefined);
      expect(result).toEqual('');
    });

    // it('should return an empty string if input is null', () => {
    //   const result = component.parseFileName(null);
    //   expect(result).toEqual('');
    // });

  });

  describe('downloadFile', () => {
    it('should call downloadFileUrl for a valid file URL', () => {
      const file = { url: 'https://example.com/file.txt', deviceID: 1, messageType: 'string' };
      spyOn(component, 'downloadFileUrl');
      component.downloadFile(file);

      expect(component.downloadFileUrl).toHaveBeenCalledWith(file);
    });

    // it('should not call downloadFileUrl if file URL is undefined', () => {
    //   const file = { url: undefined };
    //   spyOn(component, 'downloadFileUrl');

    //   component.downloadFile(file);

    //   expect(component.downloadFileUrl).not.toHaveBeenCalled();
    // });

    // it('should not call downloadFileUrl if file URL is null', () => {
    //   const file = { url: null };
    //   spyOn(component, 'downloadFileUrl');

    //   component.downloadFile(file);

    //   expect(component.downloadFileUrl).not.toHaveBeenCalled();
    // });

    // it('should not call downloadFileUrl if file object is undefined', () => {
    //   const file = undefined;
    //   spyOn(component, 'downloadFileUrl');

    //   component.downloadFile(file);

    //   expect(component.downloadFileUrl).not.toHaveBeenCalled();
    // });

    // it('should not call downloadFileUrl if file object is null', () => {
    //   const file = null;
    //   spyOn(component, 'downloadFileUrl');

    //   component.downloadFile(file);

    //   expect(component.downloadFileUrl).not.toHaveBeenCalled();
    // });

    //  Add more test cases as needed for different scenarios
  });

  describe('lastBlanks', () => {
    it('should return an array with 7 elements when lastRow is empty', () => {
      const lastRow = [];
      const result = component.lastBlanks(lastRow);
      expect(result.length).toEqual(7);
    });

    it('should return an array with the correct number of elements when lastRow has elements', () => {
      const lastRow = [1, 2, 3];
      const result = component.lastBlanks(lastRow);
      expect(result.length).toEqual(4); // 7 - 3 = 4
    });

  });

  describe('showCalender', () => {
    it('should set showCal to true when initially false', () => {
      component.showCal = false;
      component.showCal2 = true;

      component.showCalender();

      expect(component.showCal).toBe(true);
      expect(component.showCal2).toBe(false);
    });

  });

  describe('afterDateSelected', () => {
    it('should set fromDate to the selected date', () => {
      const selectedDate = '2023-01-01';

      component.afterDateSelected(selectedDate);

      expect(component.fromDate).toEqual(selectedDate);
    });

    it('should set fromDate to undefined when date is undefined', () => {
      const selectedDate = undefined;

      component.afterDateSelected(selectedDate);

      expect(component.fromDate).toBeUndefined();
    });
  });

  describe('showCalender2', () => {
    it('should set showCal2 to true when initially false', () => {
      component.showCal2 = false;
      component.showCal = true;

      component.showCalender2();

      expect(component.showCal2).toBe(true);
      expect(component.showCal).toBe(false);
    });
  });

  describe('afterDateSelected2', () => {
    it('should set toDate to the selected date and call checkDateRange', () => {
      const selectedDate = '2023-01-01';
      spyOn(component, 'checkDateRange');

      component.afterDateSelected2(selectedDate);

      expect(component.toDate).toEqual(selectedDate);
      expect(component.checkDateRange).toHaveBeenCalled();
    });
  });

  describe('setMessageType', () => {
    it('should set selectedMessageType when event is defined and has a value', () => {
      const event = { value: 'testMessageType' };

      component.setMessageType(event);

      expect(component.selectedMessageType).toEqual(event.value);
    });
  });

  it('should get the first day of the month', () => {
    // Set a specific date for testing
    const testDate = moment('2023-01-15');

    // Set the dateObject in the component to the test date
    component.dateObject = testDate;

    // Call the firstDayOfMonth method
    const firstDayOfMonth = component.firstDayOfMonth();

    // Assert that the result is the correct day of the week (0 for Sunday, 1 for Monday, etc.)
    expect(firstDayOfMonth).toBe(testDate.startOf('month').day());
  });

  it('should get the current year', () => {
    // Set a specific year for testing
    const testYear = 2023;

    // Set the dateObject in the component to a date in the test year
    component.dateObject = moment(`${testYear}-01-15`);

    // Call the year method
    const year = component.year();

    // Assert that the result is the correct year
    expect(year).toBe(testYear.toString());
  });

  it('should get the current month', () => {
    // Set a specific month for testing
    const testMonth = 'January';

    // Set the dateObject in the component to a date in the test month
    component.dateObject = moment('2023-01-15');

    // Call the month method
    const month = component.month();

    // Assert that the result is the correct month
    expect(month).toBe(testMonth);
  });

    
});
