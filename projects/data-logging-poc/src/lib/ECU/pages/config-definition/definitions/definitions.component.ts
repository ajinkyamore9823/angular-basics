import {
  Component,
  ElementRef,
  HostListener,
  OnInit,
  ViewChild,
} from '@angular/core';
import { HeaderComponent } from '../../../shared/header/header.component';
import { ModalComponent } from '../../../shared/modal/modal.component';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { KpitButtonComponent } from '../../../common/kpit-button/kpit-button.component';
import { KpitInputComponent } from '../../../common/kpit-input/kpit-input.component';
import { KpitCardComponent } from '../../../common/kpit-card/kpit-card.component';
import { FooterComponent } from '../../../shared/footer/footer.component';
import { ActivatedRoute, Router } from '@angular/router';
import { BreadcrumbComponent } from '../../../shared/breadcrumb/breadcrumb.component';
import { TranslateModule } from '@ngx-translate/core';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { TooltipModule } from '../../../common/kpit-tooltip/tooltip.module';
import { TooltipPosition } from '../../../common/kpit-tooltip/tooltip.enums';
import { Subscription } from 'rxjs';
import { ModalService } from '../../../services/modal.service';
import { ConfigDataService } from '../../../services/config-data.service';
import { ConfigurationService } from '../../../services/configuration.service';
import { RestService } from '../../../services/rest.service';
import {
  ToastService,
  ToastTitle,
  ToastType,
} from '../../../services/toast.service';
import { CommonService } from '../../../services/common.service';
import {
  BASE_PATH,
  BreadcrumbConstants,
} from '../../../constants/breadcrumb-constants';
import { ApiConstants } from '../../../constants/api-constants';
import { LoadingComponent } from '../../../shared/loading/loading.component';
import {
  BreadcrumbEnum,
  ModalTitleEnum,
  SelectOption,
} from '../../../interfaces/common-enum';
import {
  NgbDateStruct,
  NgbModule,
  NgbPopover,
  NgbPopoverModule,
  NgbTimeStruct,
} from '@ng-bootstrap/ng-bootstrap';
import { DateTime } from '../../../constants/DateTime';
import { designationTypeId } from '../../../constants/config-definition-constants';
import { DefinitionService } from '../../../services/definition.service';
import { TimePickerComponent } from '../../../common/time-picker/time-picker.component';
import '@angular/localize/init';
import { ConfigurationEnum } from '../../../interfaces/configuration-enum';
import { DefinitionEnum } from '../../../interfaces/definitions-enum';
import { PermissionConstants } from '../../../constants/permission-constants';
import { PermissionValidationService } from '../../../services/permission-validation.service';
import { CommonLibModule } from 'common-lib';

interface DefCard {
  icon: string;
  title: string;
  route: string;
  activeCard: boolean;
  data: DefinitionEnum;
}
@Component({
  selector: 'app-definitions',
  standalone: true,
  imports: [
    HeaderComponent,
    ModalComponent,
    CommonModule,
    KpitButtonComponent,
    KpitInputComponent,
    KpitCardComponent,
    FooterComponent,
    NgIf,
    NgFor,
    BreadcrumbComponent,
    TranslateModule,
    ReactiveFormsModule,
    TooltipModule,
    LoadingComponent,
    NgbModule,
    FormsModule,
    TimePickerComponent,
    NgbPopoverModule,
    CommonLibModule
  ],

  templateUrl: './definitions.component.html',
  styleUrls: ['./definitions.component.scss'],
})
export class DefinitionsComponent implements OnInit {
  @ViewChild('popoverRef', { static: false }) _popoverRef: NgbPopover;

  TooltipPosition: typeof TooltipPosition = TooltipPosition;
  date = new Date();
  time = new Date();
  currentTime: NgbTimeStruct;
  minDate: NgbDateStruct;
  dateTime = new Date();
  isMeridian: boolean = false;
  permission_delete: boolean = true;
  permission_add: boolean = true;
  permission_view: boolean = true;

