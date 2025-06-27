import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { KpitCardComponent } from '../../common/kpit-card/kpit-card.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { HeaderComponent } from '../../shared/header/header.component';
import { ConfigDataService } from '../../services/config-data.service';
import { Router } from '@angular/router';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { KpitSelectComponent } from '../../common/kpit-select/kpit-select.component';
import { KpitInputComponent } from '../../common/kpit-input/kpit-input.component';
import { KpitButtonComponent } from '../../common/kpit-button/kpit-button.component';
import { ModalComponent } from '../../shared/modal/modal.component';
import { ModalService } from '../../services/modal.service';
import { BreadcrumbComponent } from '../../shared/breadcrumb/breadcrumb.component';
import {
  BASE_PATH,
  BreadcrumbConstants,
} from '../../constants/breadcrumb-constants';
import { ConfigurationService } from '../../services/configuration.service';
import { RestService } from '../../services/rest.service';
import { ApiConstants } from '../../constants/api-constants';
import { PermissionConstants } from '../../constants/permission-constants';
import { TranslateModule } from '@ngx-translate/core';
import {
  ToastService,
  ToastTitle,
  ToastType,
} from '../../services/toast.service';
import { ConfigurationEnum } from '../../interfaces/configuration-enum';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Subscription } from 'rxjs';
import { CommonService } from '../../services/common.service';
import { TooltipPosition } from '../../common/kpit-tooltip/tooltip.enums';
import { TooltipModule } from '../../common/kpit-tooltip/tooltip.module';
import { LoadingComponent } from '../../shared/loading/loading.component';
import {
  BreadcrumbEnum,
  ModalTitleEnum,
  SelectOption,
} from '../../interfaces/common-enum';
import { PermissionValidationService } from '../../services/permission-validation.service';
import { AzureStorageService } from '../../services/azure-storage.service';
import { CryptoService } from '../../services/crypto.service';
import { CommonLibModule } from 'common-lib';
interface ConfigCard {
  icon: string;
  title: string;
  subTitle: string;
  route: string;
  activeCard: boolean;
  data: ConfigurationEnum;
}
@Component({
  selector: 'app-configuration',
  standalone: true,
  imports: [
    HeaderComponent,
    ModalComponent,
    CommonModule,
    KpitButtonComponent,
    KpitInputComponent,
    KpitCardComponent,
    KpitSelectComponent,
    FooterComponent,
    NgIf,
    NgFor,
    BreadcrumbComponent,
    TranslateModule,
    ReactiveFormsModule,
    TooltipModule,
    LoadingComponent,
    CommonLibModule
  ],
  templateUrl: './configuration.component.html',
  styleUrls: ['./configuration.component.scss'],
})
export class ConfigurationComponent implements OnInit {
  TooltipPosition: typeof TooltipPosition = TooltipPosition;

  modalTitles: ModalTitleEnum;
  configIcon: any;
  modalButtons: any;
  breadcrumbMenu: Array<BreadcrumbEnum>;
  screenName: string;
  permission_delete: boolean = true;
  permission_add: boolean = true;
  permission_view: boolean = true;

  submitted: boolean = false;
  _smnOptions: Array<SelectOption> = [];

  selectedSmnValue: SelectOption;
  selectedDbcFile: SelectOption;
  configurations: Array<ConfigCard> = [];
  allConfigurations: Array<ConfigCard> = [];
  selectedConfigurations: Array<ConfigCard> = [];
  deleteConfirm: boolean = false;
  deleteConfirmTitles: ModalTitleEnum = {
    title: 'leavePagePopup.confirm',
    subTitle: 'addConfig.modal.deleteConfirm',
  };
  loading: any = {
    getLoading: true,
    addLoading: false,
    deleteLoading: false,
  };

  fileHash: string;
  currentPage: number = 0;
  totalPages: number = 0;
  searchString = '';

  @ViewChild('fileInput') fileInput: ElementRef;
  private subscription: Subscription;
  private subscriptionToken: Subscription;

  private canDbSubscription: Subscription;
  constructor(
    public modalService: ModalService,
    private permissionValidationService: PermissionValidationService,
    private dataSharingService: ConfigDataService,
    private configService: ConfigurationService,
    private restService: RestService,
    public router: Router,
    private toastService: ToastService,
    private commonService: CommonService,
    private fb: FormBuilder,
    private azureStorageService: AzureStorageService,
    private cryptoService: CryptoService,
  ) {}

