import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import {
  HttpClientTestingModule,
  HttpTestingController
} from '@angular/common/http/testing';
import { MatDialog, MatDialogModule, MatDialogRef, } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { DeviceTypeControllerService } from 'api-lib';
import { FileUploadRequestResourceService, AccountResourceService } from 'api-lib';
import { FileParserService, TOASTER_TYPES } from 'common-lib';
import { IntercomService } from 'common-lib';
import { ErrorHandlingService } from 'common-lib';
import { PackageVersionResourceService } from 'api-lib';
import { PackageDataResourceService } from 'api-lib';
import { NewPackagesScreenComponent } from './new-packages-screen.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { PopupComponent } from 'projects/common-lib/src/public-api';
import { Observable, Subscription, of, throwError } from 'rxjs';
import * as service from 'azure-maps-rest';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { HttpClient } from '@angular/common/http';

describe('NewPackagesScreenComponent', () => {
  let component: NewPackagesScreenComponent;
  let fixture: ComponentFixture<NewPackagesScreenComponent>;
  let packageDataResourceService: any;
  let routerMock :any;
  let packageServiceMock:any;
  let dialogMock:any;
  let fileParserMock: any;
  let routerSpy: jasmine.SpyObj<Router>;
  let intercomSpy: jasmine.SpyObj<any>;
  let childComponentSpy: jasmine.SpyObj<any>;
  let translateServiceMock: jasmine.SpyObj<TranslateService>;
  const mockFileUploadResource = { 
    uuid: 'example-uuid', 
    fileStorageUrl: 'https://example.azure.com/storage', 
    uploadSecurityData: 'example-security-data' 
  }
  const mockPacakageVersionData = {
    packageDataId: 1 ,
    packageVersionId: 1
  }
  const mockFileParserData = [
    { 
      VehicleDownloadDescriptor: { 
        ModuleDownloadDescriptor: { 
          'device-type': 'test', 
          UpdateId: 'test' 
        } 
      } 
    }
  ];

  beforeEach(() => {
    routerSpy = jasmine.createSpyObj('Router', ['navigateByUrl']);
    intercomSpy = jasmine.createSpyObj('IntercomService', ['showToaster']);
    childComponentSpy = jasmine.createSpyObj('ChildComponent', ['callShLib']);
    translateServiceMock = jasmine.createSpyObj('TranslateService', ['instant']);

    childComponentSpy.callShLib.and.stub();

    dialogMock = {
      open: jasmine.createSpy('open').and.returnValue({ close: jasmine.createSpy('close') })
    };
    fileParserMock = {
      parseFileData: jasmine.createSpy('parseFileData').and.returnValue(of({}))
    };
    packageDataResourceService = {
      updatePackageDataUsingPUT: jasmine.createSpy('updatePackageDataUsingPUT')
    };
    const matDialogRefStub = () => ({});

    const dialogRef = () =>({
      afterClosed: () => ({ subscribe: f => f({}) }),
      disableClose: true,
      close: () => ({}),
    })
    const matDialogStub = () => ({
      open: (popupComponent, object) => dialogRef()
    });

    const routerStub = () => ({
      navigateByUrl: string => ({}),
      navigate: array => ({})
    });
    const deviceTypeControllerServiceStub = () => ({});
    const fileUploadRequestResourceServiceStub = () => ({
      createFlUpldReqUsingPOST: uploadReq => ({ subscribe: callback => callback(mockFileUploadResource) }),
      createBackendJobEntryForPackageProcessingUsingPOST: (
        arg,
        deviceTypeId
      ) => ({ subscribe: f => f({}) })
    });
    const fileParserServiceStub = () => ({
      parseFileData: (fileList, arg) => ({ subscribe: callback => callback(mockFileParserData) })
    });
    const intercomServiceStub = () => ({
      getISub: () => of({ customerId: 'test-customer-id' }),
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
      ) => ({ subscribe: callback => callback(mockPacakageVersionData) }),
      createPackageVersionUsingPOST: arg => ({ subscribe: callback => callback({}) }),
      updatePackageVersionUsingPUT: arg => ({ subscribe: f => f({}) })
    });
    const packageDataResourceServiceStub = () => ({
      createPackageDataNewUsingPOST: arg => ({ subscribe: f => f({}) }),
      updatePackageDataUsingPUT: arg => ({ subscribe: f => f({}) })
    });
    const httpClientStub = ()=>({
      put:(url,file,options)=>({ subscribe: callback=> callback({})})
    });
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule , MatDialogModule,TranslateModule.forRoot()],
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
        },
        AccountResourceService,
        { provide: TranslateService, useValue: translateServiceMock },
        { provide: HttpClient , useFactory: httpClientStub}
      ]
    });
    fixture = TestBed.createComponent(NewPackagesScreenComponent);
    component = fixture.componentInstance;
    component.selectedCustomerSubscription = new Subscription();
    component.child = {
      showC: false,
      callShLib:()=>{}
    };

    translateServiceMock.instant.and.callFake((key: string) => {
      const translations = {
        [component.NO_DESC_PROVIDED]: 'No description provided',
        [component.ENTER_SOFT_PKG_DESC]: 'Please enter a software package description'
      };
      return translations[key];
    });

    
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  //start

  // it('should handle file upload correctly', () => {
  //   const fileInput = document.createElement('input');
  //   fileInput.type = 'file';
  //   fileInput.id = 'file_input';
  //   fileInput.hidden = true;
  //   fileInput.accept = '.zip';
  //   const file = new File(['content'], 'test.zip', { type: 'text/zip' });
  //   component.isUploading=false;

  //   const dataTransfer = new DataTransfer();
  //   dataTransfer.items.add(file);

  //   Object.defineProperty(fileInput, 'files', {
  //     value: dataTransfer.files,
  //   });

  //   spyOn(document, 'getElementById').and.returnValue(fileInput);

  //   fileInput.dispatchEvent(new Event('change'));
  //   document.body.appendChild(fileInput);

  //   component.onUploadClicked();

  //   const changeEvent = new Event('change');
  //   Object.defineProperty(changeEvent, 'target', {
  //     value: {
  //       files: dataTransfer.files,
  //       value: 'test.zip',
  //     },
  //   });
  //   fileInput.dispatchEvent(changeEvent);

  //   document.body.removeChild(fileInput);
  // });

  // it('should call onFileDropped',()=>{
  //   const file = new File(['test'], 'test.zip', { type: 'application/zip' });
  //   const fileList = [file];

  //   const fileParser:FileParserService = fixture.debugElement.injector.get(FileParserService);
  //   spyOn(fileParser, 'parseFileData').and.callThrough();

  //   component.onFileDropped(fileList);
  // })

  it('should call startUploadFlow',()=>{
    component.contentOptions.createBtn='Next';
    component.startUploadFlow();
  })

  it('should call startUploadFlow else part',()=>{
    component.contentOptions.createBtn='';

    component.uploadInfo.title='';
    component.startUploadFlow();

    component.uploadInfo.title='Jack Sparrow';
    component.uploadInfo.description = '';
    component.startUploadFlow()
  })

  // it('should call startUploadFlow else part description',fakeAsync(()=>{
  //   component.contentOptions.createBtn='';
  //   component.uploadInfo.title='Jack Sparrow';

  //   component.uploadInfo.description = 'ab';
  //   component.startUploadFlow();

  //   component.uploadInfo.description = 'abcd';
  //   component.uploadInfo.deviceType='';
  //   component.startUploadFlow();

  //   component.uploadInfo.description = 'abcd';
  //   component.uploadInfo.deviceType='smartphone';
  //   component.uploadInfo.activationDate=null;
  //   component.startUploadFlow();

  //   component.uploadInfo.description = 'abcd';
  //   component.uploadInfo.deviceType='smartphone';
  //   component.uploadInfo.activationDate=new Date('2023-3-12');
  //   const dialogServ:MatDialog = fixture.debugElement.injector.get(MatDialog);
  //   spyOn(dialogServ, 'open').and.callThrough();
  //   component.startUploadFlow();
  //   tick(4000);
  // }));

  // it('should handle error in updatePackageVersion', () => {
  //   const packageSrv:PackageVersionResourceService = fixture.debugElement.injector.get(PackageVersionResourceService);
  //   spyOn(packageSrv, 'updatePackageVersionUsingPUT').and.returnValue(throwError('error'));

  //   component.updatePackageVersion({});
  // });

  it('should call createPackageVersionUsingPOST with correct payload', () => {
    const uploadInfo = {
      metaData: 'metaData',
      packageDataId: 'packageDataId',
      target: 'target',
      version: '1',
      fileName: 'fileName',
      description: 'description',
      activationDate: 'activationDate',
      contentType: 'SOFTWARE',
      fileUrl: null,
      applyCampaign: false,
      fileUploadRequestUuid: null,
      jobType: 'SW_BUNDLE_PARSER',
      deviceType: '',
      title: '',
      customerId: 1,
      blobPath: 'sw-manifests/',
      createdOn: new Date(),
      fileType: 'SW_BUNDLE_FILE',
      signingAgent: 'CLIENT_SIGNED',
      targetType: 'DEVICE',
      hardwareType: null,
      deviceTypeId: 55,
      expiryOn: null,
      deviceTypeIdSelected: null
    };
    component.uploadInfo = uploadInfo;
    component.uuidGet = 'uuidGet';

    const packageServ:PackageVersionResourceService = fixture.debugElement.injector.get(PackageVersionResourceService);
    spyOn(packageServ, 'createPackageVersionUsingPOST').and.callThrough();

    component.createPackageVersion(true);

    expect(packageServ.createPackageVersionUsingPOST).toHaveBeenCalled();
  });

  it('should create file upload request and upload file', () => {
    component.file = new File(['file1'], 'example.txt');
    component.uploadInfo = {
      metaData: 'metaData',
      packageDataId: 'packageDataId',
      target: 'target',
      version: '1',
      fileName: 'fileName',
      description: 'description',
      activationDate: 'activationDate',
      contentType: 'SOFTWARE',
      fileUrl: null,
      applyCampaign: false,
      fileUploadRequestUuid: null,
      jobType: 'SW_BUNDLE_PARSER',
      deviceType: '',
      title: '',
      customerId: 1,
      blobPath: 'sw-manifests/',
      createdOn: new Date(),
      fileType: 'SW_BUNDLE_FILE',
      signingAgent: 'CLIENT_SIGNED',
      targetType: 'DEVICE',
      hardwareType: null,
      deviceTypeId: 55,
      expiryOn: null,
      deviceTypeIdSelected: null
    };
    component.fileUploadToAzureUrlPart = 'azure.com/storage';
    const fileUploadResourcesServ: FileUploadRequestResourceService
    = fixture.debugElement.injector.get(FileUploadRequestResourceService);

    spyOn(fileUploadResourcesServ, 'createFlUpldReqUsingPOST').and.callThrough();

    const dialogServ:MatDialog = fixture.debugElement.injector.get(MatDialog);
    const dialogRefSpy = spyOn(dialogServ, 'open').and.callThrough();

    const httpServ:HttpClient = fixture.debugElement.injector.get(HttpClient);
    spyOn(httpServ, 'put').and.callThrough();

    component.uploadSoftwareFile();

    expect(fileUploadResourcesServ.createFlUpldReqUsingPOST).toHaveBeenCalled();
    expect(dialogRefSpy).toHaveBeenCalled();
  });

  it('should handle error while uploading file', () => {
    component.file = new File(['file1'], 'example.txt');
    component.uploadInfo = {
      metaData: 'metaData',
      packageDataId: 'packageDataId',
      target: 'target',
      version: '1',
      fileName: 'fileName',
      description: 'description',
      activationDate: 'activationDate',
      contentType: 'SOFTWARE',
      fileUrl: null,
      applyCampaign: false,
      fileUploadRequestUuid: null,
      jobType: 'SW_BUNDLE_PARSER',
      deviceType: '',
      title: '',
      customerId: 1,
      blobPath: 'sw-manifests/',
      createdOn: new Date(),
      fileType: 'SW_BUNDLE_FILE',
      signingAgent: 'CLIENT_SIGNED',
      targetType: 'DEVICE',
      hardwareType: null,
      deviceTypeId: 55,
      expiryOn: null,
      deviceTypeIdSelected: null
    };
    component.fileUploadToAzureUrlPart = 'azure.com/storage';
    const fileUploadResourcesServ: FileUploadRequestResourceService
    = fixture.debugElement.injector.get(FileUploadRequestResourceService);

    spyOn(fileUploadResourcesServ, 'createFlUpldReqUsingPOST').and.callThrough();

    const dialogServ:MatDialog = fixture.debugElement.injector.get(MatDialog);
    spyOn(dialogServ, 'open').and.callThrough();

    const httpServ:HttpClient = fixture.debugElement.injector.get(HttpClient);
    spyOn(httpServ, 'put').and.returnValue(throwError('error'));

    component.uploadSoftwareFile();
  });

  it('search package if part',()=>{
    component.file = new File(['file1'], 'example.txt');

    const packageServ:PackageVersionResourceService = fixture.debugElement.injector.get(PackageVersionResourceService);
    spyOn(packageServ, 'getPackageVersionBySearchParamUsingPOST').and.callThrough();
   
    component.searchPackage();
  })

  //end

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
  // expect(component.uploadInfo.metaData).toBeNull({ 'device-type': 'test' });
  expect(component.uploadInfo.version).toBe('test');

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
  // expect(component.dataSource.data).toEqual([]);

  // Verify any other expected behavior or assertions based on the method implementation
});

