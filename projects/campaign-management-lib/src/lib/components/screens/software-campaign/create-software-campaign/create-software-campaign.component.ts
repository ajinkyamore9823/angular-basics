import { ChangeDetectorRef, Component, EventEmitter, Inject, Input, OnInit, Output, SimpleChanges } from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { IntercomService, TOASTER_TYPES } from 'common-lib';
import { CampaignDataResourceService, CampaignRequestResourceService } from 'api-lib';
import { PopupComponent } from 'common-lib';
import { ActivatedRoute, Router } from '@angular/router';
import { AbstractControl, FormControl, FormGroup, ValidatorFn, Validators } from '@angular/forms';
import { ErrorHandlingService } from 'common-lib';
import { CreateCampaignPopupComponent } from '../../../shared/create-campaign-popup/create-campaign-popup.component';
import { CampaignSummaryReqDTO } from 'api-lib/model/campaignSummaryReqDTO';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'lib-create-software-campaign',
  templateUrl: './create-software-campaign.component.html',
  styleUrls: ['./create-software-campaign.component.scss']
})
export class CreateSoftwareCampaignComponent implements OnInit {

  VALIDATION_ERROR = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.VALIDATION_ERROR';
  FILL_ALL_FIELDS = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.FILL_ALL_FIELDS';
  FAILED_CREATE_CAMPAIGN = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.FAILED_CREATE_CAMPAIGN';
  NOT_POSSIBLE = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.NOT_POSSIBLE';
  ACCESS_DENIED = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.ACCESS_DENIED';
  NOT_HAVE_PERMISSION = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.NOT_HAVE_PERMISSION';

  campaignsList: any;
  createCampaignPayload: any = {
    activationTime: "",
    assetSelectionStrategy: "",
    batchCount: 0,
    batchExecutionThreshold: 0,
    campaignPriority: "",
    contentType: "",
    customerId: null,
    description: "",
    deviceDTOList: [],
    deviceGroupId: 0,
    filterCriteria: "",
    orchestrationStrategy: "",
    orchestrationType: "",
    otaCampaignType: "",
    packageId: [],
    retryCount: 0,
    targetType: "",
    targetTypeId: null,
    title: "",
    version: ""
  };

  contentOptions = {
    onCreateClicked: this.onCreateCampaignClicked.bind(this),
    // onCancleClicked: this.onCancleClicked().bind(this),
  };
  missedFields = [];
  newCampaignForm: FormGroup;
  selectedCustomer: any;
  priorityOptions = ['REGULAR', 'CRITICAL'];
  selectedPriority: string = this.priorityOptions[0];
  combinedCampaignName: string = '';
  selectedOrchestrationType: boolean;
  batchOrchestrationType: string;
  orchestrationSelectedType: any;
  batchExecutionPercentage: number = 0;
  numberOfRetries: number;
  isBatchOrchestration: boolean = false;
  toggleValue: any
  buttonClicked = false;
  helpBoxOpen = false;
  userSelectsManual: boolean = false;
  formFieldsTouched: boolean = false;
  id: any;
  campaignIds: any;
  @Input() data: any;
  @Input() packageData: any;
  @Input() deviceCount: number;
  @Input() activeTab: any;
  @Input() selectedDeviceIds: any;
  @Input() campaignData: any;
  @Input() selectedPackage: any;
  @Input() selectedDevicesCount: number;
  @Output() createCampaignClicked: EventEmitter<void> = new EventEmitter<void>();


  constructor(public errorHandlingService: ErrorHandlingService, private router: Router,
    private dialog: MatDialog, private route: ActivatedRoute, private campaignResourceService: CampaignRequestResourceService,
    private intercom: IntercomService, public dialogRef: MatDialogRef<CreateCampaignPopupComponent>,
    public commonPopup: MatDialogRef<PopupComponent>,
    private cdr: ChangeDetectorRef, private campaignDataResourceService: CampaignDataResourceService,
    private translateService:TranslateService) {

  }

