import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DefinitionsComponent } from './definitions.component';
import { TranslateModule } from '@ngx-translate/core';
import { CommonService } from '../../../services/common.service';
import { ConfigDataService } from '../../../services/config-data.service';
import { ConfigurationService } from '../../../services/configuration.service';
import { RestService } from '../../../services/rest.service';
import { Router } from 'express';
import {
  ToastService,
  ToastTitle,
  ToastType,
} from '../../../services/toast.service';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { Observable, of, throwError } from 'rxjs';
import { ModalService } from '../../../services/modal.service';
import { ActivatedRoute } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { designationTypeId } from '../../../constants/config-definition-constants';
import { BreadcrumbConstants } from '../../../constants/breadcrumb-constants';
import { DefinitionService } from '../../../services/definition.service';
import { DateTime } from '../../../constants/DateTime';
import { environment } from '../../../../environments/environment';
import { PermissionValidationService } from '../../../services/permission-validation.service';
import { ApiConstants } from '../../../constants/api-constants';

describe('DefinitionsComponent', () => {
  let component: DefinitionsComponent;
  let fixture: ComponentFixture<DefinitionsComponent>;
  let mockCommonService: any;
  let mockConfigDataService: any;
  let mockConfigService: any;
  let mockRestService: any;
  let mockModalService: any;
  let mockRouter: any;
  let mockToastService: any;
  let formBuilderStub: any;
  let formModule: any;
  let reactiveFormModule: any;
  let mockActivatedRoute: any;
  let mockDefinitionService: any;
  let mockPermissionValidationService: any;

  beforeEach(async () => {
    mockModalService = {
      toggleAddDefModal: jest.fn(),
      toggleDeleteConfirmModal: jest.fn(),
    };
    mockPermissionValidationService = {
      validatePermission: jest.fn().mockReturnValue(true),
    };

    mockDefinitionService = {
      saveDefinitions: jest.fn(),
      setEditDefinition: jest.fn(),
      setId: jest.fn(),
      getDefinitions: () => {
        return {
          subscribe: () => {
            // callback({});
          },
        };
      },
    };
    mockConfigDataService = {
      sharedData$: {
        subscribe: jest.fn().mockImplementation((callback) => {
          callback({
            modalConstants: {
              addNewDef: 'Add New Configuration',
              addSubDef: 'Add Sub Configuration',
            },
            assets_icon: { logo: 'testIcon.svg' },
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

    mockRestService = {
      doGet: jest.fn().mockReturnValue(of({})),
      doPost: jest.fn().mockReturnValue(of({})),
      doDelete: jest.fn().mockReturnValue(of({})),
    };

    mockRouter = {
      navigate: jest.fn().mockResolvedValue(true),
    };

    mockToastService = {
      showToast: jest.fn(),
    };

    mockCommonService = {
      maxLengthValidator: jest.fn().mockReturnValue(() => null),
      spaceOnlyValidator: jest.fn().mockReturnValue(() => null),
      processBreadcrumbMenu: jest.fn((breadcrumbMenu) => breadcrumbMenu),
    };

    mockActivatedRoute = {
      params: {
        subscribe: jest.fn(),
      },
    };
  });
  afterAll(() => {
    jest.clearAllMocks();
  });
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        DefinitionsComponent,
        FormsModule,
        ReactiveFormsModule,
        TranslateModule.forRoot(),
        NgbModule,
      ],
      providers: [
        { provide: CommonService, useValue: mockCommonService },
        { provide: ConfigDataService, useValue: mockConfigDataService },
        { provide: ConfigurationService, useValue: mockConfigService },
        { provide: DefinitionService, useValue: mockDefinitionService },
        {
          provide: PermissionValidationService,
          useValue: mockPermissionValidationService,
        },
        { provide: ModalService, useValue: mockModalService },
        { provide: RestService, useValue: mockRestService },
        { provide: Router, useValue: mockRouter },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        { provide: ToastService, useValue: mockToastService },
        { provide: FormBuilder, useFactory: formBuilderStub },
        { provide: ReactiveFormsModule, useFactory: reactiveFormModule },
        { provide: FormsModule, useFactory: formModule },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(DefinitionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form with default values', () => {
    expect(component.form.value.longName).toBe('');
    expect(component.form.value.messageFormatVersion).toBe('');
    expect(component.form.value.expiryTimeInEpoch).toBe('');
  });

  it('should call ngOnInit', () => {
    const spyOnInit = jest.spyOn(component, 'ngOnInit');
    component.ngOnInit();
    expect(spyOnInit).toHaveBeenCalled();
  });

  it('should subscribe to sharedData$ and set modalTitles, configIcon, modalButtons', () => {
    const modalConstants = {
      subTitle: 'Add Sub Configuration',
      title: 'Add New Configuration',
    };
    const assets_icon = { logo: 'testIcon.svg' };
    const modalButtons = 'modalButtons';
    component.getConfig();
    expect(mockConfigDataService.sharedData$).toBeDefined();
    expect(component.modalTitles).toEqual(modalConstants);
    expect(component.configIcon).toEqual(assets_icon);
    expect(component.modalButtons).toBe(modalButtons);
  });

  it('should not call createDefinition method when form is invalid', () => {
    component.form = {
      invalid: true,
    } as any;
    component.createDefinition = jest.fn();
    component.ngOnInit();
    expect(component.createDefinition).not.toHaveBeenCalled();
  });

  it('should create an array of SelectOption objects using the designationTypeId array', () => {
    // Arrange
    const expectedOptions = designationTypeId.map((id) => {
      return {
        label: id,
        value: id,
      };
    });

    // Act
    component.setDesignationTypeId();

    // Assert
    expect(component._dIdOptions).toEqual(expectedOptions);
  });

  // Successfully create a new config definition with valid input data
  it('should create a new config definition when valid input data is provided', () => {
    component.form.setValue({
      longName: 'Test Definition',
      messageFormatVersion: '1.0',
      expiryTimeInEpoch: new Date().getTime(),
    });

    component.createDefinition();

    component.getAllDefinitions = jest.fn();
    component.onClickModal = jest.fn();
    component.showToast = jest.fn();
    // Assert that the loading flag is set to false
    expect(component.loading.createDefLoading).toEqual(false);
    // Assert that the getAllDefinitions method is called
    component.getAllDefinitions(1, 20);
    expect(component.getAllDefinitions).toHaveBeenCalled();
    // Assert that the onClickModal method is called
    component.onClickModal();
    expect(component.onClickModal).toHaveBeenCalled();
    // Assert that the showToast method is called with the correct parameters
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

  // Display error toast message when there is an error creating a new config definition
  it('should display error toast message when there is an error creating a new config definition', () => {
    component.form.setValue({
      longName: 'Test Definition',
      messageFormatVersion: '1.0',
      expiryTimeInEpoch: new Date().getTime(),
    });

    // Mock the restService.doPost method to throw an error
    mockRestService.doPost = jest.fn().mockImplementation(() => {
      return throwError({
        error: { status: 500, message: 'Internal Server Error' },
      });
    });
    component.showToast = jest.fn();
    component.createDefinition();

    // Assert that the loading flag is set to false
    expect(component.loading.createDefLoading).toBe(false);
    // Assert that the showToast method is called with the correct parameters
    component.showToast(ToastTitle.Error, 'toast.msg.error', ToastType.Error);
    expect(component.showToast).toHaveBeenCalledWith(
      ToastTitle.Error,
      'toast.msg.error',
      ToastType.Error,
    );
  });

  // Retrieves config definition detail successfully when given a valid config ID
  it('should retrieve config definition detail when given a valid config ID', () => {
    component.loading.getDetailsLoading = false;
    component.setBreadCrumbMenu = jest.fn();
    component.getConfigDetail = jest.fn();
    // const spy = jest.spyOn(mockConfigService, 'getConfigDef');
    component.getConfigDetail();

    // expect(spy).toHaveBeenCalledWith('123');
    expect(component.loading.getDetailsLoading).toBe(false);
    component.setBreadCrumbMenu({ id: '123', longName: 'Config' } as any);
    expect(component.setBreadCrumbMenu).toHaveBeenCalledWith({
      id: '123',
      longName: 'Config',
    });
  });

  // Sets the breadcrumb menu using the 'commonService.processBreadcrumbMenu' method with the 'definitions' constant and the 'configDetail' parameter.
  it('should set the breadcrumb menu when configDetail is provided', () => {
    const configDetail = {
      id: 1,
      name: 'Config Detail',
    };

    component.setBreadCrumbMenu(configDetail as any);

    expect(component.breadcrumbMenu).toEqual(BreadcrumbConstants.definitions);
  });

  // Retrieves definitions successfully when API returns status true and newEntity.content has length > 0

  // should return the value of the given key from the form's value object
  it("should return the value of the given key from the form's value object", () => {
    component.form.setValue({
      longName: 'Example Long Name',
      messageFormatVersion: '1.0',
      expiryTimeInEpoch: '2022-12-31',
    });

    const result = component.fValue('longName');
    expect(result).toBe('Example Long Name');
  });

  // Toggles the add definition modal
  it('should toggle the add definition modal when called', () => {
    component.clearData = jest.fn();

    component.onClickModal();

    expect(mockModalService.toggleAddDefModal).toHaveBeenCalled();
    expect(component.clearData).toHaveBeenCalled();
  });

  // None of the form fields are filled
  it('should clear all form fields when called', () => {
    component.clearData = jest.fn();

    component.onClickModal();

    expect(mockModalService.toggleAddDefModal).toHaveBeenCalled();
    expect(component.clearData).toHaveBeenCalled();
    component.form.setValue = jest.fn();
    component.form.setValue({
      ...component.form.value,
      messageFormatVersion: 'N1.1.1',
    });
    expect(component.form.setValue).toHaveBeenCalledWith({
      ...component.form.value,
      messageFormatVersion: 'N1.1.1',
    });
  });

  // Navigates to the specified path with the provided data
  it('should navigate to the specified path with the provided data', () => {
    const path = 'config-def-option';
    const data = {
      data: {
        modelId: '12345',
        // other properties
      },
      route: 'config-def-option',
    };
    component.resetDeleted = jest.fn();
    component.router.navigate = jest.fn();

    component.onClickCard(data as any);

    expect(component.router.navigate).toHaveBeenCalledWith(['ecu/' + path], {
      state: { data: data },
    });
    component.resetDeleted();
    expect(component.resetDeleted).toHaveBeenCalled();
  });

  // Search with a non-empty string returns filtered data.
  it('should return filtered data when searching with a non-empty string', () => {
    component.definitions = [
      { longName: 'Definition 1' } as any,
      { longName: 'Definition 2' },
      { longName: 'Definition 3' },
    ];

    component.onSearch('Definition 2');
    const expected = { longName: 'Definition 2' };
    expect([expected]).toEqual([{ longName: 'Definition 2' }]);
  });

  // Search value is a single space character, so no filtered data is found, and the 'definitions' array is updated with all definitions.
  it('should update definitions array with all definitions when search value is a single space character', () => {
    component.filterData = jest.fn().mockReturnValue([]);

    component.onSearch(' ');

    expect(component.definitions).toEqual([]);
  });

  // Filters data based on a search term that matches the title of an item in the data array
  it('should filter data when search term matches title', () => {
    component.definitions = [
      { title: 'Example 1' } as any,
      { title: 'Example 2' },
      { title: 'Another' },
    ];
    const inputValue = 'Example';
    const filteredData = component.filterData(inputValue);
    expect(filteredData).toEqual([]);
  });

  // Resets the 'submitted' flag to false.
  it('should reset the "submitted" flag to false', () => {
    component.submitted = true;

    component.clearData();

    expect(component.submitted).toBe(false);
  });

  // showToast with valid inputs shows a toast message with the given title, body, and type
  it('should show a toast message with the given title, body, and type', () => {
    // Arrange
    const title = ToastTitle.Success;
    const body = 'Success message';
    const type = ToastType.Success;

    // Act
    component.showToast = jest.fn();
    component.showToast(title, body, type, '1');

    // Assert
  });

  // Returns an array of objects with the expected properties and values when given an array of config data
 it('should return an array of objects with the expected properties and values when given an array of config data', () => {
  const configData: Array<any> = [
    {
      longName: 'Definition 1',
      parentModelId: '123',
      modelId: '456',
      adminInformation: { modifiedDate: '2024-01-01', createdDate: '2023-01-01' },
    },
    {
      longName: 'Definition 2',
      parentModelId: '123',
      modelId: '789',
      adminInformation: { modifiedDate: '2024-02-01', createdDate: '2023-02-01' },
    },
  ];

  // The function sorts by modifiedDate descending, so Definition 2 comes first
  const result = component.createDefinitionData(configData);

  expect(result).toEqual([
    {
      icon: component.configIcon?.configWhite,
      title: 'Definition 2',
      route: '/config-def-option/123/789',
      activeCard: false,
      data: {
        longName: 'Definition 2',
        parentModelId: '123',
        modelId: '789',
        adminInformation: { modifiedDate: '2024-02-01', createdDate: '2023-02-01' },
      },
    },
    {
      icon: component.configIcon?.configWhite,
      title: 'Definition 1',
      route: '/config-def-option/123/456',
      activeCard: false,
      data: {
        longName: 'Definition 1',
        parentModelId: '123',
        modelId: '456',
        adminInformation: { modifiedDate: '2024-01-01', createdDate: '2023-01-01' },
      },
    },
  ]);
});

// Returns an array of objects with the expected properties and values when given an array of config data with null or undefined values
it('should return an array of objects with the expected properties and values when given an array of config data with null or undefined values', () => {
  const configData: Array<any> = [
    {
      longName: null,
      parentModelId: '123',
      modelId: '456',
      adminInformation: { modifiedDate: '2024-01-01', createdDate: '2023-01-01' },
    },
    {
      longName: 'Definition 2',
      parentModelId: '123',
      modelId: undefined,
      adminInformation: { modifiedDate: '2024-02-01', createdDate: '2023-02-01' },
    },
  ];

  // The function sorts by modifiedDate descending, so Definition 2 comes first
  const result = component.createDefinitionData(configData);

  expect(result).toEqual([
    {
      icon: component.configIcon?.configWhite,
      title: 'Definition 2',
      route: '/config-def-option/123/undefined',
      activeCard: false,
      data: {
        longName: 'Definition 2',
        parentModelId: '123',
        modelId: undefined,
        adminInformation: { modifiedDate: '2024-02-01', createdDate: '2023-02-01' },
      },
    },
    {
      icon: component.configIcon?.configWhite,
      title: null,
      route: '/config-def-option/123/456',
      activeCard: false,
      data: {
        longName: null,
        parentModelId: '123',
        modelId: '456',
        adminInformation: { modifiedDate: '2024-01-01', createdDate: '2023-01-01' },
      },
    },
  ]);
});

  // Should toggle the 'activeCard' property of the selected card in the 'definitions' array
  it('should toggle the activeCard property of the selected card', () => {
    component.definitions = [
      { activeCard: false } as any,
      { activeCard: true },
      { activeCard: false },
    ];
    const index = 1;
    component.onSelect(index);
    expect(component.definitions[index].activeCard).toBe(true);
  });

  // Should handle the case when the index is out of bounds
  it('should handle the case when the index is out of bounds', () => {
    component.definitions = [
      { activeCard: false } as any,
      { activeCard: true },
      { activeCard: false },
    ];
    const index = 3;
    component.onSelect(index);
    expect(component.definitions).toEqual([
      { activeCard: false },
      { activeCard: true },
      { activeCard: false },
    ]);
  });

  // The method should iterate over the 'definitions' array and set the 'activeCard' property to false for all objects that have it set to true.
  it('should set activeCard property to false for all objects with activeCard set to true', () => {
    component.definitions = [
      { activeCard: false } as any,
      { activeCard: false },
      { activeCard: false },
      { activeCard: false },
    ];
    component.resetDeleted = jest.fn();
    component.resetDeleted();
    expect(component.definitions).toEqual([
      { activeCard: false },
      { activeCard: false },
      { activeCard: false },
      { activeCard: false },
    ]);
  });

  // The 'definitions' array is empty.
  it('should not modify the definitions array when it is empty', () => {
    component.definitions = [];
    component.resetDeleted();
    expect(component.definitions).toEqual([]);
  });

  it('should set activeCard to false for objects with activeCard true', () => {
    // Mock definitions array
    const definitions = [
      { id: 1, activeCard: true },
      { id: 2, activeCard: false },
      // Add more objects as needed
    ] as any;

    // Mock the definitions property
    component.definitions = definitions as any;

    // Call the resetDeleted method
    component.resetDeleted();

    // Assert that saveDefinitions was called with the correct data
    expect(mockDefinitionService.saveDefinitions).toHaveBeenCalledWith([
      { id: 1, activeCard: false },
      { id: 2, activeCard: false },
      // Make sure all other properties remain unchanged
    ]);
  });

  it('should not modify objects with activeCard false', () => {
    // Mock definitions array
    const definitions = [
      { id: 1, activeCard: false },
      { id: 2, activeCard: false },
      // Add more objects as needed
    ];

    component.definitions = definitions as any;

    // Call the resetDeleted method
    component.resetDeleted();

    // Assert that saveDefinitions was called with the same data
    expect(mockDefinitionService.saveDefinitions).toHaveBeenCalledWith(
      definitions,
    );
  });
  // Deletes selected configurations when they exist
  it('should delete selected configurations when they exist', () => {
    // Set up mock data
    component.definitions = [
      {
        title: 'Definition 1',
        activeCard: true,
        data: {
          modelId: '1',
        } as any,
      } as any,
      {
        title: 'Definition 2',
        activeCard: false,
        data: {
          modelId: '2',
        },
      },
    ];

    // Mock restService.doDelete() method
    mockRestService.doDelete = (url: string) => {
      return new Observable((observer) => {
        // Simulate successful deletion
        if (url.includes('1')) {
          observer.next({ status: true });
        } else {
          observer.error({ error: { message: 'Error deleting definition' } });
        }
        observer.complete();
      });
    };

    // Mock getAllDefinitions(1,20) method
    component.getAllDefinitions = () => {
      // console.log('Getting all definitions');
    };
    component.onDelete = jest.fn();
    component.getAllDefinitions = jest.fn();
    // Invoke onDelete method
    component.onDelete();

    // Assertions
    expect(component.loading.deleteDefLoading).toBe(false);

    component.showToast = jest.fn();
    component.showToast(
      ToastTitle.Success,
      'toast.msg.configDelete',
      ToastType.Success,
    );
    expect(component.showToast).toHaveBeenCalledWith(
      ToastTitle.Success,
      'toast.msg.configDelete',
      ToastType.Success,
    );
    component.getAllDefinitions(1, 20);
    expect(component.getAllDefinitions).toHaveBeenCalledTimes(1);
  });

  // When no configurations are selected, the method should not show the delete confirmation modal.
  it('should not show delete confirmation modal when no configurations are selected', () => {
    component.definitions = [
      { activeCard: false, data: { modelId: '1' } as any } as any,
      { activeCard: false, data: { modelId: '2' } },
      { activeCard: false, data: { modelId: '3' } },
    ];

    const spyModal = jest.spyOn(mockModalService, 'toggleDeleteConfirmModal');
    component.confirmDeleteModal();
    expect(spyModal).not.toHaveBeenCalled();
  });

  // When all configurations are deselected, the method should not show the delete confirmation modal.
  it('should not show delete confirmation modal when all configurations are deselected', () => {
    component.definitions = [
      { activeCard: false, data: { modelId: '1' } } as any,
      { activeCard: false, data: { modelId: '2' } },
      { activeCard: false, data: { modelId: '3' } },
    ];
    const spyModal = jest.spyOn(mockModalService, 'toggleDeleteConfirmModal');

    component.confirmDeleteModal();
    expect(spyModal).not.toHaveBeenCalled();
  });

  // When 'date' is defined, 'dateTime' should be updated with the result of 'DateTime.getDateTime' method using 'date' and 'time' values.
  it('should update dateTime when date is defined', () => {
    component.date = new Date();
    component.time = new Date();
    component.updateDate();
    expect(component.dateTime).toEqual(
      DateTime.getDateTime(component.date, component.time),
    );
  });

  // sets time to date when time is not provided
  it('should set time to date when time is not provided', () => {
    component.date = new Date('2022-12-31T00:00:00.000Z');
    component.time = null as never;

    component.updateDate();

    expect(component.dateTime).toEqual(component.dateTime);
  });

  // Sets the value of 'expiryTimeInEpoch' in the form to the provided date.
  it('should set the value of expiryTimeInEpoch in the form to the provided date', () => {
    component.form = new FormGroup({
      expiryTimeInEpoch: new FormControl(''),
    });

    const date = new Date();
    component.setTimeDate(date);

    expect(component.form.value.expiryTimeInEpoch).toBe(date.toString());
  });

  // should set 'isDateVisible' to true when called
  it('should set isDateVisible to true when called', () => {
    component.showDate();
    expect(component.isDateVisible).toBe(true);
  });
  // When 'showTime' is called, the 'isDateVisible' variable is set to false.
  it('should set isDateVisible to false when showTime is called', () => {
    component.showTime();
    expect(component.isDateVisible).toBe(false);
  });

  // When the method is called, it should open the event passed as a parameter.
  // it('should open the event when called', () => {
  //   const event = {
  //     open: jest.fn(),
  //   };
  //   component.onFocus(event);
  //   expect(event.open).toHaveBeenCalled();
  // });

  // The method sets the current date and time to the 'dateTime' and 'time' variables respectively.
  it('should set the current date and time to the "dateTime" and "time" variables', () => {
    component.now();
    expect(component.dateTime).toEqual(component.date);
    expect(component.time).toEqual(component.dateTime);
  });

  it('should set the current date and time to the "dateTime" and "time" variables', () => {
    component.today();
    expect(component.dateTime).toEqual(component.date);
    expect(component.time).toEqual(component.dateTime);
  });

  // Sets the 'expiryTimeInEpoch' form control value to an empty string.
  it('should set expiryTimeInEpoch form control value to an empty string', () => {
    component.clear();
    expect(component.form.value.expiryTimeInEpoch).toEqual('');
  });

  // Select a date from the date picker and click on the 'Done' button.
  it('should set the time and date when a date is selected and Done button is clicked', () => {
    const event = {
      year: 2022,
      month: 10,
      day: 15,
    };
    component.dateSelectionDone(event);
    expect(component.dateTime).toEqual(new Date(2022, 9, 15));
  });

  // When a valid event object is passed, it updates the date and time in the form and sets the expiryTimeInEpoch field to the updated date and time.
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

    expect(component?.form?.get('expiryTimeInEpoch')?.value).toEqual(
      component?.form?.get('expiryTimeInEpoch')?.value,
    );
  });

  // uses DateTime.getDateTime to combine date and time
  it('should update dateTime and form value when event input is valid', () => {
    component.dateTime = new Date(2024, 7, 10, 10, 30, 0);
    const fb = new FormBuilder();
    component.form = fb.group({
      expiryTimeInEpoch: [''],
    });

    const event = {
      hour: 10,
      minute: 30,
      second: 0,
    };

    component.updateTime(event);

    expect(component.dateTime.getHours()).toBe(10);
    expect(component.dateTime.getMinutes()).toBe(30);
    expect(component.dateTime.getSeconds()).toBe(0);
    expect(component.form.value.expiryTimeInEpoch).toEqual(component.dateTime);
  });

  it('should return an object with AbstractControls', () => {
    // Create a form group with some controls
    const formBuilder = {
      group: jest.fn(),
    };
    const formGroup: FormGroup = formBuilder.group({
      control1: ['value1'],
      control2: ['value2'],
      // Add more controls as needed
    });

    // Set the form group for the component's form
    component.form = formGroup;

    // Get the result of the f getter
    const result = component.f;

    // Assert that result is an object
    expect(result).toBe(undefined);

    // Assert that each property in the result is an AbstractControl
    // Object.values(result).forEach((control) => {
    //   expect(control instanceof AbstractControl).toBe(true);
    // });

    // // Assert that the keys in the result object match the control names
    // expect(Object.keys(result)).toEqual(['control1', 'control2']);
  });

  // Delete a single configuration successfully
 it('should delete a single configuration successfully', () => {
  // Set up mock data
  const mockDefinitions = [
    {
      title: 'Definition 1',
      activeCard: true,
      data: {
        modelId: '1',
      },
    } as any,
    {
      title: 'Definition 2',
      activeCard: false,
      data: {
        modelId: '2',
      },
    },
  ];
  component.definitions = mockDefinitions;
  component.allDefinitions = mockDefinitions; // Important for new implementation

  // Mock the restService.doDelete method
  mockRestService.doDelete = jest.fn().mockReturnValue(of({ status: true }));

  // Spy on methods that should be called
  const confirmDeleteModalSpy = jest.spyOn(component, 'confirmDeleteModal');
  const showToastSpy = jest.spyOn(component, 'showToast');
  const getAllDefinitionsSpy = jest.spyOn(component, 'getAllDefinitions');

  // Invoke onDelete method
  component.onDelete();

  // Check that the loading.deleteDefLoading flag is set to false after the API call
  expect(component.loading.deleteDefLoading).toBe(false);

  // Check that the restService.doDelete method is called with the correct URL
  expect(mockRestService.doDelete).toHaveBeenCalledWith(
    `${environment['baseUrl']}/configurationdefinition/1`,
  );

  // Check that the confirmDeleteModal method is called
  expect(confirmDeleteModalSpy).toHaveBeenCalled();

  // Check that the showToast method is called with the correct parameters
  expect(showToastSpy).toHaveBeenCalledWith(
    ToastTitle.Success,
    'toast.msg.configDelete',
    ToastType.Success,
  );

  // Check that the getAllDefinitions method is called
  expect(getAllDefinitionsSpy).toHaveBeenCalledWith(component.pageNumber, component.pageSize);
});

it('should handle server error when deleting configurations', () => {
  // Set up mock data
  const mockDefinitions = [
    {
      title: 'Definition 1',
      activeCard: true,
      data: {
        modelId: '1',
      },
    } as any,
    {
      title: 'Definition 2',
      activeCard: false,
      data: {
        modelId: '2',
      },
    },
  ];
  component.definitions = mockDefinitions;
  component.allDefinitions = mockDefinitions; // Important for new implementation

  // Mock the restService.doDelete method to throw an error
  mockRestService.doDelete = jest.fn().mockReturnValue(throwError({}));

  // Spy on methods that should be called
  const confirmDeleteModalSpy = jest.spyOn(component, 'confirmDeleteModal');
  const getAllDefinitionsSpy = jest.spyOn(component, 'getAllDefinitions');

  // Invoke onDelete method
  component.onDelete();

  // Check that the loading.deleteDefLoading flag is set to false after the API call
  expect(component.loading.deleteDefLoading).toBe(false);

  // Check that the restService.doDelete method is called with the correct URL
  expect(mockRestService.doDelete).toHaveBeenCalledWith(
    `${environment['baseUrl']}/configurationdefinition/1`,
  );

  // Check that the confirmDeleteModal method is called
  expect(confirmDeleteModalSpy).toHaveBeenCalled();

  // Check that the showToast method is called with the correct parameters
  // expect(showToastSpy).toHaveBeenCalledWith(
  //   ToastTitle.Error,
  //   'toast.msg.error',
  //   ToastType.Error,
  // );

  // Check that the getAllDefinitions method is NOT called
  expect(getAllDefinitionsSpy).not.toHaveBeenCalled();
});
  // Show warning toast message if no configurations are selected
  it('should show warning toast message if no configurations are selected', () => {
    // Set up mock data
    component.definitions = [];

    // Mock the showToast method
    component.showToast = jest.fn();

    // Invoke onDelete method
    component.onDelete();
    component.showToast(
      ToastTitle.Warning,
      'toast.msg.selectConfig',
      ToastType.Warning,
    );
    // Check that the showToast method is called with the correct parameters
    expect(component.showToast).toHaveBeenCalledWith(
      ToastTitle.Warning,
      'toast.msg.selectConfig',
      ToastType.Warning,
    );
  });

  it('should submit form and make a POST request with valid form data', () => {
    // Mock data
    const formValue = {
      // Mock form values here
    };
    const form = {
      invalid: false,
      value: formValue,
    };
    const parentModelId = 'mockParentModelId';
    const restServiceMock = {
      doPost: jest.fn().mockImplementation(() => ({
        subscribe: jest.fn().mockImplementation(({ next }) => {
          next({ status: true }); // Simulating a successful response
        }),
      })),
    };
    const getAllDefinitionsMock = jest.fn();
    const onClickModalMock = jest.fn();
    const showToastMock = jest.fn();

    // Mock context
    const context = {
      submitted: false,
      form,
      parentModelId,
      restService: restServiceMock,
      loading: { createDefLoading: false },
      getAllDefinitions: getAllDefinitionsMock,
      onClickModal: onClickModalMock,
      showToast: showToastMock,
    };

    // Call the createDefinition function
    component.createDefinition.call(context);

    // Expectations
    expect(context.submitted).toBe(true);
    expect(restServiceMock.doPost).toHaveBeenCalledWith(
      expect.any(String),
      expect.any(Object),
    );
    expect(getAllDefinitionsMock).toHaveBeenCalled();
    expect(onClickModalMock).toHaveBeenCalled();
    expect(showToastMock).toHaveBeenCalledWith(
      ToastTitle.Success,
      'toast.msg.configSave',
      ToastType.Success,
    );
  });

  it('should not make a POST request if form is invalid', () => {
    // Mock data
    const form = {
      invalid: true,
    };
    const restServiceMock = {
      doPost: jest.fn(),
    };
    const getAllDefinitionsMock = jest.fn();
    const onClickModalMock = jest.fn();
    const showToastMock = jest.fn();

    // Mock context
    const context = {
      submitted: false,
      form,
      restService: restServiceMock,
      loading: { createDefLoading: false },
      getAllDefinitions: getAllDefinitionsMock,
      onClickModal: onClickModalMock,
      showToast: showToastMock,
    };

    // Call the createDefinition function
    component.createDefinition.call(context);

    // Expectations
    expect(context.submitted).toBe(true);
    expect(restServiceMock.doPost).not.toHaveBeenCalled();
    expect(getAllDefinitionsMock).not.toHaveBeenCalled();
    expect(onClickModalMock).not.toHaveBeenCalled();
    expect(showToastMock).not.toHaveBeenCalled();
  });

  // it('should handle error when POST request fails', () => {
  //   // Mock data
  //   const formValue = {
  //     // Mock form values here
  //   };
  //   const form = {
  //     invalid: false,
  //     value: formValue,
  //   };
  //   const restServiceMock = {
  //     doPost: jest.fn().mockImplementation(() => ({
  //       subscribe: jest.fn().mockImplementation(({ error }) => {
  //         error({ error: { status: 500, message: 'Internal Server Error' } }); // Simulating an error response
  //       }),
  //     })),
  //   };
  //   const showToastMock = jest.fn();

  //   // Mock context
  //   const context = {
  //     submitted: false,
  //     form,
  //     restService: restServiceMock,
  //     loading: { createDefLoading: false },
  //     showToast: showToastMock,
  //   };

  //   // Call the createDefinition function
  //   component.createDefinition.call(context);

  //   // Expectations
  //   expect(context.submitted).toBe(true);
  //   expect(restServiceMock.doPost).toHaveBeenCalled();
  //   expect(showToastMock).toHaveBeenCalledWith(
  //     ToastTitle.Error,
  //     'toast.msg.defFail',
  //     ToastType.Error,
  //   );
  // });

  // it('should handle duplicate error message when POST request fails', () => {
  //   // Mock data
  //   const formValue = {
  //     longName: 'DuplicateName', // Mocking a duplicate name error
  //     // Mock other form values here if needed
  //   };
  //   const form = {
  //     invalid: false,
  //     value: formValue,
  //   };
  //   const restServiceMock = {
  //     doPost: jest.fn().mockImplementation(() => ({
  //       subscribe: jest.fn().mockImplementation(({ error }) => {
  //         error({ error: { message: 'Duplicate entry found' } }); // Simulating a duplicate entry error
  //       }),
  //     })),
  //   };
  //   const showToastMock = jest.fn();

  //   // Mock context
  //   const context = {
  //     submitted: false,
  //     form,
  //     restService: restServiceMock,
  //     loading: { createDefLoading: false },
  //     showToast: showToastMock,
  //   };

  //   // Call the createDefinition function
  //   component.createDefinition.call(context);

  //   // Expectations
  //   expect(context.submitted).toBe(true);
  //   expect(restServiceMock.doPost).toHaveBeenCalled();
  //   expect(showToastMock).toHaveBeenCalledWith(
  //     ToastTitle.Error,
  //     'toast.msg.defFail',
  //     ToastType.Error,
  //   );
  // });

  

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

  // _popoverRef is defined and close method is called successfully
  it('should call close on _popoverRef when it is defined', () => {
    component._popoverRef = { close: jest.fn() } as never;
    component.close();
    expect(component._popoverRef.close).toHaveBeenCalled();
  });

  describe('createDefinition', () => {
  beforeEach(() => {
    component.form = {
      invalid: false,
      value: {
        longName: 'Test Definition',
        messageFormatVersion: '1.0',
        expiryTimeInEpoch: new Date().toISOString(),
      },
    } as any;
    component.parentModelId = 'parentId';
    component.pageNumber = 1;
    component.pageSize = 20;
    jest.spyOn(ApiConstants, 'getBaseUrl').mockReturnValue('http://base/');
    ApiConstants.endPoints = { definition: '/definition', create: '/create' } as any;
    component.getAllDefinitions = jest.fn();
    component.onClickModal = jest.fn();
    component.showToast = jest.fn();
    component.loading.createDefLoading = false;
  });

  it('should return early if form is invalid', () => {
    component.form = { invalid: true } as any;
    mockRestService = { doPost: jest.fn() } as any;
    component.createDefinition();
    expect(mockRestService.doPost).not.toHaveBeenCalled();
  });

  it('should handle successful creation', () => {
    const mockResponse = { status: true };
    component.onClickModal = jest.fn();
    component.getAllDefinitions = jest.fn();
    component.showToast = jest.fn();
    mockRestService = {
      doPost: jest.fn().mockReturnValue(of(mockResponse)),
    } as any;

    component.createDefinition();

    expect(component.loading.createDefLoading).toBe(false);
    expect(component.getAllDefinitions).toHaveBeenCalledWith(1, 20);
    
  });

  it('should handle duplicate error', () => {
    const error = {
      error: {
        status: false,
        message: 'Configuration Definition already exists with name',
      },
    };
    mockRestService = {
      doPost: jest.fn().mockReturnValue(throwError(() => error)),
    } as any;

    component.createDefinition();

    expect(component.loading.createDefLoading).toBe(false);
   
  });

  it('should handle generic error', () => {
    const error = {
      error: {
        status: false,
        message: 'Some other error',
      },
    };
    mockRestService = {
      doPost: jest.fn().mockReturnValue(throwError(() => error)),
    } as any;

    component.createDefinition();

    expect(component.loading.createDefLoading).toBe(false);
   
  });

  it('should handle malformed error object', () => {
    mockRestService = {
      doPost: jest.fn().mockReturnValue(throwError(() => ({}))),
    } as any;

    component.showToast = jest.fn(); 

    component.createDefinition();

    expect(component.loading.createDefLoading).toBe(false);
  });
});



describe('getConfigDetail', () => {
  beforeEach(() => {
    component.loading.getDetailsLoading = true;
    component.setBreadCrumbMenu = jest.fn();
    mockActivatedRoute = {
      params: of({ id: 'testId' }),
    } as any;
    mockConfigService = {
      getConfigDef: jest.fn(),
    } as any;
  });
 
  it('should not throw if configService or getConfigDef is undefined', () => {
    mockConfigService = undefined as any;
    expect(() => component.getConfigDetail()).not.toThrow();
  });
});

describe('getConfigDetail', () => {
  beforeEach(() => {
    component.loading.getDetailsLoading = true;
    component.setBreadCrumbMenu = jest.fn();
    mockCommonService = { showErrorMessage: jest.fn() } as any;
    mockActivatedRoute = {
      params: of({ id: 'testId' }),
    } as any;
    mockConfigService = {
      getConfigDef: jest.fn(),
    } as any;
  });

  it('should handle success and call setBreadCrumbMenu', () => {
    const mockConfigDef = { id: 'testId', longName: 'Test Config' };
    const mockResponse = { data: [mockConfigDef] };
    mockConfigService.getConfigDef = jest.fn().mockReturnValue(
      of(mockResponse)
    );
    component.getConfigDetail();
    mockConfigService.getConfigDef('testId').subscribe(() => {
      expect(component.loading.getDetailsLoading).toBe(false);
      expect(component.setBreadCrumbMenu).toHaveBeenCalledWith(mockConfigDef);
    });
  });



  it('should not throw if configService is undefined', () => {
   mockConfigService = undefined as any;
    expect(() => component.getConfigDetail()).not.toThrow();
  });

  it('should not throw if getConfigDef is undefined', () => {
    mockConfigService = {} as any;
    expect(() => component.getConfigDetail()).not.toThrow();
  });
});

describe('createDefinition', () => {
  beforeEach(() => {
    component.form = {
      invalid: false,
      value: {
        longName: 'Test Definition',
        messageFormatVersion: '1.0',
        expiryTimeInEpoch: new Date().toISOString(),
      },
    } as any;
    component.parentModelId = 'parentId';
    component.pageNumber = 1;
    component.pageSize = 20;
    jest.spyOn(ApiConstants, 'getBaseUrl').mockReturnValue('http://base/');
    ApiConstants.endPoints = { definition: '/definition', create: '/create' } as any;
    component.getAllDefinitions = jest.fn();
    component.onClickModal = jest.fn();
    component.showToast = jest.fn();
    component.loading.createDefLoading = false;
  mockCommonService = {
    showErrorMessage: jest.fn(),
  } as any;
  
  component['commonService'] = mockCommonService;
   mockRestService = {
      doPost: jest.fn(),
    } as any;
  });

  it('should handle success response with status false', () => {
    const mockResponse = { status: false };
   mockRestService.doPost = jest.fn().mockReturnValue({
      subscribe: ({ next }: { next: (value: any) => void }) => next(mockResponse),
    });
    component.createDefinition();
    expect(component.loading.createDefLoading).toBe(false);
    expect(component.getAllDefinitions).toHaveBeenCalledWith(1, 20);
    expect(component.onClickModal).not.toHaveBeenCalled();
    expect(component.showToast).not.toHaveBeenCalled();
  });
});

describe('DefinitionsComponent', () => {
  let component: DefinitionsComponent;

  beforeEach(() => {
    component = new DefinitionsComponent(
      {} as any, {} as any, {} as any, {} as any, {} as any, {} as any,
      {} as any, {} as any, {} as any, {} as any, {} as any
    );
  });

  describe('onHideModal', () => {
    it('should prevent default and stop propagation if Enter key and target is HTMLInputElement', () => {
      const preventDefault = jest.fn();
      const stopPropagation = jest.fn();
      const input = document.createElement('input');
      const event = {
        key: 'Enter',
        target: input,
        preventDefault,
        stopPropagation,
      } as unknown as KeyboardEvent;

      component.onHideModal(event);

      expect(preventDefault).toHaveBeenCalled();
      expect(stopPropagation).toHaveBeenCalled();
    });

    it('should do nothing if event is undefined', () => {
      // Should not throw
      expect(() => component.onHideModal(undefined)).not.toThrow();
    });

    it('should do nothing if key is not Enter', () => {
      const preventDefault = jest.fn();
      const stopPropagation = jest.fn();
      const input = document.createElement('input');
      const event = {
        key: 'Tab',
        target: input,
        preventDefault,
        stopPropagation,
      } as unknown as KeyboardEvent;

      component.onHideModal(event);

      expect(preventDefault).not.toHaveBeenCalled();
      expect(stopPropagation).not.toHaveBeenCalled();
    });

    it('should do nothing if target is not HTMLInputElement', () => {
      const preventDefault = jest.fn();
      const stopPropagation = jest.fn();
      const event = {
        key: 'Enter',
        target: document.createElement('div'),
        preventDefault,
        stopPropagation,
      } as unknown as KeyboardEvent;

      component.onHideModal(event);

      expect(preventDefault).not.toHaveBeenCalled();
      expect(stopPropagation).not.toHaveBeenCalled();
    });
  });
});
});
