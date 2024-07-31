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
    const matDialogStub = () => ({
      open: (popupComponent, object) => ({
        disableClose: {},
        close: () => ({}),
        afterClosed: () => ({ subscribe: f => f({}) })
      })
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

  // describe('onUploadClicked', () => {
  //   it('makes expected calls', () => {
  //     const matDialogStub: MatDialog = fixture.debugElement.injector.get(
  //       MatDialog
  //     );
  //     const fileParserServiceStub: FileParserService = fixture.debugElement.injector.get(
  //       FileParserService
  //     );
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(component, 'checkProps').and.callThrough();
  //     spyOn(component, 'getErrorKey').and.callThrough();
  //     spyOn(component, 'process').and.callThrough();
  //     spyOn(matDialogStub, 'open').and.callThrough();
  //     spyOn(fileParserServiceStub, 'parseFileData').and.callThrough();
  //     spyOn(intercomServiceStub, 'showToaster').and.callThrough();
  //     component.onUploadClicked();
  //     expect(component.checkProps).toHaveBeenCalled();
  //     expect(component.getErrorKey).toHaveBeenCalled();
  //     expect(component.process).toHaveBeenCalled();
  //     expect(matDialogStub.open).toHaveBeenCalled();
  //     expect(fileParserServiceStub.parseFileData).toHaveBeenCalled();
  //     expect(intercomServiceStub.showToaster).toHaveBeenCalled();
  //   });
  // });

  // describe('uploadPackage', () => {
  //   it('makes expected calls', () => {
  //     const httpTestingController = TestBed.get(HttpTestingController);
  //     const matDialogStub: MatDialog = fixture.debugElement.injector.get(
  //       MatDialog
  //     );
  //     const routerStub: Router = fixture.debugElement.injector.get(Router);
  //     const deviceControllerServiceStub: DeviceControllerService = fixture.debugElement.injector.get(
  //       DeviceControllerService
  //     );
  //     const referenceDataFilesControllerServiceStub: ReferenceDataFilesControllerService = fixture.debugElement.injector.get(
  //       ReferenceDataFilesControllerService
  //     );
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(matDialogStub, 'open').and.callThrough();
  //     spyOn(routerStub, 'navigateByUrl').and.callThrough();
  //     spyOn(
  //       deviceControllerServiceStub,
  //       'createFilelUpldRequestUsingPOST'
  //     ).and.callThrough();
  //     spyOn(
  //       referenceDataFilesControllerServiceStub,
  //       'uploadReferenceDataFileUsingPOST'
  //     ).and.callThrough();
  //     spyOn(
  //       referenceDataFilesControllerServiceStub,
  //       'dumpReferenceDataFileIntoDatabaseUsingPOST'
  //     ).and.callThrough();
  //     spyOn(intercomServiceStub, 'showToaster').and.callThrough();
  //     component.uploadPackage().subscribe(res => {
  //       expect(res).toEqual();
  //     });
  //     const req = httpTestingController.expectOne('HTTP_ROUTE_GOES_HERE');
  //     expect(req.request.method).toEqual('PUT');
  //     expect(matDialogStub.open).toHaveBeenCalled();
  //     expect(routerStub.navigateByUrl).toHaveBeenCalled();
  //     expect(
  //       deviceControllerServiceStub.createFilelUpldRequestUsingPOST
  //     ).toHaveBeenCalled();
  //     expect(
  //       referenceDataFilesControllerServiceStub.uploadReferenceDataFileUsingPOST
  //     ).toHaveBeenCalled();
  //     expect(
  //       referenceDataFilesControllerServiceStub.dumpReferenceDataFileIntoDatabaseUsingPOST
  //     ).toHaveBeenCalled();
  //     expect(intercomServiceStub.showToaster).toHaveBeenCalled();
  //     req.flush();
  //     httpTestingController.verify();
  //   });
  // });

  describe('goBack', () => {
    it('makes expected calls', () => {
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(routerStub, 'navigateByUrl').and.callThrough();
      component.goBack();
      expect(routerStub.navigateByUrl).toHaveBeenCalled();
    });
  });
});
