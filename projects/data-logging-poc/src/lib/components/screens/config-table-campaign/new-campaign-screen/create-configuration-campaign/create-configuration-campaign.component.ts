import { ChangeDetectorRef, Component, EventEmitter, Inject, Input, OnInit, Output, SimpleChanges } from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { IntercomService, PopupPocComponent, TOASTER_TYPES } from 'common-lib';
import { CampaignRequestResourceService, ConfigCampaignResourceService } from 'api-lib-poc';
import { PopupComponent } from 'common-lib';
import { ActivatedRoute, Router } from '@angular/router';
import { AbstractControl, UntypedFormControl, UntypedFormGroup, ValidatorFn, Validators } from '@angular/forms';
import { ErrorHandlingService } from 'common-lib';
import { CreateCampaignPopupComponent } from '../../../../shared/create-campaign-popup/create-campaign-popup.component';

@Component({
  selector: 'lib-create-configuration-campaign',
  templateUrl: './create-configuration-campaign.component.html',
  styleUrls: ['./create-configuration-campaign.component.css']
})
export class CreateConfigurationCampaignComponent implements OnInit {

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
  description:string = '';
  errorText: string = ''
  campaignName: string = '';

  contentOptions = {
    onCreateClicked: this.onCreateCampaignClicked.bind(this),
    // onCancleClicked: this.onCancleClicked().bind(this),
  };
  missedFields = [];
  newCampaignForm: UntypedFormGroup;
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
    private cdr: ChangeDetectorRef,
    private configCampaignResourceService: ConfigCampaignResourceService) {

  }

  ngOnInit(): void {
    this.onCreateClicked();
    this.buttonClicked = false;
    this.helpBoxOpen = false;
    const deviceCountValidator: ValidatorFn = (control: AbstractControl): { [key: string]: any } | null => {
      const deviceCountPerBatch = control.value; 
      const selectedDevicesCount = this.selectedDevicesCount;
    
      if (deviceCountPerBatch && selectedDevicesCount && deviceCountPerBatch > selectedDevicesCount) {
        return { 'deviceCountInvalid': true };
      }
    
      return null;
    };
    
    this.newCampaignForm = new UntypedFormGroup({
      campaignName: new UntypedFormControl('', [
        Validators.maxLength(100),
        Validators.required,
      ]),
      campaignDescription: new UntypedFormControl('', [Validators.required, Validators.pattern(/^[a-zA-Z0-9_ ]+$/),
      Validators.maxLength(200), Validators.minLength(3)]),
      deviceCount: new UntypedFormControl({ value: null, disabled: true }, [Validators.required, deviceCountValidator]),
    });
    this.selectedCustomer = this.intercom.getPersist('selectedCustomer');
    let capaignNamePrefix = `${this.data?.configName}-${this.data?.vehicleType}`;
    this.newCampaignForm.get('campaignName').setValue(capaignNamePrefix);
    if (this.data && this.formFieldsTouched) {
      this.buttonClicked = true;
      this.onCreateCampaignClicked();
    }
  }

  handleButtonClick() {
    this.buttonClicked = true;
    this.helpBoxOpen = !this.helpBoxOpen;
  }

  afterSelectingPriorityType(data) {
    this.selectedPriority = data
  }
  
  ngOnChanges(changes: SimpleChanges): void {
    if (this.data) {
      console.log('this.data is defined and not null');
      this.onCreateCampaignClicked();
    } else {
      console.log('this.data is undefined or null');
    }
  }

  toggleFormControls(selectedOrchestrationType) {
    this.toggleValue = selectedOrchestrationType
    if (!selectedOrchestrationType) {
      this.newCampaignForm?.get('batchOrchestrationType')?.enable();
      this.newCampaignForm?.get('deviceCount')?.enable();
      this.newCampaignForm?.get('batchExecutionPercentage')?.enable();
      this.orchestrationSelectedType = this.batchOrchestrationType ? 'MANUAL' : 'AUTOMATIC';
      this.helpBoxOpen = false;
    } else {
      this.newCampaignForm?.get('batchOrchestrationType')?.disable();
      this.newCampaignForm?.get('deviceCount')?.disable();
      this.newCampaignForm?.get('batchExecutionPercentage')?.disable();
    }
  }

  onOrchestrationTypeChange(event: Event) {
    const selectedValue = (event?.target as HTMLInputElement)?.value;
    this.batchOrchestrationType = selectedValue;
    const selectedOrchestrationType = this.newCampaignForm?.get('selectedOrchestrationType')?.value;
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
    this.router.navigateByUrl('/screens/data-logging/software-new-campaign');
  }

  onCreateClicked() {
    console.log('Button clicked!!!');
  }

  onCreateCampaignClicked() {
    if (this.validate()) {
      const desc = this.newCampaignForm?.get('campaignDescription')?.value;
      const campaignName = this.newCampaignForm?.get('campaignName')?.value;
      this.createCampaignPayload = this.data;
      this.createCampaignPayload['desc'] = desc;
      this.createCampaignPayload['title'] = campaignName.trim();
      this.confirmCreateCampaign();
    }
  }

  createCampaignUsingVehicles(payload) {
    const loadingPopup = this.dialog.open(PopupPocComponent, {
      data: {
        title: 'Creating Campaign',
        description: 'Please wait...',
        showLoading: true,
        type:TOASTER_TYPES.LOADING

      },
      disableClose: true,
    });
    this.configCampaignResourceService.createCampaignRequestUsingPOST1(payload).subscribe((x: any) => {
      loadingPopup.close();
      if(x.status === 208) {
        this.intercom.showToaster('Error', `Campaign already exists with given name - ${payload.title}`, TOASTER_TYPES.ERROR);
        return;
      }
      const successDiaglo = this.dialog.open(PopupPocComponent, {
        data: {
          title: 'New Campaign Created',
          description: `New campaign has been created`,
          type:TOASTER_TYPES.SUCCESS
        }
      }
      );
      setTimeout(() => {
        localStorage.removeItem('selectedPackageVersionId');
        successDiaglo.close();
        this.router.navigateByUrl("screens/data-logging/list")
      }, 600);
    }, (err: any) => {
      loadingPopup.close();
      if (err) {
        console.log("error-", err)
        let title = "Failed To Create Campaign";
        let desc = "It was not possible to create campaign at moment please try again later.";
        if (err.status === 403) {
          title = "Access Denied"
          desc = "Your current role doesn’t have permission to perform the respective role please contact the administrator"
        }
        const errDialog = this.dialog.open(PopupPocComponent, {
          data: {
            title: title,
            description: desc,
            type:TOASTER_TYPES.ERROR
          }
        }
        );
      }
    })
  }

  goBack() {
    this.router.navigateByUrl('/screens/data-logging/software-list');
  }
  
  validate() {
    if(this.newCampaignForm) {
      this.newCampaignForm.markAllAsTouched();
      this.missedFields = [];
      if (this.newCampaignForm.invalid) {
        this.intercom.showToaster('Validation Error', 'Please fill in all the required fields.', TOASTER_TYPES.ERROR);
        return false;
      }
      return true;
    }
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
      const successPopup = this.dialog.open(PopupPocComponent, {
        data: {
          title: "Confirm Campaign Creation",
          description: 'Do you want to proceed with campaign creation ?',
          progressTitle: '',
          showLoading: false,
          showCompleted: false,
          showConfirm: true,
          type:TOASTER_TYPES.CONFIRMATION
        },
        disableClose: true
      });
      successPopup.afterClosed().subscribe((d) => {
        if (d?.data === "success") {
          this.createCampaignProcess()
        } else {
          console.log("failure");
        }
      });
    }
  }

  createCampaignProcess() {
    this.createCampaignPayload;
    const reqJSON = {
      "configCampaignType": "MANUAL",
      "configCampaignCategory": "VEHICLE",
      "configId": this.createCampaignPayload?.configDataId,
      "contentType": "CONFIG",
      "customerId": this.selectedCustomer?.customerId,
      "description": this.createCampaignPayload?.desc,
      "title": this.createCampaignPayload?.title,
      "vehicleGroupId": 0,
      "vehicleIdsList": this.selectedDeviceIds?.map?.(data => data?.vehicleId),
      "vehicleType": this.createCampaignPayload?.vehicleType,
      "vehicleTypeId": this.createCampaignPayload?.vehicleTypeId
    }

    this.createCampaignUsingVehicles(reqJSON);
  }

  limitTextarea(event: any, maxLength: number): void {
    const inputText = event.target.value;
    this.description = event.target.value;
    if (inputText.length > maxLength) {
      event.target.value = inputText.slice(0, maxLength);
      this.description = event.target.value;
      this.errorText = 'Length of text cannot be more than 200';
    }
    else{
      this.errorText = '';
    }
  }
}
