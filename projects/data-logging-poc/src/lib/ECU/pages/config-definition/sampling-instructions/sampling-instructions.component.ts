import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from '../../../shared/header/header.component';
import { FooterComponent } from '../../../shared/footer/footer.component';
import { BreadcrumbComponent } from '../../../shared/breadcrumb/breadcrumb.component';
import { LoadingComponent } from '../../../shared/loading/loading.component';
import { CommonModule, NgIf } from '@angular/common';
import { BreadcrumbConstants } from '../../../constants/breadcrumb-constants';
import { DirtyComponent } from '../../../interfaces/dirty-component-enum';
import { CommonService } from '../../../services/common.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { DefinitionService } from '../../../services/definition.service';
import {
  ToastService,
  ToastTitle,
  ToastType,
} from '../../../services/toast.service';
import { ActivatedRoute } from '@angular/router';
import { ConfigurationService } from '../../../services/configuration.service';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { KpitButtonComponent } from '../../../common/kpit-button/kpit-button.component';
import { ConfigDataService } from '../../../services/config-data.service';
import { ModalService } from '../../../services/modal.service';
import { KpitSelectComponent } from '../../../common/kpit-select/kpit-select.component';
import {
  BreadcrumbEnum,
  ModalTitleEnum,
  SelectOption,
} from '../../../interfaces/common-enum';
import {
  dataPriority,
  periodUnit,
  prePostDurationUnit,
  triggerTypes,
} from './constants';
import { ApiConstants } from '../../../constants/api-constants';
import { RestService } from '../../../services/rest.service';
import { ModalComponent } from '../../../shared/modal/modal.component';
import { Subscription } from 'rxjs';
import { ConfigurationEnum } from '../../../interfaces/configuration-enum';
import { DefinitionEnum } from '../../../interfaces/definitions-enum';
import { SimpleEventEnum } from '../../../interfaces/simple-events-enum';
import { SamplingInstructionEnum } from '../../../interfaces/sampling-instruction-enum';
import { PermissionConstants } from '../../../constants/permission-constants';
import { PermissionValidationService } from '../../../services/permission-validation.service';
import { CommonLibModule } from 'common-lib';

@Component({
  selector: 'app-sampling-instructions',
  standalone: true,
  imports: [
    HeaderComponent,
    FooterComponent,
    BreadcrumbComponent,
    LoadingComponent,
    NgIf,
    KpitButtonComponent,
    KpitSelectComponent,
    TranslateModule,
    ReactiveFormsModule,
    CommonModule,
    ModalComponent,
    CommonLibModule
  ],
  templateUrl: './sampling-instructions.component.html',
  styleUrls: ['./sampling-instructions.component.scss'],
})
export class SamplingInstructionsComponent implements OnInit, DirtyComponent {
  screenName: string;
  breadcrumbMenu: Array<BreadcrumbEnum>;
  assetsIcon: any;
  loading: any = {
    getDetailsLoading: true,
    updateLoading: false,
    getEvLoading: false,
    getSamplingLoading: true,
  };
  submitted: boolean = false;
  permissionSave: boolean = true;

  modalButtons: any;
  discardConfirmTitles: ModalTitleEnum = {
    title: 'leavePagePopup.confirm',
    subTitle: 'addConfig.modal.discardConfirm',
  };

  triggerTypes: Array<SelectOption>;
  selectedTriggerType: SelectOption;

  periodUnits: Array<SelectOption>;
  selectedPeriodUnit: SelectOption;

  prePostDurationUnits: Array<SelectOption>;
  selectedPrePostDurationUnits: SelectOption;

  dataPriority: Array<SelectOption>;
  selectedDataPriority: SelectOption;

  startEventIds: Array<SelectOption>;
  selectedStartEventId: SelectOption | undefined = undefined;

  endEventIds: Array<SelectOption>;
  selectedEndEventId: SelectOption | undefined = undefined;

  numberValidator: Array<any>;
  lengthSpaceValidator: Array<any>;

  samplingData: SamplingInstructionEnum;

  form: FormGroup = new FormGroup({
    specDescription: new FormControl(''),
    triggerType: new FormControl(''),
    samplingTransmitPeriodUnit: new FormControl(''),
    samplingPeriod: new FormControl(1000),
    maxTransmitPeriod: new FormControl(3601),
    maxSetSize: new FormControl(3600),
    preEventSamplingDuration: new FormControl(''),
    postEventSamplingDuration: new FormControl(''),
    prepostEventDurationUnit: new FormControl(''),
    startingEventId: new FormControl(''),
    endingEventId: new FormControl(''),
    dataSamplingConfigDescription: new FormControl(''),
    activateDataDescription: new FormControl(''),
    dataPriority: new FormControl(''),
  });

