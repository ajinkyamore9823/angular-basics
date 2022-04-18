import { Component, Inject, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { IntercomService } from 'common-lib';
import { CampaignRequestResourceService } from 'api-lib';
import { PopupComponent } from 'common-lib';
import { Router } from '@angular/router';

@Component({
  selector: 'lib-create-campaign-popup',
  templateUrl: './create-campaign-popup.component.html',
  styleUrls: ['./create-campaign-popup.component.scss']
})
export class CreateCampaignPopupComponent implements OnInit {
createCampaignPayload ={
activationTime: "2022-03-28T05:22:56.506Z",
contentType: "",
customerId: null,
filterCriteria: "",
packageId: [],
targetType: "",
targetTypeId: null,
title: "",
version: ""
}
selectedCustomer : any;
  constructor(private router : Router,private dialog: MatDialog,private campaignResourceService : CampaignRequestResourceService,private intercom : IntercomService,public dialogRef: MatDialogRef<CreateCampaignPopupComponent>,public commonPopup : MatDialogRef<PopupComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any) { }

  ngOnInit(): void {
            this.selectedCustomer = this.intercom.getPersist('selectedCustomer');
this.createCampaignPayload.contentType = this.data.contentType;
          console.log('popup data on init', this.data,this.createCampaignPayload);

  }

 onCancleClicked() {
    this.dialogRef.close(null);
  }

  onCreateCampaignClicked() {
    let deviceIds = this.data.devices.map((x:any)=>{
      return x.deviceId
    })
   
  if(this.selectedCustomer.customerId){
this.createCampaignPayload.customerId = this.selectedCustomer.customerId;
  }
    this.createCampaignPayload.packageId = [this.data.packageData.packageVersionId];
    this.createCampaignPayload.filterCriteria = `{\"device_id\":{\"$in\":[${deviceIds}]}}`;
        this.createCampaignPayload.targetType = this.data.packageData.targetType;
    this.createCampaignPayload.targetTypeId = this.data.packageData.targetTypeId;
    this.createCampaignPayload.version = this.data.packageData.version;
    this.createCampaignPayload.activationTime = this.data.packageData.activationTime;
    if(this.data.deviceGroupId !== null){
      delete this.createCampaignPayload['filterCriteria']; 
      this.createCampaignUsingGroup(this.data.deviceGroupId,this.createCampaignPayload)
    }else{
this.createCampaignUsingDevices(this.createCampaignPayload);

    }
    console.log('create campaign clicked', this.createCampaignPayload,this.data);
    this.dialogRef.close(this.data);
  }

  createCampaignUsingDevices(payload){
this.campaignResourceService.createCampaignRequestDevicesUsingPOST(payload).subscribe((x:any)=>{
  console.log("campaign created using devices",x)

   const successDiaglo = this.dialog.open(PopupComponent,{
            data: {
              title: 'Campaign Creation Successful!',
              description: `Campaign Has been created successfully`,
            }
          }
      );
      setTimeout(() => {
        successDiaglo.close();
        if(this.createCampaignPayload.contentType === "CONFIG"){
            this.router.navigateByUrl("screens/campaign-management/list")
        }else if(this.createCampaignPayload.contentType === "SOFTWARE"){
                      this.router.navigateByUrl("screens/campaign-management/software-list")

        }
      }, 600);
},(err:any)=>{
if(err){
  // this.dialogRef.close();
  const errDialog = this.dialog.open(PopupComponent,{
            data: {
              title: 'Failed to create campaign',
              description: `It was not possible to create campaign at momment please try again later.`,
            }
          }
      );
}
})
  }

  createCampaignUsingGroup(id,payload){
    this.campaignResourceService.createCampaignRequestGroupUsingPOST(id,payload).subscribe((x:any)=>{
  console.log("campaign created using group",x)
   const successDiaglo = this.dialog.open(PopupComponent,{
            data: {
              title: 'Campaign Creation Successful!',
              description: `Campaign Has been created successfully`,
            }
          }
      );
      setTimeout(() => {
        successDiaglo.close();
    if(this.createCampaignPayload.contentType === "CONFIG"){
            this.router.navigateByUrl("screens/campaign-management/list")
        }else if(this.createCampaignPayload.contentType === "SOFTWARE"){
                      this.router.navigateByUrl("screens/campaign-management/software-list")

        }
      }, 600);

},(err:any)=>{
if(err){
  // this.dialogRef.close();
  const errDialog = this.dialog.open(PopupComponent,{
            data: {
              title: 'Failed to create campaign',
              description: `It was not possible to create campaign at momment please try again later.`,
            }
          }
      );
}
})
  }


}
