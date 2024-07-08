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
  viewAllbtn=true;
  showActiveCampaign=true;
  showPausedCampaign=true;
  currentView: 'dashboard' | 'active' | 'paused' = 'dashboard';
  activeCampaigns = [];
  pausedCampaigns = [];
  searchTerm="";
  filteredActiveCampaigns=this.activeCampaigns;
  filteredPausedCampaigns=this.pausedCampaigns;

  rows: any[] = [];
  activePaginatedRows: any[] = [];
  pausedPaginatedRows: any[] = [];

  // pagination for active
  CURR_PAGE = 1;
  PAGES = 0;
  pageSizeOptions = [
    { value: "5" },
    { value: "10" },
    { value: "15" },
    { value: "20" },
    { value: "25" }];
  selectedPageSize = 5;

  //pagination for paused 
  P_CURR_PAGE = 1;
  P_PAGES = 0;
  pageSizeOptionsPaused = [
    { value: "5" },
    { value: "10" },
    { value: "15" },
    { value: "20" },
    { value: "25" }];
  pausedSelectedPageSize = 5;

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
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data?.customerId;
      if (this.selectedCustomerId) {
        this.initializeViewAndData();
      }
    });
    this.getAlertData();
    this.dialog.afterOpened.subscribe(() => {      
      document.body.classList.add('popup-open');    
    });     
    this.dialog.afterAllClosed.subscribe(() => {       
      document.body.classList.remove('popup-open');     
    });
  }

  initializeViewAndData() {
    this.route.queryParams.subscribe(params => {
      const view = params['view'];
      const pageSize = params['pageSize'] ? parseInt(params['pageSize'], 10) : null;

      if (view === 'active') {
        this.viewAllTable('active', true, pageSize);
      } else if (view === 'paused') {
        this.viewAllTable('paused', true, pageSize);
      } else {
        this.showBothTables(true);
      }
    });
  }

  viewAllTable(campaign: 'active' | 'paused', isInitialLoad: boolean = false, pageSize?: number) {
    this.viewAllbtn = false;
    this.showActiveCampaign = campaign === 'active';
    this.showPausedCampaign = campaign === 'paused';
    
    if (campaign === 'paused') {
      this.pausedSelectedPageSize = pageSize || this.pausedCampaigns.length || this.pausedSelectedPageSize;
      this.getPausedTableData(this.pausedSelectedPageSize);
    } else {
      this.selectedPageSize = pageSize || this.activeCampaigns.length || this.selectedPageSize;
      this.getActiveTableData(this.selectedPageSize);
    }
    
    if (!isInitialLoad) {
      this.router.navigate([], {
        relativeTo: this.route,
        queryParams: { view: campaign, pageSize: campaign === 'active' ? this.selectedPageSize : this.pausedSelectedPageSize },
        queryParamsHandling: 'merge'
      });
    }
  }
  
  showBothTables(isInitialLoad: boolean = false) {
    this.viewAllbtn = true;
    this.showActiveCampaign = true;
    this.showPausedCampaign = true;
    this.pausedSelectedPageSize = this.selectedPageSize = 5;
    this.getTableData();
    this.searchTerm = "";
    
    if (!isInitialLoad) {
      this.router.navigate([], {
        relativeTo: this.route,
        queryParams: { view: null, pageSize: null },
        queryParamsHandling: 'merge'
      });
    }
  }


  getTableData() {
    this.activePaginatedRows = [];
    this.getActiveTableData();
    this.getPausedTableData();
  }

  getActiveTableData(pageSize: number = this.selectedPageSize) {
    this.campaignDataResourceService.getCampaignManagerDataUsingGET(this.selectedCustomerId, this.status).subscribe(res => {
      this.activeCampaigns = [...res];
      this.filteredActiveCampaigns = this.activeCampaigns;
      if (this.activeCampaigns) {
        this.selectedPageSize = pageSize;
        this.activePaginatedRows = PaginationComponent.processPages(this.activeCampaigns, this.PAGES, this.selectedPageSize)
        this.PAGES = this.activePaginatedRows.length;
        this.CURR_PAGE = 1;
      }
    });
  }

  getPausedTableData(pageSize: number = this.pausedSelectedPageSize) {
    this.campaignDataResourceService.getPauseCampaignManagerDataUsingGET(this.selectedCustomerId, 'PAUSED').subscribe(res => {
      this.pausedCampaigns = [...res];
      this.filteredPausedCampaigns=this.pausedCampaigns;
      if (this.pausedCampaigns) {
        this.pausedSelectedPageSize = pageSize;
        this.pausedPaginatedRows = PaginationComponent.processPages(this.pausedCampaigns, this.P_PAGES, this.pausedSelectedPageSize)
        this.P_PAGES = this.pausedPaginatedRows.length;
        this.P_CURR_PAGE = 1;
      }
    });
  }

  onSearchInput(campaign) {
    if (campaign == 'active') {
      if (this.searchTerm) {
        this.filteredActiveCampaigns = this.activeCampaigns.filter(campaign =>
          campaign.campaignName.toLowerCase().includes(this.searchTerm.toLowerCase())
        );
      } else {
        this.filteredActiveCampaigns = [...this.activeCampaigns];
      }
      this.activePaginatedRows = PaginationComponent.processPages(this.filteredActiveCampaigns, this.PAGES, this.selectedPageSize);
    }
    else {
      if (this.searchTerm) {
        this.filteredPausedCampaigns = this.pausedCampaigns.filter(campaign =>
          campaign.campaignName.toLowerCase().includes(this.searchTerm)
        );
      } else {
        this.filteredPausedCampaigns = [...this.pausedCampaigns];
      }
      this.pausedPaginatedRows = PaginationComponent.processPages(this.filteredPausedCampaigns, this.P_PAGES, this.pausedSelectedPageSize);
    }
  }

  afterSelectingActivePageSize(event) {
    this.selectedPageSize = event.value;
    this.resetPagination();
    this.updateUrlParams();
  }

  afterSelectingPageSize(event) {
    this.pausedSelectedPageSize = event.value;
    this.resetPagination();
    this.updateUrlParams();
  }

  updateUrlParams() {
    const currentView = this.showActiveCampaign && !this.showPausedCampaign ? 'active' : 
                        (this.showPausedCampaign && !this.showActiveCampaign ? 'paused' : null);
    const pageSize = currentView === 'active' ? this.selectedPageSize : 
                     (currentView === 'paused' ? this.pausedSelectedPageSize : null);

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { view: currentView, pageSize: pageSize },
      queryParamsHandling: 'merge'
    });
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
  /*
    // jscpd:ignore-start
  */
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
  /*
    // jscpd:ignore-end
  */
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
      disableClose: false,
      hasBackdrop: true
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
      disableClose: false,
      backdropClass: 'success-popup-backdrop',
      hasBackdrop: true
    });

    // // Automatically close the popup after 5 seconds
    setTimeout(() => {
      this.closeSuccessPopup();
    }, 5000);
  }

  closeSuccessPopup(): void {
    if (this.successPopupDialogRef) {
      this.successPopupDialogRef.close();
      this.successPopupDialogRef = null;
    }
  }
  onPauseClick(row) {
    this.rowData = row;
    this.pauseConfirmationDialogRef = this.dialog.open(this.pauseConfirmationTemplate, {
      width: '644px',
      height: '248px',
      disableClose: false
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
      disableClose: false,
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
      disableClose: false,
      panelClass: 'centered-dialog'
    });
  }

  onRejectClick(alert: any) {
    this.selectedAlert = alert;
    this.rejectConfirmationDialogRef = this.dialog.open(this.rejectConfirmationTemplate, {
      width: '500px',
      disableClose: false,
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