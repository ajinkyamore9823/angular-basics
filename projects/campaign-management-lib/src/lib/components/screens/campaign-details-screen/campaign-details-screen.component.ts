import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { CampaignRequestResourceService , DeviceUpdateResourceService} from 'api-lib';
import { IntercomService } from 'common-lib';

@Component({
  selector: 'lib-campaign-details-screen',
  templateUrl: './campaign-details-screen.component.html',
  styleUrls: ['./campaign-details-screen.component.scss']
})
export class CampaignDetailsScreenComponent implements OnInit {

  constructor(private router: Router, private activatedRoute: ActivatedRoute, private deviceUpdateResourceService: DeviceUpdateResourceService, private campaignResourceService: CampaignRequestResourceService, private intercom: IntercomService) { }

campaignDetails = [];

campaignDevices = [];
  mainContentOptions = {
    // createBtn: 'New Campaign',
    tabs: ['Campaign Devices', 'Configuration Tables'],
    onCreateClicked: this.onNewCampaignClicked.bind(this),
    // onEditClicked: this.onEditClicked.bind(this),
    afterTabSelected: this.afterTabSelected.bind(this),
  };
  selectedCustomer: any;
  activeSlide: any;
  id: any;
  PAGES = 1;
  PER_PAGE = 5;
   CURR_PAGE = 1;
  campaignDataSource = new MatTableDataSource<any>();

  ngOnInit(): void {
        this.id = this.activatedRoute.snapshot.paramMap.get('id');
       // this.getCampaignDevices(this.id);
        this.selectedCustomer = this.intercom.getPersist('selectedCustomer');
        this.getAllCampaigns();
        this.activeSlide = this.mainContentOptions.tabs[0];

  }

  onNewCampaignClicked() {

  }

    afterTabSelected(label) {
    this.activeSlide = label;
  }

  campaignDeviceRowClicked(event) {
   this.getCampaignDevices(event.element.data.id);

//     this.campaignDataSource.data.forEach(x => {
//          if(x.data['id'] === event.element.data.id){
//               console.log("filter>>>>>>>>>>",x.data['id'],event.element.data.id)

//         x.children = this.campaignDevices.map((x:any)=>{
//           return  {"DEVICE ID" : x.deviceId , "UPDATE STATUS" : x.updateStatus, "TIMESTAMP" : x.activationTime}
//         });
//       }
//     });

// this.campaignDataSource.data = [...this.campaignDataSource.data]

//     console.log("datasource",this.campaignDataSource.data)
  }

getAllCampaigns() {
    let customerId;
    if (this.selectedCustomer.customerId) {
customerId = this.selectedCustomer.customerId;
  }
    this.campaignResourceService.getAllCampaignReqWithFilterUsingPOST(
 {
  filterCriteria: `{\"customer_id\":${customerId}}`
} as any,1,100).subscribe((x:any)=>{
    this.campaignDetails = x.filter((y:any)=>{
      if(y.campaignId === parseInt(this.id)){
        return x;
      }
    });
    console.log('get all campaign data', x, this.campaignDetails, typeof(this.id));


    this.campaignDataSource.data = this.campaignDetails.map(x => {
    return {data : {id : x.campaignId},'NAME' : x.title,'DESCRIPTION' :  'NA', 'TARGET DEVICE TYPE': x.targetType, 'DEVICE COUNT' : x.count, 'CAMPAIGN STATUS' : x.status, 'CREATED BY' : x.createdBy, 'DATE' : new Date(x.createdOn).toLocaleDateString('en-us', { year:'numeric', month:'short', day:'numeric'}), children : []};
  });
    this.campaignDataSource.data = [...this.campaignDataSource.data];
    this.getCampaignDevices(this.id)
  });
}

getCampaignDevices(id) {
  this.deviceUpdateResourceService.getDeviceCampaignsByCampaignIdUsingGET(id).subscribe((y: any) => {
         this.campaignDevices = y;
  
    this.campaignDataSource.data.forEach(x => {
              x.children = this.campaignDevices.map((x: any) => {
          return  {'DEVICE ID' : x.deviceId , 'UPDATE STATUS' : x.updateStatus, 'TIMESTAMP' : x.activationTime};
        });

    });

      this.campaignDataSource.data = [...this.campaignDataSource.data];

      console.log('datasource', this.campaignDataSource.data);
});
}

  afterPageSelected(page: any) {
    this.CURR_PAGE = page;
  }

  onPrevClick() {
    this.router.navigateByUrl('/screens/campaign-management/list');
  }

}
