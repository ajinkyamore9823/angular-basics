import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { CampaignRequestResourceService, DeviceUpdateResourceService, ManifestVersionResourceService } from 'api-lib';
import { IntercomService, UserAuthority } from 'common-lib';
declare var bigInt;

@Component({
  selector: 'lib-batch-campaign-details-screen',
  templateUrl: './batch-campaign-details-screen.component.html',
  styleUrls: ['./batch-campaign-details-screen.component.css']
})
export class BatchCampaignDetailsScreenComponent implements OnInit {

  secondConfigTableDataSource: any;
  constructor(private manifestVersionResourceService: ManifestVersionResourceService, 
    private router: Router, private activatedRoute: ActivatedRoute, 
    private deviceUpdateResourceService: DeviceUpdateResourceService,
     private campaignResourceService: CampaignRequestResourceService,
      private intercom: IntercomService) {
        this.secondConfigTableDataSource = new MatTableDataSource<any>([]); // Initialize with an empty array
       }
       displayedColumnsSecondTable: string[] = ['NAME', 'BATCH NUMBER', 'DEVICE COUNT', 'BATCH STATUS', 'PLAY BUTTON'];

  campaignDetails = [];
  secondPackageDetails: any; 
  campaignDevices = [];
  mainContentOptions = {
    createBtn: 'New Campaign',
    tabs: ['Campaign Details'],
    onCreateClicked: this.onNewCampaignClicked.bind(this),
    // onEditClicked: this.onEditClicked.bind(this),
    afterTabSelected: this.afterTabSelected.bind(this),
    permissions:[UserAuthority.CAMPAIGNS.CREATE_CAMPAIGN],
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
    //this.getCampaignDevices(event.element.data.id);
    this.getSecondChildData(event.element.data.id);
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
          return { data: { id: x.campaignId }, 'NAME': x?.title === undefined ? 'NA' : x.title, 'DESCRIPTION': x?.description === undefined ? 'NA' : x?.description, 'TARGET DEVICE TYPE': x.targetType, 'DEVICE COUNT': x.count, 'IN PROGRESS': this.inprogressDevices, 'FAILED': this.failedDevices, 'CAMPAIGN STATUS': x.status, 'CREATED BY': x.createdBy, 'DATE': new Date(x.activationTime).toLocaleTimeString('en-US', { year: "numeric", month: "short", day: "numeric" }), children: [] };
        });

        this.configTableDataSource.data = this.campaignDetails.map(x => {
          return { data: { id: x.campaignId }, 'NAME': x?.title === undefined ? 'NA' : x.title, 'DESCRIPTION': x?.description === undefined ? 'NA' : x?.description, 'TARGET DEVICE TYPE': x.targetType, 'DEVICE COUNT': x.count, 'IN PROGRESS': this.inprogressDevices, 'FAILED': this.failedDevices, 'CAMPAIGN STATUS': x.status, 'CREATED BY': x.createdBy, 'DATE': new Date(x.activationTime).toLocaleTimeString('en-US', { year: "numeric", month: "short", day: "numeric" }), children: [] };
        });

        this.campaignDataSource.data = [...this.campaignDataSource.data];
       // this.getCampaignDevices(this.id);
        this.getSecondChildData(this.id);
        this.getConfigPackageVersionsByManifest(this.campaignDetails[0]?.manifestVersionId)
        this.getPackageDetailsByManifestId(this.campaignDetails[0]?.manifestVersionId)
      });
  }
  /*
    // jscpd:ignore-end
  */

    
  // getCampaignDevices(id) {
  //   id = "" + bigInt(parseInt(id)).value;
  //   this.deviceUpdateResourceService.getDeviceCampaignsByCampaignIdUsingGET(id).subscribe((y: any) => {
  //     this.campaignDevices = y;
  
  //     console.log('campaignDevices:', this.campaignDevices); // Log the campaignDevices array
  
  //     this.campaignDataSource.data.forEach((x: any) => {
  //       x.children = this.campaignDevices.map((device: any) => {
  //         console.log("x",x);
  //         console.log("device",device);
  //         const fileUrl = device.fileUrl;
  //         const securityData = device.securityData;
  //        // const fileName = fileUrl.split('/').pop();
  //        // console.log("hee",fileUrl.split('/').pop());
  //         const fileNameWithExtension = fileUrl ? fileUrl.split('/').pop().split('?')[0] : null;
  //         const fileName = fileNameWithExtension ? fileNameWithExtension.split('.').slice(0, -1).join('.') : null;

  //         return {
  //           'DEVICE ID': device.srNo,
  //           'UPDATE STATUS': device.updateStatus,
  //           'TIMESTAMP': new Date(device.statusOn).toLocaleTimeString('en-US', { year: "numeric", month: "short", day: "numeric" }),
  //           'FILE NAME': fileName,
  //           'DOWNLOAD' : fileUrl + '?' + securityData
  //         };
  //       });
  //     });
  
  //     this.campaignDataSource.data = [...this.campaignDataSource.data];
  
  //     console.log("campaign devices", this.campaignDevices);
  //   });
  // }

  getSecondChildData(id) {
    // Sample hardcoded data for the second child
    const hardcodedData = [
      {
        name: 'Configuration 1',
        batchNumber: '001',
        deviceCount: 10,
        batchStatus: 'Pending'
      },
      {
        name: 'Configuration 2',
        batchNumber: '002',
        deviceCount: 15,
        batchStatus: 'Completed'
      },
      // Add more hardcoded data items as needed
    ];
  
    this.campaignDataSource.data.forEach((x: any) => {
      x.children2 = hardcodedData.map((item: any) => {
        const fileUrl = item.fileUrl; // Modify this according to your actual data
        const securityData = item.securityData; // Modify this according to your actual data
  
        return {
          'NAME': item.name,
          'BATCH NUMBER': item.batchNumber,
          'DEVICE COUNT': item.deviceCount,
          'BATCH STATUS': item.batchStatus,
       
        };
      });
    });
  
    this.campaignDataSource.data = [...this.campaignDataSource.data];
  
    console.log("Second child data:", hardcodedData);
  }
  
 /*
    // jscpd:ignore-start
  */
 onRowClick(row: any) {
 console.log("hiiiiii");
}

  downloadPackage(element: any) {
   
    const downloadUrl = element['DOWNLOAD'];
    const link = document.createElement('a');
    link.href = downloadUrl;
   
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  
  playButtonClickSecondTable(element: any) {
    // Implement the behavior you want when the play button is clicked in the second table
  }
  /*
    // jscpd:ignore-end
  */

  afterPageSelected(page: any) {
    this.CURR_PAGE = page;
  }

  onPrevClick() {
    this.router.navigateByUrl('/screens/campaign-management/software-list');
  }

   /*
    // jscpd:ignore-start
  */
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
