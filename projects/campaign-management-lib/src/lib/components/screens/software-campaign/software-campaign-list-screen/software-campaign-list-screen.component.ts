import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { CampaignDataResourceService,PackageVersionResourceService } from 'api-lib';
import { ControlStyle } from 'azure-maps-control';
import { IntercomService } from 'common-lib';
import { PaginationComponent } from 'common-lib';

@Component({
  selector: 'lib-soft-campaign-list-screen',
  templateUrl: './software-campaign-list-screen.component.html',
  styleUrls: ['./software-campaign-list-screen.component.scss']
})

export class SoftwareCampaignListScreenComponent implements OnInit {
 constructor(private router: Router,private packageVersionResourceService : PackageVersionResourceService,
  private campaignResourceService : CampaignDataResourceService,
  private intercom : IntercomService) { }
  packageDataSource = new MatTableDataSource<any>();
  campaignDataSource = new MatTableDataSource<any>();
  filteredPackageDataSource :any;
  filteredCampaignDataSource :any;
  campaignDetails=[];
  packageDetails=[];
  loadingData: boolean = true;
  totalPackage =0;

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

breadcrumb = "Software Campaign Management > Campaign"

  mainContentOptions = {
    createBtn: 'New Campaign',
    tabs: ['Campaigns'],
    onCreateClicked: this.onNewCampaignClicked.bind(this),
    //onEditClicked: this.onEditClicked.bind(this),
    afterTabSelected: this.afterTabSelected.bind(this),
  };
  selectedCustomer : any;
  activeSlide : any;
  PAGES = 1;
  PER_PAGE = 10;
  CURR_PAGE = 1;
  packageSearchModel : string;
  campaignSearchModel : string;
  selectedPageSize: number = 10;
  pageSizeOptions =[
    {
      value :"5"
    },
    {
      value : "10"
    },
    {
      value :"15"
    },
    {
      value :"20"
    },
    {
      value :"25"
    }
  ];

  ngOnInit(): void {
            this.intercom.setSelectedModule("software-mgmt")

        this.selectedCustomer = this.intercom.getPersist('selectedCustomer');
   // this.getAllPackages();
   this.getAllCampaigns();
  this.activeSlide = this.mainContentOptions.tabs[0];

  }

  onNewCampaignClicked(){
this.router.navigateByUrl("/screens/campaign-management/software-new-campaign");
  }

    afterTabSelected(label) {
    this.activeSlide = label;
    if(this.activeSlide === "Campaign"){
      this.getAllCampaigns();
     // this.breadcrumb = "Configuration Tables Campaign Management > Campaign"
    }else{
      //this.breadcrumb = "Configuration Tables Campaign Management > Packages"

    }
      this.campaignDataSource.data = [...this.campaignDataSource.data];
      this.packageDataSource.data = [...this.packageDataSource.data]

  }

  campaignRowClicked(event){
    console.log("campaignRowClicked",event)

   
this.campaignDataSource.data = [...this.campaignDataSource.data]

    console.log("datasource",this.campaignDataSource.data);
    this.router.navigateByUrl(`/screens/campaign-management/software-details/${event.element.data.id}`);
    
  }

getAllCampaigns(){
  this.loadingData = true; 
  let customerId;
  if(this.selectedCustomer.customerId){
customerId = this.selectedCustomer.customerId;
  }
  this.campaignResourceService.getAllCampaignDataByFilterCriteriaUsingPOST(
 {
  filterCriteria: `{\"$and\":[{\"customer_id\":${customerId}},{\"\content_type":\"SOFTWARE\"}]}`
} as any,0,2000).subscribe((x:any)=>{
  
    console.log("get all campaign data",x);
    console.log("get all campaign data---", x.content);
    x.content.sort((a:any,b:any) => b.createdOn.localeCompare(a.createdOn));
    console.log("get all campaign data---",x);
    
    this.campaignDataSource.data = x.content.map(x=>{
    return {data : {id : x.campaignId},"NAME" : x.title,
     "DESCRIPTION" :  (x.description === null || x.description === undefined)?'NA':x.description, 
     "TARGET DEVICE TYPE":x.targetType,
     "DEVICE COUNT" : x.deviceCount, 
     "CAMPAIGN STATUS" : x.status, 
     "CREATED BY" : x.createdBy, 
     "DATE" : new Date(x.createdOn).toLocaleTimeString('en-US', { year:"numeric", month:"short", day:"numeric"})}    
  });  
  this.campaignDetails = this.campaignDataSource.data;
   this.campaignDataSource.data  = PaginationComponent.processPages(this.campaignDataSource.data, this.PAGES, this.PER_PAGE)
  this.campaignDataSource.data = [...this.campaignDataSource.data]
  this.PAGES = this.campaignDataSource.data.length;
  this.loadingData = false; 
  this.totalPackage = this.campaignDetails.length;
})
}

afterSelectingPageSize(event){
  this.selectedPageSize = event.value;
  this.campaignDataSource.data = PaginationComponent.processPages(this.campaignDetails,this.PAGES,this.selectedPageSize)
}

getAllPackages(){
  this.packageVersionResourceService.getPackageVersionBySearchCriteriaUsingPOST({filter_criteria:"{\"content_type\":\"SOFTWARE\"}"} as any, 'APPROVED' ,0, 1000).subscribe((x:any)=>{
    console.log("package data",x);
    x.content.sort((a,b) => b.updatedOn.localeCompare(a.updatedOn));
    this.packageDetails = x.content;
    this.packageDataSource.data = this.packageDetails.map((x:any)=>{
          return {"NAME" : x.filename,
           "TARGET DEVICE TYPE":x.targetType, 
           "EFFECTIVE DATE" : new Date(x.activationTime), "CREATED BY" : x.createdBy}

    })
          this.packageDataSource.data = [...this.packageDataSource.data]

  })
}

  afterPageSelected(page: any) {
    this.CURR_PAGE = page;
  }

    updateSearchModel($event: string, type) {
        const text = $event.toLowerCase();
        if (text) {
        if(type === 'campaign'){
this.filteredCampaignDataSource = this.campaignDetails.filter((x:any)=>{
  if(x["NAME"].toLowerCase().includes(text)){
    return x;
  }
})
        }
//         else if(type === 'package'){
// this.filteredPackageDataSource = this.packageDataSource.data.filter((x:any)=>{
//   if(x["NAME"].toLowerCase().includes(text)){
//     return x;
//   }
// })
//         }
    }else{
      this.filteredCampaignDataSource = undefined
    }
  }
}
