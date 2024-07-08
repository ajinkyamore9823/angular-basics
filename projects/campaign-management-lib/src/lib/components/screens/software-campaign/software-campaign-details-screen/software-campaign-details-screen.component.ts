import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import {
  AccountResourceService,
  BatchDetailResourceService, CampaignDataResourceService,
  CampaignRequestResourceService, DeviceUpdateResourceService,
  KdmServerResourceService,
  ManifestVersionResourceService, PauseCampaignRequestResourceService
} from 'api-lib';
import { IntercomService, PopupComponent, UserAuthority } from 'common-lib';
import { ConfigTableComponent } from '../../../shared/config-table/config-table.component';
import { event, queue } from 'jquery';
import { element } from 'protractor';
import { MatDialog } from '@angular/material/dialog';
import { RxStompService } from '../../../services/rx-stomp.service';
import { RxStompState } from '@stomp/rx-stomp';
import { myRxStompConfig } from '../../../services/my-rx-stomp.config';
import { WebSocketServiceService } from '../../../services/web-socket-service.service';
import { TranslateService } from '@ngx-translate/core';
declare var bigInt;

@Component({
  selector: 'lib-soft-campaign-details-screen',
  templateUrl: './software-campaign-details-screen.component.html',
  styleUrls: ['../../common5.scss', 'software-campaign-details-screen.component.scss']
})
export class SoftwareCampaignDetailsScreenComponent implements OnInit {

