import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { DeviceTypeControllerService } from 'api-lib';
import { CommandResourceService } from 'api-lib';
import { FileParserService, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { IntercomService } from 'common-lib';
import { WritebackCommandListComponent } from './writeback-command-list.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';

describe('WritebackCommandListComponent', () => {
  let component: WritebackCommandListComponent;
  let fixture: ComponentFixture<WritebackCommandListComponent>;

  beforeEach(() => {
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
    const deviceTypeControllerServiceStub = () => ({
      mapWriteBackCommandsToDeviceTypeUsingPOST: (deviceTypeId, z) => ({
        subscribe: f => f({})
      })
    });
    const commandResourceServiceStub = () => ({
      createAllCommandUsingPOST: (deviceTypeId, wbcommands) => ({
        subscribe: f => f({})
      })
    });
    const fileParserServiceStub = () => ({
      parseFileData: (fileList, arg) => ({ subscribe: f => f({}) })
    });
    const intercomServiceStub = () => ({
      setSelectedModule: string => ({}),
      getPersist: string => ({}),
      showToaster: (string, string1, eRROR) => ({}),
      setPersist: (string, selectedDevice) => ({})
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports:[TranslateModule.forRoot()],
      declarations: [WritebackCommandListComponent],
      providers: [
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: Router, useFactory: routerStub },
        {
          provide: DeviceTypeControllerService,
          useFactory: deviceTypeControllerServiceStub
        },
        {
          provide: CommandResourceService,
          useFactory: commandResourceServiceStub
        },
        { provide: FileParserService, useFactory: fileParserServiceStub },
        { provide: IntercomService, useFactory: intercomServiceStub }
      ]
    });
    fixture = TestBed.createComponent(WritebackCommandListComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    fixture.destroy();
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`loading has default value`, () => {
    expect(component.loading).toEqual(false);
  });

  it(`displayedColumns has default value`, () => {
    expect(component.displayedColumns).toEqual([
      `Target Type`,
      `Command`,
      `Description`,
      `Parameter Count`
    ]);
  });

  describe('cancleClicked', () => {
    it('makes expected calls', () => {
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(routerStub, 'navigateByUrl').and.callThrough();
      component.cancleClicked();
      expect(routerStub.navigateByUrl).toHaveBeenCalled();
    });
  });

  describe('createNewGroup', () => {
    it('makes expected calls', () => {
      spyOn(component, 'onUploadClicked').and.callThrough();
      component.createNewGroup();
      expect(component.onUploadClicked).toHaveBeenCalled();
    });
  });

  

  it("should check cancleClicked naviagte to /screens/device-mgmt/device-type", () => {
    const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(routerStub, 'navigateByUrl').and.callThrough();
    component.cancleClicked();
    fixture.detectChanges();

    expect(routerStub.navigateByUrl).toHaveBeenCalledWith(
      "/screens/device-mgmt/device-type"
    );
  });

  it("should process data correctly", () => {
    // Arrange
    const inputData = [
      {
        target_type: "Type1",
        command: "Command1",
        description: "Description1",
        parameter_count: 5,
      },
      {
        target_type: "Type2",
        command: "Command2",
        description: "Description2",
        parameter_count: 3,
      },
      {
        target_type: "Type3",
        command: "Command3",
        description: "Description3",
        parameter_count: 7,
      },
    ];

    // Act
    const processedData = component.process(inputData);

    // Assert
    expect(processedData).toEqual([
      {
        "Target Type": "Type1",
        Command: "Command1",
        Description: "Description1",
        "Parameter Count": 5,
      },
      {
        "Target Type": "Type2",
        Command: "Command2",
        Description: "Description2",
        "Parameter Count": 3,
      },
      {
        "Target Type": "Type3",
        Command: "Command3",
        Description: "Description3",
        "Parameter Count": 7,
      },
    ]);
  });

  it("should return an empty array if input data is empty", () => {
    // Arrange
    const inputData = [];

    // Act
    const processedData = component.process(inputData);

    // Assert
    expect(processedData).toEqual([]);
  });

  it('should return true if there are items with different device type', () => {
    // Arrange
    component.selectedDevice = { deviceType: 'Type1' };
    const inputData = [
      { target_type: 'Type2' },
      { target_type: 'Type3' },
    ];

    // Act
    const result = component.checkDeviceType(inputData);

    // Assert
    expect(result).toBe(true);
  });

  it('should return false if all items have the same device type', () => {
    // Arrange
    component.selectedDevice = { deviceType: 'Type1' };
    const inputData = [
      { target_type: 'Type1' },
      { target_type: 'Type1' },
    ];

    // Act
    const result = component.checkDeviceType(inputData);

    // Assert
    expect(result).toBe(false);
  });

  it('should return false if the input array is empty', () => {
    // Arrange
    component.selectedDevice = { deviceType: 'Type1' };
    const inputData = [];

    // Act
    const result = component.checkDeviceType(inputData);

    // Assert
    expect(result).toBe(false);
  });

  it('should return true if all required properties are present', () => {
    // Arrange
    const inputData = {
      command: 'some command',
      description: 'some description',
      parameter_count: 3,
      target_type: 'some type',
    };

    // Act
    const result = component.checkProps(inputData);

    // Assert
    expect(result).toBe(true);
  });

  it('should show error toaster for invalid file type', () => {
    const IntercomService: any = component['intercom']
    spyOn(IntercomService, 'showToaster');

    // const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
    //         IntercomService
    //       );
    const event = [{ type: 'invalid/type' }];
    component.onFileDropped(event);
    fixture.detectChanges()

    expect(IntercomService.showToaster).toHaveBeenCalledWith( 'COMMON.INVALID_FILE_TITLE', 'COMMON.PLEASE_SELECT_CSV_FILE', 'ERROR');
  });



  // new UT



  



  it('should display error toaster if no file is selected', () => {
    // Arrange
    const translateService = TestBed.inject(TranslateService);
    const intercomService = TestBed.inject(IntercomService);
    spyOn(translateService, 'instant').and.callFake((key: string) => key); // Mock translation
    spyOn(intercomService, 'showToaster').and.callThrough();
  
    // Act
    component.uploadWriteBackCommandFile();
  
    // Assert
    expect(intercomService.showToaster).toHaveBeenCalledWith(
      component.NO_FILE_SELECTED,
      component.NO_FILE_SELECTED_MESSAGE,
      TOASTER_TYPES.ERROR
    );
  });
  
  it('should open uploading popup and call services to process the file when file and data are present', () => {
    // Arrange
    const dialog = TestBed.inject(MatDialog);
    const deviceTypeController = TestBed.inject(DeviceTypeControllerService);
    const commandResourceService = TestBed.inject(CommandResourceService);
    const intercomService = TestBed.inject(IntercomService);
    const router = TestBed.inject(Router);
  
    const mockDialogRef = {
      disableClose: false,
      close: jasmine.createSpy('close'),
      afterClosed: () => ({ subscribe: f => f({}) })
    };
  
    spyOn(dialog, 'open').and.returnValue(mockDialogRef as any);
    
    spyOn(deviceTypeController, 'mapWriteBackCommandsToDeviceTypeUsingPOST').and.returnValue({
      subscribe: (next: (value: any) => void, error?: (error: any) => void, complete?: () => void) => {
        if (next) next({});
        return { unsubscribe: () => {} };
      }
    } as any);
    
    spyOn(commandResourceService, 'createAllCommandUsingPOST').and.returnValue({
      subscribe: (next: (value: any) => void, error?: (error: any) => void, complete?: () => void) => {
        if (next) next({});
        return { unsubscribe: () => {} };
      }
    } as any);
    
    spyOn(intercomService, 'setPersist').and.callThrough();
    spyOn(router, 'navigate').and.callThrough();
  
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
    component.uploadWriteBackCommandFile();
  
    // Assert
    expect(dialog.open).toHaveBeenCalled();
    expect(deviceTypeController.mapWriteBackCommandsToDeviceTypeUsingPOST).toHaveBeenCalledWith(
      component.device.deviceTypeId,
      jasmine.any(Array)
    );
    expect(commandResourceService.createAllCommandUsingPOST).toHaveBeenCalledWith(
      component.device.deviceTypeId,
      jasmine.any(Array)
    );
    expect(mockDialogRef.close).toHaveBeenCalled();
    expect(intercomService.setPersist).toHaveBeenCalledWith('selectedDevice', component.selectedDevice);
    expect(router.navigate).toHaveBeenCalledWith(['/screens/device-mgmt/device-type']);
  });
  
  
// new UT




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
      case component.PLEASE_SELECT_CSV_FILE:
        return 'Please select a CSV file';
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
  spyOn(component, 'checkDeviceType').and.returnValue(true);
  spyOn(component, 'process').and.returnValue([/* processed data */]);

  const intercomService = TestBed.inject(IntercomService);
  spyOn(intercomService, 'showToaster').and.callThrough();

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


it('should show error toaster and reset values if checkProps fails and checkDeviceType passes', fakeAsync(() => {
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
      case component.PLEASE_SELECT_CSV_FILE:
        return 'Please select a CSV file';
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

  // Force `checkProps` to return false and `checkDeviceType` to return true
  spyOn(component, 'checkProps').and.returnValue(false);
  spyOn(component, 'checkDeviceType').and.returnValue(true);

  const intercomService = TestBed.inject(IntercomService);
  spyOn(intercomService, 'showToaster').and.callThrough();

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
  expect(component.checkDeviceType).toHaveBeenCalledWith(jasmine.any(Array));
  expect(intercomService.showToaster).toHaveBeenCalledWith(
    'Invalid File Title',
    'Please select a CSV file',
    TOASTER_TYPES.ERROR
  );

  expect(component.dataSource).toEqual([]);
  expect(mockDialogRef.close).toHaveBeenCalled();
  expect(component.loading).toBeFalsy();
  expect(mockInputElement.value).toBeNull();
  expect(component.file).toBeNull();
}));




// new UT


it("should handle file drop correctly", fakeAsync(() => {
  // Arrange
  const mockFile = new File(["dummy content"], "test.csv", {
    type: "text/csv",
  });
  const mockFileList = [mockFile] as File[];

  // Mock the services and methods
  const translateService = TestBed.inject(TranslateService);
  spyOn(translateService, "instant").and.callFake((key: string) => {
    switch (key) {
      case component.INVALID_FILE_TITLE:
        return "Invalid File Title";
      case component.PLEASE_SELECT_CSV_FILE:
        return "Please select a CSV file";
      default:
        return key;
    }
  });

  const intercomService = TestBed.inject(IntercomService);
  spyOn(intercomService, "showToaster").and.callThrough();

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

  // Force `checkProps` to return false and `checkDeviceType` to return true
  spyOn(component, "checkProps").and.returnValue(false);
  spyOn(component, "checkDeviceType").and.returnValue(true);

  // Act
  component.onFileDropped(mockFileList);

  // Simulate the passage of time for setTimeout
  tick(1000);

  // Assert for valid file
  // expect(intercomService.showToaster).not.toHaveBeenCalled();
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
}));

it("should handle valid file drop and process data correctly", fakeAsync(() => {
  // Arrange
  const mockFile = new File(["dummy content"], "test.csv", {
    type: "text/csv",
  });
  const mockFileList = [mockFile] as File[];

  // Mock the services and methods
  const translateService = TestBed.inject(TranslateService);
  spyOn(translateService, "instant").and.callFake((key: string) => {
    switch (key) {
      case component.INVALID_FILE_TITLE:
        return "Invalid File Title";
      case component.PLEASE_SELECT_CSV_FILE:
        return "Please select a CSV file";
      default:
        return key;
    }
  });

  const intercomService = TestBed.inject(IntercomService);
  spyOn(intercomService, "showToaster").and.callThrough();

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

  // Force `checkProps` to return true and `checkDeviceType` to return true
  spyOn(component, "checkProps").and.returnValue(true);
  spyOn(component, "checkDeviceType").and.returnValue(true);

  // Mock the process method
  spyOn(component, "process").and.callFake((data) => data);

  // Act
  component.onFileDropped(mockFileList);

  // Simulate the passage of time for setTimeout
  tick(1000);

  // Assert for valid file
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
}));

it("should show error toaster and return false if file type is invalid", () => {
  // Arrange
  const mockFile = new File(["dummy content"], "test.txt", {
    type: "text/plain",
  });
  const mockFileList = [mockFile] as File[];

  // Mock the services and methods
  const translateService = TestBed.inject(TranslateService);
  spyOn(translateService, "instant").and.callFake((key: string) => {
    switch (key) {
      case component.INVALID_FILE_TITLE:
        return "Invalid File Title";
      case component.PLEASE_SELECT_CSV_FILE:
        return "Please select a CSV file";
      default:
        return key;
    }
  });

  const intercomService = TestBed.inject(IntercomService);
  spyOn(intercomService, "showToaster").and.callThrough();

  // Act
  component.onFileDropped(mockFileList);

  // Assert for invalid file
  expect(intercomService.showToaster).toHaveBeenCalledWith(
    "Invalid File Title",
    "Please select a CSV file",
    TOASTER_TYPES.ERROR
  );
  expect(component.loading).toBeFalsy();
});




it('should assign selectedDevice to device when deviceTypeId exists', () => {
  const IntercomService: any = component['intercom']
    spyOn(IntercomService, 'getPersist');
  const mockSelectedDevice = { deviceTypeId: '123', deviceName: 'Test Device' };
  
  IntercomService.getPersist.and.returnValue(mockSelectedDevice);  // Mock selectedDevice with deviceTypeId

  component.ngOnInit();  // Trigger ngOnInit

  expect(component.device).toEqual(mockSelectedDevice);  // Assert that this.device is assigned to this.selectedDevice
});


});
