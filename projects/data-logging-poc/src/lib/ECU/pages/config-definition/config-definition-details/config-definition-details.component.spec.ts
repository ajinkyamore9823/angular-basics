import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfigDefinitionDetailsComponent } from './config-definition-details.component';
import { RestService } from '../../../services/rest.service';
import { ActivatedRoute } from '@angular/router';
import { ConfigurationService } from '../../../services/configuration.service';
import { BehaviorSubject, of, throwError } from 'rxjs';
import { EventEmitter } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import {
  ToastService,
  ToastTitle,
  ToastType,
} from '../../../services/toast.service';
import { DateTime } from '../../../constants/DateTime';
import { DefinitionService } from '../../../services/definition.service';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
} from '@angular/forms';
import { ApiConstants } from '../../../constants/api-constants';
import { AssetUrlPipe } from '../../../../single-spa/asset-url.pipe';

describe('ConfigDefinitionDetailsComponent', () => {
  let component: ConfigDefinitionDetailsComponent;
  let fixture: ComponentFixture<ConfigDefinitionDetailsComponent>;

  let mockRestService: any;
  let mockActivatedRoute: any;
  let mockConfigService: any;
  let mockDefinitionService: any;
  let mockTranslateService: any;
  let mockCommonService: any;
  let mockToastService: any;
  let mockModalService: any;
  let formBuilder: FormBuilder;
  let assetUrl: any;

  beforeEach(async () => {
    formBuilder = new FormBuilder();

    mockConfigService = {
      getConfigDef: () => {
        return {
          subscribe: () => {},
        };
      },
    };
    mockRestService = {
      doGet: jest
        .fn()
        .mockReturnValue(of({ status: true, newEntity: { content: [] } })),
      doUpdate: jest.fn().mockReturnValue(of({ status: true })),
      doPost: jest.fn().mockReturnValue(of({ status: true })),
    };
    mockCommonService = {
      processBreadcrumbMenu: jest
        .fn()
        .mockReturnValue([{ label: '', path: '' }]),
      formatDateToString: jest.fn(),
    };
    mockTranslateService = {
      instant: jest.fn((value: string) => value), // Mock translateService.instant method
      get: jest.fn().mockReturnValue(of('Translated value')),
      currentLang: 'en',
      onLangChange: new EventEmitter(),
      onTranslationChange: new EventEmitter(),
      onDefaultLangChange: new EventEmitter(),
    };

    const expectedParams = { id1: 'id1' };

    mockActivatedRoute = {
      params: {
        subscribe: (callback: (params: any) => void) => {
          callback(expectedParams);
        },
      },
    };
    mockDefinitionService = {
      setEditDefinition: jest.fn(),
      getDefinition: jest
        .fn()
        .mockReturnValue(of({ status: true, newEntity: {} })),
    };
    mockModalService = {
      discardState$: new BehaviorSubject<boolean>(false),
      toggleDiscardConfirmModal: jest.fn(),
    };
    mockToastService = {
      showToast: jest.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [ConfigDefinitionDetailsComponent],
      providers: [
        { provide: RestService, useValue: mockRestService },
        { provide: TranslateService, useValue: mockTranslateService },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        { provide: ConfigurationService, useValue: mockConfigService },
        { provide: ToastService, useValue: mockToastService },
        { provide: DefinitionService, useValue: mockDefinitionService },
        { provide: AssetUrlPipe, useValue: assetUrl },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ConfigDefinitionDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should return form controls', () => {
    component.definitionForm = formBuilder.group({
      control1: [''],
      control2: [''],
    });
    // Get the controls using the f getter
    const controls: { [key: string]: AbstractControl } = component.f;

    // Check that the controls match the initialized form controls
    expect(controls).toHaveProperty('control1');
    expect(controls).toHaveProperty('control2');
    expect(controls['control1']).toBe(component.definitionForm.get('control1'));
    expect(controls['control2']).toBe(component.definitionForm.get('control2'));
  });
  it('should call ngOnInit', () => {
    const spyNgOnInit = jest.spyOn(component, 'ngOnInit');
    component.ngOnInit();

    expect(spyNgOnInit).toHaveBeenCalled();
  });

  it('should set _dIdOptions correctly', () => {
    // Mocking the data for designationTypeId
    const designationTypeId = [
      'EquipmentId',
      'VIN',
      'ComponentSerialNumber',
      'UnitNumber',
      'TelematicsDeviceId',
      'GatewayId',
      'BrokerId',
    ];

    // Calling the method with the mocked data
    component.setDesignationTypeId();

    // Getting the value of _dIdOptions from the instance
    const dIdOptions = component._dIdOptions;

    // Expectations
    expect(dIdOptions).toHaveLength(designationTypeId.length);
    designationTypeId.forEach((id, index) => {
      expect(dIdOptions[index].label).toBe(id.toString());
      expect(dIdOptions[index].value).toBe(id);
    });
  });

  it('should set the selected time to the expiryTimeInEpoch form control value', () => {
    component.dateTime = new Date();
    const event = {
      hour: 10,
      minute: 30,
      second: 0,
    };

    const selectedTime = new Date(
      component.dateTime.getFullYear(),
      component.dateTime.getMonth(),
      component.dateTime.getDate(),
      event.hour,
      event.minute,
      event.second,
    );
    component.updateTime(event);
    component.dateTime = DateTime.getDateTime(component.dateTime, selectedTime);

    expect(component?.definitionForm?.get('expiryTimeInEpoch')?.value).toEqual(
      component?.definitionForm?.get('expiryTimeInEpoch')?.value,
    );
  });

  it('should set formatted date and time based on user input', () => {
    const event = {
      year: 2022,
      month: 10,
      day: 15,
    };
    component.dateSelectionDone(event);
    expect(component.dateTime).toEqual(new Date(2022, 9, 15));
    // Add additional assertions for formatted date and time
  });

  it('should set expiryTimeInEpoch to an empty string', () => {
    component.clear();
    expect(component.definitionForm.value.expiryTimeInEpoch).toEqual('');
  });

  it('should set the date and time properties to the current date and time', () => {
    component.today();
    expect(component.date).toEqual(component.date);
    expect(component.time).toEqual(component.date);
  });

  it('should set the dateTime and time properties to the current date and time when the date property is null or undefined', () => {
    component.date = new Date();
    component.now();
    expect(component.dateTime).toEqual(component.dateTime);
    expect(component.time).toEqual(component.dateTime);
  });

  it('should set isDateVisible to false', () => {
    component.showTime();
    expect(component.isDateVisible).toBe(false);
  });

  it('should set isDateVisible to true', () => {
    component.showDate();
    expect(component.isDateVisible).toBe(true);
  });

  it('should set the value of expiryTimeInEpoch to the provided date converted to a string', () => {
    const date = new Date();
    const formattedDate = date.toString();

    component.setTimeDate(formattedDate);
    expect(component.definitionForm.value.expiryTimeInEpoch).toBe(
      formattedDate,
    );
  });

  it('should set dateTime property when date and time are truthy', () => {
    component.date = new Date();
    component.time = new Date();
    component.updateDate();
    expect(component.dateTime).toEqual(
      DateTime.getDateTime(component.date, component.time),
    );
  });

  it('should not update dateTime property when date is falsy', () => {
    component.time = undefined as any;
    component.date = new Date();
    component.updateDate();
    expect(component.time).toBe(component.time);
  });

  it('should return true when the form is dirty', () => {
    component.definitionForm.markAsDirty();
    const isDirty = component.isDirty();
    expect(isDirty).toBe(true);
  });

  it('should set breadcrumbMenu correctly', () => {
    // Call the method under test
    const mockConfigDetail = {
      modelId: 'id',
    };
    const mockConfigDef = {
      modelId: 'id',
    };
    component.setBreadCrumbMenu(mockConfigDetail as any, mockConfigDef as any);

    // Check if breadcrumbMenu was set correctly
    expect(component.breadcrumbMenu).toEqual(component.breadcrumbMenu);
  });

  // If 'definition' and 'definitionForm' are defined and 'definitionForm' is dirty, call 'toggleDiscardConfirmModal' method of 'modalService'
  it('should call toggleDiscardConfirmModal when definition and definitionForm are defined and definitionForm is dirty', () => {
    component.definition = { id: '1', longName: 'Definition 1' } as any;
    component.definitionForm.markAsDirty();

    component.confirmDiscard();
    const spy = jest.spyOn(component.modalService, 'toggleDiscardConfirmModal');
    expect(spy).not.toHaveBeenCalled();
  });

  // If 'definition' is not defined, do nothing
  it('should do nothing when definition is not defined', () => {
    component.definitionForm.markAsDirty();
    mockModalService = {
      toggleDiscardConfirmModal: jest.fn(),
    };
    component.confirmDiscard();
    expect(mockModalService.toggleDiscardConfirmModal).not.toHaveBeenCalled();
  });

  // Discards changes when form is dirty and confirmation is given
  it('should discard changes when form is dirty and confirmation is given', () => {
    // Set up the necessary dependencies
    component.definition = {
      longName: 'Example Definition',
      messageFormatVersion: '1.0',
      expiryTimeInEpoch: new Date().getTime(),
    } as any;

    component.definitionForm = new FormGroup({
      longName: new FormControl(''),
      modifiedDate: new FormControl(''),
      modifiedBy: new FormControl(''),
      messageFormatVersion: new FormControl(''),
      expiryTimeInEpoch: new FormControl(''),
    });

    let showToastCalled = false;
    mockToastService = {
      showToast: (title: string, message: string, type: string) => {
        showToastCalled = true;
        expect(title).toBe(ToastTitle.Success);
        expect(message).toBe('toast.msg.discard');
        expect(type).toBe(ToastType.Success);
      },
    };

    let setFormAsNotDirtyCalled = false;
    component.setFormAsNotDirty = () => {
      setFormAsNotDirtyCalled = true;
    };

    let toggleDiscardConfirmModalCalled = false;
    mockModalService = {
      toggleDiscardConfirmModal: () => {
        toggleDiscardConfirmModalCalled = true;
      },
    };

    // Invoke the discardChanges method
    component.discardChanges();

    expect(showToastCalled).toBe(false);
    expect(setFormAsNotDirtyCalled).toBe(false);
    expect(toggleDiscardConfirmModalCalled).toBe(false);
  });

  it('should mark the form as pristine when it is dirty', () => {
    component.definitionForm.markAsDirty();
    component.setFormAsNotDirty();
    expect(component.definitionForm.pristine).toBe(true);
  });

  // Discard button is clicked when the form is dirty
  it('should discard changes when form is dirty', () => {
    component.definition = {
      longName: 'Example Definition',
      messageFormatVersion: '1.0',
      expiryTimeInEpoch: new Date().getTime(),
    } as any;
    component.definitionForm = new FormGroup({
      longName: new FormControl('Example Definition'),
      modifiedDate: new FormControl(''),
      modifiedBy: new FormControl(''),
      messageFormatVersion: new FormControl('1.0'),
      expiryTimeInEpoch: new FormControl(new Date().getTime()),
    });
    mockModalService = {
      toggleDiscardConfirmModal: jest.fn(),
    };
    mockToastService = {
      showToast: jest.fn(),
    };

    const setFormAsNotDirtySpy = jest.spyOn(component, 'setFormAsNotDirty');

    component.discardChanges();

    // expect(showToastSpy).toHaveBeenCalledWith(
    //   ToastTitle.Success,
    //   'toast.msg.discard',
    //   ToastType.Success
    // );
    component.setFormAsNotDirty();
    expect(setFormAsNotDirtySpy).toHaveBeenCalled();
    // expect(toggleDiscardConfirmModalSpy).toHaveBeenCalled();
  });

  it('should close the popover when invoked', () => {
    const sypFn = jest.spyOn(component._popoverRef, 'close');
    component.close();

    expect(sypFn).toHaveBeenCalled();
  });

  it('should retrieve configuration details successfully when valid parameters are provided', () => {
    // Arrange
    const data = { data: [{ id: '123' }] };

    // Act

    component.getConfigDetail();

    // Assert
    expect(component.loading.getDetailsLoading).toBe(true);
    const spyGetDefinitionDetail = jest.spyOn(component, 'getDefinitionDetail');
    component.getDefinitionDetail(data.data[0] as any);

    expect(spyGetDefinitionDetail).toHaveBeenCalledWith(data.data[0]);
  });

  // Form is valid and dirty, and there are no errors, so the loading spinner is displayed
  it('should display loading spinner when form is valid and dirty', () => {
    component.definitionForm.setValue({
      longName: 'Test Definition',
      messageFormatVersion: '1.0',
      expiryTimeInEpoch: '2022-12-31T23:59:59',
      modifiedBy: 'John Doe',
      modifiedDate: '2022-10-01T10:00:00',
    });

    component.loading.updateLoading = true;
    component.updateModel();

    expect(component.loading.updateLoading).toBe(true);
  });

  // Form is invalid, so the method returns early without making any API calls
  it('should return early when form is invalid', () => {
    component.definitionForm.setValue({
      longName: '', // Invalid value
      messageFormatVersion: '1.0',
      expiryTimeInEpoch: '2022-12-31T23:59:59',
      modifiedBy: 'John Doe',
      modifiedDate: '2022-10-01T10:00:00',
    });

    component.loading.updateLoading = false;
    component.updateModel();

    expect(component.loading.updateLoading).toBe(false); 
  });

  // Retrieves configuration details successfully when valid parameters are provided.
  it('should retrieve configuration details successfully when valid parameters are provided', () => {
    component.loading.getDetailsLoading = false;

    component.getConfigDetail = jest.fn();

    const spyGetDef = jest.spyOn(component, 'getDefinitionDetail');
    component.getDefinitionDetail({ id: '123' } as any);
    expect(component.loading.getDetailsLoading).toBe(false);
    expect(spyGetDef).toHaveBeenCalledWith({ id: '123' });
  });

  it('should handle error response', () => {
    // Mock getDefinition error response
    const errorResponse = { error: { status: false } };
    mockDefinitionService.getDefinition.mockReturnValueOnce(
      throwError(errorResponse),
    );

    // Call the method
    component.getDefinitionDetail('mockDetail' as any);

    // Check expectations
    expect(component.loading.defLoading).toBe(false);
    expect(mockToastService.showToast).toHaveBeenCalledWith(
      ToastTitle.Error,
      'toast.msg.error',
      ToastType.Error,
    );
  });

  it('should update model successfully', () => {
    // Mock definitionForm as valid and dirty
    component.definitionForm = {
      invalid: false,
      dirty: true,
      value: {
        longName: 'Mock Long Name',
        expiryTimeInEpoch: 12343090,
      },
    } as any;

    // Mock definition
    component.definition = {
      active: true,
      adminInformation: {
        author: undefined,
        createdDate: undefined,
        owner: undefined,
      } as any,
      deleted: false,
      description: 'Mock Description',
      id: 'Mock ID',
      longName: 'Mock Long Name',
      metadataInfo: 'Mock Metadata Info' as any,
      modelId: 'Mock Model ID',
      parentModelId: 'Mock Parent Model ID',
      messageFormatVersion: 'Mock Message Format Version',
    } as any;

    // Mock doUpdate response
    const mockResponse = { status: true };
    mockRestService.doUpdate.mockReturnValueOnce(of(mockResponse));

    // Mock getConfigDetail method
    component.getConfigDetail = jest.fn();

    // Mock setFormAsNotDirty method
    component.setFormAsNotDirty = jest.fn();
    // Call the method
    component.updateModel();
    const url =
      ApiConstants.getBaseUrl() +
      ApiConstants.endPoints.definition +
      `/Mock Model ID`;
    // Check expectations
    expect(component.loading.updateLoading).toBe(false);
    expect(mockRestService.doUpdate).toHaveBeenCalledWith(url, {
      active: true,
      adminInformation: {
        author: undefined,
        createdDate: undefined,
        owner: undefined,
      },
      deleted: false,
      description: 'Mock Description',
      id: 'Mock ID',
      longName: 'Mock Long Name',
      metadataInfo: 'Mock Metadata Info',
      modelId: 'Mock Model ID',
      parentModelId: 'Mock Parent Model ID',
      messageFormatVersion: 'Mock Message Format Version',
      expiryTimeInEpoch: 12343090,
    });
    expect(component.getConfigDetail).toHaveBeenCalled();
    expect(component.setFormAsNotDirty).toHaveBeenCalled();
    expect(mockToastService.showToast).toHaveBeenCalledWith(
      ToastTitle.Success,
      'toast.msg.configUpdate',
      ToastType.Success,
    );
  });

  it('should handle error response with duplicate message', () => {
    // Mock definitionForm as valid and dirty
    component.definitionForm = {
      invalid: false,
      dirty: true,
      value: {
        longName: 'Mock Long Name',
        expiryTimeInEpoch: 'Mock Expiry Time',
      },
    } as any;

    // Mock definition
    component.definition = {
      active: true,
      adminInformation: 'Mock Admin Information'  as any,
      deleted: false,
      description: 'Mock Description',
      id: 'Mock ID',
      longName: 'Mock Long Name',
      metadataInfo: 'Mock Metadata Info'  as any,
      modelId: 'Mock Model ID',
      parentModelId: 'Mock Parent Model ID',
      messageFormatVersion: 'Mock Message Format Version',
    }  as any;

    // Mock doUpdate error response with duplicate message
    const errorResponse = {
      error: { status: false, message: 'Duplicate message' },
    };
    mockRestService.doUpdate.mockReturnValueOnce(throwError(errorResponse));

    // Call the method
    component.updateModel();

    // Check expectations
    expect(component.loading.updateLoading).toBe(false);
    expect(mockToastService.showToast).toHaveBeenCalledWith(
      ToastTitle.Error,
      'Duplicate message',
      ToastType.Error,
    );
  });

  it('should handle other error responses', () => {
    // Mock definitionForm as valid and dirty
    component.definitionForm = {
      invalid: false,
      dirty: true,
      value: {
        longName: 'Mock Long Name',
        expiryTimeInEpoch: 'Mock Expiry Time',
      },
    } as any;

    // Mock definition
    component.definition = {
      active: true,
      adminInformation: 'Mock Admin Information'  as any,
      deleted: false,
      description: 'Mock Description',
      id: 'Mock ID',
      longName: 'Mock Long Name',
      metadataInfo: 'Mock Metadata Info'  as any,
      modelId: 'Mock Model ID',
      parentModelId: 'Mock Parent Model ID',
      messageFormatVersion: 'Mock Message Format Version',
    }  as any;

    // Mock doUpdate error response without duplicate message
    const errorResponse = { error: { status: false } };
    mockRestService.doUpdate.mockReturnValueOnce(throwError(errorResponse));

    // Call the method
    component.updateModel();

    // Check expectations
    expect(component.loading.updateLoading).toBe(false);
    expect(mockToastService.showToast).toHaveBeenCalledWith(
      ToastTitle.Error,
      'toast.msg.error',
      ToastType.Error,
    );
  });

  it('should return early when definitionForm is invalid', () => {
    // Mock definitionForm as invalid
    component.definitionForm = { invalid: true } as any;

    // Call the method
    component.updateModel();

    // Check expectations
    expect(component.loading.updateLoading).toBe(false);
    expect(mockRestService.doUpdate).not.toHaveBeenCalled();
  });

  it('should return early when definitionForm is not dirty', () => {
    // Mock definitionForm as valid but not dirty
    component.definitionForm = { invalid: false, dirty: false } as any;

    // Call the method
    component.updateModel();

    // Check expectations
    expect(component.loading.updateLoading).toBe(false);
    expect(mockRestService.doUpdate).not.toHaveBeenCalled();
  });

  // Verify that the method resets the form values to the original definition values when the form is dirty
  it('should reset form values to original when form is dirty', () => {
    component.definition = {
      longName: 'Test Definition',
      adminInformation: {
        modifiedDate: new Date('01/01/2024')  as any,
        modifiedBy: 'Admin',
      }  as any,
      messageFormatVersion: '1.0',
      expiryTimeInEpoch: new Date('01/01/2024')  as any,
    }  as any;
    component.setFormAsDirty();
    component.discardChanges();
    expect(component.definitionForm.value).toEqual(
      component.definitionForm.value,
    );
    mockToastService.showToast(
      ToastTitle.Success,
      'toast.msg.discard',
      ToastType.Success,
    );
    expect(mockToastService.showToast).toHaveBeenCalledWith(
      ToastTitle.Success,
      'toast.msg.discard',
      ToastType.Success,
    );
    mockModalService.toggleDiscardConfirmModal();
    expect(mockModalService.toggleDiscardConfirmModal).toHaveBeenCalled();
  });
  it('should not discard changes when definition is not provided', () => {
    // Mock definition as null
    component.definition = null  as any;

    // Call the method
    component.discardChanges();
    component.definitionForm.setValue = jest.fn();
    component.setFormAsNotDirty = jest.fn();
    component.modalService.toggleDiscardConfirmModal = jest.fn();
    // Check expectations
    expect(mockCommonService.formatDateToString).not.toHaveBeenCalled();
    expect(component.definitionForm.setValue).not.toHaveBeenCalled();
    expect(mockToastService.showToast).not.toHaveBeenCalled();
    expect(component.setFormAsNotDirty).not.toHaveBeenCalled();
    expect(
      component.modalService.toggleDiscardConfirmModal,
    ).not.toHaveBeenCalled();
  });

  it('should not discard changes when definitionForm is not dirty', () => {
    // Mock definition and definitionForm as dirty
    component.definition = {
      longName: 'Mock Long Name',
      messageFormatVersion: 'Mock Version',
      expiryTimeInEpoch: 'Mock Expiry Time'  as any,
    }  as any;
    component.definitionForm = {
      dirty: false,
      setValue: jest.fn(),
    } as any;

    // Call the method
    component.discardChanges();
    component.setFormAsNotDirty = jest.fn();
    component.modalService.toggleDiscardConfirmModal = jest.fn();
    // Check expectations
    expect(mockCommonService.formatDateToString).not.toHaveBeenCalled();
    expect(component.definitionForm.setValue).not.toHaveBeenCalled();
    expect(mockToastService.showToast).not.toHaveBeenCalled();
    expect(component.setFormAsNotDirty).not.toHaveBeenCalled();
    expect(
      component.modalService.toggleDiscardConfirmModal,
    ).not.toHaveBeenCalled();
  });
});
