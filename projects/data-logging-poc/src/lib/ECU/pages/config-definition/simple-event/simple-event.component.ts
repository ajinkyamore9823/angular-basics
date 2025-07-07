/* eslint-disable @typescript-eslint/prefer-as-const */
import {
  Component,
  ElementRef,
  HostListener,
  Inject,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  ViewChild,
} from '@angular/core';
import { FooterComponent } from '../../../shared/footer/footer.component';
import { BreadcrumbComponent } from '../../../shared/breadcrumb/breadcrumb.component';
import { KpitButtonComponent } from '../../../common/kpit-button/kpit-button.component';
import { KpitInputComponent } from '../../../common/kpit-input/kpit-input.component';
import { LoadingComponent } from '../../../shared/loading/loading.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { AgGridAngular, AgGridModule } from 'ag-grid-angular';
import { CommonModule, NgFor, NgIf, isPlatformBrowser } from '@angular/common';
import { HeaderComponent } from '../../../shared/header/header.component';
import { ConfigDataService } from '../../../services/config-data.service';
import { CommonService } from '../../../services/common.service';
import { DefinitionService } from '../../../services/definition.service';
import {
  ToastService,
  ToastTitle,
  ToastType,
} from 'common-lib';
import { ActivatedRoute } from '@angular/router';
import { RestService } from '../../../services/rest.service';
import { ConfigurationService } from '../../../services/configuration.service';
import {
  CellClickedEvent,
  GridApi,
  GridOptions,
  IRowNode,
} from 'ag-grid-community';
import { BreadcrumbConstants } from '../../../constants/breadcrumb-constants';
import { ModalComponent } from '../../../shared/modal/modal.component';
import { ModalService } from '../../../services/modal.service';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  BreadcrumbEnum,
  ModalTitleEnum,
  SelectOption,
} from '../../../interfaces/common-enum';
import { KpitSelectComponent } from '../../../common/kpit-select/kpit-select.component';
import { ApiConstants } from '../../../constants/api-constants';
import { DirtyComponent } from '../../../interfaces/dirty-component-enum';
import { Subscription } from 'rxjs';
import { RadioButtonComponent } from '../../../shared/radio-button/radio-button.component';
import {
  AgGridSelectedSignalEnum,
  AgGridSimpleEventEnum,
  SimpleEventEnum,
} from '../../../interfaces/simple-events-enum';
import { ConfigurationEnum } from '../../../interfaces/configuration-enum';
import { DefinitionEnum } from '../../../interfaces/definitions-enum';
import { SignalEnum } from '../../../interfaces/signal-enum';
import { PermissionConstants } from '../../../constants/permission-constants';
import { PermissionValidationService } from '../../../services/permission-validation.service';
import { PaginationComponent } from '../../../shared/pagination/pagination.component';
import { AgGridUtils } from '../../../utils/ag-grid-utils';
import { CommonLibModule } from 'common-lib';

@Component({
  selector: 'app-simple-event',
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
    NgIf,
    NgFor,
    ModalComponent,
    ReactiveFormsModule,
    KpitSelectComponent,
    AgGridModule,
    PaginationComponent,
    CommonLibModule
  ],
  templateUrl: './simple-event.component.html',
  styleUrls: ['./simple-event.component.scss'],
})
export class SimpleEventComponent implements OnInit, DirtyComponent, OnDestroy {
  validations: Array<any>;
  @ViewChild('dorpDown') dorpDown!: ElementRef;

  constructor(
    @Inject(PLATFORM_ID) private platformId: object,
    public dataSharingService: ConfigDataService,
    public commonService: CommonService,
    public translationService: TranslateService,
    private definitionService: DefinitionService,
    private permissionValidationService: PermissionValidationService,
    public toastService: ToastService,
    private route: ActivatedRoute,
    private restService: RestService,
    private configService: ConfigurationService,
    public modalService: ModalService,
    public fb: FormBuilder,
    public elementRef: ElementRef,
  ) {
    this.validations = [
      this.commonService.maxLengthValidator(255),
      Validators.pattern(/^[a-zA-Z0-9 ]*$/),
      this.commonService.spaceOnlyValidator,
    ];
  }
  assetsIcon: any;
  screenName: string;
  breadcrumbMenu: Array<BreadcrumbEnum>;
  tableHeader: Array<any>;
  modalButtons: Array<any>;
  submitted: boolean = false;
  permission_add: boolean = true;
  permission_delete: boolean = true;
  permission_update: boolean = true;
  permission_view: boolean = true;
  currentPage: number = 1;
  pageSize: number = 50;
  totalItems: number = 0;
  pagedEvents: Array<any> = [];
  isDeleteCancel: boolean = false;
  isDiscardConfirm: boolean = false;

  deleteConfirmTitles: ModalTitleEnum = {
    title: 'leavePagePopup.confirm',
    subTitle: 'addConfig.modal.deleteEventConfirm',
  };
  discardConfirmTitles: ModalTitleEnum = {
    title: 'leavePagePopup.confirm',
    subTitle: 'addConfig.modal.discardConfirm',
  };
  signalModal = {
    title: 'simpleEvent.signalModal.title',
  };
  gridOptions: GridOptions;
  gridOptionsSignal: GridOptions;

  rowSelection: 'multiple' = 'multiple';
  gridApi: GridApi;
  signalGridAPI: GridApi;
  signalTableHead: any;
  allDevice: string = 'allDevices';
  allParameters: string = 'allParameters';

  loading: any = {
    getDetailsLoading: true,
    getSelectedLoading: false,
    updateLoading: false,
    deleteLoading: false,
    spnLoading: false,
  };
  modalTitles: ModalTitleEnum;

  eventTypes: any;
  selectedEventType: SelectOption;

  sourceAddress: Array<SelectOption>;
  selectSourceAddress: SelectOption;

  dataTypes: Array<SelectOption>;
  selectedDataType: SelectOption;

  operators: Array<SelectOption>;
  selectOperator: SelectOption;

  spns: Array<SelectOption>;
  selectedSpns: SelectOption;

  form: FormGroup = new FormGroup({
    eventId: new FormControl(''),
    description: new FormControl(''),
    eventType: new FormControl(''),
    spn: new FormControl(''),
    fmi: new FormControl(''),
    sourceAddress: new FormControl(''),
    signal: new FormControl(''),
    operator: new FormControl(''),
    dataType: new FormControl(''),
    threshold: new FormControl(''),
  });

  selectedFmi: string = '';
  showFmi: boolean = false;

  fmiList: string[];

