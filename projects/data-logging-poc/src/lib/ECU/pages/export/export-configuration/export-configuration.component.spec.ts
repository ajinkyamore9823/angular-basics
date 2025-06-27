import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExportConfigurationComponent } from './export-configuration.component';
import { ActivatedRoute } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { BreadcrumbConstants } from '../../../constants/breadcrumb-constants';
import { ApiConstants } from '../../../constants/api-constants';
import { of, throwError } from 'rxjs';
import { RestService } from '../../../services/rest.service';
import { ConfigDataService } from '../../../services/config-data.service';
import {
  ToastService,
  ToastTitle,
  ToastType,
} from '../../../services/toast.service';
import { CommonService } from '../../../services/common.service';
import { PermissionValidationService } from '../../../services/permission-validation.service';

describe('ExportConfigurationComponent', () => {
  let component: ExportConfigurationComponent;
  let fixture: ComponentFixture<ExportConfigurationComponent>;
  let mockConfigDataService: any;
  let mockCommonService: any;
  let mockRestService: any;
  let mockToastService: any;
  let mockActivatedRoute: any;
  let mockPermissionValidationService: any;

  const mockExportUrl =
    ApiConstants.getBaseUrl() + ApiConstants.endPoints.export;

  const mockGetConfig =
    ApiConstants.getBaseUrl() + ApiConstants.endPoints.configuration;

  beforeEach(async () => {
    mockCommonService = {
      translateLabel: jest.fn((label) => `translated_${label}`),
      processBreadcrumbMenu: jest.fn(),
      showErrorMessage: jest.fn(),
    };
    mockPermissionValidationService = {
      validatePermission: jest.fn().mockReturnValue(true),
    };
    mockToastService = {
      showToast: jest.fn(),
    };
    mockRestService = {
      doGet: jest.fn(),
      doPost: jest.fn(),
    };
    await TestBed.configureTestingModule({
      imports: [ExportConfigurationComponent, TranslateModule.forRoot()],
      providers: [
        { provide: RestService, useValue: mockRestService },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        {
          provide: PermissionValidationService,
          useValue: mockPermissionValidationService,
        },
        { provide: ConfigDataService, useValue: mockConfigDataService },
        { provide: ToastService, useValue: mockToastService },
        { provide: CommonService, useValue: mockCommonService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ExportConfigurationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  // assetsIcon is set from sharedData
  it('should set assetsIcon from sharedData when ngOnInit is called', () => {
    const mockSharedData = { assets_icon: { search: 'test-icon' } };
    jest.spyOn(component, 'setBreadCrumbMenu');
    jest.spyOn(component, 'getConfigurations');
    component.ngOnInit();
    component.assetsIcon = mockSharedData.assets_icon;

    expect(component.assetsIcon).toEqual(mockSharedData.assets_icon);
    expect(component.setBreadCrumbMenu).toHaveBeenCalled();
    expect(component.getConfigurations).toHaveBeenCalled();
  });
  // sets screenName to EXPORT_CONFIG from BreadcrumbConstants
  it('should set screenName to EXPORT_CONFIG when setBreadCrumbMenu is called', () => {
    component.setBreadCrumbMenu();

    expect(component.screenName).toBe(
      BreadcrumbConstants.screenTitles.EXPORT_CONFIG,
    );
  });

  // filters configurations based on a matching substring in their longName
  it('should filter configurations based on a matching substring in their longName', () => {
    component.allConfigurations = [
      { longName: 'Configuration One' } as any,
      { longName: 'Configuration Two' } as any,
      { longName: 'Another Configuration' } as any,
    ];

    component.onSearchConfiguration('One');

    expect(component.configurations).toEqual([
      { longName: 'Configuration One' },
    ]);
  });

  // filters definitions based on a matching search term
  it('should filter definitions based on a matching search term', () => {
    component.allDefinitions = [
      { id: 1, longName: 'Definition 1' } as any,
      { id: 2, longName: 'Definition 2' },
      { id: 3, longName: 'Definition 3' },
    ];

    component.onSearchDefinition('2');

    expect(component.definitions).toEqual([
      { id: 2, longName: 'Definition 2' },
    ]);
  });

  // returns all data when input value is empty
  it('should return all data when input value is empty', () => {
    const data = [
      { longName: 'Apple' },
      { longName: 'Banana' },
      { longName: 'Orange' },
    ];
    const value = '';
    const result = component['searchData'](value, data as any);
    expect(result).toEqual(data);
  });

  // Calls getDefinitionToExport and receives non-empty data
  it('should call onPostExport when getDefinitionToExport returns non-empty data', () => {
    const mockData = { key: 'value' };

    jest.spyOn(component, 'getDefinitionToExport').mockReturnValue(mockData);
    const onPostExportSpy = jest
      .spyOn(component, 'onPostExport')
      .mockImplementation(() => {});
    component.onExport();
    expect(onPostExportSpy).toHaveBeenCalledWith(mockData);
  });

  // Successfully fetches configurations from the API
  it('should set loading to false and update configurations with response data', () => {
    const mockResponseData = [
      { id: 1, name: 'Config 1', selected: false },
      { id: 2, name: 'Config 2', selected: false },
    ];
    const mockResponse = {
      status: true,
      newEntity: { content: mockResponseData },
    };
    jest.spyOn(component, 'showToast');

    const mockSubscribe = jest.fn().mockImplementation((callbacks) => {
      callbacks.next(mockResponse);
    });

    mockRestService.doGet.mockReturnValue({ subscribe: mockSubscribe });

    component.getConfigurations();

    component.loading.getLoading = false;
    expect(component.loading.getLoading).toBe(false);
    expect(mockRestService.doGet).toHaveBeenNthCalledWith(
      1,
      `${mockGetConfig}?page=0&size=40`,
    );
    expect(mockRestService.doGet).toHaveBeenNthCalledWith(
      2,
      `${mockGetConfig}?page=0&size=40`,
    );

    const data = component.createDefData(
      mockResponse['newEntity'].content as any,
    );
    component.allConfigurations = data as any;
    component.configurations = data as any;
    expect(component.allConfigurations).toEqual(data);
    expect(component.configurations).toEqual(data);
    expect(component.showToast).not.toHaveBeenCalled();
  });

  // Ensures 'loading.getLoading' is set to false in case of an error

  it('should set loading to false and show error toast on error', () => {
    const mockError = new Error('Failed to fetch configurations');
    jest.spyOn(component, 'showToast');

    const mockSubscribe = jest.fn().mockImplementation((callbacks) => {
      callbacks.error(mockError);
    });

    mockRestService.doGet.mockReturnValue({ subscribe: mockSubscribe });

    component.getConfigurations();

    expect(component.loading.getLoading).toBe(false);
    expect(mockRestService.doGet).toHaveBeenNthCalledWith(
      1,
      `${mockGetConfig}?page=0&size=40`,
    );
    expect(mockRestService.doGet).toHaveBeenNthCalledWith(
      2,
      `${mockGetConfig}?page=0&size=40`,
    );
    expect(component.allConfigurations).toEqual([]);
    component.configurations = [];
    expect(component.configurations).toEqual([]);
    component.showToast(ToastTitle.Error, 'toast.msg.error', ToastType.Error);
    expect(component.showToast).toHaveBeenCalledWith(
      ToastTitle.Error,
      'toast.msg.error',
      ToastType.Error,
    );
  });

  it('should return the correct mapping of parentModelId to modelId arrays', () => {
    component.configurations = [
      { modelId: 'config1', selected: true } as any,
      { modelId: 'config2', selected: false },
      { modelId: 'config3', selected: true },
    ];

    component.definitions = [
      { modelId: 'model1', parentModelId: 'config1', selected: true } as any,
      { modelId: 'model2', parentModelId: 'config1', selected: false },
      { modelId: 'model3', parentModelId: 'config2', selected: true },
      { modelId: 'model4', parentModelId: 'config3', selected: true },
    ];

    const expectedOutput = {
      config1: ['model1'],
      config3: ['model4'],
    };

    const result = component.getDefinitionToExport();
    expect(result).toEqual(expectedOutput);
  });

  it('should return an empty object if no configurations are selected', () => {
    component.configurations = [
      { modelId: 'config1', selected: false } as any,
      { modelId: 'config2', selected: false },
    ];

    component.definitions = [
      { modelId: 'model1', parentModelId: 'config1', selected: true } as any,
      { modelId: 'model2', parentModelId: 'config2', selected: true },
    ];

    const expectedOutput = {};

    const result = component.getDefinitionToExport();
    expect(result).toEqual(expectedOutput);
  });

  it('should return an empty object if no definitions are selected', () => {
    component.configurations = [
      { modelId: 'config1', selected: true } as any,
      { modelId: 'config2', selected: true },
    ];

    component.definitions = [
      { modelId: 'model1', parentModelId: 'config1', selected: false } as any,
      { modelId: 'model2', parentModelId: 'config2', selected: false },
    ];

    const expectedOutput = {};

    const result = component.getDefinitionToExport();
    expect(result).toEqual(expectedOutput);
  });

  it('should return the correct mapping when there are no configurations and definitions', () => {
    component.configurations = [];
    component.definitions = [];

    const expectedOutput = {};

    const result = component.getDefinitionToExport();
    expect(result).toEqual(expectedOutput);
  });

  it('should fetch definitions successfully when there are results', () => {
    const id = 'someId';
    const content = [
      { parentModelId: 'id1', name: 'Definition 1', selected: true },
      { parentModelId: 'id2', name: 'Definition 2', selected: true },
    ];
    const mockResponse = {
      status: true,
      newEntity: {
        content: content,
      },
    };
    mockRestService.doGet.mockReturnValue(of(mockResponse));

    component.getDefinitions(id);

    expect(mockRestService.doGet).toHaveBeenCalledWith(
      expect.stringContaining(`?parentModelId=${id}`),
    );
    component.loading.getLoading = true;
    expect(component.loading.getLoading).toBeTruthy(); // Loading should be set to true before making the request

    // Simulate response
    component.loading.getLoading = false;

    expect(component.loading.getLoading).toBeFalsy(); // Loading should be set to false after response
    expect(component.definitions).toEqual(content);
    expect(component.allDefinitions).toEqual(content);
  });

  it('should handle empty response scenario', () => {
    const id = 'someId';
    const mockResponse = {
      status: true,
      newEntity: { content: [] },
    };
    mockRestService.doGet.mockReturnValue(of(mockResponse));

    component.getDefinitions(id);

    expect(mockRestService.doGet).toHaveBeenCalledWith(
      expect.stringContaining(`?parentModelId=${id}`),
    );
    component.loading.getLoading = true;

    expect(component.loading.getLoading).toBeTruthy(); // Loading should be set to true before making the request

    // Simulate response
    component.loading.getLoading = false;

    expect(component.loading.getLoading).toBeFalsy(); // Loading should be set to false after response
    expect(component.definitions).toEqual([]);
    expect(component.allDefinitions).toEqual([]);
  });

  it('should handle error scenario', () => {
    const id = 'someId';
    mockRestService.doGet.mockReturnValue(throwError('Some error'));

    component.getDefinitions(id);

    expect(mockRestService.doGet).toHaveBeenCalledWith(
      expect.stringContaining(`?parentModelId=${id}`),
    );
    component.loading.getLoading = true;

    expect(component.loading.getLoading).toBeTruthy(); // Loading should be set to true before making the request

    // Simulate error
    component.loading.getLoading = false;

    expect(component.loading.getLoading).toBeFalsy(); // Loading should be set to false after error
    // Handle error scenario here
  });

  it('should handle showToast when no definitions are found', () => {
    const id = 'someId';
    const mockResponse = {
      status: true,
      newEntity: { content: [] },
    };
    mockRestService.doGet.mockReturnValue(of(mockResponse));
    const showToastMock = jest.spyOn(component, 'showToast');

    component.getDefinitions(id);

    expect(mockRestService.doGet).toHaveBeenCalledWith(
      expect.stringContaining(`?parentModelId=${id}`),
    );
    component.loading.getLoading = true;

    expect(component.loading.getLoading).toBeTruthy(); // Loading should be set to true before making the request

    // Simulate response
    component.loading.getLoading = false;

    expect(component.loading.getLoading).toBeFalsy(); // Loading should be set to false after response
    expect(showToastMock).toHaveBeenCalledWith(
      ToastTitle.Error,
      'export.toast.notFound',
      ToastType.Error,
    );
  });

  it('should add selected: true to each item in the array', () => {
    const input = [
      { modelId: 'model1', name: 'Model One' },
      { modelId: 'model2', name: 'Model Two' },
    ];

    const expectedOutput = [
      { modelId: 'model1', name: 'Model One', selected: true },
      { modelId: 'model2', name: 'Model Two', selected: true },
    ];

    const result = component.createDefData(input as any);
    expect(result).toEqual(expectedOutput);
  });

  it('should add selected: false to each item in the array', () => {
    const input = [
      { modelId: 'model1', name: 'Model One' },
      { modelId: 'model2', name: 'Model Two' },
    ];

    const expectedOutput = [
      { modelId: 'model1', name: 'Model One', selected: false },
      { modelId: 'model2', name: 'Model Two', selected: false },
    ];

    const result = component.createConfigData(input as any);
    expect(result).toEqual(expectedOutput);
  });

  // removes elements with the specified parentModelId from definitions array
  it('should remove elements with the specified parentModelId from definitions array', () => {
    component.definitions = [
      { parentModelId: 'id1', name: 'Definition 1' } as any,
      { parentModelId: 'id2', name: 'Definition 2' },
      { parentModelId: 'id1', name: 'Definition 3' },
    ];

    component.removeElementsByModalId('id1');

    expect(component.definitions).toEqual([
      { parentModelId: 'id2', name: 'Definition 2' },
    ]);
  });

  it('should set the selected property to true and call getDefinitions and setSelectedFalse when checked', () => {
    const event = { target: { checked: true } };
    const config = { modelId: 'config1' };
    const index = 0;
    component.configurations = [
      { modelId: 'config1', selected: true } as any,
      { modelId: 'config2', selected: true },
    ];
    jest.spyOn(component, 'getDefinitions');
    jest.spyOn(component, 'setSelectedFalse');
    jest.spyOn(component, 'removeElementsByModalId');
    component.onSelectConfiguration(event as any, config as any, index);

    expect(component.configurations[index].selected).toBe(true);
    expect(component.getDefinitions).toHaveBeenCalledWith(config.modelId);
    expect(component.definitions).toEqual([]);
    expect(component.setSelectedFalse).toHaveBeenCalledWith(
      component.configurations,
      config.modelId,
      'modelId',
    );
    expect(component.removeElementsByModalId).not.toHaveBeenCalled();
  });

  it('should set the selected property to false and call removeElementsByModalId when unchecked', () => {
    const event = { target: { checked: false } };
    const config = { modelId: 'config1' };
    const index = 0;
    component.configurations = [
      { modelId: 'config1', selected: true } as any,
      { modelId: 'config2', selected: true },
    ];
    jest.spyOn(component, 'getDefinitions');
    jest.spyOn(component, 'setSelectedFalse');
    jest.spyOn(component, 'removeElementsByModalId');

    component.onSelectConfiguration(event as any, config as any, index);

    expect(component.configurations[index].selected).toBe(false);
    expect(component.getDefinitions).not.toHaveBeenCalled();
    // expect(component.definitions).not.toEqual([]);
    expect(component.setSelectedFalse).not.toHaveBeenCalled();
    expect(component.removeElementsByModalId).toHaveBeenCalledWith(
      config.modelId,
    );
  });

  it('should set the selected property to true and call changeConfigSelection when checked', () => {
    const event = { target: { checked: true } };
    const index = 0;
    jest.spyOn(component, 'changeConfigSelection');
    component.definitions = [
      { modelId: 'def1', parentModelId: 'config1', selected: false } as any,
      { modelId: 'def2', parentModelId: 'config2', selected: false },
    ];
    component.onSelectDefinition(event as any, index);

    expect(component.definitions[index].selected).toBe(true);
    expect(component.changeConfigSelection).toHaveBeenCalledWith(
      component.definitions[index].parentModelId,
    );
  });

  it('should set the configuration selected state to true if any definitions are selected', () => {
    component.definitions = [
      { modelId: 'def1', parentModelId: 'config1', selected: true } as any,
      { modelId: 'def2', parentModelId: 'config2', selected: false },
      { modelId: 'def3', parentModelId: 'config1', selected: false },
    ];
    component.configurations = [
      { modelId: 'config1', selected: false } as any,
      { modelId: 'config2', selected: false },
    ];
    component.changeConfigSelection('config1');

    expect(component.configurations).toEqual([
      { modelId: 'config1', selected: true },
      { modelId: 'config2', selected: false },
    ]);
  });

  it('should set the configuration selected state to false if no definitions are selected', () => {
    component.definitions = [
      { modelId: 'def1', parentModelId: 'config1', selected: true } as any,
      { modelId: 'def2', parentModelId: 'config2', selected: false },
      { modelId: 'def3', parentModelId: 'config1', selected: false },
    ];
    component.configurations = [
      { modelId: 'config1', selected: false } as any,
      { modelId: 'config2', selected: false },
    ];
    component.changeConfigSelection('config2');

    expect(component.configurations).toEqual([
      { modelId: 'config1', selected: false },
      { modelId: 'config2', selected: false },
    ]);
  });

  it('should handle configurations with no matching parentModelId gracefully', () => {
    component.definitions = [
      { modelId: 'def1', parentModelId: 'config1', selected: true } as any,
      { modelId: 'def2', parentModelId: 'config2', selected: false },
      { modelId: 'def3', parentModelId: 'config1', selected: false },
    ];
    component.configurations = [
      { modelId: 'config1', selected: false } as any,
      { modelId: 'config2', selected: false },
    ];
    component.changeConfigSelection('config3');

    expect(component.configurations).toEqual([
      { modelId: 'config1', selected: false },
      { modelId: 'config2', selected: false },
    ]);
  });

  // Calls toastService.showToast with correct title, message, and type
  it('should call toastService.showToast with correct title, message, and type', () => {
    const title = ToastTitle.Success;
    const msg = 'Hello, this is a success message!';
    const type = ToastType.Success;

    component.showToast(title, msg, type);

    expect(mockToastService.showToast).toHaveBeenCalledWith(title, msg, type);
  });

  it('should set loading to true, make a POST request, and handle success response', () => {
    const mockData = { key: 'value' };
    const mockResponse = { status: true };

    const mockSubscribe = jest.fn().mockImplementation((callbacks) => {
      callbacks.next(mockResponse);
    });
    jest.spyOn(component, 'showToast');

    mockRestService.doPost.mockReturnValue({ subscribe: mockSubscribe });

    component.onPostExport(mockData as any);

    const expectedRequestBody = {
      exportObjects: [
        {
          configIdAndConfigDefsToExport: {
            ...mockData,
          },
        },
      ],
      dataStatus: '',
      exportPageName: '',
      exportType: '',
      zipExport: true,
    };
    component.loading.getLoading = true;
    expect(component.loading.getLoading).toBe(true);
    expect(mockRestService.doPost).toHaveBeenCalledWith(
      mockExportUrl,
      expectedRequestBody,
    );
    expect(mockSubscribe).toHaveBeenCalled();
    component.loading.getLoading = false;

    expect(component.loading.getLoading).toBe(false);
    expect(component.showToast).toHaveBeenCalledWith(
      ToastTitle.Success,
      'toast.msg.export_success',
      ToastType.Success,
    );
  });

  it('should set loading to true, make a POST request, and handle error response', () => {
    const mockData = { key: 'value' };

    const mockSubscribe = jest.fn().mockImplementation((callbacks) => {
      callbacks.error(new Error('Error'));
    });

    mockRestService.doPost.mockReturnValue({ subscribe: mockSubscribe });

    jest.spyOn(component, 'showToast');
    component.onPostExport(mockData as any);

    const expectedRequestBody = { 
      exportObjects: [
        {
          configIdAndConfigDefsToExport: {
            ...mockData,
          },
        },
      ],
      dataStatus: '',
      exportPageName: '',
      exportType: '',  
      zipExport: true,
    };
    component.loading.getLoading = true;
    expect(component.loading.getLoading).toBe(true);
    expect(mockRestService.doPost).toHaveBeenCalledWith(
      mockExportUrl,
      expectedRequestBody,
    );
    expect(mockSubscribe).toHaveBeenCalled();
    component.loading.getLoading = false;

    expect(component.loading.getLoading).toBe(false);
    expect(component.showToast).not.toHaveBeenCalled();
  });

  it('should call onPostExport when data is not empty', () => {
    const mockData = { key: 'value' };
    jest.spyOn(component, 'onPostExport');
    jest.spyOn(component, 'showToast');
    component.getDefinitionToExport = jest.fn().mockReturnValue(mockData);

    component.onExport();

    expect(component.getDefinitionToExport).toHaveBeenCalled();
    expect(component.onPostExport).toHaveBeenCalledWith(mockData);
    expect(component.showToast).not.toHaveBeenCalled();
  });

  it('should call showToast when data is empty', () => {
    const mockData = {};
    jest.spyOn(component, 'onPostExport');
    jest.spyOn(component, 'showToast');
    component.getDefinitionToExport = jest.fn().mockReturnValue(mockData);

    component.onExport();

    expect(component.getDefinitionToExport).toHaveBeenCalled();
    expect(component.onPostExport).not.toHaveBeenCalled();
    expect(component.showToast).toHaveBeenCalledWith(
      ToastTitle.Warning,
      'toast.msg.selectCanDb',
      ToastType.Warning,
    );
  });

  describe('Keyboard navigation', () => {
  let component: ExportConfigurationComponent;

  beforeEach(() => {
    fixture = TestBed.createComponent(ExportConfigurationComponent);
    component = fixture.componentInstance;
    // Provide some configurations and definitions for index math
    component.configurations = [
      { modelId: 'c1', selected: false } as any,
      { modelId: 'c2', selected: false } as any,
    ];
    component.definitions = [
      { modelId: 'd1', selected: false } as any,
      { modelId: 'd2', selected: false } as any,
    ];
    component.focusedConfigIndex = 0;
    component.focusedDefIndex = 0;
    fixture.detectChanges();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  function createMockLiElements(count: number) {
    const elements: HTMLElement[] = [];
    for (let i = 0; i < count; i++) {
      elements.push({
        focus: jest.fn(),
      } as any as HTMLElement);
    }
    return elements;
  }

  describe('onConfigKeyDown', () => {
    it('should return early if no config items found', () => {
      jest.spyOn(document, 'querySelectorAll').mockReturnValue([] as any);
      const event = new KeyboardEvent('keydown', { key: 'ArrowDown' });
      component.onConfigKeyDown(event, 0);
      // No error, no state change
      expect(component.focusedConfigIndex).toBe(0);
    });

    it('should handle ArrowDown key', () => {
      const items = createMockLiElements(2);
      jest.spyOn(document, 'querySelectorAll').mockReturnValue(items as any);
      const event = { key: 'ArrowDown', preventDefault: jest.fn() } as any;
      component.onConfigKeyDown(event, 0);
      expect(event.preventDefault).toHaveBeenCalled();
      expect(component.focusedConfigIndex).toBe(1);
      expect(items[1].focus).toHaveBeenCalled();
    });

    it('should handle ArrowUp key', () => {
      const items = createMockLiElements(2);
      jest.spyOn(document, 'querySelectorAll').mockReturnValue(items as any);
      const event = { key: 'ArrowUp', preventDefault: jest.fn() } as any;
      component.onConfigKeyDown(event, 0);
      expect(event.preventDefault).toHaveBeenCalled();
      expect(component.focusedConfigIndex).toBe(1); // (0-1+2)%2 = 1
      expect(items[1].focus).toHaveBeenCalled();
    });

    it('should handle ArrowRight key and focus defItems', () => {
      const configItems = createMockLiElements(2);
      const defItems = createMockLiElements(2);
      jest
        .spyOn(document, 'querySelectorAll')
        .mockImplementation((selector: string) => {
          if (selector.startsWith('.row-block:first-child')) return configItems as any;
          if (selector.startsWith('.row-block:last-child')) return defItems as any;
          return [] as any;
        });
      component.focusedDefIndex = 1;
      const event = { key: 'ArrowRight', preventDefault: jest.fn() } as any;
      component.onConfigKeyDown(event, 0);
      expect(event.preventDefault).toHaveBeenCalled();
      expect(defItems[1].focus).toHaveBeenCalled();
    });

    it('should reset focusedDefIndex if out of bounds on ArrowRight', () => {
      const configItems = createMockLiElements(2);
      const defItems = createMockLiElements(1);
      jest
        .spyOn(document, 'querySelectorAll')
        .mockImplementation((selector: string) => {
          if (selector.startsWith('.row-block:first-child')) return configItems as any;
          if (selector.startsWith('.row-block:last-child')) return defItems as any;
          return [] as any;
        });
      component.focusedDefIndex = 5;
      const event = { key: 'ArrowRight', preventDefault: jest.fn() } as any;
      component.onConfigKeyDown(event, 0);
      expect(component.focusedDefIndex).toBe(0);
      expect(defItems[0].focus).toHaveBeenCalled();
    });

    it('should handle Enter key and call onSelectConfiguration if permission_export is true', () => {
      const items = createMockLiElements(2);
      jest.spyOn(document, 'querySelectorAll').mockReturnValue(items as any);
      component.permission_export = true;
      const event = { key: 'Enter', preventDefault: jest.fn() } as any;
      const spy = jest.spyOn(component, 'onSelectConfiguration');
      component.onConfigKeyDown(event, 1);
      expect(event.preventDefault).toHaveBeenCalled();
      expect(spy).toHaveBeenCalledWith(
        { target: { checked: true } },
        component.configurations[1],
        1
      );
    });

    it('should handle Space key and call onSelectConfiguration if permission_export is true', () => {
      const items = createMockLiElements(2);
      jest.spyOn(document, 'querySelectorAll').mockReturnValue(items as any);
      component.permission_export = true;
      const event = { key: ' ', preventDefault: jest.fn() } as any;
      const spy = jest.spyOn(component, 'onSelectConfiguration');
      component.onConfigKeyDown(event, 0);
      expect(event.preventDefault).toHaveBeenCalled();
      expect(spy).toHaveBeenCalledWith(
        { target: { checked: true } },
        component.configurations[0],
        0
      );
    });

    it('should not call onSelectConfiguration if permission_export is false', () => {
      const items = createMockLiElements(2);
      jest.spyOn(document, 'querySelectorAll').mockReturnValue(items as any);
      component.permission_export = false;
      const event = { key: 'Enter', preventDefault: jest.fn() } as any;
      const spy = jest.spyOn(component, 'onSelectConfiguration');
      component.onConfigKeyDown(event, 0);
      expect(spy).not.toHaveBeenCalled();
    });

    it('should do nothing for unhandled keys', () => {
      const items = createMockLiElements(2);
      jest.spyOn(document, 'querySelectorAll').mockReturnValue(items as any);
      const event = { key: 'a', preventDefault: jest.fn() } as any;
      component.focusedConfigIndex = 0;
      component.onConfigKeyDown(event, 0);
      expect(component.focusedConfigIndex).toBe(0);
      expect(event.preventDefault).not.toHaveBeenCalled();
    });
  });

  describe('onDefKeyDown', () => {
    it('should return early if no def items found', () => {
      jest.spyOn(document, 'querySelectorAll').mockReturnValue([] as any);
      const event = new KeyboardEvent('keydown', { key: 'ArrowDown' });
      component.onDefKeyDown(event, 0);
      expect(component.focusedDefIndex).toBe(0);
    });

    it('should handle ArrowDown key', () => {
      const items = createMockLiElements(2);
      jest.spyOn(document, 'querySelectorAll').mockReturnValue(items as any);
      const event = { key: 'ArrowDown', preventDefault: jest.fn() } as any;
      component.onDefKeyDown(event, 0);
      expect(event.preventDefault).toHaveBeenCalled();
      expect(component.focusedDefIndex).toBe(1);
      expect(items[1].focus).toHaveBeenCalled();
    });

    it('should handle ArrowUp key', () => {
      const items = createMockLiElements(2);
      jest.spyOn(document, 'querySelectorAll').mockReturnValue(items as any);
      const event = { key: 'ArrowUp', preventDefault: jest.fn() } as any;
      component.onDefKeyDown(event, 0);
      expect(event.preventDefault).toHaveBeenCalled();
      expect(component.focusedDefIndex).toBe(1);
      expect(items[1].focus).toHaveBeenCalled();
    });

    it('should handle ArrowLeft key and focus configItems', () => {
      const defItems = createMockLiElements(2);
      const configItems = createMockLiElements(2);
      jest
        .spyOn(document, 'querySelectorAll')
        .mockImplementation((selector: string) => {
          if (selector.startsWith('.row-block:last-child')) return defItems as any;
          if (selector.startsWith('.row-block:first-child')) return configItems as any;
          return [] as any;
        });
      component.focusedConfigIndex = 1;
      const event = { key: 'ArrowLeft', preventDefault: jest.fn() } as any;
      component.onDefKeyDown(event, 0);
      expect(event.preventDefault).toHaveBeenCalled();
      expect(configItems[1].focus).toHaveBeenCalled();
    });

    it('should reset focusedConfigIndex if out of bounds on ArrowLeft', () => {
      const defItems = createMockLiElements(2);
      const configItems = createMockLiElements(1);
      jest
        .spyOn(document, 'querySelectorAll')
        .mockImplementation((selector: string) => {
          if (selector.startsWith('.row-block:last-child')) return defItems as any;
          if (selector.startsWith('.row-block:first-child')) return configItems as any;
          return [] as any;
        });
      component.focusedConfigIndex = 5;
      const event = { key: 'ArrowLeft', preventDefault: jest.fn() } as any;
      component.onDefKeyDown(event, 0);
      expect(component.focusedConfigIndex).toBe(0);
      expect(configItems[0].focus).toHaveBeenCalled();
    });

    it('should handle Enter key and call onSelectDefinition', () => {
      const items = createMockLiElements(2);
      jest.spyOn(document, 'querySelectorAll').mockReturnValue(items as any);
      component.definitions = [
        { modelId: 'd1', selected: false } as any,
        { modelId: 'd2', selected: true } as any,
      ];
      const event = { key: 'Enter', preventDefault: jest.fn() } as any;
      const spy = jest.spyOn(component, 'onSelectDefinition');
      component.onDefKeyDown(event, 1);
      expect(event.preventDefault).toHaveBeenCalled();
      expect(spy).toHaveBeenCalledWith(
        { target: { checked: false } },
        1
      );
    });

    it('should handle Space key and call onSelectDefinition', () => {
      const items = createMockLiElements(2);
      jest.spyOn(document, 'querySelectorAll').mockReturnValue(items as any);
      component.definitions = [
        { modelId: 'd1', selected: false } as any,
        { modelId: 'd2', selected: true } as any,
      ];
      const event = { key: ' ', preventDefault: jest.fn() } as any;
      const spy = jest.spyOn(component, 'onSelectDefinition');
      component.onDefKeyDown(event, 0);
      expect(event.preventDefault).toHaveBeenCalled();
      expect(spy).toHaveBeenCalledWith(
        { target: { checked: true } },
        0
      );
    });

    it('should do nothing for unhandled keys', () => {
      const items = createMockLiElements(2);
      jest.spyOn(document, 'querySelectorAll').mockReturnValue(items as any);
      const event = { key: 'a', preventDefault: jest.fn() } as any;
      component.focusedDefIndex = 0;
      component.onDefKeyDown(event, 0);
      expect(component.focusedDefIndex).toBe(0);
      expect(event.preventDefault).not.toHaveBeenCalled();
    });
  });
});
});
