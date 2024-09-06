import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { DeviceTypeControllerService } from 'api-lib';
import { CommandResourceService } from 'api-lib';
import { FileParserService, TOASTER_TYPES } from 'common-lib';
import { IntercomService } from 'common-lib';
import { WritebackCommandListComponent } from './writeback-command-list.component';
import { TranslateModule } from '@ngx-translate/core';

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

  // describe('ngOnInit', () => {
  //   it('makes expected calls', () => {
  //     const routerStub: Router = fixture.debugElement.injector.get(Router);
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(routerStub, 'navigate').and.callThrough();
  //     spyOn(intercomServiceStub, 'setSelectedModule').and.callThrough();
  //     spyOn(intercomServiceStub, 'getPersist').and.callThrough();
  //     // component.ngOnInit();
  //     expect(routerStub.navigate).toHaveBeenCalled();
  //     expect(intercomServiceStub.setSelectedModule).toHaveBeenCalled();
  //     expect(intercomServiceStub.getPersist).toHaveBeenCalled();
  //   });
  // });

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
  //     spyOn(component, 'checkProps').and.callThrough();
  //     spyOn(component, 'checkDeviceType').and.callThrough();
  //     spyOn(component, 'process').and.callThrough();
  //     spyOn(matDialogStub, 'open').and.callThrough();
  //     spyOn(fileParserServiceStub, 'parseFileData').and.callThrough();
  //     spyOn(intercomServiceStub, 'showToaster').and.callThrough();
  //     component.onUploadClicked();
  //     expect(component.checkProps).toHaveBeenCalled();
  //     expect(component.checkDeviceType).toHaveBeenCalled();
  //     expect(component.process).toHaveBeenCalled();
  //     expect(matDialogStub.open).toHaveBeenCalled();
  //     expect(fileParserServiceStub.parseFileData).toHaveBeenCalled();
  //     expect(intercomServiceStub.showToaster).toHaveBeenCalled();
  //   });
  // });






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



});
