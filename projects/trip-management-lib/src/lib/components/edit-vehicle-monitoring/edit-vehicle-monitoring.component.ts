import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { TrackVehicleControllerService } from 'api-lib';
import { VehicleAdtnlDetailsReqDTO } from 'api-lib/model/vehicleAdtnlDetailsReqDTO';
import { ErrorHandlingService, IntercomService, PopupComponent, TOASTER_TYPES, UserAuthority } from 'common-lib';

@Component({
  selector: 'lib-edit-vehicle-monitoring',
  templateUrl: './edit-vehicle-monitoring.component.html',
  styleUrls: ['./edit-vehicle-monitoring.component.scss']
})
export class EditVehicleMonitoringComponent implements OnInit {
/*
    // jscpd:ignore-start
  */
  LICENCE_NO = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.EDIT.LICENCE_NO';
  FRIENDLY_NAME_TEXT = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.EDIT.FRIENDLY_NAME_TEXT';
  FAILED_UPDATE_DEVICE_TYPE_TITLE = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.EDIT.FAILED_UPDATE_DEVICE_TYPE_TITLE';
  FAILED_UPDATE_DEVICE_TYPE_MSG = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.EDIT.FAILED_UPDATE_DEVICE_TYPE_MSG';
  ERROR = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.EDIT.ERROR';
  VEHICEL_ID_NOT_FOUND = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.EDIT.VEHICEL_ID_NOT_FOUND';
  FILL_MISSING_DETAILS = 'COMMON.FILL_MISSING_DETAILS';
  FILL_INFO_FOR = 'COMMON.FILL_INFO_FOR';
  FORM_VALIDATION_FAILED = 'COMMON.FORM_VALIDATION_FAILED';
  ENTER_VALID_DATA = 'COMMON.ENTER_VALID_DATA';
  VEHICLE_DETAILS_UPDATED = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.EDIT.VEHICLE_DETAILS_UPDATED';
  VEHICLE_DETAILS_UPDATE_SUCCESS = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.EDIT.VEHICLE_DETAILS_UPDATE_SUCCESS';
  FAILED_UPDATE_VEHICLE_DETAILS = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.EDIT.FAILED_UPDATE_VEHICLE_DETAILS';
  FAILED_UPDATE_VEHICLE_DETAILS_DESC = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.EDIT.FAILED_UPDATE_VEHICLE_DETAILS_DESC';
  ACCESS_DENIED = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.EDIT.ACCESS_DENIED';
  NOT_HAVE_PERMISSION = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.EDIT.NOT_HAVE_PERMISSION';
  UPDATE_VEHICLE_FAILED_DUE_TO = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.EDIT.UPDATE_VEHICLE_FAILED_DUE_TO';

  licenceNo: string;
  friendlyName: string;
  

  constructor(
    private intercom: IntercomService,
    public errorHandlingService: ErrorHandlingService,
    private router: Router,
    private trackVehicleControllerService:TrackVehicleControllerService,
    private translateService: TranslateService,
    private dialog: MatDialog,
  ) { }

  contentOptions = {
    createBtn: 'COMMON.SAVE',
    cancleBtn: 'COMMON.CANCEL',
    tab: ['ROUTE_MANAGEMENT.VEHICLE_MONITORING.EDIT.EDIT_VEHICLE'],
    onCreateClicked: this.saveDevice.bind(this),
    onCancleClicked: this.cancleClicked.bind(this),
    permissions:[UserAuthority.GEOFENCE.CREATE_GEOFENCE_CONFIG,UserAuthority.GEOFENCE.CREATE_GEOFENCE_CONFIG],
  };
  newVehicleForm: FormGroup;
  selectedVehicle: any={};
  missedFields = [];



  updateData = {
        
        licenceNo: "",
        friendlyName:"",
        vin:""
        }

  cancleClicked() {
    this.onCancel();
  }