  evType: string = 'PARAMETER_COMPARE_WITH_VALUE';
  params: any;

  selectedRowData: Array<any>;

  selectedSignal: AgGridSelectedSignalEnum;
  signals: Array<any>;

  simpleEvents: Array<any>;
  eventsToDelete: Array<any>;

  editEvent: boolean = false;
  isSignalpopupOpen: boolean = false;
  selectedEditEvent: any;
  updateTitle = {
    title: 'simpleEvent.modal.updateTitle',
    subTitle: 'simpleEvent.modal.updateSubTitle',
  };

  allFMIs = 'allFMIs';
  localUpdate: boolean = false;
  allSignals = [];
  lastSignalTriggerElement: HTMLElement | null = null;

  /**  method to hide fmi dropdown. */

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.showFmi = false;
    }
  }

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
        const eventListData = data?.['simpleEvent'];
        this.fmiList = eventListData?.fmiData;
        this.eventTypes = this.createOperatorData(eventListData?.types);
        this.operators = this.createOperatorData(
          eventListData?.operators,
        ) as any;

        this.dataTypes = this.createDropdownData(eventListData?.dataTypes);

        this.modalTitles = {
          title: data?.['modalConstants']?.addSamplingEvent,
          subTitle: data?.['modalConstants']?.addSamplingSubEvent,
        };

         let tableHead  = [];
         this.translationService.get(data['simpleEventTableHead']).subscribe((translations: any) => {
          tableHead = data['simpleEventTableHead'].map((key: string) => translations[key]);
        });

        this.setGridDef(tableHead);

        this.translationService.get(data['simpleEventSignalTableHead']).subscribe((translations: any) => {
           this.signalTableHead= data['simpleEventSignalTableHead'].map((key: string) => translations[key]);
        });
      });
  };
  /**
   *
   *  method ngOnInit.
   *
   * */

  ngOnInit(): void {
    const allowedPermissions_add: string[] = [
      PermissionConstants.PERMISSION_CREATE_SIMPLE_EVENT,
    ];
    this.permission_add = this.permissionValidationService.validatePermission(
      allowedPermissions_add,
    );

    const allowedPermissions_view: string[] = [
      PermissionConstants.PERMISSION_VIEW_ALL_SIMPLE_EVENT,
    ];
    this.permission_view = this.permissionValidationService.validatePermission(
      allowedPermissions_view,
    );

    const allowedPermissions_delete: string[] = [
      PermissionConstants.PERMISSION_DELETE_SIMPLE_EVENT,
    ];
    this.permission_delete =
      this.permissionValidationService.validatePermission(
        allowedPermissions_delete,
      );

    const allowedPermissions_update: string[] = [
      PermissionConstants.PERMISSION_UPDATE_SIMPLE_EVENT,
    ];
    this.permission_update =
      this.permissionValidationService.validatePermission(
        allowedPermissions_update,
      );

    this.getConfig();
    this.screenName = BreadcrumbConstants?.screenTitles?.SIMPLE_EVENT;

    this.getConfigDetail();
    this.setFormDef();
    this.setSignalGridDef();
    this.updateValidation();
    this.onChangeFMI();

    if (this.permission_add || this.permission_update) {
      this.getSelectedSignals();
      this.getSpnValues();
      this.getSourcesAddress();
    }
    this.eventIdValidation();
    this.dataTypeValidator();
  }
  /**
   *
   *  method createOperatorData.
   *
   * */

  createOperatorData(operators: any) {
    return (
      operators &&
      Object?.entries(operators)?.map(([value, label]) => ({
        label,
        value,
      }))
    );
  }

  /**
   *
   *  method onCellKeyDown.
   *
   * */

  onCellKeyDown(params: any) {
    const id = params.column.colId;
    if (params?.event?.target instanceof HTMLInputElement) {
      if (id?.toString() === 'description') {
        const rowNode = this.gridApi?.getRowNode(params?.rowIndex);

        const updatedData = {
          action: '...',
          definition: rowNode?.data.definition,
          description: params?.event?.target?.value,
          eventId: rowNode?.data?.eventId,
          eventType: rowNode?.data?.eventType,
          sourceAddress: rowNode?.data?.sourceAddress,
          operations: this.parseOperationsString(rowNode?.data.definition),
        };
        const rowData = {
          ...updatedData,
          value: rowNode?.data?.value,
          updates: updatedData,
        };

        if (rowNode) {
          // Update the row data
          rowNode.setData(Object.assign(rowNode.data, rowData));

          // Refresh the grid
          this.gridApi?.refreshCells({ rowNodes: [rowNode] });
        }

        this.form.markAsDirty();
      }
    }

    if (
      id?.toString() === 'action' &&
      params.event &&
      params.event.key === 'Enter'
    ) {
      params.event.preventDefault();
      this.onCellClicked(params);
    }
  }
  /**
   *
   *  method setGridDef.
   *
   * */
  setGridDef(tableHead: Array<string>) {
    if (isPlatformBrowser(this.platformId)) {
      this.gridOptions = <GridOptions>{
        pagination: false,
        onRowSelected: this.onSelectEventRow.bind(this),
        onCellKeyDown: this.onCellKeyDown.bind(this),
        rowData: [],
        enableCellTextSelection: this.commonService.textSelection(),
      };

      this.gridOptions.columnDefs = [
        {
          headerName: '',
          field: 'selected',
          flex: 0.5,
          checkboxSelection: true,
          sortable: false,
          resizable: false,
        },
        {
          headerName: tableHead && tableHead[1],
          field: 'eventId',
          flex: 2,
          unSortIcon: true,
        },
        {
          headerName: tableHead && tableHead[2],
          field: 'description',
          flex: 1,
          unSortIcon: true,
        },
        {
          headerName: tableHead && tableHead[3],
          field: 'eventType',
          flex: 2,
          unSortIcon: true,
        },
        {
          headerName: tableHead && tableHead[4],
          field: 'definition',
          flex: 2,
          unSortIcon: true,
        },
        {
          headerName: tableHead && tableHead[5],
          flex: 1,
          field: 'action',
          cellStyle: {
            'font-size': '20px',
            'font-weight': '900',
            'text-align': 'center',
            cursor: 'pointer',
          },

          onCellClicked: this.onCellClicked.bind(this),
          resizable: false,
        },
      ];
    }
  }

  /**
   *
   *  method onCellClicked.
   *
   * */
  onCellClicked(event: CellClickedEvent) {
    this.isDeleteCancel = false;
    this.isDiscardConfirm = false;
    if (this.permission_update) {
      this.editEvent = true;
      if (event.data.updates) {
        this.setEventDataToForm({ value: { ...event.data.updates } });
      } else {
        this.setEventDataToForm(event.data);
      }
      this.selectedEditEvent = event;
      this.onClickEdit();
    } else {
      this.showToast(
        ToastTitle.unAuth,
        'You are not authorized to perform this action.',
        ToastType.Error,
      );
    }
  }
  /**
   *
   *  method getEventType.
   *
   * */
  getEventType(type: string) {
    return this.eventTypes?.filter((item) => item?.value === type)[0];
  }
  /**
   *
   *  method getSourceAddress.
   *
   * */
  getSourceAddress(address: string) {
    return this.sourceAddress?.filter((item) => item?.value === address)[0];
  }
  /**
   *
   *  method getOperator.
   *
   * */
  getOperator(operator: string) {
    return this.operators?.filter((item) => item?.value === operator)[0];
  }
  /**
   *
   *  method getDataType.
   *
   * */
  getDataType(dataType: string) {
    return this.dataTypes?.filter(
      (item) => item?.value?.toLowerCase() === dataType?.toLowerCase(),
    )[0];
  }
  /**
   *
   *  method getSignal.
   *
   * */
  getSignal(signal: string) {
    return this.signals?.filter((item) => item.longName === signal)[0];
  }

  /**
   *
   *  method setEventDataToForm.
   *
   * */
  setEventDataToForm(event: any) {
    if (!event || !event.value) return;

    const form = this.form;
    const eventData = event.value;
    const eventType = this.getEventType(eventData.eventType);
    const sourceAddress = this.getSourceAddress(eventData.sourceAddress);

    this.selectedEventType = eventType;
    this.selectSourceAddress = sourceAddress;
    form?.get('eventId')?.setValue(eventData.eventId);
    form?.get('description')?.setValue(eventData.description);
    form?.get('eventType')?.setValue(eventType);
    form?.get('sourceAddress')?.setValue(sourceAddress);

    this.setValuesToForm(eventData.operations);
  }
  /**
   *
   *  method setValuesToForm.
   *
   * */
  setValuesToForm(operations: Array<any>) {
    if (!operations) return;

    operations?.forEach((operation) => {
      const { operand1, operand2, operand2Type, operator } = operation;
      const form = this.form;

      switch (operand1) {
        case 'SPN': {
          const spn = { label: operand2, value: operand2 };
          form?.get('spn')?.setValue(spn);
          this.selectedSpns = spn;
          break;
        }
        case 'FMI':
          form?.get('fmi')?.setValue(operand2);
          break;
        default: {
          const operatorValue = this.getOperator(operator);
          const dataType = this.getDataType(operand2Type);

          this.selectedDataType = dataType as any;
          this.selectOperator = operatorValue as any;
          this.selectedSignal = this.getSignal(operand1);
          form?.get('signal')?.setValue(operand1);
          form?.get('threshold')?.setValue(operand2);
          form?.get('operator')?.setValue(operatorValue);
          form?.get('dataType')?.setValue(dataType);
          break;
        }
      }
    });
  }
  /**
   *
   *  method onChangeEventType.
   *
   * */
  onChangeEventType(option: SelectOption) {
    this.selectedEventType = option;
  }
  /**
   *
   *  method onSelectSignalRow.
   *
   * */

  resetSignalData(row: any) {
    const data: Array<any> = [];
    const signalData: Array<any> = [];
    this.signalGridAPI?.forEachNode((node: IRowNode) => {
      if (row.data?.value.modelId !== node?.data?.value?.modelId) {
        data.push({ ...node?.data, selected: false });
        signalData.push({ ...node?.data.value, selected: false });
      } else {
        data.push(row.data);
        signalData.push({ ...row.data.value, selected: row.data.selected });
      }
    });
    this.signals = signalData;
    this.signalGridAPI?.setGridOption('rowData', data);
  }
  /**
   *
   * onSelectSignalRow
   *  */
  onSelectSignalRow(event: any) {
    this.selectedSignal = this.signalGridAPI?.getSelectedRows()[0] ?? null;
    this.setSignalSelected(event);
    if (event?.data?.selected) {
      this.selectedSignal = event?.data ?? null;
    }
  }
  /**
   *
   *  method setSignalGridDef.
   *
   * */
  setSignalGridDef() {
    if (isPlatformBrowser(this.platformId)) {
      this.gridOptionsSignal = <GridOptions>{
        suppressCellFocus: false,
        suppressRowClickSelection: false,
        onCellClicked: this.onSelectSignalRow.bind(this),
        enableCellTextSelection: this.commonService.textSelection(),
        onCellKeyDown: (event: any) => {
          if (
            event.event &&
            (event.event.key === 'Enter' || event.event.key === ' ')
          ) {
            // Set all rows to not selected
            this.signalGridAPI.forEachNode((node: IRowNode) => {
              node.data.selected = false;
            });
            // Set the current row as selected
            event.node.data.selected = true;
            this.signalGridAPI.refreshCells({ force: true });
            // Call your selection logic
            this.onSelectSignalRow(event);
            event.event.preventDefault();
          }
        },
      };

      this.gridOptionsSignal.columnDefs = [
        {
          headerName: '',
          field: 'selected',
          checkboxSelection: false,
          flex: 0.5,
          hide: false,
          sortable: false,
          cellRenderer: RadioButtonComponent,
          resizable: false,
        },
        {
          headerName: this.signalTableHead && this.signalTableHead[1],
          field: 'longName',
          flex: 1,
          unSortIcon: true,
          hide: false,
          comparator: AgGridUtils.customComparatorSymbols,
        },
        {
          headerName: this.signalTableHead && this.signalTableHead[3],
          field: 'unit',
          flex: 1,
          unSortIcon: true,
          hide: false,
          comparator: AgGridUtils.customComparatorSymbols,
        },
        {
          headerName: this.signalTableHead && this.signalTableHead[2],
          field: 'type',
          flex: 1,
          unSortIcon: true,
          hide: false,
          resizable: false,
          comparator: AgGridUtils.customComparatorSymbols,
        },
      ];
    }
  }
  /**
   *
   *  method setFormDef.
   *
   * */
  setFormDef() {
    this.form = this.fb.group({
      eventId: ['', [...this.validations, Validators.required]],
      description: [
        '',
        [
          // Remove the standard maxLengthValidator for description!
          Validators.pattern(/^[a-zA-Z0-9 ]*$/),
          this.commonService.spaceOnlyValidator,
          this.maxLengthExcludingSpaces(255),
          Validators.maxLength(255),
        ],
      ],
      eventType: ['', [Validators.required]],
      spn: ['', [Validators.required]],
      fmi: ['', this.validations],
      sourceAddress: [''],
      signal: [''],
      operator: ['', this.validations],
      dataType: ['', this.validations],
      threshold: ['', this.validations],
    });
  }

  // Custom validator for max length excluding spaces
  maxLengthExcludingSpaces(max: number) {
    return (control: AbstractControl) => {
      if (!control.value) return null;
      // Remove all whitespace characters (spaces, tabs, newlines)
      const valueWithoutSpaces = control.value.replace(/\s/g, '');
      return valueWithoutSpaces.length > max
        ? { maxLengthExceeded: true }
        : null;
    };
  }
  /**
   *
   *  method onSelectEventRow.
   *
   * */
  onSelectEventRow(event: any) {
    this.selectedRowData = event?.api?.getSelectedRows();
    this.setEventSelected(event);
  }
  /**
   *
   *  method formatString.
   *
   * */
  formatString(operations: SimpleEventEnum['operations']) {
    let eventListData: any;
    this.configDataSubscription =
      this.dataSharingService?.sharedData$?.subscribe((data) => {
        eventListData = data?.['simpleEvent'];
      });
    return operations
      ?.map(({ operand1, operand2, operator }) => {
        return `${operand1} ${
          eventListData?.operators && eventListData?.operators[operator]
        } ${operand2}`;
      })
      .join(', ');
  }

  /**
   *
   *  method parseOperationsString.
   *
   * */
  parseOperationsString(operationsString: string) {
    const operationsArray = operationsString?.split(', ');

    return operationsArray?.map((operation: string) => {
      const [operand1, operator, operand2] = operation
        ? operation.split(' ')
        : ['', '', ''];

      return {
        operand1: operand1,
        operand2: operand2,
        conditionOperator: 'string',
        operator: this.getOperatorOnSign(operator),
        operand2Type:
          operand1 === 'SPN' || operand1 === 'FMI'
            ? 'STRING'
            : this.form?.get('dataType')?.value?.value?.toUpperCase(),
      };
    });
  }

  /**
   *
   * getOperatorOnSign
   *  */
  getOperatorOnSign = (operator: string) => {
    return this.operators?.filter((item) => item.label === operator)[0][
      'value'
    ];
  };

  setPagedSimpleEvent(data: Array<any>) {
    this.totalItems = data.length;
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.pagedEvents = data.slice(start, end);
    this.setSimpleEvent(this.pagedEvents);
  }

  /**
   *
   *  method setSimpleEvent.
   *
   * */
  setSimpleEvent(data: Array<SimpleEventEnum>) {
    const finalData = data?.map(
      (item: SimpleEventEnum): AgGridSimpleEventEnum => ({
        eventId: item.eventId,
        description: item.description,
        eventType: item.eventType,
        definition: this.formatString(item.operations),
        action: '...',
        value: {
          ...item,
          definition: this.formatString(item.operations),
        } as any,
        sourceAddress: item.sourceAddress,
        updates: null,
        operations: null,
        select: item.selected ?? false,
      }),
    );
    this.gridApi?.setGridOption('rowData', finalData);
    this.setSelectedEventRows();
  }

  /**
   *
   * setSelectedEventRows
   *  */
  setSelectedEventRows() {
    this.gridApi?.forEachLeafNode((node) => {
      if (node.data) {
        node?.setSelected(node.data.select);
      }
    });
  }
  /**
   *
   * setEventSelected
   *  */
  setEventSelected(rowData: any) {
    this.simpleEvents = this.simpleEvents?.map((item) =>
      item?.modelId === rowData?.data?.value?.modelId
        ? { ...item, selected: rowData?.node?.selected }
        : item,
    );
  }
  /**
   *
   *  method getSimpleEvent.
   *
   * */
  getSimpleEvent() {
    const url =
      ApiConstants.getBaseUrl() +
      ApiConstants.endPoints.event +
      `/parentModelId=${this.params['id2']}`;
    this.loading.eventLoading = true;
    this.restService.doGet(url)?.subscribe({
      next: (response) => {
        if (response.status) {
          this.loading.eventLoading = false;

          const data = response?.data?.map((item: SimpleEventEnum) => ({
            ...item,
            selected: false,
          }));
          this.simpleEvents = data;
          this.currentPage = 1; // Reset to first page on reload
          this.setPagedSimpleEvent(this.simpleEvents);
        }
      },
      error: (e) => {
        this.loading.eventLoading = false;

        this.commonService.showErrorMessage(e);
      },
    });
  }

  onPageChanged(event: { pageNumber: number; pageSize: number }) {
    this.currentPage = event.pageNumber;
    this.pageSize = event.pageSize;
    this.setPagedSimpleEvent(this.simpleEvents);
  }
  /**
   *
   *  method confirmDiscard.
   *
   * */
  confirmDiscard() {
    this.isDiscardConfirm = true;
    if (this.form.dirty) {
      this.modalService.toggleDiscardConfirmModal();
    }
  }
  /**
   *
   *  method isDirty.
   *
   * */
  isDirty(): boolean {
    return this.form.dirty;
  }
  /**
   *
   *  method discardChanges.
   *
   * */
  discardChanges() {
    this.setSimpleEvent(this.simpleEvents);
    this.showToast(ToastTitle.Success, 'toast.msg.discard', ToastType.Success);
    this.confirmDiscard();
    this.form.markAsPristine();
    this.isDiscardConfirm = false;
  }
  /**
   *
   *  method onClickModal.
   *
   * */
  onClickModal() {
    this.modalService.toggleAddDefModal();
    this.submitted = false;
    this.editEvent = false;
    this.isDeleteCancel = false;
    this.isSignalpopupOpen = false;
    this.selectedEventType = null as any;
    this.selectedDataType = null as any;
    this.selectedSpns = null as any;
    this.selectSourceAddress = null as any;
  }
  /**
   *
   * onHideModal
   *  */
  @HostListener('document:keydown.enter', ['$event'])
  onHideModal(event?: KeyboardEvent) {
    if (event?.key === 'Enter' && event?.target instanceof HTMLInputElement) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    if (
      event?.key === 'Enter' &&
      event?.target instanceof HTMLButtonElement &&
      event?.target.textContent === 'Cancel'
    ) {
      // Only reset the form if Add/Update Event modal is open and not the Select Signal popup
      if (this.isSignalpopupOpen) {
        this.modalService.toggleModal();
        this.isSignalpopupOpen = false;
        // Restore focus to the element that opened the Select Signal popup
        setTimeout(() => {
          if (this.lastSignalTriggerElement) {
            this.lastSignalTriggerElement.focus();
            this.lastSignalTriggerElement = null;
          }
        }, 0);
      } else if (this.isDeleteCancel) {
        this.modalService.toggleDeleteConfirmModal();
        this.isDeleteCancel = false;
      } else if (this.isDiscardConfirm) {
        this.modalService.toggleDiscardConfirmModal();
        this.isDiscardConfirm = false;
      } else {
        // Only reset the form for Add/Update Event modal
        if (this.localUpdate) {
          this.form?.reset();
          this.form?.markAsDirty();
        } else {
          this.form?.reset();
        }
        this.modalService.toggleAddDefModal();
      }
    }
  }

  onCancelClick() {
    if (this.localUpdate) {
      this.form?.reset();
      this.form?.markAsDirty();
    } else {
      this.form?.reset();
    }
    this.modalService.toggleAddDefModal();
  }

  /**
   *
   *  method onClickEdit.
   *
   * */
  onClickEdit() {
    this.modalService.toggleAddDefModal();
    this.gridApi?.deselectAll();
  }

  /**
   *
   *  method eventIdValidation.
   *
   * */
  eventIdValidation() {
    this.form?.get('eventId')?.valueChanges?.subscribe((value) => {
      const eventExists = this.simpleEvents?.some(
        (item) => item?.eventId.toLowerCase() === value?.toLowerCase(),
      );

      if (eventExists) {
        this.form.controls['eventId'].setErrors({ invalidEventId: true });
      }
    });
  }

  /**
   *
   *  method dataTypeValidator.
   *
   * */
  dataTypeValidator() {
    this.form?.get('threshold')?.valueChanges?.subscribe((inputValue) => {
      const isOnlyWhitespace = (inputValue || '').trim().length === 0;

      switch (this.selectedDataType?.value?.toUpperCase()) {
        case 'INTEGER': {
          const intValue = Number(inputValue);
          const MIN_INT = -2147483648;
          const MAX_INT = 2147483647;
          if (
            isNaN(intValue) ||
            !Number.isInteger(intValue) ||
            inputValue?.includes('.')
          ) {
            this.form.controls['threshold'].setErrors({ invalidInteger: true });
          } else if (intValue < MIN_INT || intValue > MAX_INT) {
            this.form.controls['threshold'].setErrors({ outOfRange: true });
          } else if (isOnlyWhitespace) {
            this.form.controls['threshold'].setErrors({
              onlyWhitespace: true,
            });
          }
          break;
        }
        case 'FLOAT': {
          const floatValue = Number(inputValue);
          const MIN_FLOAT = -3.402823e38;
          const MAX_FLOAT = 3.402823e38;
          const valueLength = (inputValue || '').toString().length;

          const floatRegex = /^-?\d+\.\d{1,6}$/;

          const isValidFormat = floatRegex.test(inputValue);
          const isInRange =
            !isNaN(floatValue) &&
            floatValue >= MIN_FLOAT &&
            floatValue <= MAX_FLOAT;
          const isValidLength = valueLength >= 3 && valueLength <= 20;

          let errorMsg: string | null = null;

          if (!isValidFormat) {
            errorMsg =
              'Please enter a valid float value with a decimal point and up to 6 decimal places.';
          } else if (!isInRange) {
            errorMsg =
              'Invalid float value. Value should be between -3.402823e38 and 3.402823e38';
          } else if (!isValidLength) {
            errorMsg =
              'Invalid float value. Length should be between 3 to 20 characters, including decimal places.';
          } else if (isOnlyWhitespace) {
            this.form.controls['threshold'].setErrors({
              onlyWhitespace: true,
            });
          }

          if (errorMsg) {
            this.form.controls['threshold'].setErrors({
              invalidFloat: errorMsg,
            });
          }
          break;
        }
        case 'STRING': {
          // const regex = /^[a-zA-Z0-9\W_]+$/;
          // if (!(inputValue || '').match(regex)) {
          //   this.form.controls['threshold'].setErrors({
          //     invalidInput: true,
          //   });
          // } else
          if ((inputValue || '').length > 255) {
            this.form.controls['threshold'].setErrors({
              stringMaxLengthExceeded: true,
            });
          } else if (isOnlyWhitespace) {
            this.form.controls['threshold'].setErrors({
              onlyWhitespace: true,
            });
          }
          break;
        }
        default:
      }
    });
  }
  /**
   *
   *  method updateValidation.
   *
   * */
  updateValidation() {
    this.form?.get('eventType')?.valueChanges?.subscribe((value) => {
      const isEventTypeMatch = value?.value === this.evType;

      const signal = this.form?.get('signal');
      const operator = this.form?.get('operator');
      const dataType = this.form?.get('dataType');
      const threshold = this.form?.get('threshold');
      const spn = this.form?.get('spn');
      const fmi = this.form?.get('fmi');
      const sourceAddress = this.form?.get('sourceAddress');

      const setRequired = (control: any) =>
        control?.setValidators([Validators.required]);
      const setReset = (control: any) => control?.reset();
      const clearValidators = (control: any) => control?.clearValidators();
      const updateValidity = (control: any) =>
        control?.updateValueAndValidity();

      if (isEventTypeMatch) {
        [signal, operator, dataType, threshold]?.forEach(setRequired);
        [spn, fmi]?.forEach(clearValidators);
        [spn, fmi, sourceAddress]?.forEach(setReset);
        this.selectSourceAddress = null as any;
        this.selectedSpns = null as any;
        this.selectedDataType = null as any;
        operator?.setValue(null);
      } else {
        [spn, fmi]?.forEach(setRequired);
        operator?.setValue({ label: '==', value: 'EQUALS' });
        [signal, operator, dataType, threshold]?.forEach(clearValidators);
        [signal, threshold]?.forEach(setReset);
        this.selectedSignal = null as any;
        this.selectedDataType = null as any;
        this.selectOperator = null as any;
      }

      [signal, operator, dataType, threshold, spn, fmi]?.forEach(
        updateValidity,
      );
    });
  }

  /**
   *
   *  method createOperationData.
   *
   * */
  createOperationData() {
    const { value: operatorValue } = this.form.get('operator')?.value || {};
    const isEventTypeMatched = this.selectedEventType?.value === this.evType;

    const commonData = {
      conditionOperator: 'string',
      operator: operatorValue,
    };

    if (isEventTypeMatched) {
      return [
        {
          ...commonData,
          operand1: this.selectedSignal?.longName,
          operand2: this.form.get('threshold')?.value,
          operand2Type: this.form.get('dataType')?.value?.value?.toUpperCase(),
        },
      ];
    } else {
      return [
        {
          ...commonData,
          operand1: 'SPN',
          operand2: this.form?.get('spn')?.value?.value,
          operand2Type: 'STRING',
        },
        {
          ...commonData,
          operand1: 'FMI',
          operand2: this.form?.get('fmi')?.value,
          operand2Type: 'STRING',
        },
      ];
    }
  }

  checkDescription = () => {
    const description = this.form?.get('description')?.value;
    if (description) {
      return description?.trim()?.replace(/\s+/g, ' ');
    } else {
      return '';
    }
  };
  /**
   *
   *  method onSave.
   *
   * */
  onSave() {
    if (!this.permission_add) {
      return window.alert('You are not Authorized to add Simple Event!');
    }
    this.submitted = true;

    if (this.form.invalid || !this.form.dirty) {
      return;
    }

    const description = this.checkDescription();
    const requestBody = {
      active: true,
      deleted: false,
      parentModelId: this.params['id2'],
      ...this.form.value,
      operations: this.createOperationData(),
      eventId: this.form?.get('eventId')?.value?.trim()?.replace(/\s+/g, ' '),
      description: description ?? '',
      longName: this.form?.get('eventId')?.value?.trim()?.replace(/\s+/g, ' '),
      eventType: this.form
        ?.get('eventType')
        ?.value?.value?.trim()
        ?.replace(/\s+/g, ' '),
      sourceAddress:
        this.form
          ?.get('sourceAddress')
          ?.value?.value?.trim()
          ?.replace(/\s+/g, ' ') ?? '',
    };
    delete requestBody.operator;
    delete requestBody.dataType;

    const url = ApiConstants.getBaseUrl() + ApiConstants.endPoints.event;
    this.loading.updateLoading = true;
    this.restService.doPost(url, requestBody)?.subscribe({
      next: (response) => {
        if (response.status) {
          this.loading.updateLoading = false;
          this.onClickModal();
          this.getSimpleEvent();
          this.form.reset();
          this.showToast(
            ToastTitle.Success,
            'toast.msg.addEvent',
            ToastType.Success,
          );
        }
      },
      error: (e) => {
        this.loading.updateLoading = false;
        if (e.error.message.includes('Access Denied')) {
          this.commonService.showErrorMessage(e);
        } else {
          this.commonService.showErrorMessage(
            e,
            e.error.message?.split('[')[0],
          );
        }
      },
    });
  }
  /**
   *
   *  method onGridReady.
   *
   * */
  onGridReady(params: any) {
    this.gridApi = params.api;
    this.getSimpleEvent();
  }
  /**
   *
   *  method onSignalGridReady.
   *
   * */

  onSignalGridReady(params: any) {
    this.signalGridAPI = params.api;
    this.setSelectedSignal(this.signals);
  }
  /**
   *
   *  method setSelectedSignal.
   *
   * */
  setSelectedSignal(data: Array<AgGridSelectedSignalEnum>) {
    const finalData = data?.map((item) => ({
      longName: item.longName,
      type: item.type,
      unit: item.unit,
      value: item,
      selected: item.selected,
    }));

    this.signalGridAPI?.setGridOption('rowData', finalData);
  }
  /**
   *
   * setSignalSelected
   *  */
  setSignalSelected(rowData: IRowNode) {
    this.signals = this.signals?.map((item) =>
      item?.modelId === rowData?.data?.value?.modelId
        ? { ...item, selected: rowData?.data?.selected }
        : item,
    );
  }
  /**
   *
   *  method setBreadCrumbMenu.
   *
   * */
  setBreadCrumbMenu(detail: ConfigurationEnum, configDef: DefinitionEnum) {
    this.breadcrumbMenu = this.commonService?.processBreadcrumbMenu(
      BreadcrumbConstants?.simple_event,
      detail,
      configDef,
    );
  }
  /**
   *
   *  method get.
   *
   * */
  get f(): { [key: string]: AbstractControl } {
    return this.form.controls;
  }
  /**
   *
   *  method toggleFmi.
   *
   * */
  toggleFmi() {
    this.showFmi = !this.showFmi;
  }
  /**
   *
   *  method selectFmi.
   *
   * */
  selectFmi(item: string) {
    this.selectedFmi = item;
    this.form?.get('fmi')?.setValue(item);
    this.showFmi = false;
  }
  /**
   *
   *  method getConfigDetail.
   *
   * */
  getConfigDetail() {
    this.route?.params?.subscribe((params) => {
      this.params = params;
      this.configService?.getConfigDef(params['id1'])?.subscribe({
        next: (data) => {
          const configDetail = data.data[0];
          this.getConfigDef(configDetail);
        },
        error: (e) => {
          this.loading.getDetailsLoading = false;
          this.commonService.showErrorMessage(e);
        },
      });
    });
  }

  /**
   *
   *  method to get config definition detail
   * */
  getConfigDef(detail: ConfigurationEnum) {
    this.route?.params?.subscribe((params: any) => {
      this.definitionService?.getDefinition(params['id2'])?.subscribe({
        next: (data) => {
          this.loading.getDetailsLoading = false;
          const configDef = data.newEntity;
          this.setBreadCrumbMenu(detail, configDef);
        },
        error: (e) => {
          this.loading.getDetailsLoading = false;
          this.commonService.showErrorMessage(e);
        },
      });
    });
  }
  /**
   *
   *  method confirmDeleteModal.
   *
   * */
  confirmDeleteModal(): void {
    if (this.selectedRowData.length > 0) {
      this.isDeleteCancel = true;
      this.modalService.toggleDeleteConfirmModal();
    }
  }
  /**
   *
   *  method toggleSignal.
   *
   * */

  resetSignalSelected() {
    this.signals = this.signals?.map((item) => ({ ...item, selected: false }));
  }
  /**
   *
   * toggleSignal
   *  */
  toggleSignal(): void {
    this.lastSignalTriggerElement = document.activeElement as HTMLElement;
    if (this.form.value.eventType?.value === 'PARAMETER_COMPARE_WITH_VALUE') {
      this.isSignalpopupOpen = true;
      this.signals = this.signals?.map((item) => {
        if (item?.longName === this.form.value.signal) {
          const signalData = { ...item, selected: true };
          this.selectedSignal = signalData;
          return signalData;
        } else {
          return { ...item, selected: false };
        }
      });
    } else {
      this.selectedSignal = null as any;
      this.form?.get('signal')?.setValue('');
      // this.resetSignalSelected();
      this.setSelectedSignal(this.signals);
    }

    this.modalService.toggleModal();
  }
  /**
   *
   *  method confirmSignal.
   *
   * */
  confirmSignal() {
    if (this.selectedSignal) {
      this.modalService.toggleModal();
      this.form?.get('signal')?.setValue(this.selectedSignal.longName);
      this.form.markAsDirty();

      setTimeout(() => {
        // Restore focus to the element that opened the Select Signal popup
        if (this.lastSignalTriggerElement) {
          this.lastSignalTriggerElement.focus();
          this.lastSignalTriggerElement = null;
        } else {
          // fallback: focus the first focusable element in the modal
          const modals = document.querySelectorAll('app-modal .modal-content');
          if (modals.length > 0) {
            const modal = modals[modals.length - 1] as HTMLElement;
            const focusable = modal.querySelector<HTMLElement>(
              'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
            );
            if (focusable) {
              focusable.focus();
            } else {
              modal.focus();
            }
          }
        }
      }, 0);

      // this.resetSignalSelected();
    } else {
      this.showToast(
        ToastTitle.Warning,
        'simpleEvent.signalModal.title',
        ToastType.Warning,
      );
    }
  }
  /**
   *
   *  method onDelete.
   *
   * */
  onDelete() {
    let deleteCall = 0;
    this.selectedRowData?.forEach((item: any) => {
      const url =
        ApiConstants.getBaseUrl() +
        ApiConstants.endPoints.event +
        `/${item?.value?.modelId}`;
      this.loading.deleteLoading = true;
      this.restService.doDelete(url)?.subscribe({
        next: (response) => {
          if (response?.status) {
            deleteCall++;
            if (this.selectedRowData.length === deleteCall) {
              this.loading.deleteLoading = false;
              this.getSimpleEvent();
              this.selectedRowData = [];
              this.form.reset();
              this.showToast(
                ToastTitle.Success,
                'simpleEvent.toastMsg.delete',
                ToastType.Success,
              );
            }
          }
        },
        error: (e) => {
          this.loading.deleteLoading = false;
          this.commonService.showErrorMessage(e);
        },
      });
    });

    this.modalService.toggleDeleteConfirmModal();
  }
  /**
   *
   *  method createDropdownData.
   *
   * */
  createDropdownData(data: Array<string>) {
    return data?.map((item) => ({ label: item.toString(), value: item }));
  }
  /**
   *
   *  method onChangeDataType.
   *
   * */
  onChangeDataType(option: SelectOption) {
    this.selectedDataType = option;
    this.form?.get('threshold')?.reset();
  }
  /**
   *
   *  method validateFMI.
   *
   * */
  validateFMI(fmiValue: string) {
    if (!fmiValue) {
      return;
    }
    // Trim whitespace and check if the spnValue is a pure numeric string or 'allFMIs'
    const trimmedValue = fmiValue.trim().replace(/\s+/g, ' ');
    const isNumeric = /^-?\d+$/.test(trimmedValue); // Regular expression to check if the string is a valid integer

    if (
      (!isNumeric && trimmedValue !== this.allFMIs) || // Check if not a pure number and not 'allFMIs'
      (isNumeric &&
        (parseInt(trimmedValue, 10) < 0 ||
          parseInt(trimmedValue, 10) > 31 ||
          Object.is(parseInt(trimmedValue, 10), -0))) // Check if number is negative, out of range, or -0
    ) {
      this.form.controls['fmi'].setErrors({ invalidRange: true });
    }
  }
  /**
   *
   *  method onBlurFmi.
   *
   * */
  onBlurFmi() {
    setTimeout(() => {
      this.showFmi = false;
    }, 300);
    this.validateFMI(this.form.value.fmi);
  }

  /**
   *
   *  method onChangeFMI.
   *
   * */
  onChangeFMI() {
    this.form?.get('fmi')?.valueChanges?.subscribe((value) => {
      this.showFmi = false;
      this.validateFMI(value);
    });
  }

  /**
   *
   *  method getSelectedSignals.
   *
   * */
  getSelectedSignals() {
    this.loading.getSelectedLoading = true;
    this.route?.params?.subscribe((params) => {
      const url =
        ApiConstants.getBaseUrl() +
        ApiConstants.endPoints.networkSignal +
        `?configDefId=${params['id2']}`;
      this.restService.doGet(url)?.subscribe({
        next: (response) => {
          this.loading.getSelectedLoading = false;
          if (response?.status) {
            const data = response.data;
            const finalData = data?.map((item: SignalEnum) => ({
              ...item,
              selected: false,
            }));
            this.signals = finalData;
            this.allSignals = finalData;
          }
        },
        error: (e) => {
          this.loading.getSelectedLoading = false;
          this.commonService.showErrorMessage(e);
        },
      });
    });
  }

  /**
   *
   *  method filterData.
   *
   * */
  filterData(inputValue: string) {
    const searchTerm = inputValue.toLowerCase();
    const data = this.signals;

    const filteredData = data.filter(
      (item) =>
        item.longName.toLowerCase().includes(searchTerm) ||
        item.unit.toLowerCase().includes(searchTerm),
    );

    return filteredData;
  }

  /**
   *
   * method to onSearch
   *
   *
   */
  onSearch(value: string) {
    const inputValue = value.trim().replace(/\s+/g, ' ');
    if (inputValue) {
      const filteredData = this.filterData(inputValue);
      if (filteredData.length > 0) {
        this.setSelectedSignal(filteredData);
      } else {
        this.setSelectedSignal([]);
      }
    } else {
      this.setSelectedSignal(this.signals);
    }
  }

  /**
   *
   *  method filterEventData.
   *
   * */
  filterEventData(inputValue: string) {
    const searchTerm = inputValue.toLowerCase();
    const data = this.simpleEvents;

    const filteredData = data.filter(
      (item) =>
        item.eventId.toLowerCase().includes(searchTerm) ||
        item.eventType.toLowerCase().includes(searchTerm),
    );

    return filteredData;
  }

  /**
   *
   *  method to onSearchEvent
   *
   *  */
  onSearchEvent(value: string) {
    const inputValue = value.trim().replace(/\s+/g, ' ');
    if (inputValue) {
      const filteredData = this.filterEventData(inputValue);
      if (filteredData?.length > 0) {
        this.currentPage = 1;
        this.setPagedSimpleEvent(filteredData);
      } else {
        this.setPagedSimpleEvent([]);
      }
    } else {
      this.currentPage = 1;
      this.setPagedSimpleEvent(this.simpleEvents);
    }
  }
  /**
   *
   *  method getEditedRow.
   *
   * */
  getEditedRow() {
    const mismatchedDescriptions: Array<any> = [];
    const fieldsToCheck = [
      'description',
      'eventType',
      'definition',
      'sourceAddress',
    ];

    this.gridApi?.forEachNode((node) => {
      const mismatched = fieldsToCheck?.some((field) => {
        if (
          field === 'sourceAddress' &&
          node?.data?.eventType === this.evType
        ) {
          return false; // Skip sourceAddress comparison if eventType is PARAMETER_COMPARE_WITH_VALUE
        }
        return node?.data?.[field] !== node?.data?.value?.[field];
      });

      if (mismatched) {
        mismatchedDescriptions?.push(node?.data);
      }
    });

    return mismatchedDescriptions;
  }

  /**
   *
   *  method onLocalUpdate.
   *
   * */

  onLocalUpdate = () => {
    if (!this.permission_update) {
      return window.alert('You are not Authorized to update simple Event!');
    }

    this.submitted = true;

    if (this.form.invalid || !this.form.dirty) {
      return;
    }

    const definition = this.formatString(this.createOperationData());
    const updatedData = {
      action: '...',
      definition: definition,
      description: this.form.get('description')?.value,
      eventId: this.selectedEditEvent?.data.eventId,
      eventType: this.selectedEventType.value,
      sourceAddress: this.form?.value?.sourceAddress?.value ?? '',
      operations: this.parseOperationsString(definition),
    };
    const rowData = {
      ...updatedData,
      value: this.selectedEditEvent?.data?.value,
      updates: updatedData,
    };

    const rowNode = this.gridApi?.getRowNode(this.selectedEditEvent?.rowIndex);

    if (rowNode) {
      // Update the row data
      rowNode.setData(Object.assign(rowNode.data, rowData));

      // Refresh the grid
      this.gridApi?.refreshCells({ rowNodes: [rowNode] });
    }
    this.onClickModal();
    this.form?.reset();
    this.localUpdate = true;
    this.form?.markAsDirty();
  };

  /**
   *
   *  method onUpdateMultipleEvent.
   *
   * */
  onUpdateMultipleEvent() {
    if (!this.permission_update) {
      return window.alert('You are not Authorized to update Simple Event!');
    }
    const eventsToUpdate = this.getEditedRow();
    const totalEvents = eventsToUpdate.length;

    if (totalEvents === 0) {
      return; // No events to update
    }

    let updatedEvents = 0; // Counter for updated events

    eventsToUpdate?.forEach((event) => {
      const requestBody = {
        eventModelId: event?.value?.modelId,
        description: event?.description,
        eventType: event?.eventType,
        sourceAddress: event?.sourceAddress ?? '',
        operations: event?.operations
          ? event?.operations
          : event?.value?.operations,
      };

      this.loading.updateLoading = true;
      this.updateAPI(requestBody)?.subscribe({
        next: (response) => {
          if (response.status) {
            updatedEvents++; // Increment the counter for each successful update

            // Check if this is the last updated event
            if (updatedEvents === totalEvents) {
              // Show alert message after updating the last event
              this.getSimpleEvent();
              this.loading.updateLoading = false;
              this.showToast(
                ToastTitle.Success,
                'toast.msg.saveEvent',
                ToastType.Success,
              );
              this.form.markAsPristine();
            }
          }
        },
        error: (e) => {
          this.loading.updateLoading = false;
          this.commonService.showErrorMessage(e);
        },
      });
    });
  }

  /**
   *
   *  method getSpnValues.
   *
   * */
  getSpnValues = () => {
    this.loading.spnLoading = true;

    const url =
      ApiConstants.getBaseUrl() +
      ApiConstants.endPoints.signals +
      ApiConstants.spn +
      `?configId=${this.params['id1']}`;

    this.restService.doGet(url)?.subscribe({
      next: (response) => {
        this.loading.spnLoading = false;
        if (response.status) {
          this.spns = this.createDropdownData([
            this.allParameters,
            ...response.data,
          ]);
        }
      },
      error: (e) => {
        this.loading.spnLoading = false;
        this.commonService.showErrorMessage(e);
      },
    });
  };

  /**
   *
   *  method getSourcesAddress.
   *
   * */
  getSourcesAddress = () => {
    const url =
      ApiConstants.getBaseUrl() +
      ApiConstants.endPoints.signals +
      ApiConstants.sourceAddress +
      `?configId=${this.params['id1']}`;

    this.restService.doGet(url)?.subscribe({
      next: (response) => {
        if (response.status) {
          const data = [
            this.allDevice,
            ...(response?.newEntity?.sourceAddresses ?? []),
          ];
          this.sourceAddress = this.createDropdownData(data);
        }
      },
      error: (e) => {
        this.commonService.showErrorMessage(e);
      },
    });
  };

  /**
   *
   *  method updateAPI.
   *
   * */
  updateAPI = (requestBody: any) => {
    const url = ApiConstants.getBaseUrl() + ApiConstants.endPoints.event;
    return this.restService.doUpdate(url, requestBody); // Return the observable
  };

  /**
   *
   *  method showToast.
   *
   * */
  showToast = (title: ToastTitle, msg: string, type: ToastType) => {
    this.toastService.showToast(title, msg, type);
  };

  closeAddDefModal = () => {
    this.modalService.addDefState.next(false);
    this.submitted = false;
    this.editEvent = false;
  };

  closeSignalModal = () => {
    this.modalService.modalState.next(false);
    this.isSignalpopupOpen = false;
    setTimeout(() => {
      if (this.lastSignalTriggerElement) {
        this.lastSignalTriggerElement.focus();
        this.lastSignalTriggerElement = null;
      }
    }, 0);
  };

  closeDeleteModal = () => {
    this.modalService.deleteState.next(false);
    this.isDeleteCancel = false;
  };

  closeDiscardModal = () => {
    this.modalService.discardState.next(false);
    this.isDiscardConfirm = false;
  };

  ngOnDestroy(): void {
    if (this.gridApi && !this.gridApi.isDestroyed()) {
      this.gridApi.destroy();
    }
  }
}
