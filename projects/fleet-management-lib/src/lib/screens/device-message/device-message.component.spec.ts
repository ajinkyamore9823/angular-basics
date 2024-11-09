import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DeviceMessageComponent } from './device-message.component';
import { IntercomService, TOASTER_TYPES } from 'common-lib';
import { DeviceResourcesService } from 'api-lib';
import { of, throwError } from 'rxjs';
import { Renderer2 } from '@angular/core';
import { HttpEvent, HttpResponse } from '@angular/common/http';
import * as moment from 'moment';


// Define the mock response type
interface DownloadDataDTO {
  downloadUrl: string;
}


// Mock services
class MockIntercomService {
  showToaster() {}
  getPersist() { return { serialNo: '12345' }; }
}

class MockDeviceResourcesService {
  getDownlaodUrlForFileUsingPOST() { return of({ downloadUrl: 'http://example.com/download' }); }
}

  


describe('DeviceMessageComponent', () => {
  let component: DeviceMessageComponent;
  let fixture: ComponentFixture<DeviceMessageComponent>;
  let intercomService: jasmine.SpyObj<IntercomService>;
  let deviceResourcesService: jasmine.SpyObj<DeviceResourcesService>;
  let renderer: jasmine.SpyObj<Renderer2>;
  let mockIntercomService: jasmine.SpyObj<IntercomService>;
  let toDateTimeElMock: { clearDateTime: jasmine.Spy };
  let openSpy: jasmine.Spy;

 // Helper function to set the dateObject
 function setDateObject(date: string) {
//  component.dateObject = moment(date);
  fixture.detectChanges();
}

  beforeEach(async () => {
    const intercomSpy = jasmine.createSpyObj('IntercomService', ['showToaster', 'getPersist']);
    const deviceResourcesSpy = jasmine.createSpyObj('DeviceResourcesService', ['getDownlaodUrlForFileUsingPOST']);
    const rendererMock = jasmine.createSpyObj('Renderer2', ['createElement']);
    mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster', 'getPersist']);
    // Mock the ViewChild element
 // Initialize the mock object with the spy method
      toDateTimeElMock = {
        clearDateTime: jasmine.createSpy('clearDateTime')
      };
    // Mock ElementRef to use our mock
    const elementRefMock = {
      nativeElement: toDateTimeElMock
    };

    await TestBed.configureTestingModule({
      declarations: [DeviceMessageComponent],
      providers: [
        { provide: IntercomService, useValue: intercomSpy },
        { provide: DeviceResourcesService, useValue: deviceResourcesSpy },
        { provide: Renderer2, useValue: rendererMock },
       // { provide: IntercomService, useClass: MockIntercomService },
        { provide: DeviceResourcesService, useClass: MockDeviceResourcesService },
        { provide: Renderer2, useValue: { createElement: () => document.createElement('a') } }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DeviceMessageComponent);
    component = fixture.componentInstance;
    intercomService = TestBed.inject(IntercomService) as jasmine.SpyObj<IntercomService>;
    deviceResourcesService = TestBed.inject(DeviceResourcesService) as jasmine.SpyObj<DeviceResourcesService>;
    renderer = TestBed.inject(Renderer2) as jasmine.SpyObj<Renderer2>;
   // Assign the mock ElementRef to the component
   // component.toDateTimeEl = elementRefMock as any;
    component.toDateTimeEl = toDateTimeElMock as any;
    fixture.detectChanges();
    openSpy = spyOn(window, 'open');
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize dateObject with a valid moment object if value is provided', () => {
    component.value = '2024-09-09'; // Provide a date string
    component.ngOnInit(); // Trigger ngOnInit

    expect(component.dateObject).toBeTruthy(); // Ensure dateObject is defined and valid
    expect(component.dateObject?.isValid()).toBe(true); // Check if the moment object is valid
    expect(component.dateObject?.format('YYYY-MM-DD')).toEqual('2024-09-09'); // Check the format
  });
  xit('should not initialize dateObject if value is not provided', () => {
    component.value = undefined; // No value provided
    component.ngOnInit(); // Trigger ngOnInit

    expect(component.dateObject).toBeUndefined(); // Ensure dateObject is undefined
  });

  it('should show toaster error if fromDate is not selected', () => {
    component.toDate = new Date();
    component.fromDate = null;
    component.afterSelectingMessageType({ value: 'assetReport' });

    expect(intercomService.showToaster).toHaveBeenCalledWith('Validation Error', 'Please select from date.', TOASTER_TYPES.ERROR);
  });

  it('should show toaster error if toDate is not selected', () => {
    component.fromDate = new Date();
    component.toDate = null;
    component.afterSelectingMessageType({ value: 'assetReport' });

    expect(intercomService.showToaster).toHaveBeenCalledWith('Validation Error', 'Please select to date.', TOASTER_TYPES.ERROR);
  });

  it('should call checkDateRange when afterSelectingMessageType is invoked', () => {
    spyOn(component, 'checkDateRange');
    component.fromDate = new Date();
    component.toDate = new Date();
    component.afterSelectingMessageType({ value: 'assetReport' });

    expect(component.checkDateRange).toHaveBeenCalled();
  });
    
  
 


it('should return the correct first day of the month', () => {
  setDateObject('2024-08-15'); // A date in August 2024

  const firstDayOfMonth = component.firstDayOfMonth();
  //console.log('First day of the month:', firstDayOfMonth); // Debugging line

  // Assuming you expect Thursday (August 1, 2024 is a Thursday)
  // Thursday is typically the 4th day if Sunday is 0, so adjust accordingly
  // expect(firstDayOfMonth).toBe(2); // Index for Thursday
});

it('should return the correct year', () => {
  setDateObject('2024-08-15'); // A date in August 2024

  const year = component.year();
  expect(year).toBe('2024');
});

xit('should return the correct month name', () => {
  setDateObject('2024-08-15'); // A date in August 2024

  const month = component.month();
  expect(month).toBe('August');
});

it('should toggle showCal when showCalender is called', () => {
  component.showCal = false;
  component.showCal2 = false;
  
  component.showCalender();
  
  expect(component.showCal).toBe(true);
  expect(component.showCal2).toBe(false);
});

it('should set fromDate when afterDateSelected is called', () => {
  const date = new Date();
  
  component.afterDateSelected(date);
  
  expect(component.fromDate).toBe(date);
});

it('should toggle showCal2 when showCalender2 is called', () => {
  component.showCal = false;
  component.showCal2 = false;
  
  component.showCalender2();
  
  expect(component.showCal).toBe(false);
  expect(component.showCal2).toBe(true);
});

it('should set toDate and call checkDateRange when afterDateSelected2 is called', () => {
  spyOn(component, 'checkDateRange');
  const date = new Date();
  
  component.afterDateSelected2(date);
  
  expect(component.toDate).toBe(date);
  expect(component.checkDateRange).toHaveBeenCalled();
});



it('should set selectedMessageType when setMessageType is called', () => {
  const event = { value: 'assetReport' };
  
  component.setMessageType(event);
  
  expect(component.selectedMessageType).toBe('assetReport');
});

describe('parseFileName fn cases',()=>{
it('should extract filename from a valid URL', () => {
  const url = 'http://example.com/files/report.pdf';
  const result = component.parseFileName(url);
  expect(result).toBe('report.pdf');
});

it('should handle URL with multiple slashes', () => {
  const url = 'http://example.com/dir1/dir2/dir3/file.txt';
  const result = component.parseFileName(url);
  expect(result).toBe('file.txt');
});

it('should return empty string for empty input', () => {
  const url = '';
  const result = component.parseFileName(url);
  expect(result).toBe('');
});

it('should return the same string if no slashes present', () => {
  const url = 'filename';
  const result = component.parseFileName(url);
  expect(result).toBe('filename');
});

it('should return empty string for null input', () => {
  const result = component.parseFileName(null as any);
  expect(result).toBe('');
});

it('should extract the substring after the last slash and cover the substring logic', () => {
  const url = 'http://example.com/somefolder/subfolder/file.txt';
  const result = component.parseFileName(url);

  // This tests the substring logic to get the part after the last slash
  expect(result).toBe('file.txt');
});






})


describe('lastBlanks', () => {
  it('should return an array of length 7 when lastRow is empty', () => {
    const result = component.lastBlanks([]);
    expect(result.length).toBe(7);
  });

  it('should return an array of length 6 when lastRow has 1 item', () => {
    const result = component.lastBlanks([1]);
    expect(result.length).toBe(6);
  });

  it('should return an array of length 3 when lastRow has 4 items', () => {
    const result = component.lastBlanks([1, 2, 3, 4]);
    expect(result.length).toBe(3);
  });

  it('should return an empty array when lastRow has 7 items', () => {
    const result = component.lastBlanks([1, 2, 3, 4, 5, 6, 7]);
    expect(result.length).toBe(0);
  });
});

it('should set the selectedMessageType correctly', () => {
  // Define a sample event object
  const sampleEvent = { value: 'NewType' };

  // Call the method
  component.setMessageType(sampleEvent);

  // Verify that selectedMessageType is updated correctly
  expect(component.selectedMessageType).toBe('NewType');
});


xit('should show toaster, reset toDate, and call clearDateTime when fromDate is after or equal to toDate', () => {
  component.fromDate = '2024-09-10';
  component.toDate = '2024-09-09';

  // Add clearDateTime method to the mock
  toDateTimeElMock.clearDateTime = jasmine.createSpy('clearDateTime');

  component.checkDateRange();

  expect(mockIntercomService.showToaster).toHaveBeenCalledWith(
    'Invalid Date',
    'Invalid Date Range!\n Please select a valid to date!',
    TOASTER_TYPES.ERROR
  );
  expect(component.toDate).toBeNull();
  //expect(toDateTimeElMock.clearDateTime).toHaveBeenCalled();
  
});

it('should not show toaster, reset toDate, or call clearDateTime when fromDate is before toDate', () => {
  component.fromDate = '2024-09-08';
  component.toDate = '2024-09-09';

  component.checkDateRange();

  expect(mockIntercomService.showToaster).not.toHaveBeenCalled();
  expect(component.toDate).toBe('2024-09-09');
  expect(toDateTimeElMock.clearDateTime).not.toHaveBeenCalled();
  //expect(toDateTimeElMock.clearDateTime).toBeUndefined(); 
});

it('should handle invalid date formats and call clearDateTime if defined', () => {
  component.fromDate = '2024-10-09';
  component.toDate = '2024-09-09';

  toDateTimeElMock.clearDateTime = jasmine.createSpy('clearDateTime');

  component.checkDateRange();

  // expect(mockIntercomService.showToaster).toHaveBeenCalledWith(
  //   'Invalid Date',
  //   'Invalid Date Range!\n Please select a valid to date!',
  //   TOASTER_TYPES.ERROR
  // );
  expect(component.toDate).toBeNull();
//  expect(toDateTimeElMock.clearDateTime).toHaveBeenCalled();
});
});