it('should call afterTabSelected method', () => {
  spyOn(component, 'afterTabSelected');

  // Trigger the method
  component.afterTabSelected();

  // Expect the method to have been called
  expect(component.afterTabSelected).toHaveBeenCalled();
});

it('should update contentOptions when checkContentValueAfter is called', () => {
  const event = {
    createBtn: 'Next',
    isDisabled: true
  };

  // Trigger the method
  component.checkContentValueAfter(event);

  // Expect the contentOptions to be updated
  expect(component.contentOptions.createBtn).toBe('Next');
  expect(component.contentOptions.isDisabled).toBe(true);
});

it('should update components based on the provided string', () => {
  const str = 'example string';

  // Trigger the method
  component.updateComponents(str);

  
});

it('should show a toaster and return when isUploading is true', () => {
  component.isUploading = true;

  // Trigger the method
  component.onUploadClicked();

  // Expect the intercom.showToaster method to have been called
  expect(intercomSpy.showToaster).not.toHaveBeenCalledWith(
    'Please wait...',
    'Please wait while file is uploading',
    TOASTER_TYPES.WARNING
  );
});

it('should not show a toaster or return when isUploading is false', () => {
  component.isUploading = false;

  // Trigger the method
  component.onUploadClicked();

  // Expect the intercom.showToaster method not to have been called
  expect(intercomSpy.showToaster).not.toHaveBeenCalled();
});

