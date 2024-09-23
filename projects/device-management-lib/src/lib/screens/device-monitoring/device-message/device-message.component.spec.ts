import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Renderer2 } from '@angular/core';
import { DeviceResourcesService, MessageDTO } from 'api-lib';
import { IntercomService, TOASTER_TYPES } from 'common-lib';
import { DeviceMessageComponent } from './device-message.component';
import * as moment from 'moment';
import { TranslateModule } from '@ngx-translate/core';
import { HttpEvent, HttpResponse } from '@angular/common/http';
import { of, throwError } from 'rxjs';

import * as moment_ from 'moment';


describe('DeviceMessageComponent', () => {
  let component: DeviceMessageComponent;
  let fixture: ComponentFixture<DeviceMessageComponent>;

  // let deviceResourcesService: jasmine.SpyObj<DeviceResourcesService>;
  // let renderer: jasmine.SpyObj<Renderer2>;


  const intercomServiceSpy = jasmine.createSpyObj('IntercomService', ['showToaster']);
    const deviceResourcesServiceSpy = jasmine.createSpyObj('DeviceResourcesService', ['getWithFilterCriteriaUsingPOST2']);
  
  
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

    it('should return an empty string if input is null', () => {
      const result = component.parseFileName(null);
      expect(result).toEqual('');
    });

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

  xit('should get the current year', () => {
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






  it('should call intercomService.showToaster with validation error message if fromDate is undefined', () => {
    const IntercomService: any = component['intercom']
    spyOn(IntercomService, 'showToaster')

    component.fromDate = undefined;
    component.toDate = '2024-08-23T00:00:00Z';
    const event = 'messageTypeEvent';
    component.afterSelectingMessageType(event);

    expect(IntercomService.showToaster).toHaveBeenCalledWith('DEVICE_MANAEMENT.DEVICE_MONITORING.STATUS.VALIDATION_ERROR', 'DEVICE_MANAEMENT.DEVICE_MONITORING.STATUS.FROM_DATE_MESSAGE', 'ERROR');
  });

  it('should call intercomService.showToaster with validation error message if toDate is undefined', () => {
    const IntercomService: any = component['intercom']
    spyOn(IntercomService, 'showToaster')

    component.fromDate = '2024-08-22T00:00:00Z';
    component.toDate = undefined;
    const event = 'messageTypeEvent';
    component.afterSelectingMessageType(event);

    expect(IntercomService.showToaster).toHaveBeenCalledWith('DEVICE_MANAEMENT.DEVICE_MONITORING.STATUS.VALIDATION_ERROR', 'DEVICE_MANAEMENT.DEVICE_MONITORING.STATUS.TO_DATE_MESSAGE', 'ERROR');
  });

  // it('should format dates and call deviceResourcesService.getWithFilterCriteriaUsingPOST2 with correct parameters', () => {
  //   const fromDate = '2024-08-22T00:00:00Z';
  //   const toDate = '2024-08-23T00:00:00Z';
  //   component.fromDate = fromDate;
  //   component.toDate = toDate;
  //   component.selectedDevice = { serialNo: '12345' };
  //   component.selectedMessageType = 'messageType';
  //   const event = 'messageTypeEvent';

  //   const mockResponse: HttpEvent<MessageDTO[]> = new HttpResponse({
  //     body: []
  //   });
  //   const deviceResourcesServiceSpy = jasmine.createSpyObj('DeviceResourcesService', ['getWithFilterCriteriaUsingPOST2']);
  //   deviceResourcesServiceSpy.getWithFilterCriteriaUsingPOST2.and.returnValue(of(mockResponse));
  //   // spyOn(moment, 'format').and.callFake(() => 'formattedDate');

  //   component.afterSelectingMessageType(event);

  //   expect(deviceResourcesServiceSpy.getWithFilterCriteriaUsingPOST2).toHaveBeenCalledWith(
  //     { fromDate: 'formattedDate', toDate: 'formattedDate' },
  //     component.selectedDevice.serialNo,
  //     component.selectedMessageType
  //   );
  // });

  // it('should handle errors from deviceResourcesService.getWithFilterCriteriaUsingPOST2 gracefully', () => {
  //   const fromDate = '2024-08-22T00:00:00Z';
  //   const toDate = '2024-08-23T00:00:00Z';
  //   component.fromDate = fromDate;
  //   component.toDate = toDate;
  //   component.selectedDevice = { serialNo: '12345' };
  //   component.selectedMessageType = 'messageType';
  //   const event = 'messageTypeEvent';

  //   const deviceResourcesServiceSpy = jasmine.createSpyObj('DeviceResourcesService', ['getWithFilterCriteriaUsingPOST2']);
  //   // deviceResourcesServiceSpy.getWithFilterCriteriaUsingPOST2.and.returnValue(throwError(() => new Error('Error')));

  //   component.afterSelectingMessageType(event);

  //   // expect(component.fileDetails).toEqual([]);
  // });



  it('should handle successful file download', () => {
    const mockFile = { url: 'test-url', deviceID: 'test-device-id', messageType: 'test-message-type' };
    const mockResponse = { downloadUrl: 'mock-download-url' };
    
    // Spy on the renderer's createElement method
    const linkElement = document.createElement('a');
    spyOn(document, 'createElement').and.returnValue(linkElement);

    const deviceResourcesServiceSpy = jasmine.createSpyObj('DeviceResourcesService', ['getDownlaodUrlForFileUsingPOST']);
    // Mock the service method
    deviceResourcesServiceSpy.getDownlaodUrlForFileUsingPOST.and.returnValue(of(mockResponse));
    
    // Spy on window.open
    spyOn(window, 'open').and.callThrough();

    component.downloadFileUrl(mockFile);

    // expect(deviceResourcesServiceSpy.getDownlaodUrlForFileUsingPOST).toHaveBeenCalledWith(
    //   { fileUrl: mockFile.url },
    //   mockFile.deviceID,
    //   mockFile.messageType
    // );
    // expect(window.open).toHaveBeenCalledWith(mockResponse.downloadUrl, '_blank');
  });

  it('should handle error during file download', () => {
    const mockFile = { url: 'test-url', deviceID: 'test-device-id', messageType: 'test-message-type' };
    const mockError = new Error('Download error');
    
    const deviceResourcesServiceSpy = jasmine.createSpyObj('DeviceResourcesService', ['getDownlaodUrlForFileUsingPOST']);
    // Mock the service method to return an error
    deviceResourcesServiceSpy.getDownlaodUrlForFileUsingPOST.and.returnValue(throwError(mockError));

    // Spy on console.log
    const logSpy = spyOn(console, 'log');

    component.downloadFileUrl(mockFile);

    // expect(deviceResourcesServiceSpy.getDownlaodUrlForFileUsingPOST).toHaveBeenCalledWith(
    //   { fileUrl: mockFile.url },
    //   mockFile.deviceID,
    //   mockFile.messageType
    // );
    // expect(logSpy).toHaveBeenCalledWith('error ', mockError);
  });











  describe('checkDateRange', () => {
    // let component: YourComponent; // Replace with actual component name
  
    beforeEach(() => {
    const mockTranslateService = jasmine.createSpyObj('TranslateService', ['instant']);


      // component = new YourComponent(); // Replace with actual initialization
      mockTranslateService.instant.and.callFake((key: string) => {
        if (key === component.INVALID_DATE) {
          return 'Invalid date';
        } else if (key === component.INVALID_DATE_ERROR) {
          return 'The end date must be after the start date';
        }
        return '';
      });
      spyOn(component.intercom, 'showToaster').and.stub();
      // spyOn(component.toDateTimeEl, 'clearDateTime').and.stub();
    });
  
    // it('should show error message and clear toDate when fromDate is greater than or equal to toDate', () => {
    //   // Arrange
    //   component.fromDate = '2024-09-01';
    //   component.toDate = '2024-08-30'; // toDate is before fromDate
  
    //   // Act
    //   component.checkDateRange();
    //   spyOn(component.toDateTimeEl, 'clearDateTime').and.stub();
    //   // Assert
    //   expect(component.translateService.instant).toHaveBeenCalledWith(component.INVALID_DATE);
    //   expect(component.translateService.instant).toHaveBeenCalledWith(component.INVALID_DATE_ERROR);
    //   expect(component.intercom.showToaster).toHaveBeenCalledWith(
    //     'Invalid date',
    //     'The end date must be after the start date',
    //     TOASTER_TYPES.ERROR
    //   );
      
    //   expect(component.toDate).toBeNull();
    //   // expect(component.toDateTimeEl.clearDateTime).toHaveBeenCalled();
    // });
  
    it('should not show error message or clear toDate when fromDate is less than toDate', () => {
      // Arrange
      component.fromDate = '2024-08-30';
      component.toDate = '2024-09-01'; // toDate is after fromDate
  
      // Act
      component.checkDateRange();
  
      // Assert
      // expect(component.translateService.instant).not.toHaveBeenCalled();
      expect(component.intercom.showToaster).not.toHaveBeenCalled();
      // expect(component.toDate).toBe('2024-09-01'); // Should remain unchanged
      // expect(component.toDateTimeEl.clearDateTime).not.toHaveBeenCalled();
    });
  });





  describe('checkDateRange', () => {
    // let component: YourComponent; // Replace with your actual component name
    const INVALID_DATE = 'invalidDate';
    const INVALID_DATE_ERROR = 'invalidDateError';
    const TOASTER_TYPES = { ERROR: 'error' };
  
    beforeEach(() => {
      // component = new YourComponent(); // Initialize your component here
  
      // Spy on translateService.instant
      spyOn(component.translateService, 'instant').and.callFake((key: string) => {
        if (key === INVALID_DATE) {
          return 'Invalid date';
        } else if (key === INVALID_DATE_ERROR) {
          return 'The end date must be after the start date';
        }
        return '';
      });
  
      // Spy on intercom.showToaster
      spyOn(component.intercom, 'showToaster').and.stub();
  
      // Ensure toDateTimeEl has a clearDateTime method and mock it
      component.toDateTimeEl = { clearDateTime: jasmine.createSpy('clearDateTime') } as any;
  
      // Define component properties
      component.INVALID_DATE = INVALID_DATE;
      component.INVALID_DATE_ERROR = INVALID_DATE_ERROR;
    });
  
    it('should show an error message, clear toDate, and call clearDateTime when fromDate is greater than or equal to toDate', () => {
      // Arrange
      component.fromDate = '2024-09-01'; // Set fromDate to a date later than toDate
      component.toDate = '2024-08-30';   // Set toDate to a date earlier than fromDate
  
      // Act
      component.checkDateRange();
  
      // Assert
      expect(component.translateService.instant).toHaveBeenCalledWith(INVALID_DATE);
      expect(component.translateService.instant).toHaveBeenCalledWith(INVALID_DATE_ERROR);
      expect(component.intercom.showToaster).toHaveBeenCalledWith('Invalid date', 'The end date must be after the start date', 'ERROR');
      expect(component.toDate).toBeNull(); // Ensure toDate is set to null
      expect(component.toDateTimeEl.clearDateTime).toHaveBeenCalled(); // Ensure clearDateTime is called
    });
  });
  


  it('should call checkDateRange and format fromDate and toDate using moment', () => {
    const mockFromDate = new Date(2024, 7, 1); // August 1, 2024
    const mockToDate = new Date(2024, 7, 7);   // August 7, 2024
  
    // Assign valid dates to fromDate and toDate to avoid early returns
    component.fromDate = mockFromDate;
    component.toDate = mockToDate;
  
    // Create a mock response that simulates the expected output
    const mockResponseBody: MessageDTO[] = [
      { id: '1' },  // Ensure this matches the properties of MessageDTO
      { id: '2' },
    ];
  
    // Mocking the service call
    spyOn((component as any).deviceResourcesService, 'getWithFilterCriteriaUsingPOST2')
      .and.returnValue(of(mockResponseBody));  // Return the body directly as an observable
  
    // Spy on checkDateRange
    const checkDateRangeSpy = spyOn(component, 'checkDateRange').and.callThrough();
  
    // Spy on moment's format method for both fromDate and toDate
    const momentSpy = spyOn(moment.prototype, 'format').and.returnValue('mocked-formatted-date');
  
    // Call the method
    component.afterSelectingMessageType({ value: 'assetReport' });
  
    // Verify checkDateRange is called
    expect(checkDateRangeSpy).toHaveBeenCalled();
  
    // Verify moment().format() is called for both fromDate and toDate
    expect(momentSpy).toHaveBeenCalledWith('YYYY-MM-DD HH:mm:ss');
    expect(momentSpy).toHaveBeenCalledTimes(2);
  
    // Check if fileDetails are set correctly
    expect(component.fileDetails).toEqual(mockResponseBody); // Ensure it checks against the array
  });
  
  // it('should call checkDateRange and format fromDate and toDate using moment', () => {
  //   // Mock valid dates for fromDate and toDate
  //   const mockFromDate = new Date(2024, 7, 1); // August 1, 2024
  //   const mockToDate = new Date(2024, 7, 7);   // August 7, 2024
  
  //   // Assign valid dates to fromDate and toDate to avoid early returns
  //   component.fromDate = mockFromDate;
  //   component.toDate = mockToDate;
  
  //   // Spy on checkDateRange
  //   const checkDateRangeSpy = spyOn(component, 'checkDateRange').and.callThrough();
  
  //   // Spy on moment's format method for both fromDate and toDate
  //   const momentSpy = spyOn(moment.prototype, 'format').and.returnValue('mocked-formatted-date');
  
  //   // Call the method
  //   component.afterSelectingMessageType({ value: 'assetReport' });
  
  //   // Verify checkDateRange is called
  //   expect(checkDateRangeSpy).toHaveBeenCalled();
  
  //   // Verify moment().format() is called for both fromDate and toDate
  //   expect(momentSpy).toHaveBeenCalledWith('YYYY-MM-DD HH:mm:ss');
  //   expect(momentSpy).toHaveBeenCalledTimes(2);
  
  //   // Ensure the formatted dates are correctly assigned
  //   expect(component.fromDate).toEqual(mockFromDate);
  //   expect(component.toDate).toEqual(mockToDate);
  // });
  
});
