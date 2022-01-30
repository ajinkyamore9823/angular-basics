import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ErrorHandlingService } from 'common-lib';
// import { IntercomService } from 'common-lib';
import { Router } from '@angular/router';
import { DeviceTypeControllerService } from 'api-lib';
import { IntercomService } from '../../services/intercom.service';

@Component({
  selector: 'lib-new-device-screen',
  templateUrl: './new-device-screen.component.html',
  styleUrls: ['./new-device-screen.component.scss']
})
export class NewDeviceScreenComponent implements OnInit {

  newDeviceForm: FormGroup;

  constructor(
    private intercom: IntercomService,
    public errorHandlingService: ErrorHandlingService,
    private router: Router,
    private deviceTypeController: DeviceTypeControllerService) { }

  saveDevice() {
    // this.intercom.publish('toaster', { title: 'New Device is created' })
    console.log('Form validation', this.getformControls().deviceType);
    if (this.getformControls()) {
      const newDeviceType = {
        deviceType: this.getformControls().deviceType.value,
        deviceTypeName: this.getformControls().deviceTypeName.value
      };
      this.deviceTypeController.createDeviceTypeUsingPOST(newDeviceType).subscribe((resp) => {
        console.log('response from device add', resp);
        const createdDeviceType = {
          deviceType: resp.deviceType,
          deviceTypeId: resp.deviceTypeId,
          deviceTypeName: resp.deviceTypeName,
          initConfigStatus: resp.initConfigStatus
        };
        this.intercom.publish('selectedDevice', createdDeviceType);
        // this.intercom.setSelectedDevice(createdDeviceType);
        this.router.navigateByUrl('/screens/device-mgmt/device-type/' + resp.deviceTypeId);
      });
    }
    // setTimeout(() => {
    // }, 1000);
  }

  ngOnInit(): void {
    this.newDeviceForm = new FormGroup({
      deviceTypeName: new FormControl(null,
          [Validators.required, Validators.pattern(new RegExp(/^[a-zA-Z]+$/)), Validators.maxLength(50), Validators.minLength(3)]),
      deviceType: new FormControl(null,
        [Validators.required, Validators.pattern(new RegExp(/^[a-zA-Z]+$/)), Validators.maxLength(50), Validators.minLength(3)]),
    });
    this.intercom.publish('breadcrumb', 'Device Type Management > New Device Type');
    this.intercom.setSelectedModule('device-mgmt');
  }

  getformControls() {
    return this.newDeviceForm.controls;
  }

}
