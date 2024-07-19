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
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'lib-new-device-screen',
  templateUrl: './new-device-screen.component.html',
  styleUrls: ['./new-device-screen.component.scss']
})
export class NewDeviceScreenComponent implements OnInit, OnDestroy {x

  FILL_MISSING_DETAILS = 'COMMON.FILL_MISSING_DETAILS';
  FILL_INFO_FOR = 'COMMON.FILL_INFO_FOR';
  FORM_VALIDATION_FAILED = 'COMMON.FORM_VALIDATION_FAILED';
  ENTER_VALID_DATA = 'COMMON.ENTER_VALID_DATA';
  PLEASE_WAIT = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.NEW_DEVICE_TYPE.PLEASE_WAIT';
  CREATING_DEVICE_TYPE = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.NEW_DEVICE_TYPE.CREATING_DEVICE_TYPE';
  DEVICE_TYPE_CREATED_TITLE = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.NEW_DEVICE_TYPE.DEVICE_TYPE_CREATED_TITLE';
  DEVICE_TYPE_CREATED_MESSAGE = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.NEW_DEVICE_TYPE.DEVICE_TYPE_CREATED_MESSAGE';
  FAILED_TO_CREATE_DEVICE_TYPE = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.NEW_DEVICE_TYPE.FAILED_TO_CREATE_DEVICE_TYPE'
  DEVICE_TYPE_CREATION_FAILED = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.NEW_DEVICE_TYPE.DEVICE_TYPE_CREATION_FAILED'
  ACCESS_DENIED = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.NEW_DEVICE_TYPE.ACCESS_DENIED'
  NOT_HAVE_PERMISSION = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.NEW_DEVICE_TYPE.NOT_HAVE_PERMISSION'

  constructor(
    private intercom: IntercomService,
    private protocolResourceService: ProtocolResourceService,
    private deviceManagementService: DeviceManagementLibService,
    public errorHandlingService: ErrorHandlingService,
    private router: Router,
    private http: HttpClient,
    private deviceTypeController: DeviceTypeControllerService,
    private translateService : TranslateService
  ) { }

  contentOptions = {
    createBtn: 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.NEW_DEVICE_TYPE.CREATE_NEW_DEVICE',
    cancleBtn: 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.NEW_DEVICE_TYPE.CANCLE',
    tab: ['DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.NEW_DEVICE_TYPE.NEW_DEVICE_TYPE'],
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
    const updated_fill_missing_details = this.translateService.instant(this.FILL_MISSING_DETAILS);
    const updated_fill_info_for = this.translateService.instant(this.FILL_INFO_FOR);
    const updated_form_validation_failed = this.translateService.instant(this.FORM_VALIDATION_FAILED);
    const updated_enter_valid_data = this.translateService.instant(this.ENTER_VALID_DATA);
    const updated_please_wait = this.translateService.instant(this.PLEASE_WAIT);
    const updated_creating_device_type = this.translateService.instant(this.CREATING_DEVICE_TYPE);
    const updated_device_type_created_title = this.translateService.instant(this.DEVICE_TYPE_CREATED_TITLE);
    const updated_device_type_created_message = this.translateService.instant(this.DEVICE_TYPE_CREATED_MESSAGE);
    const updated_device_type_creation_failed = this.translateService.instant(this.DEVICE_TYPE_CREATION_FAILED);

    if (!this.validate()) {
      console.log(this.newDeviceForm.hasError);
      this.intercom.showToaster(updated_fill_missing_details, `${updated_fill_info_for} ${this.missedFields.join(', ')} `, TOASTER_TYPES.ERROR);
      return;
    }
    if (this.newDeviceForm.invalid) {
      this.intercom.showToaster(updated_form_validation_failed, updated_enter_valid_data, TOASTER_TYPES.ERROR);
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
        this.intercom.showToaster(updated_please_wait, updated_creating_device_type, TOASTER_TYPES.LOADING, 30);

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
        this.intercom.showToaster(updated_device_type_created_title, updated_device_type_created_message, TOASTER_TYPES.SUCCESS);
        this.intercom.publish('selectedDevice', createdDeviceType);
        this.intercom.setPersist('selectedDevice', createdDeviceType);
        this.router.navigateByUrl('/screens/device-mgmt/device-type/' + resp.deviceTypeId);
      }, (err) => {
        console.log("err creating device type", err)
        let title = this.translateService.instant(this.FAILED_TO_CREATE_DEVICE_TYPE);
        let desc = err?.error?.title.split('_').map(w => w[0].toUpperCase() + w.substring(1).toLowerCase()).join(' ') || updated_device_type_creation_failed;
        if (err.status === 403) {
          title = this.translateService.instant(this.ACCESS_DENIED);
          desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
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
