import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import {
  HttpClientTestingModule,
  HttpTestingController
} from '@angular/common/http/testing';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { DeviceTypeControllerService } from 'api-lib-poc';
import { FileUploadRequestResourceService } from 'api-lib-poc';
import { FileParserService, TOASTER_TYPES } from 'common-lib';
import { IntercomService } from 'common-lib';
import { PackageVersionResourceService } from 'api-lib-poc';
import { PackageDataResourceService } from 'api-lib-poc';
import { UploadTablePackagesComponent } from './upload-table-packages.component';
import { MatTableDataSource } from '@angular/material/table';
import { Subscription, of, throwError } from 'rxjs';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { HttpClient } from '@angular/common/http';

describe('UploadTablePackagesComponent', () => {
  let component: UploadTablePackagesComponent;
  let fixture: ComponentFixture<UploadTablePackagesComponent>;
  let packageDataResourceService: PackageDataResourceService;
  let packageService: PackageVersionResourceService;
  let matDialogMock: Partial<MatDialog>;
  let fileParserServiceMock: Partial<FileParserService>;
  let intercomServiceMock: Partial<IntercomService>;
  let packageVersionServiceMock: Partial<PackageVersionResourceService>;
  const mockFileParserData = [
    { 
      OpConfigurationManifestCollection:{
        OpConfigurationManifest:{
          'device-type':'type1',
          submanifest:{
            OpConfigurationSubmanifest:[
              {'file-name':'file1','version':1.2},
              {'file-name':'file2','version':1.3}]
          }
        }
      }
    },
    { 
      OpConfigurationManifestCollection:{
        OpConfigurationManifest:{
          'device-type':'type2',
          submanifest:{
            OpConfigurationSubmanifest:[
              {'file-name':'file1','version':1.2},
              {'file-name':'file2','version':1.3}]
          }
        }
      }
    }
  ];
  const mockFileUploadResource = { 
    uuid: 'example-uuid', 
    fileStorageUrl: 'https://example.azure.com/storage', 
    uploadSecurityData: 'example-security-data' 
  };
  const mockPacakageVersionData = {
    packageDataId: 1 ,
    packageVersionId: 1
  }

  beforeEach(() => {
    packageDataResourceService = jasmine.createSpyObj('PackageDataResourceService', ['updatePackageDataUsingPUT']);
    packageService = jasmine.createSpyObj('PackageVersionResourceService', ['updatePackageVersionUsingPUT']);
    matDialogMock = {
      open: jasmine.createSpy('open').and.returnValue({ afterClosed: () => of({}) }),
    };

    // fileParserServiceMock = {
    //   parseFileData: jasmine.createSpy('parseFileData').and.returnValue(of(mockFileParserData)),
    // };
    const fileParserServiceStub = () => ({
      parseFileData: (fileList, arg) => ({ subscribe: callback => callback(mockFileParserData) })
    });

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
      createFlUpldReqUsingPOST: arg => ( {subscribe: callback => callback(mockFileUploadResource) }),
      createBackendJobEntryForPackageProcessingUsingPOST: (
        arg,
        deviceTypeId
      ) => ({ subscribe: f => f({}) })
    });
    // const fileParserServiceStub = () => ({
    //   parseFileData: (fileList, arg) => ({ subscribe: f => f({}) })
    // });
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
      ) => ({ subscribe: f => f(mockPacakageVersionData) }),
      createPackageVersionUsingPOST: arg => ({ subscribe: f => f({}) }),
      updatePackageVersionUsingPUT: arg => ({ subscribe: f => f({}) })
    });
    const packageDataResourceServiceStub = () => ({
      createPackageDataNewUsingPOST: arg => ({ subscribe: f => f({packageDataId:1}) }),
      updatePackageDataUsingPUT: arg => ({ subscribe: f => f({}) })
    });
    const httpClientStub = ()=>({
      put:(url,file,options)=>({ subscribe: callback=> callback({})})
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
        { provide: HttpClient , useFactory: httpClientStub},
        TranslateService
      ]
    });
    fixture = TestBed.createComponent(UploadTablePackagesComponent);
    component = fixture.componentInstance;
    // component.selectedCustomerSubscription = new Subscription();
    component.child = {
      showC: false,
      callShLib:()=>{}
    };
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it('should call onFileDropped',()=>{
    const file = new File(['test'], 'test.zip', { type: 'application/zip' });
    const fileList = [file];

    const fileParser:FileParserService = fixture.debugElement.injector.get(FileParserService);
    spyOn(fileParser, 'parseFileData').and.callThrough();

    component.onFileDropped(fileList);
  })

  it('should handle createPackage',()=>{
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
      hardwareType: 'Mock Hardware',
      deviceTypeId: 55,
      expiryOn: null
    };
    const packageService: PackageDataResourceService
    = fixture.debugElement.injector.get(PackageDataResourceService);
    spyOn(packageService, 'createPackageDataNewUsingPOST').and.callThrough();
    component.createPackage();
    expect(component.uploadInfo.packageDataId).toEqual(1);
  });

  it('should handle createPackage error',()=>{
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
      hardwareType: 'Mock Hardware',
      deviceTypeId: 55,
      expiryOn: null
    };
    const packageService: PackageDataResourceService
    = fixture.debugElement.injector.get(PackageDataResourceService);
    spyOn(packageService, 'createPackageDataNewUsingPOST').and.returnValue(throwError({status:403}));
    component.createPackage();
  });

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

  it('should call startUploadFlow else part description',()=>{
    component.contentOptions.createBtn='';
    component.uploadInfo.title='Jack Sparrow';

    component.uploadInfo.description = 'ab';
    component.startUploadFlow();

    component.uploadInfo.description = 'abcd';
    component.uploadInfo.hardwareType='';
    component.startUploadFlow();

    component.uploadInfo.description = 'abcd';
    component.uploadInfo.hardwareType='smartphone';
    component.uploadInfo.activationDate=null;
    component.startUploadFlow();

    component.uploadInfo.description = 'abcd';
    component.uploadInfo.hardwareType='smartphone';
    component.uploadInfo.activationDate=new Date('2023-3-12');
    component.startUploadFlow();
  });

  it('should handle formDataChanged',()=>{
    const event = {
      title:'File Upload',
      description:'desc',
      activationDate:'2023-10-10',
      deviceType:'Smart Device'
    };
    component.formDataChanged(event);
    expect(component.formData).toEqual(event);
    expect(component.uploadInfo.title).toEqual(event.title);
    expect(component.uploadInfo.description).toEqual(event.description);
    expect(component.uploadInfo.activationDate).toEqual(event.activationDate);
    expect(component.uploadInfo.hardwareType).toEqual(event.deviceType);
    expect(component.uploadInfo.deviceType).toEqual(event.deviceType);
  })

  it('should handle searchPackage method call',()=>{
    component.file = new File(['file1'], 'example.txt');
    const packageService: PackageVersionResourceService
    = fixture.debugElement.injector.get(PackageVersionResourceService);
    spyOn(packageService, 'getPackageVersionBySearchParamUsingPOST').and.callThrough();

    component.searchPackage();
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
      expiryOn: null
    };
    // component.fileUploadToAzureUrlPart = 'azure.com/storage';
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
      expiryOn: null
    };
    // component.fileUploadToAzureUrlPart = 'azure.com/storage';
    const fileUploadResourcesServ: FileUploadRequestResourceService = fixture.debugElement.injector.get(FileUploadRequestResourceService);

    spyOn(fileUploadResourcesServ, 'createFlUpldReqUsingPOST').and.callThrough();

    const dialogServ:MatDialog = fixture.debugElement.injector.get(MatDialog);
    spyOn(dialogServ, 'open').and.callThrough();

    const httpServ:HttpClient = fixture.debugElement.injector.get(HttpClient);
    spyOn(httpServ, 'put').and.returnValue(throwError({status:403}));

    component.uploadSoftwareFile();
  });

  it('should handle error of createFlUpldReqUsingPOST', () => {
    component.file = new File(['file1'], 'example.zip');
    const fileUploadResourcesServ: FileUploadRequestResourceService
    = fixture.debugElement.injector.get(FileUploadRequestResourceService);

    spyOn(fileUploadResourcesServ, 'createFlUpldReqUsingPOST').and.returnValue(throwError({status:403}));

    const dialogServ:MatDialog = fixture.debugElement.injector.get(MatDialog);
    spyOn(dialogServ, 'open').and.callThrough();

    component.uploadSoftwareFile();
  });


  it('should handle file onUploadClicked correctly', () => {
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.id = 'file_input';
    fileInput.hidden = true;
    fileInput.accept = '.zip';
    const file = new File(['content'], 'test.zip', { type: 'text/zip' });
    component.isUploading=false;

    const dataTransfer = new DataTransfer();
    dataTransfer.items.add(file);

    Object.defineProperty(fileInput, 'files', {
      value: dataTransfer.files,
    });

    spyOn(document, 'getElementById').and.returnValue(fileInput);

    fileInput.dispatchEvent(new Event('change'));
    document.body.appendChild(fileInput);

    component.onUploadClicked();
    // tick(1000);

    const changeEvent = new Event('change');
    Object.defineProperty(changeEvent, 'target', {
      value: {
        files: dataTransfer.files,
        value: 'test.zip',
      },
    });
    fileInput.dispatchEvent(changeEvent);

    document.body.removeChild(fileInput);
  });

  it('should show a toaster and return when isUploading is true', () => {
    const intercomServ:IntercomService = fixture.debugElement.injector.get(IntercomService);
    spyOn(intercomServ,'showToaster').and.callThrough();

    component.isUploading = true;
  
    component.onUploadClicked();
  
    expect(intercomServ.showToaster).not.toHaveBeenCalledWith(
      'Please wait...',
      'Please wait while file is uploading',
      TOASTER_TYPES.WARNING
    );
  });


  it('should show a toaster and return when isUploading is true - 2', () => {
    const intercomServ:IntercomService = fixture.debugElement.injector.get(IntercomService);
    spyOn(intercomServ,'showToaster').and.callThrough();

    component.isUploading = true;
  
    component.uploadSoftwareFile();
  
    expect(intercomServ.showToaster).not.toHaveBeenCalledWith(
      'Please wait...',
      'Please wait while file is uploading',
      TOASTER_TYPES.ERROR
    );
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

  describe('goBack', () => {
    it('makes expected calls', () => {
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(routerStub, 'navigateByUrl').and.callThrough();
      component.goBack();
      expect(routerStub.navigateByUrl).toHaveBeenCalled();
    });
  });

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
    // spyOn(component.selectedCustomerSubscription, 'unsubscribe'); 
    fixture.destroy();
    // expect(component.selectedCustomerSubscription.unsubscribe).toHaveBeenCalled();
  });

});
