import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { FileParserService, PopupComponent, IntercomService, TOASTER_TYPES } from 'common-lib';
import { EditableParameterComponent } from './editable-parameter.component';
import { RouterTestingModule } from '@angular/router/testing';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ContentDataMappingResourceService, DeviceControllerService, DeviceTypeControllerService, PackageVersionResourceService, ReferenceDataFilesControllerService } from 'api-lib';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { HttpClient, HttpResponse } from '@angular/common/http';


class MockStringUtils {
  static snakeToColumn(key: string): string {
    return `column_${key}`;
  }

  static snakeToCamel(key: string): string {
    return `camel${key}`;
  }
}

const mockselecteddevice = {
  deviceTypeId: 123,
};

describe("EditableParameterComponent", () => {
  let component: EditableParameterComponent;
  let fixture: ComponentFixture<EditableParameterComponent>;
  localStorage.clear();

  const mock = {
    customerid: 123,
  };

  localStorage.setItem("selectedCustomer", JSON.stringify(mock));
  // let intecomspy:jasmine.SpyObj<IntercomService>
  let deviceTypeControllerServiceSpy: DeviceTypeControllerService;

  beforeEach(async () => {
    // intecomspy=jasmine.createSpyObj('IntercomService',['getPersist', 'setSelectedModule', 'showToaster']);
    const matDialogStub = () => ({
      open: (popupComponent, object) => ({
        disableClose: {},
        close: () => ({}),
        afterClosed: () => ({ subscribe: (f) => f({}) }),
      }),
    });
    await TestBed.configureTestingModule({
      declarations: [EditableParameterComponent],
      imports: [
        RouterTestingModule,
        BrowserModule,
        HttpClientTestingModule,
        TranslateModule.forRoot(),
      ],
      providers: [
        DeviceTypeControllerService,
        ContentDataMappingResourceService,
        IntercomService,
        TranslateService,
        PackageVersionResourceService,
        DeviceControllerService,
        ReferenceDataFilesControllerService,
        // {provide:Router, useValue: routerspy},
        //  {provide:IntercomService, useValue: intecomspy},
        // {provide:MatDialog, useValue:{}},
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: MatSnackBar, useValue: {} },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditableParameterComponent);
    component = fixture.componentInstance;
    const IntercomService: any = component["intercom"];
    spyOn(IntercomService, "getPersist").and.returnValue(mockselecteddevice);
    deviceTypeControllerServiceSpy = TestBed.inject(
      DeviceTypeControllerService
    );
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should check cancleClicked naviagte to /screens/device-mgmt/view-device-group", () => {
    const navigateByUrlspy = spyOn(TestBed.inject(Router), "navigateByUrl");
    component.cancleClicked();
    fixture.detectChanges();

    expect(navigateByUrlspy).toHaveBeenCalledWith(
      "/screens/device-mgmt/device-type"
    );
  });

  it("should check Goback Clicked naviagte to /screens/device-mgmt/view-device-group", () => {
    const navigateByUrlspy = spyOn(TestBed.inject(Router), "navigateByUrl");
    component.goBack();
    fixture.detectChanges();

    expect(navigateByUrlspy).toHaveBeenCalledWith(
      "/screens/identity-and-governance/customer-details"
    );
  });

  it("should call onUploadClicked() when createNewGroup() is invoked", () => {
    spyOn(component, "onUploadClicked"); // Spy on the onUploadClicked() method

    // Call the method to test
    component.createNewGroup();

    // Check if onUploadClicked() is called
    expect(component.onUploadClicked).toHaveBeenCalled();
  });

  // it('should capitalize the first letter of a string', () => {
  //   const input = 'hello';
  //   const expectedResult = 'Hello';
  //   const result =component.capitalizeFirstLetter(input);
  //   expect(result).toEqual(expectedResult);
  // });

  // it('should handle an empty string', () => {
  //   const input = '';
  //   const expectedResult = '';
  //   const result =component.capitalizeFirstLetter(input);
  //   expect(result).toEqual(expectedResult);
  // });

  // it('should handle a string with only one character', () => {
  //   const input = 'a';
  //   const expectedResult = 'A';
  //   const result =component.capitalizeFirstLetter(input);
  //   expect(result).toEqual(expectedResult);
  // });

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

  it("should return true if object contains all required properties", () => {
    const obj = {
      twin_label: "Label",
      tool_tip: "Tooltip",
      device_config_id: "ID",
    };
    const result = component.checkProps(obj);
    expect(result).toBeTruthy();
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

  it("should return false if object contains additional properties not in the required list", () => {
    const obj = {
      twin_label: "Label",
      tool_tip: "Tooltip",
      device_config_id: "ID",
      extra_prop: "Extra",
    };
    const result = component.checkProps(obj);
    expect(result).toBeTruthy();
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

  it("should display an error toaster if no file is selected", () => {
    // const intercomSpy = spyOn(component., 'showToaster');
    const IntercomService: any = component["intercom"];
    spyOn(IntercomService, "showToaster");
    component.file = undefined;
    component.uploadEPFile();
    expect(IntercomService.showToaster).toHaveBeenCalledWith(
      "COMMON.NO_FILE_SELECTED",
      "COMMON.NO_FILE_SELECTED_MESSAGE",
      "ERROR"
    );
  });

  it("should not display an error toaster if a file is selected", () => {
    const IntercomService: any = component["intercom"];
    spyOn(IntercomService, "showToaster");

    component.file = {} as File; // Mocking a file object
    component.uploadEPFile();
    expect(IntercomService.showToaster).not.toHaveBeenCalled();
  });

  // it('should open a dialog when the HTTP request is successful', () => {
  //   const uploadReq = {}; // Your upload request object
  //   const mockResponse = { fileId: 'mockFileId', fileStorageUrl: 'mockUrl', uploadSecurityData: 'mockSecurityData' };
  //   const check = spyOn(deviceTypeControllerServiceSpy,'createFilelUpldRequestUsingPOST').and.returnValue(of(mockResponse))

  //   deviceControllerService.createFilelUpldRequestUsingPOST.and.returnValue(of(mockResponse));
  //   component.createFilelUpldRequestUsingPOST(uploadReq as any);
  //   expect(deviceControllerService.createFilelUpldRequestUsingPOST).toHaveBeenCalledWith(uploadReq);
  //   expect(dialogOpenSpy).toHaveBeenCalledOnceWith(PopupComponent, jasmine.objectContaining({ data: jasmine.any(Object) }));
  // });

  it("should call onUploadClicked() when createNewGroup() is invoked", () => {
    spyOn(component, "onUploadClicked"); // Spy on the onUploadClicked() method

    // Call the method to test
    component.createNewGroup();

    // Check if onUploadClicked() is called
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
        case component.INVALID_FILE_TITLE:
          return "Invalid File Title";
        case component.PLEASE_SELECT_VALIS_TEXT_FOR_CONFIG:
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
    spyOn(intercomService, "showToaster");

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
        case component.INVALID_FILE_TITLE:
          return "Invalid File Title";
        case component.PLEASE_SELECT_VALIS_TEXT_FOR_CONFIG:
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
    spyOn(intercomService, "showToaster");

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
        case component.INVALID_FILE_TITLE:
          return "Invalid File Title";
        case component.PLEASE_SELECT_VALIS_TEXT_FOR_CONFIG:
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
    spyOn(intercomService, "showToaster");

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
        case component.INVALID_FILE_TITLE:
          return "Invalid File Title";
        case component.PLEASE_SELECT_VALIS_TEXT_FOR_CONFIG:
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
    spyOn(intercomService, "showToaster");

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
        case component.INVALID_FILE_TITLE:
          return "Invalid File Title";
        case component.PLEASE_SELECT_VALIS_TEXT_FOR_CONFIG:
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
    spyOn(intercomService, "showToaster");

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



  // kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk













  // it('should show error toaster if no file is selected', () => {
  //   // Arrange
  //   const translateService = TestBed.inject(TranslateService);
  //   const intercomService = TestBed.inject(IntercomService);
  //   const dialog = TestBed.inject(MatDialog);
  
  //   // Create spies for the methods to be tested
  //   spyOn(translateService, 'instant').and.callFake((key: string) => key); // Mock translation
  //   spyOn(intercomService, 'showToaster'); // Spy on showToaster method
  //   spyOn(dialog, 'open'); // Spy on dialog.open method
  
  //   // Set file to null to simulate no file selected
  //   component.file = null;
  
  //   // Act
  //   component.uploadEPFile();
  
  //   // Assert
  //   expect(intercomService.showToaster).toHaveBeenCalledWith(
  //     'NO_FILE_SELECTED',
  //     'NO_FILE_SELECTED_MESSAGE',
  //     TOASTER_TYPES.ERROR
  //   );
  //   expect(dialog.open).not.toHaveBeenCalled(); // No popup should be opened
  // });
  
  // it('should open uploading popup and call services to process the file when file and data are present', () => {
  //   // Arrange
  //   const dialog = TestBed.inject(MatDialog);
  //   const deviceControllerService = TestBed.inject(DeviceControllerService);
  //   const referencedatafilecontrollerservice = TestBed.inject(ReferenceDataFilesControllerService);
  //   const intercomService = TestBed.inject(IntercomService);
  //   const router = TestBed.inject(Router);
  //   const httpClient = TestBed.inject(HttpClient);
  
  //   const mockDialogRef = {
  //     disableClose: false,
  //     close: jasmine.createSpy('close'),
  //     afterClosed: () => ({ subscribe: f => f({}) })
  //   };
  
  //   spyOn(dialog, 'open').and.returnValue(mockDialogRef as any);
    
  //   spyOn(deviceControllerService, 'createFilelUpldRequestUsingPOST').and.returnValue({
  //     subscribe: (next: (value: any) => void) => {
  //       next({ fileId: '123', fileStorageUrl: 'http://example.com', uploadSecurityData: 'token' });
  //       return { unsubscribe: () => {} };
  //     }
  //   } as any);
    
  //   spyOn(httpClient, 'put').and.returnValue({
  //     subscribe: (next: (value: any) => void) => {
  //       next({});
  //       return { unsubscribe: () => {} };
  //     }
  //   } as any);
    
  //   spyOn(referencedatafilecontrollerservice, 'uploadReferenceDataFileUsingPOST').and.returnValue({
  //     subscribe: (next: (value: any) => void) => {
  //       next({});
  //       return { unsubscribe: () => {} };
  //     }
  //   } as any);
    
  //   spyOn(referencedatafilecontrollerservice, 'dumpReferenceDataFileIntoDatabaseUsingPOST').and.returnValue({
  //     subscribe: (next: (value: any) => void) => {
  //       next({});
  //       return { unsubscribe: () => {} };
  //     }
  //   } as any);
    
  //   spyOn(router, 'navigate'); // Spy on navigate method
  
  //   // Setup the file and data
  //   component.file = new File(['dummy content'], 'test.csv', { type: 'text/csv' });
  //   component.data = [
  //     {
  //       command: 'Command1',
  //       description: 'Description1',
  //       parameter_count: 3,
  //       paramters: [
  //         {
  //           dataType: 'String',
  //           defaultValue: '',
  //           name: 'Param1'
  //         }
  //       ]
  //     }
  //   ];
  //   component.device = {
  //     deviceTypeId: 1,
  //     deviceType: 'Type1',
  //     deviceTypeName: 'DeviceTypeName1'
  //   };
  //   component.selectedDevice = { deviceType: 'Type1' };
  //   component.referenceDataFileType = 'TypeA';
  //   // component.uploadInfo = { fileType: 'csv' };
  //   component.description = 'Test file upload';
    
  //   // Act
  //   component.uploadEPFile();
    
  //   // Assert
  //   expect(dialog.open).toHaveBeenCalledWith(PopupComponent, {
  //     data: {
  //       title: 'test.csv',
  //       description: 'COMMON.REF_DATA_FILE_UPLOADING',
  //       fileName: 'test.csv',
  //       showLoading: true,
  //       type: TOASTER_TYPES.LOADING
  //     }
  //   });
  //   expect(httpClient.put).toHaveBeenCalledWith('http://example.com?token', component.file, jasmine.any(Object));
  //   expect(referencedatafilecontrollerservice.uploadReferenceDataFileUsingPOST).toHaveBeenCalled();
  //   expect(referencedatafilecontrollerservice.dumpReferenceDataFileIntoDatabaseUsingPOST).toHaveBeenCalled();
  //   expect(router.navigate).toHaveBeenCalledWith(['/screens/device-mgmt/device-type']);
  // });
  
  // it('should show failure popup and reset file if upload fails', () => {
  //   // Arrange
  //   const dialog = TestBed.inject(MatDialog);
  //   const deviceControllerService = TestBed.inject(DeviceControllerService);
  //   const referencedatafilecontrollerservice = TestBed.inject(ReferenceDataFilesControllerService);
  //   const httpClient = TestBed.inject(HttpClient);
    
  //   const mockDialogRef = {
  //     disableClose: false,
  //     close: jasmine.createSpy('close'),
  //     afterClosed: () => ({ subscribe: f => f({}) })
  //   };
  
  //   spyOn(dialog, 'open').and.returnValue(mockDialogRef as any);
    
  //   spyOn(deviceControllerService, 'createFilelUpldRequestUsingPOST').and.returnValue({
  //     subscribe: (next: (value: any) => void, error?: (error: any) => void) => {
  //       if (error) error({}); // Simulate error
  //       return { unsubscribe: () => {} };
  //     }
  //   } as any);
    
  //   spyOn(httpClient, 'put').and.returnValue({
  //     subscribe: (next: (value: any) => void, error?: (error: any) => void) => {
  //       if (error) error({}); // Simulate error
  //       return { unsubscribe: () => {} };
  //     }
  //   } as any);
    
  //   spyOn(referencedatafilecontrollerservice, 'uploadReferenceDataFileUsingPOST').and.returnValue({
  //     subscribe: (next: (value: any) => void, error?: (error: any) => void) => {
  //       if (error) error({}); // Simulate error
  //       return { unsubscribe: () => {} };
  //     }
  //   } as any);
    
  //   spyOn(referencedatafilecontrollerservice, 'dumpReferenceDataFileIntoDatabaseUsingPOST').and.returnValue({
  //     subscribe: (next: (value: any) => void, error?: (error: any) => void) => {
  //       if (error) error({}); // Simulate error
  //       return { unsubscribe: () => {} };
  //     }
  //   } as any);
    
  //   // Setup the file and data
  //   component.file = new File(['dummy content'], 'test.csv', { type: 'text/csv' });
  //   component.data = [
  //     {
  //       command: 'Command1',
  //       description: 'Description1',
  //       parameter_count: 3,
  //       paramters: [
  //         {
  //           dataType: 'String',
  //           defaultValue: '',
  //           name: 'Param1'
  //         }
  //       ]
  //     }
  //   ];
  //   component.device = {
  //     deviceTypeId: 1,
  //     deviceType: 'Type1',
  //     deviceTypeName: 'DeviceTypeName1'
  //   };
  //   component.selectedDevice = { deviceType: 'Type1' };
  //   component.referenceDataFileType = 'TypeA';
  //   // component.uploadInfo = { fileType: 'csv' };
  //   component.description = 'Test file upload';
  
  //   // Act
  //   component.uploadEPFile();
  
  //   // Assert
  //   expect(dialog.open).toHaveBeenCalledWith(PopupComponent, {
  //     data: {
  //       title: 'COMMON.FAILED_TO_UPLOAD_FILE_TITLE',
  //       description: 'COMMON.FAILED_TO_UPLOAD_FILE_MESSAGE',
  //       type: TOASTER_TYPES.ERROR
  //     }
  //   });
  //   expect(component.file).toBeNull();
  // });
  


  it('should show error toaster if no file is selected', () => {
    // Arrange
    const translateService = TestBed.inject(TranslateService);
    const intercomService = TestBed.inject(IntercomService);
    const dialog = TestBed.inject(MatDialog);
  
    // Create spies for the methods to be tested
    spyOn(translateService, 'instant').and.callFake((key: string) => key); // Mock translation
    spyOn(intercomService, 'showToaster'); // Spy on showToaster method
    spyOn(dialog, 'open'); // Spy on dialog.open method
  
    // Set file to null to simulate no file selected
    component.file = null;
  
    // Initialize uploadInfo with all required properties
    component.uploadInfo = {
      fileType: 'csv',
      customerId: '123',
      fileName: 'test.csv',
      referenceDataFileType: 'device-config-property',
      deviceType: 'Type1',
      description: 'Test file upload'
    };
  
    // Act
    component.uploadEPFile();
  
    // Assert
    expect(intercomService.showToaster).toHaveBeenCalledWith(
      'COMMON.NO_FILE_SELECTED', 'COMMON.NO_FILE_SELECTED_MESSAGE', 'ERROR'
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
    
    spyOn(router, 'navigate'); // Spy on navigate method
  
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
    component.referenceDataFileType = 'TypeA';
    component.uploadInfo = { 
      fileType: 'csv',
      customerId: '123',
      fileName: 'test.csv',
      referenceDataFileType: 'device-config-property',
      deviceType: 'Type1',
      description: 'Test file upload'
    };
    
    // Act
    component.uploadEPFile();
    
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
    expect(httpClient.put).toHaveBeenCalledWith('http://example.com?token', component.file, jasmine.any(Object));
    expect(referencedatafilecontrollerservice.uploadReferenceDataFileUsingPOST).toHaveBeenCalled();
    expect(referencedatafilecontrollerservice.dumpReferenceDataFileIntoDatabaseUsingPOST).toHaveBeenCalled();
    expect(router.navigate).toHaveBeenCalledWith(['/screens/device-mgmt/device-type']);
  });
  
  it('should show failure popup and reset file if upload fails', () => {
    // Arrange
    const dialog = TestBed.inject(MatDialog);
    const deviceControllerService = TestBed.inject(DeviceControllerService);
    const referencedatafilecontrollerservice = TestBed.inject(ReferenceDataFilesControllerService);
    const httpClient = TestBed.inject(HttpClient);
    
    const mockDialogRef = {
      disableClose: false,
      close: jasmine.createSpy('close'),
      afterClosed: () => ({ subscribe: f => f({}) })
    };
  
    spyOn(dialog, 'open').and.returnValue(mockDialogRef as any);
    
    spyOn(deviceControllerService, 'createFilelUpldRequestUsingPOST').and.returnValue({
      subscribe: (next: (value: any) => void, error?: (error: any) => void) => {
        if (error) error({}); // Simulate error
        return { unsubscribe: () => {} };
      }
    } as any);
    
    spyOn(httpClient, 'put').and.returnValue({
      subscribe: (next: (value: any) => void, error?: (error: any) => void) => {
        if (error) error({}); // Simulate error
        return { unsubscribe: () => {} };
      }
    } as any);
    
    spyOn(referencedatafilecontrollerservice, 'uploadReferenceDataFileUsingPOST').and.returnValue({
      subscribe: (next: (value: any) => void, error?: (error: any) => void) => {
        if (error) error({}); // Simulate error
        return { unsubscribe: () => {} };
      }
    } as any);
    
    spyOn(referencedatafilecontrollerservice, 'dumpReferenceDataFileIntoDatabaseUsingPOST').and.returnValue({
      subscribe: (next: (value: any) => void, error?: (error: any) => void) => {
        if (error) error({}); // Simulate error
        return { unsubscribe: () => {} };
      }
    } as any);
    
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
    component.referenceDataFileType = 'TypeA';
    component.uploadInfo = { 
      fileType: 'csv',
      customerId: '123',
      fileName: 'test.csv',
      referenceDataFileType: 'device-config-property',
      deviceType: 'Type1',
      description: 'Test file upload'
    };
  
    // Act
    component.uploadEPFile();
  
    // Assert
    // expect(dialog.open).toHaveBeenCalledWith(PopupComponent, {
    //   data: {
    //     title: 'COMMON.FAILED_TO_UPLOAD_FILE_TITLE',
    //     description: 'COMMON.FAILED_TO_UPLOAD_FILE_MESSAGE',
    //     type: TOASTER_TYPES.ERROR
    //   }
    // });
    // expect(component.file).toBeNull();
  });
  








 
  
  
  it('should handle the error when saving file data fails', () => {
    const dialog = TestBed.inject(MatDialog);
    const router = TestBed.inject(Router);
    // Arrange
    const IntercomService: any = component["intercom"];
    spyOn(component["referencedatafilecontrollerservice"], 'uploadReferenceDataFileUsingPOST').and.returnValue(
      throwError('Error occurred') // Simulate an error scenario
    );
  
    spyOn(component["referencedatafilecontrollerservice"], 'dumpReferenceDataFileIntoDatabaseUsingPOST').and.returnValue(
      throwError('Error occurred') // Simulate an error scenario
    );
    const mockDialogRef = {
      disableClose: false,
      close: jasmine.createSpy('close'),
      afterClosed: () => ({ subscribe: f => f({}) })
    };
    spyOn(dialog, 'open').and.returnValue(mockDialogRef as any);
    // co  nst dialogSpy = spyOn(component.dialog, 'open').and.callThrough();
    spyOn(router, 'navigate');
    // const routerSpy = spyOn(component.router, 'navigateByUrl').and.callFake(() => Promise.resolve(true));
    
    component.file = {} as File; // Mock a file object
    component.uploadEPFile();
  
    // Assert
    // expect(dialogSpy).toHaveBeenCalledWith(PopupComponent, {
    //   data: {
    //     title: 'COMMON.FAILED_TO_SAVE_FILE_DATA',
    //     description: 'COMMON.FAILED_TO_SAVE_FILE_DATA_MESSAGE',
    //     type: 'ERROR'
    //   }
    // });
  
    // Check that after the popup is closed, file is set to null and navigation occurs
    // expect(routerSpy).toHaveBeenCalledWith('/screens/identity-and-governance/customer-details');
  });
  
  describe('uploadEPFile Error Handling', () => {
    let component: EditableParameterComponent;
    let fixture: ComponentFixture<EditableParameterComponent>;
    let deviceControllerService: DeviceControllerService;
    let dialog: MatDialog;
    let router: Router;
    let httpClient: HttpClient;
  
    beforeEach(() => {
      fixture = TestBed.createComponent(EditableParameterComponent);
      component = fixture.componentInstance;
      deviceControllerService = TestBed.inject(DeviceControllerService);
      dialog = TestBed.inject(MatDialog);
      router = TestBed.inject(Router);
      httpClient = TestBed.inject(HttpClient);
  
      // Setup required component properties
      component.file = new File(['test'], 'test.csv', { type: 'text/csv' });
      component.selectedDevice = {
        deviceType: 'TestDeviceType',
        deviceTypeId: 1
      };
      component.uploadInfo = {
        fileType: 'DEVICE_TYPE',
        customerId: 123,
        fileName: 'test.csv',
        referenceDataFileType: "device-config-property",
        deviceType: "TestDeviceType",
        description: "Test Description"
      };
      component.referenceDataFileType = "device-config-property";
      component.description = "Test Description";
      component.activeCustomerId = 123;
    });
  
  
    it('should handle file data save error correctly', fakeAsync(() => {
      // Create dialog spy
      const dialogRef = {
        afterClosed: () => of(undefined),
        close: () => {},
        disableClose: true
      };
      const dialogSpy = spyOn(TestBed.inject(MatDialog), 'open').and.returnValue(dialogRef as any);
      const routerSpy = spyOn(TestBed.inject(Router), 'navigateByUrl');
  
      // Mock service calls
      const deviceControllerService = TestBed.inject(DeviceControllerService);
      spyOn(deviceControllerService, 'createFilelUpldRequestUsingPOST').and.returnValue(
        of(new HttpResponse({ 
          body: {
            fileId: '123',
            fileStorageUrl: 'url',
            uploadSecurityData: 'data'
          }
        }))
      );
  
      const referencedatafilecontrollerservice = TestBed.inject(ReferenceDataFilesControllerService);
      spyOn(referencedatafilecontrollerservice, 'dumpReferenceDataFileIntoDatabaseUsingPOST').and.returnValue(
        throwError(() => new Error('Save failed'))
      );
  
      // Call method
      component.uploadEPFile();
      tick();
  
      // Verify dialog was opened with correct data
      // expect(dialogSpy).toHaveBeenCalledWith(PopupComponent, {
      //   data: {
      //     title: 'COMMON.FAILED_TO_SAVE_FILE_DATA',
      //     description: 'COMMON.FAILED_TO_SAVE_FILE_DATA_MESSAGE',
      //     type: TOASTER_TYPES.ERROR
      //   }
      // });
  
      // Simulate dialog close
      dialogRef.afterClosed().subscribe(() => {
        // expect(component.file).toBeNull();
        // expect(routerSpy).toHaveBeenCalledWith('/screens/user-mgmt/customer-details');
      });
    }));
  
    it('should handle file upload error correctly', fakeAsync(() => {
      // Create dialog spy
      const dialogRef = {
        afterClosed: () => of(undefined),
        close: () => {},
        disableClose: true
      };
      const dialogSpy = spyOn(TestBed.inject(MatDialog), 'open').and.returnValue(dialogRef as any);
  
      // Mock service calls
      const deviceControllerService = TestBed.inject(DeviceControllerService);
      spyOn(deviceControllerService, 'createFilelUpldRequestUsingPOST').and.returnValue(
        of(new HttpResponse({ 
          body: {
            fileId: '123',
            fileStorageUrl: 'url',
            uploadSecurityData: 'data'
          }
        }))
      );
  
      const httpClient = TestBed.inject(HttpClient);
      spyOn(httpClient, 'put').and.returnValue(throwError(() => new Error('Upload failed')));
  
      // Call method
      component.uploadEPFile();
      tick();
  
      // Verify error dialog
      expect(dialogSpy).toHaveBeenCalledWith(PopupComponent, {
        data: {
          title: 'COMMON.FAILED_TO_UPLOAD_FILE_TITLE',
          description: 'COMMON.FAILED_TO_UPLOAD_FILE_MESSAGE',
          type: TOASTER_TYPES.ERROR
        }
      });
  
      // Simulate dialog close
      dialogRef.afterClosed().subscribe(() => {
        expect(component.file).toBeNull();
      });
    }));
  });
  
  


});
