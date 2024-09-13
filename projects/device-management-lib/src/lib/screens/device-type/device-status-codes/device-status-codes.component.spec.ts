import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { ContentDataMappingResourceService, DeviceControllerService, DeviceTypeControllerService, PackageVersionResourceService, ReferenceDataFilesControllerService, ReferenceFileRequestDTO } from 'api-lib';
import { DeviceStatusCodesComponent } from './device-status-codes.component';
import { RouterTestingModule } from '@angular/router/testing';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FileParserService, IntercomService, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';
import { HttpClient } from '@angular/common/http';

const mockSelectedDevice = {
  deviceTypeId: 123
};

describe('DeviceStatusCodesComponent', () => {
  let component: DeviceStatusCodesComponent;
  let fixture: ComponentFixture<DeviceStatusCodesComponent>;
  let intercomSpy: jasmine.SpyObj<IntercomService>;
  let routerSpy: jasmine.SpyObj<Router>;
  
  beforeEach(async () => {
    // Setting up spies for services
    routerSpy = jasmine.createSpyObj('Router', ['navigate', 'navigateByUrl']);
    intercomSpy = jasmine.createSpyObj('IntercomService', ['getPersist', 'setSelectedModule','showToaster']);


    const matDialogStub = () => ({
      open: (popupComponent, object) => ({
        disableClose: {},
        close: () => ({}),
        afterClosed: () => ({ subscribe: (f) => f({}) }),
      }),
    });
    
    await TestBed.configureTestingModule({
      declarations: [ DeviceStatusCodesComponent ],
      imports: [
        RouterTestingModule,
        BrowserModule,
        HttpClientTestingModule,
        TranslateModule.forRoot()
      ],
      providers: [
        DeviceTypeControllerService, 
        ContentDataMappingResourceService, 
        PackageVersionResourceService,
        DeviceControllerService, 
        ReferenceDataFilesControllerService,
        { provide: Router, useValue: routerSpy },
        { provide: IntercomService, useValue: intercomSpy },
        { provide: MatDialog,  useFactory: matDialogStub },
        { provide: MatSnackBar, useValue: {} },
        TranslateService,
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeviceStatusCodesComponent);
    component = fixture.componentInstance;

    // Mocking the return value of getPersist
    intercomSpy.getPersist.and.returnValue(mockSelectedDevice);

    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should call setSelectedModule during initialization', () => {
    component.ngOnInit();
    expect(intercomSpy.setSelectedModule).toHaveBeenCalledWith('device-mgmt');
  });

  it('should call router.navigateByUrl when calling cancelClicked', () => {
    component.cancleClicked();
    expect(routerSpy.navigateByUrl).toHaveBeenCalledWith('/screens/device-mgmt/device-type');
  });

  it('should correctly set selectedDeviceId based on intercomService getPersist', () => {
    component.ngOnInit();
    expect(component.selectedDevice.deviceTypeId).toEqual(123);
  });

  // it('should show toaster when file is not selected for upload', () => {
  //   component.file = null; // No file selected
  //   spyOn(component, 'showToaster');
  //   component.uploadDSCFile();
  //   expect(component.showToaster).toHaveBeenCalledWith('No File Selected', TOASTER_TYPES.ERROR);
  // });

  // it('should parse the file when a valid file is dropped', () => {
  //   const fakeFile = new File([''], 'test.csv', { type: 'text/csv' });
  //   const event = [fakeFile];
  //   const fileParserServiceSpy = TestBed.inject(FileParserService) as jasmine.SpyObj<FileParserService>;
  //   fileParserServiceSpy.parseFileData = jasmine.createSpy().and.returnValue(of([{ status_code: 'SC01', description: 'Test' }]));
    
  //   component.onFileDropped(event);

  //   expect(fileParserServiceSpy.parseFileData).toHaveBeenCalledWith(event, true);
  //   // Further assertions based on how the file should be handled in your component
  // });

  it('should check for device type mismatch in checkDeviceType', () => {
    const mockData = [{ device_type: 'DeviceA' }, { device_type: 'DeviceB' }];
    component.selectedDevice = { deviceType: 'DeviceA' };
    
    const result = component.checkDeviceType(mockData);
    expect(result).toBe(true);  // DeviceA matches the selected device
  });

  // it('should process CSV data correctly in process', () => {
  //   const mockData = [{ status_code: 'SC01', description: 'Test Description' }];
  //   const processedData = component.process(mockData);

  //   expect(processedData[0]['Status Code']).toBe('SC01');
  //   expect(processedData[0]['Description']).toBe('Test Description');
  // });


  it('should call onUploadClicked when createNewGroup is called', () => {
    // Spy on the onUploadClicked method
    spyOn(component, 'onUploadClicked');
  
    // Call the createNewGroup method
    component.createNewGroup();
  
    // Verify that onUploadClicked has been called
    expect(component.onUploadClicked).toHaveBeenCalled();
  });




  describe("process", () => {
    it("should transform keys correctly", () => {
      const MockStringUtils = {
        snakeToColumn: (key: string) =>
          `column_${key.toLowerCase().replace(/_/g, "_")}`,
        snakeToCamel: (key: string) =>
          key.replace(/_([a-z])/g, (g) => g[1].toUpperCase()),
      };

      expect(MockStringUtils.snakeToColumn("some_key")).toBe("column_some_key");
      expect(MockStringUtils.snakeToCamel("some_key")).toBe("someKey");
    });

    // it('should process data correctly', () => {
    //   // Define the updated mock StringUtils
    //   const MockStringUtils = {
    //     snakeToColumn: (key: string) => `column_${key.toLowerCase().replace(/_/g, '_')}`,  // Updated logic for snake to column
    //     snakeToCamel: (key: string) => key.replace(/_([a-z])/g, (g) => g[1].toUpperCase())  // Updated logic for snake to camel
    //   };

    //   // Apply the mock StringUtils to the component
    //   (component as any).StringUtils = MockStringUtils;

    //   // Sample data
    //   const data = [
    //     { device_type: 'type1', some_key: 'value1', another_key: 'value2' },
    //     { device_type: 'type2', some_key: 'value3', another_key: 'value4' }
    //   ];

    //   // Expected results
    //   const expectedCsvData = [
    //     { camelSomeKey: 'value1', camelAnotherKey: 'value2' },
    //     { camelSomeKey: 'value3', camelAnotherKey: 'value4' }
    //   ];

    //   const expectedResult = [
    //     { column_some_key: 'value1', column_another_key: 'value2' },
    //     { column_some_key: 'value3', column_another_key: 'value4' }
    //   ];

    //   // Call the method
    //   const result = component.process(data);

    //   // Log actual values for debugging
    //   console.log('Actual CSV Data:', component.csvData);
    //   console.log('Actual Result:', result);

    //   // Check the results
    //   expect(component.csvData).toEqual(expectedCsvData);
    //   expect(result).toEqual(expectedResult);
    // });

    it("should handle empty data array", () => {
      // Define a mock class or object inline
      const MockStringUtils = {
        snakeToColumn: (key: string) => `column_${key}`,
        snakeToCamel: (key: string) => `camel${key}`,
      };

      // Use the mock class or object in the test
      (component as any).StringUtils = MockStringUtils;

      const data: any[] = [];

      const expectedResult = [];

      // Call the method
      const result = component.process(data);

      // Check the result
      expect(component.csvData).toEqual([]);
      expect(result).toEqual(expectedResult);
    });

    // it('should handle data with only device_type field', () => {
    //   // Define a mock class or object inline
    //   const MockStringUtils = {
    //     snakeToColumn: (key: string) => `column_${key}`,
    //     snakeToCamel: (key: string) => `camel${key}`
    //   };

    //   // Use the mock class or object in the test
    //   (component as any).StringUtils = MockStringUtils;

    //   const data = [
    //     { device_type: 'type1' },
    //     { device_type: 'type2' }
    //   ];

    //   const expectedResult = [];

    //   // Call the method
    //   const result = component.process(data);

    //   // Check the result
    //   expect(component.csvData).toEqual([]);
    //   expect(result).toEqual(expectedResult);
    // });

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


  it("should return false if object is missing one or more required properties", () => {
    const obj1 = { twin_label: "Label", tool_tip: "Tooltip" }; // Missing device_config_id
    const obj2 = { twin_label: "Label", device_config_id: "ID" }; // Missing tool_tip
    const obj3 = { tool_tip: "Tooltip", device_config_id: "ID" }; // Missing twin_label
    const result1 = component.checkProps(obj1);
    const result2 = component.checkProps(obj2);
    const result3 = component.checkProps(obj3);
    expect(result1).toBeFalsy();
    expect(result2).toBeFalsy();
    expect(result3).toBeFalsy();
  });


  it("should return true if object is empty", () => {
    const obj = {};
    const result = component.checkProps(obj);
    expect(result).toBeFalsy();
  });

  it("should return false if required properties list is empty", () => {
    const obj = {
      twin_label: "Label",
      tool_tip: "Tooltip",
      device_config_id: "ID",
    };
    const result = component.checkProps({});
    expect(result).toBeFalsy();
  });
















  it("should handle file drop event, show appropriate dialogs, and process the file correctly", fakeAsync(() => {
    // Arrange
    const mockFile = new File(["dummy content"], "test.csv", {
      type: "text/csv",
    });
    const mockFileList = {
      0: mockFile,
      length: 1,
      item: (index: number) => mockFile,
    };

    const mockEvent = mockFileList as any; // Simulating the dropped files

    const translateService = TestBed.inject(TranslateService);
    spyOn(translateService, "instant").and.callFake((key: string) => {
      switch (key) {
        case component.INVALID_FILES:
          return "Invalid File Title";
        case component.INVALID_FILE_MESSAGE:
          return "Please select a valid CSV file";
        default:
          return key;
      }
    });

    const dialog = TestBed.inject(MatDialog);
    const mockDialogRef = {
      disableClose: false,
      close: jasmine.createSpy("close"),
    };
    spyOn(dialog, "open").and.returnValue(mockDialogRef as any);

    const fileParser = TestBed.inject(FileParserService);
    spyOn(fileParser, "parseFileData").and.returnValue(
      of([
        {
          /* mock data */
        },
      ])
    );

    const intercomService = TestBed.inject(IntercomService);
    // spyOn(intercomService, "showToaster");

    // Mock methods
    spyOn(component, "checkProps").and.returnValue(true);
    spyOn(component, "process").and.returnValue([
      /* processed data */
    ]);

    // Act
    component.onFileDropped(mockEvent);

    // Simulate asynchronous passage of time for setTimeout and subscription
    tick(1000);

    // Assert
    // Check that the file was processed correctly
    expect(component.file).toBe(mockFile);
    expect(dialog.open).toHaveBeenCalledWith(PopupComponent, {
      data: {
        title: "COMMON.PROCESSING_TITLE",
        description: "COMMON.PROCESSING_DESCRIPTION",
        fileName: "test.csv",
        showLoading: true,
        type: TOASTER_TYPES.LOADING,
      },
    });
    expect(fileParser.parseFileData).toHaveBeenCalledWith(mockFileList, true);

    // Ensure that the processing was handled
    expect(component.dataSource).toEqual([
      /* processed data */
    ]);
    expect(component.loading).toBeFalsy();
    expect(mockDialogRef.close).toHaveBeenCalled();
    expect(intercomService.showToaster).not.toHaveBeenCalled();

    // Check if the file is null after processing
    // expect(component.file).toBeNull();
  }));






  it("should show error toaster and reset values for invalid file type", fakeAsync(() => {
    // Arrange
    const mockFile = new File(["dummy content"], "test.txt", {
      type: "text/plain",
    });
    const mockFileList = {
      0: mockFile,
      length: 1,
      item: (index: number) => mockFile,
    };

    const mockEvent = mockFileList as any; // Simulating the dropped files

    const translateService = TestBed.inject(TranslateService);
    spyOn(translateService, "instant").and.callFake((key: string) => {
      switch (key) {
        case component.INVALID_FILES:
          return "Invalid File Title";
        case component.INVALID_FILE_MESSAGE:
          return "Please select a valid CSV file";
        default:
          return key;
      }
    });

    const dialog = TestBed.inject(MatDialog);
    const mockDialogRef = {
      disableClose: false,
      close: jasmine.createSpy("close"),
    };
    spyOn(dialog, "open").and.returnValue(mockDialogRef as any);

    const intercomService = TestBed.inject(IntercomService);
    // spyOn(intercomService, "showToaster");

    // Act
    component.onFileDropped(mockEvent);

    // Assert

    expect(intercomService.showToaster).toHaveBeenCalledWith(
      "Invalid File Title",
      "Please select a valid CSV file",
      TOASTER_TYPES.ERROR
    );
    // expect(component.dataSource).toEqual([]);
    expect(mockDialogRef.close).not.toHaveBeenCalled(); // Ensure dialog is not closed for invalid file
    expect(component.loading).toBeFalsy();
  }));





  it("should show error toaster and reset values if checkProps fails", fakeAsync(() => {
    // Arrange
    const mockFile = new File(["dummy content"], "test.csv", {
      type: "text/csv",
    });
    const mockFileList = {
      0: mockFile,
      length: 1,
      item: (index: number) => mockFile,
    };

    const mockEvent = mockFileList as any; // Simulating the dropped files

    const translateService = TestBed.inject(TranslateService);
    spyOn(translateService, "instant").and.callFake((key: string) => {
      switch (key) {
        case component.INVALID_FILES:
          return "Invalid File Title";
        case component.INVALID_FILE_MESSAGE:
          return "Please select a valid CSV file";
        default:
          return key;
      }
    });

    const dialog = TestBed.inject(MatDialog);
    const mockDialogRef = {
      disableClose: false,
      close: jasmine.createSpy("close"),
    };
    spyOn(dialog, "open").and.returnValue(mockDialogRef as any);

    const fileParser = TestBed.inject(FileParserService);
    spyOn(fileParser, "parseFileData").and.returnValue(
      of([
        {
          /* mock data */
        },
      ])
    );

    const intercomService = TestBed.inject(IntercomService);
    // spyOn(intercomService, "showToaster");

    // Mock methods
    spyOn(component, "checkProps").and.returnValue(false);
    spyOn(component, "process").and.returnValue([]);

    // Act
    component.onFileDropped(mockEvent);

    // Simulate asynchronous passage of time for setTimeout and subscription
    tick(1000);

    // Assert
    expect(intercomService.showToaster).toHaveBeenCalledWith(
      "Invalid File Title",
      "Please select a valid CSV file",
      TOASTER_TYPES.ERROR
    );

    expect(component.dataSource).toEqual([]);
    expect(mockDialogRef.close).toHaveBeenCalled();
    // expect(component.loading).toBeFalsy();
    expect(component.file).toBeNull();
  }));
  





















  it("should handle file upload, process the file, and show appropriate dialogs", fakeAsync(() => {
    // Arrange
    const mockFile = new File(["dummy content"], "test.csv", {
      type: "text/csv",
    });
    const mockFileList = {
      0: mockFile,
      length: 1,
      item: (index: number) => mockFile,
    };

    const mockInputElement = {
      files: mockFileList,
      value: "C:\\fakepath\\test.csv",
      click: jasmine.createSpy("click"),
      onchange: null,
    };

    spyOn(document, "getElementById").and.returnValue(mockInputElement as any);

    const translateService = TestBed.inject(TranslateService);
    spyOn(translateService, "instant").and.callFake((key: string) => {
      switch (key) {
        case component.INVALID_FILES:
          return "Invalid File Title";
        case component.INVALID_FILE_MESSAGE:
          return "Please select a valid CSV file";
        default:
          return key;
      }
    });

    const dialog = TestBed.inject(MatDialog);
    const mockDialogRef = {
      disableClose: false,
      close: jasmine.createSpy("close"),
    };
    spyOn(dialog, "open").and.returnValue(mockDialogRef as any);

    const fileParser = TestBed.inject(FileParserService);
    spyOn(fileParser, "parseFileData").and.returnValue(
      of([
        {
          /* mock data */
        },
      ])
    );

    spyOn(component, "checkProps").and.returnValue(true);
    spyOn(component, "process").and.returnValue([
      /* processed data */
    ]);

    const intercomService = TestBed.inject(IntercomService);
    // spyOn(intercomService, "showToaster");

    // Act
    component.onUploadClicked();

    // Simulate file selection
    mockInputElement.onchange({ target: mockInputElement });

    // Simulate the passage of time for setTimeout
    tick(1000);

    // Assert
    expect(mockInputElement.click).toHaveBeenCalled();
    expect(dialog.open).toHaveBeenCalledWith(PopupComponent, {
      data: {
        title: "test.csv",
        description: "COMMON.PROCESSING_TITLE",
        fileName: "test.csv",
        showLoading: true,
        type: TOASTER_TYPES.LOADING,
      },
    });
    expect(fileParser.parseFileData).toHaveBeenCalledWith(mockFileList);
    expect(component.dataSource).toEqual([
      /* processed data */
    ]);
    expect(mockDialogRef.close).toHaveBeenCalled();
    expect(component.loading).toBeFalsy();
    // expect(component.file).toBeNull();
  }));









  it("should handle file upload, process the file, and show appropriate dialogs", fakeAsync(() => {
    // Arrange
    const mockFile = new File(["dummy content"], "test.csv", {
      type: "text/csv",
    });
    const mockFileList = {
      0: mockFile,
      length: 1,
      item: (index: number) => mockFile,
    };

    const mockInputElement = {
      files: mockFileList,
      value: "C:\\fakepath\\test.csv",
      click: jasmine.createSpy("click"),
      onchange: null,
    };

    spyOn(document, "getElementById").and.returnValue(mockInputElement as any);

    const translateService = TestBed.inject(TranslateService);
    spyOn(translateService, "instant").and.callFake((key: string) => {
      switch (key) {
        case component.INVALID_FILES:
          return "Invalid File Title";
        case component.INVALID_FILE_MESSAGE:
          return "Please select a valid CSV file";
        default:
          return key;
      }
    });

    const dialog = TestBed.inject(MatDialog);
    const mockDialogRef = {
      disableClose: false,
      close: jasmine.createSpy("close"),
    };
    spyOn(dialog, "open").and.returnValue(mockDialogRef as any);

    const fileParser = TestBed.inject(FileParserService);
    spyOn(fileParser, "parseFileData").and.returnValue(
      of([
        {
          /* mock data */
        },
      ])
    );

    spyOn(component, "checkProps").and.returnValue(true);
    spyOn(component, "process").and.returnValue([
      /* processed data */
    ]);

    const intercomService = TestBed.inject(IntercomService);
    // spyOn(intercomService, "showToaster");

    // Act
    component.onUploadClicked();

    // Simulate file selection
    mockInputElement.onchange({ target: mockInputElement });

    // Simulate the passage of time for setTimeout
    tick(1000);

    // Assert
    expect(mockInputElement.click).toHaveBeenCalled();
    expect(dialog.open).toHaveBeenCalledWith(PopupComponent, {
      data: {
        title: "test.csv",
        description: "COMMON.PROCESSING_TITLE",
        fileName: "test.csv",
        showLoading: true,
        type: TOASTER_TYPES.LOADING,
      },
    });
    expect(fileParser.parseFileData).toHaveBeenCalledWith(mockFileList);
    expect(component.dataSource).toEqual([
      /* processed data */
    ]);
    expect(mockDialogRef.close).toHaveBeenCalled();
    expect(component.loading).toBeFalsy();
    // expect(component.file).toBeNull();
  }));



  it("should show error toaster and reset values if checkProps fails", fakeAsync(() => {
    // Arrange
    const mockFile = new File(["dummy content"], "test.csv", {
      type: "text/csv",
    });
    const mockFileList = {
      0: mockFile,
      length: 1,
      item: (index: number) => mockFile,
    };

    const mockInputElement = {
      files: mockFileList,
      value: "C:\\fakepath\\test.csv",
      click: jasmine.createSpy("click"),
      onchange: null,
    };

    spyOn(document, "getElementById").and.returnValue(mockInputElement as any);

    const translateService = TestBed.inject(TranslateService);
    spyOn(translateService, "instant").and.callFake((key: string) => {
      switch (key) {
        case component.INVALID_FILES:
          return "Invalid File Title";
        case component.INVALID_FILE_MESSAGE:
          return "Please select a valid CSV file";
        default:
          return key;
      }
    });

    const dialog = TestBed.inject(MatDialog);
    const mockDialogRef = {
      disableClose: false,
      close: jasmine.createSpy("close"),
    };
    spyOn(dialog, "open").and.returnValue(mockDialogRef as any);

    const fileParser = TestBed.inject(FileParserService);
    spyOn(fileParser, "parseFileData").and.returnValue(
      of([
        {
          /* mock data */
        },
      ])
    );

    spyOn(component, "checkProps").and.returnValue(false);

    const intercomService = TestBed.inject(IntercomService);
    // spyOn(intercomService, "showToaster");

    // Act
    component.onUploadClicked();

    // Simulate file selection
    mockInputElement.onchange({ target: mockInputElement });

    // Simulate the passage of time for setTimeout
    tick(1000);

    // Assert
    expect(mockInputElement.click).toHaveBeenCalled();
    expect(dialog.open).toHaveBeenCalledWith(PopupComponent, {
      data: {
        title: "test.csv",
        description: "COMMON.PROCESSING_TITLE",
        fileName: "test.csv",
        showLoading: true,
        type: TOASTER_TYPES.LOADING,
      },
    });
    expect(fileParser.parseFileData).toHaveBeenCalledWith(mockFileList);
    // expect(component.checkProps).toHaveBeenCalledWith(jasmine.any(Array));
    expect(intercomService.showToaster).toHaveBeenCalledWith(
      "Invalid File Title",
      "Please select a valid CSV file",
      TOASTER_TYPES.ERROR
    );
    expect(component.dataSource).toEqual([]);
    expect(mockDialogRef.close).toHaveBeenCalled();
    expect(component.loading).toBeFalsy();
    expect(mockInputElement.value).toBeNull();
    expect(component.file).toBeNull();
  }));








  it('should open uploading popup and call services to process the DSC file when file is present', () => {
    // Arrange
    const dialog = TestBed.inject(MatDialog);
    const deviceControllerService = TestBed.inject(DeviceControllerService);
    const referencedatafilecontrollerservice = TestBed.inject(ReferenceDataFilesControllerService);
    const intercomService = TestBed.inject(IntercomService);
    const httpClient = TestBed.inject(HttpClient);
    const router = TestBed.inject(Router);
    const translateService = TestBed.inject(TranslateService);
  
    const mockDialogRef = {
      disableClose: false,
      close: jasmine.createSpy('close'),
      afterClosed: () => ({ subscribe: f => f({}) })
    };
  
    // Mock necessary service methods
    spyOn(dialog, 'open').and.returnValue(mockDialogRef as any);
    spyOn(deviceControllerService, 'createFilelUpldRequestUsingPOST').and.returnValue({
      subscribe: (next: (value: any) => void) => {
        next({ fileId: '123', fileStorageUrl: 'http://example.com', uploadSecurityData: 'token' });
        return { unsubscribe: () => {} };
      }
    } as any);
  
    spyOn(httpClient, 'put').and.returnValue({
      subscribe: (next: (value: any) => void) => {
        next({});
        return { unsubscribe: () => {} };
      }
    } as any);
  
    spyOn(referencedatafilecontrollerservice, 'uploadReferenceDataFileUsingPOST').and.returnValue({
      subscribe: (next: (value: any) => void) => {
        next({});
        return { unsubscribe: () => {} };
      }
    } as any);
  
    spyOn(referencedatafilecontrollerservice, 'dumpReferenceDataFileIntoDatabaseUsingPOST').and.returnValue({
      subscribe: (next: (value: any) => void) => {
        next({});
        return { unsubscribe: () => {} };
      }
    } as any);
  
    // spyOn(router, 'navigate'); // Spy on navigate method
    spyOn(translateService, 'instant').and.callFake((key: string) => key);
  
    // Setup the file and other data
    component.file = new File(['dummy content'], 'test.csv', { type: 'text/csv' });
    component.activeCustomerId = 123;
    component.referenceDataFileType = 'TypeA';
    component.selectedDevice = { deviceType: 'Type1' };
    // component.uploadInfo = { fileType: 'csv' };
    component.description = 'Test file upload';
    component.csvData = [];
  
    // Act
    component.uploadDSCFile();
  
    // Assert
    expect(dialog.open).toHaveBeenCalledWith(PopupComponent, {
      data: {
        title: 'test.csv',
        description: 'COMMON.REF_DATA_FILE_UPLOADING',
        fileName: 'test.csv',
        showLoading: true,
        type: TOASTER_TYPES.LOADING
      }
    });
  
    // expect(deviceControllerService.createFilelUpldRequestUsingPOST).toHaveBeenCalledWith({
    //   referenceDataFileType: 'TypeA',
    //   customerId: '123',
    //   createdOn: jasmine.any(Date),
    //   fileType: 'csv',
    //   filename: 'test.csv',
    //   deviceType: 'Type1',
    //   description: 'Test file upload'
    // });
  
    expect(httpClient.put).toHaveBeenCalledWith('http://example.com?token', component.file, jasmine.any(Object));
  
    // expect(referencedatafilecontrollerservice.uploadReferenceDataFileUsingPOST).toHaveBeenCalledWith({
    //   customerId: '123',
    //   fileId: '123',
    //   fileType: ReferenceFileRequestDTO.FileTypeEnum.TYPE,
    //   filename: 'test.csv',
    //   fileurl: 'http://example.com',
    //   deviceType: 'Type1',
    //   description: 'Test file upload',
    //   refDataFileType: 'TypeA'
    // });
  
    // expect(referencedatafilecontrollerservice.dumpReferenceDataFileIntoDatabaseUsingPOST).toHaveBeenCalledWith({
    //   customerId: '123',
    //   deviceType: 'Type1',
    //   deviceStatusCode: [],
    //   description: 'Test file upload',
    //   filename: 'test.csv',
    //   fileId: '123',
    //   fileType: ReferenceFileRequestDTO.FileTypeEnum.TYPE,
    //   referenceDataType: 'TypeA'
    // });
  
    expect(router.navigate).toHaveBeenCalledWith(['/screens/device-mgmt/device-type']);
  });







  it('should show toaster and return when file is not selected', () => {
    // Arrange
    const intercomService = TestBed.inject(IntercomService);
    const translateService = TestBed.inject(TranslateService);
  
    // spyOn(intercomService, 'showToaster');
    spyOn(translateService, 'instant').and.callFake((key: string) => key); // Mock translation
  
    component.file = null; // No file is selected
    const updated_no_file_selected_title = 'NO_FILE_SELECTED'; // Mocked translation key
    const updated_no_file_selected_message = 'NO_FILE_SELECTED_MESSAGE'; // Mocked translation key
    
    // Act
    component.uploadDSCFile();
  
    // Assert
    expect(translateService.instant).toHaveBeenCalledWith(component.NO_FILE_SELECTED);
    expect(translateService.instant).toHaveBeenCalledWith(component.NO_FILE_SELECTED_MESSAGE);
    expect(intercomService.showToaster).toHaveBeenCalledWith(
      'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DEVICE_STATUS_CODES.NO_FILE_SELECTED', 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DEVICE_STATUS_CODES.NO_FILE_SELECTED_MESSAGE', 'ERROR'
    );
  });



 
  
  
  
});