  form: FormGroup = new FormGroup({
    longName: new FormControl(''),
    vehicleType: new FormControl(''),
    dbcFileName: new FormControl(null),
  });

  /**
   *
   * getConfig
   *  */
  private configDataSubscription: Subscription;
  getConfig = () => {
    // private configDataSubscription: Subscription;
    this.configDataSubscription =
      this.dataSharingService?.sharedData$?.subscribe((data) => {
        this.modalTitles = {
          title: data?.['modalConstants']?.addNewConfig,
          subTitle: data?.['modalConstants']?.addSubConfig,
        };
        this.configIcon = data?.['assets_icon'];
        this.modalButtons = data?.['modalButtons'];
      });
  };
  /**
   *
   * ngOnInit
   *  */
  ngOnInit(): void {
    this.configService.saveConfig([]);
    const allowedPermissions_add: string[] = [
      PermissionConstants.PERMISSION_CREATE_CONFIGURATION,
    ];
    this.permission_add = this.permissionValidationService.validatePermission(
      allowedPermissions_add,
    );
    const allowedPermissions_delete: string[] = [
      PermissionConstants.PERMISSION_DELETE_CONFIGURATION,
    ];
    this.permission_delete =
      this.permissionValidationService.validatePermission(
        allowedPermissions_delete,
      );

    const allowedPermissions_view: string[] = [
      PermissionConstants.PERMISSION_VIEW_ALL_CONFIGURATION,
      PermissionConstants.PERMISSION_UPDATE_CONFIGURATION,
      PermissionConstants.PERMISSION_CREATE_CONFIGURATION,
    ];
    this.permission_view = this.permissionValidationService.validatePermission(
      allowedPermissions_view,
    );

    this.getConfig();
    this.form = this.fb.group({
      longName: [
        '',
        [
          Validators.required,
          this.commonService.maxLengthValidator(255),
          Validators.pattern(/^[a-zA-Z0-9 ]*$/),
          this.commonService.spaceOnlyValidator,
        ],
      ],
      vehicleType: ['', Validators.required],
      dbcFileName: [null, Validators.required],
    });
    this.screenName = BreadcrumbConstants.screenTitles.CONFIG_AUTHORING;
    this.breadcrumbMenu = this.commonService.processBreadcrumbMenu(
      BreadcrumbConstants.configuration,
    );
    this.getAllConfigurations();
    this.commonService.getVehicleType();
    this.subscription = this.configService
      .getVehicleTypes()
      .subscribe((data) => {
        this._smnOptions = data;
      });

    this.subscription = this.configService
      .getConfigurations()
      .subscribe((data) => {
        this.configurations = data;
        this.allConfigurations = data;
      });
  }
  /**
   *
   * get
   *  */
  get f(): { [key: string]: AbstractControl } {
    return this.form.controls;
  }
  /**
   *
   * fValue
   *  */
  fValue(key: string) {
    return this.form.value[key];
  }

