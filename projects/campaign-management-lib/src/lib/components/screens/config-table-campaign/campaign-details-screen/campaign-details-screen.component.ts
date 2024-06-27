import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { CampaignRequestResourceService, DeviceUpdateResourceService, ManifestVersionResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';

declare var bigInt;

@Component({
  selector: 'lib-campaign-details-screen',
  templateUrl: './campaign-details-screen.component.html',
  styleUrls: ['../../common5.scss', 'campaign-details-screen.component.scss']
})
export class CampaignDetailsScreenComponent implements OnInit {

  constructor(private manifestVersionResourceService: ManifestVersionResourceService,
     private router: Router, private activatedRoute: ActivatedRoute, 
     private deviceUpdateResourceService: DeviceUpdateResourceService, 
     private campaignResourceService: CampaignRequestResourceService, 
     private intercom: IntercomService) { }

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
  configTableDataSource = new MatTableDataSource<any>();
  breadcrumb = "Configuration Tables Campaign Management > Campaign > Campaign Devices";
  packageDetails: any;
  inprogressDevices: number = 0;
  failedDevices: number = 0;

  /*
    // jscpd:ignore-start
  */
  ngOnInit(): void {
    this.intercom.setSelectedModule("campaign-mgmt")

    this.id = this.activatedRoute.snapshot.paramMap.get('id');
    //this.id = "" + bigInt(parseInt(this.id)).value;
    // this.getCampaignDevices(this.id);
    this.selectedCustomer = this.intercom.getPersist('selectedCustomer');
    this.getAllCampaigns();
    this.activeSlide = this.mainContentOptions.tabs[0];
    this.deviceUpdateResourceService.getDeviceSummaryByCampaignIdUsingGET("" + bigInt(parseInt(this.id)).value as any).subscribe(data => {
      console.log("summarydata: : ", data);
      this.getAllCampaigns();
      let manifestDownloaded = data.countByStatus.find(data => data.status === "MANIFEST_DOWNLOADED");
      let updateAvailable = data.countByStatus.find(data => data.status === "UPDATE_AVAILABLE");
      let updateFailed = data.countByStatus.find(data => data.status === "UPDATE_FAILED");
      if (manifestDownloaded?.deviceCount !== undefined) {
        this.inprogressDevices += manifestDownloaded?.deviceCount;
      }
      if (updateAvailable?.deviceCount !== undefined) {
        this.inprogressDevices += updateAvailable?.deviceCount;
      }
      if (updateFailed?.deviceCount !== undefined) {
        this.failedDevices += updateFailed?.deviceCount;
      } else {
        this.failedDevices = 0;
      }
      console.log("In-progress o1 ", manifestDownloaded?.deviceCount)
      console.log("updateAvailable o1", updateAvailable?.deviceCount)
      console.log("updateFailed o1", updateFailed?.deviceCount)
    })
  }

  onNewCampaignClicked() {

  }
  /*
    // jscpd:ignore-end
  */

  afterTabSelected(label) {
    this.activeSlide = label;
    if (label === 'Campaign Devices') {
      this.breadcrumb = "Configuration Tables Campaign Management > Campaign > Campaign Devices"
    } else {
      this.breadcrumb = "Configuration Tables Campaign Management > Campaign > Configuration Tables"

    }
  }

  campaignDeviceRowClicked(event) {
    this.getCampaignDevices(event.element.data.id);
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
        filterCriteria: `{\"customer_id\":${customerId}}`
      } as any, 0, 1000).subscribe((x: any) => {
        x.sort((a: any, b: any) => b.createdOn.localeCompare(a.createdOn));
        this.campaignDetails = x.filter((y: any) => {
          if (y.campaignId === parseInt(this.id)) {
            return x;
          }
        });
        console.log('get all campaign data', x, this.campaignDetails, typeof (this.id));


        this.campaignDataSource.data = this.campaignDetails.map(x => {
          return {
            data: { id: x.campaignId },
            'NAME': x.title,
            'DESCRIPTION': x?.description === undefined ? 'NA' : x?.description,
            'TARGET DEVICE TYPE': x.targetType,
            'DEVICE COUNT': x.count,
            'IN PROGRESS': this.inprogressDevices,
            'FAILED': this.failedDevices,
            'CAMPAIGN STATUS': x.status,
            'CREATED BY': x.createdBy,
            'DATE': new Date(x.activationTime).toLocaleTimeString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric'
            }),
           
            children: []
          };
        });

        this.configTableDataSource.data = this.campaignDetails.map(x => {
          return {
            data: { id: x.campaignId },
            'NAME': x.title,
            'DESCRIPTION': x?.description === undefined ? 'NA' : x?.description,
            'TARGET DEVICE TYPE': x.targetType,
            'DEVICE COUNT': x.count,
            'IN PROGRESS': this.inprogressDevices,
            'FAILED': this.failedDevices,
            'CAMPAIGN STATUS': x.status,
            'CREATED BY': x.createdBy,
            'DATE': new Date(x.activationTime).toLocaleTimeString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric'
            }),
           
            children: []
          };
        });

        this.campaignDataSource.data = [...this.campaignDataSource.data];
        this.getCampaignDevices(this.id);
        this.getConfigPackageVersionsByManifest(this.campaignDetails[0]?.manifestVersionId)
        this.getPackageDetailsByManifestId(this.campaignDetails[0]?.manifestVersionId)
      });
  }
  /*
     // jscpd:ignore-end
   */

  getCampaignDevices(id) {
    id = "" + bigInt(parseInt(id)).value;
    this.deviceUpdateResourceService.getDeviceCampaignsByCampaignIdUsingGET(id).subscribe((y: any) => {
      this.campaignDevices = y;
      if (this.campaignDevices.length) {
        this.campaignDataSource.data.forEach(x => {
          x.children = this.campaignDevices.map((x: any) => {
            return { 'DEVICE ID': x.srNo, 'UPDATE STATUS': x.updateStatus, 'TIMESTAMP': new Date(x.statusOn).toLocaleTimeString('en-US', { year: "numeric", month: "short", day: "numeric" }) };
          });
        });

        this.campaignDataSource.data = [...this.campaignDataSource.data];

        console.log("campaign devices", this.campaignDevices);
      }
    }, (err: any) => {
      console.log("failed to get campaign devices")
    });
  }

  afterPageSelected(page: any) {
    this.CURR_PAGE = page;
  }

   /*
    // jscpd:ignore-start
 */
  onPrevClick() {
    this.router.navigateByUrl('/screens/campaign-management/list');
  }

  getConfigPackageVersionsByManifest(manifestVersionId: number) {
    this.manifestVersionResourceService.getAllContentVersionByManifestVersionIdUsingGET(manifestVersionId).subscribe((y: any) => {
      console.log("manifest version by id", y);
      let configData = y.content
      this.configTableDataSource.data.forEach(x => {
        x.children = configData.map((z: any) => {
          return { 'TABLE FILE NAME': z.fileName, 'VERSION NUMBER': z.version };
        });
      });
      // console.log("this.configTableDataSource.data",this.configTableDataSource.data);
      this.configTableDataSource.data = [...this.configTableDataSource.data];
    })
  }
  /*
    // jscpd:ignore-end
  */

  getPackageDetailsByManifestId(id) {
    this.manifestVersionResourceService.getAllPackagesInManifestUsingGET(id).subscribe((x: any) => {
      console.log("package version details by manifest id", x);
      this.packageDetails = x[0];
    })
  }

}
