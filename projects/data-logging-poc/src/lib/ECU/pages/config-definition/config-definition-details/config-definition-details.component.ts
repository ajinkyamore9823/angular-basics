import { Component, OnInit, ViewChild } from '@angular/core';
import { LoadingComponent } from '../../../shared/loading/loading.component';
import { ModalComponent } from '../../../shared/modal/modal.component';
import { FooterComponent } from '../../../shared/footer/footer.component';
import { HeaderComponent } from '../../../shared/header/header.component';
import { BreadcrumbComponent } from '../../../shared/breadcrumb/breadcrumb.component';
import { KpitButtonComponent } from '../../../common/kpit-button/kpit-button.component';
import { ConfigDataService } from '../../../services/config-data.service';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule, NgIf } from '@angular/common';
import { ModalService } from '../../../services/modal.service';
import { CommonService } from '../../../services/common.service';
import { BreadcrumbConstants } from '../../../constants/breadcrumb-constants';
import {
  ToastService,
  ToastTitle,
  ToastType,
} from '../../../services/toast.service';
import { ActivatedRoute } from '@angular/router';
import { BreadcrumbEnum, SelectOption } from '../../../interfaces/common-enum';
import {
  NgbDateStruct,
  NgbModule,
  NgbPopover,
  NgbPopoverModule,
  NgbTimeStruct,
} from '@ng-bootstrap/ng-bootstrap';
import { DateTime } from '../../../constants/DateTime';
import { designationTypeId } from '../../../constants/config-definition-constants';
import { DirtyComponent } from '../../../interfaces/dirty-component-enum';
import { DefinitionService } from '../../../services/definition.service';
import { ApiConstants } from '../../../constants/api-constants';
import { RestService } from '../../../services/rest.service';
import { ConfigurationService } from '../../../services/configuration.service';
import { Subscription } from 'rxjs';
import { TimePickerComponent } from '../../../common/time-picker/time-picker.component';
import '@angular/localize/init';
import { ConfigurationEnum } from '../../../interfaces/configuration-enum';
import { DefinitionEnum } from '../../../interfaces/definitions-enum';
import { PermissionConstants } from '../../../constants/permission-constants';
import { PermissionValidationService } from '../../../services/permission-validation.service';
import { CommonLibModule } from 'common-lib';