  /** method to get all configurations*/
  getAllConfigurations() {
    this.loading.getLoading = true;
    const url = `${ApiConstants.getBaseUrl()}${ApiConstants.endPoints.configuration}?page=${this.currentPage}&size=50`;
    this.restService.doGet(url).subscribe({
      next: (res) => {
        if (res.status) {
          this.loading.getLoading = false;

          // Calculate total pages
          this.totalPages = Math.ceil(res?.newEntity?.totalElements / 40);

          // Process and save configuration data
          const data = this.createConfigData(res?.newEntity?.content);

          // Combine and sort by 'modified' (or 'created') descending
          const combined = [...this.configurations, ...data];
          combined.sort((a, b) => {
            const dateA = a.data.adminInformation
              ? new Date(
                  a.data.adminInformation.modifiedDate ??
                    a.data.adminInformation.createdDate,
                ).getTime()
              : 0;
            const dateB = b.data.adminInformation
              ? new Date(
                  b.data.adminInformation.modifiedDate ??
                    b.data.adminInformation.createdDate,
                ).getTime()
              : 0;
            return dateB - dateA;
          });

          this.configService.saveConfig(combined);

          // Increment the page value if there are more pages to fetch
          if (this.currentPage < this.totalPages - 1) {
            this.currentPage++;
            this.getAllConfigurations(); // Recursive call for the next page
          }
        }
      },
      error: (e) => {
        this.loading.getLoading = false;
        this.commonService.showErrorMessage(e);
      },
    });
  }
  /**
   *
   * onClickModal
   *  */
  onClickModal(): void {
    this.modalService.toggleModal();
    this.clearData();
  }
  /**
   *
   * onClickCard
   *  */
  onClickCard(data: ConfigCard) {
    if (!this.permission_view) {
      this.toastService.showToast(
        ToastTitle.unAuth,
        'You are not authorized to perform this action.',
        ToastType.Error,
      );
    } else {
      this.configService?.getConfigDef(data.data.modelId ?? '')?.subscribe({
        next: (res) => {
          if (res.status) {
            const configData = res.data[0];
            if (
              configData?.uploadStatus === 'SUCCESSFUL' ||
              configData?.uploadStatus === null
            ) {
              this.configService.setId(data.data.modelId ?? '');
              this.configService.setConfig(data.data);
              this.router?.navigate([BASE_PATH + data.route], {
                state: { data: data },
              });
              this.resetDeleted();
            } else if (configData?.uploadStatus === 'INPROGRESS') {
              this.showToast(
                ToastTitle.Warning,
                'toast.msg.parsingInProgress',
                ToastType.Warning,
              );
            } else if (configData?.uploadStatus === 'ERROR') {
              this.showToast(
                ToastTitle.Error,
                configData?.uploadStatusMsg.includes('Invalid file')
                  ? configData?.uploadStatusMsg
                  : 'toast.msg.uploadFail',
                ToastType.Error,
              );
            }
          }
        },
        error: (e) => {
          this.commonService.showErrorMessage(e);
        },
      });
    }
  }
  /**
   *
   * onSelectSMN
   *  */
  onSelectSMN(option: SelectOption) {
    this.selectedSmnValue = option;
  } /**
   *
   * openFileExplorer
   *  */
  openFileExplorer() {
    this.fileInput.nativeElement.click();
  }

  /** method to create configuration*/
  createConfiguration() {
    const url =
      ApiConstants.getBaseUrl() + ApiConstants.endPoints.configuration;

    const configBody: ConfigurationEnum = {
      longName: this.form.value.longName?.trim()?.replace(/\s+/g, ' '),
      vehicleType: this.form.value.vehicleType.label,
      dbcFileName: this.form.value.dbcFileName.name,
      description: '',
      modelId: 'dummy',
    };

    this.restService.doPost(url, configBody).subscribe({
      next: (response) => {
        this.loading.addLoading = false;
        this.currentPage = 0;
        this.configService.saveConfig([]);
        this.configurations = [];
        this.getAllConfigurations();
        if (response.status) {
          this.onClickModal();
          this.showToast(
            ToastTitle.Success,
            'toast.msg.canDataSave',
            ToastType.Success,
          );
        }
      },
      error: (e) => {
        this.loading.addLoading = false;
        if (!e?.error?.status && e?.error?.message?.includes('Access Denied')) {
          this.commonService.showErrorMessage(e);
        } else if (
          !e?.error?.status &&
          e?.error?.message?.includes('Configration already exists with Name')
        ) {
          this.showToast(
            ToastTitle.Error,
            'toast.msg.duplicate',
            ToastType.Error,
            this.form.value.longName,
          );
        } else if (e?.error?.message?.includes('Query')) {
          this.showToast(
            ToastTitle.Error,
            `Configration already exists with Name: ${this.form.value.longName}`,
            ToastType.Error,
          );
        } else {
          this.showToast(
            ToastTitle.Error,
            'toast.msg.configFail',
            ToastType.Error,
          );
        }
      },
    });
  }

  formatMessage(inputString: string) {
    // Split the input string by '/'
    const [part1, part2] = inputString.split('/');
    // Remove the last word from part1
    const finalPart1 = part1?.substring(0, part1?.lastIndexOf(' '));
    // Concatenate the modified part1 with part2
    return finalPart1 + (part2 ? ' ' + part2 : '');
  }

