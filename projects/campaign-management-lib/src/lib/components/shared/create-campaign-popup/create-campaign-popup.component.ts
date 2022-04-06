import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { IntercomService } from 'common-lib';
import { CampaignRequestResourceService } from 'api-lib';

@Component({
  selector: 'lib-create-campaign-popup',
  templateUrl: './create-campaign-popup.component.html',
  styleUrls: ['./create-campaign-popup.component.css']
})
export class CreateCampaignPopupComponent implements OnInit {
createCampaignPayload ={
activationTime: "2022-03-28T05:22:56.506Z",
contentType: "CONFIG",
customerId: null,
filterCriteria: "",
packageId: [],
targetType: "",
targetTypeId: null,
title: "",
version: ""
}
selectedCustomer : any;
  constructor(private campaignResourceService : CampaignRequestResourceService,private intercom : IntercomService,public dialogRef: MatDialogRef<CreateCampaignPopupComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any) { }

  ngOnInit(): void {
            this.selectedCustomer = this.intercom.getPersist('selectedCustomer');

          console.log('popup data on init', this.data);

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
})
  }

  createCampaignUsingGroup(id,payload){
    this.campaignResourceService.createCampaignRequestGroupUsingPOST(id,payload).subscribe((x:any)=>{
  console.log("campaign created using group",x)
})
  }


}
