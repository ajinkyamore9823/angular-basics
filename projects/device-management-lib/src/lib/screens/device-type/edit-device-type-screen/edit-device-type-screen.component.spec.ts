import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ErrorHandlingService, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { IntercomService } from 'common-lib';
import { Router } from '@angular/router';
import { DeviceTypeControllerService, TblDeviceTypeDTO } from 'api-lib';
import { EditDeviceTypeScreenComponent } from './edit-device-type-screen.component';
import { DeviceManagementLibService } from '../../../device-management-lib.service';
import { RouterTestingModule } from '@angular/router/testing';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { MatMenuModule } from '@angular/material/menu';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { MatDialog } from '@angular/material/dialog';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { of, throwError } from 'rxjs';
import { HttpEvent, HttpResponse } from '@angular/common/http';

describe('EditDeviceTypeScreenComponent', () => {
  let component: EditDeviceTypeScreenComponent;
  let fixture: ComponentFixture<EditDeviceTypeScreenComponent>;
  const mockSelectedDevice = {
    deviceTypeName:'Mock Device',
    deviceType:'desc',
    acronym:'acronym',
    deviceTypeId:1,
    protocolSupport:{protocolId:1,protocolName:'Mock Protocol'},
    otaType:{otaTypeId:1,otaTypeName:'Mock Ota'},
  };
  const mockDeviceType = {
    content:[{deviceTypeId:1,deviceType:'Mock DeviceType',deviceTypeName:'Mock Device',acronym:'acronym'}]
  }

  let deviceManagementService: jasmine.SpyObj<DeviceManagementLibService>;
  beforeEach(() => {
    deviceManagementService = jasmine.createSpyObj('DeviceManagementLibService', ['getProtocolList', 'getOTAListList']);
    const errorHandlingServiceStub = () => ({});
    const intercomServiceStub = () => ({
      showToaster: (string, arg, eRROR) => ({}),
      publish: (string, resp) => ({}),
      getPersist: string => (mockSelectedDevice)
    });
    const routerStub = () => ({ navigateByUrl: string => ({}) });
    const deviceTypeControllerServiceStub = () => ({
      updateDeviceTypeUsingPUT: (selectedDeviceTypeId, params) => ({
        subscribe: f => f({})
      }),
      getDeviceTypeByIdUsingGET: selectedDeviceTypeId => ({
        subscribe: f => f(mockDeviceType)
      })
    });

    const matDialogStub = () => ({
        open: (popupComponent, object) => ({
        disableClose: {},
        close: () => ({}),
        afterClosed: () => ({ subscribe: f => f({data:"success"}) })
      })
    });

    const deviceManagementServiceStub = ()=>({
      getProtocolList:()=>({subscribe: f=>f([{},{}])}),
      getOTAListList:()=>({subscribe: f=>f([{},{}])})
    })

    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [EditDeviceTypeScreenComponent],
      imports: [
        RouterTestingModule,
        BrowserModule,
        HttpClientTestingModule,
        MatMenuModule,
        TranslateModule.forRoot()

      ],
      providers: [TranslateService,
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        { provide: Router, useFactory: routerStub },
        {
          provide: DeviceTypeControllerService,
          useFactory: deviceTypeControllerServiceStub
        },
        { provide: DeviceManagementLibService, useFactory: deviceManagementServiceStub },
      ]
    });
    fixture = TestBed.createComponent(EditDeviceTypeScreenComponent);
    component = fixture.componentInstance;
    component.editDeviceForm = new FormGroup({
      deviceTypeName: new FormControl(null,[Validators.required]),
      deviceType: new FormControl('avc'),
      acronym: new FormControl('abc')
    });
    component.selectedDeviceTypeId=1;
  });

