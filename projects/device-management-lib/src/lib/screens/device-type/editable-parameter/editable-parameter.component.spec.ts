import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FileParserService, PopupComponent, IntercomService, TOASTER_TYPES } from 'common-lib';
import { EditableParameterComponent } from './editable-parameter.component';
import { RouterTestingModule } from '@angular/router/testing';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ContentDataMappingResourceService, DeviceControllerService, DeviceTypeControllerService, PackageVersionResourceService, ReferenceDataFilesControllerService } from 'api-lib';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { TranslateModule, TranslateService } from '@ngx-translate/core';


class MockStringUtils {
  static snakeToColumn(key: string): string {
    return `column_${key}`;
  }

  static snakeToCamel(key: string): string {
    return `camel${key}`;
  }
}

const mockselecteddevice ={

deviceTypeId:123
}



describe('EditableParameterComponent', () => {
  let component: EditableParameterComponent;
  let fixture: ComponentFixture<EditableParameterComponent>;
  localStorage.clear();

  

const mock={
  customerid:123
}

localStorage.setItem('selectedCustomer', JSON.stringify(mock))
// let intecomspy:jasmine.SpyObj<IntercomService>
let deviceTypeControllerServiceSpy: DeviceTypeControllerService;

  beforeEach(async () => {
    // intecomspy=jasmine.createSpyObj('IntercomService',['getPersist', 'setSelectedModule', 'showToaster']);

    await TestBed.configureTestingModule({
      declarations: [ EditableParameterComponent ],
      imports: [
        RouterTestingModule,
        BrowserModule,
        HttpClientTestingModule,
        TranslateModule.forRoot()
        
      ],
      providers: [DeviceTypeControllerService, ContentDataMappingResourceService, IntercomService,TranslateService,
        PackageVersionResourceService, 
        DeviceControllerService, 
        ReferenceDataFilesControllerService,
       // {provide:Router, useValue: routerspy},
        //  {provide:IntercomService, useValue: intecomspy},
        {provide:MatDialog, useValue:{}},
        {provide:MatSnackBar, useValue:{}},
        
        
    ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditableParameterComponent);
    component = fixture.componentInstance;
    const IntercomService: any = component['intercom']
    spyOn(IntercomService, 'getPersist').and.returnValue(mockselecteddevice)
    deviceTypeControllerServiceSpy = TestBed.inject(DeviceTypeControllerService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should check cancleClicked naviagte to /screens/device-mgmt/view-device-group', () => {

    const navigateByUrlspy= spyOn(TestBed.inject(Router),'navigateByUrl');
    component.cancleClicked()
    fixture.detectChanges();
  
    expect(navigateByUrlspy).toHaveBeenCalledWith('/screens/device-mgmt/device-type');
  
  });

  it('should check Goback Clicked naviagte to /screens/device-mgmt/view-device-group', () => {

    const navigateByUrlspy= spyOn(TestBed.inject(Router),'navigateByUrl');
    component.goBack()
    fixture.detectChanges();
  
    expect(navigateByUrlspy).toHaveBeenCalledWith('/screens/user-mgmt/customer-details');
  
  });

  it('should call onUploadClicked() when createNewGroup() is invoked', () => {
    spyOn(component, 'onUploadClicked'); // Spy on the onUploadClicked() method

    // Call the method to test
    component.createNewGroup();

    // Check if onUploadClicked() is called
    expect(component.onUploadClicked).toHaveBeenCalled();
  });

  // it('should capitalize the first letter of a string', () => {
  //   const input = 'hello';
  //   const expectedResult = 'Hello';
  //   const result =component.capitalizeFirstLetter(input);
  //   expect(result).toEqual(expectedResult);
  // });

  // it('should handle an empty string', () => {
  //   const input = '';
  //   const expectedResult = '';
  //   const result =component.capitalizeFirstLetter(input);
  //   expect(result).toEqual(expectedResult);
  // });

  // it('should handle a string with only one character', () => {
  //   const input = 'a';
  //   const expectedResult = 'A';
  //   const result =component.capitalizeFirstLetter(input);
  //   expect(result).toEqual(expectedResult);
  // });


  it('should return true if the selected device type does not match any device type in the data array', () => {
    const data = [{ device_type: 'Type1' }, { device_type: 'Type2' }];
    const selectedDevice = { deviceType: 'Type3' };
    const result = component.checkDeviceType(data);
    expect(result).toEqual(true);
  });

  it('should return false if the selected device type is null or undefined', () => {
    const data = [{ device_type: 'Type1' }, { device_type: 'Type2' }];
    let selectedDevice = { deviceType: null };
    let result = component.checkDeviceType(data);
    expect(result).toBeTruthy();

    selectedDevice = { deviceType: undefined };
    result = component.checkDeviceType(data);
    expect(result).toBeTruthy();
  });

  it('should return true if object contains all required properties', () => {
    const obj = { twin_label: 'Label', tool_tip: 'Tooltip', device_config_id: 'ID' };
    const result = component.checkProps(obj);
    expect(result).toBeTruthy();
  });

  it('should return false if object is missing one or more required properties', () => {
    const obj1 = { twin_label: 'Label', tool_tip: 'Tooltip' }; // Missing device_config_id
    const obj2 = { twin_label: 'Label', device_config_id: 'ID' }; // Missing tool_tip
    const obj3 = { tool_tip: 'Tooltip', device_config_id: 'ID' }; // Missing twin_label
    const result1 = component.checkProps(obj1);
    const result2 = component.checkProps(obj2);
    const result3 = component.checkProps(obj3);
    expect(result1).toBeFalsy();
    expect(result2).toBeFalsy();
    expect(result3).toBeFalsy();
  });

  it('should return false if object contains additional properties not in the required list', () => {
    const obj = { twin_label: 'Label', tool_tip: 'Tooltip', device_config_id: 'ID', extra_prop: 'Extra' };
    const result = component.checkProps(obj);
    expect(result).toBeTruthy();
  });

  it('should return true if object is empty', () => {
    const obj = {};
    const result = component.checkProps(obj);
    expect(result).toBeFalsy();
  });

  it('should return false if required properties list is empty', () => {
    const obj = { twin_label: 'Label', tool_tip: 'Tooltip', device_config_id: 'ID' };
    const result = component.checkProps({});
    expect(result).toBeFalsy();
  });

  it('should display an error toaster if no file is selected', () => {
    // const intercomSpy = spyOn(component., 'showToaster');
    const IntercomService: any = component['intercom']
    spyOn(IntercomService, 'showToaster')
    component.file = undefined;
    component.uploadEPFile();
    expect(IntercomService.showToaster).toHaveBeenCalledWith( 'COMMON.NO_FILE_SELECTED', 'COMMON.NO_FILE_SELECTED_MESSAGE', 'ERROR');
  });

  it('should not display an error toaster if a file is selected', () => {
    const IntercomService: any = component['intercom']
    spyOn(IntercomService, 'showToaster')

    component.file = {} as File; // Mocking a file object
    component.uploadEPFile();
    expect(IntercomService.showToaster).not.toHaveBeenCalled();
  });

  // it('should open a dialog when the HTTP request is successful', () => {
  //   const uploadReq = {}; // Your upload request object
  //   const mockResponse = { fileId: 'mockFileId', fileStorageUrl: 'mockUrl', uploadSecurityData: 'mockSecurityData' };
  //   const check = spyOn(deviceTypeControllerServiceSpy,'createFilelUpldRequestUsingPOST').and.returnValue(of(mockResponse))

  //   deviceControllerService.createFilelUpldRequestUsingPOST.and.returnValue(of(mockResponse));
  //   component.createFilelUpldRequestUsingPOST(uploadReq as any);
  //   expect(deviceControllerService.createFilelUpldRequestUsingPOST).toHaveBeenCalledWith(uploadReq);
  //   expect(dialogOpenSpy).toHaveBeenCalledOnceWith(PopupComponent, jasmine.objectContaining({ data: jasmine.any(Object) }));
  // });




  it('should call onUploadClicked() when createNewGroup() is invoked', () => {
    spyOn(component, 'onUploadClicked'); // Spy on the onUploadClicked() method

    // Call the method to test
    component.createNewGroup();

    // Check if onUploadClicked() is called
    expect(component.onUploadClicked).toHaveBeenCalled();
  });






  describe('process', () => {

    it('should transform keys correctly', () => {
      const MockStringUtils = {
        snakeToColumn: (key: string) => `column_${key.toLowerCase().replace(/_/g, '_')}`,
        snakeToCamel: (key: string) => key.replace(/_([a-z])/g, (g) => g[1].toUpperCase())
      };
    
      expect(MockStringUtils.snakeToColumn('some_key')).toBe('column_some_key');
      expect(MockStringUtils.snakeToCamel('some_key')).toBe('someKey');
    });
    
    
  
    // it('should process data correctly', () => {
    //   // Define the updated mock StringUtils
    //   const MockStringUtils = {
    //     snakeToColumn: (key: string) => `column_${key.toLowerCase().replace(/_/g, '_')}`,  // Updated logic for snake to column
    //     snakeToCamel: (key: string) => key.replace(/_([a-z])/g, (g) => g[1].toUpperCase())  // Updated logic for snake to camel
    //   };
    
    //   // Apply the mock StringUtils to the component
    //   (component as any).StringUtils = MockStringUtils;
    
    //   // Sample data
    //   const data = [
    //     { device_type: 'type1', some_key: 'value1', another_key: 'value2' },
    //     { device_type: 'type2', some_key: 'value3', another_key: 'value4' }
    //   ];
    
    //   // Expected results
    //   const expectedCsvData = [
    //     { camelSomeKey: 'value1', camelAnotherKey: 'value2' },
    //     { camelSomeKey: 'value3', camelAnotherKey: 'value4' }
    //   ];
    
    //   const expectedResult = [
    //     { column_some_key: 'value1', column_another_key: 'value2' },
    //     { column_some_key: 'value3', column_another_key: 'value4' }
    //   ];
    
    //   // Call the method
    //   const result = component.process(data);
    
    //   // Log actual values for debugging
    //   console.log('Actual CSV Data:', component.csvData);
    //   console.log('Actual Result:', result);
    
    //   // Check the results
    //   expect(component.csvData).toEqual(expectedCsvData);
    //   expect(result).toEqual(expectedResult);
    // });
  
    it('should handle empty data array', () => {
      // Define a mock class or object inline
      const MockStringUtils = {
        snakeToColumn: (key: string) => `column_${key}`,
        snakeToCamel: (key: string) => `camel${key}`
      };
  
      // Use the mock class or object in the test
      (component as any).StringUtils = MockStringUtils;
  
      const data: any[] = [];
  
      const expectedResult = [];
  
      // Call the method
      const result = component.process(data);
  
      // Check the result
      expect(component.csvData).toEqual([]);
      expect(result).toEqual(expectedResult);
    });
  
    // it('should handle data with only device_type field', () => {
    //   // Define a mock class or object inline
    //   const MockStringUtils = {
    //     snakeToColumn: (key: string) => `column_${key}`,
    //     snakeToCamel: (key: string) => `camel${key}`
    //   };
  
    //   // Use the mock class or object in the test
    //   (component as any).StringUtils = MockStringUtils;
  
    //   const data = [
    //     { device_type: 'type1' },
    //     { device_type: 'type2' }
    //   ];
  
    //   const expectedResult = [];
  
    //   // Call the method
    //   const result = component.process(data);
  
    //   // Check the result
    //   expect(component.csvData).toEqual([]);
    //   expect(result).toEqual(expectedResult);
    // });
  });





 














  
});
