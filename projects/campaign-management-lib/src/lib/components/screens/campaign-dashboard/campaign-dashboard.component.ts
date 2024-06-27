import { Component, OnInit, ViewChild, TemplateRef } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { IntercomService, PaginationComponent } from 'common-lib';
import { BatchDetailResourceService, CampaignDataResourceService, PauseCampaignRequestResourceService } from 'api-lib';
import { Subscription } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { CampaignApprovalReqDTO } from 'api-lib/model/campaignApprovalReqDTO';

@Component({
  selector: 'lib-campaign-dashboard',
  templateUrl: './campaign-dashboard.component.html',
  styleUrls: ['./campaign-dashboard.component.scss'],
})
export class CampaignDashboardComponent implements OnInit {
  ColumnMode = ColumnMode;
  @ViewChild('dgnRowPerPage') elPagePer: any;
  @ViewChild('ndgFPg') elPagination: any
  @ViewChild('resumeConfirmationTemplate') resumeConfirmationTemplate: TemplateRef<any>;
  resumeConfirmationDialogRef: MatDialogRef<any>;
  @ViewChild('pauseConfirmationTemplate') pauseConfirmationTemplate: TemplateRef<any>;
  @ViewChild('successPopupTemplate') successPopupTemplate: TemplateRef<any>;
  @ViewChild('pausedsuccessPopupTemplate') pausedsuccessPopupTemplate: TemplateRef<any>;
  @ViewChild('approveConfirmationTemplate') approveConfirmationTemplate: TemplateRef<any>;
  @ViewChild('rejectConfirmationTemplate') rejectConfirmationTemplate: TemplateRef<any>;
  @ViewChild('approveSuccessPopupTemplate') approveSuccessPopupTemplate: TemplateRef<any>;
  @ViewChild('rejectSuccessPopupTemplate') rejectSuccessPopupTemplate: TemplateRef<any>;
  @ViewChild('errorDialog') errorDialogTemplate: TemplateRef<any>;
  errorDialogRef: MatDialogRef<any>;
  approveSuccessPopupDialogRef: MatDialogRef<any>;
  rejectSuccessPopupDialogRef: MatDialogRef<any>;
  pauseConfirmationDialogRef: MatDialogRef<any>;
  sortFilterArray = ['Sort by Date', 'Pending', 'Failed', 'In-Progress', 'Complete'];
  pausedsortFilterArray = ['Sort by Date', 'Failed', 'Paused', 'Complete'];
  activeSortBy = '';
  pausedSortBy = '';
  rowData;
  selectedItem: any;
  successMessage: string;
  resumedCampaignName: string;
  successPopupDialogRef: MatDialogRef<any>;
  pausedCampaignName: string;
  pausedsuccessPopupDialogRef: MatDialogRef<any>;
  approveConfirmationDialogRef: MatDialogRef<any>;
  rejectConfirmationDialogRef: MatDialogRef<any>;
  selectedAlert: any;


  activeCampaigns = [];
  pausedCampaigns = [];

  rows: any[] = [];
  activePaginatedRows: any[] = [];
  pausedPaginatedRows: any[] = [];

  // pagination for active
  CURR_PAGE = 1;
  PAGES = 0;
  pageSizeOptions = [];
  selectedPageSize = 7;

  //pagination for paused 
  P_CURR_PAGE = 1;
  P_PAGES = 0;
  pageSizeOptionsPaused = [];
  pausedSelectedPageSize = 7;

  selectedCustomerSubscription: Subscription;
  selectedCustomerId;
  status = ['IN_PROGRESS'];

  alertsData: any[] = [];

  constructor(
    private intercom: IntercomService,
    private campaignDataResourceService: CampaignDataResourceService,
    private pauseCampaignRequestResourceService: PauseCampaignRequestResourceService,
    private dialog: MatDialog,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private batchDetailResourceService: BatchDetailResourceService,
  ) { }

