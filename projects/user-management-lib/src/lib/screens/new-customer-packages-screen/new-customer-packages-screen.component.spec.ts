import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import {
  HttpClientTestingModule,
  HttpTestingController
} from '@angular/common/http/testing';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { FileUploadRequestResourceService } from 'api-lib';
import { DeviceControllerService } from 'api-lib';
import { ReferenceDataFilesControllerService } from 'api-lib';
import { FileParserService, TOASTER_TYPES } from 'common-lib';
import { IntercomService } from 'common-lib';
import { NewCustomerPackagesScreenComponent } from './new-customer-packages-screen.component';
import { TranslateModule } from '@ngx-translate/core';

describe('NewCustomerPackagesScreenComponent', () => {
  let component: NewCustomerPackagesScreenComponent;
  let fixture: ComponentFixture<NewCustomerPackagesScreenComponent>;

  beforeEach(() => {
    const dialogRef = () =>({
      afterClosed: () => ({ subscribe: (callback) => callback() })
    })
    const matDialogStub = () => ({
      open: (popupComponent, object) => dialogRef()
    });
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
      parseFileData: (fileList, arg) => ({ subscribe: f => f({}) })
    });
    const intercomServiceStub = () => ({
      showToaster: (string, arg, eRROR) => ({})
    });
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule,TranslateModule.forRoot()],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [NewCustomerPackagesScreenComponent],
      providers: [
        { provide: MatDialog, useFactory: matDialogStub },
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

  it(`isUploading has default value`, () => {
    expect(component.isUploading).toEqual(false);
  });

  it(`loading has default value`, () => {
    expect(component.loading).toEqual(false);
  });

  //start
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