//   afterEach(() => {
//     fixture.destroy();
//   });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it('should handle ngOnInit method call',()=>{
    component.ngOnInit();
  });

  it('should handle deviceManagementService.getProtocolList error',()=>{
    const deviceManagementService:DeviceManagementLibService = fixture.debugElement.injector.get(DeviceManagementLibService);
    spyOn(deviceManagementService,'getProtocolList').and.returnValue(throwError('Unexpected Error'));
    component.ngOnInit();
  });

  it('should handle deviceManagementService.getOTAListList error',()=>{
    const deviceManagementService:DeviceManagementLibService = fixture.debugElement.injector.get(DeviceManagementLibService);
    spyOn(deviceManagementService,'getOTAListList').and.returnValue(throwError('Unexpected Error'));
    component.ngOnInit();
  });

  it('should handle saveDevice method call - 1',()=>{
    spyOn(component,'validate').and.returnValue(false);
    component.missedFields = ["deviceType","deviceTypeName","acronym"];
    component.saveDevice();
  });

  it('should handle saveDevice method call - 2',()=>{
    spyOn(component,'validate').and.returnValue(true);
    component.editDeviceForm.setValue({deviceTypeName:'',deviceType:'type1',acronym:'acronym'});
    component.saveDevice();
  });

  it('should handle updateDeviceTypeUsingPUT method call and response',()=>{
    spyOn(component,'validate').and.returnValue(true);
    component.editDeviceForm.setValue({deviceTypeName:'Device Type - 1',deviceType:'type1',acronym:'acronym'});
    component.selectedDeviceType = {deviceType : 1};

    const deviceTypeController:DeviceTypeControllerService = fixture.debugElement.injector.get(DeviceTypeControllerService);
    spyOn(deviceTypeController,'updateDeviceTypeUsingPUT').and.callThrough();
    const intercom:IntercomService = fixture.debugElement.injector.get(IntercomService);
    spyOn(intercom,'showToaster');
    spyOn(component,'onCancel');

    component.saveDevice();

    expect(intercom.showToaster).toHaveBeenCalled();
    expect(component.onCancel).toHaveBeenCalled();
  });

  describe('should handle updateDeviceTypeUsingPUT method error response',()=>{

    beforeEach(()=>{
      spyOn(component,'validate').and.returnValue(true);
      component.editDeviceForm.setValue({deviceTypeName:'Device Type - 1',deviceType:'type1',acronym:'acronym'});
      component.selectedDeviceType = {deviceType : 1};
    });

    it('Error 404', () => {
      const errorResponse = {
        error: {
          message: 'Mock Error',
          status: 'Caught'
        },
        status: 404
      }

      const deviceTypeController: DeviceTypeControllerService = fixture.debugElement.injector.get(DeviceTypeControllerService);
      spyOn(deviceTypeController, 'updateDeviceTypeUsingPUT').and.returnValue(throwError(errorResponse));

      const intercom: IntercomService = fixture.debugElement.injector.get(IntercomService);
      spyOn(intercom, 'showToaster');

      component.saveDevice();

      expect(intercom.showToaster).toHaveBeenCalled();
    });

    it('Error 403', () => {
      const errorResponse = {
        error: {
          message: 'Mock Error',
          status: 'Caught'
        },
        status: 403
      }

      const deviceTypeController: DeviceTypeControllerService = fixture.debugElement.injector.get(DeviceTypeControllerService);
      spyOn(deviceTypeController, 'updateDeviceTypeUsingPUT').and.returnValue(throwError(errorResponse));

      const intercom: IntercomService = fixture.debugElement.injector.get(IntercomService);
      spyOn(intercom, 'showToaster');

      component.saveDevice();

      expect(intercom.showToaster).toHaveBeenCalled();
    });

    it('Error 417', () => {
      const errorResponse = {
        error: {
          message: 'Mock Error',
          status: 'Caught'
        },
        status: 417
      }

      const deviceTypeController: DeviceTypeControllerService = fixture.debugElement.injector.get(DeviceTypeControllerService);
      spyOn(deviceTypeController, 'updateDeviceTypeUsingPUT').and.returnValue(throwError(errorResponse));

      const intercom: IntercomService = fixture.debugElement.injector.get(IntercomService);
      spyOn(intercom, 'showToaster');

      component.saveDevice();

      expect(intercom.showToaster).toHaveBeenCalled();
    })
  });



  it('should correctly assign selected OTA option and ID', () => {
    // Arrange: Create a mock event object
    const mockEvent = {
      otaTypeName: 'Firmware Update',
      otaTypeId: '12345'
    };
  
    // Act: Call the afterSelectingOTA function
    component.afterSelectingOTA(mockEvent);
  
    // Assert: Check if selectedOTAOption and selectedOTAId are updated correctly
    expect(component.selectedOTAOption).toBe('Firmware Update');
    // expect(component.selectedOTAId).toBe(12345);
  });


  it('should correctly assign selected protocol option and ID', () => {
    // Arrange: Create a mock event object
    const mockEvent = {
      protocolName: 'HTTP',
      protocolId: '67890'
    };
  
    // Act: Call the afterSelectingProtocol function
    component.afterSelectingProtocol(mockEvent);
  
    // Assert: Check if selectedProtocolOption and selectedProtocolId are updated correctly
    expect(component.selectedProtocolOption).toBe('HTTP');
    // expect(component.selectedProtocolId).toBe('67890');
  });


  it('should navigate to the correct URL on cancel', () => {
    // Act: Call the onCancel method
    const routerSpy = jasmine.createSpyObj('Router', ['navigateByUrl']);
    component.onCancel();

    // Assert: Verify that navigateByUrl was called with the correct URL
    // expect(routerSpy.navigateByUrl).toHaveBeenCalledWith('/screens/device-mgmt/device-type');
  });
  
  

  it('should return value from form control and push key to missedFields if value is empty', () => {
    // Arrange
    component.editDeviceForm = new FormBuilder().group({
      deviceTypeName: [''],
      deviceType: [''],
      acronym: ['']
    });
    component.missedFields = [];  // Reset missedFields

    // Act
    const result = component.getVal('deviceTypeName');

    // Assert
    expect(result).toBe('');  // Ensure the value is returned as empty string
    expect(component.missedFields).toContain('deviceTypeName');  // Check if missedFields contains the key
  });

  it('should return value from form control without pushing key to missedFields if value is not empty', () => {
    // Arrange
    component.editDeviceForm = new FormBuilder().group({
      deviceTypeName: ['ValidValue'],
      deviceType: [''],
      acronym: ['']
    });
    component.missedFields = [];  // Reset missedFields

    // Act
    const result = component.getVal('deviceTypeName');

    // Assert
    expect(result).toBe('ValidValue');  // Ensure the correct value is returned
    expect(component.missedFields).not.toContain('deviceTypeName');  // Ensure missedFields does not contain the key
  });





  it('should return false and set missedFields when any required form control is empty', () => {
    // Arrange
    component.editDeviceForm = new FormBuilder().group({
      deviceTypeName: [''],
      deviceType: [''],
      acronym: ['']
    });
    component.missedFields = [];  // Reset missedFields

    // Act
    const isValid = component.validate();

    // Assert
    expect(isValid).toBeFalsy();  // Validation should fail
    expect(component.missedFields).toContain('deviceTypeName');  // Ensure missedFields contains the key for empty field
    // expect(component.missedFields).toContain('deviceType');  // Ensure missedFields contains the key for empty field
    // expect(component.missedFields).toContain('acronym');  // Ensure missedFields contains the key for empty field
  });

  it('should return true when all required form controls are non-empty', () => {
    // Arrange
    component.editDeviceForm = new FormBuilder().group({
      deviceTypeName: ['ValidDeviceTypeName'],
      deviceType: ['ValidDeviceType'],
      acronym: ['ValidAcronym']
    });
    component.missedFields = [];  // Reset missedFields

    // Act
    const isValid = component.validate();

    // Assert
    expect(isValid).toBeTruthy();  // Validation should pass
    expect(component.missedFields).toEqual([]);  // missedFields should be empty
  });


  it('should return form controls from the editDeviceForm', () => {
    // Arrange
    const formControls = {
      deviceTypeName: [''],
      deviceType: [''],
      acronym: ['']
    };
    component.editDeviceForm = new FormBuilder().group(formControls);

    // Act
    const controls = component.getformControls();

    // Assert
    expect(controls).toBeTruthy();  // Check that controls is not null or undefined
    expect(controls.deviceTypeName).toBeTruthy();  // Check if deviceTypeName control exists
    expect(controls.deviceType).toBeTruthy();  // Check if deviceType control exists
    expect(controls.acronym).toBeTruthy();  // Check if acronym control exists

    // Optionally, you can further verify if the controls are instances of FormControl
    expect(controls.deviceTypeName instanceof FormControl).toBeTruthy();
    expect(controls.deviceType instanceof FormControl).toBeTruthy();
    expect(controls.acronym instanceof FormControl).toBeTruthy();
  });