  saveDevice() {

    const updated_licence_no = this.translateService.instant(this.LICENCE_NO);
    const updated_friendly_name_text = this.translateService.instant(this.FRIENDLY_NAME_TEXT);
    const updated_failed_update_device_type_title = this.translateService.instant(this.FAILED_UPDATE_DEVICE_TYPE_TITLE);
    const updated_failed_update_device_type_msg = this.translateService.instant(this.FAILED_UPDATE_DEVICE_TYPE_MSG);
    const updated_error = this.translateService.instant(this.ERROR);
    const updated_vehicle_id_not_found = this.translateService.instant(this.VEHICEL_ID_NOT_FOUND);
    const updated_fill_missing_details = this.translateService.instant(this.FILL_MISSING_DETAILS);
    const updated_fill_info_for = this.translateService.instant(this.FILL_INFO_FOR);
    const updated_form_validation_failed = this.translateService.instant(this.FORM_VALIDATION_FAILED);
    const updated_enter_valid_data = this.translateService.instant(this.ENTER_VALID_DATA);
    const updated_vehicle_details_updated = this.translateService.instant(this.VEHICLE_DETAILS_UPDATED);
    const updated_vehicle_details_update_success = this.translateService.instant(this.VEHICLE_DETAILS_UPDATE_SUCCESS);

    this.updateData.licenceNo = this.getformControls().licenceNo.value;
    this.updateData.friendlyName = this.getformControls().friendlyName.value;
   
        if (!this.validate()) {
          console.log(this.newVehicleForm.hasError);
          console.log("missed fields>>>>>>>>>",this.missedFields);
          let errorField1 = updated_licence_no
          let errorField2 = updated_friendly_name_text
          let errText = ""
          this.missedFields.forEach(el => {
            if(el === "licenceNo"){
              errText += " "+errorField1
            }
            if(el === "friendlyName"){
                errText += " "+errorField2
            }
          });
          this.intercom.showToaster(updated_fill_missing_details, `${updated_fill_info_for} ${errText} `, TOASTER_TYPES.ERROR);
          return;
        }
        if (this.newVehicleForm.invalid) {
          this.intercom.showToaster(updated_form_validation_failed, updated_enter_valid_data, TOASTER_TYPES.ERROR);
          return;
        }

        const confirmEditPopup = this.dialog.open(PopupComponent, {
          data: {
            title: "Confirm Vehicle Details Update",
            description: `Are you sure you want to update the vehicle details?`,
            showLoading: false,
            showCompleted: false,
            showConfirm: true,
            type: TOASTER_TYPES.CONFIRMATION
          },
          disableClose: true,
        });
      
        confirmEditPopup.afterClosed().subscribe(result => {
          if (result?.data === "success") {

        if (this.getformControls()) {
          let params: VehicleAdtnlDetailsReqDTO | any;
          params = {
            licenceNo: this.getformControls().licenceNo.value,
            friendlyName: this.getformControls().friendlyName.value,
            
          }
          console.log("Pyshed: ", params);

          if (this.selectedVehicle.licenceNo == '' && this.updateData.licenceNo != '') {
        this.intercom.showToaster(updated_failed_update_device_type_title, updated_failed_update_device_type_msg, TOASTER_TYPES.ERROR);
        return;
      }
          this.trackVehicleControllerService.updateVehicleAdtnlDetailsUsingPUT(params,this.selectedVehicle.vin).subscribe((resp) => {
          this.intercom.publish('selectedVehicle', resp);
          this.intercom.showToaster(updated_vehicle_details_updated, updated_vehicle_details_update_success, TOASTER_TYPES.SUCCESS);
          this.onCancel();
          },
          (err)=>{
              let errorDetail = err?.error?.message||'undefined';
              let desc = this.translateService.instant(this.UPDATE_VEHICLE_FAILED_DUE_TO, { errorDetail });
              let title = err?.error?.status;
              if(err.status === 404){
                this.intercom.showToaster(updated_error, updated_vehicle_id_not_found, TOASTER_TYPES.ERROR);
              }
              if(err.status === 403){
                title = this.translateService.instant(this.ACCESS_DENIED);
                desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
              }if(err.status === 417){
                title = this.translateService.instant(this.FAILED_UPDATE_VEHICLE_DETAILS);
                desc = this.translateService.instant(this.FAILED_UPDATE_VEHICLE_DETAILS_DESC);
              }
              this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
            });
          }
        } else {
          console.log("Vehicle details update action was canceled by the user.");
        }
      });
    }

  ngOnInit(): void {

    this.selectedVehicle = this.intercom.getPersist('selectedVehicle');
    if (!this.selectedVehicle && Object.keys(this.selectedVehicle).length === 0){
      this.router.navigateByUrl('/screens/trip-mgmt/vehicle-monitoring');
    }
    this.newVehicleForm = new FormGroup({
      licenceNo: new FormControl(null,
        [Validators.required, Validators.maxLength(255), Validators.minLength(2)]),
        friendlyName: new FormControl(null,
      [Validators.required, Validators.maxLength(50), Validators.minLength(2)]),
    });
    this.newVehicleForm.patchValue({
      licenceNo: this.selectedVehicle.licenceNo,
      friendlyName: this.selectedVehicle.friendlyName,
    });
     if (this.selectedVehicle != null) {
      const vin = this.selectedVehicle.vin;
      this.trackVehicleControllerService.getVehicleAdtnlDetailsUsingGET(vin).subscribe((respd: any) => {
        console.log('DADSXC: ', respd.vin);
        this.newVehicleForm.get('licenceNo').setValue(respd?.licenceNo);
        this.newVehicleForm.get('friendlyName').setValue(respd?.friendlyName);
        this.licenceNo = respd?.licenceNo;
        this.friendlyName = respd?.friendlyName;
      });
          
    }
  }

  getformControls() {
    return this.newVehicleForm.controls;
  }

  validate() {
    this.missedFields = [];
    this.newVehicleForm.markAllAsTouched();
    if (this.getVal('licenceNo').length === 0 || this.getVal('friendlyName').length === 0){
      return false;
    }
    return true;
  }

  getVal(key) {

    const v = this.newVehicleForm.get(key).value || '';
    console.log(key, v);
    if (v.length === 0) { this.missedFields.push(key); }
    return v;
  }

  onCancel() {
    this.router.navigateByUrl('/screens/trip-mgmt/vehicle-monitoring');
  }
  /*
    // jscpd:ignore-end
  */

}
