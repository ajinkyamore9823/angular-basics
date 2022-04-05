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

campaignDevices = [
  {
    'version': 'v234',
    'deviceId': 5001,
    'activeUpdate': true,
    'manifestId': 152,
    'campaignId': 7662993566459625000,
    'startOn': null,
    'updateStatus': 'UPDATE_AVAILABLE',
    'statusOn': '2022-03-28T17:24:16.910618Z',
    'srNo': 'BusValidator01',
    'logicalDeviceId': 'ussanqnycncs101',
    'expiryOn': '2022-03-28T05:22:56.506Z',
    'manifestTemplateId': 153,
    'scheduled': null,
    'updateProcessed': false,
    'activationTime': null,
    'iotDeviceId': 'BusValidator01',
    'deviceUpdateId': 'e2825952-aebb-11ec-9152-23cda17fcd60'
  },
  {
    'version': 'v234',
    'deviceId': 5002,
    'activeUpdate': true,
    'manifestId': 152,
    'campaignId': 7662993566459625000,
    'startOn': null,
    'updateStatus': 'MANIFEST_DOWNLOADED',
    'statusOn': '2022-03-28T17:24:22.612081Z',
    'srNo': 'BusValidator02',
    'logicalDeviceId': 'ussanqnycncs102',
    'expiryOn': '2022-03-28T05:22:56.506Z',
    'manifestTemplateId': 153,
    'scheduled': null,
    'updateProcessed': true,
    'activationTime': null,
    'iotDeviceId': 'BusValidator02',
    'deviceUpdateId': 'e69ec188-aebb-11ec-9152-23cda17fcd60'
  }
];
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
  filter_criteria: `{\"customer_id\":${customerId}}`
}).subscribe((x: any) => {
    this.campaignDetails = x.filter((y: any) => {
      if (y.campaignId === parseInt(this.id)) {
        return x;
      }
    });
    console.log('get all campaign data', x, this.campaignDetails, typeof(this.id));


    this.campaignDataSource.data = this.campaignDetails.map(x => {
    return {data : {id : x.campaignId},'NAME' : x.title,'DESCRIPTION' :  'NA', 'TARGET DEVICE TYPE': x.targetType, 'DEVICE COUNT' : x.count, 'CAMPAIGN STATUS' : x.status, 'CREATED BY' : x.createdBy, 'DATE' : new Date(x.createdOn).toLocaleDateString('en-us', { year:'numeric', month:'short', day:'numeric'})};
  });
    this.campaignDataSource.data = [...this.campaignDataSource.data];
  });
}

getCampaignDevices(id) {
  this.deviceUpdateResourceService.getDeviceCampaignsByCampaignIdUsingGET(id).subscribe((y: any) => {
      this.campaignDataSource.data.forEach(x => {
         if (x.data.id === id) {
              console.log('filter>>>>>>>>>>', x.data.id, id);
              x.children = this.campaignDevices.map((x: any) => {
          return  {'DEVICE ID' : x.deviceId , 'UPDATE STATUS' : x.updateStatus, 'TIMESTAMP' : x.activationTime};
        });
      }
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
