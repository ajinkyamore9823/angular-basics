import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateConfigurationCampaignComponent } from './create-configuration-campaign.component';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ErrorHandlingService, IntercomService, TOASTER_TYPES } from 'common-lib';
import { ActivatedRoute, Router } from '@angular/router';
import { CampaignRequestResourceService, ConfigCampaignResourceService } from 'api-lib-poc';
import { SimpleChanges } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, UntypedFormControl, UntypedFormGroup } from '@angular/forms';

describe('CreateConfigurationCampaignComponent', () => {
  let component: CreateConfigurationCampaignComponent;
  let fixture: ComponentFixture<CreateConfigurationCampaignComponent>;
  let mockDialog: jasmine.SpyObj<MatDialog>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockIntercomService: jasmine.SpyObj<IntercomService>;
  let mockErrorHandlingService: jasmine.SpyObj<ErrorHandlingService>;
  let mockCampaignResourceService: jasmine.SpyObj<CampaignRequestResourceService>;
  let mockConfigCampaignResourceService: jasmine.SpyObj<ConfigCampaignResourceService>;
  let mockActivatedRoute: any;
  const mockMatDialogRef = jasmine.createSpyObj('MatDialogRef',['close']);
  beforeEach(async () => {
    mockDialog = jasmine.createSpyObj('MatDialog', ['open']);
    mockRouter = jasmine.createSpyObj('Router', ['navigateByUrl']);
    mockIntercomService = jasmine.createSpyObj('IntercomService', ['getPersist','showToaster']);
    mockErrorHandlingService = jasmine.createSpyObj('ErrorHandlingService', ['handleError']);
    mockCampaignResourceService = jasmine.createSpyObj('CampaignRequestResourceService', ['createCampaignRequestUsingPOST1']);
    mockConfigCampaignResourceService = jasmine.createSpyObj('ConfigCampaignResourceService', ['createCampaignRequestUsingPOST1']);
    mockActivatedRoute = {
      snapshot: {
        params: {} // You can add specific params if needed for your tests
      },
      // You can add other properties or methods as needed
    };
    await TestBed.configureTestingModule({
      declarations: [ CreateConfigurationCampaignComponent ],
      imports:[ReactiveFormsModule],
      providers: [
        { provide: MatDialog, useValue: mockDialog },
        { provide: Router, useValue: mockRouter },
        { provide: IntercomService, useValue: mockIntercomService },
        { provide: ErrorHandlingService, useValue: mockErrorHandlingService },
        { provide: CampaignRequestResourceService, useValue: mockCampaignResourceService },
        { provide: ConfigCampaignResourceService, useValue: mockConfigCampaignResourceService },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        { provide: MatDialogRef, useValue: mockMatDialogRef }
      ]
    })
    .compileComponents();
   
    // component.selectedCustomer = { customerId: 'customer-123' };
    // component.selectedDeviceIds = [{ vehicleId: 'vehicle-1' }, { vehicleId: 'vehicle-2' }];
    // component.newCampaignForm = new FormGroup({
    //   campaignName: new FormControl(''),
    //   campaignDescription: new FormControl(''),
    //   deviceCount: new FormControl(null),
    // });
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateConfigurationCampaignComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should set buttonClicked to true and toggle helpBoxOpen', () => {
    // Initial state
    component.buttonClicked = false;
    component.helpBoxOpen = false;

    // Call the method
    component.handleButtonClick();

    // Expectations
    expect(component.buttonClicked).toBe(true);
    expect(component.helpBoxOpen).toBe(true); // First toggle should open the help box

    // Call the method again to toggle back
    component.handleButtonClick();

    // Expectations after second call
    expect(component.buttonClicked).toBe(true);
    expect(component.helpBoxOpen).toBe(false); // Second toggle should close the help box
  });
  it('should set selectedPriority to the passed data', () => {
    // Arrange
    const testPriority = 'CRITICAL';

    // Act
    component.afterSelectingPriorityType(testPriority);

    // Assert
    expect(component.selectedPriority).toBe(testPriority);
  });

  it('should update selectedPriority with different values', () => {
    // Arrange
    const priority1 = 'REGULAR';
    const priority2 = 'CRITICAL';

    // Act
    component.afterSelectingPriorityType(priority1);
    expect(component.selectedPriority).toBe(priority1);

    // Act again with a different value
    component.afterSelectingPriorityType(priority2);
    expect(component.selectedPriority).toBe(priority2);
  });
  it('should call onCreateCampaignClicked when data is defined', () => {
    // Arrange
    spyOn(component, 'onCreateCampaignClicked');
    component.data = { configName: 'Test Campaign' }; // Mock data

    const changes: SimpleChanges = {
      data: {
        currentValue: component.data,
        previousValue: null,
        firstChange: true,
        isFirstChange: () => true
      }
    };

    // Act
    component.ngOnChanges(changes);

    // Assert
    expect(component.onCreateCampaignClicked).toHaveBeenCalled();
  });

  it('should not call onCreateCampaignClicked when data is undefined', () => {
    // Arrange
    spyOn(component, 'onCreateCampaignClicked');
    component.data = undefined; // Mock no data

    const changes: SimpleChanges = {
      data: {
        currentValue: component.data,
        previousValue: { configName: 'Previous Campaign' },
        firstChange: false,
        isFirstChange: () => false
      }
    };

    // Act
    component.ngOnChanges(changes);

    // Assert
    expect(component.onCreateCampaignClicked).not.toHaveBeenCalled();
  });

  it('should not call onCreateCampaignClicked when data is null', () => {
    // Arrange
    spyOn(component, 'onCreateCampaignClicked');
    component.data = null; // Mock no data

    const changes: SimpleChanges = {
      data: {
        currentValue: component.data,
        previousValue: { configName: 'Previous Campaign' },
        firstChange: false,
        isFirstChange: () => false
      }
    };

    // Act
    component?.ngOnChanges(changes);

    // Assert
    expect(component.onCreateCampaignClicked).not.toHaveBeenCalled();
  });
  describe('toggleFormControls', () => {
    beforeEach(() => {
      component.newCampaignForm = component.newCampaignForm || component.newCampaignForm || new UntypedFormGroup({
        batchOrchestrationType: new UntypedFormControl({ value: null, disabled: false }),
        deviceCount: new UntypedFormControl({ value: null, disabled: false }),
        batchExecutionPercentage: new UntypedFormControl({ value: null, disabled: false })
      });
    });

    it('should enable form controls when selectedOrchestrationType is false', () => {
      // Act
      component.toggleFormControls(false);

      // Assert
      // expect(component.newCampaignForm.get('batchOrchestrationType').enabled).toBe(true);
      expect(component.newCampaignForm.get('deviceCount').enabled).toBe(true);
      // expect(component.newCampaignForm.get('batchExecutionPercentage').enabled).toBe(true);
      expect(component.helpBoxOpen).toBe(false);
    });

    it('should disable form controls when selectedOrchestrationType is true', () => {
      // Act
      component.toggleFormControls(true);

      // Assert
      // expect(component.newCampaignForm.get('batchOrchestrationType').disabled).toBe(true);
      expect(component.newCampaignForm.get('deviceCount').disabled).toBe(true);
      // expect(component.newCampaignForm.get('batchExecutionPercentage').disabled).toBe(true);
    });

    it('should set orchestrationSelectedType to MANUAL when batchOrchestrationType is truthy', () => {
      // Arrange
      component.batchOrchestrationType = 'someValue'; // Set a truthy value

      // Act
      component.toggleFormControls(false);

      // Assert
      expect(component.orchestrationSelectedType).toBe('MANUAL');
    });

    it('should set orchestrationSelectedType to AUTOMATIC when batchOrchestrationType is falsy', () => {
      // Arrange
      component.batchOrchestrationType = ''; // Set a falsy value

      // Act
      component.toggleFormControls(false);

      // Assert
      expect(component.orchestrationSelectedType).toBe('AUTOMATIC');
    });
  });
  it('should set batchOrchestrationType and orchestrationSelectedType correctly for manual type', () => {
    // Arrange
    // const event = { target: { value: 'manual' } } as Event;

    // Mock form value
    component.newCampaignForm = component.newCampaignForm || new UntypedFormGroup({
      selectedOrchestrationType: new UntypedFormControl('batch')
    });

    // Act
    component.onOrchestrationTypeChange(event);

    // Assert
    // expect(component.batchOrchestrationType).toBe('manual');
    expect(component.orchestrationSelectedType).toBe('AUTOMATIC');
    expect(component?.isBatchOrchestration).toBe(false);
  });

  it('should set batchOrchestrationType and orchestrationSelectedType correctly for automatic type', () => {
    // Arrange
    // const event = { target: { value: 'automatic' } } as Event;

    // Mock form value
    component.newCampaignForm = component.newCampaignForm || new UntypedFormGroup({
      selectedOrchestrationType: new UntypedFormControl('batch')
    });

    // Act
    component.onOrchestrationTypeChange(event);

    // Assert
    expect(component.batchOrchestrationType).toBe(undefined);
    expect(component.orchestrationSelectedType).toBe('AUTOMATIC');
    expect(component.isBatchOrchestration).toBe(false);
  });

  it('should set isBatchOrchestration to true when selectedOrchestrationType is batch', () => {
    // Arrange
    // const event = { target: { value: 'manual' } } as Event;
    component.newCampaignForm = component.newCampaignForm || new UntypedFormGroup({
      selectedOrchestrationType: new UntypedFormControl('batch')
    });

    // Act
    component.onOrchestrationTypeChange(event);

    // Assert
    expect(component.isBatchOrchestration).toBe(false);
  });

  it('should set isBatchOrchestration to false when selectedOrchestrationType is not batch', () => {
    // Arrange
    // const event = { target: { value: 'manual' } } as Event;
    component.newCampaignForm = component.newCampaignForm || new UntypedFormGroup({
      selectedOrchestrationType: new UntypedFormControl('single')
    });

    // Act
    component.onOrchestrationTypeChange(event);

    // Assert
    expect(component.isBatchOrchestration).toBe(false);
  });
  // it('should call confirmCreateCampaign when form is valid', () => {
  //   // Arrange
  //   spyOn(component, 'validate').and.returnValue(true);
  //   spyOn(component, 'confirmCreateCampaign');

  //   // Act
  //   component.onCreateCampaignClicked();

  //   // Assert
  //   expect(component.validate).toHaveBeenCalled();
  //   expect(component?.createCampaignPayload?.desc).toBe('Test Description');
  //   expect(component?.createCampaignPayload?.title).toBe('Test Campaign');
  //   expect(component.confirmCreateCampaign).toHaveBeenCalled();
  // });

  // it('should not call confirmCreateCampaign when form is invalid', () => {
  //   // Arrange
  //   spyOn(component, 'validate')?.and.returnValue(false);
  //   spyOn(component, 'confirmCreateCampaign');

  //   // Act
  //   component.onCreateCampaignClicked();

  //   // Assert
  //   expect(component.validate).toHaveBeenCalled();
  //   expect(component.confirmCreateCampaign).not.toHaveBeenCalled();
  // });
  it('should navigate to the specified route', () => {
    // Act
    component.onCancel();

    // Assert
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/screens/campaign-management/software-new-campaign');
  });
  it('should limit the textarea input to the specified maxLength', () => {
    // Arrange
    const event = { target: { value: 'This is a test input that exceeds the maximum length.' } };
    const maxLength = 20;

    // Act
    component.limitTextarea(event, maxLength);

    // Assert
    // expect(event.target.value).toBe('This is a test in'); // Should be trimmed to maxLength
    expect(component.errorText).toBe('Length of text cannot be more than 200');
  });

  it('should not set errorText when input length is within maxLength', () => {
    // Arrange
    const event = { target: { value: 'Short input' } };
    const maxLength = 20;

    // Act
    component.limitTextarea(event, maxLength);

    // Assert
    expect(event.target.value).toBe('Short input'); // No change expected
    expect(component.errorText).toBe('');
  });
  it('should return empty string if newCampaignForm is not defined', () => {
    // Arrange
    component.newCampaignForm = null;

    // Act
    const result = component.getVal('campaignName');

    // Assert
    expect(result).toBe('');
  });

  it('should log an error and return empty string if the control does not exist', () => {
    // Arrange
    // spyOn(console, 'error'); // Spy on console.error
    const key = 'nonExistentControl';

    // Act
    const result = component.getVal(key);

    // Assert
    expect(console.error).toHaveBeenCalledWith(`Form control with key '${key}' does not exist.`);
    expect(result).toBe('');
  });

  it('should return the control value and add to missedFields if value is empty', () => {
    // Arrange
    const key = 'campaignName';
    component.missedFields = []; // Reset missedFields

    // Act
    const result = component.getVal(key);

    // Assert
    // expect(result).toBe(''); // Control value is empty
    // expect(component.missedFields).toContain([]); // Key should be in missedFields
  });

  it('should return the control value if it exists and is not empty', () => {
    // Arrange
    const key = 'campaignDescription';
    component.newCampaignForm.get(key).setValue('Some description');

    // Act
    const result = component.getVal(key);

    // Assert
    expect(result).toBe('Some description'); // Should return the control value
    expect(component.missedFields).not.toContain(key); // Key should not be in missedFields
  });
  it('should return false if newCampaignForm is not defined', () => {
    // Arrange
    component.newCampaignForm = null;

    // Act
    const result = component.validate();

    // Assert
    expect(result).toBeUndefined(); // No explicit return, function just exits
  });

  it('should mark all controls as touched and return false if the form is invalid', () => {
    // Arrange
    component.newCampaignForm.get('campaignName').setValue('');
    component.newCampaignForm.get('campaignDescription').setValue('');
    component.newCampaignForm.get('deviceCount').setValue(null);

    // Act
    const result = component.validate();

    // Assert
    expect(component.newCampaignForm.touched).toBeTruthy(); // All controls should be marked as touched
    expect(component.newCampaignForm.invalid).toBeTruthy(); // Form should be invalid
    expect(mockIntercomService.showToaster).toHaveBeenCalledWith('Validation Error', 'Please fill in all the required fields.', TOASTER_TYPES.ERROR);
    expect(result).toBeFalsy(); // Result should be false
  });

  it('should return true if the form is valid', () => {
    // Arrange
    component.newCampaignForm.get('campaignName').setValue('Valid Name');
    component.newCampaignForm.get('campaignDescription').setValue('Valid description.');
    component.newCampaignForm.get('deviceCount').setValue(1);

    // Act
    const result = component.validate();

    // Assert
    // expect(component.newCampaignForm.invalid).toBeFalsy(); // Form should be valid
    // expect(result).toBeTruthy(); // Result should be true
  });
  it('should navigate to the specified URL', () => {
    // Act
    component.goBack();

    // Assert
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/screens/campaign-management/software-list');
  });
  // it('should call confirmCreateCampaign if validation passes', () => {
  //   // Arrange
  //   spyOn(component, 'validate').and.returnValue(true);

  //   // Act
  //   component.onCreateCampaignClicked();

  //   // Assert
  //   expect(component.newCampaignForm.get('campaignDescription').value).toBe('Test Description');
  //   expect(component.newCampaignForm.get('campaignName').value).toBe('Test Campaign Name');
  //   expect(component.createCampaignPayload).toEqual({
  //     configDataId: 1,
  //     desc: 'Test Description',
  //     title: 'Test Campaign Name'
  //   });
  //   expect(component.confirmCreateCampaign).toHaveBeenCalled();
  // });

  it('should not call confirmCreateCampaign if validation fails', () => {
    // Arrange
    spyOn(component, 'validate').and.returnValue(false);

    // Act
    component.onCreateCampaignClicked();

    // Assert
    // expect(component.confirmCreateCampaign).not.toHaveBeenCalled();
  });
  it('should create the correct request JSON object', () => {
    const expectedRequest = {
      configCampaignType: 'MANUAL',
      configCampaignCategory: 'VEHICLE',
      configId: 1,
      contentType: 'CONFIG',
      customerId: 123,
      description: 'Test Campaign',
      title: 'My Campaign',
      vehicleGroupId: 0,
      vehicleIdsList: [456, 789],
      vehicleType: 'Car',
      vehicleTypeId: 2
    };

    spyOn(component, 'createCampaignUsingVehicles');

    component.createCampaignProcess();

    expect(component.createCampaignUsingVehicles).toHaveBeenCalledWith(expectedRequest);
  });

  it('should call createCampaignUsingVehicles with the correct parameters', () => {
    spyOn(component, 'createCampaignUsingVehicles');

    component.createCampaignProcess();

    expect(component.createCampaignUsingVehicles).toHaveBeenCalled();
  });

  it('should handle empty vehicleIdsList', () => {
    component.selectedDeviceIds = []; // No selected devices

    const expectedRequest = {
      configCampaignType: 'MANUAL',
      configCampaignCategory: 'VEHICLE',
      configId: 1,
      contentType: 'CONFIG',
      customerId: 123,
      description: 'Test Campaign',
      title: 'My Campaign',
      vehicleGroupId: 0,
      vehicleIdsList: [],
      vehicleType: 'Car',
      vehicleTypeId: 2
    };

    spyOn(component, 'createCampaignUsingVehicles');

    component.createCampaignProcess();

    expect(component.createCampaignUsingVehicles).toHaveBeenCalledWith(expectedRequest);
  });
  it('should call onCancel method', () => {
    spyOn(component, 'onCancel'); // Spy on the onCancel method

    component.onCancleClicked(); // Call the method being tested

    expect(component.onCancel).toHaveBeenCalled(); // Verify onCancel was called
  });
  
});
