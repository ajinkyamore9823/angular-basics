import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { NetworkDataSelectionComponent } from './network-data-selection.component';
import { of, Subject, Subscription, throwError } from 'rxjs';
import { GridApi } from 'ag-grid-community';

describe('NetworkDataSelectionComponent', () => {
  let component: NetworkDataSelectionComponent;
  let mockGridApi: any;
  let mockDataSharingService: any;
  let mockPermissionValidationService: any;
  let mockCommonService: any;
  let mockTranslateService: any;
  let mockDefinitionService: any;
  let mockToastService: any;
  let mockRestService: any;
  let mockModalService: any;
  let mockConfigService: any;
  let mockActivatedRoute: any;

  beforeEach(() => {
    mockGridApi = {
      selectAll: jest.fn(),
      deselectAll: jest.fn(),
      setGridOption: jest.fn(),
      forEachLeafNode: jest.fn(cb => {
        cb({ data: { selected: true }, setSelected: jest.fn() });
      }),
      getColumn: jest.fn(() => ({
        getColDef: jest.fn(() => ({
          headerComponentParams: { checked: false, disabled: false }
        }))
      })),
      refreshHeader: jest.fn(),
      getColumnState: jest.fn(() => [{ colId: 'longName', sort: 'ASC' }]),
      isDestroyed: jest.fn(() => false),
      destroy: jest.fn(),
      exportDataAsCsv: jest.fn(),
      setColumnsVisible: jest.fn()
    };

    mockDataSharingService = {
      sharedData$: new Subject()
    };
    mockPermissionValidationService = {
      validatePermission: jest.fn(() => true)
    };
    mockCommonService = {
      processBreadcrumbMenu: jest.fn(() => ['menu']),
      textSelection: jest.fn(() => true),
      showErrorMessage: jest.fn()
    };
    mockTranslateService = {
      instant: jest.fn((v) => v)
    };
    mockDefinitionService = {
      getDefinition: jest.fn(() => of({ status: true, newEntity: 'def' })),
      setEditDefinition: jest.fn()
    };
    mockToastService = {
      showToast: jest.fn()
    };
    mockRestService = {
      doPost: jest.fn(() => of({
        newEntity: { content: [{ modelId: 1, selected: true, additionalInfo: { Classification: { value: 'A', defaultValue: 'B' } } }], totalElements: 1 }
      })),
      doUpdate: jest.fn(() => of({ status: true })),
      doGet: jest.fn(() => of({ status: true, newEntity: 1 }))
    };
    mockModalService = {
      toggleDiscardConfirmModal: jest.fn()
    };
    mockConfigService = {
      getConfigDef: jest.fn(() => of({ data: [{ id: 1 }] }))
    };
    mockActivatedRoute = {
      params: of({ id1: '1', id2: '2' })
    };

    TestBed.configureTestingModule({
      providers: [
        { provide: 'PLATFORM_ID', useValue: 'browser' },
        { provide: 'ConfigDataService', useValue: mockDataSharingService },
        { provide: 'PermissionValidationService', useValue: mockPermissionValidationService },
        { provide: 'CommonService', useValue: mockCommonService },
        { provide: 'TranslateService', useValue: mockTranslateService },
        { provide: 'DefinitionService', useValue: mockDefinitionService },
        { provide: 'ToastService', useValue: mockToastService },
        { provide: 'RestService', useValue: mockRestService },
        { provide: 'ModalService', useValue: mockModalService },
        { provide: 'ConfigurationService', useValue: mockConfigService },
        { provide: 'ActivatedRoute', useValue: mockActivatedRoute }
      ]
    });

    component = new NetworkDataSelectionComponent(
      {} as any,
      mockDataSharingService,
      mockPermissionValidationService,
      mockCommonService,
      mockTranslateService,
      mockDefinitionService,
      mockToastService,
      mockRestService,
      mockModalService,
      mockConfigService,
      mockActivatedRoute
    );
    component.gridApi = mockGridApi;
    component.gridOptions = { columnDefs: [] };
    component.allSignals = [{
      modelId: '1', selected: true, additionalInfo: { Classification: { value: 'A', defaultValue: 'B' } },
      active: false,
      adminInformation: {
        author: '',
        createdDate: 0,
        modifiedBy: '',
        modifiedDate: 0,
        owner: ''
      },
      description: null,
      id: '',
      longName: '',
      metadataInfo: null,
      parentModelId: '',
      canId: 0,
      deviceId: null,
      ecuName: '',
      factor: 0,
      faultCodes: null,
      length: 0,
      max: 0,
      min: 0,
      offset: 0,
      parameterType: '',
      periodicityTime: '',
      pgnValue: '',
      rate: null,
      isSelected: false,
      selectedConfigsetModelIds: [],
      sourceAddressCanId: '',
      spnSignalValues: '',
      startBit: 0,
      type: '',
      unit: '',
      signalModelId: null,
      bigEndian: false,
      signed: false,
      selectedDeviceIdConfigset: undefined,
      fe: false
    }];
    component.localSelectedSignals = [];
    component.tableMenus = [{ title: 'longName', selected: true }];
    component.totalElements = 1;
    component.selectedSignalCount = 1;
    component.params = { id1: '1', id2: '2' };
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('isDirty should return isDirtyPage', () => {
    component.isDirtyPage = true;
    expect(component.isDirty()).toBe(true);
  });

  describe('getConfig', () => {
  it('should subscribe to sharedData$ and set properties', () => {
    const data = {
      assets_icon: 'icon',
      modalButtons: ['btn'],
      signalColumn: [{ title: 'longName', selected: true }],
      networkDataSelectionHeaders: [{ title: 'longName' }]
    };
    component.setColDef = jest.fn();
    // Simulate sharedData$ as a Subject
    const subject = new Subject<any>();
    component.dataSharingService.sharedData$ = subject;
    component.getConfig();
    subject.next(data);
    expect(component.assetsIcon).toBe('icon');
    expect(component.modalButtons).toEqual(['btn']);
    expect(component.tableMenus).toEqual([{ title: 'longName', selected: true }]);
    expect(component.setColDef).toHaveBeenCalledWith(data);
    expect(component.subscriptionList.length).toBeGreaterThan(0);
  });

  it('should handle undefined dataSharingService.sharedData$', () => {
    component.dataSharingService.sharedData$ = of();
    expect(() => component.getConfig()).not.toThrow();
  });
});

  it('ngOnInit should subscribe to params and call methods', () => {
    component.setTableDef = jest.fn();
    component.getConfigDetail = jest.fn();
    component.getConfig = jest.fn();
    component.ngOnInit();
    expect(component.setTableDef).toHaveBeenCalled();
    expect(component.getConfigDetail).toHaveBeenCalled();
    expect(component.getConfig).toHaveBeenCalled();
  });

  it('setBreadCrumbMenu should set breadcrumbMenu', () => {
    component.setBreadCrumbMenu('detail' as any, 'def' as any);
    expect(component.breadcrumbMenu).toEqual(['menu']);
  });

  describe('setTableDef', () => {
  it('should set gridOptions if isPlatformBrowser returns true', () => {
    // Mock isPlatformBrowser to return true
    jest.mock('@angular/common', () => ({
      ...jest.requireActual('@angular/common'),
      isPlatformBrowser: jest.fn(() => true),
    }));
    (component as any).platformId = 'browser' as unknown as object;
    component.commonService.textSelection = jest.fn(() => true);
    component.setTableDef();
    expect(component.gridOptions).toBeTruthy();
    expect(component.gridOptions.pagination).toBe(false);
    expect(typeof component.gridOptions.onCellKeyDown).toBe('function');
    expect(typeof component.gridOptions.onRowSelected).toBe('function');
    expect(component.gridOptions.rowData).toEqual([]);
    expect(component.gridOptions.rowBuffer).toBe(500);
    expect(component.gridOptions.enableCellTextSelection).toBe(true);
  });

  // it('should not set gridOptions if isPlatformBrowser returns false', () => {
  //   jest.spyOn(require('@angular/common'), 'isPlatformBrowser').mockReturnValue(false);
  //   component.platformId = 'server';
  //   component.gridOptions = undefined as any;
  //   component.setTableDef();
  //   expect(component.gridOptions).toBeUndefined();
  // });
});

describe('calculateSignalCount', () => {
  it('should set localSelectedSignalCount to selectedCount if checkAllAction === false and selectedCount > 0', () => {
    component.checkAllAction = false;
    component.getLocalSelectedCount = jest.fn(() => 2);
    component.getLocalUnselectedCount = jest.fn(() => 0);
    component.localSelectedSignalCount = 0;
    component.calculateSignalCount();
    expect(component.localSelectedSignalCount).toBe(2);
  });

  it('should set localSelectedSignalCount to 0 if checkAllAction === false and selectedCount === 0', () => {
    component.checkAllAction = false;
    component.getLocalSelectedCount = jest.fn(() => 0);
    component.getLocalUnselectedCount = jest.fn(() => 1);
    component.localSelectedSignalCount = 5;
    component.calculateSignalCount();
    expect(component.localSelectedSignalCount).toBe(0);
  });

  it('should set localSelectedSignalCount to totalElements - unselectedCount if checkAllAction === true and unselectedCount > 0', () => {
    component.checkAllAction = true;
    component.totalElements = 10;
    component.getLocalSelectedCount = jest.fn(() => 0);
    component.getLocalUnselectedCount = jest.fn(() => 3);
    component.localSelectedSignalCount = 0;
    component.calculateSignalCount();
    expect(component.localSelectedSignalCount).toBe(7);
  });

  it('should set localSelectedSignalCount to totalElements - unselectedCount + selectedCount if checkAllAction === true and selectedCount === 0', () => {
    component.checkAllAction = true;
    component.totalElements = 8;
    component.getLocalSelectedCount = jest.fn(() => 0);
    component.getLocalUnselectedCount = jest.fn(() => 2);
    component.localSelectedSignalCount = 0;
    component.calculateSignalCount();
    expect(component.localSelectedSignalCount).toBe(6);
  });

  it('should set localSelectedSignalCount to selectedSignalCount - unselectedCount if checkAllAction == null and unselectedCount > 0', () => {
    component.checkAllAction = null;
    component.selectedSignalCount = 5;
    component.getLocalSelectedCount = jest.fn(() => 0);
    component.getLocalUnselectedCount = jest.fn(() => 2);
    component.localSelectedSignalCount = 0;
    component.calculateSignalCount();
    expect(component.localSelectedSignalCount).toBe(3);
  });

 it('should set localSelectedSignalCount to totalElements - unselectedCount + selectedCount if checkAllAction === true and selectedCount === 0', () => {
  component.checkAllAction = true;
  component.totalElements = 10;
  component.getLocalSelectedCount = jest.fn(() => 0);
  component.getLocalUnselectedCount = jest.fn(() => 3);
  component.localSelectedSignalCount = 0;
  component.calculateSignalCount();
  // 10 - 3 + 0 = 7
  expect(component.localSelectedSignalCount).toBe(7);
});

it('should set localSelectedSignalCount to count + selectedCount in the else branch', () => {
  component.checkAllAction = null;
  component.selectedSignalCount = 10;
  component.getLocalSelectedCount = jest.fn(() => 2);
  component.getLocalUnselectedCount = jest.fn(() => 0);
  component.localSelectedSignalCount = 0;
  component.calculateSignalCount();
  // count = 10 - 0 = 10, so 10 + 2 = 12
  expect(component.localSelectedSignalCount).toBe(12);
});

it('should set localSelectedSignalCount to totalElements - unselectedCount + selectedCount if checkAllAction === true and selectedCount === 0 and unselectedCount === 0', () => {
  component.checkAllAction = true;
  component.totalElements = 5;
  component.getLocalSelectedCount = jest.fn(() => 0);
  component.getLocalUnselectedCount = jest.fn(() => 0);
  component.localSelectedSignalCount = 0;
  component.calculateSignalCount();
  // 5 - 0 + 0 = 5
  expect(component.localSelectedSignalCount).toBe(5);
});
});

describe('getConfigDetail', () => {
  it('should call getDefDetail on success', () => {
    const mockSub = { unsubscribe: jest.fn() } as any;
    jest.spyOn(component['configService'], 'getConfigDef').mockReturnValue(of({ data: ['detail'] }));
    component.params = { id1: 'id1' };
    component.loading.getDetailsLoading = true;
    component.getDefDetail = jest.fn();
    const mockSubscription = { unsubscribe: jest.fn() } as unknown as Subscription;
    jest.spyOn(component['configService'], 'getConfigDef').mockReturnValue(of({ data: ['detail'] }));
    component.subscriptionList = [mockSubscription, mockSub];
    component.getConfigDetail();
    expect(component.loading.getDetailsLoading).toBe(false);
    expect(component.getDefDetail).toHaveBeenCalledWith('detail');
    expect(component.subscriptionList).toContain(mockSub);
  });

  it('should call showErrorMessage on error', () => {
    const mockSub = { unsubscribe: jest.fn() } as any;
    jest.spyOn(component['configService'], 'getConfigDef').mockReturnValue(throwError(() => ({ error: 'err' })));
    component.params = { id1: 'id1' };
    component.loading.getDetailsLoading = true;
    component.commonService.showErrorMessage = jest.fn();
    component.subscriptionList = [mockSub];
    component.getConfigDetail();
    expect(component.loading.getDetailsLoading).toBe(false);
    expect(component.commonService.showErrorMessage).toHaveBeenCalledWith({ error: 'err' });
    expect(component.subscriptionList).toContain(mockSub);
  });
});

describe('replaceObjects', () => {
  it('should replace with localObj if found', () => {
    const arr = [{ modelId: '1', selected: false } as any];
    const localArr = [{ modelId: '1', selected: true } as any];
    component.checkAllAction = true;
    const result = component.replaceObjects([...arr], localArr);
    expect(result[0]).toBe(localArr[0]);
  });

  it('should set selected to checkAllAction if localObj not found and checkAllAction !== null', () => {
    const arr = [{ modelId: '2', selected: false } as any];
    const localArr: any[] = [];
    component.checkAllAction = false;
    const result = component.replaceObjects([...arr], localArr);
    expect(result[0].selected).toBe(false);
    expect(result[0].modelId).toBe('2');
  });

  it('should just copy responseObj if localObj not found and checkAllAction === null', () => {
    const arr = [{ modelId: '3', selected: false } as any];
    const localArr: any[] = [];
    component.checkAllAction = null;
    const result = component.replaceObjects([...arr], localArr);
    expect(result[0].modelId).toBe('3');
    expect(result[0].selected).toBe(false);
  });

  it('should handle empty responseArray', () => {
    const arr: any[] = [];
    const localArr: any[] = [];
    component.checkAllAction = null;
    const result = component.replaceObjects([...arr], localArr);
    expect(result).toEqual([]);
  });
});

describe('discardChanges', () => {
  it('should reset state and call setTableData', () => {
    // Arrange
    component.confirmDiscard = jest.fn();
    component.setTableData = jest.fn();
    component.allSignals = [{ modelId: 1, selected: true } as any];
    component.localSelectedSignals = [{ modelId: 1, selected: false } as any];
    component.selectedSignalCount = 5;
    component.isCallSelectAllAPI = 'something';
    component.checkAllAction = true;
    component.isDirtyPage = true;

    // Act
    component.discardChanges();

    // Assert
    expect(component.confirmDiscard).toHaveBeenCalled();
    expect(component.localSelectedSignalCount).toBe(5);
    expect(component.localSelectedSignals).toEqual([]);
    expect(component.isCallSelectAllAPI).toBeNull();
    expect(component.checkAllAction).toBeNull();
    expect(component.isDirtyPage).toBe(false);
  });

  it('should handle empty allSignals', () => {
    component.confirmDiscard = jest.fn();
    component.setTableData = jest.fn();
    component.allSignals = [];
    component.localSelectedSignals = [];
    component.selectedSignalCount = 0;
    component.isCallSelectAllAPI = null;
    component.checkAllAction = null;
    component.isDirtyPage = true;

    component.discardChanges();

    expect(component.confirmDiscard).toHaveBeenCalled();
    expect(component.localSelectedSignalCount).toBe(0);
    expect(component.localSelectedSignals).toEqual([]);
    expect(component.isCallSelectAllAPI).toBeNull();
    expect(component.checkAllAction).toBeNull();
    expect(component.setTableData).toHaveBeenCalledWith([]);
    expect(component.isDirtyPage).toBe(false);
  });
});

  it('onCellKeyDown should set shiftKeyDown', () => {
    component.onCellKeyDown({ event: { shiftKey: true } });
    expect(component.shiftKeyDown).toBe(true);
    component.onCellKeyDown({ event: {} });
    expect(component.shiftKeyDown).toBe(false);
  });

  it('setColDef should set tableHeader and columnDefs', () => {
    const shared = {
      networkDataSelectionHeaders: [
        { title: 't0' }, { title: 't1' }, { title: 't2' }, { title: 't3' }, { title: 't4' }, { title: 't5' }, { title: 't6' }, { title: 't7' }, { title: 't8' }
      ]
    };
    component.translateService.instant = jest.fn((v) => v);
    component.gridOptions = { columnDefs: [] };
    component.setColDef(shared);
    expect(component.tableHeader.length).toBe(9);
    expect(component.gridOptions.columnDefs?.length).toBeGreaterThan(0);
  });

  it('onCheckboxChanged should select/deselect all and set dirty', () => {
    component.totalElements = 2;
    component.localSelectedSignalCount = 0;
    component.gridApi = mockGridApi;
    component.onCheckboxChanged(true);
    expect(mockGridApi.selectAll).toHaveBeenCalled();
    expect(component.localSelectedSignalCount).toBe(2);
    component.onCheckboxChanged(false);
    expect(mockGridApi.deselectAll).toHaveBeenCalled();
    expect(component.localSelectedSignalCount).toBe(0);
    expect(component.isDirtyPage).toBe(true);
  });

  it('getSelectedSignalString should return correct string', () => {
    component.localSelectedSignalCount = 2;
    component.totalElements = 5;
    component.searchString = 'abc';
    // expect(component.getSelectedSignalString()).toBe(' 2');
    component.searchString = '';
    component.isFilter = true;
    expect(component.getSelectedSignalString()).toBe(' 2');
    component.isFilter = false;
    component.updateCount = 3;
    expect(component.getSelectedSignalString()).toBe(' 3 / 5');
    component.updateCount = 0;
    expect(component.getSelectedSignalString()).toBe(' 2 / 5');
  });

  // it('replaceObjects should update responseArray', () => {
  //   component.checkAllAction = true;
  //   const arr = [{ modelId: 1, selected: false }];
  //   const localArr = [{ modelId: 1, selected: true }];
  //   const result = component.replaceObjects(arr, localArr);
  //   expect(result[0].selected).toBe(true);

  //   component.checkAllAction = false;
  //   const arr2 = [{ modelId: 2, selected: false }];
  //   const result2 = component.replaceObjects(arr2, []);
  //   expect(result2[0].selected).toBe(false);
  // });

  it('updatePageStatus should set isDirtyPage', () => {
    component.localSelectedSignals = [1 as any];
    component.updatePageStatus();
    expect(component.isDirtyPage).toBe(true);
    component.localSelectedSignals = [];
    component.updatePageStatus();
    expect(component.isDirtyPage).toBe(false);
  });

  it('updateSignalList should update localSelectedSignals and call setSelectAllStatus', () => {
    component.totalElements = 1;
    component.isFilter = false;
    component.searchString = '';
    component.setSelectAllStatus = jest.fn();
    component.updatePageStatus = jest.fn();
    component.localSelectedSignals = [];
    const event = { node: { data: { modelId: 1 }, selected: true } };
    component.updateSignalList(event);
    expect(component.localSelectedSignals.length).toBe(1);
    expect(component.setSelectAllStatus).toHaveBeenCalledWith(true);
  });

  it('onPressOk should set isFilterModal to false', () => {
    component.isFilterModal = true;
    component.onPressOk();
    expect(component.isFilterModal).toBe(false);
  });

  it('onRowSelected should update signals if permissionSave', () => {
    component.permissionSave = true;
    component.updateSignalList = jest.fn();
    component.shiftKeyDown = false;
    component.onRowSelected({ source: 'spaceKey', node: { data: {} } });
    expect(component.updateSignalList).toHaveBeenCalled();
    component.onRowSelected({ source: 'checkboxSelected', node: { data: {} } });
    expect(component.updateSignalList).toHaveBeenCalled();
    component.shiftKeyDown = true;
    component.onRowSelected({ source: 'checkboxSelected', node: { data: {} } });
    expect(component.updateSignalList).toHaveBeenCalled();
  });

  it('onRowSelected should show toast if not permissionSave', () => {
    component.permissionSave = false;
    const event = { source: 'checkboxSelected', node: { setSelected: jest.fn() }, data: { data: { selected: true } } };
    component.onRowSelected(event);
    expect(mockToastService.showToast).toHaveBeenCalled();
  });

  it('isOnlyNumbers should validate numbers', () => {
    expect(component.isOnlyNumbers('123')).toBe(true);
    expect(component.isOnlyNumbers('abc')).toBe(false);
  });

  it('onGridReady should set gridApi and call getAllSignals', () => {
    component.getAllSignals = jest.fn();
    component.onGridReady({ api: mockGridApi });
    expect(component.gridApi).toBe(mockGridApi);
    expect(component.getAllSignals).toHaveBeenCalled();
  });

  it('setMenu should toggle isShowMenu', () => {
    component.isShowMenu = false;
    component.setMenu();
    expect(component.isShowMenu).toBe(true);
    component.setMenu();
    expect(component.isShowMenu).toBe(false);
  });

  it('onSelectMenu should update tableMenus', () => {
    const event = { target: { checked: true } };
    component.tableMenus = [{ title: 'a', selected: false }];
    component.onSelectMenu(event as any, 0);
    expect(component.tableMenus[0].selected).toBe(true);
  });

  it('applyColumns should set columns visible and call setMenu', () => {
    component.gridApi = mockGridApi;
    component.setMenu = jest.fn();
    component.gridOptions.columnDefs = [{ headerName: 'longName', field: 'longName' }];
    component.tableMenus = [{ title: 'longName', selected: true }];
    component.applyColumns();
    expect(mockGridApi.setColumnsVisible).toHaveBeenCalled();
    expect(component.setMenu).toHaveBeenCalled();
  });

  it('onSearch should trim and set searchString', () => {
    component.onSearch('  abc  ');
    expect(component.searchString).toBe('abc');
  });

  it('setTableData should set grid rowData and call setSelectedRows', () => {
    component.gridApi = mockGridApi;
    component.setSelectedRows = jest.fn();
    component.allSignals = [{
      modelId: '1', selected: true, additionalInfo: { Classification: { value: 'A', defaultValue: 'B' } },
      active: false,
      adminInformation: {
        author: '',
        createdDate: 0,
        modifiedBy: '',
        modifiedDate: 0,
        owner: ''
      },
      description: null,
      id: '',
      longName: '',
      metadataInfo: null,
      parentModelId: '',
      canId: 0,
      deviceId: null,
      ecuName: '',
      factor: 0,
      faultCodes: null,
      length: 0,
      max: 0,
      min: 0,
      offset: 0,
      parameterType: '',
      periodicityTime: '',
      pgnValue: '',
      rate: null,
      isSelected: false,
      selectedConfigsetModelIds: [],
      sourceAddressCanId: '',
      spnSignalValues: '',
      startBit: 0,
      type: '',
      unit: '',
      signalModelId: null,
      bigEndian: false,
      signed: false,
      selectedDeviceIdConfigset: undefined,
      fe: false
    }];
    component.setTableData([{
      modelId: '1', selected: true, additionalInfo: { Classification: { value: 'A', defaultValue: 'B' } },
      active: false,
      adminInformation: {
        author: '',
        createdDate: 0,
        modifiedBy: '',
        modifiedDate: 0,
        owner: ''
      },
      description: null,
      id: '',
      longName: '',
      metadataInfo: null,
      parentModelId: '',
      canId: 0,
      deviceId: null,
      ecuName: '',
      factor: 0,
      faultCodes: null,
      length: 0,
      max: 0,
      min: 0,
      offset: 0,
      parameterType: '',
      periodicityTime: '',
      pgnValue: '',
      rate: null,
      isSelected: false,
      selectedConfigsetModelIds: [],
      sourceAddressCanId: '',
      spnSignalValues: '',
      startBit: 0,
      type: '',
      unit: '',
      signalModelId: null,
      bigEndian: false,
      signed: false,
      selectedDeviceIdConfigset: undefined,
      fe: false
    }]);
    expect(component.setSelectedRows).toHaveBeenCalled();
  });

  it('setSelectedRows should call setSelected on nodes', () => {
    component.gridApi = {
      forEachLeafNode: jest.fn(cb => cb({ data: { selected: true }, setSelected: jest.fn() })),
      rowRenderer: jest.fn(),
      navigationService: jest.fn(),
      filterManager: jest.fn(),
      columnModel: jest.fn(),
      // Add other required properties and methods here as needed
    } as unknown as GridApi<any>;
    component.setSelectedRows();
    expect(component.gridApi.forEachLeafNode).toHaveBeenCalled();
  });

  it('filterSignals should set isFilterModal if dirty, else toggle isFilter', () => {
    component.isDirtyPage = true;
    component.isFilterModal = false;
    component.filterSignals();
    expect(component.isFilterModal).toBe(true);

    component.isDirtyPage = false;
    component.getAllSignals = jest.fn();
    component.filterSignals();
    expect(component.isFilter).toBe(true);
    expect(component.pageNumber).toBe(1);
    expect(component.getAllSignals).toHaveBeenCalled();
  });

  // it('getConfigDetail should call configService and getDefDetail', () => {
  //   component.configService = mockConfigService;
  //   component.getDefDetail = jest.fn();
  //   component.commonService.showErrorMessage = jest.fn();
  //   component.loading.getDetailsLoading = true;
  //   component.params = { id1: '1' };
  //   component.getConfigDetail();
  //   expect(component.getDefDetail).toHaveBeenCalled();
  // });

  it('exportSignals should call exportDataAsCsv', () => {
    component.gridApi = mockGridApi;
    component.exportSignals();
    expect(mockGridApi.exportDataAsCsv).toHaveBeenCalled();
  });

  it('getDefDetail should call setBreadCrumbMenu and setEditDefinition', () => {
    component.setBreadCrumbMenu = jest.fn();
    // component.definitionService = mockDefinitionService;
    component.commonService.showErrorMessage = jest.fn();
    component.loading.getDetailsLoading = true;
    component.params = { id2: '2' };
    component.getDefDetail('details' as any);
    expect(component.setBreadCrumbMenu).toHaveBeenCalled();
    expect(mockDefinitionService.setEditDefinition).toHaveBeenCalled();
  });

  it('getAllSignals should call restService and setTableData', () => {
    // component.restService = mockRestService;
    component.setTableData = jest.fn();
    component.getSelectSignalCount = jest.fn();
    component.localSelectedSignals = [];
    component.params = { id1: '1', id2: '2' };
    component.loading.getAllLoading = false;
    component.getAllSignals();
    expect(component.setTableData).toHaveBeenCalled();
    expect(component.getSelectSignalCount).toHaveBeenCalled();
  });

  it('checkIsValid should validate periodicityTime', () => {
    const arr = [{ periodicityTime: 1 }, { }];
    component.toastService = mockToastService;
    expect(component.checkIsValid(arr)).toBe(false);
    expect(mockToastService.showToast).toHaveBeenCalled();
  });

  describe('callSaveAPI', () => {
  beforeEach(() => {
    component.onSelectAllSignals = jest.fn();
    component.updateSignals = jest.fn();
  });

  it('should call onSelectAllSignals if checkAllAction is not null', () => {
    component.checkAllAction = true;
    component.totalElements = 2;
    component.localSelectedSignals = [{} as any];
    component.selectedSignalCount = 1;
    component.callSaveAPI();
    expect(component.onSelectAllSignals).toHaveBeenCalled();
    expect(component.updateSignals).not.toHaveBeenCalled();
  });

  it('should call onSelectAllSignals if totalElements equals localSelectedSignals.length', () => {
    component.checkAllAction = null;
    component.totalElements = 2;
    component.localSelectedSignals = [{}, {}] as any;
    component.selectedSignalCount = 1;
    component.callSaveAPI();
    expect(component.onSelectAllSignals).toHaveBeenCalled();
    expect(component.updateSignals).not.toHaveBeenCalled();
  });

  it('should call onSelectAllSignals if selectedSignalCount is 0 and checkAllAction is not false', () => {
    component.checkAllAction = null;
    component.totalElements = 2;
    component.localSelectedSignals = [{}, {}] as any;
    component.selectedSignalCount = 0;
    component.callSaveAPI();
    expect(component.onSelectAllSignals).toHaveBeenCalled();
    expect(component.updateSignals).not.toHaveBeenCalled();
  });

  it('should call updateSignals if checkAllAction is null, totalElements !== localSelectedSignals.length, and localSelectedSignals.length > 0', () => {
    component.checkAllAction = null;
    component.totalElements = 3;
    component.localSelectedSignals = [{} as any];
    component.selectedSignalCount = 0;
    component.callSaveAPI();
    expect(component.updateSignals).toHaveBeenCalled();
    expect(component.onSelectAllSignals).not.toHaveBeenCalled();
  });

  it('should do nothing if checkAllAction is null, totalElements !== localSelectedSignals.length, and localSelectedSignals.length === 0', () => {
    component.checkAllAction = null;
    component.totalElements = 3;
    component.localSelectedSignals = [];
    component.selectedSignalCount = 0;
    component.callSaveAPI();
    expect(component.updateSignals).not.toHaveBeenCalled();
    expect(component.onSelectAllSignals).not.toHaveBeenCalled();
  });
});

  it('showSaveToast should call toastService', () => {
    component.toastService = mockToastService;
    component.showSaveToast();
    expect(mockToastService.showToast).toHaveBeenCalled();
  });

  it('updateSignals should call restService and update state', fakeAsync(() => {
    // component.restService = mockRestService;
    component.getAllSignals = jest.fn();
    component.showSaveToast = jest.fn();
    component.localSelectedSignals = [{} as any];
    component.loading.updateLoading = false;
    component.updateSignals();
    tick();
    expect(component.getAllSignals).toHaveBeenCalled();
    expect(component.showSaveToast).toHaveBeenCalled();
    expect(component.isDirtyPage).toBe(false);
  }));

  it('getSelectSignalCount should call restService and set state', () => {
    // component.restService = mockRestService;
    component.setSelectAllStatus = jest.fn();
    component.calculateSignalCount = jest.fn();
    component.localSelectedSignals = [];
    component.localSelectedSignalCount = 1;
    component.totalElements = 1;
    component.checkAllAction = true;
    component.searchString = '';
    component.isFilter = false;
    component.selectedSignalCount = 1;
    component.getSelectSignalCount();
    expect(component.setSelectAllStatus).toHaveBeenCalled();
    expect(component.calculateSignalCount).toHaveBeenCalled();
  });

  it('getSelectSignalCount$ should return observable', (done) => {
    // component.restService = mockRestService;
    component.commonService = mockCommonService;
    component.params = { id2: '2' };
    component.getSelectSignalCount$().subscribe(val => {
      expect(val).toBe(1);
      done();
    });
  });

  it('pollUntilCountMatches should call getSelectSignalCount$ and update state', fakeAsync(() => {
    component.getSelectSignalCount$ = jest.fn(() => of(1));
    component.checkAllAction = null;
    component.selectedSignalCount = 1;
    component.updateCount = 0;
    component.showSaveToast = jest.fn();
    component.getAllSignals = jest.fn();
    component.setSelectAllStatus = jest.fn();
    component.calculateSignalCount = jest.fn();
    component.isFilter = false;
    component.totalElements = 1;
    component.callUpdateAfterSelectAll = jest.fn();
    component.pollUntilCountMatches(true, 1);
    tick(1000);
    expect(component.showSaveToast).toHaveBeenCalled();
    expect(component.getAllSignals).toHaveBeenCalled();
  }));

  it('setSelectAllStatus should update headerComponentParams and refreshHeader', () => {
    component.gridApi = mockGridApi;
    component.searchString = '';
    component.setSelectAllStatus(true);
    expect(mockGridApi.refreshHeader).toHaveBeenCalled();
  });

  it('onSelectAllSignals should call restService and pollUntilCountMatches', () => {
    // component.restService = mockRestService;
    component.pollUntilCountMatches = jest.fn();
    component.isDirtyPage = true;
    component.checkAllAction = false;
    component.localSelectedSignals = [];
    component.totalElements = 1;
    component.isFilter = false;
    component.selectAll = false;
    component.params = { id2: '2' };
    component.loading.getAllLoading = false;
    component.onSelectAllSignals();
    expect(component.pollUntilCountMatches).toHaveBeenCalled();
  });

  describe('callUpdateAfterSelectAll', () => {
  beforeEach(() => {
    component.updateSignals = jest.fn();
  });

  it('should call updateSignals if checkAllAction is not null, not all selected, and localSelectedSignals.length > 0', () => {
    component.totalElements = 2;
    component.localSelectedSignals = [{} as any];
    component.checkAllAction = true;
    component.callUpdateAfterSelectAll();
    expect(component.updateSignals).toHaveBeenCalled();
    // Should NOT set checkAllAction to null since not all selected
    expect(component.checkAllAction).toBe(true);
  });

  it('should call updateSignals if checkAllAction is null and allSelected', () => {
    component.totalElements = 1;
    component.localSelectedSignals = [{} as any];
    component.checkAllAction = null;
    component.callUpdateAfterSelectAll();
    expect(component.updateSignals).toHaveBeenCalled();
    // Should set checkAllAction to null since all selected
    expect(component.checkAllAction).toBe(null);
  });

  it('should set checkAllAction to null if all selected', () => {
    component.totalElements = 2;
    component.localSelectedSignals = [{}, {}] as any;
    component.checkAllAction = true;
    component.updateSignals = jest.fn();
    component.callUpdateAfterSelectAll();
    // Should set checkAllAction to null
    expect(component.checkAllAction).toBe(null);
  });

  it('should not call updateSignals if not matching any condition', () => {
    component.totalElements = 2;
    component.localSelectedSignals = [{} as any];
    component.checkAllAction = null;
    component.callUpdateAfterSelectAll();
    expect(component.updateSignals).not.toHaveBeenCalled();
    // Should not set checkAllAction to null
    expect(component.checkAllAction).toBe(null);
  });
});

  it('ngOnDestroy should destroy gridApi and unsubscribe', () => {
    const sub = new Subscription();
    sub.unsubscribe = jest.fn();
    component.gridApi = mockGridApi;
    component.subscriptionList = [sub];
    component.ngOnDestroy();
    expect(mockGridApi.destroy).toHaveBeenCalled();
    expect(sub.unsubscribe).toHaveBeenCalled();
  });

  it('onSortChanged should update sortColum and call getAllSignals', fakeAsync(() => {
    component.gridApi = mockGridApi;
    component.getAllSignals = jest.fn();
    component.onSortChanged({} as any);
    tick(500);
    expect(component.getAllSignals).toHaveBeenCalled();
  }));

  it('confirmDiscard should call modalService if dirty', () => {
    component.isDirtyPage = true;
    component.modalService = mockModalService;
    component.confirmDiscard();
    expect(mockModalService.toggleDiscardConfirmModal).toHaveBeenCalled();
  });

  // it('discardChanges should reset state and call setTableData', () => {
  //   component.confirmDiscard = jest.fn();
  //   component.setTableData = jest.fn();
  //   component.replaceObjects = jest.fn((a, b) => a);
  //   component.allSignals = [{ modelId: 1, selected: true }];
  //   component.localSelectedSignals = [{ modelId: 1, selected: false }];
  //   component.selectedSignalCount = 1;
  //   component.isDirtyPage = true;
  //   component.discardChanges();
  //   expect(component.confirmDiscard).toHaveBeenCalled();
  //   expect(component.setTableData).toHaveBeenCalled();
  //   expect(component.isDirtyPage).toBe(false);
  // });

  it('calculateSignalCount should update localSelectedSignalCount', () => {
    component.getLocalSelectedCount = jest.fn(() => 1);
    component.getLocalUnselectedCount = jest.fn(() => 0);
    component.selectedSignalCount = 2;
    component.totalElements = 2;
    component.checkAllAction = false;
    component.calculateSignalCount();
    expect(component.localSelectedSignalCount).toBe(1);
    component.checkAllAction = true;
    component.getLocalUnselectedCount = jest.fn(() => 1);
    component.calculateSignalCount();
    expect(component.localSelectedSignalCount).toBe(1);
    // component.checkAllAction = null;
    // component.getLocalUnselectedCount = jest.fn(() => 1);
    // component.calculateSignalCount();
    // expect(component.localSelectedSignalCount).toBe(1);
  });

  it('getLocalSelectedCount and getLocalUnselectedCount should return correct counts', () => {
    component.localSelectedSignals = [{
      selected: true,
      active: false,
      adminInformation: {
        author: '',
        createdDate: 0,
        modifiedBy: '',
        modifiedDate: 0,
        owner: ''
      },
      additionalInfo: {
        Classification: {
          value: '',
          defaultValue: ''
        }
      },
      description: null,
      id: '',
      longName: '',
      metadataInfo: null,
      modelId: '',
      parentModelId: '',
      canId: 0,
      deviceId: null,
      ecuName: '',
      factor: 0,
      faultCodes: null,
      length: 0,
      max: 0,
      min: 0,
      offset: 0,
      parameterType: '',
      periodicityTime: '',
      pgnValue: '',
      rate: null,
      isSelected: false,
      selectedConfigsetModelIds: [],
      sourceAddressCanId: '',
      spnSignalValues: '',
      startBit: 0,
      type: '',
      unit: '',
      signalModelId: null,
      bigEndian: false,
      signed: false,
      selectedDeviceIdConfigset: undefined,
      fe: false
    }];
    expect(component.getLocalSelectedCount()).toBe(1);
  });

  it('onPaginationChanged should update pageNumber/pageSize and call getAllSignals', () => {
    component.getAllSignals = jest.fn();
    component.onPaginationChanged({ pageNumber: 2, pageSize: 10 });
    expect(component.pageNumber).toBe(2);
    expect(component.pageSize).toBe(10);
    expect(component.getAllSignals).toHaveBeenCalled();
  });

  it('onClickSearch should call getAllSignals if searchString changed', () => {
    component.getAllSignals = jest.fn();
    component.searchString = 'abc';
    component.previousSearchString = '';
    component.onClickSearch();
    expect(component.pageNumber).toBe(1);
    expect(component.getAllSignals).toHaveBeenCalled();
    expect(component.previousSearchString).toBe('abc');
  });
});