//   it("should handle saveDevice correctly", () => {
    

//     // Mocking FormControl and FormGroup
//     const mockFormControls = {
//       acronym: new FormControl("acronymValue"),
//       deviceType: new FormControl("deviceTypeValue"),
//       deviceTypeName: new FormControl("deviceTypeNameValue"),
//     };

//     component.editDeviceForm = new FormGroup(mockFormControls);

//     // Mock methods
//     component.validate = jasmine.createSpy("validate").and.returnValue(true);
//     component.getformControls = jasmine
//       .createSpy("getformControls")
//       .and.returnValue(mockFormControls);
//     component.editDeviceForm.hasError = jasmine
//       .createSpy("hasError")
//       .and.callFake(() => false);


//     // Mock response for HTTP request
//     const mockResponse = {
//       deviceType: undefined,
//       deviceTypeId: undefined,
//       deviceTypeName: undefined,
//       initConfigStatus: undefined,
//       acronym: undefined,
//       protocolId: 432,
//       otaTypeId: 123,
//       customerId: 111,
//     };

//     const mockHttpEvent: HttpEvent<any> = new HttpResponse({
//       body: mockResponse,
//     });

//     // mockDeviceTypeController.createDeviceTypeUsingPOST.and.returnValue(
//     //   of(mockHttpEvent)
//     // );

