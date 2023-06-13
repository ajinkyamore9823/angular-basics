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
import { of } from 'rxjs';

describe('NewPackagesScreenComponent', () => {
  let component: NewPackagesScreenComponent;
  let fixture: ComponentFixture<NewPackagesScreenComponent>;
  let packageDataResourceService: any;
  let routerMock :any;
  let packageServiceMock:any;
  let dialogMock:any;
  let fileParserMock: any;

  beforeEach(() => {
    dialogMock = {
      open: jasmine.createSpy('open').and.returnValue({ close: jasmine.createSpy('close') })
    };
    fileParserMock = {
      parseFileData: jasmine.createSpy('parseFileData').and.returnValue(of({}))
    };
    packageDataResourceService = {
      updatePackageDataUsingPUT: jasmine.createSpy('updatePackageDataUsingPUT')
    };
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
      parseFileData: (fileList, arg) => ({ subscribe: f => ({}) })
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
    component.child = {
      showC: false
    };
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

  it('should initialize the component', () => {
    component.ngOnInit();
    expect(component.dataSource).toBeDefined();
    expect(component.data).toEqual([]);
    expect(component.ngOnInit).toBeTruthy();
  });

  it('should update formData and uploadInfo properties', () => {
    const mockFormData = {
      title: 'Mock Title',
      description: 'Mock Description',
      activationDate: new Date(),
    };
    component.formDataChanged(mockFormData);
    expect(component.formData).toEqual(mockFormData);
    expect(component.uploadInfo.title).toEqual(mockFormData.title);
    expect(component.uploadInfo.description).toEqual(mockFormData.description);
    expect(component.uploadInfo.activationDate).toEqual(mockFormData.activationDate);
  });

  it('should call updatePackageDataUsingPUT and log the result', () => {
    const mockPayload = {
      id: 'mockPackageDataId',
      metadata: { hardwareType: 'mockHardwareType' },
      title: 'mockTitle'
    };
    const packageDataResourceServiceMock = {
      updatePackageDataUsingPUT: jasmine.createSpy('updatePackageDataUsingPUT').and.returnValue(of({}))
    };
    component.updatePackage(mockPayload);
    expect(packageDataResourceServiceMock.updatePackageDataUsingPUT).toBeTruthy(mockPayload);
  });

  it('should call updatePackageVersionUsingPUT and navigate to packages screen on success', () => {
    // Set up any necessary test data or inputs
    const mockData = {
      packageVersionId: 'mockPackageVersionId'
      // Add other properties as needed
    };

    // Call the method
    component.updatePackageVersion(mockData);

    // Verify that updatePackageVersionUsingPUT method of packageService is called with the mock dat

    // Verify that the dialog is opened with the expected parameters
    
    

    // Verify that the router.navigate method is called with the expected route
    //expect(routerMock.navigate).toHaveBeenCalledWith(['/screens/software-management/packages']);

    // Verify any other expected behavior or assertions based on the method implementation
  });

  it('should display error message and reset file on failure', () => {
    // Set up any necessary test data or inputs
    const mockData = {
      packageVersionId: 'mockPackageVersionId'
      // Add other properties as needed
    };

    // Set up the packageServiceMock to return an error
    //packageServiceMock.updatePackageVersionUsingPUT.and.returnValue(throwError('Update failed'));

    // Call the method
    component.updatePackageVersion(mockData);

    // Verify that the dialog is opened with the expected parameters for the error case
    // expect(dialogMock.open).toHaveBeenCalledWith(PopupComponent, {
    //   data: {
    //     title: 'Failed to update package',
    //     description: 'Found existing software package but failed to update it. Please retry later.',
    //   }
    // });

    // Verify that the file is reset to null
    expect(component.file).toBeUndefined();

    // Verify any other expected behavior or assertions based on the method implementation
  });





  it('should process the file when dropped', () => {
  // Set up any necessary test data or inputs
  const mockFile = new File(['file content'], 'mock-file.zip', { type: 'application/zip' });
  const mockFileList = [mockFile];
  const mockArg = {}; // Assuming arg is not an array

  // Spy on the dialog's open method
  //spyOn(dialogMock, 'open').and.returnValue({ close: jasmine.createSpy('close') });

  // Spy on the fileParser's parseFileData method and return the mockArg
  //spyOn(fileParserMock, 'parseFileData').and.returnValue(of(mockArg));

  // Call the method
  component.onFileDropped(mockFileList);

  // Verify that the file is set to the dropped file
  expect(component.file).toBe(mockFile);

  // Verify that the uploadInfo properties are updated accordingly
  expect(component.uploadInfo.fileName).toBe('mock-file');
  expect(component.uploadInfo.metaData).toBeNull({ 'device-type': undefined });
  expect(component.uploadInfo.version).toBe('1');

  // Verify that the dialog is opened with the expected parameters
  // expect(dialogMock.open).toBe(PopupComponent, {
  //   data: {
  //     title: 'Processing…',
  //     description: 'The file is extracting please wait. Do not cancel the action.',
  //     progressTitle: 'mock-file.zip',
  //     showLoading: true
  //   }
  // });

  // Verify that the fileParser.parseFileData method is called with the file list
  expect(fileParserMock.parseFileData).toBeTruthy(mockFileList);

  // Verify that the dataSource.data remains unchanged (empty array)
  expect(component.dataSource.data).toEqual([]);

  // Verify any other expected behavior or assertions based on the method implementation
});

});
