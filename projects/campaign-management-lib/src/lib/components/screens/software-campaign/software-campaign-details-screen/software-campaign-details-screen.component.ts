import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { CampaignRequestResourceService, DeviceUpdateResourceService, ManifestVersionResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
declare var bigInt;

@Component({
  selector: 'lib-soft-campaign-details-screen',
  templateUrl: './software-campaign-details-screen.component.html',
  styleUrls: ['../../common5.scss']
})
export class SoftwareCampaignDetailsScreenComponent implements OnInit {
  constructor(private manifestVersionResourceService: ManifestVersionResourceService, private router: Router, private activatedRoute: ActivatedRoute, private deviceUpdateResourceService: DeviceUpdateResourceService, private campaignResourceService: CampaignRequestResourceService, private intercom: IntercomService) { }

  campaignDetails = [];

  campaignDevices = [];
  mainContentOptions = {
    createBtn: 'New Campaign',
    tabs: ['Campaign Details'],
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
  breadcrumb = "Software Campaign Management > Campaign Details";
  packageDetails: any;
  inprogressDevices: number = 0;
  failedDevices: number = 0;

  ngOnInit(): void {
    this.intercom.setSelectedModule("software-mgmt")

    this.id = this.activatedRoute.snapshot.paramMap.get('id');
    // this.getCampaignDevices(this.id);
    this.selectedCustomer = this.intercom.getPersist('selectedCustomer');
    //this.getAllCampaigns();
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
    this.router.navigateByUrl("/screens/campaign-management/software-new-campaign");

  }

  afterTabSelected(label) {
    this.activeSlide = label;
    if (label === 'Campaign Devices') {
      //this.breadcrumb = "Configuration Tables Campaign Management > Campaign > Campaign Devices"
    } else {
      //this.breadcrumb = "Configuration Tables Campaign Management > Campaign > Configuration Tables"

    }
  }

  campaignDeviceRowClicked(event) {
    this.getCampaignDevices(event.element.data.id);
  }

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
          return { data: { id: x.campaignId }, 'NAME': x?.title === undefined ? 'NA' : x.title, 'DESCRIPTION': x?.description === undefined ? 'NA' : x?.description, 'TARGET DEVICE TYPE': x.targetType, 'DEVICE COUNT': x.count, 'IN PROGRESS': this.inprogressDevices, 'FAILED': this.failedDevices, 'CAMPAIGN STATUS': x.status, 'CREATED BY': x.createdBy, 'DATE': new Date(x.activationTime).toLocaleTimeString('en-US', { year: "numeric", month: "short", day: "numeric" }), children: [] };
        });

        this.configTableDataSource.data = this.campaignDetails.map(x => {
          return { data: { id: x.campaignId }, 'NAME': x?.title === undefined ? 'NA' : x.title, 'DESCRIPTION': x?.description === undefined ? 'NA' : x?.description, 'TARGET DEVICE TYPE': x.targetType, 'DEVICE COUNT': x.count, 'IN PROGRESS': this.inprogressDevices, 'FAILED': this.failedDevices, 'CAMPAIGN STATUS': x.status, 'CREATED BY': x.createdBy, 'DATE': new Date(x.activationTime).toLocaleTimeString('en-US', { year: "numeric", month: "short", day: "numeric" }), children: [] };
        });

        this.campaignDataSource.data = [...this.campaignDataSource.data];
        this.getCampaignDevices(this.id);
        this.getConfigPackageVersionsByManifest(this.campaignDetails[0]?.manifestVersionId)
        this.getPackageDetailsByManifestId(this.campaignDetails[0]?.manifestVersionId)
      });
  }
  getCampaignDevices(id) {
    id = "" + bigInt(parseInt(id)).value;
    this.deviceUpdateResourceService.getDeviceCampaignsByCampaignIdUsingGET(id).subscribe((y: any) => {
      this.campaignDevices = y;
  
      console.log('campaignDevices:', this.campaignDevices); // Log the campaignDevices array
  
      this.campaignDataSource.data.forEach((x: any) => {
        x.children = this.campaignDevices.map((device: any) => {
          console.log("x",x);
          console.log("device",device);
          const fileUrl = device.fileUrl ? device.fileUrl : '';
         // const fileName = fileUrl.split('/').pop();
          console.log("hee",fileUrl.split('/').pop());
          const fileNameWithExtension = fileUrl ? fileUrl.split('/').pop().split('?')[0] : '';
          const fileName = fileNameWithExtension ? fileNameWithExtension.split('.').slice(0, -1).join('.') : '';
          return {
            'DEVICE ID': device.srNo,
            'UPDATE STATUS': device.updateStatus,
            'TIMESTAMP': new Date(device.statusOn).toLocaleTimeString('en-US', { year: "numeric", month: "short", day: "numeric" }),
            'FILE NAME': fileUrl, // Assign the complete file URL to 'FILE NAME'
            'DOWNLOAD': device.fileUrl ? device.securityData : ''
          };
        });
      });
  
      this.campaignDataSource.data = [...this.campaignDataSource.data];
  
      console.log("campaign devices", this.campaignDevices);
    });
  }
  
  
  downloadPackage(element: any) {
    console.log('Download clicked!');
    console.log('element:', element);
    
    const fileUrl = element['FILE NAME'];
    const securityData = element['DOWNLOAD'];
  
    console.log('fileUrl:', fileUrl);
    console.log('securityData:', securityData);
  
    const downloadUrl = fileUrl + '?' + securityData;
    console.log('downloadUrl:', downloadUrl);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = fileUrl.split('/').pop();
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
  
  
  afterPageSelected(page: any) {
    this.CURR_PAGE = page;
  }

  onPrevClick() {
    this.router.navigateByUrl('/screens/campaign-management/software-list');
  }

  getConfigPackageVersionsByManifest(manifestVersionId: number) {
    this.manifestVersionResourceService.getAllContentVersionByManifestVersionIdUsingGET(manifestVersionId).subscribe((y: any) => {
      console.log("manifest version by id", y);
      let configData = y.content
      this.configTableDataSource.data.forEach(x => {
        x.children = configData.map((x: any) => {
          return { 'TABLE FILE NAME': x.fileName, 'VERSION NUMBER': x.version };
        });
      });
      this.configTableDataSource.data = [...this.configTableDataSource.data];
    })
  }

  getPackageDetailsByManifestId(id) {
    this.manifestVersionResourceService.getAllPackagesInManifestUsingGET(id).subscribe((x: any) => {
      console.log("package version details by manifest id", x);
      this.packageDetails = x[0];
    })
  }

}