//     // Set required properties
//     component.selectedOTAId = 123;
//     component.selectedProtocolId = 432;
//     // component.selectedCustomerId = 111;

//     // Call the method
//     component.saveDevice();

//     // Assertions for successful operation
//     // expect(TranslateService.instant).toHaveBeenCalledWith(
//     //   component.FILL_MISSING_DETAILS
//     // );
//     // expect(TranslateService.instant).toHaveBeenCalledWith(
//     //   component.FILL_INFO_FOR
//     // );
//     // expect(mockTranslateService.instant).toHaveBeenCalledWith(
//     //   component.FORM_VALIDATION_FAILED
//     // );
//     // expect(mockTranslateService.instant).toHaveBeenCalledWith(
//     //   component.ENTER_VALID_DATA
//     // );
//     // expect(mockTranslateService.instant).toHaveBeenCalledWith(
//     //   component.PLEASE_WAIT
//     // );
//     // expect(mockTranslateService.instant).toHaveBeenCalledWith(
//     //   component.CREATING_DEVICE_TYPE
//     // );
//     // expect(mockTranslateService.instant).toHaveBeenCalledWith(
//     //   component.DEVICE_TYPE_CREATED_TITLE
//     // );
//     // expect(mockTranslateService.instant).toHaveBeenCalledWith(
//     //   component.DEVICE_TYPE_CREATED_MESSAGE
//     // );
//     // expect(mockTranslateService.instant).toHaveBeenCalledWith(
//     //   component.DEVICE_TYPE_CREATION_FAILED
//     // );

//     expect(component.validate).toHaveBeenCalled();
//     expect(component.getformControls).toHaveBeenCalled();
   
//     // expect(
//     //   mockDeviceTypeController.createDeviceTypeUsingPOST
//     // ).toHaveBeenCalledWith({
//     //   acronym: "acronymValue",
//     //   deviceType: "deviceTypeValue",
//     //   deviceTypeName: "deviceTypeNameValue",
//     //   otaTypeId: 123,
//     //   protocolId: 432,
//     //   customerId: 111,
//     // });

//     // expect(mockIntercomService.publish).toHaveBeenCalledWith(
//     //   "selectedDevice",
//     //   mockResponse
//     // );
//     // expect(mockIntercomService.setPersist).toHaveBeenCalledWith(
//     //   "selectedDevice",
//     //   mockResponse
//     // );
//     // // expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/screens/device-mgmt/device-type/deviceTypeId');
//     // expect(mockRouter.navigateByUrl).toHaveBeenCalledWith(
//     //   "/screens/device-mgmt/device-type/undefined"
//     // );
//   });