  ngOnInit(): void {
    this.onCreateClicked();
    console.log("selected device ids", this.selectedDeviceIds);
    this.buttonClicked = false;
    this.helpBoxOpen = false;
    
    
    
    this.selectedCustomer = this.intercom.getPersist('selectedCustomer');
    if (this.data && this.formFieldsTouched) {
      this.buttonClicked = true;
      this.onCreateCampaignClicked();
    }
  }

  handleButtonClick() {
    console.log("Button clicked");
    this.buttonClicked = true;
    this.helpBoxOpen = !this.helpBoxOpen;
  }

  afterSelectingPriorityType(data) {
    console.log("datatest", data);
    this.selectedPriority = data
    console.log("datatest", this.selectedPriority)
  }

  onCampaignNameChange(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    const parts = inputElement.value.split(' - ');
    if (parts.length === 2 && parts[0] === this.newCampaignForm.get('campaignNamePrefix').value) {
      this.newCampaignForm.get('campaignName').setValue(parts[1]);
    } else {
      inputElement.value = this.newCampaignForm.get('campaignNamePrefix').value + ' - ' + this.newCampaignForm.get('campaignName').value;
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.createForm();
    console.log('ngOnChanges called');
    console.log('changes.data:', changes.data);
    console.log('changes.selectedDeviceIds:', changes.selectedDeviceIds);
    if (this.data) {
      console.log('this.data is defined and not null');
      this.onCreateCampaignClicked();
    } else {
      console.log('this.data is undefined or null');
    }
  }

  createForm() {

    const deviceCountValidator: ValidatorFn = (control: AbstractControl): { [key: string]: any } | null => {
      const deviceCountPerBatch = control.value;
      const selectedDevicesCount = this.selectedDevicesCount;

      console.log('deviceCountPerBatch', deviceCountPerBatch);
      console.log('selectedDevicesCount', selectedDevicesCount);

      if (deviceCountPerBatch && selectedDevicesCount && deviceCountPerBatch > selectedDevicesCount) {
        console.log('Validation Failed');
        return { 'deviceCountInvalid': true };
      }

      console.log('Validation Passed');
      return null;
    };


    this.newCampaignForm = new FormGroup({
      campaignNamePrefix: new FormControl(this.data?.title, [
        Validators.required,
      ]),
      campaignName: new FormControl('', [
        Validators.maxLength(50),
      ]),
      campaignDescription: new FormControl('', [Validators.required, Validators.pattern(/^[a-zA-Z0-9_ ]+$/),
      Validators.maxLength(100), Validators.minLength(3)]),
      selectedOrchestrationType: new FormControl(false),
      batchOrchestrationType: new FormControl('automatic'),
      deviceCount: new FormControl({ value: null, disabled: true }, [Validators.required, deviceCountValidator]),
      batchExecutionPercentage: new FormControl({ value: null, disabled: true }, [Validators.required,
      Validators.min(1), Validators.max(100)]),
      selectedPriority: new FormControl(this.priorityOptions[0], [Validators.required]),
      numberOfRetries: new FormControl(1, [Validators.required, Validators.min(1), Validators.max(10)])
    });
  }

  toggleFormControls(selectedOrchestrationType) {
    console.log('Toggle form controls called with value:', selectedOrchestrationType);
    this.toggleValue = selectedOrchestrationType
    if (!selectedOrchestrationType) {
      this.newCampaignForm.get('batchOrchestrationType').enable();
      this.newCampaignForm.get('deviceCount').enable();
      this.newCampaignForm.get('batchExecutionPercentage').enable();
      this.orchestrationSelectedType = this.batchOrchestrationType ? 'MANUAL' : 'AUTOMATIC';
      this.helpBoxOpen = false;
    } else {
      this.newCampaignForm.get('batchOrchestrationType').disable();
      this.newCampaignForm.get('deviceCount').disable();
      this.newCampaignForm.get('batchExecutionPercentage').disable();
    }
  }

  onOrchestrationTypeChange(event: Event) {
    const selectedValue = (event.target as HTMLInputElement).value;
    this.batchOrchestrationType = selectedValue;
    const selectedOrchestrationType = this.newCampaignForm.get('selectedOrchestrationType').value;
    this.orchestrationSelectedType = this.batchOrchestrationType === 'manual' ? 'MANUAL' : 'AUTOMATIC';
    this.isBatchOrchestration = selectedOrchestrationType === 'batch';
    if (selectedOrchestrationType === 'batch') {
      this.isBatchOrchestration = true;
      this.orchestrationSelectedType = this.batchOrchestrationType;
    } else {
      this.isBatchOrchestration = false;
    }
  }

  onCancleClicked() {
    this.onCancel();
  }

  onCancel() {
    this.router.navigateByUrl('/screens/campaign-management/software-new-campaign');
  }

  onCreateClicked() {
    console.log('Button clicked!!!');
  }

    /*
    // jscpd:ignore-start
 */
  onCreateCampaignClicked() {
    if (this.validate()) {
      console.log("hey dear");
      console.log("this.data:", this.data);
      const deviceIds = this.selectedDeviceIds?.map((x: any) => x.deviceId) || [];
      if (deviceIds?.length && this.data.packageVersionId) {
        if (this.selectedCustomer.customerId) {
          this.createCampaignPayload.customerId = this.selectedCustomer.customerId;
        }
        const deviceDTOList = this.selectedDeviceIds.map((device: any) => ({
          connectionState: device.connectionState,
          deviceId: device.deviceId
        }));
        const typeOfSelectedDevice = this.selectedDeviceIds.map((device: any) => ({
          typeOfDevice: device.deviceType,
          typeOfDeviceId: device.deviceTypeId
        }));
        const campaignNamePrefix = this.newCampaignForm.get('campaignNamePrefix').value;
        const campaignName = this.newCampaignForm.get('campaignName').value;
        const prefixedCampaignName = `${campaignNamePrefix} - ${campaignName}`;
        const noOfRetries = this.newCampaignForm.get('numberOfRetries').value
        if (this.selectedOrchestrationType) {
          const batchCountValue = this.newCampaignForm.get('deviceCount').value;
          const percentage = this.newCampaignForm.get('batchExecutionPercentage').value;
          this.createCampaignPayload = {
            activationTime: this.data.activationTime,
            assetSelectionStrategy: 'SORTED_BY_ASSET_ID',
            batchCount: batchCountValue,
            batchExecutionThreshold: percentage,
            campaignPriority: this.selectedPriority,
            contentType: "SOFTWARE",
            customerId: this.selectedCustomer.customerId,
            description: this.newCampaignForm.get('campaignDescription').value,
            deviceDTOList: deviceDTOList,
            deviceGroupId: 0,
            filterCriteria: `{"device_id":{"$in":${JSON.stringify(deviceIds)}}}`,
            orchestrationStrategy: 'BATCH_ORCHESTRATION_STRATEGY',
            orchestrationType: this.orchestrationSelectedType,
            otaCampaignType: "devices",
            packageId: [this.data.packageVersionId],
            retryCount: noOfRetries,
            targetType: typeOfSelectedDevice[0].typeOfDevice,
            targetTypeId: typeOfSelectedDevice[0].typeOfDeviceId,
            title: prefixedCampaignName,
            version: this.data.version
          };
        } else {
          this.createCampaignPayload = {
            activationTime: this.data.activationTime,
            assetSelectionStrategy: 'NO_SELECTION',
            batchCount: this.selectedDevicesCount,
            batchExecutionThreshold: 0,
            campaignPriority: this.selectedPriority,
            contentType: "SOFTWARE",
            customerId: this.selectedCustomer.customerId,
            description: this.newCampaignForm.get('campaignDescription').value,
            deviceDTOList: deviceDTOList,
            deviceGroupId: 0,
            filterCriteria: `{"device_id":{"$in":${JSON.stringify(deviceIds)}}}`,
            orchestrationStrategy: 'NO_SELECTION',
            orchestrationType: 'AUTOMATIC',
            otaCampaignType: "devices",
            packageId: [this.data.packageVersionId],
            retryCount: noOfRetries,
            targetType: typeOfSelectedDevice[0].typeOfDevice,
            targetTypeId: typeOfSelectedDevice[0].typeOfDeviceId,
            title: prefixedCampaignName,
            version: this.data.version
          };
        }
        console.log("createcampaignpayload", this.createCampaignPayload);
      }
      this.fetchExistingCampaigns();
    }
  }
  /*
    // jscpd:ignore-end
  */

    /*
    // jscpd:ignore-start
  */
  createCampaignUsingDevices(payload) {
    const loadingPopup = this.dialog.open(PopupComponent, {
      data: {
        title: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.CREATING_CAMPAIGN',
        description: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.PLEASE_WAIT',
        showLoading: true,
      },
      disableClose: true,
    });
    this.campaignResourceService.createCampaignRequestUsingPOST(payload).subscribe((x: any) => {
      console.log("campaign created using devices", x)
      loadingPopup.close();
      const successDiaglo = this.dialog.open(PopupComponent, {
        data: {
          title: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.CAMPAIGN_CREATED',
          description: `SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.NEW_CAMPAIGN_CREATED`,
          type: "SUCCESS"
        }
      }
      );
      setTimeout(() => {
        localStorage.removeItem('selectedPackageVersionId');
        successDiaglo.close();
        if (this.createCampaignPayload.contentType === "CONFIG") {
          this.router.navigateByUrl("screens/campaign-management/list")
        } else if (this.createCampaignPayload.contentType === "SOFTWARE") {
          this.router.navigateByUrl("screens/campaign-management/software-list")
        }
      }, 600);
    }, (err: any) => {
      loadingPopup.close();
      if (err) {
        console.log("err2", err)
        let title = this.translateService.instant(this.FAILED_CREATE_CAMPAIGN);
        let desc = this.translateService.instant(this.NOT_POSSIBLE);
        if (err.status === 403) {
          title = this.translateService.instant(this.ACCESS_DENIED);
          desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
        }
        const errDialog = this.dialog.open(PopupComponent, {
          data: {
            title: title,
            description: desc,
            type: "ERROR"
          }
        }
        );
      }
    })
  }
  /*
    // jscpd:ignore-end
  */

  fetchExistingCampaigns() {
    console.log("testtcheck");
    console.log("testing**", this.selectedDeviceIds);
    const selectedDevice = this.selectedDeviceIds;
    console.log("testing**", selectedDevice[0].deviceType);
    console.log("testing**", selectedDevice[0].deviceTypeId);
    const campaignSummaryReqDTO: CampaignSummaryReqDTO = {
      deviceType: selectedDevice[0].deviceType,
      deviceTypeId: selectedDevice[0].deviceTypeId,
    };
    const loadingDialog = this.dialog.open(PopupComponent, {
      data: {
        title: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.PLEASE_WAIT_LOAD',
        description: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.LOADING_CAMPAIGNS',
        type: 'LOADING',
      },
      disableClose: true,
    });
    this.campaignDataResourceService
      .checkCampaignSummaryByDeviceTypeUsingPOST(campaignSummaryReqDTO)
      .subscribe(
        (campaignList: any) => {
          console.log("campaignlist", campaignList);
          loadingDialog.close();
          this.showExistingCampaignsPopup(campaignList);
        },
        (error: any) => {
          console.error("Error fetching campaign list:", error);
        }
      );
  }

  showExistingCampaignsPopup(campaignList: { campaignResponseDTOList: any[] } | null | undefined) {
    if (campaignList && campaignList.campaignResponseDTOList instanceof Array && campaignList.campaignResponseDTOList.length > 0) {
      this.campaignsList = campaignList.campaignResponseDTOList.map((campaign, index) => ({
        title: campaign.title,
        index: index,
        priority: campaign.priority,
        deviceCount: campaign.deviceCount,
      }));
      this.campaignIds = campaignList.campaignResponseDTOList.map(campaign => campaign.campaignId);
      const deviceTypeName = campaignList.campaignResponseDTOList[0].targetType;
      const confirmationMessage = `Existing campaigns found for the selected device type: ${deviceTypeName} \n\n`;
      const confirmation = `Do you still want to create a new campaign?`;
      this.openConfirmationDialog('Existing Campaigns Found', confirmationMessage, campaignList, this.campaignsList, confirmation);
    } else {
      this.createCampaignUsingDevices(this.createCampaignPayload);
    }
    console.log("campaignidss", this.campaignIds)
  }

  openConfirmationDialog(title: string, message: string, campaignList: any, campaignsList: string[], confirmation: string) {
    const dialogRef = this.dialog.open(CreateCampaignPopupComponent, {
      data: {
        title: title,
        description: message,
        campaignList: campaignList,
        campaignsList: campaignsList,
        descriptionA: confirmation,
        campaignIds: this.campaignIds,
      },
      disableClose: true,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 'success') {
        this.createCampaignUsingDevices(this.createCampaignPayload);
      }
    });
  }

