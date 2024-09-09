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
  let toDateTimeElMock: jasmine.SpyObj<any>;

 // Helper function to set the dateObject
 function setDateObject(date: string) {
  component.dateObject = moment(date);
  fixture.detectChanges();
}

  beforeEach(async () => {
    const intercomSpy = jasmine.createSpyObj('IntercomService', ['showToaster', 'getPersist']);
    const deviceResourcesSpy = jasmine.createSpyObj('DeviceResourcesService', ['getDownlaodUrlForFileUsingPOST']);
    const rendererSpy = jasmine.createSpyObj('Renderer2', ['createElement']);
    mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster', 'getPersist']);
    toDateTimeElMock = jasmine.createSpyObj('ElementRef', ['clearDateTime']);

    // Mock ElementRef to use our mock
    const elementRefMock = {
      nativeElement: toDateTimeElMock
    };

    await TestBed.configureTestingModule({
      declarations: [DeviceMessageComponent],
      providers: [
        { provide: IntercomService, useValue: intercomSpy },
        { provide: DeviceResourcesService, useValue: deviceResourcesSpy },
        //{ provide: Renderer2, useValue: rendererSpy },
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
    component.toDateTimeEl = elementRefMock as any;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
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
    
  
  xit('should handle error gracefully when download fails', () => {
    const file = { url: 'http://example.com/file', deviceID: '123', messageType: 'type1' };
    spyOn(component['deviceResourcesService'], 'getDownlaodUrlForFileUsingPOST').and.returnValue(throwError('Error fetching download URL'));
    spyOn(console, 'error');

    component.downloadFileUrl(file);
    
    expect(console.error).toHaveBeenCalledWith('Error occurred while fetching download URL', 'Error fetching download URL');
  });

 


it('should return the correct first day of the month', () => {
  setDateObject('2024-08-15'); // A date in August 2024

  const firstDayOfMonth = component.firstDayOfMonth();
  console.log('First day of the month:', firstDayOfMonth); // Debugging line

  // Assuming you expect Thursday (August 1, 2024 is a Thursday)
  // Thursday is typically the 4th day if Sunday is 0, so adjust accordingly
  expect(firstDayOfMonth).toBe(4); // Index for Thursday
});

it('should return the correct year', () => {
  setDateObject('2024-08-15'); // A date in August 2024

  const year = component.year();
  expect(year).toBe('2024');
});

it('should return the correct month name', () => {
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

xit('should handle URL with multiple slashes', () => {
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
})

describe('downloadFile', () => {
  it('should call downloadFileUrl with valid file object', () => {
    spyOn(component, 'downloadFileUrl');
    const file = { url: 'http://example.com/file.pdf', deviceID: '123', messageType: 'type' };

    component.downloadFile(file);

    expect(component.downloadFileUrl).toHaveBeenCalledWith(file);
  });

  it('should not call downloadFileUrl with invalid file object', () => {
    spyOn(component, 'downloadFileUrl');
    const file = { url: null, deviceID: '123', messageType: 'type' };

    component.downloadFile(file);

    expect(component.downloadFileUrl).not.toHaveBeenCalled();
  });

  it('should not call downloadFileUrl if file is null', () => {
    spyOn(component, 'downloadFileUrl');
    
    component.downloadFile(null as any);

    expect(component.downloadFileUrl).not.toHaveBeenCalled();
  });

  
  
  
});

describe('lastBlanks', () => {
  it('should return an array of length 7 when lastRow is empty', () => {
    const result = component.lastBlanks([]);
    expect(result.length).toBe(7);
  });

  xit('should return an array of length 6 when lastRow has 1 item', () => {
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

xit('should show an error and clear toDate when fromDate is greater than or equal to toDate', () => {
  // Arrange
  component.fromDate = '2024-09-10T00:00:00Z';
  component.toDate = '2024-09-09T00:00:00Z';

  // Act
  component.checkDateRange();

  // Assert
  expect(mockIntercomService.showToaster).toHaveBeenCalledWith(
    'Invalid Date',
    'Invalid Date Range!\n Please select a valid to date!',
    TOASTER_TYPES.ERROR
  );
  expect(component.toDate).toBeNull();
  //expect(toDateTimeElMock.clearDateTime).toHaveBeenCalled();
});

it('should not show an error or clear toDate when fromDate is less than toDate', () => {
  // Arrange
  component.fromDate = '2024-09-08T00:00:00Z';
  component.toDate = '2024-09-09T00:00:00Z';

  // Act
  component.checkDateRange();

  // Assert
  expect(mockIntercomService.showToaster).not.toHaveBeenCalled();
  expect(component.toDate).toBe('2024-09-09T00:00:00Z');
  //expect(toDateTimeElMock.clearDateTime).not.toHaveBeenCalled();
});


});
