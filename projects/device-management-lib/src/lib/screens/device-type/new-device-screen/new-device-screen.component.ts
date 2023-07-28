import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ErrorHandlingService, IntercomService, TOASTER_TYPES } from 'common-lib';
// import { IntercomService } from 'common-lib';
import { Router } from '@angular/router';
import { DeviceTypeControllerService } from 'api-lib';
import { Utility } from '../../../utility';

@Component({
  selector: 'lib-new-device-screen',
  templateUrl: './new-device-screen.component.html',
  styleUrls: ['./new-device-screen.component.scss']
})
export class NewDeviceScreenComponent implements OnInit {
  constructor(
    private intercom: IntercomService,
    public errorHandlingService: ErrorHandlingService,
    private router: Router,
    private deviceTypeController: DeviceTypeControllerService) { }
  contentOptions = {
    createBtn: 'Create New Device Type',
    cancleBtn: 'Cancel',
    tab: ['New Device Type'],
    onCreateClicked: this.createNewDeviceType.bind(this),
    onCancleClicked: this.cancleClicked.bind(this)
  };

  newDeviceForm: FormGroup;
  missedFields: string[] = [];

  protolOption = [
    { 
      key :'Protocol 1'
    },
    {
      key : 'Protocol 2'
    }
  ];

  selectedProtocolOption = 'Select ';

  otaOption = [
    {
      key : 'OTA 1'
    },
    {
      key : 'OTA 2'
    }
  ];

  selectedOTAOption = 'Select';
  cancleClicked() {
    this.router.navigateByUrl('/screens/device-mgmt/device-type');
  }
  createNewDeviceType() {
    this.saveDevice();
  }

  saveDevice() {
    if (!this.validate()) {
      console.log(this.newDeviceForm.hasError);
      this.intercom.showToaster('Please fill missing details', `Please fill information for ${this.missedFields.join(', ')} `, TOASTER_TYPES.ERROR);
      return;
    }
    if (this.newDeviceForm.invalid) {
      this.intercom.showToaster('Form validation failed', 'Please enter valid data for input fields', TOASTER_TYPES.ERROR);
      return;
    }


    if (this.getformControls()) {
      const newDeviceType = {
        deviceType: this.getformControls().deviceType.value,
        deviceTypeName: this.getformControls().deviceTypeName.value,
        acronym: this.getformControls().acronym.value
      };
      this.deviceTypeController.createDeviceTypeUsingPOST(newDeviceType).subscribe((resp) => {
            this.intercom.showToaster('Please wait', `Creating new device type !`, TOASTER_TYPES.LOADING, 30);

        const createdDeviceType = {
          deviceType: resp.deviceType,
          deviceTypeId: resp.deviceTypeId,
          deviceTypeName: resp.deviceTypeName,
          initConfigStatus: resp.initConfigStatus,
          acronym: resp.acronym
        };
        this.intercom.showToaster('Device type created!', `Device Type is created successfully`, TOASTER_TYPES.SUCCESS);
        this.intercom.publish('selectedDevice', createdDeviceType);
        this.intercom.setPersist('selectedDevice', createdDeviceType);
        this.router.navigateByUrl('/screens/device-mgmt/device-type/' + resp.deviceTypeId);
      }, (err) => {
        console.log("err creating device type",err)
            let title = "Failed to create device type";
let desc = err?.error?.title.split('_').map(w => w[0].toUpperCase() + w.substring(1).toLowerCase()).join(' ') || `Device type creation failed`;
if(err.status === 403){
  title = "Access Denied"
  desc = "Your current role doesn’t have permission to perform the respective action please contact the administrator"
}
      this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
       console.log("err in creating new device",err)
    });
    }
  }
  validate() {
    this.missedFields = [];
    this.newDeviceForm.markAllAsTouched();
    if (this.getVal('deviceTypeName').length === 0 || this.getVal('deviceType').length === 0) {
      return false;
    }
    return true;
  }
  getVal(key) {

    const v = this.newDeviceForm.get(key).value || '';
    console.log(key, v);
    if (v.length === 0) { this.missedFields.push(key); }
    return v;
  }
  ngOnInit(): void {
    this.newDeviceForm = new FormGroup({
      deviceTypeName: new FormControl(null,
        [Validators.required, Validators.pattern(new RegExp(/^(?=[a-zA-Z0-9])([-. &_a-zA-Z0-9]+[a-zA-Z0-9])?$/)), Validators.maxLength(255), Validators.minLength(3)]),
      deviceType: new FormControl(null,
        [Validators.required, Validators.pattern(new RegExp(/^(?=[a-zA-Z0-9])([_a-zA-Z0-9]+[a-zA-Z0-9])?$/)), Validators.maxLength(20), Validators.minLength(3)]),
        acronym : new FormControl(null,
          [Validators.required, Validators.pattern(new RegExp(/^(?=[a-zA-Z0-9])([_a-zA-Z0-9]+[a-zA-Z0-9])?$/)), Validators.maxLength(20), Validators.minLength(2)])
    });
    this.intercom.setSelectedModule('device-mgmt');
  }

  getformControls() {
    return this.newDeviceForm.controls;
  }

  afterSelectingProtocol(event) {

  }

  afterSelectingOTA(event) {
    
  }

}
