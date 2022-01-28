import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ErrorHandlingService } from 'common-lib';
import { IntercomService } from 'common-lib';
import { Router } from '@angular/router';
import { DeviceTypeControllerService } from 'api-lib';

@Component({
  selector: 'lib-new-device-screen',
  templateUrl: './new-device-screen.component.html',
  styleUrls: ['./new-device-screen.component.scss']
})
export class NewDeviceScreenComponent implements OnInit {

  newDeviceForm: FormGroup;

  constructor(private intercom: IntercomService,
    public errorHandlingService: ErrorHandlingService, private router: Router, private deviceTypeController: DeviceTypeControllerService) { }

  saveDevice() {
    this.deviceTypeController.createDeviceTypeUsingPOST({
      deviceType: this.newDeviceForm.controls.deviceType.value,
      deviceTypeName: this.newDeviceForm.controls.deviceTypeName.value
  }).subscribe(d => {
    this.intercom.publish('toaster', { title: 'New Device is created' })
    setTimeout(() => {
      this.router.navigateByUrl('/screens/device-mgmt/device-type')
    }, 500);  
    });    
  }

  ngOnInit(): void {
    this.newDeviceForm = new FormGroup({
      deviceTypeName: new FormControl(null, [Validators.required, Validators.pattern(new RegExp(/^[a-zA-Z]+$/)), Validators.maxLength(50), Validators.minLength(3)]),
      deviceType: new FormControl(null, [Validators.required, Validators.pattern(new RegExp(/^[a-zA-Z]+$/)), Validators.maxLength(50), Validators.minLength(3)]),
    });
    this.intercom.publish('breadcrumb', 'Device Type Management > New Device Type');
    this.intercom.setSelectedModule('new-device');
  }

  get formControls() {
    return this.newDeviceForm.controls;
  }

}