  validateCanDbName = () => {
    const url =
      ApiConstants.getBaseUrl() +
      ApiConstants.endPoints.configuration +
      `/validateName?configName=${this.selectedDbcFile.label?.trim()?.replace(/\s+/g, ' ')}`;

    this.restService.doGet(url).subscribe({
      next: (resp) => {
        if (resp.status) {
          this.showToast(
            ToastTitle.Error,
            `Configuration already exists with Name: ${this.form.value.longName}`,
            ToastType.Error,
          );
        } else {
          this.validateDbcFile();
        }
      },

      error: (e) => {
        this.commonService.showErrorMessage(e);
      },
    });
  };

  validateDbcFile = () => {
    const allowedPermissions: string[] = [
      PermissionConstants.PERMISSION_CREATE_CONFIGURATION,
    ];
    const chkPermission =
      this.permissionValidationService.validatePermission(allowedPermissions);
    if (chkPermission) {
      this.submitted = true;
      if (this.form.invalid) {
        return;
      }
      const validateFileUrl =
        ApiConstants.getBaseUrl() +
        ApiConstants.endPoints.validateFile +
        `hashData=${encodeURIComponent(this.fileHash)}&fileName=dbcFiles%2F${this.selectedDbcFile.label}`;
      this.loading.addLoading = true;

      this.restService.doGet(validateFileUrl).subscribe({
        next: (resp) => {
          if (resp.status) {
            if (resp.message === 'File does not exist.') {
              this.generateSASToken();
            } else {
              this.createConfiguration();
            }
          } else {
            this.loading.addLoading = false;

            this.showToast(
              ToastTitle.Error,
              'File with same name and different content exists. Consider renaming the file',
              ToastType.Error,
            );
          }
        },
        error: (e) => {
          this.loading.addLoading = false;
          this.commonService.showErrorMessage(e, e.message);
        },
      });
    } else {
      window.alert('You are not Authorized for Uploading DBC File!');
      return;
    }
  };

  generateSASToken = () => {
    const url = ApiConstants.getBaseUrl() + ApiConstants.endPoints.sAS_Token;

    this.restService.doGet(url).subscribe({
      next: (resp) => {
        if (resp.status) {
          this.uploadDBC(resp.newEntity);
        }
      },
      error: (e) => {
        this.commonService.showErrorMessage(e, 'File upload failed!');
        this.loading.addLoading = false;
      },
    });
  };
  /** method to upload DBC file*/
  uploadDBC(sasToken: string) {
    try {
      this.azureStorageService
        .uploadFile(sasToken, this.selectedDbcFile?.value)
        .then((response) => {
          this.createConfiguration();
          console.log(`File uploaded successfully: ${response}`);
        })
        .catch((error) => {
          console.error(`Error uploading file: ${error}`);
          this.showToast(
            ToastTitle.Error,
            'File upload failed!',
            ToastType.Error,
          );
        })
        .finally(() => {
          this.loading.addLoading = false;
        });
    } catch (e) {
      console.log(e);
    }
  }

  /** method to get detail after file selection*/
  onFileSelected(event: Event) {
    const selectedFile = event.target as HTMLInputElement;
    if (selectedFile && selectedFile.files && selectedFile.files.length > 0) {
      if (!selectedFile?.files[0].name.endsWith('.dbc')) {
        return this.showToast(
          ToastTitle.Warning,
          'toast.msg.unsupportedFile',
          ToastType.Warning,
        );
      }
      this.cryptoService
        .generateFileHash(selectedFile?.files[0])
        .then((hash) => {
          this.fileHash = hash as string;
        });

      this.selectedDbcFile = {
        label: selectedFile?.files[0].name,
        value: selectedFile?.files[0],
      };
      this.form?.get('dbcFileName')?.setValue(selectedFile?.files[0]);
    } else {
      this.fileInput.nativeElement.disabled = true;
    }
  }

  /** method to show search data*/
  onSearch(value: string) {
    const inputValue = value?.trim();
    this.searchString = inputValue;

    if (inputValue.length > 0) {
      const filteredData = this.filterData(inputValue);
      if (filteredData.length > 0) {
        this.configurations = filteredData;
      } else {
        this.configurations = [];
      }
    } else {
      this.configurations = this.allConfigurations;
    }
  }

