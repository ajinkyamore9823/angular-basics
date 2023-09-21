import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { BatchDetailResourceService, CampaignRequestResourceService, DeviceUpdateResourceService, ManifestVersionResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { ConfigTableComponent } from '../../../shared/config-table/config-table.component';
declare var bigInt;

@Component({
  selector: 'lib-soft-campaign-details-screen',
  templateUrl: './software-campaign-details-screen.component.html',
  styleUrls: ['../../common5.scss']
})
export class SoftwareCampaignDetailsScreenComponent implements OnInit {
  secondConfigTableDataSource: any;
  constructor(private manifestVersionResourceService: ManifestVersionResourceService,
    private router: Router, private activatedRoute: ActivatedRoute,
    private batchDetailsService: BatchDetailResourceService,
    private deviceUpdateResourceService: DeviceUpdateResourceService,
    private campaignResourceService: CampaignRequestResourceService,
    private intercom: IntercomService) {
    this.secondConfigTableDataSource = new MatTableDataSource<any>([]); // Initialize with an empty array
  }
  displayedColumnsSecondTable: string[] = ['NAME', 'BATCH NUMBER', 'DEVICE COUNT', 'BATCH STATUS', 'PLAY'];

  campaignDetails = [];
  secondPackageDetails: any;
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
  batchDetailId: any;  // You can adjust the type as needed
  campaignId: any;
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
    console.log('SoftwareCampaignDetailsScreenComponent - ngOnInit');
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
    console.log("hi preeti ", event);
    this.getSecondChildData(event.element.data.id);

  }

  BatchRowClickedd(batchDetailId, campaignId) {
  
    console.log("BatchDetailId from getSecondChildData:", batchDetailId);
    console.log("CampaignId from getSecondChildData:", campaignId);
  

    // Call getCampaignDevices with batchDetailId and campaignId
    this.getCampaignDevices(this.batchDetailId, this.campaignId);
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
        console.log('get all campaign data&&&', x, this.campaignDetails, typeof (this.id));


        this.campaignDataSource.data = this.campaignDetails.map(x => {
          return {
            data: { id: x.campaignId },
            'NAME': x?.title === undefined ? 'NA' : x.title,
            'DESCRIPTION': x?.description === undefined ? 'NA' : x?.description,
            'TARGET DEVICE TYPE': x.targetType,
            'DEVICE COUNT': x.deviceCount,
            'IN PROGRESS': 1,
            'FAILED': this.failedDevices,
            'CAMPAIGN STATUS': x.status,
            'CREATED BY': x.createdBy,
            'DATE': new Date(x.activationTime).toLocaleTimeString('en-US', {
              year: "numeric",
              month: "short",
              day: "numeric"
            }),
            'ORCHESTRATION TYPE': x.orchestrationType,  // Add the new column here
            children: []
          };
        });
        this.configTableDataSource.data = this.campaignDetails.map(x => {
          return {
            data: { id: x.campaignId },
            'NAME': x?.title === undefined ? 'NA' : x.title,
            'DESCRIPTION': x?.description === undefined ? 'NA' : x?.description,
            'TARGET DEVICE TYPE': x.targetType,
            'DEVICE COUNT': x.deviceCount,
            'IN PROGRESS': 1,
            'FAILED': this.failedDevices,
            'CAMPAIGN STATUS': x.status,
            'CREATED BY': x.createdBy,
            'DATE': new Date(x.activationTime).toLocaleTimeString('en-US', {
              year: "numeric",
              month: "short",
              day: "numeric"
            }),
            'ORCHESTRATION TYPE': x.orchestrationType,  // Add the new column here
            children: []
          };
        });


        this.campaignDataSource.data = [...this.campaignDataSource.data];
        //this.getCampaignDevices(this.batchDetailId, this.campaignId);
        this.getSecondChildData(this.id);
        this.getConfigPackageVersionsByManifest(this.campaignDetails[0]?.manifestVersionId)
        this.getPackageDetailsByManifestId(this.campaignDetails[0]?.manifestVersionId)
      });
  }

  getCampaignDevices(batchDetailId, campaignId) {
    console.log('batchDetailIddd in getcampaign device:', batchDetailId);
console.log('campaignIdddd in getcampaign device:', campaignId);
    console.log("oyeeee")

    this.campaignId = "" + bigInt(parseInt(this.campaignId)).value;
    this.batchDetailId = "" + bigInt(parseInt(this.batchDetailId)).value;
    // Parse them back to numbers here
    const batchDetailIdNum = parseInt(this.batchDetailId);
    const campaignIdNum = parseInt(this.campaignId);

    if (!isNaN(batchDetailIdNum) && !isNaN(campaignIdNum)) {
      batchDetailId = "" + bigInt(batchDetailIdNum).value;
      campaignId = "" + bigInt(campaignIdNum).value;

     

      this.deviceUpdateResourceService.getDeviceUpdatesByCampaignIdAndBatchIdUsingGET(
        batchDetailIdNum,
        campaignIdNum
      ).subscribe((y: any) => {
        this.campaignDevices = y;

        console.log('campaignDevices:', this.campaignDevices);

        this.campaignDataSource.data.forEach((x: any) => {
          x.children = this.campaignDevices.map((device: any) => {
            console.log("x", x);
            console.log("device", device);
            const fileUrl = device.fileUrl;
            const securityData = device.securityData;
            const fileNameWithExtension = fileUrl ? fileUrl.split('/').pop().split('?')[0] : null;
            const fileName = fileNameWithExtension ? fileNameWithExtension.split('.').slice(0, -1).join('.') : null;

            return {
              'DEVICE ID': device.srNo,
              'UPDATE STATUS': device.updateStatus,
              'TIMESTAMP': new Date(device.statusOn).toLocaleTimeString('en-US', { year: "numeric", month: "short", day: "numeric" }),
              'FILE NAME': fileName,
              'DOWNLOAD': fileUrl + '?' + securityData
            };
          });
        });

        this.campaignDataSource.data = [...this.campaignDataSource.data];

        console.log("campaign devices", this.campaignDevices);
      });
    } else {
      // Handle the case where batchDetailId or campaignId is not a valid number.
      console.error('Invalid batchDetailId or campaignId');
    }
  }


  getSecondChildData(id) {

    id = "" + bigInt(parseInt(id)).value;

    // Use the batchDetailsService to fetch batch details based on the campaignIdNumber
    this.batchDetailsService.getBatchDetailsByCampaignIdUsingGET(id).subscribe(
      (batchDetails: any[]) => {

        this.campaignDataSource.data.forEach((x: any) => {
          x.children2 = batchDetails.map((item: any) => {
            return {
              'NAME': item.batchName,
              'BATCH NUMBER': item.batchNo,
              'DEVICE COUNT': item.deviceCount,
              'BATCH STATUS': item.status,
              'ACTION': '\u25B6'
            };
            
          });
        });

        this.campaignDataSource.data = [...this.campaignDataSource.data];

        console.log("Second child data:", batchDetails);
        batchDetails.forEach((item: any) => {
          console.log("campaignIds of all devices:", this.campaignId);
          console.log("batches id of devices ", this.batchDetailId);
         
      });
      }
  );
}
  downloadPackage(element: any) {

    const downloadUrl = element['DOWNLOAD'];
    const link = document.createElement('a');
    link.href = downloadUrl;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }


  playButtonClick(innerElement: any) {
    // Handle the logic when the "Play" button is clicked for a specific element
    console.log('Play button clicked for:', innerElement);
    // Implement any desired functionality here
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