import {
  Component,
  ViewChild,
  OnInit,
  PLATFORM_ID,
  Inject,
  ElementRef,
  OnDestroy,
} from '@angular/core';
import { TabViewComponent } from '../../shared/tab-view/tab-view.component';
import { HeaderComponent } from '../../shared/header/header.component';
import { BreadcrumbComponent } from '../../shared/breadcrumb/breadcrumb.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { ConfigDataService } from '../../services/config-data.service';
import { BreadcrumbConstants } from '../../constants/breadcrumb-constants';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { AgGridAngular } from 'ag-grid-angular';
import {
  GridApi,
  GridOptions,
  SizeColumnsToContentStrategy,
  SizeColumnsToFitGridStrategy,
  SizeColumnsToFitProvidedWidthStrategy,
} from 'ag-grid-community';
import { CommonModule, NgIf, isPlatformBrowser } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';
import { ApiConstants } from '../../constants/api-constants';
import { RestService } from '../../services/rest.service';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { DirtyComponent } from '../../interfaces/dirty-component-enum';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ConfigurationService } from '../../services/configuration.service';
import { Subscription } from 'rxjs';
import { CommonService } from '../../services/common.service';
import {
  ToastService,
  ToastTitle,
  ToastType,
} from 'common-lib';
import { TooltipModule } from '../../common/kpit-tooltip/tooltip.module';
import { KpitButtonComponent } from '../../common/kpit-button/kpit-button.component';
import { TooltipPosition } from '../../common/kpit-tooltip/tooltip.enums';
import { LoadingComponent } from '../../shared/loading/loading.component';
import { ModalService } from '../../services/modal.service';
import { ModalComponent } from '../../shared/modal/modal.component';
import { ConfigurationEnum } from '../../interfaces/configuration-enum';
import { ChangeLogEnum } from '../../interfaces/change-log-enum';
import { BreadcrumbEnum, TabEnum } from '../../interfaces/common-enum';
import { AgGridUtils } from '../../utils/ag-grid-utils';
import { PaginationComponent } from '../../shared/pagination/pagination.component';
import { PermissionConstants } from '../../constants/permission-constants';
import { PermissionValidationService } from '../../services/permission-validation.service';
import { CommonLibModule } from 'common-lib';

