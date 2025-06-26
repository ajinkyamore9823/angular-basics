import {
  Component,
  Inject,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
} from '@angular/core';
import { HeaderComponent } from '../../../shared/header/header.component';
import { FooterComponent } from '../../../shared/footer/footer.component';
import { BreadcrumbComponent } from '../../../shared/breadcrumb/breadcrumb.component';
import { KpitButtonComponent } from '../../../common/kpit-button/kpit-button.component';
import { LoadingComponent } from '../../../shared/loading/loading.component';
import { ConfigDataService } from '../../../services/config-data.service';
import { BreadcrumbConstants } from '../../../constants/breadcrumb-constants';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { AgGridAngular } from 'ag-grid-angular';
import { GridApi, GridOptions, SortChangedEvent } from 'ag-grid-community';
import { KpitInputComponent } from '../../../common/kpit-input/kpit-input.component';
import { ActivatedRoute } from '@angular/router';
import {
  ToastService,
  ToastTitle,
  ToastType,
} from '../../../services/toast.service';
import { CommonService } from '../../../services/common.service';
import { DefinitionService } from '../../../services/definition.service';
import { RestService } from '../../../services/rest.service';
import { ApiConstants } from '../../../constants/api-constants';
import { ModalService } from '../../../services/modal.service';
import { ConfigurationService } from '../../../services/configuration.service';
import {
  catchError,
  interval,
  map,
  Observable,
  of,
  Subscription,
  switchMap,
  takeWhile,
} from 'rxjs';
import { ConfigurationEnum } from '../../../interfaces/configuration-enum';
import { DefinitionEnum } from '../../../interfaces/definitions-enum';
import {
  BreadcrumbEnum,
  ModalTitleEnum,
} from '../../../interfaces/common-enum';
import { SignalEnum } from '../../../interfaces/signal-enum';
import { PermissionConstants } from '../../../constants/permission-constants';
import { PermissionValidationService } from '../../../services/permission-validation.service';
import { PaginationComponent } from '../../../shared/pagination/pagination.component';
import { ModalComponent } from '../../../shared/modal/modal.component';
import { DirtyComponent } from '../../../interfaces/dirty-component-enum';
import { CheckboxComponent } from '../../../shared/checkbox/checkbox.component';
import { CommonLibModule } from 'common-lib';
interface ISort {
  sort: string;
  colId: string;
}
@Component({
  selector: 'app-network-data-selection',
  standalone: true,
  imports: [
    HeaderComponent,
    FooterComponent,
    BreadcrumbComponent,
    KpitButtonComponent,
    KpitInputComponent,
    LoadingComponent,
    TranslateModule,
    AgGridAngular,
    CommonModule,
    CommonModule,
    ModalComponent,
    PaginationComponent,
    CommonLibModule
  ],
  templateUrl: './network-data-selection.component.html',
  styleUrls: ['./network-data-selection.component.scss'],
})
export class NetworkDataSelectionComponent
  implements OnInit, OnDestroy, DirtyComponent
{
  assetsIcon: any;
  screenName: string;
  breadcrumbMenu: Array<BreadcrumbEnum>;
  loading: any = {
    getAllLoading: false,
    getSelectedLoading: false,
    updateLoading: false,
    getDetailsLoading: true,
  };
  gridOptions: GridOptions;
  tableHeader: Array<any>;
  tableMenus: Array<any>;
  isShowMenu: boolean = false;
  isSaveAttempted: boolean = false;
  allSignals: Array<SignalEnum>;
  modalButtons: Array<any>;
  discardConfirmTitles: ModalTitleEnum = {
    title: 'leavePagePopup.confirm',
    subTitle: 'addConfig.modal.discardConfirm',
  };

  saveChangesTitle: ModalTitleEnum = {
    title: 'saveChanges.title',
    subTitle: 'saveChanges.msg',
  };

  isDirtyPage: boolean = false;
  isFilter: boolean = false;
  permissionSave: boolean = false;
  permissionUpdate: boolean = false;

  gridApi: GridApi;
  pageNumber: number = 1;
  pageSize: number = 50;
  totalElements = 0;
  sortColum: ISort = {
    colId: '',
    sort: 'ASC',
  };

  rowSelection: 'single' | 'multiple' = 'multiple';
  localSelectedSignals: Array<SignalEnum> = [];
  searchString: string = '';
  isSearchedRes: boolean = false;
  previousSearchString: string = '';
  subscriptionList: Subscription[] = [];
  params: any;
  selectedSignalCount: number = 0;
  localSelectedSignalCount: number = 0;
  updateCount: number = 0;
  shiftKeyDown: boolean = false;
  timeoutId: any = null;
  isFilterModal: boolean = false;
  selectAll: boolean = false;
  checkAllAction: boolean | null = null;
  isCallSelectAllAPI: string | null = null;
  updatedSignals: SignalEnum[] = [];

  constructor(
    @Inject(PLATFORM_ID) private platformId: object,
    public dataSharingService: ConfigDataService,
    private permissionValidationService: PermissionValidationService,
    public commonService: CommonService,
    public translateService: TranslateService,
    private definitionService: DefinitionService,
    public toastService: ToastService,
    private restService: RestService,
    public modalService: ModalService,
    private configService: ConfigurationService,
    @Inject(ActivatedRoute) private route: ActivatedRoute,
  ) {}

  isDirty = () => {
    return this.isDirtyPage;
  };

  private configDataSubscription: Subscription;
  /**
   *
   * getConfig
   *  */
  getConfig = () => {
    // private configDataSubscription: Subscription;
    this.configDataSubscription =
      this.dataSharingService?.sharedData$?.subscribe((data) => {
        this.assetsIcon = data?.['assets_icon'];
        this.modalButtons = data?.['modalButtons'];
        this.tableMenus = data?.['signalColumn'];
        this.setColDef(data);
      });
    this.subscriptionList.push(this.configDataSubscription);
  };
  /**
   *
   * ngOnInit
   *  */
  ngOnInit(): void {
    const sub = this.route.params.subscribe((params) => {
      this.params = params;
      const allowedPermissions_save: string[] = [
        PermissionConstants.PERMISSION_UPDATE_NET_SEL,
      ];
      this.permissionSave = this.permissionValidationService.validatePermission(
        allowedPermissions_save,
      );

      this.screenName = BreadcrumbConstants?.screenTitles?.CONFIG_DEF_NETWORK;
      this.setTableDef();
      this.getConfigDetail();
      this.getConfig();
    });
    this.subscriptionList.push(sub);
  }

  /**  method to set breadcrumb menu. */
  setBreadCrumbMenu(detail: ConfigurationEnum, configDef: DefinitionEnum) {
    this.breadcrumbMenu = this.commonService?.processBreadcrumbMenu(
      BreadcrumbConstants?.netWork_data_selection,
      detail,
      configDef,
    );
  }

  /**  method to set ag grid table definition.*/
  setTableDef() {
    if (isPlatformBrowser(this.platformId)) {
      this.gridOptions = <GridOptions>{
        pagination: false,
        onCellKeyDown: this.onCellKeyDown.bind(this),
        onRowSelected: this.onRowSelected.bind(this),
        rowData: [],
        rowBuffer: 500,
        enableCellTextSelection: this.commonService.textSelection(),
      };
    }
  }

  onCellKeyDown(event: any) {
    if (event?.event['shiftKey']) {
      this.shiftKeyDown = true;
    } else {
      this.shiftKeyDown = false;
    }
  }
  /**  method to set ag grid table column definition  */
  setColDef(shared: any) {
    const data = shared?.['networkDataSelectionHeaders']?.map((i: any) => {
      const data = i;
      data.title = this.translateService.instant(i?.title);
      return data;
    });
    this.tableHeader = data;
    this.tableMenus = data;
    const cellRules = {
      'rag-red': (params: any) => this.isSaveAttempted && !params.value,
    };
    const columns = [
      {
        headerName: '',
        field: 'select',
        flex: 0.5,
        checkboxSelection: true,
        hide: false,
        sortable: false,
        resizable: false,
        headerComponent: CheckboxComponent,
        headerComponentParams: {
          checked: this.selectAll,
          disabled: false,
          onHeaderCheckboxToggle: (checked: boolean) =>
            this.onCheckboxChanged(checked),
        },
      },
      {
        headerName: data && data[1]?.title,
        field: 'longName',
        flex: 2,
        unSortIcon: true,
        hide: false,
        // comparator: AgGridUtils.customComparator,
      },
      {
        headerName: data && data[2]?.title,
        field: 'unit',
        flex: 1,
        unSortIcon: true,
        hide: false,
        // comparator: AgGridUtils.customComparatorSymbols,
      },
      {
        headerName: data && data[3]?.title,
        field: 'type',
        flex: 1,
        unSortIcon: true,
        hide: false,
        // comparator: AgGridUtils.customComparator,
      },
      {
        headerName: data && data[4]?.title,
        field: 'sourceAddressCanId',
        flex: 1,
        unSortIcon: true,
        hide: false,
        // comparator: AgGridUtils.customComparator,
      },
      {
        headerName: data && data[5]?.title,
        field: 'spnSignalValues',
        flex: 1,
        unSortIcon: true,
        hide: false,
        // comparator: AgGridUtils.numberComparator,
      },
      {
        headerName: data && data[6]?.title,
        field: 'pgnValue',
        flex: 1,
        unSortIcon: true,
        hide: false,
        // comparator: AgGridUtils.numberComparator,
      },
      {
        headerName: data && data[7]?.title,
        field: 'periodicityTime',
        flex: 1,
        editable: false, // make it editable to true
        unSortIcon: true,
        cellEditor: 'agNumberCellEditor',
        hide: false,
        cellEditorParams: {
          precision: 0,
        },
        cellClassRules: cellRules,
        resizable: false,
        // comparator: AgGridUtils.numberComparator,
      },
      {
        headerName: data && data[8]?.title,
        field: 'classification',
        flex: 1,
        unSortIcon: true,
        hide: false,
        // comparator: AgGridUtils.customComparator,
      },
    ];
    this.gridOptions.columnDefs = columns;
  }

  onCheckboxChanged(event: boolean) {
    this.checkAllAction = event;
    this.selectAll = event;
    if (event) {
      this.gridApi.selectAll();
      this.localSelectedSignalCount = this.totalElements;
    } else {
      this.gridApi.deselectAll();
      this.localSelectedSignalCount = 0;
    }
    this.localSelectedSignals = [];
    this.isDirtyPage = true;
  }

  getSelectedSignalString() {
    const { localSelectedSignalCount, totalElements } = this;

    if (this.isSearchedRes) {
      return ` ${this.localSelectedSignalCount}`;
    }

    if (this.isFilter) {
      return ` ${this.localSelectedSignalCount}`;
    }

    if (this.updateCount > 0) {
      return ` ${this.updateCount} / ${totalElements}`;
    }

    return ` ${localSelectedSignalCount} / ${totalElements}`;
  }

  replaceObjects(
    responseArray: SignalEnum[],
    localSelectedArray: SignalEnum[],
  ) {
    responseArray.forEach((responseObj, index) => {
      const localObj = localSelectedArray.find(
        (localObj) => localObj.modelId === responseObj.modelId,
      );

      if (localObj) {
        responseArray[index] = localObj;
      } else if (this.checkAllAction !== null) {
        // If checkAll is not null and localObj is not found, update 'selected' key
        responseArray[index] = {
          ...responseObj,
          selected: this.checkAllAction,
        };
      } else {
        responseArray[index] = {
          ...responseObj,
        };
      }
    });

    return responseArray;
  }

  updatePageStatus = () => {
    if (
      this.localSelectedSignals.length > 0 ||
      (this.selectedSignalCount === 0 && this.checkAllAction === true) ||
      (this.selectedSignalCount > 0 && this.checkAllAction == false)
    ) {
      this.isDirtyPage = true;
    } else {
      this.isDirtyPage = false;
    }
  };

  updateSignalList = (event: any) => {
    const rowData = event?.node?.data;
    const nodeSelected = event?.node?.selected;
    const dataSelected = event?.data?.data?.selected;
    const checkAll = this.checkAllAction;

    const signalData = {
      ...rowData?.data,
      isSelected: nodeSelected,
      selected: nodeSelected,
    };

    const existingItemIndex = this.localSelectedSignals.findIndex(
      (item: SignalEnum) => item.modelId === signalData.modelId,
    );

    // Only push/update if selection state has changed
    if (
      nodeSelected !== dataSelected ||
      (nodeSelected !== checkAll && checkAll !== null)
    ) {
      rowData.selected = nodeSelected;

      if (existingItemIndex !== -1) {
        this.localSelectedSignals[existingItemIndex] = signalData;
      } else {
        this.localSelectedSignals.push(signalData);
      }
    } else if (existingItemIndex !== -1) {
      this.localSelectedSignals.splice(existingItemIndex, 1);
    }

    if (nodeSelected) {
      this.localSelectedSignalCount++;
    } else {
      this.localSelectedSignalCount--;
    }

    if (
      !this.isFilter &&
      this.getLocalSelectedCount() === this.totalElements &&
      this.searchString.length === 0
    ) {
      this.setSelectAllStatus(true);
    } else {
      this.setSelectAllStatus(false);
    }

    this.updatePageStatus();
  };

  onPressOk = () => {
    this.isFilterModal = false;
  };
  /**  method to get selected rows on checkbox check. */
  onRowSelected(event: any) {
    if (event.source !== 'api') {
      if (this.permissionSave) {
        if (event.source === 'spaceKey') {
          this.updateSignalList(event);
        }

        if (event?.source === 'checkboxSelected' && this.shiftKeyDown) {
          this.updateSignalList(event);
        }

        if (event?.source === 'checkboxSelected' && !this.shiftKeyDown) {
          this.updateSignalList(event);
        }
      } else {
        const rowNode = event.node;
        rowNode.setSelected(event?.data?.data?.selected);
        this.toastService.showToast(
          ToastTitle.unAuth,
          'You are not Authorized to Update signals! ',
          ToastType.Error,
        );
      }
    }
  }

  /** method for validation isNumber */
  isOnlyNumbers(inputString: string) {
    const pattern = /^[0-9]+$/;
    return pattern.test(inputString);
  }

  /**  method to set gridAPI when grid is ready. */
  onGridReady(params: any) {
    this.gridApi = params.api;
    this.getAllSignals();
  }

  /** method to toggle table column select popup */
  setMenu() {
    this.isShowMenu = !this.isShowMenu;
  }

  /** method to set value to tableMenuArray */
  onSelectMenu(event: Event, i: number) {
    if (i >= 0 && i < this.tableMenus?.length) {
      const inputValue = (event.target as HTMLInputElement)?.checked;
      this.tableMenus[i]['selected'] = inputValue;
    }
  }

  /** method to set selected column to ag grid */
  applyColumns() {
    const columnData = this.gridOptions.columnDefs;
    const menuLookup: any = {};
    this.tableMenus?.forEach((menu) => {
      menuLookup[menu.title] = menu;
    });
    columnData?.forEach((def: any) => {
      const menu = menuLookup[def.headerName];
      if (menu) {
        this.gridApi?.setColumnsVisible([def.field], menu.selected);
      }
    });

    this.setMenu();
  }

  /** method to search signal */
  onSearch(value: string) {
    const inputValue = value?.trim()?.replace(/\s+/g, ' ');
    this.searchString = inputValue;
  }

  /** method to modify object and set data to sg grid */
  setTableData(data: Array<SignalEnum>) {
    const finalTableData = data?.map((item: SignalEnum) => ({
      selected: item.selected,
      longName: item.longName,
      unit: item.unit,
      type: item.type,
      sourceAddressCanId: item.sourceAddressCanId,
      spnSignalValues: item.spnSignalValues,
      pgnValue: item.pgnValue,
      periodicityTime: item.periodicityTime,
      classification: item?.additionalInfo?.Classification?.value
        ? item?.additionalInfo?.Classification?.value?.toLowerCase()
        : item?.additionalInfo?.Classification?.defaultValue?.toLowerCase(),
      modelId: item.modelId,
      data: this.allSignals.find((i) => i.modelId === item.modelId),
    }));
    this.gridApi?.setGridOption('rowData', finalTableData);
    this.setSelectedRows();
  }

  /** method to select checkbox if flag is true */
  setSelectedRows() {
    this.gridApi?.forEachLeafNode((node) => {
      if (node.data) {
        node?.setSelected(node.data.selected);
      }
    });
  }

  /** method to filter selected signals   */
  filterSignals() {
    if (this.isDirtyPage) {
      this.isFilterModal = true;
      return;
    }

    this.isFilter = !this.isFilter;
    this.pageNumber = 1;
    this.getAllSignals();
  }

  /** method to call get configuration details api  */
  getConfigDetail() {
    const sub = this.configService
      ?.getConfigDef(this.params['id1'])
      ?.subscribe({
        next: (data) => {
          this.loading.getDetailsLoading = false;
          const configDetail = data.data[0];
          this.getDefDetail(configDetail);
        },
        error: (e) => {
          this.loading.getDetailsLoading = false;
          this.commonService.showErrorMessage(e);
        },
      });
    this.subscriptionList.push(sub);
  }

  /** method to export signals into csv file  */
  exportSignals() {
    this.gridApi?.exportDataAsCsv();
  }

  /** method to call get definition details  api */
  getDefDetail(details: ConfigurationEnum) {
    const getDef = this.definitionService
      ?.getDefinition(this.params['id2'])
      ?.subscribe({
        next: (response) => {
          this.loading.getDetailsLoading = false;
          if (response?.status) {
            const data = response.newEntity;
            this.setBreadCrumbMenu(details, data);
            this.definitionService?.setEditDefinition(data);
          }
        },
        error: (e) => {
          this.loading.getDetailsLoading = false;
          this.commonService.showErrorMessage(e);
        },
      });
    this.subscriptionList.push(getDef);
  }

  /** method to call get all signals api   */
  getAllSignals() {
    this.loading.getAllLoading = true;
    const body = {
      searchData: this.searchString,
      pageSize: this.pageSize,
      pageNumber: this.pageNumber,
      selected: this.isFilter,
      sortingData: {
        sortBy: this.sortColum?.sort ? this.sortColum.colId : '',
        sortOrder: this.sortColum?.sort.toUpperCase(),
      },
    };

    if (this.searchString.length > 0) {
      this.isSearchedRes = true;
    }
    const url =
      ApiConstants.getBaseUrl() +
      ApiConstants.endPoints.signals +
      `?parentModelId=${this.params['id1']}&configDefId=${this.params['id2']}`;
    const apiGet = this.restService?.doPost(url, body).subscribe({
      next: (response) => {
        this.loading.getAllLoading = false;
        if (response) {
          const data = response?.newEntity;
          this.allSignals = data?.content;
          this.totalElements = data?.totalElements;
          if (data.content.length > 0) {
            if (this.searchString.length === 0) {
              this.isSearchedRes = false;
            }
            const getUnique = this.replaceObjects(
              JSON.parse(JSON.stringify(data.content)),
              this.localSelectedSignals,
            );
            this.updatedSignals = getUnique;
            this.setTableData(getUnique);
          } else {
            this.setTableData([]);
          }
          this.getSelectSignalCount();
        }
      },
      error: (e) => {
        this.loading.getAllLoading = false;
        this.commonService.showErrorMessage(e);
      },
    });
    this.subscriptionList.push(apiGet);
  }

  /**
   *
   * checkIsValid
   *  */
  checkIsValid(arr: Array<any>) {
    let isValid = true;
    arr?.forEach((row) => {
      if (!row['periodicityTime']) {
        isValid = false;
        this.toastService.showToast(
          ToastTitle.Error,
          'networkSignal.errorValue',
          ToastType.Error,
        );
      }
    });
    return isValid;
  }

  callSaveAPI = () => {
    if (
      this.checkAllAction !== null ||
      this.totalElements === this.localSelectedSignals.length
    ) {
      if (this.selectedSignalCount !== 0 && this.checkAllAction !== false) {
        this.onSelectAllSignals();
      } else {
        this.onSelectAllSignals();
      }
    } else {
      if (this.localSelectedSignals.length > 0) {
        this.updateSignals();
      }
    }
  };

  showSaveToast() {
    this.toastService.showToast(
      ToastTitle.Success,
      'toast.msg.saveSignals',
      ToastType.Success,
    );
  }
  /** method to update signal api   */
  updateSignals() {
    this.loading.updateLoading = true;
    const url =
      ApiConstants.getBaseUrl() +
      ApiConstants.endPoints.networkSignal +
      `?configDefId=${this.params['id2']}`;

    const update = this.restService
      .doUpdate(url, this.localSelectedSignals)
      ?.subscribe({
        next: (response) => {
          if (response.status) {
            this.getAllSignals();
            this.localSelectedSignals = [];
            this.isCallSelectAllAPI = null;
            this.showSaveToast();
            this.isDirtyPage = false;
            this.loading.updateLoading = false;
          }
        },
        error: (e) => {
          this.loading.updateLoading = false;

          this.commonService.showErrorMessage(e);
        },
      });
    this.subscriptionList.push(update);
  }

  getSelectSignalCount() {
    const url =
      ApiConstants.getBaseUrl() +
      ApiConstants.endPoints.networkSignal +
      `/count?configDefId=${this.params['id2']}`;
    this.restService.doGet(url)?.subscribe({
      next: (response) => {
        if (response.status) {
          const count = response.newEntity;
          this.selectedSignalCount = count;

          this.updateCount = 0;

          if (
            count === this.totalElements &&
            (this.checkAllAction == true || this.checkAllAction == null) &&
            this.localSelectedSignals.length === 0 &&
            this.searchString.length === 0 &&
            !this.isFilter
          ) {
            this.setSelectAllStatus(true);
          } else if (
            !this.isFilter &&
            this.localSelectedSignalCount === this.totalElements &&
            this.checkAllAction === true
          ) {
            this.setSelectAllStatus(true);
          } else {
            this.setSelectAllStatus(false);
          }
          this.calculateSignalCount();
        }
      },
      error: (e) => {
        this.commonService.showErrorMessage(e);
      },
    });
  }

  getSelectSignalCount$(): Observable<number> {
    const url =
      ApiConstants.getBaseUrl() +
      ApiConstants.endPoints.networkSignal +
      `/count?configDefId=${this.params['id2']}`;

    return this.restService.doGet(url).pipe(
      map((response: any) => {
        if (response.status) {
          return response.newEntity;
        } else {
          throw new Error('Invalid response');
        }
      }),
      catchError((error) => {
        this.commonService.showErrorMessage(error);
        return of(0);
      }),
    );
  }

  pollUntilCountMatches(selectAll: boolean, totalElement: number) {
    interval(1000)
      .pipe(
        switchMap(() => this.getSelectSignalCount$()),
        takeWhile((count) => {
          const shouldContinue =
            this.checkAllAction == null
              ? count !== this.selectedSignalCount
              : this.checkAllAction
                ? count !== this.selectedSignalCount
                : this.checkAllAction
                  ? count !== totalElement
                  : this.checkAllAction == false
                    ? count !== this.selectedSignalCount
                    : count !== 0;

          if (!shouldContinue) {
            this.callUpdateAfterSelectAll();
            this.isCallSelectAllAPI = null;
            this.checkAllAction = null;
            this.updateCount = 0;
            this.showSaveToast();
            this.getAllSignals();
          }
          return shouldContinue;
        }, true),
      )
      .subscribe((count) => {
        this.updateCount = count;
        this.selectedSignalCount = count;
        this.calculateSignalCount();
        if (!this.isFilter && count === this.totalElements) {
          this.setSelectAllStatus(true);
        } else {
          this.setSelectAllStatus(false);
        }
      });
  }

  setSelectAllStatus = (value: boolean) => {
    const column = this.gridApi.getColumn('select');
    const colDef = column?.getColDef();
    if (colDef && colDef.headerComponentParams) {
      colDef.headerComponentParams = {
        ...colDef.headerComponentParams,
        checked: value,
        disabled: this.searchString.length > 0 ? true : false,
      };
    }
    this.gridApi.refreshHeader();
  };

  onSelectAllSignals() {
    this.loading.getAllLoading = true;
    this.isDirtyPage = false;
    const url =
      ApiConstants.getBaseUrl() +
      ApiConstants.endPoints.networkSignal +
      `/all?configDefId=${this.params['id2']}&selection=${this.selectAll}`;
    this.restService.doUpdate(url)?.subscribe({
      next: (response) => {
        if (response.status) {
          if (!this.selectAll) this.isFilter = false;
          const count =
            this.checkAllAction === false
              ? 0
              : this.checkAllAction === null
                ? this.localSelectedSignals.length
                : this.totalElements;
          this.pollUntilCountMatches(this.selectAll, count);
        }
      },
      error: (e) => {
        this.loading.getAllLoading = false;
        this.commonService.showErrorMessage(e);
      },
    });
  }

  callUpdateAfterSelectAll() {
    const allSelected = this.totalElements === this.localSelectedSignals.length;

    if (
      (this.checkAllAction !== null &&
        !allSelected &&
        this.localSelectedSignals.length > 0) ||
      (this.checkAllAction === null && allSelected)
    ) {
      this.updateSignals();
    }

    if (this.totalElements === this.localSelectedSignals.length) {
      this.checkAllAction = null;
    }
  }

  ngOnDestroy(): void {
    if (this.gridApi && !this.gridApi.isDestroyed()) {
      this.gridApi.destroy();
    }

    this.subscriptionList.forEach((subscription) => {
      if (subscription && typeof subscription.unsubscribe === 'function') {
        subscription.unsubscribe();
      }
    });
  }

  onSortChanged(event: SortChangedEvent) {
    console.log('Sort event:', event);
    const sortModel = this.gridApi
      ?.getColumnState()
      ?.find((i) => i.sort) as ISort;

    const sortQuery: ISort = {
      colId: sortModel ? sortModel.colId : '',
      sort: sortModel ? sortModel.sort : 'ASC',
    };
    this.sortColum = sortQuery;
    setTimeout(() => {
      this.getAllSignals();
    }, 500);
  }

  /** method to toggle discard confirmation popup  */
  confirmDiscard() {
    if (this.isDirtyPage) {
      this.modalService.toggleDiscardConfirmModal();
    }
  }

  /** method to discard changes  */
  discardChanges() {
    this.confirmDiscard();

    this.localSelectedSignalCount = this.selectedSignalCount;

    this.localSelectedSignals = [];
    this.isCallSelectAllAPI = null;
    this.checkAllAction = null;

    const getUnique = this.replaceObjects(
      JSON.parse(JSON.stringify(this.allSignals)),
      this.localSelectedSignals,
    );

    this.setTableData(getUnique);
    this.isDirtyPage = false;
  }

  calculateSignalCount = () => {
    const selectedCount = this.getLocalSelectedCount();
    const unselectedCount = this.getLocalUnselectedCount();

    if (this.checkAllAction === false && selectedCount > 0) {
      this.localSelectedSignalCount = selectedCount;
      return;
    } else if (this.checkAllAction === false && selectedCount === 0) {
      this.localSelectedSignalCount = 0;
      return;
    } else if (this.checkAllAction === true && unselectedCount > 0) {
      this.localSelectedSignalCount = this.totalElements - unselectedCount;
      return;
    } else if (this.checkAllAction === true && selectedCount === 0) {
      this.localSelectedSignalCount =
        this.totalElements - unselectedCount + selectedCount;
      return;
    } else if (this.checkAllAction == null && unselectedCount > 0) {
      this.localSelectedSignalCount =
        this.selectedSignalCount + selectedCount - unselectedCount;
      return;
    } else {
      const count = this.selectedSignalCount - unselectedCount;
      this.localSelectedSignalCount = count + selectedCount;
    }
  };

  getLocalSelectedCount = () => {
    const data = this.localSelectedSignals.filter((obj) => obj.selected);
    return data.length;
  };

  getLocalUnselectedCount = () => {
    const data = this.localSelectedSignals.filter((obj) => !obj.selected);
    return data.length;
  };

  onPaginationChanged(event: any) {
    this.pageNumber = event.pageNumber;
    this.pageSize = event.pageSize;
    this.getAllSignals();
  }

  onClickSearch() {
    if (this.searchString !== this.previousSearchString) {
      this.pageNumber = 1;
      this.getAllSignals();
      this.previousSearchString = this.searchString;
    }
  }
}
