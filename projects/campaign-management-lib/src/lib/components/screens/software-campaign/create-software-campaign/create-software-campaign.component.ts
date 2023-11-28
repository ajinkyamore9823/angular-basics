import { ChangeDetectorRef, Component, EventEmitter, Inject, Input, OnInit, Output, SimpleChanges } from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { IntercomService, TOASTER_TYPES } from 'common-lib';
import { CampaignRequestResourceService } from 'api-lib';
import { PopupComponent } from 'common-lib';
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ErrorHandlingService } from 'common-lib';
import { CreateCampaignPopupComponent } from '../../../shared/create-campaign-popup/create-campaign-popup.component';

@Component({
  selector: 'lib-create-software-campaign',
  templateUrl: './create-software-campaign.component.html',
  styleUrls: ['./create-software-campaign.component.css']
})
export class CreateSoftwareCampaignComponent implements OnInit {
  // Initialize createCampaignPayload with default values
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

  @Input() data: any;
  @Input() packageData: any;
  @Input() deviceCount: number;
  @Input() activeTab: any;
  @Input() selectedDeviceIds: any;
  @Input() campaignData: any;
  @Input() selectedPackage: any; // Input property to receive selected package data
  @Input() selectedDevicesCount: number; // Input property to receive selected devices count
  @Output() createCampaignClicked: EventEmitter<void> = new EventEmitter<void>();

  constructor(public errorHandlingService: ErrorHandlingService, private router: Router,
    private dialog: MatDialog, private route: ActivatedRoute, private campaignResourceService: CampaignRequestResourceService,
    private intercom: IntercomService, public dialogRef: MatDialogRef<CreateCampaignPopupComponent>,
    public commonPopup: MatDialogRef<PopupComponent>, private cdr: ChangeDetectorRef) {

  }

  ngOnInit(): void {
    console.log("proop", this.priorityOptions);

    console.log('Form initialized:', this.newCampaignForm);
    console.log("testing data", this.data);
    console.log("testing data", this.data.targetType);
    this.onCreateClicked();
    console.log("selected device ids", this.selectedDeviceIds);
    this.buttonClicked = false;
    this.helpBoxOpen = false;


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
      deviceCount: new FormControl({ value: null, disabled: true }),
      batchExecutionPercentage: new FormControl({ value: null, disabled: true }),
      selectedPriority: new FormControl(this.priorityOptions[0], [Validators.required]),
      numberOfRetries: new FormControl(1, [Validators.required, Validators.min(1), Validators.max(10)])
    });

    this.selectedCustomer = this.intercom.getPersist('selectedCustomer');
    if (this.data && this.formFieldsTouched) {
      this.buttonClicked = true;
      this.onCreateCampaignClicked();
    }

  }


  handleButtonClick() {
    console.log("Button clicked");
    this.buttonClicked = true;

    this.helpBoxOpen = !this.helpBoxOpen; // Toggle the help box
  }
  afterSelectingPriorityType(data) {
    console.log("datatest", data);
    this.selectedPriority = data
    console.log("datatest", this.selectedPriority)
  }
  onCampaignNameChange(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    const parts = inputElement.value.split(' - ');

    // Ensure the prefix part cannot be removed
    if (parts.length === 2 && parts[0] === this.newCampaignForm.get('campaignNamePrefix').value) {
      this.newCampaignForm.get('campaignName').setValue(parts[1]);
    } else {
      // Reset the input to prevent changes to the prefix
      inputElement.value = this.newCampaignForm.get('campaignNamePrefix').value + ' - ' + this.newCampaignForm.get('campaignName').value;
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log('ngOnChanges called');
    console.log('changes.data:', changes.data);

    console.log('changes.selectedDeviceIds:', changes.selectedDeviceIds);

    if (this.data) { // Check if this.data is defined and not null
      console.log('this.data is defined and not null');
      this.onCreateCampaignClicked(); // Call the method without passing any arguments
    } else {
      console.log('this.data is undefined or null');
    }
  }


  // Toggle form controls function
  toggleFormControls(selectedOrchestrationType) {

    console.log('Toggle form controls called with value:', selectedOrchestrationType);
    this.toggleValue = selectedOrchestrationType
    if (!selectedOrchestrationType) {

      // Disable the form controls when the checkbox is checked (true)
      this.newCampaignForm.get('batchOrchestrationType').enable();
      this.newCampaignForm.get('deviceCount').enable();
      this.newCampaignForm.get('batchExecutionPercentage').enable();
      this.orchestrationSelectedType = this.batchOrchestrationType ? 'MANUAL' : 'AUTOMATIC';

      // Close the help box when the checkbox is checked (true)
      this.helpBoxOpen = false;

    } else {
      // Enable the form controls when the checkbox is unchecked (false)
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
      this.orchestrationSelectedType = this.batchOrchestrationType; // Use the user's choice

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

        // Concatenate campaign name prefix and campaign name with a separator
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
      this.createCampaignUsingDevices(this.createCampaignPayload);
    }
  }



  createCampaignUsingDevices(payload) {
    const loadingPopup = this.dialog.open(PopupComponent, {
      data: {
        title: 'Creating Campaign',
        description: 'Please wait...',
        showLoading: true,
      },
      disableClose: true, // Prevent user from closing the dialog
    });

    this.campaignResourceService.createCampaignRequestUsingPOST(payload).subscribe((x: any) => {
      console.log("campaign created using devices", x)
      loadingPopup.close();

      const successDiaglo = this.dialog.open(PopupComponent, {
        data: {
          title: 'New Campaign Created',
          description: `New campaign has been created`,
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
        let title = "Failed To Create Campaign";
        let desc = "It was not possible to create campaign at moment please try again later.";
        if (err.status === 403) {
          title = "Access Denied"
          desc = "Your current role doesn’t have permission to perform the respective role please contact the administrator"
        }
        // this.dialogRef.close();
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
  goBack() {
    this.router.navigateByUrl('/screens/campaign-management/software-list');
  }


  createCampaignUsingGroup(id, payload) {
    this.campaignResourceService.createCampaignRequestGroupUsingPOST(id, payload).subscribe((x: any) => {
      console.log("campaign created using group", x)
      const successDiaglo = this.dialog.open(PopupComponent, {
        data: {
          title: 'New Campaign Created',
          description: `New campaign has been created`,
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
        let title = "Failed To Create Campaign";
        let desc = "It was not possible to create campaign at moment please try again later.";
        if (err.status === 403) {
          title = "Access Denied"
          desc = "Your current role doesn’t have permission to perform the respective role please contact the administrator"
        }
        // this.dialogRef.close();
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


  validate() {
    console.log("in validate", this.getVal('campaignName'), this.getVal('campaignDescription'))
    this.missedFields = [];
    this.newCampaignForm.markAllAsTouched();
    console.log(this.newCampaignForm.invalid, this.newCampaignForm.valid)
    // this.getVal('campaignName').length === 0 ||
    //     this.getVal('campaignDescription').length === 0
    if (this.newCampaignForm.invalid) {
      this.intercom.showToaster('Validation Error', 'Please fill in all the required fields.', TOASTER_TYPES.ERROR);
      return false;
    }
    return true;
  }



  getVal(key) {
    if (!this.newCampaignForm) {
      return ''; // Return a default value or handle the case when the form is undefined.
    }

    const control = this.newCampaignForm.get(key);

    if (!control) {
      console.error(`Form control with key '${key}' does not exist.`);
      return ''; // Handle the case when the control does not exist.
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
          title: "Confirm Campaign Creation",
          description: 'Do you want to proceed with campaign creation ?',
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