  modalTitles: ModalTitleEnum;
  configIcon: any;
  modalButtons: any;
  breadcrumbMenu: Array<BreadcrumbEnum>;
  screenName: string;
  submitted: boolean = false;
  definitions: Array<DefCard> = [];
  deleteConfirm: boolean = false;
  isDateVisible: boolean = true;
  parentModelId: string;
  deleteConfirmTitles: ModalTitleEnum = {
    title: 'leavePagePopup.confirm',
    subTitle: 'definitions.modal.deleteConfirm',
  };

  loading = {
    getDefLoading: true,
    createDefLoading: false,
    deleteDefLoading: false,
    getDetailsLoading: true,
  };
  _dIdOptions: Array<SelectOption> = [];
  selectedDidValue: SelectOption;
  totalElements: number = 0;
  pageNumber: number = 1;
  pageSize: number = 20;
  allDefinitions: Array<DefCard> = [];
  searchString = '';
  @ViewChild('fileInput') fileInput: ElementRef;
  private subscription: Subscription;
  constructor(
    public modalService: ModalService,
    private dataSharingService: ConfigDataService,
    private permissionValidationService: PermissionValidationService,
    private definitionService: DefinitionService,
    private restService: RestService,
    public router: Router,
    private toastService: ToastService,
    private commonService: CommonService,
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private configService: ConfigurationService,
  ) {}

  form: FormGroup = new FormGroup({
    longName: new FormControl(''),
    messageFormatVersion: new FormControl(''),
    expiryTimeInEpoch: new FormControl(''),
  });