@Component({
  selector: 'app-config-definition-details',
  standalone: true,
  imports: [
    LoadingComponent,
    ModalComponent,
    HeaderComponent,
    FooterComponent,
    BreadcrumbComponent,
    KpitButtonComponent,
    TranslateModule,
    NgIf,
    CommonModule,
    ReactiveFormsModule,
    NgbModule,
    FormsModule,
    TimePickerComponent,
    NgbPopoverModule,
    CommonLibModule
  ],
  templateUrl: './config-definition-details.component.html',
  styleUrls: ['./config-definition-details.component.scss'],
})
export class ConfigDefinitionDetailsComponent
  implements OnInit, DirtyComponent
{
  @ViewChild('popoverRef', { static: false }) _popoverRef: NgbPopover;

  date = new Date();
  time = new Date();
  currentTime: NgbTimeStruct;
  minTime: NgbTimeStruct;
  minDate: NgbDateStruct;
  dateTime = new Date();
  isMeridian: boolean = false;
  isDateVisible: boolean = true;
  assetsIcon: any;
  screenName: string;
  breadcrumbMenu: Array<BreadcrumbEnum>;
  submitted: boolean = false;
  discardConfirmTitles: any = {
    title: 'leavePagePopup.confirm',
    subTitle: 'addConfig.modal.discardConfirm',
  };
  modalButtons: any;
  loading: any = {
    defLoading: true,
    updateLoading: false,
    getDetailsLoading: true,
  };
  _dIdOptions: Array<SelectOption> = [];
  selectedDidValue: SelectOption;
  definition: DefinitionEnum;

  definitionForm: FormGroup = new FormGroup({
    longName: new FormControl(''),
    messageFormatVersion: new FormControl(''),
    expiryTimeInEpoch: new FormControl(''),
    modifiedBy: new FormControl(''),
    modifiedDate: new FormControl(''),
  });
  permission_update: boolean = false;

  constructor(
    private dataSharingService: ConfigDataService,
    public modalService: ModalService,
    public fb: FormBuilder,
    public commonService: CommonService,
    private definitionService: DefinitionService,
    private toastService: ToastService,
    private route: ActivatedRoute,
    private restService: RestService,
    private configService: ConfigurationService,
    private permissionValidationService: PermissionValidationService,
  ) {}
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
      });
  };
  /**
   *
   * ngOnInit
   *  */
  ngOnInit(): void {
    const allowedPermissions_update: string[] = [
      PermissionConstants.PERMISSION_UPDATE_CONFIG,
    ];
    this.permission_update =
      this.permissionValidationService.validatePermission(
        allowedPermissions_update,
      );
    this.getConfig();
    this.setDesignationTypeId();
    this.currentTime = {
      hour: this.date.getHours(),
      minute: this.date.getMinutes(),
      second: this.date.getSeconds(),
    };
    this.minDate = {
      year: this.date.getFullYear(),
      month: this.date.getMonth() + 1,
      day: this.date.getDate(),
    };
    this.screenName = BreadcrumbConstants.screenTitles.CONFIG_DEF_EDIT;
    this.definitionForm = this.fb.group({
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
      modifiedBy: [''],
      modifiedDate: [''],
    });
    this.getConfigDetail();
    this.definitionForm.valueChanges.subscribe((formValues) => {
      const numericDate = new Date(formValues.expiryTimeInEpoch).getTime();
      if (
        formValues.longName === this.definition.longName &&
        numericDate === this.definition.expiryTimeInEpoch
      ) {
        this.setFormAsNotDirty();
      }
    });
  }
  /** method to get config definition detail*/
  getConfigDetail() {
    this.route?.params?.subscribe((params) => {
      this.configService?.getConfigDef(params['id1'])?.subscribe({
        next: (data) => {
          this.loading.getDetailsLoading = false;
          const configDetail = data.data[0];
          this.getDefinitionDetail(configDetail);
        },
        error: (e) => {
          this.loading.getDetailsLoading = false;
          this.commonService.showErrorMessage(e);
        },
      });
    });
  }

  /** method to set designationTypeId*/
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

  /** method to update config definition detail*/
  updateModel() {
    this.submitted = true;

    if (this.definitionForm.invalid) {
      return;
    }

    if (!this.definitionForm.dirty) {
      return;
    }
    this.loading.updateLoading = true;

    const url =
      ApiConstants.getBaseUrl() +
      ApiConstants.endPoints.definition +
      `/${this.definition.modelId}`;

    const numericDate = new Date(
      this.definitionForm.value.expiryTimeInEpoch,
    ).getTime();

    const additionalInfo = {
      author: this.definition.adminInformation.author,
      owner: this.definition.adminInformation.owner,
      createdDate: this.definition.adminInformation.createdDate,
    };

    const body = {
      active: this.definition.active,
      adminInformation: additionalInfo,
      deleted: this.definition.deleted,
      description: this.definition.description,
      id: this.definition.id,
      longName: this.definitionForm.value.longName
        ?.trim()
        ?.replace(/\s+/g, ' '),
      metadataInfo: this.definition.metadataInfo,
      modelId: this.definition.modelId,
      parentModelId: this.definition.parentModelId,
      messageFormatVersion: this.definition.messageFormatVersion,
      expiryTimeInEpoch: numericDate,
    };

    this.restService.doUpdate(url, body).subscribe({
      next: (response) => {
        this.loading.updateLoading = false;
        if (response.status) {
          this.getConfigDetail();
          this.setFormAsNotDirty();
          this.toastService.showToast(
            ToastTitle.Success,
            'toast.msg.configUpdate',
            ToastType.Success,
          );
        }
      },
      error: (e) => {
        this.loading.updateLoading = false;
        this.commonService.showErrorMessage(
          e,
          e?.error?.message?.replace(/Definition /gi, ''),
        );
        if (e?.error?.message?.includes('Invalid expiry time.')) {
          this.commonService.showErrorMessage(e, 'toast.msg.defFail');
        }
      },
    });
  }

  /**
   *
   * setFormAsNotDirty
   *  */
  setFormAsNotDirty() {
    this.definitionForm.markAsPristine();
  }

  /** method to discard config definition detail changes*/
  discardChanges() {
    if (this.definition && this.definitionForm.dirty) {
      const formattedDate = this.commonService.formatDateToString(
        this.definition.expiryTimeInEpoch,
      );
      const modifiedDate = this.commonService?.formatDateToString(
        this.definition?.adminInformation?.modifiedDate,
      );
      this.definitionForm?.setValue({
        longName: this.definition.longName,
        modifiedDate: modifiedDate,
        modifiedBy: this.definition?.adminInformation?.modifiedBy,
        messageFormatVersion: this.definition.messageFormatVersion,
        expiryTimeInEpoch: formattedDate,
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

  /** method to show confirmation popup for discard*/
  confirmDiscard() {
    if (this.definition && this.definitionForm.dirty) {
      this.modalService.toggleDiscardConfirmModal();
    }
  }
  /**
   *
   * get
   *  */
  get f(): { [key: string]: AbstractControl } {
    return this.definitionForm.controls;
  }
  /**
   *
   * setBreadCrumbMenu
   *  */
  setBreadCrumbMenu(
    configDetail: ConfigurationEnum,
    defDetail: DefinitionEnum,
  ) {
    this.breadcrumbMenu = this.commonService.processBreadcrumbMenu(
      BreadcrumbConstants?.config_definitions_edit,
      configDetail,
      defDetail,
    );
  }

  /** method to get config definition detail*/
  getDefinitionDetail(detail: ConfigurationEnum) {
    this.route.params.subscribe((params) => {
      this.definitionService.getDefinition(params['id2']).subscribe({
        next: (response) => {
          this.loading.defLoading = false;
          if (response?.status && response.newEntity) {
            const data = response.newEntity;
            this.definition = data;
            this.setBreadCrumbMenu(detail, data);
            const editDef = {
              ...data,
            };

            this.definitionService.setEditDefinition(editDef);
            const time = new Date(data.expiryTimeInEpoch);
            this.currentTime = {
              hour: time.getHours(),
              minute: time.getMinutes(),
              second: time.getSeconds(),
            };
            const formattedDate = this.commonService.formatDateToString(
              data.expiryTimeInEpoch,
            );
            const modifiedBy = this.commonService?.formatDateToString(
              data?.adminInformation?.modifiedDate,
            );
            this.definitionForm?.setValue({
              longName: data.longName,
              modifiedDate: modifiedBy,
              modifiedBy: data?.adminInformation?.modifiedBy,
              messageFormatVersion: data.messageFormatVersion,
              expiryTimeInEpoch: formattedDate,
            });
          }
        },
        error: (e) => {
          this.loading.defLoading = false;
          this.commonService.showErrorMessage(e);
        },
      });
    });
  }
  /**
   *
   * isDirty
   *  */
  isDirty(): boolean {
    return this.definitionForm.dirty;
  }

  /** method to update data for dataTime*/
  updateDate() {
    if (this.date) {
      this.dateTime = DateTime.getDateTime(this.date, this.time);
    }
    if (!this.time) {
      this.time = this.date;
    }
  }

  /** method to set Time Date detail*/
  setTimeDate(date: any) {
    this.definitionForm?.setValue({
      ...this.definitionForm.value,
      expiryTimeInEpoch: date.toString(),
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
  /**
   *
   * close
   *  */

  close() {
    this._popoverRef.close();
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
  /**
   *
   * today
   *  */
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
  } /**
   *
   * clear
   *  */
  clear() {
    this.definitionForm.setValue({
      ...this.definitionForm.value,
      expiryTimeInEpoch: '',
    });
  }
  /**
   *
   * setFormAsDirty
   *  */
  setFormAsDirty() {
    this.definitionForm.markAsDirty();
  }
  /**
   *
   * dateSelectionDone
   *  */
  dateSelectionDone(event: any) {
    const formattedDate = new Date(
      event.year,
      event.month - 1,
      event.day,
    ).toString();
    const currentTime = new Date().toLocaleTimeString('en-GB', {
      hour12: false,
    });
    const formattedDateTime = formattedDate.replace('00:00:00', currentTime);
    this.setTimeDate(formattedDateTime);
    this.dateTime = new Date(event.year, event.month - 1, event.day);
    this.setFormAsDirty();
    this._popoverRef.close();
  }

  /** method to update date and time*/
  updateTime(event: NgbTimeStruct) {
    if (!event) return;

    const selectedTime = new Date(
      this.dateTime.getFullYear(),
      this.dateTime.getMonth(),
      this.dateTime.getDate(),
      event.hour,
      event.minute,
      event.second || 0,
    );

    const currentTime = new Date();

    if (selectedTime < currentTime) {
      this.setTimeDate(currentTime);
      this.currentTime = {
        hour: currentTime.getHours(),
        minute: currentTime.getMinutes(),
        second: currentTime.getSeconds(),
      };
    }

    this.dateTime = DateTime.getDateTime(this.dateTime, selectedTime);
    this.definitionForm?.get('expiryTimeInEpoch')?.setValue(this.dateTime);
    this.setFormAsDirty();
  }

  openExpiryPopover() {
    if (this._popoverRef && !this._popoverRef.isOpen()) {
      this._popoverRef.open();
    }
  }
}
