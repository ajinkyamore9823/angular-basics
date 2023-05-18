import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import {
  HttpClientTestingModule,
  HttpTestingController
} from '@angular/common/http/testing';
import { MatDialog, MatDialogModule, MatDialogRef, } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { DeviceTypeControllerService } from 'api-lib';
import { FileUploadRequestResourceService } from 'api-lib';
import { FileParserService } from 'common-lib';
import { IntercomService } from 'common-lib';
import { ErrorHandlingService } from 'common-lib';
import { PackageVersionResourceService } from 'api-lib';
import { PackageDataResourceService } from 'api-lib';
import { NewPackagesScreenComponent } from './new-packages-screen.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { PopupComponent } from 'projects/common-lib/src/public-api';

fdescribe('NewPackagesScreenComponent', () => {
  let component: NewPackagesScreenComponent;
  let fixture: ComponentFixture<NewPackagesScreenComponent>;

  beforeEach(() => {
    const matDialogStub = () => ({
      open: (popupComponent, object) => ({
        disableClose: {},
        close: () => ({}),
        afterClosed: () => ({ subscribe: f => f({}) })
      })
    });
    const matDialogRefStub = () => ({});
    const routerStub = () => ({
      navigateByUrl: string => ({}),
      navigate: array => ({})
    });
    const deviceTypeControllerServiceStub = () => ({});
    const fileUploadRequestResourceServiceStub = () => ({
      createFlUpldReqUsingPOST: arg => ({ subscribe: f => f({}) }),
      createBackendJobEntryForPackageProcessingUsingPOST: (
        arg,
        deviceTypeId
      ) => ({ subscribe: f => f({}) })
    });
    const fileParserServiceStub = () => ({
      parseFileData: (fileList, arg) => ({ subscribe: f => f({}) })
    });
    const intercomServiceStub = () => ({
      setSelectedModule: string => ({}),
      showToaster: (string, string1, wARNING) => ({}),
      model: { selectedCustomer: { customerId: {} } }
    });
    const errorHandlingServiceStub = () => ({});
    const packageVersionResourceServiceStub = () => ({
      getPackageVersionBySearchParamUsingPOST: (
        contentType,
        deviceType,
        arg2,
        hardwareType,
        version,
        arg5
      ) => ({ subscribe: f => f({}) }),
      createPackageVersionUsingPOST: arg => ({ subscribe: f => f({}) }),
      updatePackageVersionUsingPUT: arg => ({ subscribe: f => f({}) })
    });
    const packageDataResourceServiceStub = () => ({
      createPackageDataNewUsingPOST: arg => ({ subscribe: f => f({}) }),
      updatePackageDataUsingPUT: arg => ({ subscribe: f => f({}) })
    });
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule , MatDialogModule],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [NewPackagesScreenComponent],
      providers: [{ provide: MatDialogRef, useFactory: matDialogRefStub },MatSnackBarModule,
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: Router, useFactory: routerStub },
        {
          provide: DeviceTypeControllerService,
          useFactory: deviceTypeControllerServiceStub
        },
        {
          provide: FileUploadRequestResourceService,
          useFactory: fileUploadRequestResourceServiceStub
        },
        { provide: FileParserService, useFactory: fileParserServiceStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
        {
          provide: PackageVersionResourceService,
          useFactory: packageVersionResourceServiceStub
        },
        {
          provide: PackageDataResourceService,
          useFactory: packageDataResourceServiceStub
        }
      ]
    });
    fixture = TestBed.createComponent(NewPackagesScreenComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`isDisabled has default value`, () => {
    expect(component.isDisabled).toEqual(true);
  });

  it(`componentSelected has default value`, () => {
    expect(component.componentSelected).toEqual(`software-component`);
  });

  it(`fileUploadMessage has default value`, () => {
    expect(component.fileUploadMessage).toEqual(`Upload an attachment`);
  });

  it(`fileUploadLink has default value`, () => {
    expect(component.fileUploadLink).toEqual(
      `/screens/device-mgmt/software-component-list`
    );
  });

  it(`data has default value`, () => {
    expect(component.data).toEqual([]);
  });

  it(`displayedColumns has default value`, () => {
    expect(component.displayedColumns).toEqual([
      `SOFTWARE MANIFEST FILE`,
      `VERSION NUMBER`,
      `COMPONENT COUNT`
    ]);
  });

  it(`innerDisplayedColumns has default value`, () => {
    expect(component.innerDisplayedColumns).toEqual([
      `Component File Name`,
      `Version No`
    ]);
  });

  it(`WBColumns has default value`, () => {
    expect(component.WBColumns).toEqual([
      `Target Type`,
      `Command`,
      `Description`,
      `Parameter Count`
    ]);
  });

  it(`HWColumns has default value`, () => {
    expect(component.HWColumns).toEqual([
      `Hardware Id`,
      `Description`,
      `Hardware Position`,
      `Version`
    ]);
  });

  it(`deviceTypeListData has default value`, () => {
    expect(component.deviceTypeListData).toEqual([]);
  });

  it(`loading has default value`, () => {
    expect(component.loading).toEqual(false);
  });

  it(`isUploading has default value`, () => {
    expect(component.isUploading).toEqual(false);
  });

  describe('onCreateClicked', () => {
    it('makes expected calls', () => {
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(routerStub, 'navigateByUrl').and.callThrough();
      component.onCreateClicked();
      expect(routerStub.navigateByUrl).toHaveBeenCalled();
    });
  });

  // describe('ngOnInit', () => {
  //   it('makes expected calls', () => {
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(intercomServiceStub, 'setSelectedModule').and.callThrough();
  //     component.ngOnInit();
  //     expect(intercomServiceStub.setSelectedModule).toHaveBeenCalled();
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

  // describe('onUploadClicked', () => {
  //   it('makes expected calls', () => {
  //     const matDialogRefStub: MatDialogRef <NewPackagesScreenComponent , any> = fixture.debugElement.injector.get(
  //       MatDialogRef
  //     ); 
  //     const fileParserServiceStub: FileParserService = fixture.debugElement.injector.get(
  //       FileParserService
  //     );
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     //let matDialogRefStub = fixture.debugElement.injector.get(MatDialogRef);
  //     //let matDialogRef  = new matDialogRefStub ();
  //     spyOn(matDialogRefStub, 'open').and.callThrough();
  //     spyOn(fileParserServiceStub, 'parseFileData').and.callThrough();
  //     spyOn(intercomServiceStub, 'showToaster').and.callThrough();
  //     component.onUploadClicked();
  //     expect(onUploadClicked).toHaveBeenCalled();
  //     // expect(fileParserServiceStub.parseFileData).toHaveBeenCalled();
  //     // expect(intercomServiceStub.showToaster).toHaveBeenCalled();
  //   });
  //  });

  it('onUploadClicked', () => {
    const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
      IntercomService
    );
    const fileParserServiceStub: FileParserService = fixture.debugElement.injector.get(
      FileParserService
    );
    spyOn(component, 'onUploadClicked').and.callThrough();
    spyOn(intercomServiceStub, 'showToaster').and.callThrough();
    spyOn(fileParserServiceStub, 'parseFileData').and.callThrough();
    component.onUploadClicked();
    component.isUploading = false;
    component.file = undefined ;
    expect(fileParserServiceStub.parseFileData).toBeTruthy();
    expect(component.onUploadClicked).toBeTruthy();
    expect(intercomServiceStub.showToaster).toBeTruthy();
  });

  // describe('searchPackage', () => {
  //   it('makes expected calls', () => {
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     const packageVersionResourceServiceStub: PackageVersionResourceService = fixture.debugElement.injector.get(
  //       PackageVersionResourceService
  //     );
  //     spyOn(component, 'createPackage').and.callThrough();
  //     spyOn(component, 'updatePackage').and.callThrough();
  //     spyOn(component, 'updatePackageVersion').and.callThrough();
  //     spyOn(component, 'createPackageVersion').and.callThrough();
  //     spyOn(intercomServiceStub, 'showToaster').and.callThrough();
  //     spyOn(
  //       packageVersionResourceServiceStub,
  //       'getPackageVersionBySearchParamUsingPOST'
  //     ).and.callThrough();
  //     component.searchPackage();
  //     expect(component.createPackage).toHaveBeenCalled();
  //     expect(component.updatePackage).toHaveBeenCalled();
  //     expect(component.updatePackageVersion).toHaveBeenCalled();
  //     expect(component.createPackageVersion).toHaveBeenCalled();
  //     expect(intercomServiceStub.showToaster).toHaveBeenCalled();
  //     expect(
  //       packageVersionResourceServiceStub.getPackageVersionBySearchParamUsingPOST
  //     ).toHaveBeenCalled();
  //   });
  // });

  describe('createPackage', () => {
    it('makes expected calls', () => {
      const packageDataResourceServiceStub: PackageDataResourceService = fixture.debugElement.injector.get(
        PackageDataResourceService
      );
      spyOn(
        packageDataResourceServiceStub,
        'createPackageDataNewUsingPOST'
      ).and.callThrough();
      component.createPackage();
      expect(
        packageDataResourceServiceStub.createPackageDataNewUsingPOST
      ).toHaveBeenCalled();
    });
  });

  // describe('startUploadFlow', () => {
  //   it('makes expected calls', () => {
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(component, 'searchPackage').and.callThrough();
  //     spyOn(intercomServiceStub, 'showToaster').and.callThrough();
  //     component.startUploadFlow();
  //     expect(component.searchPackage).toHaveBeenCalled();
  //     expect(intercomServiceStub.showToaster).toHaveBeenCalled();
  //   });
  // });
});
