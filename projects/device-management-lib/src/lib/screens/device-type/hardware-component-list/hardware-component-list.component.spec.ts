import { ComponentFixture, TestBed, fakeAsync, tick } from "@angular/core/testing";
import { FileParserService, PopupComponent, IntercomService, TOASTER_TYPES, } from "common-lib";
import { HardwareComponentListComponent } from "./hardware-component-list.component";
import { ContentDataMappingResourceService, DeviceControllerService, DeviceTypeControllerService, PackageVersionResourceService, ReferenceDataFilesControllerService, } from "api-lib";
import { MatDialog } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { RouterTestingModule } from "@angular/router/testing";
import { BrowserModule } from "@angular/platform-browser";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { Router } from "@angular/router";
import { unary } from "@angular/compiler/src/output/output_ast";
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import * as StringUtils from '../../stringUtils';
import { of, throwError } from "rxjs";
import { HttpClient } from "@angular/common/http";



//class mockintercomservice{
//getPersist(key:string){

//  return mockselecteddevice;

// }

// setSelectedModule(value:string){

//}
//}

const mockselecteddevice = {
  deviceTypeId: 123,
};

describe("HardwareComponentListComponent", () => {
  let component: HardwareComponentListComponent;
  let fixture: ComponentFixture<HardwareComponentListComponent>;
  let intecomspy: jasmine.SpyObj<IntercomService>;
  let routerspy: jasmine.SpyObj<Router>;
  // let intercomService: IntercomService;

  const mock = {
    customerid: 123,
  };

  localStorage.setItem("selectedCustomer", JSON.stringify(mock));
  //localStorage.setItem('selectedDevice', JSON.stringify(mockselecteddevice));

  beforeEach(async () => {
    routerspy = jasmine.createSpyObj("Router", ["navigate", "navigateByUrl"]);
    intecomspy = jasmine.createSpyObj("IntercomService", [
      "getPersist",
      "setSelectedModule",
      "showToaster",
      "setPersist"
    ]);
    const matDialogStub = () => ({
      open: (popupComponent, object) => ({
        disableClose: {},
        close: () => ({}),
        afterClosed: () => ({ subscribe: f => f({}) })
      })
    });

    await TestBed.configureTestingModule({
      declarations: [HardwareComponentListComponent],
      imports: [RouterTestingModule, BrowserModule, HttpClientTestingModule, TranslateModule.forRoot()],
      providers: [TranslateService,
        DeviceTypeControllerService,
        ContentDataMappingResourceService,
        PackageVersionResourceService,
        DeviceControllerService,
        ReferenceDataFilesControllerService,
        { provide: Router, useValue: routerspy },
        { provide: IntercomService, useValue: intecomspy },
        // { provide: MatDialog, useValue: {} },
        { provide: MatDialog, useFactory: matDialogStub },

        { provide: MatSnackBar, useValue: {} },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HardwareComponentListComponent);
    component = fixture.componentInstance;
    //intercomService=TestBed.inject(IntercomService)
    //spyOn(intercomService, 'getPersist').and.returnValue(mockselecteddevice)
    intecomspy.getPersist.and.returnValue(mockselecteddevice);
    routerspy = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    //intecomspy.setSelectedModule('device-mgmt')
    // component.selectedDevice= inter.getPersist('selectedDevice' )
    //spyOn(inter, 'getPersist').and.returnValue(mockselecteddevice);
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should check cancleClicked naviagte to /screens/device-mgmt/device-type", () => {
    component.cancleClicked();
    fixture.detectChanges();

    expect(routerspy.navigateByUrl).toHaveBeenCalledWith(
      "/screens/device-mgmt/device-type"
    );
  });

  it("should process data and return formatted data", () => {
    // Mock the input data
    const mockData = [
      { device_type: "Phone", device_name: "iPhone", device_id: 101 },
      { device_type: "Tablet", device_name: "iPad", device_id: 202 },
    ];

    // Expected processed data for the return value (snake_to_column)
    const expectedReturnData = [
      { device_name: "iPhone", device_id: 101 },
      { device_name: "iPad", device_id: 202 },
    ];

    // Expected csvData (snake_to_camel transformation)
    const expectedCsvData = [
      { deviceName: "iPhone", deviceId: 101 },
      { deviceName: "iPad", deviceId: 202 },
    ];

    // Call the process method with mock data
    const result = component.process(mockData);

    // Check if csvData was populated correctly
    expect(component.csvData).toEqual(expectedCsvData);
  });

  describe("checkProps", () => {
    it("should return true when both logical_component_id and description are present", () => {
      const mockObject = {
        logical_component_id: 123,
        description: "Test description",
        other_key: "other value",
      };

      const result = component.checkProps(mockObject);
      expect(result).toBeTruthy(); // Expect true when both keys are present
    });

    it("should return false when logical_component_id is missing", () => {
      const mockObject = {
        description: "Test description",
        other_key: "other value",
      };

      const result = component.checkProps(mockObject);
      expect(result).toBeFalsy(); // Expect false when logical_component_id is missing
    });

    it("should return false when description is missing", () => {
      const mockObject = {
        logical_component_id: 123,
        other_key: "other value",
      };

      const result = component.checkProps(mockObject);
      expect(result).toBeFalsy(); // Expect false when description is missing
    });

    it("should return false when both logical_component_id and description are missing", () => {
      const mockObject = {
        other_key: "other value",
      };

      const result = component.checkProps(mockObject);
      expect(result).toBeFalsy(); // Expect false when both keys are missing
    });

    it("should return false for an empty object", () => {
      const mockObject = {};

      const result = component.checkProps(mockObject);
      expect(result).toBeFalsy(); // Expect false when the object is empty
    });
  });

  describe("checkDeviceType", () => {
    beforeEach(() => {
      component.selectedDevice = { deviceType: "123" }; // Mocking selectedDevice
    });

    it("should return true when some items have a different device_type", () => {
      const mockData = [
        { device_type: "123" },
        { device_type: "456" }, // This one differs
        { device_type: "123" },
      ];

      const result = component.checkDeviceType(mockData);
      expect(result).toBeTruthy(); // Expect true when at least one device_type is different
    });

    it("should return false when all items have the same device_type", () => {
      const mockData = [{ device_type: "123" }, { device_type: "123" }];

      const result = component.checkDeviceType(mockData);
      expect(result).toBeFalsy(); // Expect false when all device_type values match selectedDevice.deviceType
    });

    it("should return false when data array is empty", () => {
      const mockData = [];

      const result = component.checkDeviceType(mockData);
      expect(result).toBeFalsy(); // Expect false for an empty data array
    });

    it("should return true when selectedDevice.deviceType is undefined and some items have a defined device_type", () => {
      component.selectedDevice = { deviceType: undefined }; // selectedDevice.deviceType is undefined
      const mockData = [{ device_type: "456" }, { device_type: "789" }];

      const result = component.checkDeviceType(mockData);
      expect(result).toBeTruthy(); // Expect true when device_type is defined but selectedDevice.deviceType is undefined
    });

    it("should return false when selectedDevice.deviceType is undefined and no items have device_type", () => {
      component.selectedDevice = { deviceType: undefined }; // selectedDevice.deviceType is undefined
      const mockData = [{ device_type: undefined }, { device_type: undefined }];

      const result = component.checkDeviceType(mockData);
      expect(result).toBeFalsy(); // Expect false when neither device_type nor selectedDevice.deviceType are defined
    });
  });

  describe("createNewGroup", () => {
    it("should call onUploadClicked when createNewGroup is called", () => {
      // Spy on the `onUploadClicked` method to track whether it is called
      spyOn(component, "onUploadClicked").and.callThrough();

      // Call the function under test
      component.createNewGroup();

      // Assert that the onUploadClicked method was called
      expect(component.onUploadClicked).toHaveBeenCalled();
    });
  });

  it("should show error toaster and return false if file type is invalid", () => {
    // Arrange
    const mockFile = new File(["dummy content"], "test.txt", {
      type: "text/plain",
    });
    const mockFileList = [mockFile] as File[];

    // Mock services and methods
    const translateService = TestBed.inject(TranslateService);
    spyOn(translateService, "instant").and.callFake((key: string) => {
      switch (key) {
        case component.INVALID_FILE_TITLE:
          return "Invalid File Title";
        case component.PLEASE_SELECT_VALID_CSV_TEXT:
          return "Please select a valid CSV file";
        default:
          return key;
      }
    });

    const intercomService = TestBed.inject(IntercomService);
    // spyOn(intercomService, "showToaster").and.callThrough();

    // Act
    const result = component.onFileDropped(mockFileList);

    // Assert
    expect(intercomService.showToaster).toHaveBeenCalledWith(
      "Invalid File Title",
      "Please select a valid CSV file",
      TOASTER_TYPES.ERROR
    );
    expect(result).toBeFalsy();
    expect(component.loading).toBeFalsy();
  });

  it("should handle valid file drop and process data correctly", fakeAsync(() => {
    // Arrange
    const mockFile = new File(["dummy content"], "test.csv", {
      type: "text/csv",
    });
    const mockFileList = [mockFile] as File[];

    // Mock services and methods
    const translateService = TestBed.inject(TranslateService);
    spyOn(translateService, "instant").and.callFake((key: string) => {
      switch (key) {
        case component.INVALID_FILE_TITLE:
          return "Invalid File Title";
        case component.PLEASE_SELECT_VALID_CSV_TEXT:
          return "Please select a valid CSV file";
        default:
          return key;
      }
    });

    const intercomService = TestBed.inject(IntercomService);
    // spyOn(intercomService, "showToaster").and.callThrough();

    const dialog = TestBed.inject(MatDialog);
    const mockDialogRef = {
      disableClose: false,
      close: jasmine.createSpy("close"),
    };
    spyOn(dialog, "open").and.returnValue(mockDialogRef as any);

    const fileParser = TestBed.inject(FileParserService);
    spyOn(fileParser, "parseFileData").and.returnValue(of([{}]));

    spyOn(component, "checkProps").and.returnValue(true);
    spyOn(component, "process").and.callFake((data) => data);

    // Act
    component.onFileDropped(mockFileList);

    // Simulate the passage of time for setTimeout
    tick(1000);

    // Assert
    expect(intercomService.showToaster).not.toHaveBeenCalled();
    expect(dialog.open).toHaveBeenCalledWith(
      PopupComponent,
      jasmine.objectContaining({
        data: jasmine.objectContaining({
          title: "COMMON.PROCESSING_TITLE",
          description: "COMMON.PROCESSING_DESCRIPTION",
          fileName: mockFile.name,
          showLoading: true,
          type: TOASTER_TYPES.LOADING,
        }),
      })
    );
    expect(fileParser.parseFileData).toHaveBeenCalledWith(mockFileList, true);
    expect(mockDialogRef.close).toHaveBeenCalled();
    expect(component.loading).toBeFalsy();
  }));

  it("should show error toaster if file parsing fails and return false", fakeAsync(() => {
    // Arrange
    const mockFile = new File(["dummy content"], "test.csv", {
      type: "text/csv",
    });
    const mockFileList = [mockFile] as File[];

    // Mock services and methods
    const translateService = TestBed.inject(TranslateService);
    spyOn(translateService, "instant").and.callFake((key: string) => {
      switch (key) {
        case component.INVALID_FILE_TITLE:
          return "Invalid File Title";
        case component.PLEASE_SELECT_VALID_CSV_TEXT:
          return "Please select a valid CSV file";
        default:
          return key;
      }
    });

    const intercomService = TestBed.inject(IntercomService);
    // spyOn(intercomService, "showToaster").and.callThrough();

    const dialog = TestBed.inject(MatDialog);
    const mockDialogRef = {
      disableClose: false,
      close: jasmine.createSpy("close"),
    };
    spyOn(dialog, "open").and.returnValue(mockDialogRef as any);

    const fileParser = TestBed.inject(FileParserService);
    spyOn(fileParser, "parseFileData").and.returnValue(of([{}]));

    spyOn(component, "checkProps").and.returnValue(false); // Simulate file parsing failure

    // Act
    component.onFileDropped(mockFileList);

    // Simulate the passage of time for setTimeout
    tick(1000);

    // Assert
    expect(intercomService.showToaster).toHaveBeenCalledWith(
      "Invalid File Title",
      "Please select a valid CSV file",
      TOASTER_TYPES.ERROR
    );
    // expect(component.loading).toBeFalsy();
    expect(mockDialogRef.close).toHaveBeenCalled();
    expect(component.file).toBeNull();
  }));
  
  it('should handle file upload, process the file, and show appropriate dialogs', fakeAsync(() => {
    // Arrange
    const mockFile = new File(['dummy content'], 'test.csv', { type: 'text/csv' });
    const mockFileList = {
      0: mockFile,
      length: 1,
      item: (index: number) => mockFile,
    };
  
    const mockInputElement = {
      files: mockFileList,
      value: 'C:\\fakepath\\test.csv',
      click: jasmine.createSpy('click'),
      onchange: null
    };
  
    spyOn(document, 'getElementById').and.returnValue(mockInputElement as any);
  
    const translateService = TestBed.inject(TranslateService);
    spyOn(translateService, 'instant').and.callFake((key: string) => {
      switch (key) {
        case component.INVALID_FILE_TITLE:
          return 'Invalid File Title';
        case component.PLEASE_SELECT_VALID_CSV_TEXT:
          return 'Please select a valid CSV file';
        default:
          return key;
      }
    });
  
    const dialog = TestBed.inject(MatDialog);
    const mockDialogRef = {
      disableClose: false,
      close: jasmine.createSpy('close')
    };
    spyOn(dialog, 'open').and.returnValue(mockDialogRef as any);
  
    const fileParser = TestBed.inject(FileParserService);
    spyOn(fileParser, 'parseFileData').and.returnValue(of([{ /* mock data */ }]));
  
    spyOn(component, 'checkProps').and.returnValue(true);
    spyOn(component, 'process').and.returnValue([/* processed data */]);
  
    const intercomService = TestBed.inject(IntercomService);
    // spyOn(intercomService, 'showToaster').and.callThrough();
  
    // Act
    component.onUploadClicked();
  
    // Simulate file selection
    mockInputElement.onchange({ target: mockInputElement });
  
    // Simulate the passage of time for setTimeout
    tick(1000);
  
    // Assert
    expect(mockInputElement.click).toHaveBeenCalled();
    expect(dialog.open).toHaveBeenCalledWith(PopupComponent, jasmine.any(Object));
    expect(fileParser.parseFileData).toHaveBeenCalledWith(mockFileList);
    expect(component.dataSource).toEqual([/* processed data */]);
  
    // Check that the dialog was closed
    expect(mockDialogRef.close).toHaveBeenCalled();
    expect(component.loading).toBeFalsy();
  }));
  
  it('should show error toaster and reset values if checkProps fails', fakeAsync(() => {
    // Arrange
    const mockFile = new File(['dummy content'], 'test.csv', { type: 'text/csv' });
    const mockFileList = {
      0: mockFile,
      length: 1,
      item: (index: number) => mockFile,
    };
  
    const mockInputElement = {
      files: mockFileList,
      value: 'C:\\fakepath\\test.csv',
      click: jasmine.createSpy('click'),
      onchange: null
    };
  
    spyOn(document, 'getElementById').and.returnValue(mockInputElement as any);
  
    const translateService = TestBed.inject(TranslateService);
    spyOn(translateService, 'instant').and.callFake((key: string) => {
      switch (key) {
        case component.INVALID_FILE_TITLE:
          return 'Invalid File Title';
        case component.PLEASE_SELECT_VALID_CSV_TEXT:
          return 'Please select a valid CSV file';
        default:
          return key;
      }
    });
  
    const dialog = TestBed.inject(MatDialog);
    const mockDialogRef = {
      disableClose: false,
      close: jasmine.createSpy('close')
    };
    spyOn(dialog, 'open').and.returnValue(mockDialogRef as any);
  
    const fileParser = TestBed.inject(FileParserService);
    spyOn(fileParser, 'parseFileData').and.returnValue(of([{ /* mock data */ }]));
  
    spyOn(component, 'checkProps').and.returnValue(false);
  
    const intercomService = TestBed.inject(IntercomService);
    // spyOn(intercomService, 'showToaster').and.callThrough();
  
    // Act
    component.onUploadClicked();
  
    // Simulate file selection
    mockInputElement.onchange({ target: mockInputElement });
  
    // Simulate the passage of time for setTimeout
    tick(1000);
  
    // Assert
    expect(mockInputElement.click).toHaveBeenCalled();
    expect(dialog.open).toHaveBeenCalledWith(PopupComponent, jasmine.any(Object));
    expect(fileParser.parseFileData).toHaveBeenCalledWith(mockFileList);
  
    // Ensure the failure branch is covered
    expect(component.checkProps).toHaveBeenCalledWith(jasmine.any(Object));
    expect(intercomService.showToaster).toHaveBeenCalledWith(
      'Invalid File Title',
      'Please select a valid CSV file',
      TOASTER_TYPES.ERROR
    );
  
    expect(component.dataSource).toEqual([]);
    expect(mockDialogRef.close).toHaveBeenCalled();
    expect(component.loading).toBeFalsy();
    expect(mockInputElement.value).toBeNull();
    expect(component.file).toBeNull();
  }));










  // utttttttttttttttttttttttttttttttttttttttttttttttttttttttttt





  it('should show error toaster if no file is selected', () => {
    // Arrange
    const translateService = TestBed.inject(TranslateService);
    // const intercomService = TestBed.inject(IntercomService);
    const dialog = TestBed.inject(MatDialog);
  
    // Create spies for the methods to be tested
    spyOn(translateService, 'instant').and.callFake((key: string) => key); // Mock translation
    // spyOn(intercomService, 'showToaster'); // Spy on showToaster method
    spyOn(dialog, 'open'); // Spy on dialog.open method
  
    // Set file to null to simulate no file selected
    component.file = null;
  
    // Act
    component.uploadHWFile();
  
    // Assert
    expect(intecomspy.showToaster).toHaveBeenCalledWith(
      component.NO_FILE_SELECTED,
      component.NO_FILE_SELECTED_MESSAGE,
      TOASTER_TYPES.ERROR
    );
    expect(dialog.open).not.toHaveBeenCalled(); // No popup should be opened
  });

  it('should open uploading popup and call services to process the file when file and data are present', () => {
    // Arrange
    const dialog = TestBed.inject(MatDialog);
    const deviceControllerService = TestBed.inject(DeviceControllerService);
    const referencedatafilecontrollerservice = TestBed.inject(ReferenceDataFilesControllerService);
    const intercomService = TestBed.inject(IntercomService);
    const router = TestBed.inject(Router);
    const httpClient = TestBed.inject(HttpClient);
  
    const mockDialogRef = {
      disableClose: false,
      close: jasmine.createSpy('close'),
      afterClosed: () => ({ subscribe: f => f({}) })
    };
  
    spyOn(dialog, 'open').and.returnValue(mockDialogRef as any);
    
    spyOn(deviceControllerService, 'createFilelUpldRequestUsingPOST').and.returnValue({
      subscribe: (next: (value: any) => void, error?: (error: any) => void, complete?: () => void) => {
        if (next) next({ fileId: '123', fileStorageUrl: 'http://example.com', uploadSecurityData: 'token' });
        return { unsubscribe: () => {} };
      }
    } as any);
    
    spyOn(httpClient, 'put').and.returnValue({
      subscribe: (next: (value: any) => void, error?: (error: any) => void, complete?: () => void) => {
        if (next) next({});
        return { unsubscribe: () => {} };
      }
    } as any);
    
    spyOn(referencedatafilecontrollerservice, 'uploadReferenceDataFileUsingPOST').and.returnValue({
      subscribe: (next: (value: any) => void, error?: (error: any) => void, complete?: () => void) => {
        if (next) next({});
        return { unsubscribe: () => {} };
      }
    } as any);
    
    spyOn(referencedatafilecontrollerservice, 'dumpReferenceDataFileIntoDatabaseUsingPOST').and.returnValue({
      subscribe: (next: (value: any) => void, error?: (error: any) => void, complete?: () => void) => {
        if (next) next({});
        return { unsubscribe: () => {} };
      }
    } as any);
    
    // spyOn(intercomService, 'showToaster'); // Spy on showToaster method
    // spyOn(router, 'navigate'); // Spy on navigate method
  
    // Setup the file and data
    component.file = new File(['dummy content'], 'test.csv', { type: 'text/csv' });
    component.data = [
      {
        command: 'Command1',
        description: 'Description1',
        parameter_count: 3,
        paramters: [
          {
            dataType: 'String',
            defaultValue: '',
            name: 'Param1'
          }
        ]
      }
    ];
    component.device = {
      deviceTypeId: 1,
      deviceType: 'Type1',
      deviceTypeName: 'DeviceTypeName1'
    };
    component.selectedDevice = { deviceType: 'Type1' };
  
    // Act
    component.uploadHWFile();
  
    // Assert
    expect(dialog.open).toHaveBeenCalledWith(jasmine.any(Function), {
      data: {
        title: component.file.name,
        description: 'COMMON.REF_DATA_FILE_UPLOADING',
        fileName: component.file.name,
        showLoading: true,
        type: TOASTER_TYPES.LOADING
      }
    });
    expect(httpClient.put).toHaveBeenCalledWith('http://example.com?token', component.file, jasmine.any(Object));
    expect(referencedatafilecontrollerservice.uploadReferenceDataFileUsingPOST).toHaveBeenCalled();
    expect(referencedatafilecontrollerservice.dumpReferenceDataFileIntoDatabaseUsingPOST).toHaveBeenCalled();
    expect(router.navigate).toHaveBeenCalledWith(['/screens/device-mgmt/device-type']);
  });
  







  // lllllllllllllllllllllllllllllllllllllllllll






  it('should show failure popup and reset file if upload fails', () => {
    // Arrange
    const dialog = TestBed.inject(MatDialog);
    const deviceControllerService = TestBed.inject(DeviceControllerService);
    const referencedatafilecontrollerservice = TestBed.inject(ReferenceDataFilesControllerService);
    const intercomService = TestBed.inject(IntercomService);
    const httpClient = TestBed.inject(HttpClient);
  
    const mockDialogRef = {
      disableClose: false,
      close: jasmine.createSpy('close'),
      afterClosed: () => ({ subscribe: f => f({}) })
    };
  
    spyOn(dialog, 'open').and.returnValue(mockDialogRef as any);
    
    spyOn(deviceControllerService, 'createFilelUpldRequestUsingPOST').and.returnValue({
      subscribe: (next: (value: any) => void, error?: (error: any) => void, complete?: () => void) => {
        if (error) error({}); // Simulate error
        return { unsubscribe: () => {} };
      }
    } as any);
    
    spyOn(httpClient, 'put').and.returnValue({
      subscribe: (next: (value: any) => void, error?: (error: any) => void, complete?: () => void) => {
        if (error) error({}); // Simulate error
        return { unsubscribe: () => {} };
      }
    } as any);
  
    spyOn(referencedatafilecontrollerservice, 'uploadReferenceDataFileUsingPOST').and.returnValue({
      subscribe: (next: (value: any) => void, error?: (error: any) => void, complete?: () => void) => {
        if (error) error({}); // Simulate error
        return { unsubscribe: () => {} };
      }
    } as any);
    
    spyOn(referencedatafilecontrollerservice, 'dumpReferenceDataFileIntoDatabaseUsingPOST').and.returnValue({
      subscribe: (next: (value: any) => void, error?: (error: any) => void, complete?: () => void) => {
        if (error) error({}); // Simulate error
        return { unsubscribe: () => {} };
      }
    } as any);
    
    // spyOn(intercomService, 'showToaster'); // Spy on showToaster method
    
    // Setup the file and data
    component.file = new File(['dummy content'], 'test.csv', { type: 'text/csv' });
    component.data = [
      {
        command: 'Command1',
        description: 'Description1',
        parameter_count: 3,
        paramters: [
          {
            dataType: 'String',
            defaultValue: '',
            name: 'Param1'
          }
        ]
      }
    ];
    component.device = {
      deviceTypeId: 1,
      deviceType: 'Type1',
      deviceTypeName: 'DeviceTypeName1'
    };
    component.selectedDevice = { deviceType: 'Type1' };
  
    // Act
    component.uploadHWFile();
  
    
  });


  
  
  
  
  
  
 
  
  
  
  
  
});
