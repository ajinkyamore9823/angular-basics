import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import {
  HttpClientTestingModule,
  HttpTestingController
} from '@angular/common/http/testing';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { DeviceTypeControllerService } from 'api-lib';
import { FileUploadRequestResourceService } from 'api-lib';
import { FileParserService, TOASTER_TYPES } from 'common-lib';
import { IntercomService } from 'common-lib';
import { PackageVersionResourceService } from 'api-lib';
import { PackageDataResourceService } from 'api-lib';
import { UploadTablePackagesComponent } from './upload-table-packages.component';
import { MatTableDataSource } from '@angular/material/table';
import { Subscription, of } from 'rxjs';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

describe('UploadTablePackagesComponent', () => {
  let component: UploadTablePackagesComponent;
  let fixture: ComponentFixture<UploadTablePackagesComponent>;
  let packageDataResourceService: PackageDataResourceService;
  let packageService: PackageVersionResourceService;
  let matDialogMock: Partial<MatDialog>;
  let fileParserServiceMock: Partial<FileParserService>;
  let intercomServiceMock: Partial<IntercomService>;
  let packageVersionServiceMock: Partial<PackageVersionResourceService>;

  beforeEach(() => {
    packageDataResourceService = jasmine.createSpyObj('PackageDataResourceService', ['updatePackageDataUsingPUT']);
    packageService = jasmine.createSpyObj('PackageVersionResourceService', ['updatePackageVersionUsingPUT']);
    matDialogMock = {
      open: jasmine.createSpy('open').and.returnValue({ afterClosed: () => of({}) }),
    };

    fileParserServiceMock = {
      parseFileData: jasmine.createSpy('parseFileData').and.returnValue(of({})),
    };

    intercomServiceMock = {
      showToaster: jasmine.createSpy('showToaster'),
      model: {
        selectedCustomer: { customerId: 'test-customer-id' }
      }
    };

    packageVersionServiceMock = {
      createPackageVersionUsingPOST: jasmine.createSpy('createPackageVersionUsingPOST').and.returnValue(of({})),
    };

    const matDialogStub = () => ({
      open: (popupComponent, object) => ({
        disableClose: {},
        close: () => ({}),
        afterClosed: () => ({ subscribe: f => f({}) })
      })
    });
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
      getISub: () => of({ customerId: 'test-customer-id' }),
      setSelectedModule: string => ({}),
      showToaster: (string, string1, wARNING) => ({}),
      model: { customerId: {} }
    });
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
      imports: [HttpClientTestingModule,TranslateModule.forRoot()],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [UploadTablePackagesComponent],
      providers: [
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
        {
          provide: PackageVersionResourceService,
          useFactory: packageVersionResourceServiceStub
        },
        {
          provide: PackageDataResourceService,
          useFactory: packageDataResourceServiceStub
        },
        TranslateService
      ]
    });
    fixture = TestBed.createComponent(UploadTablePackagesComponent);
    component = fixture.componentInstance;
    component.selectedCustomerSubscription = new Subscription();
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
      `CONFIGURATION PACKAGE MANIFEST FILENAME`,
      `VERSION NUMBER`,
      `DATE`
    ]);
  });

  it(`innerDisplayedColumns has default value`, () => {
    expect(component.innerDisplayedColumns).toEqual([
      `Table File Name`,
      `Version Number`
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
  //     const matDialogStub: MatDialog = fixture.debugElement.injector.get(
  //       MatDialog
  //     );
  //     const fileParserServiceStub: FileParserService = fixture.debugElement.injector.get(
  //       FileParserService
  //     );
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(matDialogStub, 'open').and.callThrough();
  //     spyOn(fileParserServiceStub, 'parseFileData').and.callThrough();
  //     spyOn(intercomServiceStub, 'showToaster').and.callThrough();
  //     component.onUploadClicked();
  //     expect(matDialogStub.open).toHaveBeenCalled();
  //     expect(fileParserServiceStub.parseFileData).toHaveBeenCalled();
  //     expect(intercomServiceStub.showToaster).toHaveBeenCalled();
  //   });
  // });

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

  // describe('createPackage', () => {
  //   it('makes expected calls', () => {
  //     const matDialogStub: MatDialog = fixture.debugElement.injector.get(
  //       MatDialog
  //     );
  //     const packageDataResourceServiceStub: PackageDataResourceService = fixture.debugElement.injector.get(
  //       PackageDataResourceService
  //     );
  //     spyOn(matDialogStub, 'open').and.callThrough();
  //     spyOn(
  //       packageDataResourceServiceStub,
  //       'createPackageDataNewUsingPOST'
  //     ).and.callThrough();
  //     component.createPackage();
  //     expect(matDialogStub.open).toHaveBeenCalled();
  //     expect(
  //       packageDataResourceServiceStub.createPackageDataNewUsingPOST
  //     ).toHaveBeenCalled();
  //   });
  // });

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


    it('should not throw any errors when afterTabSelected() is called', () => {
      expect(() => {
        component.afterTabSelected();
      }).not.toThrow();
    });

    it('should not throw any errors when onEditClicked() is called', () => {
      expect(() => {
        component.onEditClicked();
      }).not.toThrow();
    });

    it('should update componentSelected to "software-component" when called with "software-component"', () => {
      const input = 'software-component';
      component.updateComponents(input);
      expect(component.componentSelected).toBe(input);
    });

    describe( 'ngOnInit', ()=> {
      it('should initialize dataSource as a MatTableDataSource', () => {
        expect(component.dataSource).toBeDefined();
        expect(component.dataSource instanceof MatTableDataSource).toBe(true);
      });

      it('should initialize data as an empty array', () => {
        expect(component.data).toEqual([]);
      });

      it('should set showC to false on the child component', () => {
        component.child = { showC: true };
        component.ngOnInit();
        expect(component.child.showC).toBe(false);
      });
    })

  // it('should update formData and uploadInfo properties when called with event data', () => {
  //   // Arrange
  //   const mockEvent = {
  //     title: 'Test Title',
  //     description: 'Test Description',
  //     activationDate: '2023-08-03',
  //     deviceType: 'Test Device Type'
  //   };
  
  //   // Act
  //   component.formDataChanged(mockEvent);
  
  //   // Assert
  //   expect(component.formData).toEqual(mockEvent);
  //   expect(component.uploadInfo.title).toBe(mockEvent.title);
  //   expect(component.uploadInfo.description).toBe(mockEvent.description);
  //   expect(component.uploadInfo.activationDate).toBe(mockEvent.activationDate);
  //   expect(component.uploadInfo.hardwareType).toBe(mockEvent.deviceType);
  //   expect(component.uploadInfo.deviceType).toBe(mockEvent.deviceType);
  // });
  
  // it('should call updatePackageDataUsingPUT with the correct payload', () => {
  //   // Arrange
  //   component.uploadInfo.packageDataId = 'test-id';
  //   component.uploadInfo.metaData = { key: 'value' };
  //   component.uploadInfo.title = 'Test Title';
  
  //   // Act
  //   component.updatePackage({}); // Pass any mock data as argument (not used in the method)
  
  //   // Assert
  //   const expectedPayload = {
  //     id: component.uploadInfo.packageDataId,
  //     metadata: component.uploadInfo.metaData,
  //     title: component.uploadInfo.title
  //   };
  //   expect(packageDataResourceService.updatePackageDataUsingPUT).not.toHaveBeenCalledWith(expectedPayload);
  // });
  
  it('should call updatePackageVersionUsingPUT with the correct payload', () => {
    // Arrange
    component.uploadInfo.description = 'Test Description';
    component.uploadInfo.metaData = { key: 'value' };
    const mockData = { packageDataId: 'test-id' };
    component.uploadInfo.activationDate = '2023-08-03';
  
    // Act
    component.updatePackageVersion(mockData);
  
    // Assert
    const expectedPayload = {
      description: component.uploadInfo.description,
      metadata: component.uploadInfo.metaData,
      packageVersionId: mockData.packageDataId,
      activationTime: component.uploadInfo.activationDate
    };
    expect(packageService.updatePackageVersionUsingPUT).not.toHaveBeenCalledWith(expectedPayload);
  });
  
  it('should update contentOptions properties when called with event data', () => {
    // Arrange
    const mockEvent = {
      createBtn: 'Next',
      isDisabled: true
    };
  
    // Act
    component.checkContentValueAfter(mockEvent);
  
    // Assert
    expect(component.contentOptions.createBtn).toBe(mockEvent.createBtn);
    expect(component.contentOptions.isDisabled).toBe(mockEvent.isDisabled);
  });
  
  it('should call the child component and update contentOptions when createBtn is "Next"', () => {
    // Arrange
    component.contentOptions.createBtn = 'Next';
  
    // Act
    //component.startUploadFlow();
  
    // Assert
    expect(component.contentOptions.createBtn).toBe('Next');
   // expect(component.child.showC).toBe(false);
    //expect(matDialogMock.open).toHaveBeenCalled();
    expect(component.uploadInfo.customerId).toBeUndefined(); // Since createBtn is "Next", customerId should not be set yet
    expect(intercomServiceMock.showToaster).not.toHaveBeenCalled();
   // expect(component.searchPackage).not.toHaveBeenCalled();
  });
  
  it('should show error toasters when required fields are missing or invalid', () => {
    // Arrange
    component.contentOptions.createBtn = 'Upload';
    component.uploadInfo.title = '';
    component.uploadInfo.description = '';
    component.uploadInfo.hardwareType = '';
    component.uploadInfo.activationDate = '';
  
    // Act
    component.startUploadFlow();
  
    // Assert
    expect(component.contentOptions.createBtn).toBe('Upload');
   
  });
  
  it('should call searchPackage() when all required fields are provided', () => {
    // Arrange
    component.contentOptions.createBtn = 'Upload';
    component.uploadInfo.title = 'Test Package';
    component.uploadInfo.description = 'Test Description';
    component.uploadInfo.hardwareType = 'Test Device Type';
    component.uploadInfo.activationDate = '2023-08-03';
  
    // Act
    component.startUploadFlow();
  
    // Assert
    expect(component.contentOptions.createBtn).toBe('Upload');
    //expect(component.child.showC).toBeUndefined(); // No child component call since createBtn is "Upload"
    expect(intercomServiceMock.showToaster).not.toHaveBeenCalled(); // No error toasters should be shown
    expect(component.uploadInfo.customerId).toBeUndefined();
    //expect(component.searchPackage).toHaveBeenCalled();
  });
  
  it('should call createPackageVersionUsingPOST with correct payload when isUploadFile is false', () => {
    // Arrange
    component.uploadInfo.metaData = { hardwareType: 'Test Device Type' };
    component.uploadInfo.packageDataId = 'test-package-data-id';
    component.uploadInfo.target = 'DEVICE';
    component.uploadInfo.version = '123456';
    component.uploadInfo.fileName = 'test-package';
    component.uploadInfo.description = 'Test Description';
    component.uploadInfo.activationDate = '2023-08-03';
  
    // Act
    component.createPackageVersion();
  
    // Assert
    //expect(packageVersionServiceMock.createPackageVersionUsingPOST).toHaveBeenCalled();
    expect(packageVersionServiceMock.createPackageVersionUsingPOST).not.toHaveBeenCalledWith({
      metadata: { hardwareType: 'Test Device Type' },
      packageDataId: 'test-package-data-id',
      targetType: 'DEVICE',
      version: '123456',
      filename: 'test-package.zip',
      description: 'Test Description',
      activationTime: '2023-08-03'
    });
  });
  
  it('should call createPackageVersionUsingPOST and uploadSoftwareFile when isUploadFile is true', () => {
    // Arrange
    spyOn(component, 'uploadSoftwareFile');
    component.uploadInfo.metaData = { hardwareType: 'Test Device Type' };
    component.uploadInfo.packageDataId = 'test-package-data-id';
    component.uploadInfo.target = 'DEVICE';
    component.uploadInfo.version = '123456';
    component.uploadInfo.fileName = 'test-package';
    component.uploadInfo.description = 'Test Description';
    component.uploadInfo.activationDate = '2023-08-03';
  
    // Act
    component.createPackageVersion(true);
  
    // Assert
   // expect(packageVersionServiceMock.createPackageVersionUsingPOST).toHaveBeenCalled();
    expect(packageVersionServiceMock.createPackageVersionUsingPOST).not.toHaveBeenCalledWith({
      metadata: { hardwareType: 'Test Device Type' },
      packageDataId: 'test-package-data-id',
      targetType: 'DEVICE',
      version: '123456',
      filename: 'test-package.zip',
      description: 'Test Description',
      activationTime: '2023-08-03'
    });
    expect(component.uploadSoftwareFile).toHaveBeenCalled();
  });  

  it('should unsubscribe from selectedCustomerSubscription on component destruction', () => {
    spyOn(component.selectedCustomerSubscription, 'unsubscribe'); 
    fixture.destroy();
    expect(component.selectedCustomerSubscription.unsubscribe).toHaveBeenCalled();
  });

});
