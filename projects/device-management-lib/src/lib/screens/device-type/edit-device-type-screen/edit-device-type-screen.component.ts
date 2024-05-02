import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ErrorHandlingService, IntercomService, TOASTER_TYPES, UserAuthority } from 'common-lib';
import { Router } from '@angular/router';
import { DeviceTypeControllerService } from 'api-lib';
import * as Atlas from 'azure-maps-control';
import * as _ from 'lodash';
import { UpdateDeviceTypeRequestDTO } from 'api-lib/model/updateDeviceTypeRequestDTO';
import { DeviceManagementLibService } from '../../../device-management-lib.service';

@Component({
  selector: 'lib-edit-device-type-screen',
  templateUrl: './edit-device-type-screen.component.html',
  styleUrls: ['../../device-common-screen.scss']
})
export class EditDeviceTypeScreenComponent implements OnInit {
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
    this.updateData.deviceType = this.getformControls().deviceType.value;
    this.updateData.deviceTypeName = this.getformControls().deviceTypeName.value;
    this.updateData.acronym = this.getformControls().acronym.value;

    if (!this.validate()) {
      console.log(this.editDeviceForm.hasError);
      console.log("missed fields>>>>>>>>>", this.missedFields);
      let errorField1 = "Device Type Name"
      let errorField2 = "Device Type"
      let errorField3 = "Acronym"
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
      this.intercom.showToaster('Please fill missing details', `Please fill information for ${errText} `, TOASTER_TYPES.ERROR);
      return;
    }
    if (this.editDeviceForm.invalid) {
      this.intercom.showToaster('Form validation failed', 'Please enter valid data for input fields', TOASTER_TYPES.ERROR);
      return;
    }

    if (this.getformControls()) {
      let params: UpdateDeviceTypeRequestDTO | any;
      params = {
        deviceTypeName: this.getformControls().deviceTypeName.value,
        deviceType: this.getformControls().deviceType.value,
        acronym: this.getformControls().acronym.value,
        protocolId: this.selectedProtocolId,
        otaTypeId: this.selectedOTAId
      }
      console.log("Pyshed: ", params);

      if (this.selectedDeviceType.deviceType == '47' && this.updateData.deviceType != '47') {
        this.intercom.showToaster("Failed to update device type", "This device type is associated with onboarded device.", TOASTER_TYPES.ERROR);
        return;
      }

      this.deviceTypeController.updateDeviceTypeUsingPUT(this.selectedDeviceTypeId, params).subscribe((resp) => {
        this.intercom.publish('selectedDevice', resp);
        let title = "Device Type Updated";
        let desc = `Device Type updated successfully`;
        this.intercom.showToaster(title, desc, TOASTER_TYPES.SUCCESS);
        this.onCancel();
      }, (err) => {
        let title = err?.error?.status;
        let desc = `Update device failed due to "${err?.error?.message}"`;
        if (err.status === 404) {
          this.intercom.showToaster('Error', 'Device Type Id Not Found', TOASTER_TYPES.ERROR);
        }
        if (err.status === 403) {
          title = "Access Denied"
          desc = "Your current role doesn’t have permission to perform the respective action please contact the administrator"
        } if (err.status === 417) {
          title = "Failed to update device type";
          desc = "The device type is currently being used for onboarded devices."
        }
        this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
      });
    }

  }

  ngOnInit(): void {
    
    this.deviceManagementService.getProtocolList().subscribe(
      protocolNames => {
        console.log("hii");
        this.protolOption = protocolNames; 
        console.log("protoloption",this.protolOption);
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
    console.log("Event Object:", event);
  
    this.selectedProtocolOption = event.protocolName;
    this.selectedProtocolId = event.protocolId;
  
    console.log('Selected Protocol Name:', event.protocolName);
    console.log('Selected Protocol ID:', this.selectedProtocolId);
  }
  
  afterSelectingOTA(event) {
    console.log("Event Object:", event);
  
    this.selectedOTAOption = event.otaTypeName; // Display OTA type name
    this.selectedOTAId = event.otaTypeId; // Store OTA type ID for internal use
  
    console.log('Selected OTA Type Name:', event.otaTypeName);
    console.log('Selected OTA Type ID:', this.selectedOTAId);
  }
}