  goBack() {
    this.router.navigateByUrl('/screens/campaign-management/software-list');
  }

  /*
    // jscpd:ignore-start
  */
  createCampaignUsingGroup(id, payload) {
    this.campaignResourceService.createCampaignRequestGroupUsingPOST(id, payload).subscribe((x: any) => {
      console.log("campaign created using group", x)
      const successDiaglo = this.dialog.open(PopupComponent, {
        data: {
          title: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.CAMPAIGN_CREATED',
          description: `SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.NEW_CAMPAIGN_CREATED`,
          type: "SUCCESS"
        }
      }
      );
      setTimeout(() => {
        localStorage.removeItem('selectedPackageVersionId');
        successDiaglo.close();
        if (this.createCampaignPayload.contentType === "CONFIG") {
          this.router.navigateByUrl("screens/campaign-management/list")
        } else if (this.createCampaignPayload.contentType === "SOFTWARE") {
          this.router.navigateByUrl("screens/campaign-management/software-list")

        }
      }, 600);

    }, (err: any) => {
      if (err) {
        console.log("err1", err)
        let title = this.translateService.instant(this.FAILED_CREATE_CAMPAIGN);
        let desc = this.translateService.instant(this.NOT_POSSIBLE);
        if (err.status === 403) {
          title = this.translateService.instant(this.ACCESS_DENIED);
          desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
        }

        const errDialog = this.dialog.open(PopupComponent, {
          data: {
            title: title,
            description: desc,
            type: "ERROR"
          }
        }
        );
      }
    })
  }
  /*
    // jscpd:ignore-end
  */

