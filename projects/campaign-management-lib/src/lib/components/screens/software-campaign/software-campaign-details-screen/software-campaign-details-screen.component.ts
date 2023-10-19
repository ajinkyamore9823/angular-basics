import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import {
  BatchDetailResourceService, CampaignDataResourceService,
  CampaignRequestResourceService, DeviceUpdateResourceService,
  ManifestVersionResourceService, PauseCampaignRequestResourceService
} from 'api-lib';
import { IntercomService, PopupComponent } from 'common-lib';
import { ConfigTableComponent } from '../../../shared/config-table/config-table.component';
import { event } from 'jquery';
import { element } from 'protractor';
import { MatDialog } from '@angular/material/dialog';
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
    private dialog: MatDialog,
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
  isConfirmationDialogConfirmed: boolean = false;
  clickedBatchIndex: number;
  selectedCustomer: any;
  activeSlide: any;
  batchDetailId: any;
  campaignId: any;
  campaignIds: any[] = [];
  batchDetailIds: any[] = [];
  id: any;
  PAGES = 1;
  PER_PAGE = 10;
  CURR_PAGE = 1;
  activeStartButton: any[] = [];
  campaignDataSource = new MatTableDataSource<any>();
  configTableDataSource = new MatTableDataSource<any>();
  configTableDataSource2 = new MatTableDataSource<any>();
  breadcrumb = "Software Campaign Management > Campaign Details";
  packageDetails: any;
  inprogressDevices: number = 0;
  failedDevices: number = 0;

  batchDetails: any[] = [];


  ngOnInit(): void {
    console.log('batchDetails:', this.batchDetails);
    console.log('SoftwareCampaignDetailsScreenComponent - ngOnInit');

    this.intercom.setSelectedModule("software-mgmt")

    this.id = this.activatedRoute.snapshot.paramMap.get('id');

    this.selectedCustomer = this.intercom.getPersist('selectedCustomer');

    this.getAllCampaigns();
    this.activeSlide = this.mainContentOptions.tabs[0];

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
            'PRIORITY': x.priority,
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
            'PRIORITY': x.priority,
            'ORCHESTRATION TYPE': x.orchestrationType,
            'ACTION': '',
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
            'PRIORITY': x.priority,
            'ORCHESTRATION TYPE': x.orchestrationType,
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

  openConfirmationDialog(title: string, message: string, callback: () => void) {
    const dialogRef = this.dialog.open(PopupComponent, {
      data: {
        title: title,
        description: message,
        progressTitle: '',
        showLoading: false,
        showCompleted: false,
        showConfirm: true
      },
      disableClose: true
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result?.data === 'success') {
        callback();
      }
    });
  }

  pauseButtonClicked(data) {
    console.log("datatest",data)
    this.iD = data.data.id;
    console.log("id check in devices", this.iD);
    this.iD = "" + bigInt(parseInt(this.iD)).value;
    console.log("id check in devices", this.iD);

    const confirmationMessage = `Are you sure you want to pause this campaign`;

    this.openConfirmationDialog('Pause Campaign Confirm', confirmationMessage, () => {

      this.pauseCampaignRequestResourceService.pauseCampaignUsingPOST(this.iD)
        .subscribe((response: any) => {
          console.log('Response from API:', response);
          this.getAllCampaigns();
        });
    });
  }

  resumeButtonClicked(data) {
    this.iD = data.data.id;

    console.log("id check in devices", this.iD);
    this.iD = "" + bigInt(parseInt(this.iD)).value;
    console.log("id check in devices", this.iD);

    const confirmationMessage = `Are you sure you want to resume this campaign`;

    this.openConfirmationDialog('Resume Campaign Confirm', confirmationMessage, () => {

      this.pauseCampaignRequestResourceService.resumeCampaignUsingPOST(this.iD)
        .subscribe((response: any) => {
          console.log('Response from API:', response);
          this.getAllCampaigns();
        });
    });
  }

  stopButtonClicked(data) {
    this.iD = data.data.id;

    console.log("id check in devices", this.iD);
    this.iD = "" + bigInt(parseInt(this.iD)).value;
    console.log("id check in devices", this.iD);

    const confirmationMessage = `Are you sure you want to stop this campaign`;

    this.openConfirmationDialog('Stop Campaign Confirm', confirmationMessage, () => {

      this.pauseCampaignRequestResourceService.cancelCampaignUsingPOST(this.iD)
        .subscribe((response: any) => {
          console.log('Response from API:', response);
          this.getAllCampaigns();
        });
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


    const batchDetailIdNum = batchDetailId;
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


    if (batchStatus === 'pending') {

      this.getPendingBatchData(batchDetailId, campaignId);
    } else {

      this.getCampaignDevices(batchDetailId, campaignId);

    }

  }
  getPendingBatchData(batchDetailId, campaignId) {
    const batchDetailIdNum = batchDetailId;
    const campaignIdNum = bigInt(parseInt(campaignId));
    console.log('batchDetailId in get campaign devices:', batchDetailIdNum);
    console.log('campaignId in get campaign devices:', campaignIdNum);


    this.campaignDevices = [];

    this.batchDetailsService.getPendingBatchDevicesUsingGET(
      batchDetailIdNum,
      campaignIdNum
    ).subscribe((response: any) => {
      console.log('Response from API:', response);
      this.campaignDataSource.data.forEach((x: any) => {

        if (response.content) {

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
    const batchDetailIdNum = batchDetailId;
    const campaignIdNum = bigInt(parseInt(campaignId));
    console.log('batchDetailId in get campaign devices:', batchDetailIdNum);
    console.log('campaignId in get campaign devices:', campaignIdNum);

    this.campaignDevices = [];

    this.deviceUpdateResourceService.getDeviceUpdatesByCampaignIdAndBatchIdUsingGET(
      batchDetailIdNum,
      campaignIdNum
    ).subscribe((response: any) => {
      console.log('Response from API:', response);
      this.campaignDataSource.data.forEach((x: any) => {

        if (response.content) {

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
    console.log("id check in devices", id)

    id = "" + bigInt(parseInt(id)).value;

    console.log("id check in devices", id)
    this.batchDetailsService.getBatchDetailsByCampaignIdUsingGET(id).subscribe(
      (batchDetails: any[]) => {
        console.log('Batch Details1:', (batchDetails));

        this.campaignIds = batchDetails.map((item) => (item.campaignId));
        this.batchDetailIds = batchDetails.map((item) => (item.batchId));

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