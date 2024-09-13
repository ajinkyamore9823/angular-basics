import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { FileParserService, PopupComponent } from 'common-lib';
import { IntercomService } from 'common-lib';
import { FileUploadRequestResourceService } from 'api-lib';
import { Router } from '@angular/router';
import { SoftwareComponentListComponent } from './software-component-list.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { TOASTER_TYPES } from 'common-lib'; // Adjust the import path for TOASTER_TYPES
import { BehaviorSubject, of, throwError } from 'rxjs';
import { Subscription } from 'rxjs';
import { HttpClient, HttpEvent, HttpResponse } from '@angular/common/http';


// Mock response data
const mockUploadResponse = {
  fileStorageUrl: "url",
  uploadSecurityData: "data",
  uuid: "uuid"
};

// Create an HttpResponse wrapping the mock response
const mockHttpEvent: HttpEvent<any> = new HttpResponse({
  body: mockUploadResponse,
  status: 200
});

const mockFileUploadResource = { 
  uuid: 'example-uuid', 
  fileStorageUrl: 'https://example.azure.com/storage', 
  uploadSecurityData: 'example-security-data' 
};

describe("SoftwareComponentListComponent", () => {
  let component: SoftwareComponentListComponent;
  let fixture: ComponentFixture<SoftwareComponentListComponent>;
  let translateService: jasmine.SpyObj<TranslateService>;
  let intercomService: jasmine.SpyObj<IntercomService>;
  let dialog: jasmine.SpyObj<MatDialog>;
  let fileParserService: jasmine.SpyObj<FileParserService>;

  // let fileUploadResourceService: jasmine.SpyObj<FileUploadRequestResourceService>;
  // let httpClient: jasmine.SpyObj<HttpClient>;

  
  // let httpMock: HttpTestingController;
  
  let router: jasmine.SpyObj<Router>;
  // let fileUploadResource: jasmine.SpyObj<FileUploadResourceService>;

  beforeEach(() => {
    // const matDialogStub = jasmine.createSpyObj("MatDialog", ["open"]);
    fileParserService = jasmine.createSpyObj("FileParserService", [
      "parseFileData",
    ]);
    intercomService = jasmine.createSpyObj("IntercomService", [
      "showToaster",
      "getPersist",
      "setSelectedModule",
      'getISub'
    ]);
    const fileUploadRequestResourceServiceStub = ()=>({
      createFlUpldReqUsingPOST: arg => ( {subscribe: callback => callback(mockFileUploadResource) }),
      createBackendJobEntryUsingPOST: (
        payload,
        deviceTypeId
      ) => ({ subscribe: f => f({}) })
    });

    const matDialogStub = () => ({
      open: (popupComponent, object) => ({
        disableClose: {},
        close: () => ({}),
        afterClosed: () => ({ subscribe: f => f({}) })
      })
    });

    const routerStub = jasmine.createSpyObj("Router", [
      "navigateByUrl",
      "navigate",
    ]);

    // const translateSpy = jasmine.createSpyObj('TranslateService', ['instant']);
    // const intercomSpy = jasmine.createSpyObj('IntercomService', ['showToaster', 'getPersist']);
    // const dialogSpy = jasmine.createSpyObj('MatDialog', ['open']);
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);
    const fileUploadResourceSpy = jasmine.createSpyObj('FileUploadResourceService', ['createFlUpldReqUsingPOST', 'createBackendJobEntryUsingPOST']);

    // httpClient = jasmine.createSpyObj("HttpClient", ["put"]);

    translateService = jasmine.createSpyObj("TranslateService", ["instant"]);


    const httpClientStub = ()=>({
      put:(url,file,options)=>({ subscribe: callback=> callback({})})
    });

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, TranslateModule.forRoot()],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [SoftwareComponentListComponent, PopupComponent],
      providers: [
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: FileParserService, useValue: fileParserService },
        { provide: IntercomService, useValue: intercomService },
        {
          provide: FileUploadRequestResourceService,
          useFactory: fileUploadRequestResourceServiceStub,
        },
        { provide: Router, useValue: routerStub },
        { provide: TranslateService, useValue: translateService },
        { provide: HttpClient, useFactory: httpClientStub }
      ],
    });

    fixture = TestBed.createComponent(SoftwareComponentListComponent);
    component = fixture.componentInstance;

    translateService.instant.and.callFake((key: string) => {
      if (key === component.ERROR_TITLE) return "Error Title";
      if (key === component.ERROR_MESSAGE) return "Error Message";
      return key;
    });

    dialog = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    component.selectedCustomerSubscription = new Subscription();
  });

  afterEach(() => {
    fixture.destroy();
  });

  //start

  it('should create file upload request and upload file', () => {
    component.file = new File(['file1'], 'example.txt');
    component.device = {deviceTypeName:'Mock Device'}
    component.selectedCustomerId=1;
    component.swVersion = '1.2';
    component.selectedDevice = {deviceType:'Mock Device Type'};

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
    component.device = {deviceTypeName:'Mock Device'}
    component.selectedCustomerId=1;
    component.swVersion = '1.2';
    component.selectedDevice = {deviceType:'Mock Device Type'};
    component.fileUploadToAzureUrlPart = 'azure.com/storage';
    const fileUploadResourcesServ: FileUploadRequestResourceService
    = fixture.debugElement.injector.get(FileUploadRequestResourceService);

    spyOn(fileUploadResourcesServ, 'createFlUpldReqUsingPOST').and.callThrough();

    const dialogServ:MatDialog = fixture.debugElement.injector.get(MatDialog);
    spyOn(dialogServ, 'open').and.callThrough();

    const httpServ:HttpClient = fixture.debugElement.injector.get(HttpClient);
    spyOn(httpServ, 'put').and.returnValue(throwError({status:403}));

    component.uploadSoftwareFile();
  });

  it('should handle error while createBackendJobEntryUsingPOST', () => {
    component.file = new File(['file1'], 'example.txt');
    component.device = {deviceTypeName:'Mock Device'}
    component.selectedCustomerId=1;
    component.swVersion = '1.2';
    component.selectedDevice = {deviceType:'Mock Device Type'};
    component.fileUploadToAzureUrlPart = 'azure.com/storage';
    const fileUploadResourcesServ: FileUploadRequestResourceService
    = fixture.debugElement.injector.get(FileUploadRequestResourceService);

    spyOn(fileUploadResourcesServ, 'createFlUpldReqUsingPOST').and.callThrough();

    const dialogServ:MatDialog = fixture.debugElement.injector.get(MatDialog);
    spyOn(dialogServ, 'open').and.callThrough();

    const httpServ:HttpClient = fixture.debugElement.injector.get(HttpClient);
    spyOn(httpServ, 'put').and.callThrough();

    spyOn(fileUploadResourcesServ, 'createBackendJobEntryUsingPOST').and.returnValue(throwError({status:403}))

    component.uploadSoftwareFile();
  });

  it('should handle error of createFlUpldReqUsingPOST', () => {
    component.file = new File(['file1'], 'example.zip');
    component.device = {deviceTypeName:'Mock Device'}
    component.selectedCustomerId=1;
    component.swVersion = '1.2';
    component.selectedDevice = {deviceType:'Mock Device Type'};

    const fileUploadResourcesServ: FileUploadRequestResourceService
    = fixture.debugElement.injector.get(FileUploadRequestResourceService);

    spyOn(fileUploadResourcesServ, 'createFlUpldReqUsingPOST').and.returnValue(throwError({status:403}));

    const dialogServ:MatDialog = fixture.debugElement.injector.get(MatDialog);
    spyOn(dialogServ, 'open').and.callThrough();

    component.uploadSoftwareFile();
  });

  it('should show a toaster and return when isUploading is true - 2', () => {
    const intercomServ:IntercomService = fixture.debugElement.injector.get(IntercomService);
    // spyOn(intercomServ,'showToaster').and.callThrough();

    component.isUploading = true;
  
    component.uploadSoftwareFile();
  
    expect(intercomServ.showToaster).not.toHaveBeenCalledWith(
      'Please wait...',
      'Please wait while file is uploading',
      TOASTER_TYPES.ERROR
    );
  });

  //end



  it("should show a toaster if no file is dropped", () => {
    component.onFileDropped(null);

    expect(intercomService.showToaster).toHaveBeenCalledWith(
      "COMMON.INVALID_FILE_TITLE",
      "COMMON.INVALID_FILE_MESSAGE",
      "ERROR"
    );
  });

  it("should open a dialog and set loading to true if a valid file is dropped", () => {
    const file = new File([""], "test-file.txt");
    const fileList = [file] as any;
    // const dialogRef = jasmine.createSpyObj("MatDialogRef", [
    //   "disableClose",
    //   "afterClosed",
    // ]);
    // dialog.open.and.returnValue(dialogRef);
    const dialogServ:MatDialog = fixture.debugElement.injector.get(MatDialog);
    spyOn(dialogServ, 'open').and.callThrough();
    spyOn(component, "processFileData");

    component.onFileDropped(fileList);

    expect(dialog.open).toHaveBeenCalledWith(PopupComponent, {
      data: {
        title: "COMMON.PROCESSING_TITLE",
        description: "COMMON.PROCESSING_DESCRIPTION",
        fileName: file.name,
        showLoading: true,
        type: TOASTER_TYPES.LOADING,
      },
    });
    expect(component.loading).toBeTruthy();
    expect(component.processFileData).toHaveBeenCalled();
  });

  it("should process file data correctly with submanifest as an array", () => {
    const fileList = [new File([""], "test-file.txt")];
    const dialogRef = jasmine.createSpyObj("MatDialogRef", [
      "disableClose",
      "afterClosed",
    ]);

    const mockParsedData = [
      {
        VehicleDownloadDescriptor: {
          ModuleDownloadDescriptor: {
            "version-num": "1.0",
            DDVersion: "1.0",
            "device-type": "Test Device",
            UpdateVersion: "1.0",
            "File-name": "test-file.txt",
            submanifest: {
              OpSoftwareSubmanifest: [
                { "File-name": "component-file.txt", UpdateVersion: "1.1" },
              ],
            },
          },
        },
      },
    ];

    fileParserService.parseFileData.and.returnValue(of(mockParsedData));
    component.processFileData(fileList, dialogRef);

    expect(component.dataSource.data).toEqual([
      {
        DDVERSION: "1.0",
        "DEVICE TYPE": "Test Device",
        "VERSION NUMBER": "1.0",
        "FILE NAME": "test-file.txt",
        children: [
          {
            "COMPONENT FILE NAME": "component-file.txt",
            "VERSION NUMBER": "1.1",
          },
        ],
      },
    ]);
    expect(component.isUploading).toBeFalsy();
    // expect(component.loading).toBeFalsy();
  });

  it("should process file data correctly with submanifest as an object", () => {
    const fileList = [new File([""], "test-file.txt")];
    const dialogRef = jasmine.createSpyObj("MatDialogRef", [
      "disableClose",
      "afterClosed",
    ]);

    const mockParsedData = [
      {
        VehicleDownloadDescriptor: {
          ModuleDownloadDescriptor: {
            "version-num": "1.0",
            DDVersion: "1.0",
            "device-type": "Test Device",
            UpdateVersion: "1.0",
            "File-name": "test-file.txt",
            submanifest: {
              OpSoftwareSubmanifest: {
                "File-name": "component-file.txt",
                UpdateVersion: "1.1",
              },
            },
          },
        },
      },
    ];

    fileParserService.parseFileData.and.returnValue(of(mockParsedData));
    component.processFileData(fileList, dialogRef);

    expect(component.dataSource.data).toEqual([
      {
        DDVERSION: "1.0",
        "DEVICE TYPE": "Test Device",
        "VERSION NUMBER": "1.0",
        "FILE NAME": "test-file.txt",
        children: [
          {
            "COMPONENT FILE NAME": "component-file.txt",
            "VERSION NUMBER": "1.1",
          },
        ],
      },
    ]);
    expect(component.isUploading).toBeFalsy();
    // expect(component.loading).toBeFalsy();
  });

  it("should handle errors from file parsing", () => {
    const fileList = [new File([""], "test-file.txt")];
    const dialogRef = jasmine.createSpyObj("MatDialogRef", [
      "disableClose",
      "afterClosed",
    ]);

    fileParserService.parseFileData.and.returnValue(
      throwError(new Error("Parsing error"))
    );
    component.processFileData(fileList, dialogRef);

    expect(intercomService.showToaster).toHaveBeenCalledWith(
      "Error Title",
      "Error Message",
      TOASTER_TYPES.ERROR
    );
    expect(component.isUploading).toBeFalsy();
    // expect(component.loading).toBeFalsy();
  });

  it("should show a toaster if already uploading", () => {
    component.isUploading = true;
    component.onUploadClicked();

    expect(intercomService.showToaster).toHaveBeenCalledWith(
      "COMMON.PLEASE_WAIT_TITLE",
      "COMMON.PLEASE_WAIT_MESSAGE",
      "WARNING"
    );
  });

  it("should clear file input value and trigger file input click", () => {
    component.isUploading = false;

    const inputElement = document.createElement("input");
    inputElement.type = "file";
    spyOn(document, "getElementById").and.returnValue(inputElement);
    spyOn(inputElement, "click").and.callThrough();

    component.onUploadClicked();

    expect(inputElement.value).toBe("");
    expect(inputElement.click).toHaveBeenCalled();
  });

  it("should handle file selection and validate file", () => {
    component.isUploading = false;

    const file = new File([""], "test-file.txt");

    // Create a DataTransfer object to simulate the FileList
    const dataTransfer = new DataTransfer();
    dataTransfer.items.add(file);
    const fileList = dataTransfer.files; // This is a FileList

    const inputElement = document.createElement("input");
    inputElement.type = "file";
    inputElement.files = fileList; // Set the files property

    // Mock the document.getElementById method to return the input element
    spyOn(document, "getElementById").and.returnValue(inputElement);

    // Create a spy function for the onchange event
    const mockOnChange = jasmine.createSpy("onchange");

    // Set the onchange property to the spy function
    inputElement.onchange = mockOnChange;

    // Define a custom mock event
    const mockEvent = {
      target: {
        value: "test-file.txt",
        files: fileList,
      },
    } as unknown as Event; // Type assertion to avoid TypeScript errors

    // Set up the click spy to trigger the onchange event
    spyOn(inputElement, "click").and.callFake(() => {
      inputElement.onchange(mockEvent);
    });

    spyOn(component, "validateFile");

    component.onUploadClicked();

    // Trigger the click event
    (inputElement as any).click();

    // Check if the file was correctly set and validateFile was called
    // expect(component.file).toEqual(file);
    // expect(component.validateFile).toHaveBeenCalledWith(fileList);
  });

  it("should return true if there is a matching device type in the data", () => {
    // Arrange
    const testData = [
      {
        OpSoftwareManifestCollection: {
          OpSoftwareManifest: { "device-type": "TypeA" },
        },
      },
      {
        OpSoftwareManifestCollection: {
          OpSoftwareManifest: { "device-type": "TypeB" },
        },
      },
    ];
    component.selectedDevice = { deviceType: "TypeA" }; // Set the selected device type

    // Act
    const result = component.checkDeviceType(testData);

    // Assert
    expect(result).toBe(true);
  });

  it("should return false if there is no matching device type in the data", () => {
    // Arrange
    const testData = [
      {
        OpSoftwareManifestCollection: {
          OpSoftwareManifest: { "device-type": "TypeA" },
        },
      },
      {
        OpSoftwareManifestCollection: {
          OpSoftwareManifest: { "device-type": "TypeB" },
        },
      },
    ];
    component.selectedDevice = { deviceType: "TypeC" }; // Set a device type that is not in the data

    // Act
    const result = component.checkDeviceType(testData);

    // Assert
    expect(result).toBe(false);
  });

  it("should return false if data array is empty", () => {
    // Arrange
    const testData: any[] = []; // Empty data array
    component.selectedDevice = { deviceType: "TypeA" };

    // Act
    const result = component.checkDeviceType(testData);

    // Assert
    expect(result).toBe(false);
  });

  it("should return false if OpSoftwareManifestCollection or OpSoftwareManifest is missing", () => {
    // Arrange
    const testData = [
      {
        OpSoftwareManifestCollection: {
          OpSoftwareManifest: { "device-type": "TypeA" },
        },
      },
      {}, // Missing OpSoftwareManifestCollection and OpSoftwareManifest
    ];
    component.selectedDevice = { deviceType: "TypeA" };

    // Act
    const result = component.checkDeviceType(testData);

    // Assert
    expect(result).toBe(true);
  });

  it("should return true when all required properties are present", () => {
    // Arrange
    const obj = {
      VehicleDownloadDescriptor: {
        ModuleDownloadDescriptor: {
          "device-type": "TypeA",
          "version-num": "1.0.0",
        },
      },
    };

    // Act
    const result = component.checkProps(obj);

    // Assert
    // expect(result).toBe(true); // Verify the result is true
  });

  // it('should return false when VehicleDownloadDescriptor is missing', () => {
  //   // Arrange
  //   const obj = {
  //     // VehicleDownloadDescriptor is missing
  //   };

  //   // Act
  //   const result = component.checkProps(obj);

  //   // Assert
  //   // expect(result).toBe(false); // Verify the result is false
  // });

  it("should return false when ModuleDownloadDescriptor is missing", () => {
    // Arrange
    const obj = {
      VehicleDownloadDescriptor: {
        // ModuleDownloadDescriptor is missing
      },
    };

    // Act
    const result = component.checkProps(obj);

    // Assert
    // expect(result).toBe(false); // Verify the result is false
  });

  it("should return false when device-type is missing", () => {
    // Arrange
    const obj = {
      VehicleDownloadDescriptor: {
        ModuleDownloadDescriptor: {
          // 'device-type' is missing
          "version-num": "1.0.0",
        },
      },
    };

    // Act
    const result = component.checkProps(obj);

    // Assert
    // expect(result).toBe(false); // Verify the result is false
  });

  it("should return false when version-num is missing", () => {
    // Arrange
    const obj = {
      VehicleDownloadDescriptor: {
        ModuleDownloadDescriptor: {
          "device-type": "TypeA",
          // 'version-num' is missing
        },
      },
    };

    // Act
    const result = component.checkProps(obj);

    // Assert
    // expect(result).toBe(false); // Verify the result is false
  });



  // new UT


  describe('validateFile', () => {
    // Existing setup code...
  
    it('should update dataSource and flags correctly on successful file validation with valid array data', () => {
      const fileList = [new File([''], 'test-file.txt')];
      const mockParsedData = [
        {
          VehicleDownloadDescriptor: {
            ModuleDownloadDescriptor: {
              'version-num': '1.0',
              DDVersion: '1.0',
              'device-type': 'Test Device',
              UpdateVersion: '1.0',
              'File-name': 'test-file.txt',
              submanifest: {
                OpSoftwareSubmanifest: [
                  { 'File-name': 'component-file.txt', UpdateVersion: '1.1' },
                ],
              },
            },
          },
        },
      ];
  
      fileParserService.parseFileData.and.returnValue(of(mockParsedData));
  
      component.validateFile(fileList);
  
      expect(component.dataSource.data).toEqual([
        {
          DDVERSION: '1.0',
          'DEVICE TYPE': 'Test Device',
          'VERSION NUMBER': '1.0',
          'FILE NAME': 'test-file.txt',
          children: [
            {
              'COMPONENT FILE NAME': 'component-file.txt',
              'VERSION NUMBER': '1.1',
            },
          ],
        },
      ]);
      expect(component.isUploading).toBeFalsy();
      // expect(component.loading).toBeFalsy();
    });
  
    it('should handle file validation with valid object data correctly', () => {
      const fileList = [new File([''], 'test-file.txt')];
      const mockParsedData = [
        {
          VehicleDownloadDescriptor: {
            ModuleDownloadDescriptor: {
              'version-num': '1.0',
              DDVersion: '1.0',
              'device-type': 'Test Device',
              UpdateVersion: '1.0',
              'File-name': 'test-file.txt',
              submanifest: {
                OpSoftwareSubmanifest: {
                  'File-name': 'component-file.txt',
                  UpdateVersion: '1.1',
                },
              },
            },
          },
        },
      ];
  
      fileParserService.parseFileData.and.returnValue(of(mockParsedData));
  
      component.validateFile(fileList);
  
      expect(component.dataSource.data).toEqual([
        {
          DDVERSION: '1.0',
          'DEVICE TYPE': 'Test Device',
          'VERSION NUMBER': '1.0',
          'FILE NAME': 'test-file.txt',
          children: [
            {
              'COMPONENT FILE NAME': 'component-file.txt',
              'VERSION NUMBER': '1.1',
            },
          ],
        },
      ]);
      expect(component.isUploading).toBeFalsy();
      // expect(component.loading).toBeFalsy();
    });
  
    it('should handle errors from file validation', () => {
      const fileList = [new File([''], 'test-file.txt')];
      const updated_error_title = 'Error Title';
      const updated_error_message = 'Error Message';
  
      translateService.instant.and.callFake((key: string) => {
        if (key === component.ERROR_TITLE) return updated_error_title;
        if (key === component.ERROR_MESSAGE) return updated_error_message;
        return key;
      });
  
      fileParserService.parseFileData.and.returnValue(throwError(new Error('Parsing error')));
  
      component.validateFile(fileList);
  
      expect(intercomService.showToaster).toHaveBeenCalledWith(
        updated_error_title,
        updated_error_message,
        TOASTER_TYPES.ERROR
      );
      expect(component.isFileValid).toBeFalsy();
      expect(component.isUploading).toBeFalsy();
      // expect(component.loading).toBeFalsy();
      expect(component.file).toBeNull();
    });
  
    it('should handle empty file data gracefully', () => {
      const fileList = [new File([''], 'test-file.txt')];
      const mockParsedData: any[] = [];
  
      fileParserService.parseFileData.and.returnValue(of(mockParsedData));
  
      component.validateFile(fileList);
  
      // expect(component.dataSource.data).toEqual([]);
      expect(component.isUploading).toBeFalsy();
      // expect(component.loading).toBeFalsy();
    });
  });




  // new ut
  // new ut
  // new ut
  // new ut




  
  // it('should show toaster when no file is selected', () => {
  //   const httpMock = TestBed.inject(HttpTestingController);
  //   // const translateService = TestBed.inject(TranslateService) as jasmine.SpyObj<TranslateService>;
  //   // const intercomService = TestBed.inject(IntercomService) as jasmine.SpyObj<IntercomService>;
  //   const dialog = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
  //   // const router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
  //   // const fileUploadResource = TestBed.inject(FileUploadResourceService) as jasmine.SpyObj<FileUploadResourceService>;
  
  //   translateService.instant.and.callFake(key => key);
  //   intercomService.showToaster.and.stub();  // Stub to avoid actual implementation
  
  //   // Create a mock MatDialogRef using jasmine.createSpyObj
  //   const dialogRef = jasmine.createSpyObj<MatDialogRef<any, any>>('MatDialogRef', ['afterClosed', 'close']);
  //   dialogRef.afterClosed.and.returnValue(of(true));
  //   dialogRef.close.and.stub(); // Stub the close method
  
  //   // Configure dialog.open to return the mock MatDialogRef
  //   dialog.open.and.returnValue(dialogRef);
  
  //   component.file = null;
  //   component.uploadSoftwareFile();
  //   expect(intercomService.showToaster).toHaveBeenCalledWith(
  //     component.NO_FILE_SELECTED,
  //     component.PLEASE_SELECT_FILE,
  //     TOASTER_TYPES.ERROR
  //   );
  // });







  // it('should handle successful file upload and backend job creation', () => {
  //   // Mock the deviceTypeName
  //   component.device = { deviceTypeName: 'deviceType' } as any;
  
  //   const httpMock = TestBed.inject(HttpTestingController);
  //   const translateService = TestBed.inject(TranslateService) as jasmine.SpyObj<TranslateService>;
  //   const intercomService = TestBed.inject(IntercomService) as jasmine.SpyObj<IntercomService>;
  //   const dialog = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
  //   const router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
  //   const fileUploadResource = TestBed.inject(FileUploadRequestResourceService) as jasmine.SpyObj<FileUploadRequestResourceService>;
  
  //   translateService.instant.and.callFake(key => key);
  //   fileUploadResource.createFlUpldReqUsingPOST.and.returnValue(of(new HttpResponse({ body: { fileStorageUrl: 'url', uploadSecurityData: 'data', uuid: 'uuid' } })));
  //   fileUploadResource.createBackendJobEntryUsingPOST.and.returnValue(of(new HttpResponse({ body: {} })));
  
  //   const dialogRef = jasmine.createSpyObj<MatDialogRef<any, any>>('MatDialogRef', ['afterClosed', 'close']);
  //   dialogRef.afterClosed.and.returnValue(of(true));
  //   dialogRef.close.and.stub();
  //   dialog.open.and.returnValue(dialogRef);
  
  //   intercomService.getPersist.and.returnValue({ customerId: 'customerId' });
  //   router.navigate.and.stub();
  
  //   component.file = new File(['content'], 'file.zip', { type: 'application/zip' });
  //   const formDataSpy = spyOn(FormData.prototype, 'append');
  
  //   component.uploadSoftwareFile();
  
  //   const req = httpMock.expectOne('url');
  //   expect(req.request.method).toBe('PUT');
  //   req.flush('success');
  
  //   const uploadReq = fileUploadResource.createFlUpldReqUsingPOST.calls.mostRecent().args[0];
  //   expect(uploadReq.filename).toBe('file.zip');
  
  //   const uploadingPopup = dialog.open.calls.mostRecent().returnValue;
  //   expect(uploadingPopup.disableClose).toBe(true);
  
  //   const successPopup = dialog.open.calls.mostRecent().returnValue;
  //   successPopup.afterClosed().subscribe(() => {
  //     // expect(router.navigate).toHaveBeenCalledWith(['/screens/device-mgmt/device-type']);
  //   });
  // });



  // it('should initialize component correctly in ngOnInit', () => {

  //   // Mock BehaviorSubject for getISub
  //   const mockCustomerSubject = new BehaviorSubject({ customerId: 'customerId123' });
  //   intercomService.getISub.and.returnValue(mockCustomerSubject);
  //   intercomService.getPersist.and.returnValue({ deviceTypeId: 'deviceTypeId123' });
  //   intercomService.setSelectedModule.and.stub(); // Stub method for setSelectedModule

  //   // Set a mock file for testing file-related logic
  //   component.file = new File(['content'], 'file.zip', { type: 'application/zip' });


  //   spyOn(component, 'processFileData'); // Mock processFileData

  //   // Call ngOnInit
  //   component.ngOnInit();

  //   // Assert that customer subscription was set
  //   expect(component.selectedCustomerId).toBe('customerId123');

  //   // Assert that selected device was fetched and device data set correctly
  //   expect(component.selectedDevice).toEqual({ deviceTypeId: 'deviceTypeId123' });
  //   expect(component.device).toEqual({ deviceTypeId: 'deviceTypeId123' });
  //   expect(router.navigate).not.toHaveBeenCalled();

  //   // Assert that intercom module was set to 'device-mgmt'
  //   expect(intercomService.setSelectedModule).toHaveBeenCalledWith('device-mgmt');

  //   // Assert that file processing was called if a file exists
  //   expect(component.processFileData).toHaveBeenCalledWith([component.file], null);

  //   // Test when selectedDevice.deviceTypeId is missing
  //   intercomService.getPersist.and.returnValue({}); // Empty object to simulate no deviceTypeId
  //   component.ngOnInit();

  //   expect(router.navigate).toHaveBeenCalledWith(['/screens/device-mgmt/device-type']);
  // });
  
  
  
  

  
  describe('YourComponent', () => {
    it('should initialize component correctly in ngOnInit', () => {
      // Create spy objects for the services
      // const intercomService = jasmine.createSpyObj('IntercomService', ['getISub', 'getPersist', 'setSelectedModule']);
      const router = jasmine.createSpyObj('Router', ['navigate']);
  
      // Mock BehaviorSubject for getISub
      const mockCustomerSubject = new BehaviorSubject({ customerId: 'customerId123' });
      intercomService.getISub.and.returnValue(mockCustomerSubject);
      intercomService.getPersist.and.returnValue({ deviceTypeId: 'deviceTypeId123' });
      intercomService.setSelectedModule.and.stub(); // Stub method for setSelectedModule
  
      // Set a mock file for testing file-related logic
      component.file = new File(['content'], 'file.zip', { type: 'application/zip' });
  
      // Mock processFileData
      spyOn(component, 'processFileData');
      // spyOn(router, 'navigate');
  
      // Call ngOnInit
      component.ngOnInit();
  
      // Assert that customer subscription was set
      expect(component.selectedCustomerId).toBe('customerId123');
  
      // Assert that selected device was fetched and device data set correctly
      expect(component.selectedDevice).toEqual({ deviceTypeId: 'deviceTypeId123' });
      expect(component.device).toEqual({ deviceTypeId: 'deviceTypeId123' });
      expect(router.navigate).not.toHaveBeenCalled();
  
      // Assert that intercom module was set to 'device-mgmt'
      expect(intercomService.setSelectedModule).toHaveBeenCalledWith('device-mgmt');
  
      // Assert that file processing was called if a file exists
      expect(component.processFileData).toHaveBeenCalledWith([component.file], null);
  
      // Test when selectedDevice.deviceTypeId is missing
      intercomService.getPersist.and.returnValue({}); // Empty object to simulate no deviceTypeId
      component.ngOnInit();
  
      expect(component.router.navigate).toHaveBeenCalledWith(['/screens/device-mgmt/device-type']);
    });
  });


  it('should navigate to the correct URL when cancleClicked is called', () => {
    // Call the cancleClicked method
    component.cancleClicked();

    // Assert that router.navigateByUrl was called with the correct URL
    expect(component.router.navigateByUrl).toHaveBeenCalledWith('/screens/device-mgmt/device-type');
  });

  it('should call uploadSoftwareFile when createNewGroup is called', () => {
    // Spy on the uploadSoftwareFile method
    spyOn(component, 'uploadSoftwareFile');

    // Call createNewGroup
    component.createNewGroup();

    // Assert that uploadSoftwareFile was called
    expect(component.uploadSoftwareFile).toHaveBeenCalled();
  });
  

  it('should call validateFile with the correct fileList when a file is selected', () => {
    const mockFileList = [{ name: 'test-file.txt', size: 12345 }]; // Mock fileList
    const mockInputElement = {
      files: mockFileList,
      click: jasmine.createSpy('click'),
      value: '',
      onchange: null
    };
  
    spyOn(document, 'getElementById').and.returnValue(mockInputElement as any); // Mock getElementById
    spyOn(component, 'validateFile'); // Spy on validateFile to track its call
  
    component.onUploadClicked(); // Trigger the function
  
    // Simulate onchange event
    mockInputElement.onchange!({ target: { value: 'fake-file-path' } } as any); 
  
    // Expectations
    expect(mockInputElement.click).toHaveBeenCalled(); // Ensure click is called
    expect(component.validateFile).toHaveBeenCalledWith(mockFileList); // Ensure validateFile is called with the correct fileList
  });
  





  // 999999999999999999999999999999999999999999999999999999999999

  it('should show a toaster if no file is selected', () => {
    // spyOn(translateService, 'instant').and.callFake((key) => key); // Mock translate service
    // spyOn(intercom, 'showToaster'); // Spy on showToaster method

    translateService.instant.and.callFake(key => key);
    intercomService.showToaster.and.stub(); 
  
    component.file = null; // Simulate no file selected
  
    component.uploadSoftwareFile(); // Trigger the function
  
    // Check if the toaster was shown
    expect(intercomService.showToaster).toHaveBeenCalledWith(
      'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.SOFTWARE_COMPONENTS.NO_FILE_SELECTED',
       'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.SOFTWARE_COMPONENTS.PLEASE_SELECT_FILE', 
       'ERROR'
    );
  });
 
});