  validate() {
    const updated_validation_error = this.translateService.instant(this.VALIDATION_ERROR);
    const updated_fill_all_fields = this.translateService.instant(this.FILL_ALL_FIELDS);

    console.log("in validate", this.getVal('campaignName'), this.getVal('campaignDescription'))
    this.missedFields = [];
    this.newCampaignForm.markAllAsTouched();
    console.log(this.newCampaignForm.invalid, this.newCampaignForm.valid)
    // this.getVal('campaignName').length === 0 ||
    //     this.getVal('campaignDescription').length === 0
    if (this.newCampaignForm.invalid) {
      this.intercom.showToaster(updated_validation_error, updated_fill_all_fields, TOASTER_TYPES.ERROR);
      return false;
    }
    return true;
  }

  getVal(key) {
    if (!this.newCampaignForm) {
      return '';
    }

    const control = this.newCampaignForm.get(key);

    if (!control) {
      console.error(`Form control with key '${key}' does not exist.`);
      return '';
    }

    const value = control.value || '';
    console.log(key, value);

    if (value.length === 0) {
      this.missedFields.push(key);
    }
    return value;
  }

  confirmCreateCampaign() {
    if (this.validate()) {
      const successPopup = this.dialog.open(PopupComponent, {
        data: {
          title: "SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.CONFIRM_CAMPAIGN_CREATION",
          description: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.CONFIRM_CAMPAIGN_CREATION_DESC',
          progressTitle: '',
          showLoading: false,
          showCompleted: false,
          showConfirm: true
        },
        disableClose: true
      });
      successPopup.afterClosed().subscribe((d) => {
        if (d?.data === "success") {
          this.onCreateCampaignClicked()
        } else {
          console.log("failure");
        }
      });
    }
  }

}
