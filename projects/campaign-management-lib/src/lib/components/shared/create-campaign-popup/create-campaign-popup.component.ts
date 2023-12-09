import { Component, EventEmitter, Inject, Input, OnInit, Output } from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { IntercomService, TOASTER_TYPES } from 'common-lib';
import { AccountResourceService, BatchDetailResourceService, CampaignDataResourceService, CampaignRequestResourceService, DeviceUpdateResourceService, KdmServerResourceService, ManifestVersionResourceService, PauseCampaignRequestResourceService, SoftwareVersionResourceService } from 'api-lib';
import { PopupComponent } from 'common-lib';
import { ActivatedRoute, Router } from '@angular/router';
import { RxStompService } from '../../services/rx-stomp.service';
import { WebSocketServiceService } from '../../services/web-socket-service.service';
import { MatTableDataSource } from '@angular/material/table';
import { animate, state, style, transition, trigger } from '@angular/animations';
declare var bigInt;

@Component({
  selector: 'lib-create-campaign-popup',
  templateUrl: './create-campaign-popup.component.html',
  styleUrls: ['./create-campaign-popup.component.scss'],
  animations: [
    trigger('detailExpand', [
      state('collapsed', style({ height: '0px', minHeight: '0' })),
      state('expanded', style({ height: '*' })),
      transition('expanded <=> collapsed', animate('225ms cubic-bezier(0.4, 0.0, 0.2, 1)')),
    ]),
  ],
})
export class CreateCampaignPopupComponent implements OnInit {
  currentExpandedElement: any;
  expandedElement: any;
  innerElement:any;
  loadingDataa: boolean = true;
  public expandedElement2: any;
  displayedColumns: string[] = ['DEVICE ID', 'UPDATE STATUS', 'TIMESTAMP', 'FILE NAME'];
  innerDisplayedColumns: string[] = ['NAME', 'BATCH NUMBER', 'DEVICE COUNT', 'BATCH STATUS']
  @Input() campaignIds: any[] = [];
  @Input() dataa: any;
  @Output() actionButtonClick: EventEmitter<any> = new EventEmitter();
  orchestrationType: any;
  iD: any;
  loadingData: boolean = true;
  exchangeSubscription: any;
  batchId: any;
  deviceId: any;
  searchDevice: any;
  deviceCount = 0;
  campaignList: any;
  constructor(
    public dialogRef: MatDialogRef<CreateCampaignPopupComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private router: Router, private activatedRoute: ActivatedRoute,
    private batchDetailsService: BatchDetailResourceService,
    private dialog: MatDialog, private deviceUpdateResourceService: DeviceUpdateResourceService,
    private intercom: IntercomService
  ) {
  }
  campaignDetails = [];
  secondPackageDetails: any;
  campaignDevices = [];
  otaStatus: string;
  campaignID: any
  isConfirmationDialogConfirmed: boolean = false;
  clickedBatchIndex: number;
  selectedCustomer: any;
  activeSlide: any;
  batchDetailId: any;
  campaignId: any;
  batchDetailIds: any[] = [];
  id: any;
  PAGES = 1;
  PER_PAGE = 10;
  CURR_PAGE = 1;
  activeStartButton: any[] = [];
  outerTableDataSource = new MatTableDataSource<any>();
  innerTableDataSource = new MatTableDataSource<any>();
   queueName: any;
  batchDetails: any[] = [];
  emailId: any;
  
