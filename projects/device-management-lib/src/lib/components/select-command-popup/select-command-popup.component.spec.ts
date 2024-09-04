import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { CommandExecutionResourceService, CommandResourceService, CommandResponseAllDTO } from 'api-lib';
import { SelectCommandPopupComponent } from './select-command-popup.component';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { RouterTestingModule } from '@angular/router/testing';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ErrorHandlingService, IntercomService, Page, TOASTER_TYPES } from 'common-lib';
import { of, throwError } from 'rxjs';
import { TranslateModule } from '@ngx-translate/core';

const mockselecteddevice = {
  deviceTypeId: 123,
};

describe("SelectCommandPopupComponent", () => {
  let component: SelectCommandPopupComponent;
  let fixture: ComponentFixture<SelectCommandPopupComponent>;
  let dialogrefMock: jasmine.SpyObj<MatDialogRef<SelectCommandPopupComponent>>;
  let intecomspy: jasmine.SpyObj<IntercomService>;
  // let commandResourceServiceSpy:CommandResourceService;

  beforeEach(async () => {
    intecomspy = jasmine.createSpyObj("IntercomService", [
      "getPersist",
      "setSelectedModule",
      "getISub",
    ]);
    dialogrefMock = jasmine.createSpyObj("MatDialogRef", ["close"]);

    await TestBed.configureTestingModule({
      declarations: [SelectCommandPopupComponent],
      imports: [
        RouterTestingModule,
        BrowserModule,
        TranslateModule.forRoot(),
        HttpClientTestingModule,
      ],
      providers: [
        CommandExecutionResourceService,
        CommandResourceService,
        { provide: MatDialog, useValue: {} },
        { provide: MatDialogRef, useValue: dialogrefMock },
        { provide: MAT_DIALOG_DATA, useValue: {} },
        { provide: IntercomService, useValue: intecomspy },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SelectCommandPopupComponent);
    component = fixture.componentInstance;
    intecomspy.getPersist.and.returnValue(mockselecteddevice);
    // commandResourceServiceSpy = TestBed.inject(CommandResourceService) as jasmine.SpyObj<CommandResourceService>;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should check  when onCancleClicked, dialogRef needs to close", () => {
    component.onCancleClicked();
    fixture.detectChanges();
    expect(dialogrefMock.close).toHaveBeenCalledWith(null);
  });

  it("should set the command, fetch command details, and set command parameters", () => {
    // Arrange
    const mockCommand = { id: 123 };
    const mockResponse = [
      {
        commandParam: "mockParams",
      },
    ];

    // const component = new YourComponent();
    const mockCommandResourceService = jasmine.createSpyObj(
      "CommandResourceService",
      ["getCommandByIDUsingGET"]
    );

    // Mocking the method to return an observable
    mockCommandResourceService.getCommandByIDUsingGET.and.returnValue(
      of(mockResponse)
    );

    // Injecting the mock service into the component
    component["commandResourceService"] = mockCommandResourceService;

    // Spy on console.log to prevent actual logging during tests
    spyOn(console, "log");

    // Act
    component.afterSelectingDeviceType(mockCommand);

    // Assert
    expect(component.command).toEqual(mockCommand);
    expect(
      mockCommandResourceService.getCommandByIDUsingGET
    ).toHaveBeenCalledWith(mockCommand.id);
    expect(component.commandDetails).toEqual(mockResponse[0]);
    expect(component.commandParams).toEqual(mockResponse[0].commandParam);

    // Optionally, you can also check if the console.log calls were made as expected
    expect(console.log).toHaveBeenCalledWith(
      "Command selected is",
      mockCommand
    );
    expect(console.log).toHaveBeenCalledWith(
      "Selected Command details",
      mockResponse
    );
    expect(console.log).toHaveBeenCalledWith(
      "Command Params ",
      mockResponse[0].commandParam
    );
  });

  it("should execute command, handle success and error scenarios, and close dialog with command", () => {
    // Arrange
    const mockTranslateService = jasmine.createSpyObj("TranslateService", [
      "instant",
    ]);
    const mockIntercomService = jasmine.createSpyObj("IntercomService", [
      "getPersist",
      "showToaster",
    ]);
    const mockCommandExecutionService = jasmine.createSpyObj(
      "CommandExecutionService",
      ["executeCommandUsingPOST"]
    );
    const mockDialog = jasmine.createSpyObj("MatDialog", ["open"]);
    const mockDialogRef = jasmine.createSpyObj("MatDialogRef", ["close"]);
    const mockSelectedCustomer = { customerId: 1 };
    const mockSelectedDevice = { deviceId: 2, serialNo: "ABC123" };
    const mockCommandDetails = { id: 1, deviceTypeId: 10 };
    const mockCommandParams = "params";

    // Mocking TranslateService
    mockTranslateService.instant.and.callFake((key) => key);

    // Mocking IntercomService
    mockIntercomService.getPersist.and.callFake((key) => {
      if (key === "selectedCustomer") return mockSelectedCustomer;
      if (key === "selectedDevice") return mockSelectedDevice;
    });

    // Mocking MatDialog open and returning a mock dialog reference
    mockDialog.open.and.returnValue(mockDialogRef);

    // Mocking command execution service response
    const mockSuccessResponse = of({ success: true });
    const mockErrorResponse = throwError(
      () => new Error("Command execution failed")
    );

    mockCommandExecutionService.executeCommandUsingPOST.and.returnValue(
      mockSuccessResponse
    );

    // Assigning necessary properties to component
    component["translateService"] = mockTranslateService;
    component["intercom"] = mockIntercomService;
    component["commandExecutionService"] = mockCommandExecutionService;
    component["dialog"] = mockDialog;
    component["dialogRef"] = mockDialogRef;
    component.commandDetails = mockCommandDetails;
    component.commandParams = mockCommandParams;
    component.command = { deviceTypeId: 10 };

    // Spy on console.log to check logs
    spyOn(console, "log");

    // Act
    component.onCreateClicked();

    // Assert
    // Verify translateService was called correctly
    expect(mockTranslateService.instant).toHaveBeenCalledWith(
      component.COMMAND_SENT_SUCCESS
    );
    expect(mockTranslateService.instant).toHaveBeenCalledWith(
      component.DEVICE_ACCEPTED_COMMAND
    );
    expect(mockTranslateService.instant).toHaveBeenCalledWith(
      component.COMMAND_FAILED
    );
    expect(mockTranslateService.instant).toHaveBeenCalledWith(
      component.DEVICE_FAILED_COMMAND
    );

    // Verify intercom.getPersist was called
    expect(mockIntercomService.getPersist).toHaveBeenCalledWith(
      "selectedCustomer"
    );
    expect(mockIntercomService.getPersist).toHaveBeenCalledWith(
      "selectedDevice"
    );

    // Verify console.log calls
    expect(console.log).toHaveBeenCalledWith(
      "selected customer is ",
      mockSelectedCustomer
    );
    expect(console.log).toHaveBeenCalledWith(
      "selected Device is ",
      mockSelectedDevice
    );
    expect(console.log).toHaveBeenCalledWith(
      "Executing commands with payload",
      {
        commandParam: mockCommandParams,
        customerId: mockSelectedCustomer.customerId,
        deviceTypeId: 10,
      },
      mockCommandParams
    );

    expect(mockDialogRef.disableClose).toBe(true);

    // Verify command execution service was called
    expect(
      mockCommandExecutionService.executeCommandUsingPOST
    ).toHaveBeenCalledWith(
      mockCommandDetails.id,
      {
        commandParam: mockCommandParams,
        customerId: mockSelectedCustomer.customerId,
        deviceTypeId: mockCommandDetails.deviceTypeId,
      },
      mockSelectedDevice.deviceId
    );

    // Mock the success scenario
    expect(mockDialogRef.close).toHaveBeenCalled();
    expect(mockIntercomService.showToaster).toHaveBeenCalledWith(
      component.COMMAND_SENT_SUCCESS,
      `${component.DEVICE_ACCEPTED_COMMAND} ${mockSelectedDevice.serialNo} `,
      TOASTER_TYPES.SUCCESS
    );

    // Simulate an error response for the command execution
    mockCommandExecutionService.executeCommandUsingPOST.and.returnValue(
      mockErrorResponse
    );

    // Act again to test the error scenario
    component.onCreateClicked();

    // Verify dialog was closed and error toaster was shown
    expect(mockDialogRef.close).toHaveBeenCalled();
    expect(mockIntercomService.showToaster).toHaveBeenCalledWith(
      component.COMMAND_FAILED,
      `${component.DEVICE_FAILED_COMMAND} ${mockSelectedDevice.serialNo} `,
      TOASTER_TYPES.ERROR
    );

    // Verify that the final dialog was closed with the command
    expect(mockDialogRef.close).toHaveBeenCalledWith(component.command);
  });

  it("should fetch command options based on selected device type on ngOnInit", () => {
    // Arrange
    const mockIntercomService = jasmine.createSpyObj("IntercomService", [
      "getPersist",
    ]);
    const mockCommandResourceService = jasmine.createSpyObj(
      "CommandResourceService",
      ["getByDeviceTypeIDUsingGET"]
    );

    const mockSelectedDevice = { deviceTypeId: 123 };
    const mockCommandOptions = [
      { id: 1, name: "Command 1" },
      { id: 2, name: "Command 2" },
    ];

    // Mocking IntercomService to return the selected device
    mockIntercomService.getPersist.and.returnValue(mockSelectedDevice);

    // Mocking CommandResourceService to return an observable of command options
    mockCommandResourceService.getByDeviceTypeIDUsingGET.and.returnValue(
      of(mockCommandOptions)
    );

    // Assigning necessary properties to component
    component["intercom"] = mockIntercomService;
    component["commandResourceService"] = mockCommandResourceService;

    // Spy on console.log to check logs
    spyOn(console, "log");

    // Act
    component.ngOnInit();

    // Assert
    // Verify that the intercom service was called to get the selected device
    expect(mockIntercomService.getPersist).toHaveBeenCalledWith(
      "selectedDevice"
    );

    // Verify that the command resource service was called with the correct device type ID
    expect(
      mockCommandResourceService.getByDeviceTypeIDUsingGET
    ).toHaveBeenCalledWith(mockSelectedDevice.deviceTypeId);

    // Verify that the component's commandOptions was set correctly
    expect(component.commandOptions).toEqual(mockCommandOptions);

    // Verify that the console log was called with the correct output
    expect(console.log).toHaveBeenCalledWith("WV: ", mockCommandOptions);
  });
});
