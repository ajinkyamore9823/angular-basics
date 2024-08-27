import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ErrorHandlingService, IntercomService, PopupComponent, TOASTER_TYPES, UserAuthority } from 'common-lib';
import { Router } from '@angular/router';
import { DeviceTypeControllerService } from 'api-lib';
import * as Atlas from 'azure-maps-control';
import * as _ from 'lodash';
import { UpdateDeviceTypeRequestDTO } from 'api-lib/model/updateDeviceTypeRequestDTO';
import { DeviceManagementLibService } from '../../../device-management-lib.service';
import { TranslateService } from '@ngx-translate/core';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'lib-edit-device-type-screen',
  templateUrl: './edit-device-type-screen.component.html',
  styleUrls: ['../../device-common-screen.scss']
})
export class EditDeviceTypeScreenComponent implements OnInit {

  FILL_MISSING_DETAILS = 'COMMON.FILL_MISSING_DETAILS';
  FILL_INFO_FOR = 'COMMON.FILL_INFO_FOR';
  FORM_VALIDATION_FAILED = 'COMMON.FORM_VALIDATION_FAILED';
  ENTER_VALID_DATA = 'COMMON.ENTER_VALID_DATA';
  FAILED_TO_UPDATE_DEVICE_TYPE = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.EDIT_DEVICE_TYPE.FAILED_TO_UPDATE_DEVICE_TYPE';
  TYPE_ASSOCIATED_ONBOAREDED_DEVICE = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.EDIT_DEVICE_TYPE.TYPE_ASSOCIATED_ONBOAREDED_DEVICE';
  ERROR_TITLE = 'COMMON.ERROR_TITLE';
  DEVICE_TYPE_ID_NOT_FOUND = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.EDIT_DEVICE_TYPE.DEVICE_TYPE_ID_NOT_FOUND';
  DEVICE_TYPE_NAME = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.EDIT_DEVICE_TYPE.DEVICE_TYPE_NAME';
  DEVICE_TYPE = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.EDIT_DEVICE_TYPE.DEVICE_TYPE';
  ACRONYM = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.EDIT_DEVICE_TYPE.ACRONYM';
  DEVICE_TYPE_UPDATED = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.EDIT_DEVICE_TYPE.DEVICE_TYPE_UPDATED';
  DEVICE_TYPE_UPDATED_SUCCESS = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.EDIT_DEVICE_TYPE.DEVICE_TYPE_UPDATED_SUCCESS';
  ACCESS_DENIED = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.EDIT_DEVICE_TYPE.ACCESS_DENIED';
  NOT_HAVE_PERMISSION = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.EDIT_DEVICE_TYPE.NOT_HAVE_PERMISSION';
  FAILED_TO_UPDATE = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.EDIT_DEVICE_TYPE.FAILED_TO_UPDATE';
  FAILED_TO_UPDATE_DESC = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.EDIT_DEVICE_TYPE.FAILED_TO_UPDATE_DESC';
  UPDATE_FAILED_DUE_TO = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.EDIT_DEVICE_TYPE.UPDATE_FAILED_DUE_TO';

  deviceTypeValue: any;
  deviceTypeIdValue: any;
  deviceTypeNameValue: any;
  acronym: any;

  constructor(
    private intercom: IntercomService,
    private deviceManagementService: DeviceManagementLibService,
    public errorHandlingService: ErrorHandlingService,
    private router: Router,
    private deviceTypeController: DeviceTypeControllerService,
    private translateService: TranslateService,
    private dialog: MatDialog,

  ) { }

  deviceTypeName: "";
  contentOptions = {
    createBtn: 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.EDIT_DEVICE_TYPE.SAVE',
    cancleBtn: 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.EDIT_DEVICE_TYPE.CANCLE',
    tab: ['DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.EDIT_DEVICE_TYPE.EDIT_DEVICE_TYPE'],
    onCreateClicked: this.saveDevice.bind(this),
    onCancleClicked: this.cancleClicked.bind(this),
    permissions:[UserAuthority.DEVICE.UPDATE_DEVICE_TYPE,UserAuthority.DEVICE.UPDATE_DEVICE_TYPE],
  };
  editDeviceForm: FormGroup;
  selectedDeviceTypeId: any;
  content = []; // Rendred Content
  missedFields = [];

  deviceType: any = {};

  deviceTypeId;

