import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { BatchDetailResourceService, CampaignDataResourceService,
   CampaignRequestResourceService, DeviceUpdateResourceService, 
   ManifestVersionResourceService, PauseCampaignRequestResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { ConfigTableComponent } from '../../../shared/config-table/config-table.component';
import { event } from 'jquery';
import { element } from 'protractor';
declare var bigInt;

@Component({
  selector: 'lib-soft-campaign-details-screen',
  templateUrl: './software-campaign-details-screen.component.html',
  styleUrls: ['../../common5.scss']
})
export class SoftwareCampaignDetailsScreenComponent implements OnInit {

  @Output() actionButtonClick: EventEmitter<any> = new EventEmitter();
  orchestrationType: any;
  iD: any;
  constructor(private manifestVersionResourceService: ManifestVersionResourceService,
    private router: Router, private activatedRoute: ActivatedRoute,
    private batchDetailsService: BatchDetailResourceService,
    // tslint:disable-next-line:align
    private pauseCampaignRequestResourceService: PauseCampaignRequestResourceService,
    private deviceUpdateResourceService: DeviceUpdateResourceService,
    private campaignResourceService: CampaignDataResourceService,
    private intercom: IntercomService) {

  }
  displayedColumnsSecondTable: string[] = ['NAME', 'BATCH NUMBER', 'DEVICE COUNT', 'BATCH STATUS', 'PLAY'];
  isFadedButton: boolean = false; // Initialize to false by default
  buttonClass: string = '';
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
  selectedRowData: { batchDetailId: any, campaignId: any } = { batchDetailId: null, campaignId: null };
  clickedBatchIndex: number;
  selectedCustomer: any;
  activeSlide: any;
  batchDetailId: any;  // You can adjust the type as needed
  campaignId: any;
  campaignIds: any[] = [];
  batchDetailIds: any[] = [];
  id: any;
  PAGES = 1;
  PER_PAGE = 5;
  CURR_PAGE = 1;
  activeStartButton: any[] = [];
  campaignDataSource = new MatTableDataSource<any>();
  configTableDataSource = new MatTableDataSource<any>();
  configTableDataSource2 = new MatTableDataSource<any>();
  breadcrumb = "Software Campaign Management > Campaign Details";
  packageDetails: any;
  inprogressDevices: number = 0;
  failedDevices: number = 0;
  // In your component class
  batchDetails: any[] = [];


  ngOnInit(): void {
    console.log('batchDetails:', this.batchDetails);
    console.log('SoftwareCampaignDetailsScreenComponent - ngOnInit');

    this.intercom.setSelectedModule("software-mgmt")
    
    this.id = this.activatedRoute.snapshot.paramMap.get('id');
   
    this.selectedCustomer = this.intercom.getPersist('selectedCustomer');
    
    this.getAllCampaigns();
    this.activeSlide = this.mainContentOptions.tabs[0];
    // this.deviceUpdateResourceService.getDeviceSummaryByCampaignIdUsingGET("" + bigInt(parseInt(this.id)).value as any).subscribe(data => {
    //   console.log("summarydata: : ", data);

     
    //   let manifestDownloaded = data.countByStatus.find(data => data.status === "MANIFEST_DOWNLOADED");
    //   let updateAvailable = data.countByStatus.find(data => data.status === "UPDATE_AVAILABLE");
    //   let updateFailed = data.countByStatus.find(data => data.status === "UPDATE_FAILED");
    //   if (manifestDownloaded?.deviceCount !== undefined) {
    //     this.inprogressDevices += manifestDownloaded?.deviceCount;
    //   }
    //   if (updateAvailable?.deviceCount !== undefined) {
    //     this.inprogressDevices += updateAvailable?.deviceCount;
    //   }
    //   if (updateFailed?.deviceCount !== undefined) {
    //     this.failedDevices += updateFailed?.deviceCount;
    //   } else {
    //     this.failedDevices = 0;
    //   }
    //   console.log("In-progress o1 ", manifestDownloaded?.deviceCount)
    //   console.log("updateAvailable o1", updateAvailable?.deviceCount)
    //   console.log("updateFailed o1", updateFailed?.deviceCount)
    // })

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


  // In your component class


  getAllCampaigns() {
    let customerId;
    if (this.selectedCustomer.customerId) {
      customerId = this.selectedCustomer.customerId;
    }
    this.campaignResourceService.getAllCampaignDataByFilterCriteriaUsingPOST(
      {
        filterCriteria: `{\"customer_id\":${customerId}}`
      } as any, 0, 1000).subscribe((x: any) => {
        x.content.sort((a: any, b: any) => b.createdOn.localeCompare(a.createdOn));
        this.campaignDetails = x.content.filter((y: any) => {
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



            'CAMPAIGN STATUS': x.status,
            'CREATED BY': x.createdBy,
            'DATE': new Date(x.createdOn).toLocaleTimeString('en-US', {
              year: "numeric",
              month: "short",
              day: "numeric"
            }),
            'ORCHESTRATION TYPE': x.orchestrationType,
            'ACTION': '',
            children: [],
            children2: []
          };
        });
        this.configTableDataSource.data = this.campaignDetails.map(x => {
          console.log("orche check", x);
          return {
            data: { id: x.campaignId },
            'NAME': x?.title === undefined ? 'NA' : x.title,
            'DESCRIPTION': x?.description === undefined ? 'NA' : x?.description,
            'TARGET DEVICE TYPE': x.targetType,



            'CAMPAIGN STATUS': x.status,
            'CREATED BY': x.createdBy,
            'DATE': new Date(x.createdOn).toLocaleTimeString('en-US', {
              year: "numeric",
              month: "short",
              day: "numeric"
            }),
            'ORCHESTRATION TYPE': x.orchestrationType,
            'ACTION': '', // Add the new column here
            children: [],
            children2: []
          };
        });
        this.configTableDataSource2.data = this.campaignDetails.map(x => {
          console.log("check ", x.orchestrationType)
          return {
            data: { id: x.campaignId },
            'NAME': x?.title === undefined ? 'NA' : x.title,
            'DESCRIPTION': x?.description === undefined ? 'NA' : x?.description,
            'TARGET DEVICE TYPE': x.targetType,



            'CAMPAIGN STATUS': x.status,
            'CREATED BY': x.createdBy,
            'DATE': new Date(x.createdOn).toLocaleTimeString('en-US', {
              year: "numeric",
              month: "short",
              day: "numeric"
            }),
            'ORCHESTRATION TYPE': x.orchestrationType,  // Add the new column here
            'ACTION': '',
            children: [],
            children2: []
          };
        });


        this.campaignDataSource.data = [...this.campaignDataSource.data];
       
        this.getSecondChildData(this.id);
       
        this.getConfigPackageVersionsByManifest(this.campaignDetails[0]?.manifestVersionId)
        this.getPackageDetailsByManifestId(this.campaignDetails[0]?.manifestVersionId)
       
      });

  }

  pauseButtonClicked(data) {
     this.iD = data.data.id; // Extract the 'id' from the data object
  
    console.log("id check in devices", this.iD);
    this.iD = "" + bigInt(parseInt(this.iD)).value;
    console.log("id check in devices", this.iD);
  
    this.pauseCampaignRequestResourceService.pauseCampaignUsingPOST(this.iD)
      .subscribe((response: any) => {
        console.log('Response from API:', response);
        this.getSecondChildData(this.id);
      });
  }

  resumeButtonClicked(data) {
    this.iD = data.data.id; // Extract the 'id' from the data object
 
   console.log("id check in devices", this.iD);
   this.iD = "" + bigInt(parseInt(this.iD)).value;
   console.log("id check in devices", this.iD);
 
   this.pauseCampaignRequestResourceService.resumeCampaignUsingPOST(this.iD)
     .subscribe((response: any) => {
       console.log('Response from API:', response);
       this.getSecondChildData(this.id);
     });
 }

  onActionButtonClick(event: { element: any, index: number, campaignIds, batchDetailIds, activeStartButton }) {
    console.log("this.activeStartButton:", this.activeStartButton);
    console.log("frombatch", this.campaignIds);
    console.log("frombatch", this.batchDetailIds);

    const { element, index } = event;

    const campaignId = this.campaignIds[index];
    const batchDetailId = this.batchDetailIds[index];
    const activeStatus = this.activeStartButton[index];

    console.log("iddddd:", activeStatus);

    console.log("Clicked Batch Index:", index);


    const batchDetailIdNum = bigInt(batchDetailId);
    const campaignIdNum = bigInt(campaignId);
    console.log("BatchDetailId from onaction:", batchDetailIdNum);
    console.log("CampaignId from onaction:", campaignIdNum);


    if (activeStatus) {
      console.log("iddddd:", activeStatus);
      console.log("BatchDetailId from onaction:", batchDetailIdNum);
      console.log("CampaignId from onaction:", campaignIdNum);

      this.batchDetailsService.executeCampaignBatchUsingPOST(batchDetailIdNum, campaignIdNum)
        .subscribe((response: any) => {
          console.log('Response from API:', response);
          this.getSecondChildData(this.id);
        });

    }
  }


  BatchRowClickedd(event: { element: any, index: number, campaignIds, batchDetailIds }) {
    console.log("frombatch", this.campaignIds);
    console.log("frombatch", this.batchDetailIds);

    const { element, index } = event;
    console.log("element", element);
    console.log("Clicked Batch Index:", index);

    const campaignId = this.campaignIds[index];
    const batchDetailId = this.batchDetailIds[index];
    const batchStatus = element['BATCH STATUS'];
    // Log batchDetailId and campaignId
    console.log("BatchDetailId:", batchDetailId);
    console.log("CampaignId:", campaignId);
    if (batchStatus === 'pending') {
      // Call a different API for pending batches
      this.getPendingBatchData(batchDetailId, campaignId);
    } else {
      // Call the original API for non-pending batches
      this.getCampaignDevices(batchDetailId, campaignId);

    }

  }
  getPendingBatchData(batchDetailId, campaignId) {
    const batchDetailIdNum = bigInt(parseInt(batchDetailId));
    const campaignIdNum = bigInt(parseInt(campaignId));
    console.log('batchDetailId in get campaign devices:', batchDetailIdNum);
    console.log('campaignId in get campaign devices:', campaignIdNum);

    // Initialize campaignDevices as an empty array
    this.campaignDevices = [];

    this.batchDetailsService.getPendingBatchDevicesUsingGET(
      batchDetailIdNum,
      campaignIdNum
    ).subscribe((response: any) => {
      console.log('Response from API:', response);
      this.campaignDataSource.data.forEach((x: any) => {

        if (response.content) {
          // x.children = new MatTableDataSource();
          x.children = response.content.map((device: any) => {

            const fileUrl = device.fileUrl;
            const securityData = device.securityData;
            const fileNameWithExtension = fileUrl ? fileUrl.split('/').pop().split('?')[0] : null;
            const fileName = fileNameWithExtension ? fileNameWithExtension.split('.').slice(0, -1).join('.') : null;

            return {
              'DEVICE ID': device.deviceId,
              'UPDATE STATUS': 'pending',
              'TIMESTAMP': new Date(device.createdAt).toLocaleTimeString('en-US', { year: "numeric", month: "short", day: "numeric" }),
              'FILE NAME': fileName,
              'DOWNLOAD': fileUrl + '?' + securityData
            };

          });

          console.log('Campaign data before mapping:', this.campaignDataSource.data);
          this.campaignDataSource.data = [...this.campaignDataSource.data];

          console.log('Campaign data after mapping:', this.campaignDataSource.data);

        } else {
          console.error('API response does not contain a "content" array');
        }

      });
    });
  }

  getCampaignDevices(batchDetailId, campaignId) {
    const batchDetailIdNum = bigInt(parseInt(batchDetailId));
    const campaignIdNum = bigInt(parseInt(campaignId));
    console.log('batchDetailId in get campaign devices:', batchDetailIdNum);
    console.log('campaignId in get campaign devices:', campaignIdNum);

    // Initialize campaignDevices as an empty array
    this.campaignDevices = [];

    this.deviceUpdateResourceService.getDeviceUpdatesByCampaignIdAndBatchIdUsingGET(
      batchDetailIdNum,
      campaignIdNum
    ).subscribe((response: any) => {
      console.log('Response from API:', response);
      this.campaignDataSource.data.forEach((x: any) => {

        if (response.content) {
          // x.children = new MatTableDataSource();
          x.children = response.content.map((device: any) => {

            const fileUrl = device.fileUrl;
            const securityData = device.securityData;
            const fileNameWithExtension = fileUrl ? fileUrl.split('/').pop().split('?')[0] : null;
            const fileName = fileNameWithExtension ? fileNameWithExtension.split('.').slice(0, -1).join('.') : null;

            return {
              'DEVICE ID': device.deviceId,
              'UPDATE STATUS': device.updateStatus,
              'TIMESTAMP': new Date(device.startOn).toLocaleTimeString('en-US', { year: "numeric", month: "short", day: "numeric" }),
              'FILE NAME': fileName,
              'DOWNLOAD': fileUrl + '?' + securityData
            };

          });

          console.log('Campaign data before mapping:', this.campaignDataSource.data);
          this.campaignDataSource.data = [...this.campaignDataSource.data];

          console.log('Campaign data after mapping:', this.campaignDataSource.data);

        } else {
          console.error('API response does not contain a "content" array');
        }

      });
    });
  }



  getSecondChildData(id) {
    console.log("id check in devices",id)

    id = "" + bigInt(parseInt(id)).value;

    console.log("id check in devices",id)
    this.batchDetailsService.getBatchDetailsByCampaignIdUsingGET(id).subscribe(
      (batchDetails: any[]) => {
        console.log('Batch Details1:', JSON.stringify(batchDetails));
        console.log('Batch Details2:', bigInt(parseInt(batchDetails[0].batchDetailId)));
        this.campaignIds = batchDetails.map((item) => (item.campaignId));
        this.batchDetailIds = batchDetails.map((item) => (item.batchDetailId));

        this.activeStartButton = batchDetails.map((item) => (item.activeStartButton))

        this.campaignDataSource.data.forEach((x: any) => {
          x.children2 = batchDetails.map((item: any) => {

            return {
              'NAME': item.batchName,
              'BATCH NUMBER': item.batchNo,
              'DEVICE COUNT': item.deviceCount,
              'BATCH STATUS': item.status,
              'ACTION': item.activeStartButton,

            };

          });
        });

        this.campaignDataSource.data = [...this.campaignDataSource.data];


        console.log("All campaign IDs:", this.campaignIds);
        console.log("All batch detail IDs:", this.batchDetailIds);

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
      this.configTableDataSource2.data.forEach(x => {
        x.children = configData.map((x: any) => {
          return { 'TABLE FILE NAME': x.fileName, 'VERSION NUMBER': x.version };
        });
      });
      this.configTableDataSource.data = [...this.configTableDataSource.data];
      this.configTableDataSource2.data = [...this.configTableDataSource2.data];
    })
  }

  getPackageDetailsByManifestId(id) {
    this.manifestVersionResourceService.getAllPackagesInManifestUsingGET(id).subscribe((x: any) => {
      console.log("package version details by manifest id", x);
      this.packageDetails = x[0];
    })
  }

}