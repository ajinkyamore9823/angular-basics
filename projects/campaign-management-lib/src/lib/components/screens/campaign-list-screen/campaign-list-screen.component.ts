import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { CampaignRequestResourceService,PackageVersionResourceService } from 'api-lib';
import { ControlStyle } from 'azure-maps-control';
import { IntercomService } from 'common-lib';

@Component({
  selector: 'lib-campaign-list-screen',
  templateUrl: './campaign-list-screen.component.html',
  styleUrls: ['./campaign-list-screen.component.scss']
})
export class CampaignListScreenComponent implements OnInit {

  constructor(private router: Router,private packageVersionResourceService : PackageVersionResourceService,private campaignResourceService : CampaignRequestResourceService,private intercom : IntercomService) { }
  packageDataSource = new MatTableDataSource<any>();
  campaignDataSource = new MatTableDataSource<any>();

campaignDetails=[];
packageDetails=[];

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
    this.getAllPackages();
  this.activeSlide = this.mainContentOptions.tabs[0];

  }

  onNewCampaignClicked(){
this.router.navigateByUrl("/screens/campaign-management/new-campaign");
  }

    afterTabSelected(label) {
    this.activeSlide = label;
    if(this.activeSlide === "Campaign"){
      this.getAllCampaigns();
    }
      this.campaignDataSource.data = [...this.campaignDataSource.data]

  }

  campaignRowClicked(event){
    console.log("campaignRowClicked",event)

   
this.campaignDataSource.data = [...this.campaignDataSource.data]

    console.log("datasource",this.campaignDataSource.data);
    this.router.navigateByUrl(`/screens/campaign-management/details/${event.element.data.id}`);
    
  }

getAllCampaigns(){
  let customerId;
  if(this.selectedCustomer.customerId){
customerId = this.selectedCustomer.customerId;
  }
  this.campaignResourceService.getAllCampaignReqWithFilterUsingPOST(
 {
  filterCriteria: `{\"customer_id\":${customerId}}`
} as any).subscribe((x:any)=>{
    console.log("get all campaign data",x);
    this.campaignDetails = x;

    this.campaignDataSource.data = this.campaignDetails.map(x=>{
    return {data : {id : x.campaignId},"NAME" : x.title,"DESCRIPTION" :  "NA", "TARGET DEVICE TYPE":x.targetType, "DEVICE COUNT" : x.count, "CAMPAIGN STATUS" : x.status, "CREATED BY" : x.createdBy, "DATE" : new Date(x.createdOn).toLocaleDateString('en-us', { year:"numeric", month:"short", day:"numeric"})}
  });
  this.campaignDataSource.data = [...this.campaignDataSource.data]
  })
}

getAllPackages(){
  this.packageVersionResourceService.getPackageVersionBySearchCriteriaUsingPOST({filter_criteria:"{\"content_type\":\"CONFIG\"}"} as any).subscribe((x:any)=>{
    console.log("package data",x);
    this.packageDetails = x.content;
    this.packageDataSource.data = this.packageDetails.map((x:any)=>{
          return {"NAME" : x.filename, "TARGET DEVICE TYPE":x.targetType, "EFFECTIVE DATE" : new Date(x.activationTime).toLocaleDateString('en-us', { year:"numeric", month:"short", day:"numeric"}), "CREATED BY" : x.createdBy}

    })
  })
}
}
