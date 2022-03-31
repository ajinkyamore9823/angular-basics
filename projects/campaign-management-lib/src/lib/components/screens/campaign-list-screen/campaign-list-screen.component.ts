import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { CampaignRequestResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';

@Component({
  selector: 'lib-campaign-list-screen',
  templateUrl: './campaign-list-screen.component.html',
  styleUrls: ['./campaign-list-screen.component.scss']
})
export class CampaignListScreenComponent implements OnInit {

  constructor(private campaignResourceService : CampaignRequestResourceService,private intercom : IntercomService) { }
  packageDataSource = new MatTableDataSource<any>();
  campaignDataSource = new MatTableDataSource<any>();

campaignDetails=[];

campaignDevices = [
  {
    "activationTime": "2022-03-29T07:31:40.352Z",
    "activeUpdate": true,
    "campaignId": 0,
    "deviceId": 0,
    "deviceUpdateId": "string",
    "expiryOn": "2022-03-29T07:31:40.352Z",
    "iotDeviceId": "string",
    "logicalDeviceId": "string",
    "manifestId": 0,
    "manifestTemplateId": 0,
    "scheduled": true,
    "srNo": "string",
    "startOn": "2022-03-29T07:31:40.352Z",
    "statusOn": "2022-03-29T07:31:40.352Z",
    "updateProcessed": true,
    "updateStatus": "UPDATE_AVAILABLE",
    "version": "string"
  }
]

  mainContentOptions = {
    createBtn: 'New Campaign',
    tabs: ['Packages', 'Campaign'],
    onCreateClicked: this.onNewCampaignClicked.bind(this),
    //onEditClicked: this.onEditClicked.bind(this),
    afterTabSelected: this.afterTabSelected.bind(this),
  };
  selectedCustomer : any;
  activeSlide : any;

  ngOnInit(): void {
        this.selectedCustomer = this.intercom.getPersist('selectedCustomer');
    this.getAllCampaigns();
  this.activeSlide = this.mainContentOptions.tabs[0];

  }

  onNewCampaignClicked(){

  }

    afterTabSelected(label) {
    this.activeSlide = label;
      this.campaignDataSource.data = [...this.campaignDataSource.data]

  }

  campaignDeviceRowClicked(event){
    // this.campaignDataSource.data.forEach(x => {
    //      if(x.data['id'] === event.element.data.id){
    //           console.log("filter>>>>>>>>>>",x.data['id'],event.element.data.id)

    //     x.children = this.campaignDevices.map((x:any)=>{
    //       return  {"DEVICE ID" : x.deviceId , "UPDATE STATUS" : x.updateStatus, "TIMESTAMP" : x.activationTime}
    //     });
    //   }
    // });
   
this.campaignDataSource.data = [...this.campaignDataSource.data]

    console.log("datasource",this.campaignDataSource.data)
  }

getAllCampaigns(){
  let customerId;
  if(this.selectedCustomer.customerId){
customerId = this.selectedCustomer.customerId;
  }
  this.campaignResourceService.getAllCampaignReqWithFilterUsingPOST(
 {
  filter_criteria: `{\"customer_id\":${customerId}}`
}).subscribe((x:any)=>{
    console.log("get all campaign data",x);
    this.campaignDetails = x;
      this.packageDataSource.data = this.campaignDetails.map(x=>{
    return {"NAME" : x.title, "TARGET DEVICE TYPE":x.targetType, "EFFECTIVE DATE" : new Date(x.createdOn).toLocaleDateString('en-us', { year:"numeric", month:"short", day:"numeric"}), "CREATED BY" : x.createdBy}
  });
    this.campaignDataSource.data = this.campaignDetails.map(x=>{
    return {data : {id : x.campaignId},"NAME" : x.title,"DESCRIPTION" :  "NA", "TARGET DEVICE TYPE":x.targetType, "DEVICE COUNT" : x.count, "CAMPAIGN STATUS" : x.status, "CREATED BY" : x.createdBy, "DATE" : new Date(x.createdOn).toLocaleDateString('en-us', { year:"numeric", month:"short", day:"numeric"})}
  });
  this.campaignDataSource.data = [...this.campaignDataSource.data]
  })
}
}