  EVENT_BASED = 'event_based';
  permissionView: boolean= true;
  constructor(
    public commonService: CommonService,
    public translateService: TranslateService,
    private permissionValidationService: PermissionValidationService,
    private definitionService: DefinitionService,
    public toastService: ToastService,
    private route: ActivatedRoute,
    private configService: ConfigurationService,
    public dataSharingService: ConfigDataService,
    public modalService: ModalService,
    public fb: FormBuilder,
    public restService: RestService,
  ) {
    this.numberValidator = [
      Validators.required,
      Validators.pattern(/^[0-9]+$/),
      this.commonService?.integerNumberValidator,
      this.commonService?.spaceOnlyValidator,
    ];

    this.lengthSpaceValidator = [
      this.commonService?.maxLengthValidator(255),
      this.commonService?.spaceOnlyValidator,
    ];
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
      });
  };

  /**
   *
   * ngOnInit
   *  */
  ngOnInit(): void {
    const allowedPermissions_save: string[] = [
      PermissionConstants.PERMISSION_UPDATE_SAMPLE_INSTRUCTION,
    ];
    this.permissionSave = this.permissionValidationService.validatePermission(
      allowedPermissions_save,
    );
     const allowedPermissions_update: string[] = [
      PermissionConstants.PERMISSION_VIEW_ALL_SAMPLE_INSTRUCTION,
    ];
    this.permissionView = this.permissionValidationService.validatePermission(
      allowedPermissions_update,
    );

    this.getConfig();
    this.screenName = BreadcrumbConstants?.screenTitles?.SAMPLING_INST;

    this.getConfigDetail();
    this.setDropDownData();
    this.setForm();
    this.onUpdateMaxSetSize();
    this.onUpdateTriggerType();
    this.getSamplingData();
  }

  /**
   *
   * Method onUpdateTriggerType
   *  */
  onUpdateTriggerType() {
    this.form?.get('triggerType')?.valueChanges?.subscribe((value) => {
      if (value?.value === this.EVENT_BASED) {
        this.form?.get('startingEventId')?.setValidators([Validators.required]);
      } else {
        this.form?.get('startingEventId')?.clearValidators();
      }
      this.form?.get('startingEventId')?.updateValueAndValidity();
    });
  }
  /**
   *
   * Method onUpdateMaxSetSize
   *  */
  onUpdateMaxSetSize() {
    this.form?.get('maxSetSize')?.valueChanges.subscribe((value) => {
      this.form?.get('maxTransmitPeriod')?.setValue(value + 1);
    });
  }

  /**
   *
   * Method onBlur
   *  */
  onBlur() {
    this.form
      ?.get('maxTransmitPeriod')
      ?.setValue(this.form.value.maxSetSize + 1);
  }

  /**
   *
   * Method SetForm
   *  */
  setForm() {
    const numberValidateNotReq = this.numberValidator.slice(1);

    this.form = this.fb.group({
      specDescription: ['', Validators.compose(this.lengthSpaceValidator)],
      triggerType: ['', [Validators.required]],
      samplingTransmitPeriodUnit: ['', [Validators.required]],
      samplingPeriod: [
        1000,
        Validators.compose([
          ...this.numberValidator,
          Validators.max(2147483647), // 2^31 - 1
          Validators.min(1),
        ]),
      ],
      maxTransmitPeriod: [
        3601,
        Validators.compose([
          ...this.numberValidator,
          Validators.max(2147483647), // 2^31 - 1
          Validators.min(1),
        ]),
      ],
      maxSetSize: [
        3600,
        Validators.compose([
          ...this.numberValidator,
          Validators.max(2147483646), // 2^31 - 2
          Validators.min(1),
        ]),
      ],
      preEventSamplingDuration: [
        '',
        Validators.compose([
          ...numberValidateNotReq,
          Validators.max(2147483647), // 2^31 - 1
          Validators.min(1),
        ]),
      ],
      postEventSamplingDuration: [
        '',
        Validators.compose([
          ...numberValidateNotReq,
          Validators.max(2147483647), // 2^31 - 1
          Validators.min(1),
        ]),
      ],
      prepostEventDurationUnit: [''],
      startingEventId: [''],
      endingEventId: [''],
      dataSamplingConfigDescription: [
        '',
        Validators.compose(this.lengthSpaceValidator),
      ],
      activateDataDescription: [
        '',
        Validators.compose([
          Validators.pattern(/^[a-zA-Z0-9 ]*$/),
          this.commonService.spaceOnlyValidator,
          this.maxLengthExcludingSpaces(255),
        ]),
      ],
      dataPriority: ['', [Validators.required]],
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

  limitInputLength(event: any, maxLength: number, fieldName: string) {
    const input = event.target;
    let value = input.value;
    if (value && value.length > maxLength) {
      value = value.slice(0, maxLength);
      input.value = value;
      this.form.get(fieldName)?.setValue(Number(value), { emitEvent: false });
    }
  }

  /**
   *
   * Method to get Form Error
   *  */
  get f(): { [key: string]: AbstractControl } {
    return this.form.controls;
  }

  /**
   *
   * Method isDirty
   *  */
  isDirty(): boolean {
    return this.form.dirty;
  }

  /**  method to set breadcrumb menu. */
  setBreadCrumbMenu(detail: ConfigurationEnum, configDef: DefinitionEnum) {
    this.breadcrumbMenu = this.commonService?.processBreadcrumbMenu(
      BreadcrumbConstants?.sampling_instruction,
      detail,
      configDef,
    );
  }

  /** method to call get configuration details api  */
  getConfigDetail() {
    this.route?.params?.subscribe((params) => {
      this.configService?.getConfigDef(params['id1'])?.subscribe({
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
    });
  }

  /** method to call get definition details  api */
  getDefDetail(details: ConfigurationEnum) {
    this.route.params?.subscribe((params) => {
      this.definitionService?.getDefinition(params['id2'])?.subscribe({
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
    });
  }

  /**
   *
   * Method onSave
   *  */
  onSave() {
    this.submitted = true;

    if (this.form.invalid || !this.form.dirty) {
      return;
    }
    const url =
      ApiConstants.getBaseUrl() +
      ApiConstants.endPoints.samplingInst +
      ApiConstants.update;

    const requestBody = {
      ...this.samplingData,
      ...this.form.value,
      dataPriority: this.getValueByKey(this.form.value, 'dataPriority'),
      samplingTransmitPeriodUnit: this.getValueByKey(
        this.form.value,
        'samplingTransmitPeriodUnit',
      ),
      triggerType: this.getValueByKey(this.form.value, 'triggerType'),
      prepostEventDurationUnit: this.getValueByKey(
        this.form.value,
        'prepostEventDurationUnit',
      ),
      startingEventId: this.selectedStartEventId?.label,
      endingEventId: this.selectedEndEventId?.label,
    };
    this.loading.updateLoading = true;
    this.restService.doPost(url, requestBody).subscribe({
      next: (response) => {
        this.loading.updateLoading = false;

        if (response.status) {
          this.getSamplingData();
          this.form.markAsPristine();
          this.toastService.showToast(
            ToastTitle.Success,
            'toast.msg.saveData',
            ToastType.Success,
          );
        }
      },
      error: (e) => {
        this.loading.updateLoading = false;
        this.commonService.showErrorMessage(e);
      },
    });
  }

  /**
   *
   * Method getSamplingData
   *  */
  getSamplingData() {
    this.route.params.subscribe((param) => {
      const url =
        ApiConstants.getBaseUrl() +
        ApiConstants.endPoints.samplingInst +
        ApiConstants.get +
        `?parentModelId=${param['id2']}&configModelId=${param['id1']}`;

      this.restService.doGet(url).subscribe({
        next: (response) => {
          this.loading.getSamplingLoading = false;
          if (response.status) {
            const data = response.data[0];
            this.samplingData = data;
            this.setData(data);
            this.getEvents();
          }
        },
        error: (e) => {
          this.loading.getSamplingLoading = false;
          this.commonService.showErrorMessage(e);
        },
      });
    });
  }

  /**
   *
   * Method getEvents
   *  */
  getEvents() {
    this.route.params.subscribe((param) => {
      const url =
        ApiConstants.getBaseUrl() +
        ApiConstants.endPoints.event +
        `/parentModelId=${param['id2']}`;
      this.loading.getEvLoading = true;

      this.restService.doGet(url).subscribe({
        next: (response) => {
          this.loading.getEvLoading = false;
          if (response.status) {
            const data = response.data;
            const finalData = this.createEventData(data);
            this.startEventIds = finalData;
            this.setSelectedStartEvent(finalData);
            this.setSelectedEvent(finalData);
          }
        },
        error: (e) => {
          this.loading.getEvLoading = false;
                    this.commonService.showErrorMessage(e);

        },
      });
    });
  }

  /**
   *
   * Method confirmDiscard
   *  */
  confirmDiscard() {
    if (this.form.dirty) {
      this.modalService.toggleDiscardConfirmModal();
    }
  }

  /**
   *
   * Method getValueByKey
   *  */
  getValueByKey(obj: any, key: string) {
    if (
      obj &&
      Object.prototype.hasOwnProperty.call(obj, key) &&
      obj[key] &&
      Object.prototype.hasOwnProperty.call(obj[key], 'value') &&
      obj[key]?.value !== undefined
    ) {
      return obj[key].value;
    } else {
      return '';
    }
  }

  /**
   *
   * Method setDropDownData
   *  */
  setDropDownData() {
    this.triggerTypes = this.createDropdownData(triggerTypes);
    this.periodUnits = this.createDropdownData(periodUnit);
    this.prePostDurationUnits = this.createDropdownData(prePostDurationUnit);
    this.dataPriority = this.createDropdownData(dataPriority);
  }

  /**
   *
   * Method createDropdownData
   *  */
  createDropdownData(data: Array<string | any>) {
    return data.map((item) => ({
      label: item,
      value: item,
    }));
  }

  /**
   *
   * Method createObjectData
   *  */
  createObjectData(value: string) {
    if (value !== null && value?.length > 0) {
      return {
        label: value,
        value: value,
      };
    } else {
      return null;
    }
  }

  /**
   *
   * Method onChangeTriggerType
   *  */
  onChangeTriggerType(option: SelectOption) {
    this.selectedTriggerType = { label: option.label, value: option.value };
  }

  /**
   *
   * Method onChangeStartEvent
   *
   *  */
  onChangeStartEvent(option: SelectOption) {
    this.selectedStartEventId = option;
    this.selectedEndEventId = undefined;
    this.form?.get('postEventSamplingDuration')?.setValue('');
    this.form?.get('startingEventId')?.setValue(option.label);
    this.setEndEvents(option);
  }

  /**
   *
   * Method  setEndEvents
   *  */
  setEndEvents(option: SelectOption) {
    const endIds = this.startEventIds?.map((item) => ({ ...item }));
    this.endEventIds = this.filterArray(endIds, option);
  }

  /**
   *
   * Method onChangeEndEvent
   *  */
  onChangeEndEvent(option: SelectOption) {
    this.selectedEndEventId = option;
    this.form?.get('endingEventId')?.setValue(option.label);
  }

  /**
   *
   * Method filterArray
   *  */
  filterArray(array: Array<any>, option: SelectOption) {
    return array?.filter((obj) => obj['label'] !== option?.label);
  }

  /**
   *
   * Method to setSelectedStartEvent
   *  */
  setSelectedStartEvent(data: Array<SelectOption>) {
    const startEv = data?.filter(
      (obj: SelectOption) => this.samplingData.startingEventId === obj.label,
    );
    this.selectedStartEventId = startEv[0];
    this.setEndEvents(startEv[0]);
  }

  /**
   *
   * method to set Selected event
   *  */
  setSelectedEvent(data: Array<SelectOption>) {
    const endEv = data?.filter(
      (obj: SelectOption) => this.samplingData.endingEventId === obj.label,
    );
    this.selectedEndEventId = endEv[0];
  }

  /**
   *
   * method to create event data
   *  */
  createEventData(data: Array<SimpleEventEnum>) {
    return data?.map((item) => ({ label: item?.eventId ?? '', value: item }));
  }

  /**
   *
   * method to discard changes
   *  */
  discardChanges() {
    this.setData(this.samplingData);
    this.modalService.toggleDiscardConfirmModal();
    this.form.markAsPristine();
    this.toastService.showToast(
      ToastTitle.Success,
      'toast.msg.discard',
      ToastType.Success,
    );
  }

  /**
   *
   * set Form Data
   *  */
  setData(data: SamplingInstructionEnum) {
    this.selectedTriggerType = this.createObjectData(data?.triggerType) as any;
    this.selectedPeriodUnit = this.createObjectData(
      data?.samplingTransmitPeriodUnit,
    ) as any;
    this.selectedDataPriority = this.createObjectData(
      data?.dataPriority,
    ) as any;
    this.selectedPrePostDurationUnits = this.createObjectData(
      data?.prepostEventDurationUnit,
    ) as any;

    this.selectedStartEventId = this.createObjectData(
      data?.startingEventId,
    ) as any;
    this.selectedEndEventId = this.createObjectData(data?.endingEventId) as any;

    this.form.setValue({
      specDescription: data?.specDescription,
      triggerType: this.createObjectData(data?.triggerType),
      samplingTransmitPeriodUnit: this.createObjectData(
        data?.samplingTransmitPeriodUnit,
      ),
      samplingPeriod: data?.samplingPeriod,
      maxTransmitPeriod: data?.maxTransmitPeriod,
      maxSetSize: data?.maxSetSize,
      preEventSamplingDuration: data?.preEventSamplingDuration,
      postEventSamplingDuration: data?.postEventSamplingDuration,
      prepostEventDurationUnit: this.createObjectData(
        data?.prepostEventDurationUnit,
      ),
      startingEventId: this.createObjectData(data?.startingEventId),
      endingEventId: this.createObjectData(data?.endingEventId),
      dataSamplingConfigDescription: data?.dataSamplingConfigDescription,
      activateDataDescription: data?.activateDataDescription,
      dataPriority: this.createObjectData(data?.dataPriority),
    });
  }
}