  selectedDeviceType;

  protolOption = [];
  selectedProtocolId: number;
  selectedOTAId: number;
  selectedProtocolOption = 'Select ';

  otaOption = [

  ];

  selectedOTAOption = 'Select';

  updateData = {
    editDeviceType: false,
    deviceTypeId: "",
    deviceTypeName: "",
    deviceType: "",
    acronym: ""
  }

  cancleClicked() {
    this.onCancel();
  }

  saveDevice() {
    const updated_fill_missing_details = this.translateService.instant(this.FILL_MISSING_DETAILS);
    const updated_fill_info_for = this.translateService.instant(this.FILL_INFO_FOR);
    const updated_form_validation_failed = this.translateService.instant(this.FORM_VALIDATION_FAILED);
    const updated_enter_valid_data = this.translateService.instant(this.ENTER_VALID_DATA);
    const updated_failed_to_update_device_type = this.translateService.instant(this.FAILED_TO_UPDATE_DEVICE_TYPE);
    const updated_type_associated_onboarded_device = this.translateService.instant(this.TYPE_ASSOCIATED_ONBOAREDED_DEVICE);
    const updated_error_title = this.translateService.instant(this.ERROR_TITLE);
    const updated_device_type_id_not_found = this.translateService.instant(this.DEVICE_TYPE_ID_NOT_FOUND);
    const updated_device_type_name = this.translateService.instant(this.DEVICE_TYPE_NAME);
    const updated_device_type = this.translateService.instant(this.DEVICE_TYPE);
    const updated_acronym = this.translateService.instant(this.ACRONYM);
    const updated_device_type_updated = this.translateService.instant(this.DEVICE_TYPE_UPDATED);
    const updated_device_type_updated_success = this.translateService.instant(this.DEVICE_TYPE_UPDATED_SUCCESS);


    this.updateData.deviceType = this.getformControls().deviceType.value;
    this.updateData.deviceTypeName = this.getformControls().deviceTypeName.value;
    this.updateData.acronym = this.getformControls().acronym.value;

    if (!this.validate()) {
      console.log(this.editDeviceForm.hasError);
      console.log("missed fields>>>>>>>>>", this.missedFields);
      let errorField1 = updated_device_type_name
      let errorField2 = updated_device_type
      let errorField3 = updated_acronym
      let errText = ""
      this.missedFields.forEach(el => {
        if (el === "deviceType") {
          errText += " " + errorField2
        }
        if (el === "deviceTypeName") {
          errText += " " + errorField1
        }
        if (el == "acronym") {
          errText += " " + errorField3
        }
      });
      this.intercom.showToaster(updated_fill_missing_details, `${updated_fill_info_for} ${errText} `, TOASTER_TYPES.ERROR);
      return;
    }
    if (this.editDeviceForm.invalid) {
      this.intercom.showToaster(updated_form_validation_failed, updated_enter_valid_data, TOASTER_TYPES.ERROR);
      return;
    }

    const deviceTypeName = this.updateData.deviceTypeName;
    const confirmEditPopup = this.dialog.open(PopupComponent, {
        data: {
            title: "Confirm device type update",
            description:`Do you want to proceed with updating device type: ${deviceTypeName}?`,
            showCompleted: false,
            showConfirm: true,
            type: TOASTER_TYPES.CONFIRMATION
        },
        disableClose: true,
    });

    confirmEditPopup.afterClosed().subscribe(result => {
        if (result?.data === "success") {
            let params: UpdateDeviceTypeRequestDTO | any;
            params = {
                deviceTypeName: this.getformControls().deviceTypeName.value,
                deviceType: this.getformControls().deviceType.value,
                acronym: this.getformControls().acronym.value,
                protocolId: this.selectedProtocolId,
                otaTypeId: this.selectedOTAId
            };
            console.log("Pushed: ", params);

      if (this.selectedDeviceType.deviceType == '47' && this.updateData.deviceType != '47') {
        this.intercom.showToaster(updated_failed_to_update_device_type, updated_type_associated_onboarded_device, TOASTER_TYPES.ERROR);
        return;
      }

            this.deviceTypeController.updateDeviceTypeUsingPUT(this.selectedDeviceTypeId, params).subscribe(
                (resp) => {
                    this.intercom.publish('selectedDevice', resp);
                    this.intercom.showToaster(updated_device_type_updated, updated_device_type_updated_success, TOASTER_TYPES.SUCCESS);
                    this.onCancel();
                },
                (err) => {
                    let errorDetail = err?.error?.message || 'undefined';
                    let title = err?.error?.status;
                    let desc = this.translateService.instant(this.UPDATE_FAILED_DUE_TO, { errorDetail });
                    if (err.status === 404) {
                        this.intercom.showToaster(updated_error_title, updated_device_type_id_not_found, TOASTER_TYPES.ERROR);
                    }
                    if (err.status === 403) {
                        title = this.translateService.instant(this.ACCESS_DENIED);
                        desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
                    }
                    if (err.status === 417) {
                        title = this.translateService.instant(this.FAILED_TO_UPDATE);
                        desc = this.translateService.instant(this.FAILED_TO_UPDATE_DESC);
                    }
                    this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
                }
            );
        } else {
            console.log("Edit action canceled by the user.");
        }
    });
}