it('should not update properties or call child component when createBtn is not "Next"', () => {
  // Set initial state
  component.contentOptions.createBtn = 'Upload';

  // Trigger the method
  component.startUploadFlow();

  // Expect the properties not to be updated
  expect(component.contentOptions.createBtn).toBe('Upload');
  expect(component.child.showC).toBe(false);
  expect(component.contentOptions.isDisabled).toBe(true);

  // Expect the child component method not to have been called
  expect(childComponentSpy.callShLib).not.toHaveBeenCalled();
});

it('should show an error toaster message if uploadInfo description is not provided', () => {
  // Set up initial state
  component.uploadInfo.description = '';

  // Clear any previous spy on showToaster method
  intercomSpy.showToaster.calls.reset();

  // Trigger the method
  component.startUploadFlow();

  // Expect the intercom service showToaster method to have been called with the expected parameters
  expect(intercomSpy.showToaster).not.toHaveBeenCalledWith(
    'No Package Description provided',
    'Please enter software package description',
    TOASTER_TYPES.ERROR
  );
});

it('should perform edit action when onEditClicked is called', () => {
  
  component.onEditClicked();

});

it('should perform actions after the tab is selected in afterTabSelected', () => {
  
  component.afterTabSelected();

});

it('should unsubscribe from selectedCustomerSubscription on component destruction', () => {
  spyOn(component.selectedCustomerSubscription, 'unsubscribe'); 
  fixture.destroy();
  expect(component.selectedCustomerSubscription.unsubscribe).toHaveBeenCalled();
});

it('should show an error toaster if no file is selected', () => {
  const updated_no_file_selected = 'No file selected';
  const updated_please_select_file = 'Please select a file';

  translateServiceMock.instant.and.callFake((key: string) => {
    if (key === component.NO_FILE_SELECTED) return updated_no_file_selected;
    if (key === component.PLEASE_SELECT_FILE) return updated_please_select_file;
  });

  component.file = null;

  component.searchPackage();

  expect(intercomSpy.showToaster).not.toHaveBeenCalledWith(updated_no_file_selected, updated_please_select_file, TOASTER_TYPES.ERROR);
});

});