  ngOnInit(): void {
    console.log("campaignIdss", this.data.campaignIds);
    this.intercom.setSelectedModule("software-mgmt");
    this.id = this.activatedRoute.snapshot.paramMap.get('id');
    console.log("id test", this.id)
    this.selectedCustomer = this.intercom.getPersist('selectedCustomer');
  }
  onNewCampaignClicked() {
    this.router.navigateByUrl("/screens/campaign-management/software-new-campaign");
  }
  ngAfterViewInit() {
    console.log('Campaign Data Source:', this.outerTableDataSource.data);
  }
  toggleSecondChildTable(element: any) {
    element.isExpanded = !element.isExpanded;
    if (element.isExpanded) {
      this.currentExpandedElement = element;
    } else {
      this.currentExpandedElement = null;
    }
    this.outerTableDataSource.data.forEach(data => {
      data.isExpanded = (this.currentExpandedElement !== null) && (data.NAME === this.currentExpandedElement.NAME);
    });
    const index = this.outerTableDataSource.data.indexOf(element);
    if (element.isExpanded) {
      this.BatchRowClickedd({ element, index, campaignIds: this.campaignIds, batchDetailIds: this.batchDetailIds });
      console.log('BatchRowClickedd event emitted:', { element, index });
    }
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

  onConfirm(): void {
    this.dialogRef.close('success');
  }
  clearSearchText() {
  }
  onCancel(): void {
    this.dialogRef.close();
  }
  onCampaignClick(index: number): void {
    console.log('Clicked index:', index);
    console.log('CampaignIds:', this.data.campaignIds);
    if (this.data.campaignList && this.data.campaignList.campaignResponseDTOList) {
      const clickedCampaignId = this.data.campaignList.campaignResponseDTOList[index]?.campaignId;
      if (clickedCampaignId) {
        console.log('Clicked campaign ID:', clickedCampaignId);
        this.getSecondChildData(clickedCampaignId);
      } else {
        console.error('Unable to retrieve campaign ID for the clicked index:', index);
      }
    } else {
      console.error('Campaign list or campaignResponseDTOList is undefined.');
    }
  }

  IslatestView(componentSelected) {
  }
  BatchRowClickedd(event: { element: any, index: number, campaignIds, batchDetailIds }) {
    const { element, index } = event;
    const campaignId = this.campaignIds[index];
    this.campaignID = campaignId
    const batchDetailId = this.batchDetailIds[index];
    console.log("campaignid", campaignId)
    const batchStatus = element['BATCH STATUS'];
    if (batchStatus === 'pending') {
      this.getPendingBatchData(batchDetailId, campaignId);
    } else {
      this.getCampaignDevices(batchDetailId, campaignId);
    }
  }

  getPendingBatchData(batchDetailId, campaignId) {
    this.loadingData = true;
    const batchDetailIdNum = batchDetailId;
    const campaignIdNum = bigInt(parseInt(campaignId));
    this.innerTableDataSource.data = [];
    this.batchDetailsService.getPendingBatchDevicesUsingGET(batchDetailIdNum, campaignIdNum).subscribe((response: any) => {
      const newRows = response.content?.map((device: any) => {
        const fileUrl = device.fileUrl;
        const fileNameWithExtension = fileUrl ? fileUrl.split('/').pop().split('?')[0] : null;
        const fileName = fileNameWithExtension ? fileNameWithExtension.split('.').slice(0, -1).join('.') : null;
        return {
          'DEVICE ID': device.deviceId,
          'UPDATE STATUS': 'pending',
          'TIMESTAMP': new Date(device.createdAt).toLocaleTimeString('en-US', { year: "numeric", month: "short", day: "numeric" }),
          'FILE NAME': fileName,
        };
      });
      this.innerTableDataSource.data = newRows;
      this.loadingData = false;
    });
  }

  getCampaignDevices(batchDetailId, campaignId) {
    this.loadingData = true;
    const batchDetailIdNum = batchDetailId;
    const campaignIdNum = bigInt(parseInt(campaignId));
    this.innerTableDataSource.data = [];
    this.deviceUpdateResourceService.getDeviceUpdatesByCampaignIdAndBatchIdUsingGET(batchDetailIdNum, campaignIdNum).subscribe((response: any) => {
      const newRows = response.content?.map((device: any) => {
        const fileUrl = device.fileUrl;
        const fileNameWithExtension = fileUrl ? fileUrl.split('/').pop().split('?')[0] : null;
        const fileName = fileNameWithExtension ? fileNameWithExtension.split('.').slice(0, -1).join('.') : null;
        return {
          'DEVICE ID': device.deviceId,
          'UPDATE STATUS': device.updateStatus,
          'TIMESTAMP': new Date(device.startOn).toLocaleTimeString('en-US', { year: "numeric", month: "short", day: "numeric" }),
          'FILE NAME': fileName,
        };
      });
      this.innerTableDataSource.data = newRows;
      this.loadingData = false;
    });
  }

  getSecondChildData(id) {
    this.loadingDataa = true;
    console.log('id before API call:', id);
    id = "" + bigInt(parseInt(id)).value;
    let userEmail = "DO_NOT_BIND_QUEUE@KPIT.COM";
    this.innerTableDataSource.data = [];
    this.outerTableDataSource.data = [];
    this.batchDetailsService.getBatchDetailsByCampaignIdUsingGET(id, userEmail).subscribe(
      (batchDetails: any[]) => {
        console.log('email Name:', userEmail);
        this.campaignIds = batchDetails.map((item) => (item.campaignId));
        this.batchDetailIds = batchDetails.map((item) => (item.batchId));
        this.activeStartButton = batchDetails.map((item) => (item.activeStartButton));
        console.log("All campaign IDs:", this.campaignIds);
        console.log("All batch detail IDs:", this.batchDetailIds);

        const newRows = batchDetails.map((item) => ({
          'NAME': item.batchName,
          'BATCH NUMBER': item.batchNo,
          'DEVICE COUNT': item.deviceCount,
          'BATCH STATUS': item.status,
        }));
        console.log('All campaign IDs:', this.campaignIds);
        console.log('All batch detail IDs:', this.batchDetailIds);
        console.log('newRows:', newRows);
        this.outerTableDataSource.data = newRows;
        console.log('Campaign Data Sourceee:', this.outerTableDataSource.data);
        this.loadingDataa = false;
      },
    );
    
  }
}
