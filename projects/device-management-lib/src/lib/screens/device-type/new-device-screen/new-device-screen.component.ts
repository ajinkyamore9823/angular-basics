import { Component, OnDestroy, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { ErrorHandlingService, IntercomService, TOASTER_TYPES, UserAuthority } from 'common-lib';
// import { IntercomService } from 'common-lib';
import { Router } from '@angular/router';
import { DeviceTypeControllerService, ProtocolResourceService } from 'api-lib';
import { Utility } from '../../../utility';
import { HttpClient } from '@angular/common/http';
import { ProtocolDTO } from 'api-lib/model/protocolDTO';
import { PageOfProtocolDTO } from 'api-lib/model/pageOfProtocolDTO';
import { DeviceManagementLibService } from '../../../device-management-lib.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'lib-new-device-screen',
  templateUrl: './new-device-screen.component.html',
  styleUrls: ['./new-device-screen.component.scss']
})
export class NewDeviceScreenComponent implements OnInit, OnDestroy {
  constructor(
    private intercom: IntercomService,
    private protocolResourceService: ProtocolResourceService,
    private deviceManagementService: DeviceManagementLibService,
    public errorHandlingService: ErrorHandlingService,
    private router: Router,
    private http: HttpClient,
    private deviceTypeController: DeviceTypeControllerService) { }

  contentOptions = {
    createBtn: 'Create New Device Type',
    cancleBtn: 'Cancel',
    tab: ['New Device Type'],
    onCreateClicked: this.createNewDeviceType.bind(this),
    onCancleClicked: this.cancleClicked.bind(this),
    permissions:[UserAuthority.DEVICE.CREATE_COMMAND_DEFINITION,UserAuthority.DEVICE.CREATE_COMMAND_DEFINITION],
  };

  newDeviceForm: UntypedFormGroup;
  missedFields: string[] = [];
  selectedProtocolId: number ;
  selectedOTAId = 2;
  protolOption = [

  ];

  selectedProtocolOption = 'Select ';

  otaOption = [

  ];

  selectedOTAOption = 'Select';
  selectedCustomerSubscription: Subscription;
  selectedCustomerId;


  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }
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
        'acronym': this.getformControls().acronym.value,
        'deviceType': this.getformControls().deviceType.value,
        'deviceTypeName': this.getformControls().deviceTypeName.value,
        'otaTypeId': this.selectedOTAId,
        'protocolId': this.selectedProtocolId ,
        'customerId':this.selectedCustomerId
      };
      this.deviceTypeController.createDeviceTypeUsingPOST(newDeviceType).subscribe((resp) => {
        this.intercom.showToaster('Please wait', `Creating new device type !`, TOASTER_TYPES.LOADING, 30);

        const createdDeviceType = {
          deviceType: resp.deviceType,
          deviceTypeId: resp.deviceTypeId,
          deviceTypeName: resp.deviceTypeName,
          initConfigStatus: resp.initConfigStatus,
          acronym: resp.acronym,
          protocolId: this.selectedProtocolId, 
          otaTypeId: this.selectedOTAId ,
          customerId:this.selectedCustomerId
        };
        this.intercom.showToaster('Device type created!', `Device Type is created successfully`, TOASTER_TYPES.SUCCESS);
        this.intercom.publish('selectedDevice', createdDeviceType);
        this.intercom.setPersist('selectedDevice', createdDeviceType);
        this.router.navigateByUrl('/screens/device-mgmt/device-type/' + resp.deviceTypeId);
      }, (err) => {
        console.log("err creating device type", err)
        let title = "Failed to create device type";
        let desc = err?.error?.title.split('_').map(w => w[0].toUpperCase() + w.substring(1).toLowerCase()).join(' ') || `Device type creation failed`;
        if (err.status === 403) {
          title = "Access Denied"
          desc = "Your current role doesn’t have permission to perform the respective action please contact the administrator"
        }
        this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
        console.log("err in creating new device", err)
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

  /*
    // jscpd:ignore-start
  */
  ngOnInit(): void {
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data.customerId
    });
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
   
    this.newDeviceForm = new UntypedFormGroup({
      deviceTypeName: new UntypedFormControl(null,
        [Validators.required, Validators.pattern(new RegExp(/^(?=[a-zA-Z0-9])([-. &_a-zA-Z0-9]+[a-zA-Z0-9])?$/)), Validators.maxLength(255), Validators.minLength(3)]),
      deviceType: new UntypedFormControl(null,
        [Validators.required, Validators.pattern(new RegExp(/^(?=[a-zA-Z0-9])([_a-zA-Z0-9]+[a-zA-Z0-9])?$/)), Validators.maxLength(20), Validators.minLength(3)]),
      acronym: new UntypedFormControl(null,
        [Validators.required, Validators.pattern(new RegExp(/^(?=[a-zA-Z0-9])([_a-zA-Z0-9]+[a-zA-Z0-9])?$/)), Validators.maxLength(20), Validators.minLength(2)])

    });
   // this.getProtocolList();
    this.intercom.setSelectedModule('device-mgmt');
  }
/*
    // jscpd:ignore-end
  */


 /*
    // jscpd:ignore-start
  */
  getformControls() {
    return this.newDeviceForm.controls;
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
  /*
    // jscpd:ignore-end
  */
}
