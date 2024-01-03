import { Component, Inject, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { IntercomService, MenuService, TOASTER_TYPES } from 'common-lib';
import { CampaignRequestResourceService, SoftwareVersionResourceService } from 'api-lib';
import { PopupComponent } from 'common-lib';
import { Router } from '@angular/router';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ErrorHandlingService } from 'common-lib';
@Component({
  selector: 'lib-popup-screen',
  templateUrl: './popup-screen.component.html',
  styleUrls: ['./popup-screen.component.css']
})
export class PopupScreenComponent implements OnInit {

  createCampaignPayload = {
    activationTime: "2022-03-28T05:22:56.506Z",
    contentType: "",
    customerId: null,
    filterCriteria: "",
    packageId: [],
    targetType: "",
    targetTypeId: null,
    title: "",
    version: "",
    description: ""
  }

  missedFields = [];
  newSWVersionForm: FormGroup;
  @Input() activeTab: any;
  selectedCustomer: any;
  showSaveButton = false;
  authorities: any;

  constructor(
    public errorHandlingService: ErrorHandlingService, 
    private router: Router, private dialog: MatDialog, 
    private campaignResourceService: CampaignRequestResourceService, 
    private softwareVersionResourceService: SoftwareVersionResourceService,
    private intercom: IntercomService, 
    public commonPopup: MatDialogRef<PopupComponent>,
    private dialogRef: MatDialogRef<PopupScreenComponent>,
    public menuService: MenuService,
    @Inject(MAT_DIALOG_DATA) public data: any) { }

  ngOnInit(): void {
    this.newSWVersionForm = new FormGroup({
      versionName: new FormControl(null, [Validators.required, Validators.maxLength(250), Validators.minLength(3)]),
      versionDescription: new FormControl(null, [Validators.required, Validators.maxLength(250), Validators.minLength(3)]),

    });
    this.selectedCustomer = this.intercom.getPersist('selectedCustomer');
    this.createCampaignPayload.contentType = this.data.contentType;
    console.log('popup data on init', this.data, this.createCampaignPayload);

  }

  onCancleClicked() {
    this.dialogRef.close(null);
  }

  onCreateCampaignClicked() {
    console.log(">>>>>>>>>>>>>>>>>>>>", this.validate())
    if (this.validate()) {
      let deviceIds = this.data.devices.map((x: any) => {
        return x.deviceId
      })
      if (deviceIds.length && this.data.packageData.packageVersionId) {
        if (this.selectedCustomer.customerId) {
          this.createCampaignPayload.customerId = this.selectedCustomer.customerId;
        }
        this.createCampaignPayload.description = this.newSWVersionForm.get('versionDescription').value;
        this.createCampaignPayload.packageId = [this.data.packageData.packageVersionId];
        this.createCampaignPayload.filterCriteria = `{\"device_id\":{\"$in\":[${deviceIds}]}}`;
        this.createCampaignPayload.targetType = this.data.targetType;
        this.createCampaignPayload.targetTypeId = this.data.targetTypeId;
        this.createCampaignPayload.version = this.data.packageData.version;
        this.createCampaignPayload.activationTime = this.data.packageData.activationTime;
        if (this.data.deviceGroupId !== null) {
          delete this.createCampaignPayload['filterCriteria'];
          this.createCampaignUsingGroup(this.data.deviceGroupId, this.createCampaignPayload)
        } else {
          this.createCampaignUsingDevices(this.createCampaignPayload);

        }
        console.log('create campaign clicked', this.createCampaignPayload, this.data);
        // this.dialogRef.close(this.data);
      }
    }
  }

  createCampaignUsingDevices(payload) {
    this.campaignResourceService.createCampaignRequestDevicesUsingPOST(payload).subscribe((x: any) => {
      console.log("campaign created using devices", x)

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
    console.log("in validate", this.getVal('versionName'), this.getVal('versionDescription'))
    this.missedFields = [];
    this.newSWVersionForm.markAllAsTouched();
    console.log(this.newSWVersionForm.invalid, this.newSWVersionForm.valid)
    // this.getVal('versionName').length === 0 ||
    //     this.getVal('versionDescription').length === 0
    if (this.newSWVersionForm.invalid) {
      return false;
    }
    return true;
  }

  getVal(key) {
    const v = this.newSWVersionForm.get(key).value || '';
    console.log(key, v);
    if (v.length === 0) { this.missedFields.push(key); }
    return v;
  }

  confirmCreateSWVersion() {
    if (this.validate()) {
      let data = this.newSWVersionForm.value;
      let requestJSON = {
        name: data.versionName,
        description: data.versionDescription
      }
      // this.intercom.showToaster('Please wait', `Package version creation in progress !`, TOASTER_TYPES.LOADING, 20);
      this.softwareVersionResourceService.createSoftwareVersionUsingPOST(requestJSON).subscribe((resp: any) => {
        if(resp.status === 208 && resp.title === 'ERROR_SOFTWARE_VERSION_NAME_ALREADY_EXISTS_AND_DISABLED') {
          const successPopup = this.dialog.open(PopupComponent, {
            data: {
              title: "Enable Package Version",
              description: 'Package version already exist. Do you want to enable it?',
              progressTitle: '',
              showLoading: false,
              showCompleted: false,
              showConfirm: true
            },
            disableClose: true
          });
          successPopup.afterClosed().subscribe((d) => {
            if (d?.data === "success") {
              this.softwareVersionResourceService.enableSoftwareVersionUsingPUT(requestJSON.name).subscribe((resp: any) => {
                this.intercom.showToaster('Success', 'Package version enabled successfully !', TOASTER_TYPES.SUCCESS);
                this.dialogRef.close('SUCCESS');
              });
            }
          });
        } else if(resp.status === 208 && resp.title === 'ERROR_SOFTWARE_VERSION_NAME_ALREADY_EXISTS_AND_ENABLED') {
          this.dialogRef.close(null);
          this.intercom.showToaster('Error', 'Package version already exist !', TOASTER_TYPES.SUCCESS);
        } else {
          this.intercom.showToaster('Success', 'Package version created successfully !', TOASTER_TYPES.SUCCESS);
          this.dialogRef.close('SUCCESS');
        }
      });
    }
  }

  ngAfterViewInit(): void {
    this.checkAuthorities();
  }
  
  checkAuthorities() {
    this.authorities = this.menuService.getClickedMenuItemAuthorities();
    this.showSaveButton = this.authorities.includes('file-mgmt:update-package-version');
  }
}