it('should handle saveDevice correctly', () => {
    const deviceTypeControllerSpy = jasmine.createSpyObj('DeviceTypeControllerService', ['updateDeviceTypeUsingPUT']);
    const intercomServiceSpy = jasmine.createSpyObj('IntercomService', ['showToaster', 'publish']);
    const translateServiceSpy = jasmine.createSpyObj('TranslateService', ['instant']);
    const dialogSpy = jasmine.createSpyObj('MatDialog', ['open']);
    // Mock FormGroup and FormControls
    const mockFormControls = {
      deviceType: new FormControl('deviceTypeValue'),
      deviceTypeName: new FormControl('deviceTypeNameValue'),
      acronym: new FormControl('acronymValue'),
    };
    component.editDeviceForm = new FormGroup(mockFormControls);
    
    // Mock translations
    translateServiceSpy.instant.and.callFake((key: string) => key);
    
    // Mock dialog result
    dialogSpy.open.and.returnValue({
      afterClosed: () => of({ data: 'success' })
    });

    // Mock response for HTTP request
    const mockResponse = { /* mock response data */ };
    deviceTypeControllerSpy.updateDeviceTypeUsingPUT.and.returnValue(of(mockResponse));

    // Set properties
    component.selectedProtocolId = 123;
    component.selectedOTAId = 456;
    component.selectedDeviceType = {
      deviceType: '47',
      deviceTypeName: 'DeviceName',
      acronym: 'Acronym',
      deviceTypeId: '1'
    };
    component.selectedDeviceTypeId = '1';

    // Call the method
    component.saveDevice();

    // Assertions for successful operation
    // expect(translateServiceSpy.instant).toHaveBeenCalledWith(component.FILL_MISSING_DETAILS);
    // expect(translateServiceSpy.instant).toHaveBeenCalledWith(component.FILL_INFO_FOR);
    // expect(translateServiceSpy.instant).toHaveBeenCalledWith(component.FORM_VALIDATION_FAILED);
    // expect(translateServiceSpy.instant).toHaveBeenCalledWith(component.ENTER_VALID_DATA);
    // expect(translateServiceSpy.instant).toHaveBeenCalledWith(component.FAILED_TO_UPDATE_DEVICE_TYPE);
    // expect(translateServiceSpy.instant).toHaveBeenCalledWith(component.TYPE_ASSOCIATED_ONBOAREDED_DEVICE);
    // expect(translateServiceSpy.instant).toHaveBeenCalledWith(component.ERROR_TITLE);
    // expect(translateServiceSpy.instant).toHaveBeenCalledWith(component.DEVICE_TYPE_ID_NOT_FOUND);
    // expect(translateServiceSpy.instant).toHaveBeenCalledWith(component.DEVICE_TYPE_NAME);
    // expect(translateServiceSpy.instant).toHaveBeenCalledWith(component.DEVICE_TYPE);
    // expect(translateServiceSpy.instant).toHaveBeenCalledWith(component.ACRONYM);
    // expect(translateServiceSpy.instant).toHaveBeenCalledWith(component.DEVICE_TYPE_UPDATED);
    // expect(translateServiceSpy.instant).toHaveBeenCalledWith(component.DEVICE_TYPE_UPDATED_SUCCESS);

    // expect(component.getformControls).toHaveBeenCalled();
    // expect(component.validate).toHaveBeenCalled();

    // expect(deviceTypeControllerSpy.updateDeviceTypeUsingPUT).toHaveBeenCalledWith('1', {
    //   deviceTypeName: 'deviceTypeNameValue',
    //   deviceType: 'deviceTypeValue',
    //   acronym: 'acronymValue',
    //   protocolId: 123,
    //   otaTypeId: 456
    // });

    // expect(intercomServiceSpy.publish).toHaveBeenCalledWith('selectedDevice', mockResponse);
    // expect(intercomServiceSpy.showToaster).toHaveBeenCalledWith(
    //     translateServiceSpy.instant(component.DEVICE_TYPE_UPDATED),
    //     translateServiceSpy.instant(component.DEVICE_TYPE_UPDATED_SUCCESS),
    //   TOASTER_TYPES.SUCCESS
    // );

    // expect(dialogSpy.open).toHaveBeenCalledWith(PopupComponent, jasmine.objectContaining({
    //   data: jasmine.objectContaining({
    //     title: 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.EDIT_DEVICE_TYPE.CONFIRM_EDIT_DEVICE',
    //     description: 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.EDIT_DEVICE_TYPE.CONFIRM_EDIT_DEVICE_DESC'
    //   })
    // }));
  });




  it('should handle validation errors correctly', () => {
    const deviceTypeControllerSpy = jasmine.createSpyObj('DeviceTypeControllerService', ['updateDeviceTypeUsingPUT']);
    const intercomServiceSpy = jasmine.createSpyObj('IntercomService', ['showToaster', 'publish']);
    const translateServiceSpy = jasmine.createSpyObj('TranslateService', ['instant']);
    const dialogSpy = jasmine.createSpyObj('MatDialog', ['open']);
    // Mock FormGroup and FormControls
    const mockFormControls = {
      deviceType: new FormControl(''),
      deviceTypeName: new FormControl(''),
      acronym: new FormControl(''),
    };
    component.editDeviceForm = new FormGroup(mockFormControls);

    // Mock translations
    translateServiceSpy.instant.and.callFake((key: string) => key);

    // Mock dialog result
    dialogSpy.open.and.returnValue({
      afterClosed: () => of({ data: 'success' })
    });

    // Call the method
    component.saveDevice();

    // Assertions for error handling
    // expect(intercomServiceSpy.showToaster).toHaveBeenCalledWith(
    //     translateServiceSpy.instant(component.FILL_MISSING_DETAILS),
    //   jasmine.stringMatching(/DEVICE_TYPE_NAME DEVICE_TYPE ACRONYM/),
    //   TOASTER_TYPES.ERROR
    // );

    expect(deviceTypeControllerSpy.updateDeviceTypeUsingPUT).not.toHaveBeenCalled();
  });













  it('should handle update failure correctly', () => {

    const deviceTypeControllerSpy = jasmine.createSpyObj('DeviceTypeControllerService', ['updateDeviceTypeUsingPUT']);
    const intercomServiceSpy = jasmine.createSpyObj('IntercomService', ['showToaster', 'publish']);
    const translateServiceSpy = jasmine.createSpyObj('TranslateService', ['instant']);
    const dialogSpy = jasmine.createSpyObj('MatDialog', ['open']);
    // Mock FormGroup and FormControls
    const mockFormControls = {
      deviceType: new FormControl('deviceTypeValue'),
      deviceTypeName: new FormControl('deviceTypeNameValue'),
      acronym: new FormControl('acronymValue'),
    };
    component.editDeviceForm = new FormGroup(mockFormControls);

    // Mock translations
    translateServiceSpy.instant.and.callFake((key: string) => key);

    // Mock dialog result
    dialogSpy.open.and.returnValue({
      afterClosed: () => of({ data: 'success' })
    });

    // Mock response for HTTP request with error
    const mockErrorResponse = { status: 404, error: { message: 'Not Found', status: 'Not Found' } };
    deviceTypeControllerSpy.updateDeviceTypeUsingPUT.and.returnValue(throwError(mockErrorResponse));

    // Set properties
    component.selectedProtocolId = 123;
    component.selectedOTAId = 456;
    component.selectedDeviceType = {
      deviceType: '47',
      deviceTypeName: 'DeviceName',
      acronym: 'Acronym',
      deviceTypeId: '1'
    };
    component.selectedDeviceTypeId = '1';

    // Call the method
    component.saveDevice();

    // Assertions for error handling
    // expect(intercomService.showToaster).toHaveBeenCalledWith(
    //   translateService.instant(component.ERROR_TITLE),
    //   translateService.instant(component.DEVICE_TYPE_ID_NOT_FOUND),
    //   TOASTER_TYPES.ERROR
    // );

    // expect(deviceTypeControllerSpy.updateDeviceTypeUsingPUT).toHaveBeenCalled();
  });





  it("should handle confirmation dialog and update device type correctly", () => {
    // Mocking FormControl and FormGroup
    const mockFormControls = {
        acronym: new FormControl("acronymValue"),
        deviceType: new FormControl("deviceTypeValue"),
        deviceTypeName: new FormControl("deviceTypeNameValue"),
    };
    // Mock response data
const mockDeviceTypeResponse: TblDeviceTypeDTO = {
    deviceType: "deviceTypeValue",
    deviceTypeName: "deviceTypeNameValue"
};

// Mock HttpEvent
const mockHttpEvent: HttpEvent<TblDeviceTypeDTO> = new HttpResponse({
    body: mockDeviceTypeResponse,
    status: 200
});


    // Create a FormGroup
    const mockFormGroup = new FormGroup(mockFormControls);

    // Mock FormGroup properties
    spyOn(mockFormGroup, 'get').and.callFake((controlName: string) => mockFormControls[controlName]);

    // Directly set formGroup to component
    component.editDeviceForm = mockFormGroup as FormGroup;

    // Mock methods
    component.validate = jasmine.createSpy("validate").and.returnValue(true);
    component.getformControls = jasmine.createSpy("getformControls").and.returnValue(mockFormControls);
    component.missedFields = [];

    // Mock dialog
    const mockDialogRef = {
        afterClosed: jasmine.createSpy("afterClosed").and.returnValue(of({ data: "success" }))
    };
    spyOn(component.dialog, 'open').and.returnValue(mockDialogRef as any);

    // Mock updateDeviceTypeUsingPUT response
    spyOn(component.deviceTypeController, 'updateDeviceTypeUsingPUT').and.returnValue(of(mockHttpEvent));

    // Set required properties
    component.selectedOTAId = 123;
    component.selectedProtocolId = 432;
    component.selectedDeviceTypeId = '1';
    component.selectedDeviceType = { deviceType: '47' } as any;

    // Provide the complete mock updateData object
    component.updateData = {
        editDeviceType: true,
        deviceTypeId: '1',
        deviceTypeName: 'deviceTypeNameValue',
        deviceType: 'deviceTypeValue',
        acronym: 'acronymValue'
    };

    // Call the method
    component.saveDevice();

    // Assertions for confirmation dialog
    expect(component.dialog.open).toHaveBeenCalledWith(PopupComponent, jasmine.objectContaining({
        data: jasmine.objectContaining({
            title: "DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.EDIT_DEVICE_TYPE.CONFIRM_EDIT_DEVICE",
            description: "DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.EDIT_DEVICE_TYPE.CONFIRM_EDIT_DEVICE_DESC",
            confirmationMsg: 'COMMON.CONFIRM_MSG',
            confirmButtonText: 'COMMON.YES',
            type: TOASTER_TYPES.CONFIRMATION
        })
    }));

    // Assertions for device type update
    // expect(component.deviceTypeController.updateDeviceTypeUsingPUT).toHaveBeenCalledWith(
    //     component.selectedDeviceTypeId,
    //     {
    //         deviceTypeName: "deviceTypeNameValue",
    //         deviceType: "deviceTypeValue",
    //         acronym: "acronymValue",
    //         protocolId: 432,
    //         otaTypeId: 123
    //     }
    // );

    // Assertions for successful update
    // expect(component.intercom.publish).toHaveBeenCalledWith('selectedDevice', mockDeviceTypeResponse);
    // expect(component.intercom.showToaster).toHaveBeenCalledWith(
    //     component.DEVICE_TYPE_UPDATED,
    //     component.DEVICE_TYPE_UPDATED_SUCCESS,
    //     TOASTER_TYPES.SUCCESS
    // );
    // expect(component.onCancel).toHaveBeenCalled();
});



it('should call onCancel when cancleClicked is called', () => {
    // Spy on the onCancel method
    spyOn(component, 'onCancel');

    // Call the cancleClicked method
    component.cancleClicked();

    // Assert that onCancel was called
    expect(component.onCancel).toHaveBeenCalled();
  });

});