  @Output() actionButtonClick: EventEmitter<any> = new EventEmitter();
  orchestrationType: any;
  iD: any;
  exchangeSubscription: any;
  webSocketMessage: any;
  batchId: any;
  webSocketSubscription: any;
  deviceId: any;
  constructor(private manifestVersionResourceService: ManifestVersionResourceService,
    private router: Router, private activatedRoute: ActivatedRoute,
    private batchDetailsService: BatchDetailResourceService,
    private dialog: MatDialog,
    private TranslateService: TranslateService,
    private queueService: AccountResourceService,
    private rxStompService: RxStompService,
    private webSocketService: WebSocketServiceService,
    private pauseCampaignRequestResourceService: PauseCampaignRequestResourceService,
    private deviceUpdateResourceService: DeviceUpdateResourceService,
    private campaignResourceService: CampaignDataResourceService,
    private kdmService: KdmServerResourceService,
    private intercom: IntercomService,
    private translateService:TranslateService) {

  }
  displayedColumnsSecondTable: string[] = ['SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CAMPAIGN_DETAILS.NAME', 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CAMPAIGN_DETAILS.BATCH_NUMBER', 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CAMPAIGN_DETAILS.DEVICE_COUNT', 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CAMPAIGN_DETAILS.BATCH_STATUS', 'PLAY'];
  isFadedButton: boolean = false; // Initialize to false by default
  buttonClass: string = '';
  campaignDetails = [];
  secondPackageDetails: any;
  campaignDevices = [];
  otaStatus: string;
  campaignID: any
  mainContentOptions = {
    createBtn: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.NEW_CAMPAIGN',
    tabs: ['SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.CAMPAIGN_DETAILS'],
    onCreateClicked: this.onNewCampaignClicked.bind(this),
    // onEditClicked: this.onEditClicked.bind(this),
    afterTabSelected: this.afterTabSelected.bind(this),
    permissions:[UserAuthority.CAMPAIGNS.CREATE_CAMPAIGN],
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
  breadcrumb = "SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CAMPAIGN_DETAILS.BREADCRUMB";
  packageDetails: any;
  inprogressDevices: number = 0;
  failedDevices: number = 0;
  queueName: any;
  batchDetails: any[] = [];
  exchangeName: string;
  routingKey: string;
  emailId: any;

  ngOnInit(): void {

    this.queueService.getAccountDetailsUsingGET().subscribe((userDetails: any) => {
      this.queueName = "DO_NOT_BIND_QUEUE@KPIT.COM";
      this.emailId = "DO_NOT_BIND_QUEUE@KPIT.COM";
      console.log('Queue Namertr:', this.queueName);
      console.log('email Name:', this.emailId);
     

    });
    
    this.queueName = "DO_NOT_BIND_QUEUE@KPIT.COM";
    this.emailId = "DO_NOT_BIND_QUEUE@KPIT.COM";
    this.rxStompService.configure(myRxStompConfig);
    this.rxStompService.activate();
    this.intercom.setSelectedModule("software-mgmt");
    this.id = this.activatedRoute.snapshot.paramMap.get('id');
    this.selectedCustomer = this.intercom.getPersist('selectedCustomer');
    this.getAllCampaigns();
    this.activeSlide = this.mainContentOptions.tabs[0];
  }



  onNewCampaignClicked() {
    this.router.navigateByUrl("/screens/campaign-management/software-new-campaign");
  }

  ngOnDestroy(): void {
    console.log("destroy")
    this.unbindQueue(this.id);
      this.webSocketService.unsubscribeFromTopic(this.queueName);
  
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
   /*
    // jscpd:ignore-end
  */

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
    this.iD = data.data.id;
    this.iD = "" + bigInt(parseInt(this.iD)).value;

    this.translateService.get('SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CAMPAIGN_DETAILS.CONFIRM_PAUSE_MESSAGE').subscribe((confirmationMessage: string) => {
        this.translateService.get('SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CAMPAIGN_DETAILS.PAUSE_CAMPAIGN_CONFIRM').subscribe((dialogTitle: string) => {
            this.openConfirmationDialog(dialogTitle, confirmationMessage, () => {
                this.pauseCampaignRequestResourceService.pauseCampaignUsingPOST(this.iD)
                    .subscribe((response: any) => {
                        this.getAllCampaigns();
                    });
            });
        });
    });
}


  resumeButtonClicked(data) {
    this.iD = data.data.id;
    this.iD = "" + bigInt(parseInt(this.iD)).value;
    console.log("campigncehcl", this.iD)
    this.translateService.get('SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CAMPAIGN_DETAILS.CONFIRM_RESUME_MESSAGE').subscribe((confirmationMessage: string) => {
      this.translateService.get('SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CAMPAIGN_DETAILS.RESUME_CAMPAIGN_CONFIRM').subscribe((dialogTitle: string) => {
        this.openConfirmationDialog(dialogTitle, confirmationMessage, () => {
          this.pauseCampaignRequestResourceService.resumeCampaignUsingPOST(this.iD)
            .subscribe((response: any) => {
              this.getAllCampaigns();
            });
        });
      });
    });
  }

  stopButtonClicked(data) {
    this.iD = data.data.id;
    this.iD = "" + bigInt(parseInt(this.iD)).value;

    this.translateService.get('SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CAMPAIGN_DETAILS.CONFIRM_STOP_CAMPAIGN').subscribe((confirmationMessage: string) => {
      this.translateService.get('SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CAMPAIGN_DETAILS.STOP_CAMPAIGN_CONFIRM').subscribe((dialogTitle: string) => {
        this.openConfirmationDialog(dialogTitle, confirmationMessage, () => {
          this.pauseCampaignRequestResourceService.cancelCampaignUsingPOST(this.iD)
            .subscribe((response: any) => {
              this.getAllCampaigns();
            });
        });
      });
    });
  }

  onActionButtonClick(event: { element: any, index: number, campaignIds, batchDetailIds, activeStartButton }) {
    const { element, index } = event;
    const campaignId = this.campaignIds[index];
    const batchDetailId = this.batchDetailIds[index];
    const activeStatus = this.activeStartButton[index];
    const batchDetailIdNum = batchDetailId;
    const campaignIdNum = bigInt(campaignId);
    if (activeStatus) {
      this.batchDetailsService.executeCampaignBatchUsingPOST(batchDetailIdNum, campaignIdNum)
        .subscribe((response: any) => {
          this.getSecondChildData(this.id);
        });
    }
  }

  BatchRowClickedd(event: { element: any, index: number, campaignIds, batchDetailIds }) {

    const { element, index } = event;
    const campaignId = this.campaignIds[index];
    this.campaignID = campaignId
    const batchDetailId = this.batchDetailIds[index];
    console.log("campaignid", campaignId)
    const batchStatus = element['SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CAMPAIGN_DETAILS.BATCH_STATUS'];
    if (batchStatus === 'pending') {
      this.getPendingBatchData(batchDetailId, campaignId);
    } else {
      this.getCampaignDevices(batchDetailId, campaignId);

    }

  }

  getPendingBatchData(batchDetailId, campaignId) {

    const batchDetailIdNum = batchDetailId;
    const campaignIdNum = bigInt(parseInt(campaignId));
    this.campaignDevices = [];
    this.batchDetailsService.getPendingBatchDevicesUsingGET(
      batchDetailIdNum,
      campaignIdNum
    ).subscribe((response: any) => {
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
          this.campaignDataSource.data = [...this.campaignDataSource.data];
        } else {
          console.error('API response does not contain a "content" array');
        }
      });
    });
  }

   /*
    // jscpd:ignore-start
  */
  getCampaignDevices(batchDetailId, campaignId) {
    console.log("checkid", campaignId);
    const batchDetailIdNum = batchDetailId;
    const campaignIdNum = bigInt(parseInt(campaignId));
    this.campaignDevices = [];
    this.deviceUpdateResourceService.getDeviceUpdatesByCampaignIdAndBatchIdUsingGET(
      batchDetailIdNum,
      campaignIdNum
    ).subscribe((response: any) => {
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
          this.setupWebSocketSubscription();
          this.campaignDataSource.data = [...this.campaignDataSource.data];

        } else {
          console.error('API response does not contain a "content" array');
        }
      });
    });
  }
