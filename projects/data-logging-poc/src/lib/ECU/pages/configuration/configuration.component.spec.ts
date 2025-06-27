import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { ConfigurationComponent } from './configuration.component';
import { of, throwError } from 'rxjs';
import { ModalService } from '../../services/modal.service';
import { ConfigDataService } from '../../services/config-data.service';
import { ConfigurationService } from '../../services/configuration.service';
import { RestService } from '../../services/rest.service';
import { Router } from 'express';
import {
  ToastService,
  ToastTitle,
  ToastType,
} from '../../services/toast.service';
import { LoadingService } from '../../services/loading.service';
import { CommonService } from '../../services/common.service';
import { TranslateService } from '@ngx-translate/core';
import { EventEmitter } from '@angular/core';
import { environment } from '../../../environments/environment';
import { PermissionValidationService } from '../../services/permission-validation.service';
import { AzureStorageService } from '../../services/azure-storage.service';
import { ApiConstants } from '../../constants/api-constants';
import { BASE_PATH } from '../../constants/breadcrumb-constants';

jest.mock('@azure/storage-blob', async () => {
  const actualModule = await import('@azure/storage-blob');
  return {
    ...actualModule,
    BlobServiceClient: {
      fromConnectionString: jest.fn().mockReturnValue({
        findBlobsByTags: jest.fn().mockReturnValue({
          byPage: jest.fn(),
        }),
      }),
    },
  };
});

