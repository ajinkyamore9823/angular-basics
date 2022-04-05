import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { CampaignRequestResourceService,PackageVersionResourceService } from 'api-lib';

@Component({
  selector: 'lib-new-campaign-screen',
  templateUrl: './new-campaign-screen.component.html',
  styleUrls: ['./new-campaign-screen.component.scss']
})
export class NewCampaignScreenComponent implements OnInit {

    contentOptions = {
    createBtn: 'Create Campaign',
    cancleBtn: 'Cancel',
    tab: ['New Package'],
    onCreateClicked: this.createCampaign.bind(this),
    onCancleClicked: this.goBack.bind(this),
  };

  activeTab : any;
  tabs = ['Devices','Packages'];
  packageDetails=[];
  deviceOptions = [
    {
      device : "Devices"
    },
    {
      device : "Device Groups"
    }
  ];
  selectedConnectionStatus : any;
  selectedFaultsStatus : any;
  selectedOperationalStatus : any;
  searchModel: string;
  mapEnabled = false;
  packageDataSource = new MatTableDataSource<any>();

  constructor(private packageVersionResourceService : PackageVersionResourceService) { }

  ngOnInit(): void {
    this.getAllPackages()
  }

  createCampaign(){

  }

goBack(){}

selectedTab(tab) { this.activeTab = tab; }

getAllPackages(){
  this.packageVersionResourceService.getPackageVersionBySearchCriteriaUsingPOST({filter_criteria:"{\"content_type\":\"CONFIG\"}"} as any).subscribe((x:any)=>{
    console.log("package data",x);
    this.packageDetails = x.content;
    this.packageDataSource.data = this.packageDetails.map((x:any)=>{
          return {"NAME" : x.filename, "TARGET DEVICE TYPE":x.targetType, "EFFECTIVE DATE" : new Date(x.activationTime).toLocaleDateString('en-us', { year:"numeric", month:"short", day:"numeric"}), "CREATED BY" : x.createdBy}

    })
  })
}

afterSelectingDevice(event){
  console.log("device selected",event)
}
  updateSearchModel($event: string) {}

  onGoClicked(){}

  onMapClicked(){}
}