  ngOnInit(): void {
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data?.customerId;
      if (this.selectedCustomerId) {
        this.getTableData();
        this.pageSizeOptionsSelection();
        this.pageSizeOptionsSelectionPaused();
      }
    });
    this.getAlertData();
  }

  getTableData() {
    this.activePaginatedRows = [];
    this.campaignDataResourceService.getCampaignManagerDataUsingGET(this.selectedCustomerId, this.status).subscribe(res => {
      this.activeCampaigns = [...res];
      if (this.activeCampaigns) {
        this.activePaginatedRows = PaginationComponent.processPages(this.activeCampaigns, this.PAGES, this.selectedPageSize)
        this.PAGES = this.activePaginatedRows.length;
        this.CURR_PAGE = 1;
      }
    });
    this.campaignDataResourceService.getPauseCampaignManagerDataUsingGET(this.selectedCustomerId, 'PAUSED').subscribe(res => {
      this.pausedCampaigns = [...res];
      if (this.pausedCampaigns) {
        this.pausedPaginatedRows = PaginationComponent.processPages(this.pausedCampaigns, this.P_PAGES, this.pausedSelectedPageSize)
        this.P_PAGES = this.pausedPaginatedRows.length;
        this.P_CURR_PAGE = 1;
      }
    });
  }

  afterSelectingActivePageSize(event) {
    this.selectedPageSize = event.value;
    this.resetPagination();
  }

  afterSelectingPageSize(event) {
    this.pausedSelectedPageSize = event.value;
    this.resetPagination();
  }


  resetPagination() {
    if (this.activeCampaigns) {
      this.activePaginatedRows = PaginationComponent.processPages(this.activeCampaigns, this.PAGES, this.selectedPageSize)
      this.CURR_PAGE = 1;
      this.PAGES = this.activePaginatedRows.length;
      if (this.elPagination) {
        this.elPagination.resetPage();
      }
    }
    if (this.pausedCampaigns) {
      this.pausedPaginatedRows = PaginationComponent.processPages(this.pausedCampaigns, this.P_PAGES, this.pausedSelectedPageSize)
      this.P_CURR_PAGE = 1;
      this.P_PAGES = this.pausedPaginatedRows.length;
      if (this.elPagination) {
        this.elPagination.resetPage();
      }
    }
  }
  filterClickHandle(e) {
    this.activeSortBy = e;
    let key = '';

    if (this.activeSortBy === 'Sort by Date') {
      key = 'startOn';
    } else if (this.activeSortBy === 'Pending') {
      key = 'status.pending';
    } else if (this.activeSortBy === 'Failed') {
      key = 'status.failed';
    } else if (this.activeSortBy === 'In-Progress') {
      key = 'status.inProgress';
    } else if (this.activeSortBy === 'Complete') {
      key = 'status.complete';
    }


    let sortArr = [...this.activeCampaigns];

    if (key) {
      sortArr.sort((a, b) => {
        let valueA = key.split('.').reduce((obj, prop) => obj[prop], a);
        let valueB = key.split('.').reduce((obj, prop) => obj[prop], b);

        if (typeof valueA === 'string') {
          valueA = new Date(valueA).getTime();
        }
        if (typeof valueB === 'string') {
          valueB = new Date(valueB).getTime();
        }

        return valueA - valueB;
      });
    }

    this.activePaginatedRows = PaginationComponent.processPages(sortArr, this.PAGES, this.selectedPageSize);
    this.PAGES = this.activePaginatedRows.length;
    this.CURR_PAGE = 1;
  }
  pausedFilterClickHandle(e) {
    this.pausedSortBy = e;
    let key = '';

    if (this.pausedSortBy === 'Sort by Date') {
      key = 'startOn';
    } else if (this.pausedSortBy === 'Failed') {
      key = 'status.failed';
    } else if (this.pausedSortBy === 'Paused') {
      key = 'status.paused';
    } else if (this.pausedSortBy === 'Complete') {
      key = 'status.complete';
    }

    let sortArr = [...this.pausedCampaigns];

    if (key) {
      sortArr.sort((a, b) => {
        let valueA = key.split('.').reduce((obj, prop) => obj[prop], a);
        let valueB = key.split('.').reduce((obj, prop) => obj[prop], b);

        if (typeof valueA === 'string') {
          valueA = new Date(valueA).getTime();
        }
        if (typeof valueB === 'string') {
          valueB = new Date(valueB).getTime();
        }

        return valueA - valueB;
      });
    }

    this.pausedPaginatedRows = PaginationComponent.processPages(sortArr, this.P_PAGES, this.pausedSelectedPageSize);
    this.P_PAGES = this.pausedPaginatedRows.length;
    this.P_CURR_PAGE = 1;
  }

  afterActivePageSelected(page) {
    this.CURR_PAGE = page;
  }

  afterPageSelected(page) {
    this.P_CURR_PAGE = page;
  }

  onResumeClick(row) {
    this.rowData = row
    this.resumeConfirmationDialogRef = this.dialog.open(this.resumeConfirmationTemplate, {
      width: '500px',
      disableClose: true,
    });
  }

  onCancelResume() {
    this.resumeConfirmationDialogRef.close();
  }

  onConfirmResume() {
    this.resumeConfirmationDialogRef.close();
    this.pauseCampaignRequestResourceService.resumeCampaignUsingPOST(this.rowData.campaignId).subscribe(
      resp => {
        this.openSuccessPopup(this.rowData.campaignName, 'Resumed');
        this.getTableData();
      },
      error => {
        this.openErrorDialog('Resume', true);
      }
    );
  }

  openErrorDialog(action: string, isApiError: boolean): void {
    this.errorDialogRef = this.dialog.open(this.errorDialogTemplate, {
      width: '644px',
      data: { action, isApiError },
    });

    this.errorDialogRef.afterClosed().subscribe(result => {
    });
  }
  closeErrorDialog(): void {
    if (this.errorDialogRef) {
      this.errorDialogRef.close()
    }
  }
  
  openSuccessPopup(message: string, campaignName: string): void {
    this.successMessage = message;
    this.resumedCampaignName = campaignName;
    this.successPopupDialogRef = this.dialog.open(this.successPopupTemplate, {
      width: '500px',
      disableClose: true,
      backdropClass: 'success-popup-backdrop'
    });

    // Automatically close the popup after 5 seconds
    setTimeout(() => {
      this.closeSuccessPopup();
    }, 5000);
  }

  closeSuccessPopup(): void {
    if (this.successPopupDialogRef) {
      this.successPopupDialogRef.close();
    }
  }
  onPauseClick(row) {
    this.rowData = row;
    this.pauseConfirmationDialogRef = this.dialog.open(this.pauseConfirmationTemplate, {
      width: '644px',
      height: '248px',
      disableClose: true,
    });
  }

  onCancelPause() {
    this.pauseConfirmationDialogRef.close();
  }

  onConfirmPause() {
    this.pauseConfirmationDialogRef.close();
    this.pauseCampaignRequestResourceService.pauseCampaignUsingPOST(this.rowData.campaignId).subscribe(
      resp => {
        this.openPausedSuccessPopup(this.rowData.campaignName, 'Paused');
        this.getTableData();
      },
      error => {
        this.openErrorDialog('Pause', true);
      }
    );
  }
  openPausedSuccessPopup(message: string, campaignName: string): void {
    this.successMessage = message;
    this.pausedCampaignName = campaignName;
    this.pausedsuccessPopupDialogRef = this.dialog.open(this.pausedsuccessPopupTemplate, {
      width: '500px',
      disableClose: true,
      backdropClass: 'success-popup-backdrop'
    });

    // Automatically close the popup after 5 seconds
    setTimeout(() => {
      this.closePausedSuccessPopup();
    }, 5000);
  }

  closePausedSuccessPopup(): void {
    if (this.pausedsuccessPopupDialogRef) {
      this.pausedsuccessPopupDialogRef.close();
    }
  }
  tooltip(row) {
    this.rowData = row;
  }
  onRowClick(rows) {
    this.rowData.Data = rows;
  }

  pageSizeOptionsSelection() {
    this.pageSizeOptions = [];
    let count = 0;
    count = this.activePaginatedRows.length
    if (count <= 7) {
      this.pageSizeOptions.push({ value: 7 });
      this.selectedPageSize = 7;
    } else if (count <= 10) {
      this.pageSizeOptions.push({ value: 10 }, { value: 20 });
      this.selectedPageSize = 10;
    } else if (count <= 30) {
      this.pageSizeOptions.push({ value: 10 }, { value: 20 }, { value: 30 });
      this.selectedPageSize = 30;
    } else if (count <= 50) {
      this.pageSizeOptions.push({ value: 10 }, { value: 20 }, { value: 30 }, { value: 50 });
      this.selectedPageSize = 50;
    } else if (count > 50) {
      this.pageSizeOptions.push({ value: 10 }, { value: 20 }, { value: 30 }, { value: 50 }, { value: 100 });
      this.selectedPageSize = 100;
    }
    if (this.elPagePer) {
      if (this.elPagePer.afterSelected) {
        this.elPagePer.afterSelected.emit(this.selectedPageSize);
      }
    }
  }

  pageSizeOptionsSelectionPaused() {
    this.pageSizeOptionsPaused = [];
    let count = 0;
    count = this.pausedPaginatedRows.length
    if (count <= 7) {
      this.pageSizeOptionsPaused.push({ value: 7 });
      this.pausedSelectedPageSize = 7;
    } else if (count <= 20) {
      this.pageSizeOptionsPaused.push({ value: 10 }, { value: 20 });
      this.pausedSelectedPageSize = 20;
    } else if (count <= 30) {
      this.pageSizeOptionsPaused.push({ value: 10 }, { value: 20 }, { value: 30 });
      this.pausedSelectedPageSize = 30;
    } else if (count <= 50) {
      this.pageSizeOptionsPaused.push({ value: 10 }, { value: 20 }, { value: 30 }, { value: 50 });
      this.pausedSelectedPageSize = 50;
    } else if (count > 50) {
      this.pageSizeOptionsPaused.push({ value: 10 }, { value: 20 }, { value: 30 }, { value: 50 }, { value: 100 });
      this.pausedSelectedPageSize = 100;
    }
    if (this.elPagePer) {
      if (this.elPagePer.afterSelected) {
        this.elPagePer.afterSelected.emit(this.pausedSelectedPageSize);
      }
    }
  }

  getAlertData() {
    this.campaignDataResourceService.getCampaignalertsUsingGET().subscribe(
      (resp) => {
        this.alertsData = resp.map(alert => ({
          ...alert,
        }));
      },
      (error) => {
        console.error("Error fetching alerts:", error);
        this.alertsData = [];
      }
    );
  }

  onApproveClick(alert: any) {
    this.selectedAlert = alert;
    this.approveConfirmationDialogRef = this.dialog.open(this.approveConfirmationTemplate, {
      width: '500px',
      disableClose: true,
      panelClass: 'centered-dialog'
    });
  }

  onRejectClick(alert: any) {
    this.selectedAlert = alert;
    this.rejectConfirmationDialogRef = this.dialog.open(this.rejectConfirmationTemplate, {
      width: '500px',
      disableClose: true,
      panelClass: 'centered-dialog'
    });
  }

  confirmApprove() {
    if (this.selectedAlert && this.selectedAlert.campaignId) {
      const campaignId = [this.selectedAlert.campaignId];
      const campaignApprovalReqDTO: CampaignApprovalReqDTO = {
        campaignIds: campaignId,
      };
      this.campaignDataResourceService.approvePendingCampaignsUsingPOST(campaignApprovalReqDTO, 'body')
        .subscribe(
          (response) => {
            this.approveConfirmationDialogRef.close();
            this.openApproveSuccessPopup();
            setTimeout(() => {
              this.getTableData(); 
              this.getAlertData(); 
            }, 1500);
          }
        );
    } else {
      this.approveConfirmationDialogRef.close();
    }
  }

  confirmReject() {
    if (this.selectedAlert && this.selectedAlert.campaignId) {
      const campaignId = [this.selectedAlert.campaignId];
      const campaignApprovalReqDTO: CampaignApprovalReqDTO = {
        campaignIds: campaignId,
      };
      this.campaignDataResourceService.rejectPendingCampaignsUsingPOST(campaignApprovalReqDTO, 'body')
        .subscribe(
          (response) => {
            this.rejectConfirmationDialogRef.close();
            this.openRejectSuccessPopup();
            setTimeout(() => {
              this.getAlertData();
              this.getTableData();
            },1500)
          }
        );
    } else {
      this.rejectConfirmationDialogRef.close();
    }
  }

  onViewClick(item: any) {
    if (item.severity === 'HIGH') {
      this.router.navigate(['/screens/campaign-management/software-details', item.campaignId]);
    }
  }


  cancelApprove() {
    this.approveConfirmationDialogRef.close();
  }

  cancelReject() {
    this.rejectConfirmationDialogRef.close();
  }
  openApproveSuccessPopup(): void {
    this.approveSuccessPopupDialogRef = this.dialog.open(this.approveSuccessPopupTemplate, {
      width: '500px',
      backdropClass: 'success-popup-backdrop',
      panelClass: 'success-popup-panel'
    });

    setTimeout(() => {
      this.closeApproveSuccessPopup();
    }, 5000);
  }

  closeApproveSuccessPopup(): void {
    if (this.approveSuccessPopupDialogRef) {
      this.approveSuccessPopupDialogRef.close();
    }
  }

  openRejectSuccessPopup(): void {
    this.rejectSuccessPopupDialogRef = this.dialog.open(this.rejectSuccessPopupTemplate, {
      width: '500px',
      backdropClass: 'success-popup-backdrop',
      panelClass: 'success-popup-panel'
    });

    setTimeout(() => {
      this.closeRejectSuccessPopup();
    }, 5000);
  }

  closeRejectSuccessPopup(): void {
    if (this.rejectSuccessPopupDialogRef) {
      this.rejectSuccessPopupDialogRef.close();
    }
  }

}