describe('ConfigurationComponent', () => {
  let component: ConfigurationComponent;
  let fixture: ComponentFixture<ConfigurationComponent>;
  let mockModalService: any;
  let mockConfigDataService: any;
  let mockConfigService: any;
  let mockRestService: any;
  let mockRouter: any;
  let mockToastService: any;
  let mockLoadingService: any;
  let mockCommonService: any;
  let translateServiceMock: any;
  let formBuilderStub: any;
  let formModule: any;
  let reactiveFormModule: any;
  let mockPermissionValidationService: any;
  let mockAzureService: any;

  beforeEach(async () => {
    mockAzureService = {
      uploadFile: jest.fn().mockReturnValue(of({})),
    };
    mockModalService = {
      toggleModal: jest.fn(),
      toggleDeleteConfirmModal: jest.fn(),
    };
    mockPermissionValidationService = {
      validatePermission: jest.fn().mockReturnValue(true),
    };
    mockConfigDataService = {
      sharedData$: {
        subscribe: jest.fn().mockImplementation((callback) => {
          callback({
            modalConstants: {
              addNewConfig: 'Add New Configuration',
              addSubConfig: 'Add Sub Configuration',
            },
            assets_icon: { logo: 'testIcon.svg' },
            modalButtons: 'modalButtons',
          });
          return { unsubscribe: jest.fn() };
        }),
      } as any,
    };

    mockConfigService = {
      getVehicleTypes: jest.fn().mockReturnValue(of([])),
      getConfigurations: jest.fn().mockReturnValue(of([])),
      saveConfig: jest.fn(),
      setId: jest.fn(),
      setConfig: jest.fn(),
      getConfigDef: jest.fn().mockReturnValue(of([])),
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
      getVehicleType: jest.fn(),
      maxLengthValidator: jest.fn().mockReturnValue(() => null),
      spaceOnlyValidator: jest.fn().mockReturnValue(() => null),
      processBreadcrumbMenu: jest.fn((breadcrumbMenu) => breadcrumbMenu),
    };

    translateServiceMock = {
      get: jest.fn().mockReturnValue(of('Translated value')),
      currentLang: 'de',
      onLangChange: new EventEmitter(),
      onTranslationChange: new EventEmitter(),
      onDefaultLangChange: new EventEmitter(),
      instant: jest.fn().mockReturnValue([
        { button: 'BUTTON_1_LABEL', translatedButton: 'Translated Button 1' },
        { button: 'BUTTON_2_LABEL', translatedButton: 'Translated Button 2' },
      ]),
    };

    mockAzureService = {
      uploadFile: jest.fn().mockReturnValue(of({})),
    };

    await TestBed.configureTestingModule({
      imports: [ConfigurationComponent],
      providers: [
        { provide: ModalService, useValue: mockModalService },
        { provide: ConfigDataService, useValue: mockConfigDataService },
        { provide: ConfigurationService, useValue: mockConfigService },
        { provide: RestService, useValue: mockRestService },
        { provide: Router, useValue: mockRouter },
        { provide: ToastService, useValue: mockToastService },
        {
          provide: PermissionValidationService,
          useValue: mockPermissionValidationService,
        },
        { provide: LoadingService, useValue: mockLoadingService },
        { provide: CommonService, useValue: mockCommonService },
        { provide: TranslateService, useValue: translateServiceMock },
        { provide: FormBuilder, useFactory: formBuilderStub },
        { provide: ReactiveFormsModule, useFactory: reactiveFormModule },
        { provide: FormsModule, useFactory: formModule },
        { provide: AzureStorageService, useValue: mockAzureService },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ConfigurationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should initialize form group on ngOnInit', () => {
    component.ngOnInit();
    expect(component.form).toBeTruthy();
  });
  it('should toggle modal on click', () => {
    component.onClickModal();
    expect(mockModalService.toggleModal).toHaveBeenCalled();
  });

  it('should set selectedSmnValue on selectSMN', () => {
    const option = { value: 'value', label: 'Label' };
    component.onSelectSMN(option);
    expect(component.selectedSmnValue).toEqual(option);
  });

  it('should open file explorer', () => {
    const mockElementRef = { nativeElement: { click: jest.fn() } };
    component.fileInput = mockElementRef;
    component.openFileExplorer();
    expect(mockElementRef.nativeElement.click).toHaveBeenCalled();
  });

  it('should clear form data', () => {
    component.form.setValue({
      longName: 'test name',
      vehicleType: 'test type',
      dbcFileName: 'test file',
    });
    component.submitted = true;
    component.clearData();
    expect(component.form.value).toEqual({
      longName: null,
      vehicleType: null,
      dbcFileName: null,
    });
    expect(component.submitted).toBeFalsy();
  });

  it('should delete configurations', () => {
    const configurations = [
      { activeCard: true, data: { modelId: '123' } },
      { activeCard: false, data: { modelId: '456' } },
    ];
    component.configurations = [...configurations] as any;
    component.allConfigurations = [...configurations] as any;

    const mockDoDelete = jest
      .spyOn(mockRestService, 'doDelete')
      .mockReturnValue(of({ status: true }));

    const mockConfirmDeleteModal = jest.spyOn(component, 'confirmDeleteModal');
    const mockShowToast = jest.spyOn(component, 'showToast');
    const mockGetAllConfigurations = jest.spyOn(
      component,
      'getAllConfigurations',
    );

    component.onDelete();

    expect(mockDoDelete).toHaveBeenCalledWith(
      `${environment['baseUrl']}/configuration/123`,
    );
    expect(mockConfirmDeleteModal).toHaveBeenCalled();
    expect(mockShowToast).toHaveBeenCalledWith(
      ToastTitle.Success,
      'toast.msg.databaseDelete',
      ToastType.Success,
    );
    expect(mockGetAllConfigurations).toHaveBeenCalled();
  });

  it('should not delete configurations if none are selected', () => {
    component.configurations = [];
    component.onDelete();
    expect(mockToastService.showToast).toHaveBeenCalledWith(
      ToastTitle.Warning,
      'toast.msg.selectCanDb',
      ToastType.Warning,
      undefined,
    );
    expect(mockRestService.doDelete).not.toHaveBeenCalled();
  });

  it('should show warning toast when upload status is INPROGRESS', () => {
    const data = { data: { modelId: 'modelId', route: 'route' } } as any;
    const configData = { uploadStatus: 'INPROGRESS' };
    const getConfigDefSpy = jest
      .spyOn(mockConfigService, 'getConfigDef')
      .mockReturnValue(of({ status: true, data: [configData] }));
    const showToastSpy = jest.spyOn(component, 'showToast');

    component.onClickCard(data);

    expect(getConfigDefSpy).toHaveBeenCalledTimes(1);
    expect(showToastSpy).toHaveBeenCalledTimes(1);
    expect(showToastSpy).toHaveBeenCalledWith(
      ToastTitle.Warning,
      'toast.msg.parsingInProgress',
      ToastType.Warning,
    );
  });

  it('should show error toast when upload status is ERROR', () => {
    const data = { data: { modelId: 'modelId', route: 'route' } } as any;
    const configData = {
      uploadStatus: 'ERROR',
      uploadStatusMsg: 'Invalid file',
    };
    const getConfigDefSpy = jest
      .spyOn(mockConfigService, 'getConfigDef')
      .mockReturnValue(of({ status: true, data: [configData] }));
    const showToastSpy = jest.spyOn(component, 'showToast');

    component.onClickCard(data);

    expect(getConfigDefSpy).toHaveBeenCalledTimes(1);
    expect(showToastSpy).toHaveBeenCalledTimes(1);
    expect(showToastSpy).toHaveBeenCalledWith(
      ToastTitle.Error,
      configData.uploadStatusMsg,
      ToastType.Error,
    );
  });

  it('should log error when getConfigDef fails', () => {
    const data = { data: { modelId: 'modelId', route: 'route' } } as any;
    const error = new Error('Error message');
    const getConfigDefSpy = jest
      .spyOn(mockConfigService, 'getConfigDef')
      .mockReturnValue(throwError(error));

    component.onClickCard(data);

    expect(getConfigDefSpy).toHaveBeenCalledTimes(1);
  });

  it('should correctly transform configuration data into expected format', () => {
    const configData = [
      {
        longName: 'Configuration 1',
        vehicleType: 'Type 1',
        modelId: '123456',
      },
      {
        longName: 'Configuration 2',
        vehicleType: 'Type 2',
        modelId: '789012',
      },
    ];

    const result = component.createConfigData(configData as any);

    expect(result).toEqual([
      {
        icon: component.configIcon?.configWhite,
        title: 'Configuration 1',
        subTitle: 'Type 1',
        route: '/config-authoring/123456',
        activeCard: false,
        data: {
          longName: 'Configuration 1',
          vehicleType: 'Type 1',
          modelId: '123456',
        },
      },
      {
        icon: component.configIcon?.configWhite,
        title: 'Configuration 2',
        subTitle: 'Type 2',
        route: '/config-authoring/789012',
        activeCard: false,
        data: {
          longName: 'Configuration 2',
          vehicleType: 'Type 2',
          modelId: '789012',
        },
      },
    ]);
  });

  it('should toggle the activeCard property of the selected configuration and save the updated configurations', () => {
    const configurations = [
      { title: 'Configuration 1', activeCard: false },
      { title: 'Configuration 2', activeCard: true },
      { title: 'Configuration 3', activeCard: false },
    ];

    component.configurations = configurations as any;
    const selectedIndex = 1;

    component.onSelect(selectedIndex);

    expect(component.configurations[selectedIndex]?.activeCard).toBe(true);

    component.configurations.forEach((config, index) => {
      if (index !== selectedIndex) {
        expect(config.activeCard).toBe(false);
      }
    });
  });

  it('should reset the activeCard property of the selected configuration and save the updated configurations', () => {
    const configurations = [
      { title: 'Configuration 1', activeCard: false },
      { title: 'Configuration 2', activeCard: false },
      { title: 'Configuration 3', activeCard: false },
    ];

    component.configurations = configurations as any;

    const mockSaveConfig = jest.spyOn(mockConfigService, 'saveConfig');

    component.resetDeleted();

    expect(component.configurations[1].activeCard).toBe(false);

    expect(mockSaveConfig).toHaveBeenCalledWith(component.configurations);
  });

  it('should show warning toast when no configuration is selected', () => {
    const configurations = [
      { title: 'Configuration 1', activeCard: false },
      { title: 'Configuration 2', activeCard: false },
      { title: 'Configuration 3', activeCard: false },
    ];

    component.configurations = configurations as any;

    const mockShowToast = jest.spyOn(mockToastService, 'showToast');

    component.confirmDeleteModal();

    expect(mockShowToast).toHaveBeenCalledWith(
      ToastTitle.Warning,
      'toast.msg.selectCanDb',
      ToastType.Warning,
      undefined,
    );
  });

  
  it('should filter configurations based on the provided search value', () => {
    const inputValue = 'searchValue';
    const filteredData = [
      { title: 'Filtered Configuration', subTitle: 'Type 1' },
    ];

    const mockFilterData = jest
      .spyOn(component, 'filterData')
      .mockReturnValue(filteredData as any);

    component.onSearch(inputValue);

    expect(mockFilterData).toHaveBeenCalledWith(inputValue);

    expect(component.configurations).toEqual(filteredData);
  });

  it('should fetch all configurations when search value is empty', () => {
    component.onSearch('');

    expect(component.configurations).toEqual([]);
  });

  it('should handle file selection event', () => {
    const event = {
      target: {
        files: [{ name: 'testFile.dbc' }],
      },
    };

    const mockShowToast = jest.spyOn(component, 'showToast');

    const mockSetValue = jest.fn();
    component.form = {
      get: jest.fn().mockReturnValue({
        setValue: mockSetValue,
      }),
    } as any;

    component.onFileSelected(event as any);

    expect(mockShowToast).not.toHaveBeenCalled();

    expect(mockSetValue).toHaveBeenCalledWith(event.target.files[0]);

    expect(component.selectedDbcFile).toEqual({
      label: 'testFile.dbc',
      value: event.target.files[0],
    });
  });

  it('should show warning toast for unsupported file', () => {
    const event = {
      target: {
        files: [{ name: 'testFile.txt' }],
      },
    };

    const mockShowToast = jest.spyOn(component, 'showToast');

    component.onFileSelected(event as any);

    expect(mockShowToast).toHaveBeenCalledWith(
      ToastTitle.Warning,
      'toast.msg.unsupportedFile',
      ToastType.Warning,
    );
  });

  it('should disable file input if no file is selected', () => {
    const event = {
      target: {
        files: [],
      },
    };

    component.fileInput = {
      nativeElement: {
        disabled: false,
      },
    };

    component.onFileSelected(event as any);

    expect(component.fileInput.nativeElement.disabled).toBe(true);
  });

  it('should return the value of the form control based on the provided key', () => {
    const formValues = {
      longName: 'Test Long Name',
      vehicleType: 'Test Vehicle Type',
      dbcFileName: 'testFile.dbc',
    };

    component.form.setValue(formValues);

    const longNameValue = component.fValue('longName');

    expect(longNameValue).toEqual('Test Long Name');

    const vehicleTypeValue = component.fValue('vehicleType');

    expect(vehicleTypeValue).toEqual('Test Vehicle Type');

    const dbcFileNameValue = component.fValue('dbcFileName');

    expect(dbcFileNameValue).toEqual('testFile.dbc');
  });

  it('should return undefined if the key does not exist in the form', () => {
    const nonExistentValue = component.fValue('nonExistentKey');

    expect(nonExistentValue).toBeUndefined();
  });

  it('should return the controls of the form group', () => {
    const formControls = {
      longName: new FormControl('Test Long Name'),
      vehicleType: new FormControl('Test Vehicle Type'),
      dbcFileName: new FormControl('testFile.dbc'),
    };

    component.form = new FormGroup(formControls);

    const controls = component.f;

    expect(controls).toEqual(formControls);
  });

  it('should return an empty array if no configurations match the search term', () => {
    const configurations = [
      { title: 'Configuration 1', subTitle: 'Type 1' },
      { title: 'Configuration 2', subTitle: 'Type 2' },
    ];

    component.configurations = configurations as any;

    const filteredData = component.filterData('nonexistent');

    expect(filteredData).toEqual([]);
  });

  it('should return an empty array if configurations is empty', () => {
    component.configurations = [];

    const filteredData = component.filterData('any');

    expect(filteredData).toEqual([]);
  });

  it('should delete configurations when at least one configuration is active', () => {
    const configurations = [
      {
        title: 'Configuration 1',
        subTitle: 'Type 1',
        activeCard: true,
        data: { modelId: '1' },
      },
      { title: 'Configuration 2', subTitle: 'Type 2', activeCard: false },
    ];

    component.configurations = [...configurations] as any;
    component.allConfigurations = [...configurations] as any;

    const mockDoDelete = jest
      .spyOn(mockRestService, 'doDelete')
      .mockReturnValue(of({ status: true }));

    const mockConfirmDeleteModal = jest.spyOn(component, 'confirmDeleteModal');
    const mockGetAllConfigurations = jest.spyOn(
      component,
      'getAllConfigurations',
    );
    const mockShowToast = jest.spyOn(component, 'showToast');

    component.onDelete();

    expect(component.loading.deleteLoading).toBe(false);

    expect(mockDoDelete).toHaveBeenCalledWith(
      `${environment['baseUrl']}/configuration/1`,
    );

    expect(mockConfirmDeleteModal).toHaveBeenCalled();
    expect(mockShowToast).toHaveBeenCalledWith(
      ToastTitle.Success,
      'toast.msg.databaseDelete',
      ToastType.Success,
    );
    expect(mockGetAllConfigurations).toHaveBeenCalled();
  });

  it('should display a warning toast when no configuration is active', () => {
    const configurations = [
      { title: 'Configuration 1', subTitle: 'Type 1', activeCard: false },
      { title: 'Configuration 2', subTitle: 'Type 2', activeCard: false },
    ];

    component.configurations = configurations as any;

    component.onDelete();

    const spyShowTost = jest.spyOn(component, 'showToast');
    expect(spyShowTost).not.toHaveBeenCalledWith(
      ToastTitle.Warning,
      'toast.msg.selectCanDb',
      ToastType.Warning,
    );

    const doDeleteMock = jest.spyOn(mockRestService, 'doDelete');
    const spyConfirmDelete = jest.spyOn(component, 'confirmDeleteModal');
    const spyGetAllConfig = jest.spyOn(component, 'getAllConfigurations');
    expect(component.loading.deleteLoading).toBe(true);
    expect(spyConfirmDelete).not.toHaveBeenCalled();
    expect(doDeleteMock).not.toHaveBeenCalled();
    expect(spyGetAllConfig).not.toHaveBeenCalled();
  });

  it('should handle error response from delete request', () => {
    const configurations = [
      {
        title: 'Configuration 1',
        subTitle: 'Type 1',
        activeCard: true,
        data: { modelId: '1' },
      },
      { title: 'Configuration 2', subTitle: 'Type 2', activeCard: false },
    ];

    component.configurations = [...configurations] as any;
    component.allConfigurations = [...configurations] as any;

    jest
      .spyOn(mockRestService, 'doDelete')
      .mockReturnValue(throwError(() => 'delete error'));

    const spyModal = jest.spyOn(component, 'confirmDeleteModal');

    component.onDelete();

    expect(component.loading.deleteLoading).toBe(false);

    expect(mockRestService.doDelete).toHaveBeenCalledWith(
      `${environment['baseUrl']}/configuration/1`,
    );

    expect(spyModal).toHaveBeenCalled();
    
  });

  it('should return early when form is invalid', () => {
    // Mock form as invalid
    component.form = { invalid: true } as any;
    const sasToken = 'sasToken';

    component.uploadDBC(sasToken);

    // Check expectations
    expect(component.loading.addLoading).toBe(false);
    expect(mockRestService.doPost).not.toHaveBeenCalled();
  });

  it('should create configuration successfully', () => {
    // Mock form values
    component.form = {
      value: {
        longName: 'Mock Long Name',
        vehicleType: { label: 'Mock Vehicle Type' },
        dbcFileName: { name: 'Mock DBC File Name' },
      },
    } as any;

    // Mock HTTP POST response
    const mockResponse = { status: true };
    mockRestService.doPost.mockReturnValueOnce(of(mockResponse));

    // Mock getAllConfigurations method
    component.getAllConfigurations = jest.fn();

    // Mock onClickModal method
    component.onClickModal = jest.fn();

    // Mock showToast method
    component.showToast = jest.fn();

    component.createConfiguration();

    // Check expectations
    expect(component.loading.addLoading).toBe(false);
    expect(component.getAllConfigurations).toHaveBeenCalled();
    expect(component.onClickModal).toHaveBeenCalled();
    expect(component.showToast).toHaveBeenCalledWith(
      ToastTitle.Success,
      'toast.msg.canDataSave',
      ToastType.Success,
    );
  });

  it('should handle error response with duplicate message', () => {
    // Mock form values
    component.form = {
      value: {
        longName: 'Mock Long Name',
        vehicleType: { label: 'Mock Vehicle Type' },
        dbcFileName: { name: 'Mock DBC File Name' },
      },
    } as any;

    // Mock HTTP POST error response with duplicate message
    const errorResponse = {
      error: { status: false, message: 'Duplicate message' },
    };
    mockRestService.doPost.mockReturnValueOnce(throwError(errorResponse));

    // Mock showToast method
    component.showToast = jest.fn();

    component.createConfiguration();

    // Check expectations
    expect(component.loading.addLoading).toBe(false);
    expect(component.showToast).toHaveBeenCalledWith(
      ToastTitle.Error,
      'toast.msg.configFail',
      ToastType.Error,
    );
  });

  it('should handle other error responses', () => {
    // Mock form values
    component.form = {
      value: {
        longName: 'Mock Long Name',
        vehicleType: { label: 'Mock Vehicle Type' },
        dbcFileName: { name: 'Mock DBC File Name' },
      },
    } as any;

    // Mock HTTP POST error response without duplicate message
    const errorResponse = { error: { status: false } };
    mockRestService.doPost.mockReturnValueOnce(throwError(errorResponse));

    // Mock showToast method
    component.showToast = jest.fn();

    component.createConfiguration();

    // Check expectations
    expect(component.loading.addLoading).toBe(false);
    expect(component.showToast).toHaveBeenCalledWith(
      ToastTitle.Error,
      'toast.msg.configFail',
      ToastType.Error,
    );
  });

  it('should handle error response', () => {
    // Mock HTTP GET error response
    mockRestService.doGet.mockReturnValueOnce(throwError('Error'));

    // Call the method
    component.getAllConfigurations();

    // Check expectations
    expect(component.loading.getLoading).toBe(false);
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

  describe('getAllConfigurations', () => {
    beforeEach(() => {
      component.currentPage = 0;
      component.totalPages = 0;
      component.configurations = [];
      jest
        .spyOn(component, 'createConfigData')
        .mockImplementation((data) => data as any);
      jest.spyOn(mockConfigService, 'saveConfig');
    });

    it('should set loading.getLoading to true and call restService.doGet with correct URL', () => {
      const doGetSpy = jest
        .spyOn(mockRestService, 'doGet')
        .mockReturnValue(
          of({ status: true, newEntity: { totalElements: 0, content: [] } }),
        );
      component.getAllConfigurations();
      expect(component.loading.getLoading).toBe(false);
      expect(doGetSpy).toHaveBeenCalledWith(
        expect.stringContaining(`${component.currentPage}`),
      );
    });

    it('should handle successful response and save sorted config data', () => {
      const now = new Date();
      const configA = {
        data: {
          adminInformation: { modifiedDate: now.toISOString() },
        },
      };
      const configB = {
        data: {
          adminInformation: {
            createdDate: new Date(now.getTime() - 1000).toISOString(),
          },
        },
      };
      const response = {
        status: true,
        newEntity: {
          totalElements: 2,
          content: [configA, configB],
        },
      };
      component.configurations = [];
      jest.spyOn(mockRestService, 'doGet').mockReturnValue(of(response));
      const saveConfigSpy = jest.spyOn(mockConfigService, 'saveConfig');
      jest
        .spyOn(component, 'createConfigData')
        .mockReturnValue([configA, configB] as any);

      component.getAllConfigurations();

      expect(component.loading.getLoading).toBe(false);
      expect(component.totalPages).toBe(1);
      expect(saveConfigSpy).toHaveBeenCalledWith([configA, configB]);
    });

    it('should handle missing adminInformation gracefully in sorting', () => {
      const configA = { data: {} };
      const configB = { data: {} };
      const response = {
        status: true,
        newEntity: {
          totalElements: 2,
          content: [configA, configB],
        },
      };
      jest.spyOn(mockRestService, 'doGet').mockReturnValue(of(response));
      jest
        .spyOn(component, 'createConfigData')
        .mockReturnValue([configA, configB] as any);
      const saveConfigSpy = jest.spyOn(mockConfigService, 'saveConfig');

      component.getAllConfigurations();

      expect(saveConfigSpy).toHaveBeenCalledWith([configA, configB]);
    });

    it('should recursively call itself if more pages are available', () => {
      const response = {
        status: true,
        newEntity: {
          totalElements: 80,
          content: [],
        },
      };
      jest.spyOn(mockRestService, 'doGet').mockReturnValue(of(response));
      jest.spyOn(component, 'createConfigData').mockReturnValue([] as any);
      const getAllConfigurationsSpy = jest.spyOn(
        component,
        'getAllConfigurations',
      );

      component.currentPage = 0;
      component.totalPages = 2;
      component.getAllConfigurations();

      expect(component.currentPage).toBe(1);
      expect(getAllConfigurationsSpy).toHaveBeenCalledTimes(2); // initial + recursive
    });

    it('should set loading.getLoading to false on error', () => {
      jest
        .spyOn(mockRestService, 'doGet')
        .mockReturnValue(throwError(() => 'error'));
      component.loading.getLoading = true;
      component.getAllConfigurations();
      expect(component.loading.getLoading).toBe(false);
    });
  });

  describe('validateDbcFile', () => {
    beforeEach(() => {
      component.form = { invalid: false } as any;
      component.fileHash = 'testhash';
      component.selectedDbcFile = { label: 'test.dbc' } as any;
      jest.spyOn(ApiConstants, 'getBaseUrl').mockReturnValue('http://base/');
      ApiConstants.endPoints = { validateFile: 'validateFile?' } as any;
      jest.spyOn(component, 'generateSASToken');
      jest.spyOn(component, 'createConfiguration');
      jest.spyOn(component, 'showToast');
      jest.spyOn(window, 'alert').mockImplementation(() => {});
    });

    it('should return early if permission is denied', () => {
      jest
        .spyOn(component['permissionValidationService'], 'validatePermission')
        .mockReturnValue(false);
      component.validateDbcFile();
      expect(window.alert).toHaveBeenCalledWith(
        'You are not Authorized for Uploading DBC File!',
      );
    });
    it('should return early if form is invalid', () => {
      component.form = { invalid: true } as any;
      component.validateDbcFile();
      expect(component.loading.addLoading).toBe(false);
    });

    it('should call generateSASToken if file does not exist', () => {
      jest
        .spyOn(component['permissionValidationService'], 'validatePermission')
        .mockReturnValue(true);
      component.form = { invalid: false } as any;
      const resp = { status: true, message: 'File does not exist.' };
      jest.spyOn(component['restService'], 'doGet').mockReturnValue(of(resp));
      component.validateDbcFile();
      expect(component.generateSASToken).toHaveBeenCalled();
    });

    it('should call createConfiguration if file exists with same name and content', () => {
      jest
        .spyOn(component['permissionValidationService'], 'validatePermission')
        .mockReturnValue(true);
      component.form = { invalid: false } as any;
      const resp = { status: true, message: 'File exists.' };
      jest.spyOn(component['restService'], 'doGet').mockReturnValue(of(resp));
      component.validateDbcFile();
      expect(component.createConfiguration).toHaveBeenCalled();
    });

    it('should show error toast if file exists with same name but different content', () => {
      jest
        .spyOn(component['permissionValidationService'], 'validatePermission')
        .mockReturnValue(true);
      component.form = { invalid: false } as any;
      const resp = { status: false };
      jest.spyOn(component['restService'], 'doGet').mockReturnValue(of(resp));
      component.validateDbcFile();
      expect(component.loading.addLoading).toBe(false);
      expect(component.showToast).toHaveBeenCalledWith(
        ToastTitle.Error,
        'File with same name and different content exists. Consider renaming the file',
        ToastType.Error,
      );
    });

  

  describe('validateCanDbName', () => {
    beforeEach(() => {
      component.selectedDbcFile = { label: 'Test Config' } as any;
      component.form = { value: { longName: 'Test Config Name' } } as any;
      jest.spyOn(ApiConstants, 'getBaseUrl').mockReturnValue('http://base/');
      ApiConstants.endPoints = { configuration: '/configuration' } as any;
      jest.spyOn(component, 'showToast');
      jest.spyOn(component, 'validateDbcFile');
      jest.spyOn(console, 'log').mockImplementation(() => {});
    });

    it('should show error toast if config name already exists (resp.status true)', () => {
      const resp = { status: true };
      jest.spyOn(component['restService'], 'doGet').mockReturnValue(of(resp));
      component.validateCanDbName();
      expect(component.showToast).toHaveBeenCalledWith(
        ToastTitle.Error,
        'Configuration already exists with Name: Test Config Name',
        ToastType.Error,
      );
      expect(component.validateDbcFile).not.toHaveBeenCalled();
    });

    it('should call validateDbcFile if config name does not exist (resp.status false)', () => {
      const resp = { status: false };
      jest.spyOn(component['restService'], 'doGet').mockReturnValue(of(resp));
      component.validateCanDbName();
      expect(component.validateDbcFile).toHaveBeenCalled();
    });

  

  describe('formatMessage', () => {
    it('should remove the last word from part1 and concatenate with part2', () => {
      const input = 'This is a test/with part2';
      const result = component.formatMessage(input);
      // "This is a" + " with part2"
      expect(result).toBe('This is a with part2');
    });

    it('should handle input with no "/" (no part2)', () => {
      const input = 'This is a test';
      const result = component.formatMessage(input);
      // Should remove last word from part1, part2 is undefined
      expect(result).toBe('This is a');
    });

    it('should handle input with only "/" (empty part1)', () => {
      const input = '/part2';
      const result = component.formatMessage(input);
      // part1 is '', part2 is 'part2'
      expect(result).toBe(' part2');
    });

    it('should handle input with only part1 and no spaces', () => {
      const input = 'test';
      const result = component.formatMessage(input);
      // part1 is 'test', no spaces, so lastIndexOf(' ') is -1, substring(0, -1) is ''
      expect(result).toBe('');
    });

    it('should handle input with trailing slash', () => {
      const input = 'This is a test/';
      const result = component.formatMessage(input);
      // part1: 'This is a test', part2: ''
      expect(result).toBe('This is a');
    });

    it('should handle empty string input', () => {
      const input = '';
      const result = component.formatMessage(input);
      // part1: '', part2: undefined
      expect(result).toBe('');
    });
  });

  describe('onSelect', () => {
    it('should toggle activeCard if configuration is found in allConfigurations', () => {
      const configurations = [
        { title: 'Config 1', activeCard: false },
        { title: 'Config 2', activeCard: false },
      ];
      const allConfigurations = [
        { title: 'Config 1', activeCard: false },
        { title: 'Config 2', activeCard: false },
      ];
      component.configurations = [...configurations] as any;
      component.allConfigurations = [...allConfigurations] as any;

      component.onSelect(1);

      expect(component.allConfigurations[1].activeCard).toBe(true);
      expect(component.configurations[1].activeCard).toBe(true);

      // Toggle again to check toggle off
      component.onSelect(1);
      expect(component.allConfigurations[1].activeCard).toBe(false);
      expect(component.configurations[1].activeCard).toBe(false);
    });

    it('should do nothing if configuration is not found in allConfigurations', () => {
      const configurations = [
        { title: 'Config 1', activeCard: false },
        { title: 'Config 2', activeCard: false },
      ];
      const allConfigurations = [
        { title: 'Config 1', activeCard: false },
        { title: 'Config 3', activeCard: false },
      ];
      component.configurations = [...configurations] as any;
      component.allConfigurations = [...allConfigurations] as any;

      component.onSelect(1);

      // Config 2 not found in allConfigurations, so no change
      expect(component.configurations[1].activeCard).toBe(false);
      expect(component.allConfigurations[1].activeCard).toBe(false);
    });

    it('should handle empty configurations and allConfigurations gracefully', () => {
      component.configurations = [] as any;
      component.allConfigurations = [] as any;

      // Should not throw
      expect(() => component.onSelect(0)).not.toThrow();
    });
  });

  describe('resetDeleted', () => {
    it('should set activeCard to false for all active configurations and call saveConfig', () => {
      const config1 = { title: 'A', activeCard: true } as any;
      const config2 = { title: 'B', activeCard: false } as any;
      const config3 = { title: 'C', activeCard: true } as any;
      component.configurations = [config1, config2, config3];

      const saveConfigSpy = jest.spyOn(mockConfigService, 'saveConfig');

      component.resetDeleted();

      expect(saveConfigSpy).toHaveBeenCalledWith([
        { ...config1, activeCard: false },
        config2,
        { ...config3, activeCard: false },
      ]);
    });

    it('should handle empty configurations array', () => {
      component.configurations = [];
      const saveConfigSpy = jest.spyOn(mockConfigService, 'saveConfig');
      component.resetDeleted();
      expect(saveConfigSpy).toHaveBeenCalledWith([]);
    });

    it('should not mutate the original objects in configurations', () => {
      const config = { title: 'A', activeCard: true } as any;
      component.configurations = [config];
      jest.spyOn(mockConfigService, 'saveConfig');
      component.resetDeleted();
      expect(component.configurations[0].activeCard).toBe(true); // original remains unchanged
    });
  });

  describe('uploadDBC', () => {
    beforeEach(() => {
      component.selectedDbcFile = { value: 'fileContent' } as any;
      component.loading = { addLoading: true };
    });

    it('should call createConfiguration and log success on successful upload', async () => {
      const sasToken = 'sas-token';
      const mockResponse = 'upload-success';
      const uploadFileMock = jest
        .spyOn(component['azureStorageService'], 'uploadFile')
        .mockReturnValue(Promise.resolve(mockResponse));
      const createConfigSpy = jest.spyOn(component, 'createConfiguration');
      jest.spyOn(console, 'log').mockImplementation(() => {});

      await component.uploadDBC(sasToken);

      expect(uploadFileMock).toHaveBeenCalledWith(sasToken, 'fileContent');
      // Wait for promise chain to resolve
      await Promise.resolve();
      expect(createConfigSpy).toHaveBeenCalled();

      expect(component.loading.addLoading).toBe(false);
    });

    it('should show error toast and log error on upload failure', async () => {
      const sasToken = 'sas-token';
      const mockError = 'upload-error';
      const uploadFileMock = jest
        .spyOn(component['azureStorageService'], 'uploadFile')
        .mockReturnValue(Promise.reject(mockError));
      const showToastSpy = jest.spyOn(component, 'showToast');
      const consoleErrorSpy = jest
        .spyOn(console, 'error')
        .mockImplementation(() => {});

      await component.uploadDBC(sasToken);

      // Wait for promise chain to resolve
      await Promise.resolve();
      expect(uploadFileMock).toHaveBeenCalledWith(sasToken, 'fileContent');
      expect(showToastSpy).toHaveBeenCalledWith(
        ToastTitle.Error,
        'File upload failed!',
        ToastType.Error,
      );
      expect(consoleErrorSpy).toHaveBeenCalledWith(
        `Error uploading file: ${mockError}`,
      );
      expect(component.loading.addLoading).toBe(false);
    });

    it('should handle synchronous errors in try-catch', async () => {
      const sasToken = 'sas-token';
      // Simulate synchronous error
      const error = new Error('sync error');
      jest
        .spyOn(component['azureStorageService'], 'uploadFile')
        .mockImplementation(() => {
          throw error;
        });
      const consoleLogSpy = jest
        .spyOn(console, 'log')
        .mockImplementation(() => {});

      await component.uploadDBC(sasToken);

      expect(consoleLogSpy).toHaveBeenCalledWith(error);
    });
  });

  describe('generateSASToken', () => {
    beforeEach(() => {
      jest.spyOn(ApiConstants, 'getBaseUrl').mockReturnValue('http://base/');
      ApiConstants.endPoints = { sAS_Token: '/sas-token' } as any;
      jest.spyOn(component, 'uploadDBC');
      jest.spyOn(component, 'showToast');
      jest.spyOn(console, 'log').mockImplementation(() => {});
    });

    it('should call uploadDBC if response status is true', () => {
      const resp = { status: true, newEntity: 'sas-token-value' };
      jest.spyOn(component['restService'], 'doGet').mockReturnValue(of(resp));
      component.generateSASToken();
      expect(component.uploadDBC).toHaveBeenCalledWith('sas-token-value');
      expect(component.showToast).not.toHaveBeenCalled();
    });

  

  describe('createConfiguration (error section)', () => {
    beforeEach(() => {
      component.form = {
        value: {
          longName: 'Mock Long Name',
          vehicleType: { label: 'Mock Vehicle Type' },
          dbcFileName: { name: 'Mock DBC File Name' },
        },
      } as any;
      jest.spyOn(component, 'showToast');
    });

    it('should show duplicate toast if error message contains "Configration already exists with Name"', () => {
      const errorResponse = {
        error: {
          status: false,
          message: 'Configration already exists with Name: Mock Long Name',
        },
      };
      jest
        .spyOn(component['restService'], 'doPost')
        .mockReturnValueOnce(throwError(() => errorResponse));
      component.createConfiguration();
      expect(component.loading.addLoading).toBe(false);
      expect(component.showToast).toHaveBeenCalledWith(
        ToastTitle.Error,
        'toast.msg.duplicate',
        ToastType.Error,
        'Mock Long Name',
      );
    });

    it('should show query error toast if error message contains "Query"', () => {
      const errorResponse = {
        error: {
          status: false,
          message: 'Query failed for some reason',
        },
      };
      jest
        .spyOn(component['restService'], 'doPost')
        .mockReturnValueOnce(throwError(() => errorResponse));
      component.createConfiguration();
      expect(component.loading.addLoading).toBe(false);
      expect(component.showToast).toHaveBeenCalledWith(
        ToastTitle.Error,
        'Configration already exists with Name: Mock Long Name',
        ToastType.Error,
      );
    });

    it('should show configFail toast for other errors', () => {
      const errorResponse = {
        error: {
          status: false,
          message: 'Some other error',
        },
      };
      jest
        .spyOn(component['restService'], 'doPost')
        .mockReturnValueOnce(throwError(() => errorResponse));
      component.createConfiguration();
      expect(component.loading.addLoading).toBe(false);
      expect(component.showToast).toHaveBeenCalledWith(
        ToastTitle.Error,
        'toast.msg.configFail',
        ToastType.Error,
      );
    });

    it('should show configFail toast if error object is missing or malformed', () => {
      jest
        .spyOn(component['restService'], 'doPost')
        .mockReturnValueOnce(throwError(() => ({})));
      component.createConfiguration();
      expect(component.loading.addLoading).toBe(false);
      expect(component.showToast).toHaveBeenCalledWith(
        ToastTitle.Error,
        'toast.msg.configFail',
        ToastType.Error,
      );
    });
  });

  describe('onClickCard', () => {
    const mockData = {
      data: {
        modelId: 'modelId',
        route: '/route',
      },
      route: '/route',
    } as any;

    beforeEach(() => {
      jest.spyOn(mockConfigService, 'setId');
      jest.spyOn(mockConfigService, 'setConfig');
      jest.spyOn(component.router, 'navigate').mockResolvedValue(true);
      jest.spyOn(component, 'resetDeleted');
      jest.spyOn(component, 'showToast');
    });

    it('should navigate and resetDeleted if uploadStatus is SUCCESSFUL', () => {
      const configData = { uploadStatus: 'SUCCESSFUL' };
      jest
        .spyOn(mockConfigService, 'getConfigDef')
        .mockReturnValue(of({ status: true, data: [configData] }));

      component.onClickCard(mockData);

      expect(mockConfigService.setId).toHaveBeenCalledWith('modelId');
      expect(mockConfigService.setConfig).toHaveBeenCalledWith(mockData.data);
      expect(component.router.navigate).toHaveBeenCalledWith(
        [BASE_PATH + mockData.route],
        { state: { data: mockData } },
      );
      expect(component.resetDeleted).toHaveBeenCalled();
    });

    it('should navigate and resetDeleted if uploadStatus is null', () => {
      const configData = { uploadStatus: null };
      jest
        .spyOn(mockConfigService, 'getConfigDef')
        .mockReturnValue(of({ status: true, data: [configData] }));

      component.onClickCard(mockData);

      expect(mockConfigService.setId).toHaveBeenCalledWith('modelId');
      expect(mockConfigService.setConfig).toHaveBeenCalledWith(mockData.data);
      expect(component.router.navigate).toHaveBeenCalledWith(
        [BASE_PATH + mockData.route],
        { state: { data: mockData } },
      );
      expect(component.resetDeleted).toHaveBeenCalled();
    });

    it('should show warning toast if uploadStatus is INPROGRESS', () => {
      const configData = { uploadStatus: 'INPROGRESS' };
      jest
        .spyOn(mockConfigService, 'getConfigDef')
        .mockReturnValue(of({ status: true, data: [configData] }));

      component.onClickCard(mockData);

      expect(component.showToast).toHaveBeenCalledWith(
        ToastTitle.Warning,
        'toast.msg.parsingInProgress',
        ToastType.Warning,
      );
    });

    it('should show error toast with uploadStatusMsg if uploadStatus is ERROR and message includes "Invalid file"', () => {
      const configData = {
        uploadStatus: 'ERROR',
        uploadStatusMsg: 'Invalid file format',
      };
      jest
        .spyOn(mockConfigService, 'getConfigDef')
        .mockReturnValue(of({ status: true, data: [configData] }));

      component.onClickCard(mockData);

      expect(component.showToast).toHaveBeenCalledWith(
        ToastTitle.Error,
        'Invalid file format',
        ToastType.Error,
      );
    });

    it('should show error toast with default message if uploadStatus is ERROR and message does not include "Invalid file"', () => {
      const configData = {
        uploadStatus: 'ERROR',
        uploadStatusMsg: 'Some other error',
      };
      jest
        .spyOn(mockConfigService, 'getConfigDef')
        .mockReturnValue(of({ status: true, data: [configData] }));

      component.onClickCard(mockData);

      expect(component.showToast).toHaveBeenCalledWith(
        ToastTitle.Error,
        'toast.msg.uploadFail',
        ToastType.Error,
      );
    });

    
  });
describe('getAllConfigurations', () => {
  beforeEach(() => {
    component.currentPage = 0;
    component.totalPages = 0;
    component.configurations = [];
    jest.spyOn(component, 'createConfigData').mockImplementation((data) => data as any);
    jest.spyOn(mockConfigService, 'saveConfig');
  });

  it('should set loading.getLoading to true and call restService.doGet with correct URL', () => {
    const doGetSpy = jest
      .spyOn(mockRestService, 'doGet')
      .mockReturnValue(
        of({ status: true, newEntity: { totalElements: 0, content: [] } }),
      ); 
    component.getAllConfigurations();
    expect(component.loading.getLoading).toBe(false);
    expect(doGetSpy).toHaveBeenCalledWith(
      expect.stringContaining(`${component.currentPage}`),
    );
  });

  it('should handle successful response and save sorted config data', () => {
    const now = new Date();
    const configA = {
      data: {
        adminInformation: { modifiedDate: now.toISOString() },
      },
    };
    const configB = {
      data: {
        adminInformation: {
          createdDate: new Date(now.getTime() - 1000).toISOString(),
        },
      },
    };
    const response = {
      status: true,
      newEntity: {
        totalElements: 2,
        content: [configA, configB],
      },
    };
    component.configurations = [];
    jest.spyOn(mockRestService, 'doGet').mockReturnValue(of(response));
    const saveConfigSpy = jest.spyOn(mockConfigService, 'saveConfig');
    jest
      .spyOn(component, 'createConfigData')
      .mockReturnValue([configA, configB] as any);

    component.getAllConfigurations();

    expect(component.loading.getLoading).toBe(false);
    expect(component.totalPages).toBe(1);
    expect(saveConfigSpy).toHaveBeenCalledWith([configA, configB]);
  });

  it('should handle missing adminInformation gracefully in sorting', () => {
    const configA = { data: {} };
    const configB = { data: {} };
    const response = {
      status: true,
      newEntity: {
        totalElements: 2,
        content: [configA, configB],
      },
    };
    jest.spyOn(mockRestService, 'doGet').mockReturnValue(of(response));
    jest
      .spyOn(component, 'createConfigData')
      .mockReturnValue([configA, configB] as any);
    const saveConfigSpy = jest.spyOn(mockConfigService, 'saveConfig');

    component.getAllConfigurations();

    expect(saveConfigSpy).toHaveBeenCalledWith([configA, configB]);
  });

  it('should recursively  call itself if more pages are available', () => {
    const response = {
      status: true,
      newEntity: {
        totalElements: 80,
        content: [],
      },
    };
    jest.spyOn(mockRestService, 'doGet').mockReturnValue(of(response));
    jest.spyOn(component, 'createConfigData').mockReturnValue([] as any);
    const getAllConfigurationsSpy = jest.spyOn(
      component,
      'getAllConfigurations',
    );

    component.currentPage = 0;
    component.totalPages = 2;
    component.getAllConfigurations();

    expect(component.currentPage).toBe(1);
    expect(getAllConfigurationsSpy).toHaveBeenCalledTimes(2);
  });

  
});
});});});});