@Component({
  selector: 'app-config-auth-feature',
  standalone: true,
  templateUrl: './config-auth-feature-detail.component.html',
  styleUrls: ['./config-auth-feature-detail.component.scss'],
  imports: [
    TabViewComponent,
    HeaderComponent,
    BreadcrumbComponent,
    FooterComponent,
    TranslateModule,
    AgGridAngular,
    ReactiveFormsModule,
    NgbModule,
    TooltipModule,
    KpitButtonComponent,
    NgIf,
    LoadingComponent,
    CommonModule,
    ModalComponent,
    PaginationComponent,
    CommonLibModule
  ],
})
export class ConfigAuthFeatureDetailComponent
  implements OnInit, DirtyComponent, OnDestroy
{
  @ViewChild(TabViewComponent) tabView: TabViewComponent;
  @ViewChild('fileInput') fileInput: ElementRef;

  tabs: Array<TabEnum>;
  breadcrumbMenu: Array<BreadcrumbEnum>;
  screenName: string;
  configuration: ConfigurationEnum;
  rowData: Array<any>;
  columnDefs: Array<any>;
  gridOptions: GridOptions;
  tableHead: any;
  modelId: string;
  submitted: boolean = false;
  assetsIcon: any;
  selectedDbcFile: any;
  modalButtons: any;
  originalChangeLogs: any[] = [];
  allChangeLogs: any[] = []; // Store all logs
  paginatedChangeLogs: any[] = []; // Store current page logs
  totalChangeLogs: number = 0; // Total logs count
  changeLogPageSize: number = 50; // Default page size
  currentChangeLogPage: number = 1; // Current page
  loading = {
    configDefLoading: true,
    updateLoading: false,
    changeLogLoading: false,
  };
  discardConfirmTitles: any = {
    title: 'leavePagePopup.confirm',
    subTitle: 'addConfig.modal.discardConfirm',
  };
  tooltipShowDelay = 500;
  TooltipPosition: typeof TooltipPosition = TooltipPosition;
  private gridApi: GridApi;
  private gridColumnApi: any;

  private subscription: Subscription;
  permission_update: boolean = true;

  constructor(
    @Inject(PLATFORM_ID) private platformId: object,
    public router: Router,
    public dataSharingService: ConfigDataService,
    public translationService: TranslateService,
    public restService: RestService,
    private configService: ConfigurationService,
    private fb: FormBuilder,
    public commonService: CommonService,
    public toastService: ToastService,
    private route: ActivatedRoute,
    public modalService: ModalService,
    private permissionValidationService: PermissionValidationService,
  ) {
    this.subscription = this.configService.getConfig().subscribe((data) => {
      this.configuration = data;
    });
  }

  editConfig: FormGroup = new FormGroup({
    longName: new FormControl(''),
    modifiedBy: new FormControl(''),
    modifiedDate: new FormControl(''),
    dbcFileName: new FormControl(null),
  });

  public autoSizeStrategy:
    | SizeColumnsToFitGridStrategy
    | SizeColumnsToFitProvidedWidthStrategy
    | SizeColumnsToContentStrategy = {
    type: 'fitGridWidth',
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
        this.translationService.get(data['configAuthTableHead']).subscribe((translations: any) => {
          this.tableHead = data['configAuthTableHead'].map((key: string) => translations[key]);
        });
      });
  };
  /**
   *
   * setColumnDef
   *  */
  setColumnDef = () => {
    if (isPlatformBrowser(this.platformId)) {
      this.gridOptions = <GridOptions>{
        pagination: false,
        rowData: [],
        enableCellTextSelection: this.commonService.textSelection(),
      };

      this.gridOptions.columnDefs = [
        {
          headerName: this.tableHead && this.tableHead[0],
          field: 'revision',
          flex: 0.7,
          unSortIcon: true,
          resizable: false,
          comparator: AgGridUtils.numberComparator,
        },
        {
          headerName: this.tableHead && this.tableHead[1],
          field: 'modifiedDateTimestamp',
          flex: 2,
          unSortIcon: true,
          comparator: AgGridUtils.dateComparator,
          valueGetter: (params: any) => params.data.modifiedDate,
        },
        {
          headerName: this.tableHead && this.tableHead[2],
          field: 'modifiedBy',
          flex: 1,
          unSortIcon: true,
          comparator: AgGridUtils.customComparator,
        },
        {
          headerName: this.tableHead && this.tableHead[3],
          field: 'comment',
          flex: 2,
          unSortIcon: true,
          resizable: false,
          tooltipField: 'comment',
          headerTooltip: 'Tooltip for comment',
          comparator: AgGridUtils.customComparator,
        },
      ];
    }
  };
  /**
   *
   * ngOnInit
   *  */
  ngOnInit(): void {
    const allowedPermissions_view: string[] = [
      PermissionConstants.PERMISSION_UPDATE_CONFIGURATION,
    ];
    this.permission_update =
      this.permissionValidationService.validatePermission(
        allowedPermissions_view,
      );
    this.getConfig();
    this.editConfig = this.fb.group({
      longName: [
        '',
        [
          Validators.required,
          this.commonService.maxLengthValidator(255),
          Validators.pattern(/^[a-zA-Z0-9 ]*$/),
          this.commonService.spaceOnlyValidator,
        ],
      ],
      dbcFileName: [null, Validators.required],
      modifiedBy: ['', Validators.required],
      modifiedDate: ['', Validators.required],
    });

    this.getConfigDetail();
    this.screenName = BreadcrumbConstants.screenTitles.CONFIG_DETAIL;

    /**
     *
     * Tabs for Configuration Detail screen
     *  */
    this.tabs = [
      {
        title: 'configDetail.basicDetails',
        index: '0',
      },
      {
        title: 'configDetail.changeLogs',
        index: '1',
      },
    ];

    this.getChangeLogs();
    this.setColumnDef();

    this.editConfig.valueChanges.subscribe((formValues) => {
      if (formValues.longName === this.configuration.longName) {
        this.setFormAsNotDirty();
      }
    });
  }

  /**
   *
   *
   * Get the detail for configuration
   *
   *  */
  getConfigDetail() {
    this.loading.configDefLoading = true;
    this.route.params?.subscribe((params) => {
      this.configService?.getConfigDef(params['id'])?.subscribe({
        next: (response) => {
          this.loading.configDefLoading = false;
          if (response?.status) {
            this.getChangeLogs();
            const data = response.data[0];
            this.configuration = response.data[0];
            this.setBreadCrumbMenu(data);
            const adminInfo = response.data[0]?.adminInformation;
            const editConfig = {
              ...response.data[0],
              ...response.data[0]?.adminInformation,
              ...response.data[0]?.elementId,
            };

            this.configService?.setConfig(editConfig);

            const formattedDate = this.commonService?.formatDateToString(
              adminInfo.modifiedDate,
            );
            this.editConfig?.setValue({
              longName: data.longName,
              modifiedDate: formattedDate,
              modifiedBy: adminInfo.modifiedBy,
              dbcFileName: data.dbcFileName,
            });
          }
        },
        error: (e) => {
          this.loading.configDefLoading = false;
          this.commonService.showErrorMessage(e);
        },
      });
    });
  }

  /**
   *
   * Set Breadcrumb for configuration auth feature screen
   *
   * */
  setBreadCrumbMenu(configDetail: ConfigurationEnum) {
    this.breadcrumbMenu = this.commonService.processBreadcrumbMenu(
      BreadcrumbConstants.config_Details,
      configDetail,
    );
  }

  /**
   *
   *
   * Reload the configuration detail page
   * */
  onReload() {
    this.getConfigDetail();
    this.setFormAsNotDirty();
  }

  /**
   *
   *
   * Confirmation for discard changes
   *
   * */
  confirmDiscard() {
    if (this.configuration && this.editConfig.dirty) {
      this.modalService.toggleDiscardConfirmModal();
    }
  }

  /**
   *
   * discardChanges
   *  */

  discardChanges() {
    if (this.configuration && this.editConfig.dirty) {
      this.editConfig?.setValue({
        longName: this.configuration?.longName,
        modifiedDate: this.commonService?.formatDateToString(
          this.configuration?.modifiedDate ?? 0,
        ),
        modifiedBy: this.configuration?.modifiedBy,
        dbcFileName: this.configuration?.dbcFileName,
      });
      this.toastService.showToast(
        ToastTitle.Success,
        'toast.msg.discard',
        ToastType.Success,
      );
      this.setFormAsNotDirty();
      this.modalService.toggleDiscardConfirmModal();
    }
  }

  /**
   *
   * method to set gridAPI when grid is ready.
   *
   */
  onGridReady(params: any) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    if (this.paginatedChangeLogs.length > 0) {
      this.gridApi.setGridOption('rowData', this.paginatedChangeLogs);
    }
  }

  /**
   *
   * method to get change log details
   * */
  getChangeLogs(pageNumber: number = 1, pageSize: number = 50) {
    this.loading.changeLogLoading = true;
    this.route.params.subscribe((params) => {
      const url =
        ApiConstants.getBaseUrl() +
        ApiConstants.endPoints.changeLog +
        `/${params['id']}`;
      this.restService.doGet(url).subscribe({
        next: (response) => {
          this.loading.changeLogLoading = false;
          if (response) {
            let finalData = this.createGridData(response);

            // Sort by modifiedDateTimestamp descending (latest first)
            finalData = finalData.sort(
              (a, b) => b.modifiedDateTimestamp - a.modifiedDateTimestamp,
            );

            this.originalChangeLogs = [...finalData]; // Store original order
            this.allChangeLogs = [...finalData];
            this.totalChangeLogs = finalData.length;
            this.currentChangeLogPage = pageNumber;
            this.changeLogPageSize = pageSize;
            this.updatePaginatedChangeLogs();
          }
        },
        error: (e) => {
          this.loading.changeLogLoading = false;
          this.commonService.showErrorMessage(e);
        },
      });
    });
  }

  /**
   * Update paginatedChangeLogs based on current page and page size
   */
  updatePaginatedChangeLogs() {
    const start = (this.currentChangeLogPage - 1) * this.changeLogPageSize;
    const end = start + this.changeLogPageSize;
    this.paginatedChangeLogs = this.allChangeLogs.slice(start, end);

    // Update grid data
    if (this.gridApi) {
      this.gridApi.setGridOption('rowData', this.paginatedChangeLogs);
    }
  }

  /**
   * Handle page change event from pagination component
   */
  onChangeLogPage(event: { pageNumber: number; pageSize: number }) {
    this.currentChangeLogPage = event.pageNumber;
    this.changeLogPageSize = event.pageSize;
    this.updatePaginatedChangeLogs();
  }

  onSortChanged(event: any) {
    console.log(event);

    if (!this.gridColumnApi) return;
    const sortModel =
      this.gridColumnApi
        .getColumnState()
        ?.filter((col: any) => col.sort)
        ?.map((col: any) => ({ colId: col.colId, sort: col.sort })) || [];
    if (!sortModel || sortModel.length === 0) {
      // No sort, restore original order
      this.allChangeLogs = [...this.originalChangeLogs];
      this.currentChangeLogPage = 1; // Reset to first page
      this.updatePaginatedChangeLogs();
      return;
    }

    const { sort } = sortModel[0];

    if (sort === 'desc') {
      this.allChangeLogs = [...this.originalChangeLogs].sort(
        (a, b) => b.modifiedDateTimestamp - a.modifiedDateTimestamp,
      );
    } else if (sort === 'asc') {
      this.allChangeLogs = [...this.originalChangeLogs].sort(
        (a, b) => a.modifiedDateTimestamp - b.modifiedDateTimestamp,
      );
    }

    this.currentChangeLogPage = 1; // Reset to first page after sort
    this.updatePaginatedChangeLogs();
  }

  /**
   *
   * method to create grid data
   * */
  createGridData(data: Array<ChangeLogEnum>) {
    return data.map((item: ChangeLogEnum) => ({
      revision: parseInt(item.revision),
      modifiedDate: this.commonService.formatDateToString(
        parseInt(item.commitMetaData.commitTime),
      ),
      modifiedBy: item.commitMetaData.author,
      comment: item.comment,
      // Add raw timestamp for sorting
      modifiedDateTimestamp: parseInt(item.commitMetaData.commitTime),
    }));
  }

  /**
   *
   *
   * method to update configuration detail screen data
   *  */
  updateModel() {
    this.submitted = true;

    if (this.editConfig.invalid) {
      return;
    }

    if (!this.editConfig.dirty) {
      return;
    }
    this.loading.updateLoading = true;

    const currentDate = new Date();
    const formattedDate = this.commonService?.formatDate(currentDate);
    const url =
      ApiConstants.getBaseUrl() + ApiConstants.endPoints.configuration;

    const body = {
      dbcFileName: this.editConfig.value.dbcFileName,
      vehicleType: this.configuration.vehicleType,
      id: this.configuration.id,
      modelId: this.configuration.modelId,
      parentModelId: this.configuration.parentModelId,
      longName: this.editConfig.value.longName?.trim()?.replace(/\s+/g, ' '),
      description: this.configuration.description,
      modifiedBy: this.configuration.modifiedBy,
      creationDate: this.configuration.createdDate,
      modifiedDate: formattedDate,
      owner: this.configuration.owner,
      deleted: this.configuration.deleted,
      active: this.configuration.active,
    };

    this.restService.doUpdate(url, body).subscribe({
      next: (response) => {
        this.loading.updateLoading = false;
        if (response.status) {
          this.getConfigDetail();
          this.setFormAsNotDirty();
          this.toastService.showToast(
            ToastTitle.Success,
            'toast.msg.saveData',
            ToastType.Success,
          );
        }
      },
      error: (e) => {
        this.loading.updateLoading = false;
        this.commonService.showErrorMessage(e, {
          msg: 'toast.msg.duplicate',
          value: this.editConfig.value.longName,
        });
      },
    });
  }
  /**
   *
   * isDirty
   *  */
  isDirty(): boolean {
    return this.editConfig.dirty;
  }
  /**
   *
   * setFormAsNotDirty
   *  */
  setFormAsNotDirty() {
    this.editConfig.markAsPristine();
  }
  /**
   *
   * get
   *  */
  get f(): { [key: string]: AbstractControl } {
    return this.editConfig.controls;
  }
  /**
   *
   * fValue
   *  */
  fValue(key: string) {
    return this.editConfig.value[key];
  }
  /**
   *
   * openFileExplorer
   *  */
  openFileExplorer() {
    this.fileInput.nativeElement.click();
  }

  /**
   *
   *  method to get file detail after file selection
   * */
  onFileSelected(event: any) {
    const selectedFile = event.target as HTMLInputElement;
    if (selectedFile && selectedFile.files && selectedFile.files.length > 0) {
      if (!selectedFile?.files[0].name.endsWith('.dbc')) {
        return this.toastService.showToast(
          ToastTitle.Warning,
          'toast.msg.unsupportedFile',
          ToastType.Warning,
        );
      }
      this.selectedDbcFile = {
        label: selectedFile?.files[0].name,
        value: selectedFile?.files[0],
      };
      this.editConfig?.get('dbcFileName')?.setValue(selectedFile?.files[0]);
    } else {
      this.fileInput['nativeElement'].disabled = true;
    }
  }

  ngOnDestroy(): void {
    if (this.gridApi && !this.gridApi.isDestroyed()) {
      this.gridApi.destroy();
    }
  }
}
