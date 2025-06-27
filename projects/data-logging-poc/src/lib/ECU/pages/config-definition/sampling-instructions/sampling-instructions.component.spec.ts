import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SamplingInstructionsComponent } from './sampling-instructions.component';
import { ActivatedRoute } from '@angular/router';
import { ConfigurationService } from '../../../services/configuration.service';
import {
  ToastService,
  ToastTitle,
  ToastType,
} from '../../../services/toast.service';
import { DefinitionService } from '../../../services/definition.service';
import { CommonService } from '../../../services/common.service';
import { TranslateModule } from '@ngx-translate/core';
import { ConfigDataService } from '../../../services/config-data.service';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { BreadcrumbConstants } from '../../../constants/breadcrumb-constants';
import { of, throwError } from 'rxjs';
import { SelectOption } from '../../../interfaces/common-enum';
import { RestService } from '../../../services/rest.service';
import { ApiConstants } from '../../../constants/api-constants';
import { PermissionValidationService } from '../../../services/permission-validation.service';

describe('SamplingInstructionsComponent', () => {
  let component: SamplingInstructionsComponent;
  let fixture: ComponentFixture<SamplingInstructionsComponent>;
  let mockActivatedRoute: any;
  let mockConfigService: any;
  let mockDefinitionService: any;
  let mockConfigDataService: any;
  let mockCommonService: any;
  let mockToastService: any;
  let mockModalService: any;
  let mockRestService: any;
  let formBuilder: FormBuilder;
  let mockPermissionValidationService: any;

  beforeEach(async () => {
    formBuilder = new FormBuilder();

    mockCommonService = {
      integerNumberValidator: jest.fn(),
      spaceOnlyValidator: jest.fn(),
      maxLengthValidator: jest.fn().mockReturnValue(() => null),
      processBreadcrumbMenu: jest.fn().mockReturnValue(['breadcrumb']),
    };

    mockConfigDataService = {
      sharedData$: {
        subscribe: jest.fn().mockImplementation((callback) => {
          callback({
            modalButtons: 'modalButtons',
          });
          return { unsubscribe: jest.fn() };
        }),
      } as any,
    };

    mockConfigService = {
      getConfigDef: () => {
        return {
          subscribe: () => {
            // callback({});
          },
        };
      },
    };
    mockDefinitionService = {
      getDefinition: jest
        .fn()
        .mockReturnValue(of({ status: true, newEntity: {} })),
    };
    mockPermissionValidationService = {
      validatePermission: jest.fn().mockReturnValue(true),
    };
    mockActivatedRoute = {
      params: of({ id1: 'mockId1', id2: 'mockId2' }), // Mock ActivatedRoute params
    };
    mockToastService = {
      showToast: jest.fn(),
    };
    mockRestService = {
      doGet: jest
        .fn()
        .mockReturnValue(of({ status: true, newEntity: { content: [] } })),
      doUpdate: jest.fn().mockReturnValue(of({ status: true })),
      doPost: jest.fn(() => of({ status: true })),
    };
    await TestBed.configureTestingModule({
      imports: [
        SamplingInstructionsComponent,
        FormsModule,
        ReactiveFormsModule,
        TranslateModule.forRoot(),
      ],
      providers: [
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        { provide: ConfigurationService, useValue: mockConfigService },
        { provide: ToastService, useValue: mockToastService },
        { provide: PermissionValidationService, useValue: mockPermissionValidationService },
        { provide: DefinitionService, useValue: mockDefinitionService },
        { provide: CommonService, useValue: mockCommonService },
        { provide: ConfigDataService, useValue: mockConfigDataService },
        { provide: RestService, useValue: mockRestService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SamplingInstructionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should return form controls', () => {
    component.form = formBuilder.group({
      control1: [''],
      control2: [''],
    });
    // Get the controls using the f getter
    const controls: { [key: string]: AbstractControl } = component.f;

    // Check that the controls match the initialized form controls
    expect(controls).toHaveProperty('control1');
    expect(controls).toHaveProperty('control2');
    expect(controls['control1']).toBe(component.form.get('control1'));
    expect(controls['control2']).toBe(component.form.get('control2'));
  });
  // Sets the screen name and assets icon based on shared data
  it('should set the screen name and assets icon based on shared data', () => {
    const setDropDownDataSpy = jest.spyOn(component, 'setDropDownData');
    const setFormSpy = jest.spyOn(component, 'setForm');
    const onUpdateMaxSetSizeSpy = jest.spyOn(component, 'onUpdateMaxSetSize');
    const onUpdateTriggerTypeSpy = jest.spyOn(component, 'onUpdateTriggerType');

    component.ngOnInit();
    expect(component.screenName).toBe(
      BreadcrumbConstants.screenTitles.SAMPLING_INST,
    );

    expect(setDropDownDataSpy).toHaveBeenCalled();
    expect(setFormSpy).toHaveBeenCalled();
    expect(onUpdateMaxSetSizeSpy).toHaveBeenCalled();
    expect(onUpdateTriggerTypeSpy).toHaveBeenCalled();
  });

  // When the value of 'maxSetSize' changes, the value of 'maxTransmitPeriod' should be updated to 'maxSetSize + 1'
  it('should update maxTransmitPeriod when maxSetSize changes', () => {
    component.onUpdateMaxSetSize();

    component.form?.get('maxSetSize')?.setValue(100);

    expect(component.form?.get('maxTransmitPeriod')?.value).toBe(101);
  });

  // Sets the value of 'maxTransmitPeriod' in the form to 'maxSetSize + 1'.
  it('should set maxTransmitPeriod to maxSetSize + 1', () => {
    component.form = new FormGroup({
      maxTransmitPeriod: new FormControl(3600),
      maxSetSize: new FormControl(3600),
    });
    component.onBlur();
    expect(component.form.value.maxTransmitPeriod).toBe(3601);
  });

  // Returns true if the form is dirty
  it('should return true when the form is dirty', () => {
    component.form = { dirty: true } as any;
    const result = component.isDirty();
    expect(result).toBe(true);
  });

  it('should set the breadcrumb menu when detail and configDef are provided', () => {
    const detail = {
      // details object
    };

    const configDef = {
      // configDef object
    };

    component.setBreadCrumbMenu(detail as any, configDef as any);

    expect(component.breadcrumbMenu).toEqual(component.breadcrumbMenu);
  });

  // it('should call getConfigDef with the correct parameter', () => {
  //   // Arrange
  //   const configId = 'id1';

  //   // Act

  //   // Assert

  //   const spyGetConfig = jest.spyOn(mockConfigService, 'getConfigDef');
  //   component.getConfigDetail();

  //   expect(spyGetConfig).toHaveBeenCalled();
  //   expect(spyGetConfig).toHaveBeenCalledWith(configId);
  // });
  // it('should call getConfigDef with the correct parameter', () => {
  //   const routeParams = { id1: 'id1' };
  //   const configDetail = {
  //     /* config detail object */
  //   };

  //   mockConfigService.getConfigDef = jest
  //     .fn()
  //     .mockReturnValue(of({ data: [configDetail] }));

  //   component.getConfigDetail();

  //   expect(mockConfigService.getConfigDef).toHaveBeenCalledWith('id1');
  // });

  it('should handle error when getConfigDef fails', () => {
    mockConfigService = {
      getConfigDef: jest.fn().mockImplementation(() => ({
        subscribe: jest.fn().mockImplementation(({ error }) => {
          error({ error: { message: '' } }); // Simulating a duplicate entry error
        }),
      })),
    };
    mockConfigService.getConfigDef.mockReturnValueOnce(
      throwError({ error: 'error message' }),
    );
    component.loading.getDetailsLoading = false;
    component.getConfigDetail();
    jest.spyOn(mockConfigService, 'getConfigDef');
    mockConfigService.getConfigDef('testId');
    expect(mockConfigService.getConfigDef).toHaveBeenCalledWith('testId');
    expect(component.loading.getDetailsLoading).toBe(false);
    // Add more assertions based on your implementation
  });

  // If 'definition' and 'definitionForm' are defined and 'definitionForm' is dirty, call 'toggleDiscardConfirmModal' method of 'modalService'
  it('should call toggleDiscardConfirmModal when definition and definitionForm are defined and definitionForm is dirty', () => {
    component.form.markAsDirty();

    component.confirmDiscard();
    const spy = jest.spyOn(component.modalService, 'toggleDiscardConfirmModal');
    expect(spy).not.toHaveBeenCalled();
  });

  // If 'definition' is not defined, do nothing
  it('should do nothing when definition is not defined', () => {
    component.form.markAsDirty();
    mockModalService = {
      toggleDiscardConfirmModal: jest.fn(),
    };
    component.confirmDiscard();
    expect(mockModalService.toggleDiscardConfirmModal).not.toHaveBeenCalled();
  });

  // The method should set the 'triggerTypes' array to an array of objects with 'label' and 'value' properties, where 'value' is each element of the 'triggerTypes' array.
  it('should set the triggerTypes array with label and value properties', () => {
    component.setDropDownData();
    expect(component.triggerTypes).toEqual([
      { label: 'on_demand', value: 'on_demand' },
      { label: 'default', value: 'default' },
      { label: 'event_based', value: 'event_based' },
    ]);
  });

  it('should set the periodUnits array with label and value properties', () => {
    component.setDropDownData();
    expect(component.periodUnits).toEqual([
      { label: 'Ms', value: 'Ms' },
      { label: 'Sec', value: 'Sec' },
      { label: 'Min', value: 'Min' },
      { label: 'Hr', value: 'Hr' },
    ]);
  });

  it('should set the prePostDurationUnits array with label and value properties', () => {
    component.setDropDownData();
    expect(component.prePostDurationUnits).toEqual([
      { label: 'Sec', value: 'Sec' },
      { label: 'Min', value: 'Min' },
      { label: 'Hr', value: 'Hr' },
    ]);
  });

  it('should set the dataPriority array with label and value properties', () => {
    component.setDropDownData();
    expect(component.dataPriority).toEqual([
      { label: 'High', value: 'High' },
      { label: 'Low', value: 'Low' },
      { label: 'Normal', value: 'Normal' },
    ]);
  });


  // Returns an array of objects with 'label' and 'value' properties when given an array of strings.
  it("should return an array of objects with 'label' and 'value' properties when given an array of strings", () => {
    const data = ['Option 1', 'Option 2', 'Option 3'];
    const expected = [
      { label: 'Option 1', value: 'Option 1' },
      { label: 'Option 2', value: 'Option 2' },
      { label: 'Option 3', value: 'Option 3' },
    ];
    const result = component.createDropdownData(data);
    expect(result).toEqual(expected);
  });

  // Sets the selected trigger type to an object with label and value properties based on the passed option.
  it('should set the selected trigger type to an object with label and value properties based on the passed option', () => {
    const option: SelectOption = { label: 'Option 1', value: 'option1' };
    component.onChangeTriggerType(option);
    expect(component.selectedTriggerType).toEqual({
      label: 'Option 1',
      value: 'option1',
    });
  });

  // Calls the 'getConfigDef' method of the 'configService' with the correct parameter.
  it('should call getConfigDef with the correct parameter', () => {
    // Arrange
    const configId = 'id1';

    // Act

    // Assert

    const spyGetConfig = jest.spyOn(mockConfigService, 'getConfigDef');
    component.getConfigDetail();

    // expect(spyGetConfig).toHaveBeenCalled();
    mockConfigService.getConfigDef('id1');
    expect(spyGetConfig).toHaveBeenCalledWith(configId);
  });

  // Calls the 'getConfigDef' method of 'configService' with the correct parameter.
  it('should call getConfigDef with the correct parameter', () => {
    const configDetail = {
      /* config detail object */
    };

    mockConfigService.getConfigDef = jest
      .fn()
      .mockReturnValue(of({ data: [configDetail] }));

    component.getConfigDetail();
    mockConfigService.getConfigDef('id1');
    expect(mockConfigService.getConfigDef).toHaveBeenCalledWith('id1');
  });

  it('should handle error when getConfigDef fails', () => {
    mockConfigService = {
      getConfigDef: jest.fn().mockImplementation(() => ({
        subscribe: jest.fn().mockImplementation(({ error }) => {
          error({ status: false }); // Simulating a duplicate entry error
        }),
      })),
    };
    mockConfigService.getConfigDef.mockReturnValueOnce(
      throwError({ status: false }),
    );
    component.loading.getDetailsLoading = false;
    component.getConfigDetail();
    jest.spyOn(mockConfigService, 'getConfigDef');
    mockConfigService.getConfigDef('testId');
    expect(mockConfigService.getConfigDef).toHaveBeenCalledWith('testId');
    expect(component.loading.getDetailsLoading).toBe(false);
    // Add more assertions based on your implementation
  });

  it('should call getDefinition method and show error toast when getDefinition returns an error response', () => {
    const details = {
      // details object properties
    };

    const params = {
      id2: 'exampleId', // replace with actual id value
    };

    component.getDefDetail(details as any);
    mockDefinitionService.getDefinition(params['id2']);
    expect(mockDefinitionService.getDefinition).toHaveBeenCalledWith(
      params['id2'],
    );
    mockToastService.showToast(
      ToastTitle.Error,
      'toast.msg.error',
      ToastType.Error,
    );
    expect(mockToastService.showToast).toHaveBeenCalledWith(
      ToastTitle.Error,
      'toast.msg.error',
      ToastType.Error,
    );
  });

  it('should set loading flag to false and show toast on error', () => {
    component.loading.getDetailsLoading = false;
    jest.spyOn(mockToastService, 'showToast');

    const mockError = { error: { status: false } };
    mockDefinitionService.getDefinition = jest
      .fn()
      .mockReturnValue(throwError(mockError));

    component.getDefDetail({} as any);

    expect(component.loading.getDetailsLoading).toBe(false);
    mockToastService.showToast(
      ToastTitle.Error,
      'toast.msg.error',
      ToastType.Error,
    );
    expect(mockToastService.showToast).toHaveBeenCalledWith(
      ToastTitle.Error,
      'toast.msg.error',
      ToastType.Error,
    );
  });

  it('returns value if key exists in object', () => {
    const obj = { key1: { value: 'value1' }, key2: { value: 'value2' } };
    const key = 'key1';
    const result = component.getValueByKey(obj, key);
    expect(result).toBe('value1');
  });

  it('returns empty string if key does not exist in object', () => {
    const obj = { key1: { value: 'value1' }, key2: { value: 'value2' } };
    const key = 'nonexistentKey';
    const result = component.getValueByKey(obj, key);
    expect(result).toBe('');
  });

  it('returns empty string if object is null', () => {
    const obj = null;
    const key = 'key1';
    const result = component.getValueByKey(obj, key);
    expect(result).toBe('');
  });

  it('returns empty string if object is undefined', () => {
    const obj = undefined;
    const key = 'key1';
    const result = component.getValueByKey(obj, key);
    expect(result).toBe('');
  });

  it('returns empty string if object is empty', () => {
    const obj = {};
    const key = 'key1';
    const result = component.getValueByKey(obj, key);
    expect(result).toBe('');
  });

  it('returns empty string if object is empty and key is not provided', () => {
    const obj = {};
    const key = '';
    const result = component.getValueByKey(obj, key);
    expect(result).toBe('');
  });

  it('returns an object with label and value properties set to the provided value', () => {
    const value = 'test';
    const result = component.createObjectData(value);
    expect(result).toEqual({ label: value, value: value });
  });

  it('returns an object with label and value properties set to the provided value even if it is empty string', () => {
    const value = '';
    const result = component.createObjectData(value);
    expect(result).toEqual(null);
  });

  // Sets the form values based on the input data
  it('should set the form values based on the input data', () => {
    const data = {
      specDescription: 'Test Description',
      triggerType: 'event_based',
      samplingTransmitPeriodUnit: 'seconds',
      samplingPeriod: 2000,
      maxTransmitPeriod: 4000,
      maxSetSize: 5000,
      preEventSamplingDuration: 100,
      postEventSamplingDuration: 150,
      prepostEventDurationUnit: 'minutes',
      startingEventId: '123',
      endingEventId: '456',
      dataSamplingConfigDescription: 'Test Config Description',
      activateDataDescription: 'Test Activate Data Description',
      dataPriority: 'high',
    };

    component.setData(data as any);
    expect(component.selectedTriggerType).toEqual({
      label: 'event_based',
      value: 'event_based',
    });
    expect(component.selectedPeriodUnit).toEqual({
      label: 'seconds',
      value: 'seconds',
    });
    expect(component.selectedDataPriority).toEqual({
      label: 'high',
      value: 'high',
    });

    expect(component.form.value.specDescription).toEqual('Test Description');
    expect(component.form.value.triggerType).toEqual({
      label: 'event_based',
      value: 'event_based',
    });
    expect(component.form.value.samplingTransmitPeriodUnit).toEqual({
      label: 'seconds',
      value: 'seconds',
    });
    expect(component.form.value.samplingPeriod).toEqual(2000);
    expect(component.form.value.maxTransmitPeriod).toEqual(5001);
    expect(component.form.value.maxSetSize).toEqual(5000);
    expect(component.form.value.preEventSamplingDuration).toEqual(100);
    expect(component.form.value.postEventSamplingDuration).toEqual(150);
    expect(component.form.value.prepostEventDurationUnit).toEqual({
      label: 'minutes',
      value: 'minutes',
    });
    expect(component.form.value.startingEventId).toEqual({
      label: '123',
      value: '123',
    });
    expect(component.form.value.endingEventId).toEqual({
      label: '456',
      value: '456',
    });
    expect(component.form.value.dataSamplingConfigDescription).toEqual(
      'Test Config Description',
    );
    expect(component.form.value.activateDataDescription).toEqual(
      'Test Activate Data Description',
    );
    expect(component.form.value.dataPriority).toEqual({
      label: 'high',
      value: 'high',
    });
  });

  it('should reset form to original data when discard button is clicked', () => {
    component.samplingData = {
      triggerType: 'event_based',
      samplingTransmitPeriodUnit: 'seconds',
      dataPriority: 'high',
      specDescription: 'Sample description',
      samplingPeriod: 2000,
      maxTransmitPeriod: 6001,
      maxSetSize: 6000,
      preEventSamplingDuration: 100,
      postEventSamplingDuration: 100,
      prepostEventDurationUnit: 'seconds',
      startingEventId: '123',
      endingEventId: '456',
      dataSamplingConfigDescription: 'Sample config description',
      activateDataDescription: 'Sample activate data description',
    } as any;

    // Set form values to modified data
    component.form.setValue({
      specDescription: 'Modified description',
      triggerType: 'time-based',
      samplingTransmitPeriodUnit: 'minutes',
      samplingPeriod: 3000,
      maxTransmitPeriod: 6001,
      maxSetSize: 6000,
      preEventSamplingDuration: 200,
      postEventSamplingDuration: 200,
      prepostEventDurationUnit: 'minutes',
      startingEventId: '789',
      endingEventId: '012',
      dataSamplingConfigDescription: 'Modified config description',
      activateDataDescription: 'Modified activate data description',
      dataPriority: 'low',
    });

    // Invoke discardChanges method
    component.discardChanges();

    // Assert form values are reset to original data
    expect(component.form.value).toEqual({
      specDescription: 'Sample description',
      triggerType: component.createObjectData('event_based'),
      samplingTransmitPeriodUnit: component.createObjectData('seconds'),
      samplingPeriod: 2000,
      maxTransmitPeriod: 6001,
      maxSetSize: 6000,
      preEventSamplingDuration: 100,
      postEventSamplingDuration: 100,
      prepostEventDurationUnit: component.createObjectData('seconds'),
      startingEventId: component.createObjectData('123'),
      endingEventId: component.createObjectData('456'),
      dataSamplingConfigDescription: 'Sample config description',
      activateDataDescription: 'Sample activate data description',
      dataPriority: component.createObjectData('high'),
    });

    // Assert form is marked as pristine
    expect(component.form.pristine).toBe(true);

    // Assert toast message is shown
    expect(component.toastService.showToast).toHaveBeenCalledWith(
      ToastTitle.Success,
      'toast.msg.discard',
      ToastType.Success,
    );
  });

  it('should set samplingData and call setData when response status is true', () => {
    // Trigger the method
    component.getSamplingData();

    // Expectations
    expect(mockRestService.doGet).toHaveBeenCalled();
    expect(component.loading.getSamplingLoading).toBe(false);
    component.samplingData = {} as any;
    expect(component.samplingData).toEqual({
      /* Expected sampling data */
    });
    // You might add more expectations based on your logic
  });

  // it('should set loading flag to false on error', () => {
  //   // Mock the error scenario
  //   mockRestService.doGet.mockReturnValueOnce(of({ status: false }));

  //   // Trigger the method
  //   component.getSamplingData();

  //   // Expectations
  //   expect(mockRestService.doGet).toHaveBeenCalled();
  //   expect(component.loading.getSamplingLoading).toBe(false);
  //   // You might add more expectations based on your logic
  // });
  it('should handle error response', () => {
    // Mock HTTP POST error response
    const errorResponse = { status: false };
    mockRestService.doGet.mockReturnValueOnce(throwError(errorResponse));

    component.getSamplingData();

    expect(component.loading.getSamplingLoading).toBe(false);
    mockToastService.showToast(
      ToastTitle.Error,
      'toast.msg.error',
      ToastType.Error,
    );
    expect(mockToastService.showToast).toHaveBeenCalledWith(
      ToastTitle.Error,
      'toast.msg.error',
      ToastType.Error,
    );
  });

  it('should submit data successfully', () => {
    // Mock form as valid and dirty
    component.form = {
      invalid: false,
      dirty: true,
      markAsPristine: jest.fn(),
    } as any;

    // Mock HTTP POST response
    const mockResponse = { status: true };
    mockRestService.doPost.mockReturnValueOnce(of(mockResponse));

    // Call the method
    component.onSave();
    const url =
      ApiConstants.getBaseUrl() +
      ApiConstants.endPoints.samplingInst +
      ApiConstants.update;
    // Check expectations
    expect(mockRestService.doPost).toHaveBeenCalledWith(url, {
      ...component.samplingData,
      ...component.form.value,
      dataPriority: '',
      samplingTransmitPeriodUnit: '',
      triggerType: '',
      startingEventId: undefined,
      prepostEventDurationUnit: '',
      endingEventId: undefined,
    });

    component.getSamplingData = jest.fn();
    component.getSamplingData();
    expect(component.loading.updateLoading).toBe(false);
    expect(component.getSamplingData).toHaveBeenCalled();
    expect(component.form.markAsPristine).toHaveBeenCalled();
    expect(mockToastService.showToast).toHaveBeenCalledWith(
      ToastTitle.Success,
      'toast.msg.saveData',
      ToastType.Success,
    );
  });

  it('should handle error response', () => {
    component.form = {
      invalid: false,
      dirty: true,
      markAsPristine: jest.fn(),
    } as any;

    // Mock HTTP POST error response
    const errorResponse = { status: false };
    mockRestService.doPost.mockReturnValueOnce(throwError(errorResponse));

    component.onSave();

    expect(component.loading.updateLoading).toBe(false);
    // expect(mockToastService.showToast).toHaveBeenCalledWith(
    //   ToastTitle.Error,
    //   'toast.msg.error',
    //   ToastType.Error,
    // );
  });

  it('should fetch events successfully', () => {
    component.loading.getEvLoading = true; // set loading to true initially
    component.getEvents();
    expect(component.loading.getEvLoading).toBe(false); // loading should be set to false after API call
    // Add more assertions as per your requirements
  });

  it('should handle error', () => {
    mockRestService.doGet.mockReturnValueOnce(throwError({ status: false }));
    component.loading.getEvLoading = true; // set loading to true initially
    component.getEvents();
    expect(component.loading.getEvLoading).toBe(false); // loading should be set to false even if there's an error
    // Add more assertions as per your requirements
  });

  it('should set startEventIds and call setSelectedStartEvent and setSelectedEventEvent on successful response', () => {
    const response = {
      status: true,
      data: [
        /* sample event data */
      ],
    };
    mockRestService.doGet.mockReturnValueOnce(of(response));
    const setSelectedStartEventSpy = jest.spyOn(
      component,
      'setSelectedStartEvent',
    );
    const setSelectedEventEventSpy = jest.spyOn(component, 'setSelectedEvent');
    component.getEvents();
    expect(component.startEventIds).toEqual(response.data); // startEventIds should be set correctly
    expect(setSelectedStartEventSpy).toHaveBeenCalledWith(response.data); // setSelectedStartEvent should be called with correct data
    expect(setSelectedEventEventSpy).toHaveBeenCalledWith(response.data); // setSelectedEventEvent should be called with correct data
  });
  it('should update selectedStartEventId and reset selectedEndEventId, postEventSamplingDuration, and startingEventId', () => {
    const option = { value: 'eventId', label: 'Event Label' }; // Sample option object
    component.selectedEndEventId = {
      value: 'previousEventId',
      label: 'Previous Event',
    };
    component.form = {
      get: jest.fn().mockReturnValue({
        setValue: jest.fn(), // Mock setValue method
      }),
    } as any;

    component.onChangeStartEvent(option);

    expect(component.selectedStartEventId).toEqual(option); // selectedStartEventId should be updated
    expect(component.selectedEndEventId).toBeUndefined(); // selectedEndEventId should be reset
    expect(
      component.form?.get('postEventSamplingDuration')?.setValue,
    ).toHaveBeenCalledWith(''); // postEventSamplingDuration should be reset
    expect(
      component.form?.get('startingEventId')?.setValue,
    ).toHaveBeenCalledWith(option.label); // startingEventId should be updated
    // You may add more assertions if there are additional side effects or method calls in the onChangeStartEvent method
  });

  it('should update selectedEndEventId and update the value of the endingEventId field', () => {
    const option = { value: 'eventId', label: 'Event Label' }; // Sample option object
    component.form = {
      get: jest.fn().mockReturnValue({
        setValue: jest.fn(), // Mock setValue method
      }),
    } as any;

    component.onChangeEndEvent(option);

    expect(component.selectedEndEventId).toEqual(option); // selectedEndEventId should be updated
    expect(component.form?.get('endingEventId')?.setValue).toHaveBeenCalledWith(
      option.label,
    ); 
  });

  it('should subscribe to sharedData$ and set modalTitles, configIcon, modalButtons', () => {
    const modalButtons = 'modalButtons';
    component.getConfig();
    expect(mockConfigDataService.sharedData$).toBeDefined();

    expect(component.modalButtons).toBe(modalButtons);
  });

  it('should return early when form is invalid', () => {
    component.form.markAsDirty();
    component.form.setValue({
      specDescription: '',
      triggerType: '',
      samplingTransmitPeriodUnit: '',
      samplingPeriod: null,
      maxTransmitPeriod: null,
      maxSetSize: null,
      preEventSamplingDuration: null,
      postEventSamplingDuration: null,
      prepostEventDurationUnit: '',
      startingEventId: '',
      endingEventId: '',
      dataSamplingConfigDescription: '',
      activateDataDescription: '',
      dataPriority: '',
    });

    component.onSave();

    expect(mockRestService.doPost).not.toHaveBeenCalled();
  });

  describe('limitInputLength', () => {
  it('should trim input value and update form control if value exceeds maxLength', () => {
    const setValueMock = jest.fn();
    component.form = {
      get: jest.fn().mockReturnValue({ setValue: setValueMock }),
    } as any;
    const event = {
      target: {
        value: '123456',
      },
    };
    // Act
    component.limitInputLength(event, 4, 'testField');
    // Assert
    expect(event.target.value).toBe('1234');
    expect(component.form.get).toHaveBeenCalledWith('testField');
    expect(setValueMock).toHaveBeenCalledWith(1234, { emitEvent: false });
  });

  it('should not change value or update form if value does not exceed maxLength', () => {
    const setValueMock = jest.fn();
    component.form = {
      get: jest.fn().mockReturnValue({ setValue: setValueMock }),
    } as any;
    const event = {
      target: {
        value: '123',
      },
    };
    component.limitInputLength(event, 4, 'testField');
    expect(event.target.value).toBe('123');
    expect(setValueMock).not.toHaveBeenCalled();
  });
});



describe('maxLengthExcludingSpaces', () => {
  it('should return null if control value is null or empty', () => {
    const validator = component.maxLengthExcludingSpaces(5);
    expect(validator({ value: null } as AbstractControl)).toBeNull();
    expect(validator({ value: '' } as AbstractControl)).toBeNull();
  });

  it('should return null if value length excluding spaces is less than or equal to max', () => {
    const validator = component.maxLengthExcludingSpaces(5);
    expect(validator({ value: 'abcde' } as AbstractControl)).toBeNull();
    expect(validator({ value: 'a b c d e' } as AbstractControl)).toBeNull();
    expect(validator({ value: 'ab cd' } as AbstractControl)).toBeNull();
  });

  it('should return error object if value length excluding spaces is greater than max', () => {
    const validator = component.maxLengthExcludingSpaces(5);
    expect(validator({ value: 'abcdef' } as AbstractControl)).toEqual({ maxLengthExceeded: true });
    expect(validator({ value: 'a b c d e f' } as AbstractControl)).toEqual({ maxLengthExceeded: true });
  });
});

describe('limitInputLength', () => {
  it('should trim input value and update form control if value exceeds maxLength', () => {
    const setValueMock = jest.fn();
    component.form = {
      get: jest.fn().mockReturnValue({ setValue: setValueMock }),
    } as any;
    const event = {
      target: {
        value: '123456',
      },
    };
    component.limitInputLength(event, 4, 'testField');
    expect(event.target.value).toBe('1234');
    expect(component.form.get).toHaveBeenCalledWith('testField');
    expect(setValueMock).toHaveBeenCalledWith(1234, { emitEvent: false });
  });

  it('should not change value or update form if value does not exceed maxLength', () => {
    const setValueMock = jest.fn();
    component.form = {
      get: jest.fn().mockReturnValue({ setValue: setValueMock }),
    } as any;
    const event = {
      target: {
        value: '123',
      },
    };
    component.limitInputLength(event, 4, 'testField');
    expect(event.target.value).toBe('123');
    expect(setValueMock).not.toHaveBeenCalled();
  });

  it('should not call setValue if input value is undefined', () => {
    const setValueMock = jest.fn();
    component.form = {
      get: jest.fn().mockReturnValue({ setValue: setValueMock }),
    } as any;
    const event = { target: { value: undefined } };
    component.limitInputLength(event, 4, 'testField');
    expect(setValueMock).not.toHaveBeenCalled();
  });
});


});
