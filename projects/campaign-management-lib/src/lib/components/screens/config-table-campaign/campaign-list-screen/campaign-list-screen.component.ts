import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { CampaignRequestResourceService, PackageVersionResourceService } from 'api-lib';
import { ControlStyle } from 'azure-maps-control';
import { IntercomService, UserAuthority } from 'common-lib';
import { PaginationComponent } from 'common-lib';
import { Subscription } from "rxjs";
@Component({
  selector: 'lib-campaign-list-screen',
  templateUrl: './campaign-list-screen.component.html',
  styleUrls: ['./campaign-list-screen.component.scss']
})
export class CampaignListScreenComponent implements OnInit, OnDestroy {
  selectedCustomerSubscription: Subscription;
  selectedCustomerId;
  constructor(private router: Router, 
    private packageVersionResourceService: PackageVersionResourceService,
     private campaignResourceService: CampaignRequestResourceService, 
     private intercom: IntercomService) { }
  packageDataSource = new MatTableDataSource<any>();
  campaignDataSource = new MatTableDataSource<any>();
  filteredPackageDataSource: any;
  filteredCampaignDataSource: any;
  campaignDetails = [];
  packageDetails = [];

  /*
    // jscpd:ignore-start
  */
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

  breadcrumb = "Configuration Tables Campaign Management > Packages"
 /*
    // jscpd:ignore-end
  */
 
  mainContentOptions = {
    createBtn: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.NEW_CAMPAIGN',
    tabs: ['Campaign'],
    onCreateClicked: this.onNewCampaignClicked.bind(this),
    //onEditClicked: this.onEditClicked.bind(this),
    afterTabSelected: this.afterTabSelected.bind(this),
    permissions:[UserAuthority.CAMPAIGNS.CREATE_CAMPAIGN],
  };
  selectedCustomer: any;
  activeSlide: any;
  PAGES = 1;
  PER_PAGE = 10;
  CURR_PAGE = 1;
  packageSearchModel: string;
  campaignSearchModel: string;

  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }

  ngOnInit(): void {
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data.customerId
    });
    this.selectedCustomer = this.intercom.getPersist('selectedCustomer');
    //this.getAllPackages();
    this.getAllCampaigns();
    this.activeSlide = this.mainContentOptions.tabs[0];
    this.breadcrumb = "Configuration Tables Campaign Management > Campaign"
    this.intercom.setSelectedModule("campaign-mgmt")
  }

  onNewCampaignClicked() {
    this.router.navigateByUrl("/screens/campaign-management/new-campaign");
  }

  afterTabSelected(label) {
    this.activeSlide = label;
    if (this.activeSlide === "Campaign") {
      this.getAllCampaigns();
      this.breadcrumb = "Configuration Tables Campaign Management > Campaign"
    } else {
      this.breadcrumb = "Configuration Tables Campaign Management > Campaign"

    }
    this.campaignDataSource.data = [...this.campaignDataSource.data];
    //this.packageDataSource.data = [...this.packageDataSource.data]

  }

  campaignRowClicked(event) {
    console.log("campaignRowClicked", event)


    this.campaignDataSource.data = [...this.campaignDataSource.data]

    console.log("datasource", this.campaignDataSource.data);
    this.router.navigateByUrl(`/screens/campaign-management/details/${event.element.data.id}`);

  }

  /*
    // jscpd:ignore-start
  */
  getAllCampaigns() {
    let customerId;
    if (this.selectedCustomer.customerId) {
      customerId = this.selectedCustomer.customerId;
    }
    this.campaignResourceService.getAllCampaignReqWithFilterUsingPOST(
      {
        filterCriteria: `{\"$and\":[{\"customer_id\":${customerId}},{\"\content_type":\"CONFIG\"}]}`
      } as any, 0, 1000).subscribe((x: any) => {
        console.log("get all campaign data", x);

        x.sort((a: any, b: any) => b.createdOn.localeCompare(a.createdOn));
        this.campaignDataSource.data = x.map(x => {
          return { data: { id: x.campaignId }, "NAME": x.title, "DESCRIPTION": (x.description === null || x.description === undefined) ? 'NA' : x.description, "TARGET DEVICE TYPE": x.targetType, "DEVICE COUNT": x.count, "CAMPAIGN STATUS": x.status, "CREATED BY": x.createdBy, "DATE": new Date(x.createdOn).toLocaleTimeString('en-US', { year: "numeric", month: "short", day: "numeric" }) }
        });
        this.campaignDetails = this.campaignDataSource.data;

        this.campaignDataSource.data = PaginationComponent.processPages(this.campaignDataSource.data, this.PAGES, this.PER_PAGE)
        this.PAGES = this.campaignDataSource.data.length;

        this.campaignDataSource.data = [...this.campaignDataSource.data]
      })
  }
   /*
      // jscpd:ignore-end
  */

  getAllPackages() {
    this.packageVersionResourceService.getPackageVersionBySearchCriteriaUsingPOST({ filter_criteria: "{\"content_type\":\"CONFIG\"}" } as any, this.selectedCustomerId, null, null, 0, 1000).subscribe((x: any) => {
      console.log("package data", x);
      x.content.sort((a, b) => b.updatedOn.localeCompare(a.updatedOn));
      this.packageDataSource.data = x.content.map((x: any) => {
        return { "NAME": x.filename, "TARGET DEVICE TYPE": x.targetType, "EFFECTIVE DATE": new Date(x.activationTime).toLocaleTimeString('en-us', { year: "numeric", month: "short", day: "numeric", timeZoneName: 'short' }), "CREATED BY": x.createdBy }
      })
      this.packageDetails = this.packageDataSource.data;
      this.packageDataSource.data = PaginationComponent.processPages(this.packageDataSource.data, this.PAGES, this.PER_PAGE)
      this.PAGES = this.packageDataSource.data.length;

      this.packageDataSource.data = [...this.packageDataSource.data]
    })
  }

  afterPageSelected(page: any) {
    this.CURR_PAGE = page;
  }

  updateSearchModel($event: string, type) {
    const text = $event.toLowerCase();
    if (text) {
      if (type === 'campaign') {
        this.filteredCampaignDataSource = this.campaignDetails.filter((x: any) => {
          if (x["NAME"].toLowerCase().includes(text)) {
            return x;
          }
        })
      } else if (type === 'package') {
        this.filteredPackageDataSource = this.packageDetails.filter((x: any) => {
          if (x["NAME"].toLowerCase().includes(text)) {
            return x;
          }
        })

        console.log("filteredPackageDataSource", this.filteredPackageDataSource)
      }
    } else {
      if (type === 'campaign') {
        this.filteredCampaignDataSource = undefined
      } else if (type === 'package') {
        this.filteredPackageDataSource = undefined
      }
      console.log("no text")
    }
  }
}