  /**
   *
   * getConfig
   *  */
  private configDataSubscription: Subscription;
  getConfig = () => {
    this.configDataSubscription =
      this.dataSharingService?.sharedData$?.subscribe((data) => {
        this.modalTitles = {
          title: data?.['modalConstants']?.addNewDef,
          subTitle: data?.['modalConstants']?.addSubDef,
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
    this.definitionService?.saveDefinitions([]);
    const allowedPermissions_add: string[] = [
      PermissionConstants.PERMISSION_CREATE_CONFIG,
    ];
    this.permission_add = this.permissionValidationService.validatePermission(
      allowedPermissions_add,
    );
    const allowedPermissions_delete: string[] = [
      PermissionConstants.PERMISSION_DELETE_CONFIG,
    ];
    this.permission_delete =
      this.permissionValidationService.validatePermission(
        allowedPermissions_delete,
      );

    const allowedPermissions_view: string[] = [
      PermissionConstants.PERMISSION_VIEW_ALL_CONFIG,
      PermissionConstants.PERMISSION_UPDATE_CONFIG,
      PermissionConstants.PERMISSION_CREATE_CONFIG,
    ];
    this.permission_view = this.permissionValidationService.validatePermission(
      allowedPermissions_view,
    );

    this.getConfig();
    this.currentTime = {
      hour: this.time.getHours(),
      minute: this.time.getMinutes(),
      second: this.time.getSeconds(),
    };
    this.minDate = {
      year: this.date.getFullYear(),
      month: this.date.getMonth() + 1,
      day: this.date.getDate(),
    };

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
      messageFormatVersion: [
        '',
        [
          Validators.required,
          this.commonService.maxLengthValidator(255),
          Validators.pattern(/^[a-zA-Z0-9 .]*$/),
          this.commonService.spaceOnlyValidator,
        ],
      ],
      expiryTimeInEpoch: ['', Validators.required],
    });

    this.screenName = BreadcrumbConstants.screenTitles.CONFIG_DEF;
    this.subscription = this.definitionService
      ?.getDefinitions()
      .subscribe((data) => {
        this.definitions = data;
        this.allDefinitions = data;
      });
    this.getAllDefinitions(this.pageNumber, this.pageSize);
    this.setDesignationTypeId();
    this.getConfigDetail();
  }

  /** method to set designation Type Id for config definition detail*/
  setDesignationTypeId() {
    const ids = designationTypeId.map((id) => {
      const newMap: SelectOption = {
        label: id,
        value: id,
      };
      return newMap;
    });
    this._dIdOptions = ids;
  }

  /** method to create config definition*/
  createDefinition() {
    this.submitted = true;

    if (this.form.invalid) {
      return;
    }

    this.loading.createDefLoading = true;
    this.pageSize = 20;
    const url =
      ApiConstants.getBaseUrl() +
      ApiConstants.endPoints.definition +
      ApiConstants.create;

    const defBody: DefinitionEnum = {
      active: true,
      parentModelId: this.parentModelId,
      description: '',
      ...this.form.value,
      longName: this.form.value.longName?.trim()?.replace(/\s+/g, ' '),
      expiryTimeInEpoch: new Date(this.form.value.expiryTimeInEpoch).getTime(),
    };
    this.restService.doPost(url, defBody).subscribe({
      next: (response) => {
        this.loading.createDefLoading = false;
        this.getAllDefinitions(this.pageNumber, this.pageSize);
        if (response.status) {
          this.onClickModal();
          this.showToast(
            ToastTitle.Success,
            'toast.msg.configSave',
            ToastType.Success,
          );
        }
      },
      error: (e) => {
        this.loading.createDefLoading = false;

        if (
          !e?.error?.status &&
          e?.error?.message?.includes(
            'Configuration Definition already exists with name',
          )
        ) {
          this.commonService.showErrorMessage(e, {
            msg: 'Configuration already exists with name',
            value: this.form.value.longName,
          });
        } else if (e?.error?.message?.includes('Invalid expiry time.')) {
          this.commonService.showErrorMessage(e, 'toast.msg.defFail');
        } else {
          this.commonService.showErrorMessage(e);
        }
      },
    });
  }

  /** method to get config definition detail*/
  getConfigDetail() {
    this.route?.params?.subscribe((params) => {
      this.configService?.getConfigDef(params['id'])?.subscribe({
        next: (data) => {
          this.loading.getDetailsLoading = false;
          const configDef = data.data[0];
          this.setBreadCrumbMenu(configDef);
        },
        error: (e) => {
          this.loading.getDetailsLoading = false;
          this.commonService.showErrorMessage(e);
        },
      });
    });
  }

  /** method to set breadcrumb menu*/
  setBreadCrumbMenu(configDetail: ConfigurationEnum) {
    this.breadcrumbMenu = this.commonService.processBreadcrumbMenu(
      BreadcrumbConstants?.definitions,
      configDetail,
    );
  }
  /** method to get config definitions*/
  getAllDefinitions(page: number, pageSize: number) {
    this.route?.params?.subscribe((params) => {
      this.parentModelId = params['id'];
      this.loading.getDefLoading = true;
      const url =
        ApiConstants.getBaseUrl() +
        ApiConstants.endPoints.definition +
        `?parentModelId=${params['id']}&page=${page - 1}&size=${pageSize}`;
      this.restService.doGet(url).subscribe({
        next: (res) => {
          this.loading.getDefLoading = false;
          if (res.status) {
            const data = res?.newEntity;
            this.pageSize = data?.totalElements;
            this.totalElements = data?.totalElements;
            const finalDefData = this.createDefinitionData(data?.content);

            if (data?.content?.length === 20) {
              this.getAllDefinitions(this.pageNumber, data?.totalElements);
            } else if (data?.content?.length == 0) {
              this.definitionService?.saveDefinitions([]);
            } else {
              this.definitionService?.saveDefinitions(finalDefData);
            }
          }
        },
        error: (e) => {
          this.loading.getDefLoading = false;
          this.commonService.showErrorMessage(e);
        },
      });
    });
  }
  /**
   *
   * get
   *  */
  get f(): { [key: string]: AbstractControl } {
    return this.form?.controls;
  }
  /**
   *
   * fValue
   *  */
  fValue(key: string) {
    return this.form.value[key];
  }
  /**
   *
   * onClickModal
   *  */
  onClickModal(): void {
    this.modalService.toggleAddDefModal();
    this.clearData();
    this.form.setValue({
      ...this.form.value,
      messageFormatVersion: 'N1.1.1',
    });
  }

  isTimestampExpired(timestamp: number) {
    const currentTime = new Date().getTime();

    if (currentTime > timestamp) {
      return true;
    } else {
      return false;
    }
  }
  /**
   *
   * onClickCard
   *  */
  onClickCard(data: DefCard) {
    if (!this.permission_view) {
      this.toastService.showToast(
        ToastTitle.unAuth,
        'You are not authorized to perform this action.',
        ToastType.Error,
      );
    } else {
      this.definitionService.setId(data.data.modelId ?? '');
      this.definitionService.setEditDefinition(data.data);
      this.router?.navigate([BASE_PATH + data.route], {
        state: { data: data },
      });
      this.resetDeleted();
    }
  }

  /** method to show data after search*/
  onSearch(value: string) {
    const inputValue = value?.trim()?.replace(/\s+/g, ' ');
    this.searchString = inputValue;

    if (inputValue.length > 0) {
      const filteredData = this.filterData(inputValue);
      if (filteredData.length > 0) {
        this.definitions = filteredData;
      } else {
        this.definitions = [];
      }
    } else {
      this.definitions = this.allDefinitions;
    }
  }

  /** method to filter data*/
  filterData(inputValue: string) {
    const searchTerm = inputValue.toLowerCase();
    const data = this.allDefinitions;

    // Group 1: Titles that start with the search term
    const startsWith = data
      ?.filter((item) => item?.title?.toLowerCase().startsWith(searchTerm))
      ?.sort((a, b) =>
        a.title.localeCompare(b.title, undefined, { sensitivity: 'base' }),
      );

    // Group 2: Titles that contain the search term elsewhere
    const contains = data
      ?.filter(
        (item) =>
          item?.title &&
          item.title.toLowerCase().includes(searchTerm) &&
          !item.title.toLowerCase().startsWith(searchTerm),
      )
      ?.sort((a, b) =>
        a.title.localeCompare(b.title, undefined, { sensitivity: 'base' }),
      );

    // Combine both groups
    return [...startsWith, ...contains];
  }
  /**
   *
   * clearData
   *  */
  clearData() {
    this.submitted = false;
    this.form.reset();
  }

  @HostListener('document:keydown.enter', ['$event'])
  onHideModal(event?: KeyboardEvent) {
    if (event?.key === 'Enter' && event?.target instanceof HTMLInputElement) {
      event.preventDefault();
      event.stopPropagation();
      return;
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

  /** method to create config definition data*/
  createDefinitionData(configData: Array<DefinitionEnum>): Array<DefCard> {
    // Sort by modifiedDate (or createdDate) descending
    const sortedData = [...configData].sort((a, b) => {
      const dateA = new Date(
        a.adminInformation.modifiedDate || a.adminInformation.createdDate || 0,
      ).getTime();
      const dateB = new Date(
        b.adminInformation.modifiedDate || b.adminInformation.createdDate || 0,
      ).getTime();
      return dateB - dateA;
    });

    return sortedData.map((data: DefinitionEnum) => ({
      icon: this.configIcon?.configWhite,
      title: data?.longName,
      route: `/config-def-option/${data.parentModelId}/${data.modelId}`,
      activeCard: false,
      data: data,
    }));
  }
  /**
   *
   * onSelect
   *  */
  onSelect(index: number) {
    const selectedConfig = this.definitions[index];

    const allConfigIndex = this.allDefinitions.findIndex(
      (config) => config.title === selectedConfig.title,
    );

    if (allConfigIndex !== -1) {
      this.allDefinitions[allConfigIndex].activeCard =
        !this.allDefinitions[allConfigIndex].activeCard;

      this.definitions[index].activeCard =
        this.allDefinitions[allConfigIndex].activeCard;
    }
  }

  /** method to reset deleted data for config definition*/
  resetDeleted() {
    const data = this.definitions.map((obj: DefCard) => {
      if (obj.activeCard) {
        return { ...obj, activeCard: false };
      } else return obj;
    });
    this.definitionService.saveDefinitions(data);
  }

  /** method to delete data*/
  onDelete() {
    this.loading.deleteDefLoading = true;
    // Collect all selected cards from the master list, not just the filtered view
    const selectedIds: Array<string> = this.allDefinitions
      .filter((def) => def.activeCard)
      .map((def) => def.data.modelId ?? '');

    if (selectedIds.length > 0) {
      let deleteCall = 0;

      selectedIds.forEach((id) => {
        const url =
          ApiConstants.getBaseUrl() +
          ApiConstants.endPoints.definition +
          `/${id}`;
        this.restService.doDelete(url).subscribe({
          next: (response) => {
            if (response.status) {
              deleteCall++;
              if (selectedIds.length === deleteCall) {
                this.loading.deleteDefLoading = false;
                this.searchString = '';
                this.confirmDeleteModal();
                this.showToast(
                  ToastTitle.Success,
                  'toast.msg.configDelete',
                  ToastType.Success,
                );
                this.getAllDefinitions(this.pageNumber, this.pageSize);
              }
            }
          },
          error: (e) => {
            this.loading.deleteDefLoading = false;
            this.confirmDeleteModal();
            this.commonService.showErrorMessage(e);
          },
        });
      });
    } else {
      this.showToast(
        ToastTitle.Warning,
        'toast.msg.selectConfig',
        ToastType.Warning,
      );
    }
  }

  /** method to show confirmation for delete modal*/
  confirmDeleteModal(): void {
    const arrayOfStrings: Array<string> = this.allDefinitions
      .filter((def) => def.activeCard)
      .map((def) => def.data.modelId ?? '');

    if (arrayOfStrings.length === 0) {
      return this.showToast(
        ToastTitle.Warning,
        'toast.msg.selectConfig',
        ToastType.Warning,
      );
    }
    this.modalService.toggleDeleteConfirmModal();
  }

  /**
   *
   * updateDate
   *  */

  updateDate() {
    if (this.date) {
      this.dateTime = DateTime.getDateTime(this.date, this.time);
    }
    if (!this.time) {
      this.time = this.date;
    }
  }

  setTimeDate(date: Date | string) {
    this.form?.setValue({
      ...this.form.value,
      expiryTimeInEpoch: date?.toString(),
    });
  }

  /** method to show date*/
  showDate() {
    this.isDateVisible = true;
  }

  /** method to show time*/
  showTime() {
    this.isDateVisible = false;
  }

  // onFocus(event: any) {
  //   event.open();
  // }
  close() {
    this._popoverRef?.close();
  }

  /** method to show current date and time*/
  now() {
    this.dateTime = DateTime.now(this.date);
    this.time = this.dateTime;
    this.setTimeDate(this.dateTime);
    const time = new Date();
    this.currentTime = {
      hour: time.getHours(),
      minute: time.getMinutes(),
      second: time.getSeconds(),
    };
  }

  today() {
    this.date = this.time = new Date();
    this.dateTime = DateTime.now(this.date);
    this.setTimeDate(this.dateTime);
    const time = new Date();
    this.currentTime = {
      hour: time.getHours(),
      minute: time.getMinutes(),
      second: time.getSeconds(),
    };
  }
  clear() {
    this.form.setValue({
      ...this.form.value,
      expiryTimeInEpoch: '',
    });
    this.date = new Date();
    this.dateTime = DateTime.now(this.date);
  }

  /** method for date selection*/
  dateSelectionDone(event: NgbDateStruct) {
    const formattedDate = new Date(
      event.year,
      event.month - 1,
      event.day,
    ).toString();
    const currentTime = new Date().toLocaleTimeString();
    const formattedDateTime = formattedDate.replace('00:00:00', currentTime);
    this.setTimeDate(formattedDateTime);
    this.dateTime = new Date(event.year, event.month - 1, event.day);
    this._popoverRef?.close();
  }

  /** method to update date and time*/
  updateTime(event: NgbTimeStruct) {
    if (!event) return;

    const selectedDate = new Date(this.dateTime);

    if (event) {
      const selectedTime = new Date(
        selectedDate.getFullYear(),
        selectedDate.getMonth(),
        selectedDate.getDate(),
        event.hour,
        event.minute,
        event.second,
      );

      if (DateTime.validateTime(selectedTime)) {
        this.dateTime = DateTime.getDateTime(this.dateTime, selectedTime);
        this.form.setValue({
          ...this.form.value,
          expiryTimeInEpoch: this.dateTime,
        });
      } else {
        const currentTime = new Date();
        this.currentTime = {
          hour: currentTime.getHours(),
          minute: currentTime.getMinutes(),
          second: currentTime.getSeconds(),
        };
      }
    }
  }

  closeAddDefModal = () => this.modalService.addDefState.next(false);
  closeDeleteModal = () => this.modalService.closeDeleteModal();

  openExpiryPopover() {
    if (this._popoverRef && !this._popoverRef.isOpen()) {
      this._popoverRef.open();
    }
  }
}
