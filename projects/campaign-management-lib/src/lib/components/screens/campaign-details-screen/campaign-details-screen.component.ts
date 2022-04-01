import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { CampaignRequestResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';

@Component({
  selector: 'lib-campaign-details-screen',
  templateUrl: './campaign-details-screen.component.html',
  styleUrls: ['./campaign-details-screen.component.scss']
})
export class CampaignDetailsScreenComponent implements OnInit {

  constructor(private campaignResourceService: CampaignRequestResourceService, private intercom: IntercomService) { }
  dataSource = new MatTableDataSource<any>();

campaignDetails = [
  {
    'requestId': 7568259145454715000,
    'campaignId': 7568259164412969000,
    'targetType': 'BUS_VALIDATOR',
    'manifestId': 2,
    'target': 'DEVICE',
    'activationTime': null,
    'campaignType': 'CRITERIA_BASED',
    'createdBy': 'admin',
    'createdOn': '2022-02-23T13:14:58.967682Z',
    'active': false,
    'statusOn': '2022-02-23T13:14:39.080Z',
    'customerId': 1,
    'title': 'Device group 1',
    'status': 'STARTED',
    'count': 4
  },
  {
    'requestId': 7568259977168421000,
    'campaignId': 7568259979013915000,
    'targetType': 'BUS_VALIDATOR',
    'manifestId': 2,
    'target': 'DEVICE',
    'activationTime': null,
    'campaignType': 'CRITERIA_BASED',
    'createdBy': 'admin',
    'createdOn': '2022-02-23T13:15:23.754016Z',
    'active': false,
    'statusOn': '2022-02-23T13:14:39.080Z',
    'customerId': 1,
    'title': 'Device group 1',
    'status': 'STARTED',
    'count': 0
  },
  {
    'requestId': 7568261606001213000,
    'campaignId': 7568261610195517000,
    'targetType': 'BUS_VALIDATOR',
    'manifestId': 2,
    'target': 'DEVICE',
    'activationTime': null,
    'campaignType': 'CRITERIA_BASED',
    'createdBy': 'admin',
    'createdOn': '2022-02-23T13:16:12.297129Z',
    'active': false,
    'statusOn': '2022-02-23T13:14:39.080Z',
    'customerId': 1,
    'title': 'Device group 1',
    'status': 'STARTED',
    'count': 0
  },
  {
    'requestId': 7568264644220813000,
    'campaignId': 7568264647341375000,
    'targetType': 'BUS_VALIDATOR',
    'manifestId': 2,
    'target': 'DEVICE',
    'activationTime': null,
    'campaignType': 'CRITERIA_BASED',
    'createdBy': 'admin',
    'createdOn': '2022-02-23T13:17:42.843288Z',
    'active': false,
    'statusOn': '2022-02-23T13:14:39.080Z',
    'customerId': 1,
    'title': 'Device group 1',
    'status': 'STARTED',
    'count': 0
  }
];

campaignDevices = [
  {
    'activationTime': '2022-03-29T07:31:40.352Z',
    'activeUpdate': true,
    'campaignId': 0,
    'deviceId': 0,
    'deviceUpdateId': 'string',
    'expiryOn': '2022-03-29T07:31:40.352Z',
    'iotDeviceId': 'string',
    'logicalDeviceId': 'string',
    'manifestId': 0,
    'manifestTemplateId': 0,
    'scheduled': true,
    'srNo': 'string',
    'startOn': '2022-03-29T07:31:40.352Z',
    'statusOn': '2022-03-29T07:31:40.352Z',
    'updateProcessed': true,
    'updateStatus': 'UPDATE_AVAILABLE',
    'version': 'string'
  }
];

  mainContentOptions = {
    createBtn: 'New Campaign',
    tabs: ['Campaign Devices', 'Configuration Tables'],
    onCreateClicked: this.onNewCampaignClicked.bind(this),
    // onEditClicked: this.onEditClicked.bind(this),
    afterTabSelected: this.afterTabSelected.bind(this),
  };
  selectedCustomer: any;
  activeSlide: any;

  ngOnInit(): void {
        this.selectedCustomer = this.intercom.getPersist('selectedCustomer');
        this.getAllCampaigns();
        this.activeSlide = this.mainContentOptions.tabs[0];
        this.dataSource.data = this.campaignDetails.map(x => {
    return {data : {id : x.campaignId},'NAME' : x.title, 'TARGET DEVICE TYPE': x.targetType, 'DEVICE COUNT' : x.count, 'CAMPAIGN STATUS' : x.status, 'CREATED BY' : x.createdBy, 'DATE' : new Date(x.createdOn).toLocaleDateString('en-us', { year:'numeric', month:'short', day:'numeric'}), children: []};
  });
  }

  onNewCampaignClicked() {

  }

    afterTabSelected(label) {
    this.activeSlide = label;
  }

  campaignDeviceRowClicked(event) {
    this.dataSource.data.forEach(x => {
         if (x.data.id === event.element.data.id) {
              console.log('filter>>>>>>>>>>', x.data.id, event.element.data.id);

              x.children = this.campaignDevices.map((x: any) => {
          return  {'DEVICE ID' : x.deviceId , 'UPDATE STATUS' : x.updateStatus, 'TIMESTAMP' : x.activationTime};
        });
      }
    });

    this.dataSource.data = [...this.dataSource.data];

    console.log('datasource', this.dataSource.data);
  }

getAllCampaigns() {
  let customerId;
  if (this.selectedCustomer.customerId) {
customerId = this.selectedCustomer.customerId;
  }
  this.campaignResourceService.getAllCampaignReqWithFilterUsingPOST(
 {
  filterCriteria: `{\"customer_id\":${customerId}}`
}).subscribe((x: any) => {
    console.log('get all campaign data', x);
  });
}

}
