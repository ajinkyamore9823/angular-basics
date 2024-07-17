import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TrackVehicleControllerService } from 'api-lib';
import { VehicleAdtnlDetailsReqDTO } from 'api-lib/model/vehicleAdtnlDetailsReqDTO';
import { ErrorHandlingService, IntercomService, TOASTER_TYPES, UserAuthority } from 'common-lib';

@Component({
  selector: 'lib-edit-vehicle-monitoring',
  templateUrl: './edit-vehicle-monitoring.component.html',
  styleUrls: ['./edit-vehicle-monitoring.component.scss']
})
export class EditVehicleMonitoringComponent implements OnInit {
  
  licenceNo: string;
  friendlyName: string;
  

  constructor(
    private intercom: IntercomService,
    public errorHandlingService: ErrorHandlingService,
    private router: Router,
    private trackVehicleControllerService:TrackVehicleControllerService
  ) { }

  contentOptions = {
    createBtn: 'Save',
    cancleBtn: 'Cancel',
    tab: ['Edit Vehicle'],
    onCreateClicked: this.saveDevice.bind(this),
    onCancleClicked: this.cancleClicked.bind(this),
    permissions:[UserAuthority.GEOFENCE.CREATE_GEOFENCE_CONFIG,UserAuthority.GEOFENCE.CREATE_GEOFENCE_CONFIG],
  };
  newVehicleForm: UntypedFormGroup;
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
    this.updateData.licenceNo = this.getformControls().licenceNo.value;
    this.updateData.friendlyName = this.getformControls().friendlyName.value;
   
        if (!this.validate()) {
          console.log(this.newVehicleForm.hasError);
          console.log("missed fields>>>>>>>>>",this.missedFields);
          let errorField1 = "licenceNo"
          let errorField2 = "friendlyName"
          let errText = ""
          this.missedFields.forEach(el => {
            if(el === "licenceNo"){
              errText += " "+errorField1
            }
            if(el === "friendlyName"){
                errText += " "+errorField2
            }
          });
          this.intercom.showToaster('Please fill missing details', `Please fill information for ${errText} `, TOASTER_TYPES.ERROR);
          return;
        }
        if (this.newVehicleForm.invalid) {
          this.intercom.showToaster('Form validation failed', 'Please enter valid data for input fields', TOASTER_TYPES.ERROR);
          return;
        }

        if (this.getformControls()) {
          let params: VehicleAdtnlDetailsReqDTO | any;
          params = {
            licenceNo: this.getformControls().licenceNo.value,
            friendlyName: this.getformControls().friendlyName.value,
            
          }
          console.log("Pyshed: ", params);

          if (this.selectedVehicle.licenceNo == '' && this.updateData.licenceNo != '') {
        this.intercom.showToaster("Failed to update device type", "This device type is associated with onboarded device.", TOASTER_TYPES.ERROR);
        return;
      }
          this.trackVehicleControllerService.updateVehicleAdtnlDetailsUsingPUT(params,this.selectedVehicle.vin).subscribe((resp) => {
          this.intercom.publish('selectedVehicle', resp);
          let title = "Vehicle Details Updated";
          let desc = `Vehicle Details Updated Successfully`;
          this.intercom.showToaster(title, desc, TOASTER_TYPES.SUCCESS);
          this.onCancel();
          },
          (err)=>{
              let title = err?.error?.status;
              let desc = `Update vehicle failed due to "${err?.error?.message}"`;
              if(err.status === 404){
                this.intercom.showToaster('Error', 'Vehicle Id Not Found', TOASTER_TYPES.ERROR);
              }
              if(err.status === 403){
                title = "Access Denied"
                desc = "Your current role doesn’t have permission to perform the respective action please contact the administrator"
              }if(err.status === 417){
                title = "Failed to update vehicle details";
                desc = "The vehicle  is currently being used for onboarded devices."
              }
              this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
          });
      }

  }

  ngOnInit(): void {

    this.selectedVehicle = this.intercom.getPersist('selectedVehicle');
    if (!this.selectedVehicle && Object.keys(this.selectedVehicle).length === 0){
      this.router.navigateByUrl('/screens/trip-mgmt/vehicle-monitoring');
    }
    this.newVehicleForm = new UntypedFormGroup({
      licenceNo: new UntypedFormControl(null,
        [Validators.required, Validators.maxLength(255), Validators.minLength(2)]),
        friendlyName: new UntypedFormControl(null,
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

   /*
    // jscpd:ignore-start
  */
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