  ngOnInit(): void {
    
    this.deviceManagementService.getProtocolList().subscribe(
      protocolNames => {
        this.protolOption = protocolNames; 
      },
      error => {
        console.error('Error fetching Protocol List:', error);
        
      }
      
    );
    
    this.deviceManagementService.getOTAListList().subscribe(
      otaTypeNames => {
        this.otaOption = otaTypeNames; 
      },
      error => {
        console.error('Error fetching OTA Type List:', error);
        
      }
    );
    this.selectedDeviceType = this.intercom.getPersist('selectedDevice');

    if (!this.selectedDeviceType && Object.keys(this.selectedDeviceType).length === 0) {
      this.router.navigateByUrl('/screens/device-mgmt/device-type');
    }
    this.editDeviceForm = new FormGroup({
      deviceTypeName: new FormControl(null,
        [Validators.required, Validators.maxLength(255), Validators.minLength(2)]),
      deviceType: new FormControl(null,
        [Validators.required, Validators.maxLength(50), Validators.minLength(2)]),
      acronym: new FormControl(null,
        [Validators.required, Validators.maxLength(50), Validators.minLength(2)])
    });
    this.editDeviceForm.patchValue({
      deviceTypeName: this.selectedDeviceType.deviceTypeName,
      deviceType: this.selectedDeviceType.deviceType,
      acronym: this.selectedDeviceType.acronym
      
    });
    this.selectedDeviceTypeId = this.selectedDeviceType.deviceTypeId;
    if (this.selectedDeviceTypeId != null) {
      this.deviceTypeController.getDeviceTypeByIdUsingGET(this.selectedDeviceTypeId).subscribe((respd: any) => {
        console.log('DADSXC: ', respd, respd.content[0].deviceTypeId);
        this.deviceTypeValue = respd.content[0].deviceType;
        this.deviceTypeNameValue = respd.content[0].deviceTypeName
        this.deviceTypeIdValue = respd.content[0].deviceTypeId;
        this.acronym = respd.content[0].acronym;
      });
    }
    this.selectedProtocolId = this.selectedDeviceType.protocolSupport.protocolId;
    this.selectedOTAId = this.selectedDeviceType.otaType.otaTypeId;
    this.selectedProtocolOption = this.selectedDeviceType.protocolSupport.protocolName;
    this.selectedOTAOption = this.selectedDeviceType.otaType.otaTypeName; // Add this line

  }

  getformControls() {
    return this.editDeviceForm.controls;
  }

  validate() {
    this.missedFields = [];
    this.editDeviceForm.markAllAsTouched();
    if (this.getVal('deviceTypeName').length === 0 || this.getVal('deviceType').length === 0 || this.getVal('acronym').length === 0) {
      return false;
    }
    return true;
  }
  getVal(key) {

    const v = this.editDeviceForm.get(key).value || '';
    console.log(key, v);
    if (v.length === 0) { this.missedFields.push(key); }
    return v;
  }

  onCancel() {
    this.router.navigateByUrl('/screens/device-mgmt/device-type');
  }

  afterSelectingProtocol(event) {
  
    this.selectedProtocolOption = event.protocolName;
    this.selectedProtocolId = event.protocolId;
  }
  
  afterSelectingOTA(event) {
  
    this.selectedOTAOption = event.otaTypeName; // Display OTA type name
    this.selectedOTAId = event.otaTypeId; // Store OTA type ID for internal use
  
  }
}
