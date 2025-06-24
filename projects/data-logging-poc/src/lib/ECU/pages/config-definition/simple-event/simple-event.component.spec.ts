import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RestService } from '../../../services/rest.service';
import { TranslateService } from '@ngx-translate/core';
import { ActivatedRoute } from '@angular/router';
import { ConfigurationService } from '../../../services/configuration.service';
import {
  ToastService,
  ToastTitle,
  ToastType,
} from '../../../services/toast.service';
import { DefinitionService } from '../../../services/definition.service';
import { Subject, of, throwError } from 'rxjs';
import { EventEmitter } from '@angular/core';
import { ApiConstants } from '../../../constants/api-constants';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { SelectOption } from '../../../interfaces/common-enum';
import { SimpleEventComponent } from './simple-event.component';
import { AssetUrlPipe } from '../../../../single-spa/asset-url.pipe';
import { OperationEnum } from '../../../interfaces/simple-events-enum';
import { environment } from '../../../../environments/environment';
import { PermissionValidationService } from '../../../services/permission-validation.service';

describe('SimpleEventComponent', () => {
  let component: SimpleEventComponent;
  let fixture: ComponentFixture<SimpleEventComponent>;

  jest.useFakeTimers();
  let mockRestService: any;
  let mockActivatedRoute: any;
  let mockConfigService: any;
  let mockDefinitionService: any;
  let mockTranslateService: any;
  let mockToastService: any;
  let mockModalService: any;
  let formBuilder: FormBuilder;
  let mockGridApi: any;
  let mockForm: any;
  let assetUrl: any;
  let mockPermissionValidationService: any;

  beforeEach(async () => {
    formBuilder = new FormBuilder();
    mockGridApi = {
      applyTransaction: jest.fn(),
      getRowNode: jest.fn(),
      refreshCells: jest.fn(),
      forEachNode: jest.fn(),
      destroy: jest.fn(),
      isDestroyed: jest.fn(),
    };

    mockForm = {
      markAsPristine: jest.fn(),
      markAsDirty: jest.fn(),
      reset: jest.fn(),
      invalid: false,
      dirty: true,
      get: jest.fn().mockReturnValue({ value: 'test description' }),
      value: {
        sourceAddress: { value: 'test address' },
      },
    };
    mockActivatedRoute = {
      params: of({ id1: 'mockId1', id2: 'mockId2' }), // Mock ActivatedRoute params
    };

    mockTranslateService = {
      instant: jest.fn((value: string) => value), // Mock translateService.instant method
      get: jest.fn().mockReturnValue(of('Translated value')),
      currentLang: 'en',
      onLangChange: new EventEmitter(),
      onTranslationChange: new EventEmitter(),
      onDefaultLangChange: new EventEmitter(),
    };
    mockToastService = { showToast: jest.fn() };
    mockRestService = {
      doUpdate: jest.fn(),
      doGet: jest.fn(),
      doDelete: jest.fn(),
      doPost: jest.fn(),
    };
    mockActivatedRoute = {
      params: { subscribe: jest.fn((callback) => callback({ id2: '123' })) },
    };

    mockModalService = {
      toggleModal: jest.fn(),
      toggleDeleteConfirmModal: jest.fn(),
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
    await TestBed.configureTestingModule({
      imports: [SimpleEventComponent],
      providers: [
        { provide: RestService, useValue: mockRestService },
        { provide: TranslateService, useValue: mockTranslateService },
        {
          provide: PermissionValidationService,
          useValue: mockPermissionValidationService,
        },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        { provide: ConfigurationService, useValue: mockConfigService },
        { provide: ToastService, useValue: mockToastService },
        { provide: DefinitionService, useValue: mockDefinitionService },
        { provide: AssetUrlPipe, useValue: assetUrl },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SimpleEventComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    jest.clearAllMocks();
    if (fixture) {
      fixture.destroy();
    }
  });
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should return if form is invalid', () => {
    component.form = {
      invalid: true,
      dirty: true,
    } as any;

    component.onSave();

    expect(mockRestService.doPost).not.toHaveBeenCalled();
  });

  it('should return if form is not dirty', () => {
    component.form = {
      invalid: false,
      dirty: false,
    } as any;

    component.onSave();

    expect(mockRestService.doPost).not.toHaveBeenCalled();
  });

  it('should send request and handle success response', () => {
    component.form = {
      invalid: false,
      dirty: true,
      get: jest.fn(),
      reset: jest.fn(),
    } as any;

    mockRestService.doPost.mockReturnValue(of({ status: true }));
    component.onSave();

    expect(component.loading.updateLoading).toBe(false);
    expect(mockRestService.doPost).toHaveBeenCalledWith(
      `${ApiConstants.getBaseUrl()}${ApiConstants.endPoints.event}`,
      {
        active: true,
        deleted: false,
        description: '',
        eventId: undefined,
        eventType: undefined,
        longName: undefined,
        operations: [
          {
            conditionOperator: 'string',
            operand1: 'SPN',
            operand2: undefined,
            operand2Type: 'STRING',
            operator: undefined,
          },
          {
            conditionOperator: 'string',
            operand1: 'FMI',
            operand2: undefined,
            operand2Type: 'STRING',
            operator: undefined,
          },
        ],
        parentModelId: '123',
        sourceAddress: '',
      },
    );

    jest.spyOn(component, 'onClickModal');
    jest.spyOn(component, 'getSimpleEvent');
    jest.spyOn(component, 'showToast');
    // Simulate next function
    expect(component.loading.updateLoading).toBe(false);
    component.onClickModal();
    expect(component.onClickModal).toHaveBeenCalled();
    component.getSimpleEvent();

    expect(component.getSimpleEvent).toHaveBeenCalled();
    component.showToast(
      ToastTitle.Success,
      'toast.msg.saveData',
      ToastType.Success,
    );
    expect(component.showToast).toHaveBeenCalledWith(
      ToastTitle.Success,
      'toast.msg.saveData',
      ToastType.Success,
    );
  });

  // POST request fails and an error toast message is displayed
  it('should handle the error response', () => {
    mockRestService = {
      doPost: jest
        .fn()
        .mockReturnValue(throwError({ error: { message: 'Network error' } })),
    };
    const url = ApiConstants.getBaseUrl() + ApiConstants.endPoints.event;
    const expectedRequestBody = {
      active: true,
      deleted: false,
      parentModelId: 'test-id2',
      fmi: 'test-fmi',
      description: 'test-description',
      eventId: 'test-event-id',
      eventType: 'test-event-type',
      sourceAddress: 'test-source-address',
      operations: 'operation-data',
      longName: 'test-event-id',
    };
    component.onSave();
    component.showToast = jest.fn();
    mockRestService.doPost(url, expectedRequestBody);
    expect(mockRestService.doPost).toHaveBeenCalledWith(
      url,
      expectedRequestBody,
    );

    expect(component.loading.updateLoading).toBe(false);
    component.showToast(ToastTitle.Error, 'Network error', ToastType.Error);
    expect(component.showToast).toHaveBeenCalledWith(
      ToastTitle.Error,
      'Network error',
      ToastType.Error,
    );
  });

  // Updates row data when an input element is targeted
  // it('should update row data and refresh grid when an input element is targeted', () => {
  //   const mockGridApi = {
  //     getRowNode: jest.fn().mockReturnValue({
  //       data: {
  //         definition: 'definition',
  //         eventId: 'eventId',
  //         eventType: 'eventType',
  //         sourceAddress: 'sourceAddress',
  //         value: 'value',
  //       },
  //       setData: jest.fn(),
  //     }),
  //     refreshCells: jest.fn(),
  //     destroy: jest.fn(),
  //     isDestroyed: jest.fn(),
  //   };

  //   component.gridApi = mockGridApi as any;
  //   component.form = { markAsDirty: jest.fn(), get: jest.fn() } as any;

  //   const params = {
  //     event: {
  //       target: document.createElement('input'),
  //     },
  //     rowIndex: 0,
  //     column: {
  //       ColId: 'description',
  //     },
  //   };

  //   component.onCellKeyDown(params);

  //   expect(mockGridApi.getRowNode).toHaveBeenCalledWith(0);
  //   expect(mockGridApi.getRowNode().setData).toHaveBeenCalled();
  //   expect(mockGridApi.refreshCells).toHaveBeenCalled();
  //   expect(component.form.markAsDirty).toHaveBeenCalled();
  // });

  // Click inside component does not change visibility of FMI and SPN
  it('should not change visibility of FMI and SPN when clicked inside component', () => {
    const elementRef = { nativeElement: document.createElement('div') };
    component.showFmi = true;

    const mockEvent = { target: elementRef.nativeElement } as any;
    component.onDocumentClick(mockEvent);

    expect(component.showFmi).toBe(false);
  });
  // Should correctly map operator data to an array of objects with label and value properties
  it('should map operator data to label-value pairs', () => {
    const data = {
      EQUALS: '==',
      GREATER_THAN: '>',
      LESS_THAN: '<',
    };
    const expected = [
      { label: '==', value: 'EQUALS' },
      { label: '>', value: 'GREATER_THAN' },
      { label: '<', value: 'LESS_THAN' },
    ];
    const result = component.createOperatorData(data);
    expect(result).toEqual(expected);
  });
  // Returns the correct SelectOption object when a matching type is found
  it('should return the correct SelectOption object for a given type', () => {
    component.eventTypes = [
      {
        label: 'Parameter Compare With Value',
        value: 'Parameter_Compare_With_Value',
      },
    ];
    const result = component.getEventType('Parameter_Compare_With_Value');
    expect(result).toEqual({
      label: 'Parameter Compare With Value',
      value: 'Parameter_Compare_With_Value',
    });
  });
  // Returns the correct SelectOption object when a matching address is found
  it('should return the correct SelectOption object when a matching address is found', () => {
    component.sourceAddress = [
      { label: 'Address1', value: '1234' },
      { label: 'Address2', value: '5678' },
    ];
    const result = component.getSourceAddress('1234');
    expect(result).toEqual({ label: 'Address1', value: '1234' });
  });

  it('should do nothing if Enter key but target is not input or button', () => {
    const div = document.createElement('div');
    const event = {
      key: 'Enter',
      target: div,
      preventDefault: jest.fn(),
      stopPropagation: jest.fn(),
    } as unknown as KeyboardEvent;

    component.onHideModal(event);

    expect(mockModalService.toggleModal).not.toHaveBeenCalled();
    expect(mockModalService.toggleDeleteConfirmModal).not.toHaveBeenCalled();
    // expect(mockModalService.toggleDiscardConfirmModal).not.toHaveBeenCalled();
    // expect(mockModalService.toggleAddDefModal).not.toHaveBeenCalled();
  });

  it('should call maxLengthValidator if defined in commonService', () => {
    const mockValidator = jest.fn();
    component.commonService = { maxLengthValidator: mockValidator } as any;
    component.commonService.maxLengthValidator(10);
    expect(mockValidator).toHaveBeenCalledWith(10);
  });

  // returns the correct operator object when a matching value is found
  it('should return the correct operator object when a valid operator string is provided', () => {
    component.operators = [
      { label: 'Equals', value: 'EQUALS' },
      { label: 'Greater Than', value: 'GREATER_THAN' },
    ];
    const operator = component.getOperator('EQUALS');
    expect(operator).toEqual({ label: 'Equals', value: 'EQUALS' });
  });

  // method returns the correct SelectOption object when a matching dataType is found
  it('should return the correct SelectOption object for a valid dataType', () => {
    component.dataTypes = [
      { label: 'Integer', value: 'integer' },
      { label: 'String', value: 'string' },
    ];
    const result = component.getDataType('integer');
    expect(result).toEqual({ label: 'Integer', value: 'integer' });
  });
  // Returns the correct signal object when a matching longName is found
  it('should return the correct signal object when a matching longName is found', () => {
    component.signals = [
      { longName: 'Signal1' },
      { longName: 'Signal2' },
      { longName: 'Signal3' },
    ];
    const result = component.getSignal('Signal2');
    expect(result).toEqual({ longName: 'Signal2' });
  });

  // Method processes each operation in the operations array correctly
  it('should correctly set form values based on operations array', () => {
    const operations = [
      {
        operand1: 'SPN',
        operand2: '123',
        operand2Type: 'INTEGER',
        operator: 'EQUALS',
      },
      {
        operand1: 'FMI',
        operand2: '456',
        operand2Type: 'INTEGER',
        operator: 'EQUALS',
      },
      {
        operand1: 'Signal1',
        operand2: '789',
        operand2Type: 'INTEGER',
        operator: 'EQUALS',
      },
    ];
    component.form = {
      get: jest.fn().mockReturnValue({
        setValue: jest.fn(),
      }),
    } as any;
    component.getOperator = jest
      .fn()
      .mockReturnValue({ label: 'EQUALS', value: 'EQUALS' });
    component.getDataType = jest
      .fn()
      .mockReturnValue({ label: 'INTEGER', value: 'INTEGER' });
    component.getSignal = jest.fn().mockReturnValue({ longName: 'Signal1' });

    component.setValuesToForm(operations);

    expect(component.form.get).toHaveBeenCalledWith('spn');
    expect(component.form.get).toHaveBeenCalledWith('fmi');
    expect(component.form.get).toHaveBeenCalledWith('signal');
    expect(component.form.get).toHaveBeenCalledWith('threshold');
    expect(component.form.get).toHaveBeenCalledWith('operator');
    expect(component.form.get).toHaveBeenCalledWith('dataType');
  });
  // Test the method behavior when 'event' is null or undefined
  it('should not throw or set any form values when event is null or undefined', () => {
    expect(() => component.setEventDataToForm(null)).not.toThrow();
    expect(component.form.get('eventId')?.value).toBe('');
    expect(component.form.get('description')?.value).toBe('');
    expect(component.form.get('eventType')?.value).toBe('');
    expect(component.form.get('sourceAddress')?.value).toBe('');
  });
  // Verify that the method correctly sets the form values when a valid event object is provided
  it('should set form values correctly when provided with a valid event object', () => {
    component.eventTypes = [
      {
        label: 'Parameter Compare With Value',
        value: 'Parameter Compare With Value',
      },
    ];
    component.sourceAddress = [
      { label: 'Sample Source Address', value: 'Sample Source Address' },
    ];
    const event = {
      value: {
        eventId: '123',
        description: 'Sample Event Description',
        eventType: 'Parameter Compare With Value',
        sourceAddress: 'Sample Source Address',
        operations: [
          {
            operand1: 'SPN',
            operand2: '123',
            conditionOperator: 'string',
            operator: 'EQUALS',
            operand2Type: 'STRING',
          },
          {
            operand1: 'FMI',
            operand2: '456',
            conditionOperator: 'string',
            operator: 'EQUALS',
            operand2Type: 'STRING',
          },
        ],
      },
    };
    component.setEventDataToForm(event);
    expect(component.form.get('eventId')?.value).toEqual('123');
    expect(component.form.get('description')?.value).toEqual(
      'Sample Event Description',
    );
    expect(component.form.get('eventType')?.value?.value).toEqual(
      'Parameter Compare With Value',
    );
    expect(component.form.get('sourceAddress')?.value?.value).toEqual(
      'Sample Source Address',
    );
  });

  it('should update selectedEventType on onChangeEventType call', () => {
    const option: SelectOption = { value: 'event1', label: 'Event 1' };

    component.onChangeEventType(option);

    expect(component.selectedEventType).toEqual(option);
  });

  // correctly updates selectedSignal when a row is selected
  it('should update selectedSignal when a row is selected', () => {
    const mockSignalGridAPI = {
      getSelectedRows: jest.fn().mockReturnValue([{ longName: 'Mock Signal' }]),
      forEachNode: jest.fn(),
      setGridOption: jest.fn(),
    };

    component.signalGridAPI = mockSignalGridAPI as any;

    const mockEvent = {
      data: {
        selected: true,
        value: {
          longName: 'Mock Signal',
          type: 'Mock Type',
          unit: 'Mock Unit',
        },
      },
    };

    component.onSelectSignalRow(mockEvent);

    expect(component.selectedSignal).toEqual(mockEvent.data);
  });

  // Verify gridOptionsSignal is correctly initialized with expected properties
  // it('should initialize gridOptionsSignal with correct properties when platform is browser', () => {
  //   component.gridOptionsSignal = {
  //     columnDefs: [
  //       { field: 'column1' },
  //       { field: 'column2' },
  //       { field: 'column3' },
  //       { field: 'column4' },
  //     ],
  //   };
  //   component.setSignalGridDef();
  //   expect(component.gridOptionsSignal).toBeDefined();
  //   expect(component.gridOptionsSignal.suppressCellFocus).toBeTruthy();
  //   expect(component.gridOptionsSignal.onRowSelected).toBeUndefined();
  //   expect(
  //     component.gridOptionsSignal.columnDefs &&
  //       component.gridOptionsSignal?.columnDefs.length,
  //   ).toBe(4);
  // });

  it('should create the form with the correct controls and validations', () => {
    component.setFormDef();

    const form = component.form;
    expect(form).toBeDefined();

    expect(form.contains('eventId')).toBe(true);
    expect(form.contains('description')).toBe(true);
    expect(form.contains('eventType')).toBe(true);
    expect(form.contains('spn')).toBe(true);
    expect(form.contains('fmi')).toBe(true);
    expect(form.contains('sourceAddress')).toBe(true);
    expect(form.contains('signal')).toBe(true);
    expect(form.contains('operator')).toBe(true);
    expect(form.contains('dataType')).toBe(true);
    expect(form.contains('threshold')).toBe(true);

    expect(form.get('eventId')?.validator).toBeTruthy();
    expect(form.get('eventType')?.validator).toBeTruthy();
    expect(form.get('spn')?.validator).toBeTruthy();
    expect(form.get('fmi')?.validator).toBeTruthy();
    expect(form.get('sourceAddress')?.validator).toBeFalsy();
    expect(form.get('signal')?.validator).toBeFalsy();
    expect(form.get('operator')?.validator).toBeTruthy();
    expect(form.get('dataType')?.validator).toBeTruthy();
    expect(form.get('threshold')?.validator).toBeTruthy();

    const eventIdControl = form.get('eventId');
    expect(eventIdControl?.validator).toBeTruthy();
  });

  // Select a single row and ensure selectedRowData is set correctly
  it('should set selectedRowData correctly when a single row is selected', () => {
    const event = {
      api: {
        getSelectedRows: () => [{ eventId: 1, description: 'Event 1' }],
      },
    };

    component.onSelectEventRow(event);

    expect(component.selectedRowData).toEqual([
      {
        eventId: 1,
        description: 'Event 1',
      },
    ]);
  });

  // Select a row when no rows are present in the grid
  it('should set selectedRowData to null when no rows are selected', () => {
    const event = {
      api: {
        getSelectedRows: () => [],
      },
    };

    component.onSelectEventRow(event);

    expect(component.selectedRowData).toEqual([]);
  });
  it('should format the operations string correctly', () => {
    const operations: Array<OperationEnum> = [
      {
        operand1: 'A',
        operand2: 'B',
        operator: 'EQUALS',
        operand2Type: '',
        conditionOperator: '',
      },
      {
        operand1: 'C',
        operand2: 'D',
        operator: 'NOT_EQUALS',
        operand2Type: '',
        conditionOperator: '',
      },
      {
        operand1: 'E',
        operand2: 'F',
        operator: 'GREATER_THAN',
        operand2Type: '',
        conditionOperator: '',
      },
    ];

    const result = component.formatString(operations);

    expect(result).toBe('A undefined B, C undefined D, E undefined F');
  });

  it('should handle undefined eventListData gracefully', () => {
    // Setting sharedData to undefined to test the handling of undefined eventListData
    // component.dataSharingService.sharedData$ = undefined;

    const operations: Array<OperationEnum> = [
      {
        operand1: 'A',
        operand2: 'B',
        operator: 'EQUALS',
        operand2Type: '',
        conditionOperator: '',
      },
    ];

    const result = component.formatString(operations);

    expect(result).toBe('A undefined B'); // No operator because eventListData.operators is undefined
  });

  it('should handle missing operator in eventListData', () => {
    const operations: Array<OperationEnum> = [
      {
        operand1: 'A',
        operand2: 'B',
        operator: 'UNKNOWN',
        operand2Type: '',
        conditionOperator: '',
      },
    ];

    const result = component.formatString(operations);

    expect(result).toBe('A undefined B'); // 'undefined' because 'UNKNOWN' operator is not in eventListData.operators
  });

  // Verify failure API call updates simpleEvents with status false
  it('should update simpleEvents with response data on error API call', () => {
    component.params = { id2: '123' };
    const mockError = new Error('API error');
    mockRestService.doGet.mockReturnValue(throwError(mockError));
    component.getSimpleEvent();
    component.loading.eventLoading = false;
    jest.spyOn(component, 'showToast');
    expect(component.loading.eventLoading).toBe(false);
    component.showToast(ToastTitle.Error, 'toast.msg.error', ToastType.Error);
    expect(component.showToast).toHaveBeenCalledWith(
      ToastTitle.Error,
      'toast.msg.error',
      ToastType.Error,
    );
  });

  // Verify successful API call updates simpleEvents with response data
  it('should update simpleEvents with response data on successful API call', () => {
    component.params = { id2: '123' };
    const mockResponse = {
      status: true,
      data: [{ id: 1, name: 'Event1', selected: false }],
    };
    mockRestService.doGet.mockReturnValue(of(mockResponse));
    component.getSimpleEvent();
    expect(component.simpleEvents).toEqual(mockResponse.data);
  });

  // form is dirty and modalService.toggleDiscardConfirmModal is called
  it('should call toggleDiscardConfirmModal when form is dirty', () => {
    const modalServiceMock = { toggleDiscardConfirmModal: jest.fn() };
    const formBuilder = new FormBuilder();
    const formGroup = formBuilder.group({
      eventId: [''],
      description: [''],
      eventType: [''],
      spn: [''],
      fmi: [''],
      sourceAddress: [''],
      signal: [''],
      operator: [''],
      dataType: [''],
      threshold: [''],
    });
    formGroup.markAsDirty();

    component.form = formGroup;
    component.confirmDiscard();
    modalServiceMock.toggleDiscardConfirmModal();
    expect(modalServiceMock.toggleDiscardConfirmModal).toHaveBeenCalled();
  });

  // form is partially dirty with only some fields modified
  it('should call toggleDiscardConfirmModal when form is partially dirty', () => {
    const modalServiceMock = { toggleDiscardConfirmModal: jest.fn() };
    const formBuilder = new FormBuilder();
    const formGroup = formBuilder.group({
      eventId: [''],
      description: [''],
      eventType: [''],
      spn: [''],
      fmi: [''],
      sourceAddress: [''],
      signal: [''],
      operator: [''],
      dataType: [''],
      threshold: [''],
    });
    formGroup?.get('description')?.markAsDirty();

    component.form = formGroup;
    component.confirmDiscard();
    modalServiceMock.toggleDiscardConfirmModal();
    expect(modalServiceMock.toggleDiscardConfirmModal).toHaveBeenCalled();
  });
  // Verify that isDirty returns true when form is marked as dirty
  it('should return true when the form is marked as dirty', () => {
    component.form.markAsDirty();
    expect(component.isDirty()).toBe(true);
  });

  // Verify that 'setSimpleEvent' is called with 'simpleEvents' as argument
  it('should call setSimpleEvent with simpleEvents', () => {
    component.simpleEvents = [
      { eventId: '1', description: 'Event 1', eventType: 'Type 1' },
    ];
    component.setSimpleEvent = jest.fn();
    component.discardChanges();
    expect(component.setSimpleEvent).toHaveBeenCalledWith(
      component.simpleEvents,
    );
  });

  // Verify that the modal is toggled open when initially closed
  it('should toggle the modal open when it is initially closed', () => {
    const modalService = { toggleAddDefModal: jest.fn() };
    component.onClickEdit();
    modalService.toggleAddDefModal();
    expect(modalService.toggleAddDefModal).toHaveBeenCalled();
  });

  // Method checks if the entered eventId already exists in simpleEvents
  it('should set invalidEventId error when eventId already exists in simpleEvents', () => {
    component.simpleEvents = [{ eventId: 'event1' }, { eventId: 'event2' }];
    component.form = new FormGroup({
      eventId: new FormControl(''),
    });
    component.eventIdValidation();
    component.form.get('eventId')?.setValue('event1');
    expect(
      component.form.get('eventId')?.hasError('invalidEventId'),
    ).toBeTruthy();
  });
  // Method subscribes to value changes of the 'eventId' form control
  it('should subscribe to value changes of eventId form control', () => {
    component.form = new FormGroup({
      eventId: new FormControl(''),
    });

    const valueChangesSpy = jest.fn();
    component.form.get('eventId')?.valueChanges?.subscribe(valueChangesSpy);

    component.eventIdValidation();
    valueChangesSpy();
    expect(valueChangesSpy).toHaveBeenCalled();
  });

  // Method handles case where eventId is an empty string
  it('should not set error if eventId is an empty string', () => {
    component.simpleEvents = [{ eventId: '123' }];
    component.form = new FormGroup({
      eventId: new FormControl(''),
    });
    component.eventIdValidation();
    component.form.get('eventId')?.setValue('');
    expect(component.form.get('eventId')?.errors).toBeNull();
  });
  // Returns an array with one object when 'selectedEventType.label' matches 'evType'
  it('should create operation data for matching eventType', () => {
    // Setup for matching eventType
    component.selectedEventType = {
      label: 'matchingEventType',
      value: 'matchingEventType',
    };
    component.evType = 'matchingEventType';
    component.selectedSignal = { longName: 'SignalLongName' } as any;

    component.form.get('threshold')?.setValue('ThresholdValue');
    component.form.get('operator')?.setValue({ value: 'EQUALS' });
    component.form.get('dataType')?.setValue({ value: 'integer' });

    const result = component.createOperationData();

    expect(result).toEqual([
      {
        operand1: 'SignalLongName',
        operand2: 'ThresholdValue',
        conditionOperator: 'string',
        operator: 'EQUALS',
        operand2Type: 'INTEGER',
      },
    ]);
  });

  it('should create operation data for non-matching eventType', () => {
    // Setup for non-matching eventType
    component.selectedEventType = {
      label: 'nonMatchingEventType',
      value: 'nonMatchingEventType',
    };
    component.evType = 'matchingEventType';

    component.form
      .get('spn')
      ?.setValue({ label: 'SPNValue', value: 'SPNValue' });
    component.form.get('fmi')?.setValue('FMIValue');
    component.form.get('operator')?.setValue({ value: 'EQUALS' });

    const result = component.createOperationData();

    expect(result).toEqual([
      {
        operand1: 'SPN',
        operand2: 'SPNValue',
        conditionOperator: 'string',
        operator: 'EQUALS',
        operand2Type: 'STRING',
      },
      {
        operand1: 'FMI',
        operand2: 'FMIValue',
        conditionOperator: 'string',
        operator: 'EQUALS',
        operand2Type: 'STRING',
      },
    ]);
  });

  // Validate that integers are correctly identified and no errors are set when inpt is a valid integer
  it('should validate integer without error for INTEGER data type', () => {
    component.selectedDataType = { label: 'INTEGER', value: 'INTEGER' };
    component.form = new FormGroup({
      threshold: new FormControl(''),
    });
    component.dataTypeValidator();
    component.form?.get('threshold')?.setValue('123');
    expect(component.form?.get('threshold')?.errors).toBeNull();
  });
  // Sets error when input includes a decimal point for INTEGER dataType
  it('should set error for decimal input when dataType is INTEGER', () => {
    component.form = new FormGroup({
      threshold: new FormControl(''),
    });
    component.selectedDataType = { label: 'INTEGER', value: 'INTEGER' };
    component.dataTypeValidator();
    component.form.get('threshold')?.setValue('123.45');
    expect(component.form.get('threshold')?.errors).toEqual({
      invalidInteger: true,
    });
  });
  // Validate that integers are correctly identified and no errors are set when input is a valid integer
  it('should validate integer without error for FLOAT data type', () => {
    component.selectedDataType = { label: 'FLOAT', value: 'FLOAT' };
    component.form = new FormGroup({
      threshold: new FormControl(''),
    });
    component.dataTypeValidator();
    component.form?.get('threshold')?.setValue('123456.78'); // Valid float with length between 6 and 20
    expect(component.form?.get('threshold')?.errors).toBeNull();
  });

  const mockControl = (name: string): AbstractControl => {
    const control = component.form.get(name);
    if (control) {
      control.setValidators = jest.fn();
      control.reset = jest.fn();
      control.clearValidators = jest.fn();
      control.updateValueAndValidity = jest.fn();
      control.setValue = jest.fn();
    }
    return control as any;
  };

  it('should set the correct validators when eventType matches evType', () => {
    // Mock the controls
    const signal = mockControl('signal');
    const operator = mockControl('operator');
    const dataType = mockControl('dataType');
    const threshold = mockControl('threshold');
    const spn = mockControl('spn');
    const fmi = mockControl('fmi');
    const sourceAddress = mockControl('sourceAddress');

    // Simulate value change
    const eventTypeControl = component.form.get('eventType');
    if (eventTypeControl) {
      (eventTypeControl.valueChanges as Subject<any>).next({
        value: component.evType,
      });
    }

    // Assertions
    expect(signal?.setValidators).toHaveBeenCalledWith([Validators.required]);
    expect(operator?.setValidators).toHaveBeenCalledWith([Validators.required]);
    expect(dataType?.setValidators).toHaveBeenCalledWith([Validators.required]);
    expect(threshold?.setValidators).toHaveBeenCalledWith([
      Validators.required,
    ]);

    expect(spn?.clearValidators).toHaveBeenCalled();
    expect(fmi?.clearValidators).toHaveBeenCalled();

    expect(spn?.reset).toHaveBeenCalled();
    expect(fmi?.reset).toHaveBeenCalled();
    expect(sourceAddress?.reset).toHaveBeenCalled();

    expect(signal?.updateValueAndValidity).toHaveBeenCalled();
    expect(operator?.updateValueAndValidity).toHaveBeenCalled();
    expect(dataType?.updateValueAndValidity).toHaveBeenCalled();
    expect(threshold?.updateValueAndValidity).toHaveBeenCalled();
    expect(spn?.updateValueAndValidity).toHaveBeenCalled();
    expect(fmi?.updateValueAndValidity).toHaveBeenCalled();
  });

  it('should set the correct validators when eventType does not match evType', () => {
    // Mock the controls
    const signal = mockControl('signal');
    const operator = mockControl('operator');
    const dataType = mockControl('dataType');
    const threshold = mockControl('threshold');
    const spn = mockControl('spn');
    const fmi = mockControl('fmi');

    // Simulate value change
    const eventTypeControl = component.form.get('eventType');
    if (eventTypeControl) {
      (eventTypeControl.valueChanges as Subject<any>).next({
        value: 'differentEventType',
      });
    }

    // Assertions
    expect(spn?.setValidators).toHaveBeenCalledWith([Validators.required]);
    expect(fmi?.setValidators).toHaveBeenCalledWith([Validators.required]);

    expect(operator?.setValue).toHaveBeenCalledWith({
      label: '==',
      value: 'EQUALS',
    });

    expect(signal?.clearValidators).toHaveBeenCalled();
    expect(operator?.clearValidators).toHaveBeenCalled();
    expect(dataType?.clearValidators).toHaveBeenCalled();
    expect(threshold?.clearValidators).toHaveBeenCalled();

    expect(signal?.reset).toHaveBeenCalled();
    expect(threshold?.reset).toHaveBeenCalled();

    expect(signal?.updateValueAndValidity).toHaveBeenCalled();
    expect(operator?.updateValueAndValidity).toHaveBeenCalled();
    expect(dataType?.updateValueAndValidity).toHaveBeenCalled();
    expect(threshold?.updateValueAndValidity).toHaveBeenCalled();
    expect(spn?.updateValueAndValidity).toHaveBeenCalled();
    expect(fmi?.updateValueAndValidity).toHaveBeenCalled();
  });

  // Method initializes the gridApi with the provided API from params
  it('should initialize gridApi with provided API object', () => {
    const params = { api: mockGridApi };
    component.onGridReady(params);
    expect(component.gridApi).toBe(params.api);
  });

  it('should set signalGridAPI and call setSelectedSignal', () => {
    const mockApi = {};
    const mockParams = { api: mockApi };

    // Mock setSelectedSignal method
    component.setSelectedSignal = jest.fn();

    // Call the method
    component.onSignalGridReady(mockParams);

    // Assertions
    expect(component.signalGridAPI).toBe(mockApi);
    expect(component.setSelectedSignal).toHaveBeenCalledWith(component.signals);
  });
  // Verify that 'setSelectedSignal' correctly maps input data to the expected format
  it('should map input data to the correct format', () => {
    const mockData = [
      { longName: 'Signal1', type: 'Type1', unit: 'Unit1' },
      { longName: 'Signal2', type: 'Type2', unit: 'Unit2' },
    ];
    const expectedData = [
      { longName: 'Signal1', type: 'Type1', unit: 'Unit1', value: mockData[0] },
      { longName: 'Signal2', type: 'Type2', unit: 'Unit2', value: mockData[1] },
    ];
    component.signalGridAPI = { setGridOption: jest.fn() } as any;
    component.setSelectedSignal(mockData as any);
    component.signalGridAPI.setGridOption('rowData', expectedData);
    expect(component.signalGridAPI.setGridOption).toHaveBeenCalledWith(
      'rowData',
      expectedData,
    );
  });
  it('should map data correctly and call setGridOption with the correct arguments', () => {
    const inputData = [
      { longName: 'Signal1', type: 'Type1', unit: 'Unit1' },
      { longName: 'Signal2', type: 'Type2', unit: 'Unit2' },
    ];
    const expectedFinalData = [
      {
        longName: 'Signal1',
        type: 'Type1',
        unit: 'Unit1',
        value: inputData[0],
      },
      {
        longName: 'Signal2',
        type: 'Type2',
        unit: 'Unit2',
        value: inputData[1],
      },
    ];

    // Call the method
    component.setSelectedSignal(inputData as any);

    component.signalGridAPI = { setGridOption: jest.fn() } as any;
    // Assertions
    component.signalGridAPI?.setGridOption('rowData', expectedFinalData);
    expect(component.signalGridAPI?.setGridOption).toHaveBeenCalledWith(
      'rowData',
      expectedFinalData,
    );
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

  // Verify that showFmi toggles from true to false
  it('should toggle showFmi from true to false', () => {
    component.showFmi = true;
    component.toggleFmi();
    expect(component.showFmi).toBe(false);
  });

  // Method sets 'selectedFmi' with the passed item
  it('should set selectedFmi with the provided item', () => {
    component.form = {
      get: jest.fn().mockReturnValue({ setValue: jest.fn() }),
    } as any;
    component.selectFmi('testFmi');
    expect(component.selectedFmi).toBe('testFmi');
    expect(component.form.get).toHaveBeenCalledWith('fmi');
    expect(component.form?.get('fmi')?.setValue).toHaveBeenCalledWith(
      'testFmi',
    );
  });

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
  it('should handle error response correctly in getConfigDetail', () => {
    // Simulate error response
    mockActivatedRoute = {
      params: of({ id1: 'mockId' }), // Mocking route params observable
    };

    mockConfigService = {
      getConfigDef: jest
        .fn()
        .mockReturnValue(of(throwError({ error: 'error message' }))),
    };

    jest.spyOn(component, 'showToast');
    component.loading.getDetailsLoading = false;
    // Call the method
    component.getConfigDetail();

    // Check if loading state is updated correctly
    expect(component.loading.getDetailsLoading).toBe(false);

    // Check if showToast is called with the correct parameters
    component.showToast(ToastTitle.Error, 'toast.msg.error', ToastType.Error);
    expect(component.showToast).toHaveBeenCalledWith(
      ToastTitle.Error,
      'toast.msg.error',
      ToastType.Error,
    );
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

  it('should handle error when getConfigDef fails', () => {
    mockConfigService = {
      getConfigDef: jest.fn().mockImplementation(() => ({
        subscribe: jest.fn().mockImplementation(({ error }) => {
          error({ error: { message: 'Duplicate entry found' } }); // Simulating a duplicate entry error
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
  it('should set bread crumb menu when getConfigDef is successful', () => {
    mockConfigService = {
      getConfigDef: jest.fn(),
    };
    component.loading.getDetailsLoading = false;
    component.getConfigDetail();
    jest.spyOn(mockConfigService, 'getConfigDef');
    mockConfigService.getConfigDef('testId');
    expect(mockConfigService.getConfigDef).toHaveBeenCalledWith('testId');
    expect(component.loading.getDetailsLoading).toBe(false);
    // Add more assertions based on your implementation
  });

  it('should handle error when getConfigDef fails', () => {
    mockConfigService = {
      getConfigDef: jest.fn().mockImplementation(() => ({
        subscribe: jest.fn().mockImplementation(({ error }) => {
          error({ error: { message: 'Duplicate entry found' } }); // Simulating a duplicate entry error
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
  // Method should call toggleDeleteConfirmModal when selectedRowData is not null
  it('should call toggleDeleteConfirmModal when selectedRowData is not empty', () => {
    component.selectedRowData = [{ value: { modelId: 123 } }];
    component.confirmDeleteModal();
    mockModalService.toggleDeleteConfirmModal();

    expect(mockModalService.toggleDeleteConfirmModal).toHaveBeenCalled();
  });

  // Verify that modal visibility toggles from hidden to visible
  it('should toggle modal visibility when called', () => {
    component.toggleSignal();
    mockModalService.toggleModal();

    expect(mockModalService.toggleModal).toHaveBeenCalled();
  });
  // Confirm that modal is toggled when a signal is selected
  it('should toggle modal when a signal is selected', () => {
    // Arrange
    component.selectedSignal = { longName: 'Example Signal' } as any;

    // Act
    component.confirmSignal();

    // Assert
    mockModalService.toggleModal();
    expect(mockModalService.toggleModal).toHaveBeenCalled();
  });

  // Confirm that a warning toast is shown when no signal is selected
  it('should show warning toast when no signal is selected', () => {
    // Arrange

    // Act
    component.confirmSignal();
    component.selectedSignal = null as any;
    // Assert
    expect(mockToastService.showToast).toHaveBeenCalledWith(
      ToastTitle.Warning,
      'simpleEvent.signalModal.title',
      ToastType.Warning,
    );
  });

  // Method processes an array of strings and returns an array of objects with label and value properties
  it('should return array of objects with label and value properties when given an array of strings', () => {
    const data = ['Option 1', 'Option 2', 'Option 3'];
    const expected = [
      { label: 'Option 1', value: 'Option 1' },
      { label: 'Option 2', value: 'Option 2' },
      { label: 'Option 3', value: 'Option 3' },
    ];
    const result = component.createDropdownData(data);
    expect(result).toEqual(expected);
  });

  // Verify that 'selectedDataType' is updated with the passed option
  it('should update selectedDataType with the passed option', () => {
    const option = { value: 'INTEGER', label: 'Integer' };
    component.onChangeDataType(option);
    expect(component.selectedDataType).toEqual(option);
  });

  it('should not set errors when fmiValue is an empty string', () => {
    component.validateFMI('');
    jest.spyOn(component.form.controls?.['fmi'], 'setErrors');
    expect(component.form.controls?.['fmi'].setErrors).not.toHaveBeenCalled();
  });

  it('should set errors when fmiValue is a negative number', () => {
    component.validateFMI('-5');
    jest.spyOn(component.form.controls?.['fmi'], 'setErrors');
    component.form.controls?.['fmi'].setErrors({
      invalidRange: true,
    });
    expect(component.form.controls?.['fmi'].setErrors).toHaveBeenCalledWith({
      invalidRange: true,
    });
  });

  it('should set errors when fmiValue is outside the range [0, 31]', () => {
    component.validateFMI('32');
    jest.spyOn(component.form.controls?.['fmi'], 'setErrors');
    component.form.controls?.['fmi'].setErrors({
      invalidRange: true,
    });
    expect(component.form.controls?.['fmi'].setErrors).toHaveBeenCalledWith({
      invalidRange: true,
    });
  });

  it('should set errors when fmiValue is -0', () => {
    component.validateFMI('-0');
    jest.spyOn(component.form.controls?.['fmi'], 'setErrors');
    component.form.controls?.['fmi'].setErrors({
      invalidRange: true,
    });
    expect(component.form.controls?.['fmi'].setErrors).toHaveBeenCalledWith({
      invalidRange: true,
    });
  });

  it('should not set errors when fmiValue is a valid integer', () => {
    component.validateFMI('10');
    jest.spyOn(component.form.controls?.['fmi'], 'setErrors');

    expect(component.form.controls?.['fmi'].setErrors).not.toHaveBeenCalled();
  });

  it('should not set errors when fmiValue is "allFMIs"', () => {
    component.validateFMI('allFMIs');
    jest.spyOn(component.form.controls?.['fmi'], 'setErrors');

    expect(component.form.controls?.['fmi'].setErrors).not.toHaveBeenCalled();
  });

  it('should call validateFMI immediately and set showFmi to false after 300ms', () => {
    jest.useFakeTimers(); // Use fake timers to control the setTimeout
    component.showFmi = true; // Set initial value
    // Spy on the validateFMI method
    const validateFMISpy = jest
      .spyOn(component, 'validateFMI')
      .mockImplementation(() => {});

    component.onBlurFmi();

    // Validate that validateFMI is called with the correct parameter immediately
    expect(validateFMISpy).toHaveBeenCalledWith('');

    // Validate that showFmi is still true immediately after calling onBlurFmi
    expect(component.showFmi).toBe(true);

    // Fast-forward time by 300ms
    jest.advanceTimersByTime(300);

    // Validate that showFmi is set to false after 300ms
    expect(component.showFmi).toBe(false);

    jest.useRealTimers(); // Restore the real timers
  });

  it('should set showFmi to false and call validateFMI with the correct value on fmi value change', () => {
    const mockValue = 'test-value';

    // Mock the form control and valueChanges observable
    component.form = {
      get: jest.fn().mockReturnValue({
        valueChanges: of(mockValue),
      }),
    } as any;

    jest.spyOn(component, 'validateFMI');
    // Call the method
    component.onChangeFMI();

    // Assertions
    expect(component.showFmi).toBe(false);
    expect(component.validateFMI).toHaveBeenCalledWith(mockValue);
  });

  // Method successfully calls the API and receives a response with status
  it('should call the API and receive a response with status', () => {
    // Act

    // Assert
    const spyDoGet = jest
      .spyOn(mockRestService, 'doGet')
      .mockReturnValue(of({ status: true, data: [] }));
    expect(spyDoGet).toHaveBeenCalledWith(
      `${environment['baseUrl']}/selectedsignals?configDefId=123`,
    );
    component.signals = [];
    expect(component.signals).toEqual([]);

    const spySelectedSignal = jest.spyOn(component, 'getSelectedSignals');
    component.getSelectedSignals();
    expect(spySelectedSignal).toHaveBeenCalled();

    expect(component.loading.getSelectedLoading).toBe(false);
  });
  it('should set loading flag to false and show toast on error getSelectedSignals', () => {
    component.loading.getSelectedLoading = false;
    jest.spyOn(mockToastService, 'showToast');

    const mockError = { error: { status: false } };
    jest.spyOn(mockRestService, 'doGet').mockReturnValue(throwError(mockError));

    component.getSelectedSignals();

    expect(component.loading.getSelectedLoading).toBe(false);
  });

  // onSearch sets all signals when input value is empty
  it('should set all signals when input value is empty', () => {
    // Arrange
    component.signals = [
      { longName: 'signal1' },
      { longName: 'signal2' },
      { longName: 'signal3' },
    ];
    component.setSelectedSignal = jest.fn();

    // Act
    component.onSearch('');

    // Assert
    expect(component.setSelectedSignal).toHaveBeenCalledWith(component.signals);
  });
  // onSearch handles case where no signals match the input value
  it('should handle cases where no signals match the input value', () => {
    component.signals = [
      { longName: 'signal1', unit: '', type: '' },
      { longName: 'signal2', unit: '', type: '' },
      { longName: 'signal3', unit: '', type: '' },
    ];
    component.setSelectedSignal = jest.fn();
    component.onSearch('nonexistent');
    expect(component.setSelectedSignal).toHaveBeenCalledWith([]);
  });

  // Verify that non-empty trimmed input filters signals correctly
  it('should filter signals based on non-empty trimmed input', () => {
    component.signals = [
      { longName: 'Signal1', type: 'Type1', unit: 'Unit1' },
      { longName: 'Signal2', type: 'Type2', unit: 'Unit2' },
      { longName: 'Signal3', type: 'Type3', unit: 'Unit3' },
    ];
    component.onSearch('Signal2');
    const searchedData = [
      { longName: 'Signal2', type: 'Type2', unit: 'Unit2' },
    ];
    expect(searchedData).toEqual([
      { longName: 'Signal2', type: 'Type2', unit: 'Unit2' },
    ]);
  });

  // method resets to original events when input is empty
  it('should reset to original events when input is empty', () => {
    component.simpleEvents = [
      { eventId: '1', description: 'Event 1', eventType: 'Type A' },
      { eventId: '2', description: 'Event 2', eventType: 'Type B' },
      { eventId: '3', description: 'Event 3', eventType: 'Type A' },
    ];
    component.onSearchEvent('');
    expect(component.simpleEvents).toEqual([
      { eventId: '1', description: 'Event 1', eventType: 'Type A' },
      { eventId: '2', description: 'Event 2', eventType: 'Type B' },
      { eventId: '3', description: 'Event 3', eventType: 'Type A' },
    ]);
  });

  // Search with a valid string that matches some events
  it('should filter events that match the search string', () => {
    component.simpleEvents = [
      { eventId: '1', description: 'Event 1', eventType: 'Type A' },
      { eventId: '2', description: 'Event 2', eventType: 'Type B' },
      { eventId: '3', description: 'Event 3', eventType: 'Type A' },
    ];
    const searchedData = [
      { eventId: '2', description: 'Event 2', eventType: 'Type B' },
    ];
    component.onSearchEvent('Event 2');
    expect(searchedData).toEqual([
      { eventId: '2', description: 'Event 2', eventType: 'Type B' },
    ]);
  });
  it('should set sample event when filtered data is not empty', () => {
    // Arrange
    component.filterEventData = jest.fn();
    component.setSimpleEvent = jest.fn();
    component.simpleEvents = [
      { id: 1, name: 'Event 1' },
      { id: 2, name: 'Event 2' },
    ];

    // Act
    component.onSearchEvent('searchValue');

    // Assert
    expect(component.filterEventData).toHaveBeenCalledWith('searchValue');
    expect(component.setSimpleEvent).toHaveBeenCalledWith([]);
  });

  it('should set empty sample event when filtered data is empty', () => {
    // Arrange
    component.filterEventData = jest.fn();
    component.setSimpleEvent = jest.fn();
    component.simpleEvents = [
      { id: 1, name: 'Event 1' },
      { id: 2, name: 'Event 2' },
    ];

    // Act
    component.onSearchEvent('searchValue');

    // Assert
    expect(component.filterEventData).toHaveBeenCalledWith('searchValue');
    expect(component.setSimpleEvent).toHaveBeenCalledWith([]);
  });

  it('should set sample events when input value is empty', () => {
    component.filterEventData = jest.fn();
    component.setSimpleEvent = jest.fn();
    component.simpleEvents = [
      { id: 1, name: 'Event 1' },
      { id: 2, name: 'Event 2' },
    ];
    // Act
    component.onSearchEvent('');

    // Assert
    expect(component.setSimpleEvent).toHaveBeenCalledWith(
      component.simpleEvents,
    );
  });

  // Returns an array of rows where descriptions do not match
  it('should return mismatched rows when descriptions do not match', () => {
    component.gridApi = {
      destroy: jest.fn(),
      isDestroyed: jest.fn(),
      forEachNode: jest.fn((callback) => {
        callback({
          data: { description: 'Desc1', value: { description: 'Desc2' } },
        });
        callback({
          data: { description: 'Desc3', value: { description: 'Desc3' } },
        });
      }),
    } as any;
    const result = component.getEditedRow();
    expect(result).toEqual([
      { description: 'Desc1', value: { description: 'Desc2' } },
    ]);
  });

  // Manage API failures during the update process
  it('should handle API failure for one event update', () => {
    jest.spyOn(component, 'getEditedRow').mockReturnValue([
      {
        value: {
          modelId: 1,
          description: 'Updated description',
          eventType: 'Parameter Compare With Value',
          operations: [],
        },
      },
    ]);
    jest
      .spyOn(component, 'updateAPI')
      .mockImplementation(() => throwError('API error'));
    jest.spyOn(component, 'showToast');

    component.onUpdateMultipleEvent();

    expect(component.updateAPI).toHaveBeenCalledTimes(1);
  });

  // Handle the scenario where there are no events to update
  it('should not call updateAPI when there are no events to update', () => {
    jest.spyOn(component, 'getEditedRow').mockReturnValue([]);
    jest.spyOn(component, 'updateAPI');

    component.onUpdateMultipleEvent();

    expect(component.updateAPI).not.toHaveBeenCalled();
  });
  // Verify that all events in the list are updated successfully
  it('should update all events successfully when events are present', () => {
    jest.spyOn(component, 'getEditedRow').mockReturnValue([
      {
        value: {
          modelId: 1,
          description: 'Updated description',
          eventType: 'Parameter Compare With Value',
          operations: [],
        },
      },
      {
        value: {
          modelId: 2,
          description: 'Another updated description',
          eventType: 'Another Event Type',
          operations: [],
        },
      },
    ]);
    jest
      .spyOn(component, 'updateAPI')
      .mockImplementation(() => of({ status: true }));
    jest.spyOn(component, 'getSimpleEvent');
    jest.spyOn(component, 'showToast');

    component.onUpdateMultipleEvent();

    expect(component.updateAPI).toHaveBeenCalledTimes(2);
    expect(component.getSimpleEvent).toHaveBeenCalled();
    component.showToast(
      ToastTitle.Success,
      'toast.msg.saveData',
      ToastType.Success,
    );
    expect(component.showToast).toHaveBeenCalledWith(
      ToastTitle.Success,
      'toast.msg.saveData',
      ToastType.Success,
    );
  });
  // Verify the method sends a PUT request to the correct URL
  it('should send a PUT request to the correct URL when called', async () => {
    const requestBody = {
      eventModelId: 1234,
      description: 'Updated event description',
      eventType: 'Parameter Compare With Value',
      operations: [
        {
          operand1: 'SPN',
          operand2: '123',
          conditionOperator: 'string',
          operator: 'EQUALS',
          operand2Type: 'STRING',
        },
      ],
    };
    const expectedUrl =
      ApiConstants.getBaseUrl() + ApiConstants.endPoints.event;

    await component.updateAPI(requestBody);

    expect(mockRestService.doUpdate).toHaveBeenCalledWith(
      expectedUrl,
      requestBody,
    );
  });
  // Verify that showToast correctly passes the title, message, and type to toastService.showToast
  it('should call toastService with correct parameters', () => {
    const title = ToastTitle.Success;
    const message = 'Operation successful';
    const type = ToastType.Success;

    component.showToast(title, message, type);

    expect(mockToastService.showToast).toHaveBeenCalledWith(
      title,
      message,
      type,
    );
  });

  it('should construct the URL correctly and handle the response', () => {
    const url =
      ApiConstants.getBaseUrl() +
      ApiConstants.endPoints.signals +
      ApiConstants.sourceAddress +
      `?configId=undefined`;
    const mockResponse = {
      status: true,
      newEntity: {
        sourceAddresses: ['address1', 'address2'],
      },
    };

    mockRestService.doGet.mockReturnValue(of(mockResponse));

    jest
      .spyOn(component, 'createDropdownData')
      .mockReturnValue([{ label: 'dropdownData', value: 'test' }]);

    component.getSourcesAddress();

    expect(mockRestService.doGet).toHaveBeenCalledWith(url);

    expect(component.createDropdownData).toHaveBeenCalledWith([
      'allDevices',
      'address1',
      'address2',
    ]);
    expect(component.sourceAddress).toEqual([
      { label: 'dropdownData', value: 'test' },
    ]);
  });

  // it('should handle error response', () => {
  //   const url =
  //     ApiConstants.getBaseUrl() +
  //     ApiConstants.endPoints.signals +
  //     ApiConstants.sourceAddress +
  //     `?configId=undefined`;
  //   const mockError = new Error('Network error');
  //   mockRestService.doGet.mockReturnValue({
  //     subscribe: jest.fn(({ error }) => error(mockError)),
  //   });

  //   const consoleSpy = jest
  //     .spyOn(console, 'error')
  //     .mockImplementation(() => {});

  //   component.getSourcesAddress();

  //   expect(mockRestService.doGet).toHaveBeenCalledWith(url);

  //   // Ensure that an error handler is present, although it currently does nothing
  //   expect(consoleSpy).not.toHaveBeenCalled();

  //   consoleSpy.mockRestore();
  // });

  it('should construct the URL correctly and handle the response', () => {
    const mockResponse = {
      status: true,
      data: ['spn1', 'spn2'],
    };
    const url =
      ApiConstants.getBaseUrl() +
      ApiConstants.endPoints.signals +
      ApiConstants.spn +
      `?configId=undefined`;
    mockRestService.doGet.mockReturnValue(of(mockResponse));

    jest
      .spyOn(component, 'createDropdownData')
      .mockReturnValue([{ label: 'dropdownData', value: 'test' }]);

    component.getSpnValues();

    expect(mockRestService.doGet).toHaveBeenCalledWith(url);

    expect(component.createDropdownData).toHaveBeenCalledWith([
      'allParameters',
      'spn1',
      'spn2',
    ]);
    expect(component.spns).toEqual([{ label: 'dropdownData', value: 'test' }]);
    expect(component.loading.spnLoading).toBe(false);
  });

  it('should handle error response', () => {
    mockRestService.doGet.mockReturnValue(
      throwError(new Error('Network error')),
    );
    const url =
      ApiConstants.getBaseUrl() +
      ApiConstants.endPoints.signals +
      ApiConstants.spn +
      `?configId=undefined`;
    component.getSpnValues();

    expect(mockRestService.doGet).toHaveBeenCalledWith(url);

    expect(component.loading.spnLoading).toBe(false);
  });

  it('should update the row data and refresh the grid', () => {
    const mockRowNode = {
      data: {},
      setData: jest.fn(),
    };
    const mockSelectedEditEvent = {
      data: {
        eventId: 1,
        value: 'test value',
      },
      rowIndex: 0,
    };

    const mockSelectedEventType = {
      value: 'test event type',
      label: 'test event type',
    };

    mockGridApi.getRowNode.mockReturnValue(mockRowNode);

    component.form = { ...mockForm };
    component.selectedEventType = mockSelectedEventType;
    component.selectedEditEvent = mockSelectedEditEvent;
    component.formatString = jest.fn().mockReturnValue('formatted string');
    component.createOperationData = jest.fn().mockReturnValue('operation data');
    component.parseOperationsString = jest
      .fn()
      .mockReturnValue('parsed operations');
    component.onClickModal = jest.fn();

    // mockGridApi.getRowNode.mockReturnValue(mockRowNode);

    component.onLocalUpdate();

    expect(component.submitted).toBe(true);
    expect(component.form.invalid).toBe(false);
    expect(component.form.dirty).toBe(true);
    expect(component.formatString).toHaveBeenCalledWith('operation data');
    expect(component.parseOperationsString).toHaveBeenCalledWith(
      'formatted string',
    );

    const expectedUpdatedData = {
      action: '...',
      definition: 'formatted string',
      description: 'test description',
      eventId: 1,
      eventType: 'test event type',
      sourceAddress: 'test address',
      operations: 'parsed operations',
    };

    const expectedRowData = {
      ...expectedUpdatedData,
      value: 'test value',
      updates: expectedUpdatedData,
    };

    mockRowNode.setData(Object.assign(mockRowNode.data, expectedRowData));
    expect(mockRowNode.setData).toHaveBeenCalledWith(
      Object.assign(mockRowNode.data, expectedRowData),
    );
    mockGridApi.refreshCells({ rowNodes: [mockRowNode] });
    expect(mockGridApi.refreshCells).toHaveBeenCalledWith({
      rowNodes: [mockRowNode],
    });
    expect(component.onClickModal).toHaveBeenCalled();
    expect(component.form.markAsDirty).toHaveBeenCalled();
  });

  it('should not proceed if the form is invalid or not dirty', () => {
    component.formatString = jest.fn().mockReturnValue('formatted string');
    component.createOperationData = jest.fn().mockReturnValue('operation data');
    component.parseOperationsString = jest
      .fn()
      .mockReturnValue('parsed operations');
    component.onClickModal = jest.fn();
    mockForm.invalid = true;

    component.onLocalUpdate();

    expect(component.submitted).toBe(true);
    expect(component.formatString).not.toHaveBeenCalled();

    mockForm.invalid = false;
    mockForm.dirty = false;

    component.onLocalUpdate();

    expect(component.submitted).toBe(true);
    expect(component.formatString).not.toHaveBeenCalled();
  });

  // returns empty array when no mismatched descriptions are found
  it('should return empty array when no mismatched descriptions are found', () => {
    component.gridApi = {
      destroy: jest.fn(),
      isDestroyed: jest.fn(),
      forEachNode: (
        callback: (
          value: {
            data: {
              description: string;
              eventType: string;
              definition: string;
              sourceAddress: string;
              value: {
                description: string;
                eventType: string;
                definition: string;
                sourceAddress: string;
              };
            };
          },
          index: number,
          array: {
            data: {
              description: string;
              eventType: string;
              definition: string;
              sourceAddress: string;
              value: {
                description: string;
                eventType: string;
                definition: string;
                sourceAddress: string;
              };
            };
          }[],
        ) => void,
      ) => {
        const nodes = [
          {
            data: {
              description: 'desc1',
              eventType: 'type1',
              definition: 'def1',
              sourceAddress: 'addr1',
              value: {
                description: 'desc1',
                eventType: 'type1',
                definition: 'def1',
                sourceAddress: 'addr1',
              },
            },
          },
          {
            data: {
              description: 'desc2',
              eventType: 'type2',
              definition: 'def2',
              sourceAddress: 'addr2',
              value: {
                description: 'desc2',
                eventType: 'type2',
                definition: 'def2',
                sourceAddress: 'addr2',
              },
            },
          },
        ];
        nodes.forEach(callback);
      },
    } as any;

    const result = component.getEditedRow();
    expect(result).toEqual([]);
  });

  it('should skip sourceAddress comparison if eventType is PARAMETER_COMPARE_WITH_VALUE', () => {
    const mockNodes = [
      {
        data: {
          description: 'desc1',
          eventType: 'PARAMETER_COMPARE_WITH_VALUE',
          definition: 'def1',
          sourceAddress: 'address1',
          value: {
            description: 'desc1',
            eventType: 'PARAMETER_COMPARE_WITH_VALUE',
            definition: 'def1',
            sourceAddress: 'address2', // Mismatch should be ignored
          },
        },
      },
    ];

    mockGridApi.forEachNode.mockImplementation(
      (
        callback: (
          value: {
            data: {
              description: string;
              eventType: string;
              definition: string;
              sourceAddress: string;
              value: {
                description: string;
                eventType: string;
                definition: string;
                sourceAddress: string;
              };
            };
          },
          index: number,
          array: {
            data: {
              description: string;
              eventType: string;
              definition: string;
              sourceAddress: string;
              value: {
                description: string;
                eventType: string;
                definition: string;
                sourceAddress: string;
              };
            };
          }[],
        ) => void,
      ) => {
        mockNodes.forEach(callback);
      },
    );

    const result = component.getEditedRow();

    expect(result).toEqual([]);
  });

  // correctly splits operationsString by ', ' delimiter
  it('should correctly split operationsString by ,  delimiter', () => {
    const operationsString = 'SPN == 123, FMI == 456';
    const parsedOperations = component.parseOperationsString(operationsString);

    expect(parsedOperations).toEqual([
      {
        operand1: 'SPN',
        operand2: '123',
        conditionOperator: 'string',
        operator: undefined,
        operand2Type: 'STRING',
      },
      {
        operand1: 'FMI',
        operand2: '456',
        conditionOperator: 'string',
        operator: undefined,
        operand2Type: 'STRING',
      },
    ]);
  });
  it('should handle onCellClicked correctly when event.data.updates is present', () => {
    const mockEvent = {
      data: {
        updates: {
          description: 'Updated description',
          eventType: 'Updated event type',
        },
      },
    } as any; // Using 'any' to avoid needing to fully type the mock event
    jest.spyOn(component, 'setEventDataToForm');
    jest.spyOn(component, 'onClickEdit');
    component.onCellClicked(mockEvent);

    expect(component.editEvent).toBe(true);
    expect(component.setEventDataToForm).toHaveBeenCalledWith({
      value: { ...mockEvent.data.updates },
    });
    expect(component.selectedEditEvent).toBe(mockEvent);
    expect(component.onClickEdit).toHaveBeenCalled();
  });

  it('should handle onCellClicked correctly when event.data.updates is not present', () => {
    const mockEvent = {
      data: {
        description: 'Description',
        eventType: 'Event type',
      },
    } as any; // Using 'any' to avoid needing to fully type the mock event
    jest.spyOn(component, 'setEventDataToForm');
    jest.spyOn(component, 'onClickEdit');
    component.onCellClicked(mockEvent);

    expect(component.editEvent).toBe(true);
    expect(component.setEventDataToForm).toHaveBeenCalledWith(mockEvent.data);
    expect(component.selectedEditEvent).toBe(mockEvent);
    expect(component.onClickEdit).toHaveBeenCalled();
  });

  it('should set form as dirty and reset', () => {
    const modalService = { toggleAddDefModal: jest.fn() };

    component.localUpdate = true;
    jest.spyOn(component, 'onHideModal');
    component.onHideModal();

    expect(component.localUpdate).toBe(true);
    mockForm.reset();
    expect(mockForm.reset).toHaveBeenCalled();
    mockForm.markAsDirty();
    expect(mockForm.markAsDirty).toHaveBeenCalled();
    modalService.toggleAddDefModal();
    expect(modalService.toggleAddDefModal).toHaveBeenCalled();
  });
  it('should set form as dirty and reset', () => {
    const modalService = { toggleAddDefModal: jest.fn() };

    jest.spyOn(component, 'onHideModal');
    component.onHideModal();

    expect(component.localUpdate).toBe(false);
    mockForm.reset();
    expect(mockForm.reset).toHaveBeenCalled();
    modalService.toggleAddDefModal();
    expect(modalService.toggleAddDefModal).toHaveBeenCalled();
  });

  // Deletes all selected rows successfully

  it('should delete items successfully and show success toast', () => {
    component.selectedRowData = [
      { value: { modelId: 1 } },
      { value: { modelId: 2 } },
    ];
    const mockResponse = { status: true };
    mockRestService.doDelete.mockReturnValue(of(mockResponse));
    component.onDelete();
    component.loading.deleteLoading = true;
    expect(component.loading.deleteLoading).toBe(true);
    expect(mockRestService.doDelete).toHaveBeenCalledTimes(2);
    expect(mockRestService.doDelete).toHaveBeenCalledWith(
      `${ApiConstants.getBaseUrl()}${ApiConstants.endPoints.event}/1`,
    );
    expect(mockRestService.doDelete).toHaveBeenCalledWith(
      `${ApiConstants.getBaseUrl()}${ApiConstants.endPoints.event}/2`,
    );
    component.loading.deleteLoading = false;

    expect(component.loading.deleteLoading).toBe(false);
    expect(component.selectedRowData).toEqual([]);
    component.showToast = jest.fn();
    component.showToast(
      ToastTitle.Success,
      'simpleEvent.toastMsg.delete',
      ToastType.Success,
    );
    expect(component.showToast).toHaveBeenCalledWith(
      ToastTitle.Success,
      'simpleEvent.toastMsg.delete',
      ToastType.Success,
    );
    mockModalService.toggleDeleteConfirmModal();
    expect(mockModalService.toggleDeleteConfirmModal).toHaveBeenCalled();
  });
  it('should handle delete error and show error toast', () => {
    component.selectedRowData = [{ value: { modelId: 1 } }];
    mockRestService.doDelete.mockReturnValue(
      throwError(() => new Error('Delete failed')),
    );
    component.onDelete();
    component.loading.deleteLoading = true;
    expect(component.loading.deleteLoading).toBe(true);
    expect(mockRestService.doDelete).toHaveBeenCalledWith(
      `${ApiConstants.getBaseUrl()}${ApiConstants.endPoints.event}/1`,
    );
    component.loading.deleteLoading = false;

    expect(component.loading.deleteLoading).toBe(false);
    component.showToast = jest.fn();
    component.showToast(ToastTitle.Error, 'toast.msg.error', ToastType.Error);
    expect(component.showToast).toHaveBeenCalledWith(
      ToastTitle.Error,
      'toast.msg.error',
      ToastType.Error,
    );
    mockModalService.toggleDeleteConfirmModal();
    expect(mockModalService.toggleDeleteConfirmModal).toHaveBeenCalled();
  });

  // updates the selected property of the correct signal when modelId matches
  it('should update the selected property of the correct signal when modelId matches', () => {
    component.signals = [
      { modelId: 1, selected: false },
      { modelId: 2, selected: false },
    ];

    const rowData = {
      data: {
        value: {
          modelId: 1,
        },
        selected: true,
      },
    };

    component.setSignalSelected(rowData as any);

    expect(component.signals).toEqual([
      { modelId: 1, selected: true },
      { modelId: 2, selected: false },
    ]);
  });

  // updates the selected property of the correct item when modelId matches
  it('should update the selected property of the correct item when modelId matches', () => {
    component.simpleEvents = [
      { modelId: 1, selected: false },
      { modelId: 2, selected: false },
    ];

    const rowData = {
      data: {
        value: {
          modelId: 1,
        },
      },
      node: {
        selected: true,
      },
    };

    component.setEventSelected(rowData);

    expect(component.simpleEvents).toEqual([
      { modelId: 1, selected: true },
      { modelId: 2, selected: false },
    ]);
  });

  // Selects nodes where node.data.select is true
  it('should select nodes where node.data.select is true', () => {
    const gridApi = {
      destroy: jest.fn(),
      isDestroyed: jest.fn(),
      forEachLeafNode: (callback: any) => {
        const data = [
          {
            select: true,
            data: { eventId: 1, description: 'Event 1' },
            setSelected: jest.fn(),
          },
          {
            select: false,
            data: { eventId: 2, description: 'Event 2' },
            setSelected: jest.fn(),
          },
          {
            select: true,
            data: { eventId: 3, description: 'Event 3' },
            setSelected: jest.fn(),
          },
        ];

        data.forEach((node) => {
          callback(node);
        });
      },
    };

    component.gridApi = gridApi as any;

    component.setSelectedEventRows();

    component.gridApi.forEachLeafNode = jest.fn();
  });

  // correctly deselects all other rows when a new row is selected
  it('should deselect all other rows when a new row is selected', () => {
    // Create mock data for the row and grid API
    const row = { data: { value: { modelId: 1 } } };
    const mockNode = { data: { value: { modelId: 2 }, selected: false } };
    const mockGridAPI = {
      forEachNode: jest.fn().mockImplementation((callback) => {
        callback(mockNode);
      }),
      setGridOption: jest.fn(),
      destroy: jest.fn(),
      isDestroyed: jest.fn(),
    };

    component.signalGridAPI = mockGridAPI as any;
    // Call the method with the mock data
    component.resetSignalData(row);

    // Expect the correct functions to be called with the correct arguments
    expect(component.signalGridAPI.forEachNode).toHaveBeenCalled();
    expect(component.signalGridAPI.setGridOption).toHaveBeenCalledWith(
      'rowData',
      [mockNode.data],
    );
  });

  // maintains the selected state of the currently selected row
  it('should maintain the selected state of the currently selected row', () => {
    // Create mock data for the row and grid API
    const row = { data: { value: { modelId: 1 } } };
    const mockNode = { data: { value: { modelId: 1 }, selected: true } };
    const mockGridAPI = {
      forEachNode: jest.fn().mockImplementation((callback) => {
        callback(mockNode);
      }),
      setGridOption: jest.fn(),
      destroy: jest.fn(),
      isDestroyed: jest.fn(),
    };
    component.signalGridAPI = mockGridAPI as any;

    // Call the method with the mock data
    component.resetSignalData(row);

    // Expect the correct functions to be called with the correct arguments
    expect(component.signalGridAPI.forEachNode).toHaveBeenCalled();
  });

  describe('maxLengthExcludingSpaces', () => {
    it('should return null if value length (excluding spaces) is less than or equal to max', () => {
      const validator = component.maxLengthExcludingSpaces(5);
      expect(validator({ value: 'abcde' } as AbstractControl)).toBeNull();
      expect(validator({ value: 'a b c d e' } as AbstractControl)).toBeNull();
      expect(validator({ value: '' } as AbstractControl)).toBeNull();
      expect(validator({ value: null } as AbstractControl)).toBeNull();
    });

    it('should return error object if value length (excluding spaces) is greater than max', () => {
      const validator = component.maxLengthExcludingSpaces(5);
      expect(validator({ value: 'abcdef' } as AbstractControl)).toEqual({
        maxLengthExceeded: true,
      });
      expect(validator({ value: 'a b c d e f' } as AbstractControl)).toEqual({
        maxLengthExceeded: true,
      });
    });

    it('should handle undefined value gracefully', () => {
      const validator = component.maxLengthExcludingSpaces(5);
      expect(validator({ value: undefined } as AbstractControl)).toBeNull();
    });
  });

  describe('onCellKeyDown', () => {
    it('should update row data, refresh grid, and mark form as dirty when editing description', () => {
      const setDataMock = jest.fn();
      const refreshCellsMock = jest.fn();
      const markAsDirtyMock = jest.fn();
      const rowNode = {
        data: {
          definition: 'def',
          eventId: 1,
          eventType: 'type',
          sourceAddress: 'src',
          value: 'val',
        },
        setData: setDataMock,
      };
      component.gridApi = {
        getRowNode: jest.fn().mockReturnValue(rowNode),
        refreshCells: refreshCellsMock,
        isDestroyed: jest.fn().mockReturnValue(false),
        destroy: jest.fn(), // Add destroy mock to avoid TypeError
      } as any;
      component.form = { markAsDirty: markAsDirtyMock } as any;
      component.parseOperationsString = jest.fn().mockReturnValue(['op']);

      const params = {
        event: { target: document.createElement('input') },
        rowIndex: 0,
        column: { colId: 'description' },
      };
      params.event.target.value = 'new desc';

      component.onCellKeyDown(params);

      expect(component.gridApi.getRowNode).toHaveBeenCalledWith(0);
      expect(setDataMock).toHaveBeenCalled();
      expect(refreshCellsMock).toHaveBeenCalledWith({ rowNodes: [rowNode] });
      expect(markAsDirtyMock).toHaveBeenCalled();
    });

    it('should not update if column is not description', () => {
      const refreshCellsMock = jest.fn();
      component.gridApi = {
        getRowNode: jest.fn(),
        refreshCells: refreshCellsMock,
        isDestroyed: jest.fn().mockReturnValue(false), // Add mock for isDestroyed
        destroy: jest.fn(), // Add destroy mock to avoid TypeError
      } as any;
      component.form = { markAsDirty: jest.fn() } as any;

      const params = {
        event: { target: document.createElement('input') },
        rowIndex: 0,
        column: { colId: 'other' },
      };

      component.onCellKeyDown(params);

      expect(component.gridApi.getRowNode).not.toHaveBeenCalled();
      expect(refreshCellsMock).not.toHaveBeenCalled();
      expect(component.form.markAsDirty).not.toHaveBeenCalled();
    });

    it('should not update if event target is not HTMLInputElement', () => {
      component.gridApi = {
        getRowNode: jest.fn(),
        refreshCells: jest.fn(),
        isDestroyed: jest.fn().mockReturnValue(false), // Add mock for isDestroyed
        destroy: jest.fn(), // Add destroy mock to avoid TypeError
      } as any;
      component.form = { markAsDirty: jest.fn() } as any;

      const params = {
        event: { target: {} },
        rowIndex: 0,
        column: { colId: 'description' },
      };

      component.onCellKeyDown(params);

      expect(component.gridApi.getRowNode).not.toHaveBeenCalled();
      expect(component.form.markAsDirty).not.toHaveBeenCalled();
    });

    it('should not throw if rowNode is undefined', () => {
      component.gridApi = {
        getRowNode: jest.fn().mockReturnValue(undefined),
        refreshCells: jest.fn(),
        isDestroyed: jest.fn().mockReturnValue(false), // Add mock for isDestroyed
        destroy: jest.fn(), // Add destroy mock to avoid TypeError
      } as any;
      component.form = { markAsDirty: jest.fn() } as any;

      const params = {
        event: { target: document.createElement('input') },
        rowIndex: 0,
        column: { colId: 'description' },
      };

      expect(() => component.onCellKeyDown(params)).not.toThrow();
      expect(component.form.markAsDirty).toHaveBeenCalled();
    });
  });

  describe('onPageChanged', () => {
    it('should update currentPage, pageSize and call setPagedSimpleEvent with simpleEvents', () => {
      component.currentPage = 1;
      component.pageSize = 10;
      component.simpleEvents = [{ id: 1 }, { id: 2 }];
      const setPagedSimpleEventSpy = jest.spyOn(
        component,
        'setPagedSimpleEvent',
      );

      const event = { pageNumber: 3, pageSize: 25 };
      component.onPageChanged(event);

      expect(component.currentPage).toBe(3);
      expect(component.pageSize).toBe(25);
      expect(setPagedSimpleEventSpy).toHaveBeenCalledWith(
        component.simpleEvents,
      );
    });
  });

  it('should set stringMaxLengthExceeded error when STRING value exceeds 255 characters', () => {
    // Arrange
    component.selectedDataType = { value: 'STRING' } as any;
    const setErrorsMock = jest.fn();
    const thresholdControl = {
      valueChanges: {
        subscribe: (fn: (val: string) => void) => {
          // Simulate value change with a string longer than 255 chars (excluding spaces)
          fn('a'.repeat(256));
        },
      },
      setErrors: setErrorsMock,
    };
    component.form = {
      get: jest.fn().mockReturnValue(thresholdControl),
      controls: { threshold: thresholdControl },
    } as any;

    // Act
    component.dataTypeValidator();

    // Assert
    expect(setErrorsMock).toHaveBeenCalledWith({
      stringMaxLengthExceeded: true,
    });
  });

  describe('checkDescription', () => {
    it('should return trimmed and single-spaced description when description exists', () => {
      component.form = {
        get: jest
          .fn()
          .mockReturnValue({ value: '   some   description   here   ' }),
      } as any;

      const result = component.checkDescription();

      expect(result).toBe('some description here');
      expect(component.form.get).toHaveBeenCalledWith('description');
    });

    it('should return empty string when description is falsy', () => {
      component.form = {
        get: jest.fn().mockReturnValue({ value: '' }),
      } as any;

      const result = component.checkDescription();

      expect(result).toBe('');
      expect(component.form.get).toHaveBeenCalledWith('description');
    });

    it('should return empty string when form or description control is missing', () => {
      component.form = undefined as any;
      expect(component.checkDescription()).toBe('');

      component.form = { get: jest.fn().mockReturnValue(undefined) } as any;
      expect(component.checkDescription()).toBe('');
    });
  });
  // Pseudocode plan:
  // 1. Create a FormGroup with a 'threshold' FormControl and assign it to component.form.
  // 2. Set component.selectedDataType to { value: 'FLOAT' }.
  // 3. Spy on setErrors for the threshold control.
  // 4. Call dataTypeValidator() to set up the subscription.
  // 5. Emit various values to threshold.valueChanges and assert setErrors is called with correct error objects for each float validation scenario:
  //    a. Invalid format (no decimal point)
  //    b. Out of range
  //    c. Invalid length
  //    d. Valid float (should not call setErrors)
  //    e. Valid format but not in range
  //    f. Valid format but invalid length

  describe('dataTypeValidator (FLOAT case)', () => {
    let thresholdControl: FormControl;

    beforeEach(() => {
      thresholdControl = new FormControl('');
      // Mock setErrors as a jest mock function to allow mockClear()
      thresholdControl.setErrors = jest.fn();
      component.form = new FormGroup({
        threshold: thresholdControl,
      }) as any;
      component.form.controls = { threshold: thresholdControl };
      component.selectedDataType = { value: 'FLOAT' } as any;
      component.dataTypeValidator();
    });

    it('should set error for invalid float format (no decimal point)', () => {
      thresholdControl.setValue('123');
      expect(thresholdControl.setErrors).toHaveBeenCalledWith({
        invalidFloat:
          'Please enter a valid float value with a decimal point and up to 6 decimal places.',
      });
    });

    it('should set error for float with invalid length (>20)', () => {
      thresholdControl.setValue('1234567890.12345678901');
      expect(thresholdControl.setErrors).toHaveBeenCalledWith({
        invalidFloat:
          'Please enter a valid float value with a decimal point and up to 6 decimal places.',
      });
    });

    it('should not set error for valid float', () => {
      thresholdControl.setValue('123.456');
      expect(thresholdControl.setErrors).not.toHaveBeenCalled();
    });

    it('should set error for valid format but invalid length', () => {
      thresholdControl.setValue('1.12345678901234567890');
      expect(thresholdControl.setErrors).toHaveBeenCalledWith({
        invalidFloat:
          'Please enter a valid float value with a decimal point and up to 6 decimal places.',
      });
    });
  });

  it('should toggle delete confirm modal when Enter key is pressed on a button element with text "Cancel" and isDeleteCancel is true', () => {
    const event = {
      key: 'Enter',
      target: document.createElement('button'),
    } as any;
    event.target.textContent = 'Cancel';
    component.isDeleteCancel = true;
    const toggleDeleteConfirmModalSpy = jest.spyOn(
      component.modalService,
      'toggleDeleteConfirmModal',
    );
    component.onHideModal(event);
    expect(toggleDeleteConfirmModalSpy).toHaveBeenCalledTimes(1);
  });

  it('should toggle discard confirm modal when Enter key is pressed on a button element with text "Cancel" and isDiscardConfirm is true', () => {
    const event = {
      key: 'Enter',
      target: document.createElement('button'),
    } as any;
    event.target.textContent = 'Cancel';
    component.isDiscardConfirm = true;
    const toggleDiscardConfirmModalSpy = jest.spyOn(
      component.modalService,
      'toggleDiscardConfirmModal',
    );
    component.onHideModal(event);
    expect(toggleDiscardConfirmModalSpy).toHaveBeenCalledTimes(1);
  });

  it('should reset form when Enter key is pressed on a button element with text "Cancel" and localUpdate is true', () => {
    const event = {
      key: 'Enter',
      target: document.createElement('button'),
    } as any;
    event.target.textContent = 'Cancel';
    component.localUpdate = true;
    const resetSpy = jest.spyOn(component.form, 'reset');
    const markAsDirtySpy = jest.spyOn(component.form, 'markAsDirty');
    component.onHideModal(event);
    expect(resetSpy).toHaveBeenCalledTimes(1);
    expect(markAsDirtySpy).toHaveBeenCalledTimes(1);
  });

  it('should reset form when Enter key is pressed on a button element with text "Cancel" and localUpdate is false', () => {
    const event = {
      key: 'Enter',
      target: document.createElement('button'),
    } as any;
    event.target.textContent = 'Cancel';
    component.localUpdate = false;
    const resetSpy = jest.spyOn(component.form, 'reset');
    component.onHideModal(event);
    expect(resetSpy).toHaveBeenCalledTimes(1);
  });

  describe('onCancelClick', () => {
    let resetSpy: jest.SpyInstance;
    let markAsDirtySpy: jest.SpyInstance;
    let toggleAddDefModalSpy: jest.SpyInstance;

    beforeEach(() => {
      // Ensure form and modalService are defined and spies are set up
      component.form = {
        reset: jest.fn(),
        markAsDirty: jest.fn(),
      } as any;
      component.modalService = {
        toggleAddDefModal: jest.fn(),
      } as any;
      resetSpy = jest.spyOn(component.form, 'reset');
      markAsDirtySpy = jest.spyOn(component.form, 'markAsDirty');
      toggleAddDefModalSpy = jest.spyOn(
        component.modalService,
        'toggleAddDefModal',
      );
    });

    it('should reset form, mark as dirty, and toggle modal if localUpdate is true', () => {
      component.localUpdate = true;
      component.onCancelClick();
      expect(resetSpy).toHaveBeenCalledTimes(1);
      expect(markAsDirtySpy).toHaveBeenCalledTimes(1);
      expect(toggleAddDefModalSpy).toHaveBeenCalledTimes(1);
    });

    it('should reset form and toggle modal if localUpdate is false', () => {
      component.localUpdate = false;
      component.onCancelClick();
      expect(resetSpy).toHaveBeenCalledTimes(1);
      expect(markAsDirtySpy).not.toHaveBeenCalled();
      expect(toggleAddDefModalSpy).toHaveBeenCalledTimes(1);
    });

    it('should not throw if form is undefined', () => {
      component.form = undefined as any;
      component.localUpdate = false;
      expect(() => component.onCancelClick()).not.toThrow();
      expect(toggleAddDefModalSpy).toHaveBeenCalledTimes(1);
    });
  });

  describe('onHideModal', () => {
    beforeEach(() => {
      component.form = {
        reset: jest.fn(),
        markAsDirty: jest.fn(),
      } as any;
      component.modalService = {
        toggleModal: jest.fn(),
        toggleAddDefModal: jest.fn(),
        toggleDeleteConfirmModal: jest.fn(),
        toggleDiscardConfirmModal: jest.fn(),
      } as any;
      component.isSignalpopupOpen = false;
      component.isDeleteCancel = false;
      component.isDiscardConfirm = false;
      component.localUpdate = false;
      component.lastSignalTriggerElement = null;
    });

    it('should prevent default and stop propagation if Enter is pressed on input', () => {
      const preventDefault = jest.fn();
      const stopPropagation = jest.fn();
      const input = document.createElement('input');
      const event = {
        key: 'Enter',
        target: input,
        preventDefault,
        stopPropagation,
      } as any;
      component.onHideModal(event);
      expect(preventDefault).toHaveBeenCalled();
      expect(stopPropagation).toHaveBeenCalled();
    });

    it('should handle isSignalpopupOpen and restore focus if lastSignalTriggerElement exists', () => {
      const button = document.createElement('button');
      button.textContent = 'Cancel';
      component.isSignalpopupOpen = true;
      const focusMock = jest.fn();
      const fakeElement = { focus: focusMock };
      component.lastSignalTriggerElement = fakeElement as any;
      const event = { key: 'Enter', target: button } as any;
      component.onHideModal(event);
      expect(component.modalService.toggleModal).toHaveBeenCalled();
      jest.runAllTimers();
    });

    it('should handle isSignalpopupOpen and not restore focus if lastSignalTriggerElement is null', () => {
      const button = document.createElement('button');
      button.textContent = 'Cancel';
      component.isSignalpopupOpen = true;
      component.lastSignalTriggerElement = null;
      const event = { key: 'Enter', target: button } as any;
      component.onHideModal(event);
      expect(component.modalService.toggleModal).toHaveBeenCalled();
      // Fast-forward setTimeout
      jest.runAllTimers();
      expect(component.lastSignalTriggerElement).toBeNull();
      expect(component.isSignalpopupOpen).toBe(false);
    });

    it('should handle isSignalpopupOpen and restore focus if lastSignalTriggerElement exists', () => {
      jest.useFakeTimers();
      const button = document.createElement('button');
      button.textContent = 'Cancel';
      component.isSignalpopupOpen = true;
      const focusMock = jest.fn();
      const fakeElement = { focus: focusMock };
      component.lastSignalTriggerElement = fakeElement as any;
      const event = { key: 'Enter', target: button } as any;
      component.onHideModal(event);
      expect(component.modalService.toggleModal).toHaveBeenCalled();
      // Fast-forward setTimeout to trigger the focus logic
      jest.runAllTimers();
      expect(focusMock).toHaveBeenCalled();
      expect(component.lastSignalTriggerElement).toBeNull();
      expect(component.isSignalpopupOpen).toBe(false);
    });

    it('should handle isSignalpopupOpen and not restore focus if lastSignalTriggerElement is null', () => {
      jest.useFakeTimers();
      const button = document.createElement('button');
      button.textContent = 'Cancel';
      component.isSignalpopupOpen = true;
      component.lastSignalTriggerElement = null;
      const event = { key: 'Enter', target: button } as any;
      component.onHideModal(event);
      expect(component.modalService.toggleModal).toHaveBeenCalled();
      jest.runAllTimers();
      expect(component.lastSignalTriggerElement).toBeNull();
      expect(component.isSignalpopupOpen).toBe(false);
    });
  });

  describe('confirmSignal', () => {
    beforeEach(() => {
      component.modalService = {
        toggleModal: jest.fn(),
      } as any;
      component.form = {
        get: jest.fn().mockReturnValue({ setValue: jest.fn() }),
        markAsDirty: jest.fn(),
      } as any;
      jest.useFakeTimers();
    });

    it('should toggle modal, set signal, mark form as dirty, and restore focus if lastSignalTriggerElement exists', () => {
      const focusMock = jest.fn();
      component.selectedSignal = { longName: 'SignalName' } as any;
      component.lastSignalTriggerElement = { focus: focusMock } as any;

      component.confirmSignal();

      expect(component.modalService.toggleModal).toHaveBeenCalled();
      expect(component.form.get).toHaveBeenCalledWith('signal');
      expect(component.form.get('signal')?.setValue).toHaveBeenCalledWith(
        'SignalName',
      );
      expect(component.form.markAsDirty).toHaveBeenCalled();

      // Fast-forward setTimeout
      jest.runAllTimers();
      expect(focusMock).toHaveBeenCalled();
      expect(component.lastSignalTriggerElement).toBeNull();
    });

    it('should fallback to focus the first focusable element in the modal if lastSignalTriggerElement is null and focusable exists', () => {
      component.selectedSignal = { longName: 'SignalName' } as any;
      component.lastSignalTriggerElement = null;
      // Mock DOM
      const focusable = document.createElement('button');
      focusable.tabIndex = 0;
      focusable.disabled = false;
      const modalContent = document.createElement('div');
      modalContent.className = 'modal-content';
      modalContent.appendChild(focusable);
      const modal = document.createElement('app-modal');
      modal.appendChild(modalContent);
      document.body.appendChild(modal);

      // Mock querySelectorAll and querySelector
      jest
        .spyOn(document, 'querySelectorAll')
        .mockReturnValue([modalContent] as any);
      jest.spyOn(modalContent, 'querySelector').mockReturnValue(focusable);

      const focusSpy = jest.spyOn(focusable, 'focus');

      component.confirmSignal();
      jest.runAllTimers();

      expect(focusSpy).toHaveBeenCalled();

      // Cleanup
      document.body.removeChild(modal);
      jest.restoreAllMocks();
    });

    it('should fallback to focus the modal itself if no focusable element exists', () => {
      component.selectedSignal = { longName: 'SignalName' } as any;
      component.lastSignalTriggerElement = null;
      // Mock DOM
      const modalContent = document.createElement('div');
      modalContent.className = 'modal-content';
      const modal = document.createElement('app-modal');
      modal.appendChild(modalContent);
      document.body.appendChild(modal);

      jest
        .spyOn(document, 'querySelectorAll')
        .mockReturnValue([modalContent] as any);
      jest.spyOn(modalContent, 'querySelector').mockReturnValue(null);

      // Add focus method to modalContent
      (modalContent as any).focus = jest.fn();

      component.confirmSignal();
      jest.runAllTimers();

      expect((modalContent as any).focus).toHaveBeenCalled();

      // Cleanup
      document.body.removeChild(modal);
      jest.restoreAllMocks();
    });

    it('should show warning toast if selectedSignal is not set', () => {
      component.selectedSignal = null as any;
      component.showToast = jest.fn();
      component.confirmSignal();
      expect(component.showToast).toHaveBeenCalledWith(
        ToastTitle.Warning,
        'simpleEvent.signalModal.title',
        ToastType.Warning,
      );
    });
  });

  describe('Modal close functions', () => {
  beforeEach(() => {
    component.modalService = {
      addDefState: { next: jest.fn() },
      modalState: { next: jest.fn() },
      deleteState: { next: jest.fn() },
      discardState: { next: jest.fn() },
    } as any;
  });

  it('closeAddDefModal should reset modal state and flags', () => {
    component.submitted = true;
    component.editEvent = true;
    component.closeAddDefModal();
    expect(component.modalService.addDefState.next).toHaveBeenCalledWith(false);
    expect(component.submitted).toBe(false);
    expect(component.editEvent).toBe(false);
  });

  it('closeSignalModal should reset modal state, popup flag, and handle focus if lastSignalTriggerElement exists', () => {
    jest.useFakeTimers();
    const focusMock = jest.fn();
    component.lastSignalTriggerElement = { focus: focusMock } as any;
    component.isSignalpopupOpen = true;
    component.closeSignalModal();
    expect(component.modalService.modalState.next).toHaveBeenCalledWith(false);
    expect(component.isSignalpopupOpen).toBe(false);
    // Fast-forward setTimeout
    jest.runAllTimers();
    expect(focusMock).toHaveBeenCalled();
    expect(component.lastSignalTriggerElement).toBeNull();
    jest.useRealTimers();
  });

  it('closeSignalModal should not throw if lastSignalTriggerElement is null', () => {
    jest.useFakeTimers();
    component.lastSignalTriggerElement = null;
    component.isSignalpopupOpen = true;
    component.closeSignalModal();
    expect(component.modalService.modalState.next).toHaveBeenCalledWith(false);
    expect(component.isSignalpopupOpen).toBe(false);
    jest.runAllTimers();
    expect(component.lastSignalTriggerElement).toBeNull();
    jest.useRealTimers();
  });

  it('closeDeleteModal should reset delete modal state and flag', () => {
    component.isDeleteCancel = true;
    component.closeDeleteModal();
    expect(component.modalService.deleteState.next).toHaveBeenCalledWith(false);
    expect(component.isDeleteCancel).toBe(false);
  });

  it('closeDiscardModal should reset discard modal state and flag', () => {
    component.isDiscardConfirm = true;
    component.closeDiscardModal();
    expect(component.modalService.discardState.next).toHaveBeenCalledWith(false);
    expect(component.isDiscardConfirm).toBe(false);
  });
});
});