/*
    // jscpd:ignore-end
  */

  setupWebSocketSubscription() {
    this.webSocketService.subscribeToTopic(this.queueName, (message: any) => {
      console.log('Received message from WebSocket:', message);

      let parseddata = JSON.parse(JSON.stringify(message));

      const deviceid = JSON.parse(parseddata.message.replace(/'/g, "\"")).device_id;
      const OTA_status = JSON.parse(parseddata.message.replace(/'/g, "\"")).OTA_status;

      this.campaignDataSource.data.forEach((row: any) => {
        console.log('Row Content:', row.children[0]);
        if (row.children) {
          row.children.forEach((device: any) => {
            console.log('Device ID:', device['DEVICE ID']);
            console.log('Device:', deviceid);
            if (device['DEVICE ID'] === deviceid) {
              console.log('OTA Status:', OTA_status);
              device['UPDATE STATUS'] = OTA_status;
            }
          });
        }
      });
      this.campaignDataSource.data = [...this.campaignDataSource.data];
    });
  }

  unbindQueue(id) {
    console.log('email Name:', this.emailId);
    id = "" + bigInt(parseInt(id)).value;
    console.log('Unbinding queue:', this.queueName);
    console.log('campaign queue:', id);

    this.kdmService.unbindQueueFromExchangeUsingPOST(id, this.queueName).subscribe(
      (response: any) => {
        console.log('Queue unbind successful:', response);
        this.webSocketService.unsubscribeFromTopic(this.queueName);
  
      },
     
    );

  }

  getSecondChildData(id) {
    console.log('email Name:', this.emailId);
    id = "" + bigInt(parseInt(id)).value;
    let userEmail = this.emailId;
    this.batchDetailsService.getBatchDetailsByCampaignIdUsingGET(id, userEmail).subscribe(
      (batchDetails: any[]) => {
        console.log('email Name:', userEmail);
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
      this.packageDetails = x[0];
    })
  }

}