  /** method to show filter data*/
  filterData(inputValue: string) {
    const searchTerm = inputValue.toLowerCase();
    const data = this.allConfigurations;
    const filteredData = data.filter((item) =>
      item.title.toLowerCase().includes(searchTerm),
    );

    filteredData.sort((a, b) => {
      const aTitle = a.title.toLowerCase();
      const bTitle = b.title.toLowerCase();
      // Priority 1: title starts with searchTerm
      const aTitleStarts = aTitle.startsWith(searchTerm) ? 0 : 1;
      const bTitleStarts = bTitle.startsWith(searchTerm) ? 0 : 1;
      if (aTitleStarts !== bTitleStarts) return aTitleStarts - bTitleStarts;
      // Priority 2: alphabetical by title
      return a.title.localeCompare(b.title, undefined, { sensitivity: 'base' });
    });
    return filteredData;
  }

  /** method to clear or reset data*/
  clearData() {
    this.submitted = false;
    this.form.reset();
  }

  /** method to delete config*/
  onDelete() {
    this.loading.deleteLoading = true;
    // Collect all selected configs from the master list, not just the filtered view
    const selectedIds: Array<string> = this.allConfigurations
      .filter((config: ConfigCard) => config.activeCard)
      .map((config: ConfigCard) => config.data.modelId ?? '');

    if (selectedIds.length > 0) {
      let deleteCall = 0;
      selectedIds.forEach((id) => {
        const url =
          ApiConstants.getBaseUrl() +
          ApiConstants.endPoints.configuration +
          `/${id}`;
        this.restService.doDelete(url).subscribe({
          next: (response) => {
            if (response.status) {
              deleteCall++;
              if (selectedIds.length === deleteCall) {
                this.loading.deleteLoading = false;
                this.searchString = '';

                this.confirmDeleteModal();
                this.showToast(
                  ToastTitle.Success,
                  'toast.msg.databaseDelete',
                  ToastType.Success,
                );
                this.currentPage = 0;
                this.configService.saveConfig([]);
                this.configurations = [];
                this.getAllConfigurations();
              }
            }
          },
          error: (e) => {
            this.loading.deleteLoading = false;
            this.confirmDeleteModal();
            this.commonService.showErrorMessage(e);
          },
        });
      });
    } else {
      this.showToast(
        ToastTitle.Warning,
        'toast.msg.selectCanDb',
        ToastType.Warning,
      );
    }
  }
  /**
   *
   * showToast
   *  */
  showToast(
    title: ToastTitle,
    body: string,
    type: ToastType,
    inputValue?: string,
  ) {
    this.toastService.showToast(title, body, type, inputValue);
  }

  /** method to create config*/
  createConfigData(configData: Array<ConfigurationEnum>): Array<ConfigCard> {
    return configData.map((data: ConfigurationEnum) => ({
      icon: this.configIcon?.configWhite,
      title: data?.longName,
      subTitle: data.vehicleType,
      route: '/config-authoring/' + data.modelId,
      activeCard: false,
      data: data,
    }));
  }

  /**
   *
   * onSelect
   *  */
  onSelect(index: number) {
    const selectedConfig = this.configurations[index];

    const allConfigIndex = this.allConfigurations.findIndex(
      (config) => config.title === selectedConfig.title,
    );

    if (allConfigIndex !== -1) {
      this.allConfigurations[allConfigIndex].activeCard =
        !this.allConfigurations[allConfigIndex].activeCard;

      this.configurations[index].activeCard =
        this.allConfigurations[allConfigIndex].activeCard;
    }
  }

  /** method to reset deleted config*/
  resetDeleted() {
    const data = this.configurations.map((obj: ConfigCard) => {
      if (obj.activeCard) {
        return { ...obj, activeCard: false };
      } else return obj;
    });
    this.configService.saveConfig(data);
  }

  /** method to show confirmation delete modal*/
  confirmDeleteModal(): void {
    const arrayOfStrings: Array<string> = this.allConfigurations
      .filter((config: ConfigCard) => config.activeCard)
      .map((config: ConfigCard) => config.data.modelId ?? '');

    if (arrayOfStrings.length === 0) {
      return this.showToast(
        ToastTitle.Warning,
        'toast.msg.selectCanDb',
        ToastType.Warning,
      );
    }
    this.modalService.toggleDeleteConfirmModal();
  }

  closeAddModal = () => this.modalService.closeAddModal();
  closeDeleteModal = () => this.modalService.closeDeleteModal();
}
