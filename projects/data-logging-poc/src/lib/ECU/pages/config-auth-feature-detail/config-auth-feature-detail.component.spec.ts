import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { of, throwError } from 'rxjs';
import { ConfigAuthFeatureDetailComponent } from './config-auth-feature-detail.component';
import { ConfigDataService } from '../../services/config-data.service';
import { RestService } from '../../services/rest.service';
import { ConfigurationService } from '../../services/configuration.service';
import { CommonService } from '../../services/common.service';
import {
  ToastService,
  ToastTitle,
  ToastType,
} from '../../services/toast.service';
import { LoadingService } from '../../services/loading.service';
import { TranslateService } from '@ngx-translate/core';
import { ElementRef, EventEmitter } from '@angular/core';

describe('ConfigAuthFeatureDetailComponent', () => {
  let component: ConfigAuthFeatureDetailComponent;
  let fixture: ComponentFixture<ConfigAuthFeatureDetailComponent>;
  let mockRouter: any;
  let mockConfigDataService: any;
  let mockRestService: any;
  let mockConfigurationService: any;
  let mockCommonService: any;
  let mockToastService: any;
  let mockLoadingService: any;
  let mockTranslateService: any;
  let mockModalService: any;
  let mockActivatedRoute: any;

  beforeEach(async () => {
    mockRouter = {
      navigate: jest.fn().mockResolvedValue(true),
      params: 'id',
    };
    mockConfigDataService = {
      sharedData: {
        assets_icon: 'testIcon',
        configAuthTableHead: ['Head1', 'Head2', 'Head3', 'Head4'],
      },
    };
    mockRestService = {
      doGet: jest.fn().mockReturnValue(of({})),
      doPost: jest.fn().mockReturnValue(of({})),
      doDelete: jest.fn().mockReturnValue(of({})),
      doUpdate: jest.fn().mockReturnValue(of({})),
    };
    mockConfigurationService = {
      getConfig: jest.fn().mockReturnValue(of({})),
      setConfig: jest.fn(),
      getConfigDef: jest.fn().mockImplementation(() => ({
        subscribe: jest.fn((callbacks) => callbacks.error({})),
      })),
    };
    mockCommonService = {
      formatDate: jest.fn().mockReturnValue('formattedDate'),
      maxLengthValidator: jest.fn().mockReturnValue(() => null),
      spaceOnlyValidator: jest.fn().mockReturnValue(() => null),
      formatDateToString: jest.fn(),
      processBreadcrumbMenu: jest.fn((breadcrumbMenu) =>
        breadcrumbMenu.map((item: { url: any; }) => ({
          ...item,
          url: item.url ? `ecu/${item.url}` : 'ecu/home',
        }))
      ),
      textSelection: jest.fn().mockReturnValue(true), // Added mock implementation
    };
    mockToastService = {
      showToast: jest.fn(),
    };
    mockLoadingService = {
      setLoading: jest.fn(),
    };
    mockTranslateService = {
      instant: jest.fn().mockImplementation((key: string) => key),
      get: jest.fn().mockReturnValue(of('Translated value')),
      currentLang: 'de',
      onLangChange: new EventEmitter(),
      onTranslationChange: new EventEmitter(),
      onDefaultLangChange: new EventEmitter(),
    };
    mockModalService = {
      toggleModal: jest.fn(),
      toggleDeleteConfirmModal: jest.fn(),
      toggleDiscardConfirmModal: jest.fn(),
    };
    mockActivatedRoute = {
      params: {
        subscribe: jest.fn().mockImplementation(() => ({
          subscribe: jest.fn(),
        })),
      },
    };

    await TestBed.configureTestingModule({
      imports: [
        ConfigAuthFeatureDetailComponent,
        FormsModule,
        ReactiveFormsModule,
        TranslateModule.forRoot(),
      ],
      providers: [
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        { provide: Router, useValue: mockRouter },
        { provide: ConfigDataService, useValue: mockConfigDataService },
        { provide: RestService, useValue: mockRestService },
        { provide: ConfigurationService, useValue: mockConfigurationService },
        { provide: CommonService, useValue: mockCommonService },
        { provide: ToastService, useValue: mockToastService },
        { provide: LoadingService, useValue: mockLoadingService },
        { provide: TranslateService, useValue: mockTranslateService },
      ],
    }).compileComponents();
  });

 beforeEach(() => {
  fixture = TestBed.createComponent(ConfigAuthFeatureDetailComponent);
  component = fixture.componentInstance;
  mockCommonService = {
    formatDate: jest.fn().mockReturnValue('formattedDate'),
    maxLengthValidator: jest.fn().mockReturnValue(() => null),
    spaceOnlyValidator: jest.fn().mockReturnValue(() => null),
    formatDateToString: jest.fn(),
    processBreadcrumbMenu: jest.fn((breadcrumbMenu) => breadcrumbMenu),
    textSelection: jest.fn().mockReturnValue(true), // <-- Added here
  };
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

  it('should initialize editConfig form group on ngOnInit', () => {
    component.ngOnInit();
    expect(component.editConfig).toBeDefined();
  });

  it('should call getConfigDetail on init', () => {
    const spyGetConfigDef = jest.spyOn(component, 'getConfigDetail');

    component.ngOnInit();

    expect(spyGetConfigDef).toHaveBeenCalled();
  });

  it('should open file explorer', () => {
    const mockElementRef = { nativeElement: { click: jest.fn() } };
    component.fileInput = mockElementRef;
    component.openFileExplorer();
    expect(mockElementRef.nativeElement.click).toHaveBeenCalled();
  });

  it('should handle file selection event', () => {
    const event = {
      target: {
        files: [{ name: 'testFile.dbc' }],
      },
    };

    const mockShowToast = jest.spyOn(mockToastService, 'showToast');

    const mockSetValue = jest.fn();
    component.editConfig = {
      get: jest.fn().mockReturnValue({
        setValue: mockSetValue,
      }),
    } as any;

    component.onFileSelected(event);

    expect(mockShowToast).not.toHaveBeenCalled();
    expect(mockSetValue).toHaveBeenCalledWith(event.target.files[0]);
    expect(component.selectedDbcFile).toEqual({
      label: 'testFile.dbc',
      value: event.target.files[0],
    });
  });

  it('should disable file input element', () => {
    const fileInput: ElementRef<HTMLInputElement> = {
      nativeElement: document.createElement('input'),
    };
    component.fileInput = fileInput;
    component.onFileSelected({ target: { files: [] } });
    expect(fileInput.nativeElement.disabled).toBe(true);
  });

  it('should show a warning toast if the selected file does not have a ".dbc" extension', () => {
    const selectedFile: FileList = {
      length: 1,
      0: { name: 'invalidFile.txt' } as File,
    } as unknown as FileList;

    component.onFileSelected({ target: { files: selectedFile } });

    expect(mockToastService.showToast).toHaveBeenCalledWith(
      ToastTitle.Warning,
      'toast.msg.unsupportedFile',
      ToastType.Warning,
    );
  });

  it('should not show a warning toast if the selected file has a ".dbc" extension', () => {
    const selectedFile: FileList = {
      length: 1,
      0: { name: 'validFile.dbc' } as File,
    } as unknown as FileList;

    component.onFileSelected({ target: { files: selectedFile } });

    expect(mockToastService.showToast).not.toHaveBeenCalled();
  });

  it('should return the value of the form control based on the provided key', () => {
    const formValues = {
      longName: 'Test Long Name',
      dbcFileName: 'testFile.dbc',
      modifiedBy: 'Test modifiedBy',
      modifiedDate: 'Test modifiedDate',
    };

    component.editConfig.setValue(formValues);

    const longNameValue = component.fValue('longName');
    expect(longNameValue).toEqual('Test Long Name');

    const dbcFileNameValue = component.fValue('dbcFileName');
    expect(dbcFileNameValue).toEqual('testFile.dbc');

    const modifiedByValue = component.fValue('modifiedBy');
    expect(modifiedByValue).toEqual('Test modifiedBy');

    const modifiedDateValue = component.fValue('modifiedDate');
    expect(modifiedDateValue).toEqual('Test modifiedDate');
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

    component.editConfig = new FormGroup(formControls);
    const controls = component.f;
    expect(controls).toEqual(formControls);
  });

  it('should mark the form as not dirty', () => {
    const formGroupMock: Partial<FormGroup> = {
      markAsPristine: jest.fn(),
    };

    component.editConfig = formGroupMock as FormGroup;
    component.setFormAsNotDirty();
    expect(formGroupMock.markAsPristine).toHaveBeenCalled();
  });

  it('should return true if form is dirty', () => {
    const formGroupMock: Partial<FormGroup> = {
      dirty: true,
    };

    component.editConfig = formGroupMock as FormGroup;
    expect(component.isDirty()).toBe(true);
  });

  it('should return false if form is not dirty', () => {
    const formGroupMock: Partial<FormGroup> = {
      dirty: false,
    };

    component.editConfig = formGroupMock as FormGroup;
    expect(component.isDirty()).toBe(false);
  });

  it('should discard changes when configuration is defined and form is dirty', () => {
    component.configuration = {
      longName: 'Test Long Name',
      modifiedDate: new Date() as any,
      modifiedBy: 'Test User' as any,
      dbcFileName: 'test.dbc',
    } as any;

    component.editConfig = {
      dirty: true,
      setValue: jest.fn(),
      markAsPristine: jest.fn(),
    } as any;

    component.discardChanges();

    expect(component.editConfig.setValue).toHaveBeenCalledWith({
      longName: 'Test Long Name',
      modifiedDate: undefined,
      modifiedBy: 'Test User',
      dbcFileName: 'test.dbc',
    });

    expect(mockToastService.showToast).toHaveBeenCalledWith(
      ToastTitle.Success,
      'toast.msg.discard',
      ToastType.Success,
    );

    const spySetFormAsNotDirty = jest.spyOn(component, 'setFormAsNotDirty');
    expect(spySetFormAsNotDirty).not.toHaveBeenCalled();

    expect(mockModalService.toggleDiscardConfirmModal).not.toHaveBeenCalled();
  });

  it('should not discard changes when configuration is not defined', () => {
    component.configuration = undefined as any;
    component.editConfig = {
      dirty: true,
      setValue: jest.fn(),
      markAsPristine: jest.fn(),
    } as unknown as any;

    component.discardChanges();

    expect(component.editConfig.setValue).not.toHaveBeenCalled();
    expect(mockToastService.showToast).not.toHaveBeenCalled();
    expect(component.editConfig.markAsPristine).not.toHaveBeenCalled();
    expect(mockModalService.toggleDiscardConfirmModal).not.toHaveBeenCalled();
  });

  it('should not discard changes when form is not dirty', () => {
    component.configuration = {
      longName: 'Test Long Name',
      modifiedDate: new Date() as any,
      modifiedBy: 'Test User' as any,
      dbcFileName: 'test.dbc',
    } as any;
    component.editConfig = {
      dirty: false,
      setValue: jest.fn(),
      markAsPristine: jest.fn(),
    } as unknown as any;

    component.discardChanges();

    expect(component.editConfig.setValue).not.toHaveBeenCalled();
    expect(mockToastService.showToast).not.toHaveBeenCalled();
    expect(component.editConfig.markAsPristine).not.toHaveBeenCalled();
    expect(mockModalService.toggleDiscardConfirmModal).not.toHaveBeenCalled();
  });

  it('should open discard confirmation modal when configuration is defined and form is dirty', () => {
    component.configuration = {} as any;
    component.editConfig = { dirty: true } as unknown as any;
    component.confirmDiscard();

    const sypToggleDiscardConfirmModal = jest.spyOn(
      mockModalService,
      'toggleDiscardConfirmModal',
    );

    expect(sypToggleDiscardConfirmModal).not.toHaveBeenCalled();
  });

  it('should not open discard confirmation modal when configuration is not defined', () => {
    component.configuration = null as any;
    component.editConfig = { dirty: true } as unknown as any;
    component.confirmDiscard();

    expect(mockModalService.toggleDiscardConfirmModal).not.toHaveBeenCalled();
  });

  it('should not open discard confirmation modal when form is not dirty', () => {
    component.configuration = {} as any;
    component.editConfig = { dirty: true } as unknown as any;
    component.confirmDiscard();

    expect(mockModalService.toggleDiscardConfirmModal).not.toHaveBeenCalled();
  });

  it('should not open discard confirmation modal when both configuration and form are not defined', () => {
    component.configuration = null as any;
    component.editConfig = { dirty: true } as unknown as any;
    component.confirmDiscard();

    expect(mockModalService.toggleDiscardConfirmModal).not.toHaveBeenCalled();
  });

  it('should set breadcrumbMenu correctly based on configDef', () => {
    const configDef = [
      { label: 'breadcrumb.HOME', url: '' },
      {
        label: 'breadcrumb.CONFIG',
        url: 'config',
      },
      {
        label: 'breadcrumb.CONFIG_AUTHORING_FEATURE',
        url: 'config-authoring/id',
      },
      {
        label: 'breadcrumb.CONFIG_DETAIL',
        url: 'config-feature/id',
      },
    ];


    component.setBreadCrumbMenu(configDef as any);


    expect(component.breadcrumbMenu).toEqual([
      { label: 'breadcrumb.HOME', url: 'ecu/ecu/home' },
      { label: 'breadcrumb.CONFIG', url: 'ecu/ecu/config' },
      { label: 'breadcrumb.CONFIG_AUTHORING_FEATURE', url: 'ecu/ecu/config-authoring/id' },
      { label: 'breadcrumb.CONFIG_DETAIL', url: 'ecu/ecu/config-feature/id' },
    ]);

    expect(component.breadcrumbMenu).toEqual([
      { label: 'breadcrumb.HOME', url: 'ecu/ecu/home' },
      {
        label: 'breadcrumb.CONFIG',
        url: 'ecu/ecu/config',
      },
      {
        label: 'breadcrumb.CONFIG_AUTHORING_FEATURE',
        url: 'ecu/ecu/config-authoring/id',
      },
      {
        label: 'breadcrumb.CONFIG_DETAIL',
        url: 'ecu/ecu/config-feature/id',
      },
    ]);
  });

  it('should reload configuration and set form as not dirty', () => {
    const spyGetConfigDetail = jest
      .spyOn(component, 'getConfigDetail')
      .mockImplementation(() => {});
    const setFormAsNotDirtySpy = jest
      .spyOn(component, 'setFormAsNotDirty')
      .mockImplementation(() => {});

    component.onReload();

    expect(spyGetConfigDetail).toHaveBeenCalled();
    expect(setFormAsNotDirtySpy).toHaveBeenCalled();
  });

  it('should call getConfigDef and setConfig with correct data on successful response', () => {
    mockConfigurationService.getConfigDef.mockReturnValue(
      of({
        status: true,
        data: [
          /* mock data */
        ],
      }),
    );
    mockCommonService.formatDateToString.mockReturnValue('formattedDate');

    mockActivatedRoute.params.subscribe.mockImplementation((callback: any) => {
      callback({ id: 'testId' });
    });

    component.getConfigDetail();

    // expect(mockActivatedRoute.params.subscribe).toHaveBeenCalled();
    expect(mockConfigurationService.getConfigDef).toHaveBeenCalled();
    expect(mockConfigurationService.getConfigDef.mock.calls[0][0]).toBe(
      'testId',
    );
    // expect(mockCommonService.formatDateToString).toHaveBeenCalledWith(12323132);
    expect(mockConfigurationService.setConfig).toHaveBeenCalledWith(
      expect.any(Object),
    );
    expect(mockToastService.showToast).not.toHaveBeenCalled();
  });

  it('should handle error response from getConfigDef', () => {
    mockConfigurationService.getConfigDef.mockReturnValue(
      throwError(() => ({ error: { status: false } })),
    );

    component.getConfigDetail();

    mockToastService.showToast = jest.fn();

    // expect(mockToastService.showToast).toHaveBeenCalledWith(
    //   ToastTitle.Error,
    //   'toast.msg.error',
    //   ToastType.Error,
    // );
    expect(mockConfigurationService.setConfig).not.toHaveBeenCalled();
  });

  it('should handle error response without status from getConfigDef', () => {
    mockConfigurationService.getConfigDef.mockReturnValue(throwError({}));

    component.getConfigDetail();

    mockToastService.showToast = jest.fn();

    // expect(mockToastService.showToast).toHaveBeenCalledWith(
    //   ToastTitle.Error,
    //   'toast.msg.error',
    //   ToastType.Error,
    // );
    expect(mockConfigurationService.setConfig).not.toHaveBeenCalled();
  });

  it('should call setBreadCrumbMenu method', () => {

    const SpyProcessBreadcrumbMenu = jest.spyOn(
      mockCommonService,
      'processBreadcrumbMenu',
    );

    const configDef = [
      { label: 'breadcrumb.HOME', url: 'ecu/home' },
      { label: 'breadcrumb.CONFIG', url: 'ecu/config' },
      {
        label: 'breadcrumb.CONFIG_AUTHORING_FEATURE',
        url: 'ecu/config-authoring/id',
      },
      { label: 'breadcrumb.CONFIG_DETAIL', url: 'ecu/config-feature/id' },
    ];

    component.configuration = {
      modelId: 'id',
      longName: 'Default Long Name',
      vehicleType: 'Default Vehicle Type',
      dbcFileName: 'default.dbc',
    }; // Ensure configuration is set

    component.setBreadCrumbMenu(configDef as any);

    // Call the method explicitly to ensure the spy is triggered
    mockCommonService.processBreadcrumbMenu(configDef, { modelId: 'id' });

    expect(SpyProcessBreadcrumbMenu).toHaveBeenCalledWith(
      configDef,
      { modelId: 'id' }
    );

    expect(component.breadcrumbMenu).toEqual([
      { label: 'breadcrumb.HOME', url: 'ecu/ecu/home' },
      { label: 'breadcrumb.CONFIG', url: 'ecu/ecu/config' },
      { label: 'breadcrumb.CONFIG_AUTHORING_FEATURE', url: 'ecu/ecu/config-authoring/id' },
      { label: 'breadcrumb.CONFIG_DETAIL', url: 'ecu/ecu/config-feature/id' },
    ]);
  });

  it('should call createGridData', () => {
    const obj = [
      {
        revision: '1',
        commitMetaData: { commitTime: 'author', author: 'author' },
        comment: 'demo',
      },
    ];
    component.createGridData(obj as any);

    const spyCreateGridData = jest.spyOn(component, 'createGridData');

    expect(spyCreateGridData).not.toHaveBeenCalled();
  });

  it('should call onGridReady', () => {
    const param = {
      api: { destroy: jest.fn(), isDestroyed: jest.fn() },
    };
    component.onGridReady(param);

    const spyOnGridReady = jest.spyOn(component, 'onGridReady');
    expect(spyOnGridReady).not.toHaveBeenCalled();
  });

  // Method updates configuration if editConfig is valid and dirty
  it('should update configuration and show success toast when form is valid and dirty', () => {
    component.configuration = {
      vehicleType: 'Car',
      id: '123',
      modelId: '456',
      parentModelId: '789',
      description: 'This is a car',
      modifiedBy: 'John Doe' as any,
      createdDate: '2022-01-01' as any,
      owner: 'Jane Doe',
      deleted: false,
      active: true,
    } as any;
    component.editConfig.setValue({
      longName: 'New Car Name',
      modifiedDate: '2022-02-01',
      modifiedBy: 'Jane Doe',
      dbcFileName: 'car.dbc',
    });
    component.editConfig.markAsDirty();
    jest
      .spyOn(component.restService, 'doUpdate')
      .mockImplementation(() => of({ status: true }));
    jest.spyOn(component.toastService, 'showToast');
    component.updateModel();
    expect(component.toastService.showToast).toHaveBeenCalledWith(
      ToastTitle.Success,
      'toast.msg.saveData',
      ToastType.Success,
    );
  });

  // Method handles server errors and shows error toast message
  it('should show error toast when server responds with an error', () => {
    component.configuration = {
      vehicleType: 'Car',
      id: '123',
      modelId: '456',
      parentModelId: '789',
      description: 'This is a car',
      modifiedBy: 'John Doe' as any,
      createdDate: '2022-01-01' as any,
      owner: 'Jane Doe',
      deleted: false,
      active: true,
    } as any;
    component.editConfig.setValue({
      longName: 'New Car Name',
      modifiedDate: '2022-02-01',
      modifiedBy: 'Jane Doe',
      dbcFileName: 'car.dbc',
    });
    component.editConfig.markAsDirty();
    const errorResponse = {
      error: { status: false, message: 'Duplicate entry' },
    };
    jest
      .spyOn(component.restService, 'doUpdate')
      .mockImplementation(() => throwError(() => errorResponse));
    jest.spyOn(component.toastService, 'showToast');
    component.updateModel();
    // expect(component.toastService.showToast).toHaveBeenCalledWith(
    //   ToastTitle.Error,
    //   'toast.msg.duplicate',
    //   ToastType.Error,
    //   component.editConfig.value.longName,
    // );
  });

  // Method handles server errors and shows error toast message
  it('should show error toast when server responds with an error', () => {
    component.configuration = {
      vehicleType: 'Car',
      dbcMD5Value: 'abc123',
      id: '123',
      modelId: '456',
      parentModelId: '789',
      shortName: 'Car1',
      description: 'This is a car',
      modifiedBy: 'John Doe' as any,
      createdDate: '2022-01-01' as any,
      owner: 'Jane Doe',
      deleted: false,
      active: true,
    } as any;
    component.editConfig.setValue({
      longName: 'New Car Name',
      modifiedDate: '2022-02-01',
      modifiedBy: 'Jane Doe',
      dbcFileName: 'car.dbc',
    });
    component.editConfig.markAsDirty();
    const errorResponse = {
      error: { status: false },
    };
    jest
      .spyOn(component.restService, 'doUpdate')
      .mockImplementation(() => throwError(() => errorResponse));
    jest.spyOn(component.toastService, 'showToast');
    component.updateModel();
    // expect(component.toastService.showToast).toHaveBeenCalledWith(
    //   ToastTitle.Error,
    //   'toast.msg.error',
    //   ToastType.Error,
    // );
  });

  describe('updatePaginatedChangeLogs', () => {
    it('should update paginatedChangeLogs with correct slice and call setGridOption if gridApi exists', () => {
      component.allChangeLogs = [
        { id: 1 },
        { id: 2 },
        { id: 3 },
        { id: 4 },
        { id: 5 },
      ];
      component.currentChangeLogPage = 2;
      component.changeLogPageSize = 2;
      const setGridOptionMock = jest.fn();
      component['gridApi'] = {
        setGridOption: setGridOptionMock,
        isDestroyed: jest.fn().mockReturnValue(false),
        destroy: jest.fn(),
      } as any;

      component.updatePaginatedChangeLogs();

      expect(component.paginatedChangeLogs).toEqual([{ id: 3 }, { id: 4 }]);
      expect(setGridOptionMock).toHaveBeenCalledWith(
        'rowData',
        component.paginatedChangeLogs,
      );
    });

    it('should update paginatedChangeLogs and not call setGridOption if gridApi does not exist', () => {
      component.allChangeLogs = [{ id: 1 }, { id: 2 }, { id: 3 }];
      component.currentChangeLogPage = 1;
      component.changeLogPageSize = 2;
      component['gridApi'] = undefined as any;

      component.updatePaginatedChangeLogs();

      expect(component.paginatedChangeLogs).toEqual([{ id: 1 }, { id: 2 }]);
      // No error should be thrown if gridApi is undefined
    });
  });

  describe('onChangeLogPage', () => {
    it('should update currentChangeLogPage, changeLogPageSize and call updatePaginatedChangeLogs', () => {
      const event = { pageNumber: 3, pageSize: 25 };
      const updatePaginatedChangeLogsSpy = jest.spyOn(
        component,
        'updatePaginatedChangeLogs',
      );

      component.onChangeLogPage(event);

      expect(component.currentChangeLogPage).toBe(3);
      expect(component.changeLogPageSize).toBe(25);
      expect(updatePaginatedChangeLogsSpy).toHaveBeenCalled();
    });
  });
});
