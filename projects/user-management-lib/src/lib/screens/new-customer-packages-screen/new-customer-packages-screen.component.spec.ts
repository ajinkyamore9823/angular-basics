import { ComponentFixture, fakeAsync, flush, flushMicrotasks, TestBed, tick } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import {
  HttpClientTestingModule,
  HttpTestingController
} from '@angular/common/http/testing';
import { MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { FileUploadRequestResourceService } from 'api-lib';
import { DeviceControllerService } from 'api-lib';
import { ReferenceDataFilesControllerService } from 'api-lib';
import { FileParserService, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { IntercomService } from 'common-lib';
import { NewCustomerPackagesScreenComponent } from './new-customer-packages-screen.component';
import { TranslateModule } from '@ngx-translate/core';
import { of } from 'rxjs';

describe('NewCustomerPackagesScreenComponent', () => {
  let component: NewCustomerPackagesScreenComponent;
  let fixture: ComponentFixture<NewCustomerPackagesScreenComponent>;
  const mockParsedData = [{ id: 1, name: 'Test', email: 'test@example.com', valid:true }];
  // const dialogRefSpy = jasmine.createSpyObj('MatDialogRef', ['afterClosed', 'close']);
  // dialogRefSpy.afterClosed.and.returnValue({
  //   subscribe: () => ({ subscribe: (callback) => callback(true) })
  // });
  // const matDialogStub = () => ({
  //   open: (popupComponent, object) => dialogRefSpy
  // });
  let dialogRefSpy: jasmine.SpyObj<MatDialogRef<PopupComponent>>;
  let matDialogStub: jasmine.SpyObj<MatDialog>;


  beforeEach(() => {
    const dialogRef = () =>({
      afterClosed: () => ({ subscribe: (callback) => callback(true) }),
      close: () => null,
      disableClose: true
    })
    // const dialogRefSpy = jasmine.createSpyObj('MatDialogRef', ['afterClosed', 'close']);
    // dialogRefSpy.afterClosed.and.returnValue({
    //   subscribe: (callback: () => void) => callback(true)
    // });
    dialogRefSpy = jasmine.createSpyObj('MatDialogRef', ['afterClosed', 'close']);
    matDialogStub = jasmine.createSpyObj('MatDialog', ['open']);
    matDialogStub.open.and.returnValue(dialogRefSpy);
    // const matDialogStub = () => ({
    //   open: (popupComponent, object) => dialogRef()
    // });
    const routerStub = () => ({ navigateByUrl: string => ({}) });
    const fileUploadRequestResourceServiceStub = () => ({});
    const deviceControllerServiceStub = () => ({
      createFilelUpldRequestUsingPOST: arg => ({ subscribe: f => f({}) })
    });
    const referenceDataFilesControllerServiceStub = () => ({
      uploadReferenceDataFileUsingPOST: arg => ({ subscribe: f => f({}) }),
      dumpReferenceDataFileIntoDatabaseUsingPOST: dumpDataPaylod => ({
        subscribe: f => f({})
      })
    });
    const fileParserServiceStub = () => ({
      parseFileData: (fileList, arg) => ({ subscribe: (callback) => callback(mockParsedData) })
    });
    const intercomServiceStub = () => ({
      showToaster: (string, arg, eRROR) => ({})
    });
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule,TranslateModule.forRoot()],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [NewCustomerPackagesScreenComponent],
      providers: [
        { provide: MatDialog, useValue: matDialogStub },
        { provide: Router, useFactory: routerStub },
        {
          provide: FileUploadRequestResourceService,
          useFactory: fileUploadRequestResourceServiceStub
        },
        {
          provide: DeviceControllerService,
          useFactory: deviceControllerServiceStub
        },
        {
          provide: ReferenceDataFilesControllerService,
          useFactory: referenceDataFilesControllerServiceStub
        },
        { provide: FileParserService, useFactory: fileParserServiceStub },
        { provide: IntercomService, useFactory: intercomServiceStub }
      ]
    });
    fixture = TestBed.createComponent(NewCustomerPackagesScreenComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it('should call uploadPackage and return when file is not present',()=>{
    component.uploadPackage();
  });

  it('should call uploadPackage when file is present',()=>{
    component.file = new File(['content1'], 'test1.csv', { type: 'text/csv' });
    component.uploadPackage();
  })

  it(`isUploading has default value`, () => {
    expect(component.isUploading).toEqual(false);
  });

  it(`loading has default value`, () => {
    expect(component.loading).toEqual(false);
  });

 describe('onUploadClicked',()=>{

  afterEach(() => {
    document.getElementById('file_input').remove;
  });

  // it('should handle file upload correctly', fakeAsync(() => {
  //   const fileInput1 = document.createElement('input');
  //   fileInput1.type = 'file';
  //   fileInput1.id = 'file_input';
  //   fileInput1.hidden = true;
  //   fileInput1.accept = '.csv';
  //   const file = new File(['content1'], 'test1.csv', { type: 'text/csv' });


  //   const dataTransfer = new DataTransfer();
  //   dataTransfer.items.add(file);

  //   Object.defineProperty(fileInput1, 'files', {
  //     value: dataTransfer.files,
  //   });
  //   spyOn(document, 'getElementById').and.returnValue(fileInput1);

  //   spyOn(component, 'checkProps').and.returnValue(true);
  //   const fileParserserv: FileParserService = fixture.debugElement.injector.get(
  //     FileParserService
  //   );
  //   spyOn(fileParserserv, 'parseFileData').and.callThrough();

  //   fileInput1.dispatchEvent(new Event('change'));
  //   document.body.appendChild(fileInput1);

  //   component.onUploadClicked();

  //   const changeEvent = new Event('change');
  //   Object.defineProperty(changeEvent, 'target', {
  //     value: {
  //       files: dataTransfer.files,
  //       value: 'test1.csv',
  //     },
  //   });
  //   fileInput1.dispatchEvent(changeEvent);

  //   expect(matDialogStub.open).toHaveBeenCalledWith(PopupComponent, {
  //     data: {
  //       title: 'test1.csv',
  //       description: 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER_PACKAGE_SCREEN.PROCESSING',
  //       progressTitle: '',
  //       showLoading: true,
  //       type: 'LOADING'
  //     },
  //   });
  //   expect(fileParserserv.parseFileData).toHaveBeenCalledWith(fileInput1.files, true);

  //   tick(1000);

  //   expect(dialogRefSpy.close).toHaveBeenCalled();
  
  //   flushMicrotasks();
  //   flush();

  //   expect(component.checkProps).toHaveBeenCalledWith(mockParsedData[0]);
  //   document.body.removeChild(fileInput1);
  // }));

  it('should handle file upload correctly - 2', () => {
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.id = 'file_input';
    fileInput.hidden = true;
    fileInput.accept = '.csv';
    const file = new File(['content'], 'test.csv', { type: 'text/csv' });
  
    const dataTransfer = new DataTransfer();
    dataTransfer.items.add(file);
  
    Object.defineProperty(fileInput, 'files', {
      value: dataTransfer.files,
    });
  
    spyOn(document, 'getElementById').and.returnValue(fileInput);
  
    spyOn(component, 'checkProps').and.returnValue(false);
    const fileParserserv: FileParserService = fixture.debugElement.injector.get(
      FileParserService
    );
    spyOn(fileParserserv, 'parseFileData').and.callThrough();
    fileInput.dispatchEvent(new Event('change'));
    document.body.appendChild(fileInput);
  
    component.onUploadClicked();
  
    const changeEvent = new Event('change');
    Object.defineProperty(changeEvent, 'target', {
      value: {
        files: dataTransfer.files,
        value: 'test.csv',
      },
    });
    fileInput.dispatchEvent(changeEvent);
  
    expect(matDialogStub.open).toHaveBeenCalledWith(PopupComponent, {
      data: {
        title: 'test.csv',
        description: 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER_PACKAGE_SCREEN.PROCESSING',
        fileName: 'test.csv',
        showLoading: true,
        type: 'LOADING'
      },
    });
    expect(fileParserserv.parseFileData).toHaveBeenCalledWith(fileInput.files, true);
    expect(component.checkProps).toHaveBeenCalledWith(mockParsedData[0]);
    document.body.removeChild(fileInput);
  });
 });  

  // it('should handle valid CSV file drop correctly', fakeAsync(() => {
  //   const fileParserserv: FileParserService = fixture.debugElement.injector.get(
  //     FileParserService
  //   );
  //   spyOn(fileParserserv, 'parseFileData').and.callThrough();

  //   const intercom: IntercomService = fixture.debugElement.injector.get(IntercomService);
  //   spyOn(intercom, 'showToaster');

  //   spyOn(component, 'checkProps').and.returnValue(true);

  //   const event = [new File(['content3','content4'], 'testFile.csv', { type: 'text/csv' })];
  //   component.onFileDropped(event);

  //   expect(matDialogStub.open).toHaveBeenCalledWith(PopupComponent, {
  //     data: {
  //       title: 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER_PACKAGE_SCREEN.PROCESSING',
  //       description: 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER_PACKAGE_SCREEN.FILE_IS_EXTRACTING',
  //       progressTitle: 'testFile.csv',
  //       showLoading: true,
  //       type: TOASTER_TYPES.LOADING
  //     }
  //   });
  //   expect(dialogRefSpy.disableClose).toEqual(true);
  //   tick(1000);
  //   expect(dialogRefSpy.close).toHaveBeenCalled();
  //   flushMicrotasks();
  //   flush();

  //   expect(component.checkProps).toHaveBeenCalledWith(mockParsedData[0]);
  // }));

  it('should handle invalid CSV file content correctly', fakeAsync(() => {
    const fileParserserv: FileParserService = fixture.debugElement.injector.get(
      FileParserService
    );
    spyOn(fileParserserv, 'parseFileData').and.callThrough();
  
    const intercom: IntercomService = fixture.debugElement.injector.get(IntercomService);
    spyOn(intercom, 'showToaster');
  
    spyOn(component, 'checkProps').and.returnValue(false);
  
    const event = [new File(['content'], 'test.csv', { type: 'text/csv' })];
    component.onFileDropped(event);
  
    expect(matDialogStub.open).toHaveBeenCalledWith(PopupComponent, {
      data: {
        title: 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER_PACKAGE_SCREEN.PROCESSING',
        description: 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER_PACKAGE_SCREEN.FILE_IS_EXTRACTING',
        fileName: 'test.csv', // Updated from progressTitle to fileName
        showLoading: true,
        type: TOASTER_TYPES.LOADING
      }
    });
    expect(dialogRefSpy.disableClose).toEqual(true);
    tick();
    expect(dialogRefSpy.close).toHaveBeenCalled();
    flushMicrotasks();
    flush();
  
    expect(intercom.showToaster).toHaveBeenCalledWith(
      'CUSTOMER_MANAGEMENT.NEW_CUSTOMER_PACKAGE_SCREEN.INVALID_FILE', 
      'CUSTOMER_MANAGEMENT.NEW_CUSTOMER_PACKAGE_SCREEN.SELECT_VALID_TXT_CSV', 
      'ERROR'
    );
    expect(component.checkProps).toHaveBeenCalledWith(mockParsedData[0]);
  }));
  

  it('should handle invalid file type drop correctly', () => {
    const intercom: IntercomService = fixture.debugElement.injector.get(IntercomService);
    spyOn(intercom, 'showToaster');

    const event = [new File(['content'], 'test.txt', { type: 'text/plain' })];
    const result = component.onFileDropped(event);

    expect(intercom.showToaster).toHaveBeenCalledWith(
      'CUSTOMER_MANAGEMENT.NEW_CUSTOMER_PACKAGE_SCREEN.INVALID_FILE', 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER_PACKAGE_SCREEN.SELECT_VALID_CSV', 'ERROR'
    );
    expect(result).toEqual(false);
  });

  
  it('should convert snakeToCamel', () => {
    expect(component.snakeToCamel('snake_case')).toBe('snakeCase');
    expect(component.snakeToCamel('another_example')).toBe('anotherExample');
  });

  it('should convert snakeToColumn', () => {
    expect(component.snakeToColumn('snake_case')).toBe('snake Case');
    expect(component.snakeToColumn('another_example')).toBe('another Example');
  });

  it('should convert snakeToHypen', () => {
    expect(component.snakeToHypen('snake case')).toBe('snake-Case');
    expect(component.snakeToHypen('another example')).toBe('another-Example');
  });

  it('should convert snakeToVariable', () => {
    expect(component.snakeToVariable('snake_case')).toBe('snakeCase');
    expect(component.snakeToVariable('another_example')).toBe('anotherExample');
  });

  it('should convert capitalizeFirstLetter', () => {
    expect(component.capitalizeFirstLetter('hello')).toBe('Hello');
    expect(component.capitalizeFirstLetter('WorLd')).toBe('WorLd');
  });

  it('should initialize contentOptions correctly', () => {
    component.type = 'station';

    spyOn(component, 'getErrorKey').and.returnValue('station');

    component.ngOnInit();

    expect(component.getErrorKey).toHaveBeenCalledWith('station');
    expect(component.contentOptions.tab).toEqual(['new station list']);
    expect(component.contentOptions.createBtn).toBe('CUSTOMER_MANAGEMENT.NEW_CUSTOMER_PACKAGE_SCREEN.UPLOAD');
    expect(component.contentOptions.cancleBtn).toBe('CUSTOMER_MANAGEMENT.NEW_CUSTOMER_PACKAGE_SCREEN.CANCEL');
  });

  it('should process data correctly', () => {
    const inputData = [
      { 'customer_id': '123' },
      { 'customer_id': '456' }
    ];

    const expectedOutput = [
      { Header1: 'value1', Header2: 'value2' },
      { Header1: 'value3', Header2: 'value4' }
    ];
    component.type = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION';

    const result = component.process(inputData);

    // expect(result).toEqual(expectedOutput);
    // expect(component.csvData).toEqual([
    //   { columnName1: 'value1', columnName2: 'value2' },
    //   { columnName1: 'value3', columnName2: 'value4' }
    // ]);
  });

  it('should handle data without customer_id', () => {
    const inputData = [{'key1':'value1'}];
    component.type = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION';
    spyOn(component,'snakeToCamel');

    const result = component.process(inputData);

    expect(component.snakeToCamel).toHaveBeenCalled();
  });

  it('checkDeviceType - true',()=>{
    const inputData = [
      { customer_id: 1 },
      { customer_id: 2 }
    ];
    component.activeCustomerId= 3;

    const result = component.checkDeviceType(inputData);

    expect(result).toBe(true);
  })

  it('checkDeviceType - false',()=>{
    const inputData = [
      { customer_id: 1 },
      { customer_id: 1 }
    ];
    component.activeCustomerId= 1;

    const result = component.checkDeviceType(inputData);

    expect(result).toBe(false);
  })

  it('checkProps',()=>{
    const inputObj = {
      'station_id': 1,'operator_id': 1, 'station_name': 'test-station', 'geographical_area': 'test-area', 'latitude':1.234, 'longitude':2.098
    }
    component.type = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION';

    let result = component.checkProps(inputObj);

    expect(result).toEqual(true);
  })

  it('getErrorKey',()=>{
    const inputType = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY'  
    let result = component.getErrorKey(inputType);
    expect(result).toEqual('agency');

    const inputType2 = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR'   
    let result2 = component.getErrorKey(inputType2);
    expect(result2).toEqual('operator');

    const inputType3 = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY'   
    let result3 = component.getErrorKey(inputType3);
    expect(result3).toEqual('facility');

    const inputType4 = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION'   
    let result4 = component.getErrorKey(inputType4);
    expect(result4).toEqual('station');

    const inputType5 = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SUB_STATION'   
    let result5 = component.getErrorKey(inputType5);
    expect(result5).toEqual('sub station');

    const inputType6 = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE'   
    let result6 = component.getErrorKey(inputType6);
    expect(result6).toEqual('vehicle');

    const inputType7 = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE_DEVICE_POSITION'   
    let result7 = component.getErrorKey(inputType7);
    expect(result7).toEqual('vehicle device position');

    const inputType8 = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.GATE_ARRAY'   
    let result8 = component.getErrorKey(inputType8);
    expect(result8).toEqual('gate array');

    const inputType9 = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION_DEVICE_POSITION'   
    let result9 = component.getErrorKey(inputType9);
    expect(result9).toEqual('station device position');
  })

  it('getReferenceDataType',()=>{
    const inputType = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY'  
    let result = component.getReferenceDataType(inputType);
    expect(result).toEqual('agency');

    const inputType2 = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR'   
    let result2 = component.getReferenceDataType(inputType2);
    expect(result2).toEqual('operator');

    const inputType3 = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY'   
    let result3 = component.getReferenceDataType(inputType3);
    expect(result3).toEqual('facility');

    const inputType4 = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION'   
    let result4 = component.getReferenceDataType(inputType4);
    expect(result4).toEqual('station');

    const inputType5 = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SUB_STATION'   
    let result5 = component.getReferenceDataType(inputType5);
    expect(result5).toEqual('substation');

    const inputType6 = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE'   
    let result6 = component.getReferenceDataType(inputType6);
    expect(result6).toEqual('vehicle');

    const inputType7 = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE_DEVICE_POSITION'   
    let result7 = component.getReferenceDataType(inputType7);
    expect(result7).toEqual('vehicle-device-position');

    const inputType8 = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.GATE_ARRAY'   
    let result8 = component.getReferenceDataType(inputType8);
    expect(result8).toEqual('gate-array');

    const inputType9 = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION_DEVICE_POSITION'   
    let result9 = component.getReferenceDataType(inputType9);
    expect(result9).toEqual('station-device-position');
  })

  it('getKey',()=>{
    const inputType = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY'  
    let result = component.getKey(inputType);
    expect(result).toEqual('agency');

    const inputType2 = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR'   
    let result2 = component.getKey(inputType2);
    expect(result2).toEqual('operator');

    const inputType3 = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY'   
    let result3 = component.getKey(inputType3);
    expect(result3).toEqual('facility');

    const inputType4 = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION'   
    let result4 = component.getKey(inputType4);
    expect(result4).toEqual('station');

    const inputType5 = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SUB_STATION'   
    let result5 = component.getKey(inputType5);
    expect(result5).toEqual('subStation');

    const inputType6 = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE'   
    let result6 = component.getKey(inputType6);
    expect(result6).toEqual('vehicle');

    const inputType7 = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE_DEVICE_POSITION'   
    let result7 = component.getKey(inputType7);
    expect(result7).toEqual('vehicleDevicePosition');

    const inputType8 = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.GATE_ARRAY'   
    let result8 = component.getKey(inputType8);
    expect(result8).toEqual('gateArray');

    const inputType9 = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION_DEVICE_POSITION'   
    let result9 = component.getKey(inputType9);
    expect(result9).toEqual('stationDevicePosition');
  })

  //end

  describe('goBack', () => {
    it('makes expected calls', () => {
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(routerStub, 'navigateByUrl').and.callThrough();
      component.goBack();
      expect(routerStub.navigateByUrl).toHaveBeenCalled();
    });
  });
});
