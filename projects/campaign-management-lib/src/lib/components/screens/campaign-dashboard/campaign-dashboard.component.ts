import { Component, OnInit, ViewChild, TemplateRef } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { ErrorPopup, IntercomService, PaginationComponent, SuccessPopup } from 'common-lib';
import { BatchDetailResourceService, CampaignDataResourceService, PauseCampaignRequestResourceService } from 'api-lib';
import { Subscription } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { CampaignApprovalReqDTO } from 'api-lib/model/campaignApprovalReqDTO';
import { CampaignChangeConfirmationPopupComponent } from '../../popups/campaign-change-confirmation-popup/campaign-change-confirmation-popup.component';
import { CampaignConfirmationPopupComponent } from '../../popups/campaign-confirmation-popup/campaign-confirmation-popup.component';

@Component({
  selector: 'lib-campaign-dashboard',
  templateUrl: './campaign-dashboard.component.html',
  styleUrls: ['./campaign-dashboard.component.scss'],
})
export class CampaignDashboardComponent implements OnInit {

  SORT_BY_DATE = 'CAMPAIGN_MANAGER_DASHBOARD.SORT_BY_DATE';
  PENDING = 'CAMPAIGN_MANAGER_DASHBOARD.PENDING';
  FAILED = 'CAMPAIGN_MANAGER_DASHBOARD.FAILED';
  IN_PROGRESS = 'CAMPAIGN_MANAGER_DASHBOARD.IN_PROGRESS';
  COMPLETE = 'CAMPAIGN_MANAGER_DASHBOARD.COMPLETE';
  PAUSED = 'CAMPAIGN_MANAGER_DASHBOARD.PAUSED';

  ColumnMode = ColumnMode;
  @ViewChild('dgnRowPerPage') elPagePer: any;
  @ViewChild('ndgFPg') elPagination: any;
  resumeConfirmationDialogRef: MatDialogRef<any>;
  errorDialogRef: MatDialogRef<any>;
  approveSuccessPopupDialogRef: MatDialogRef<any>;
  rejectSuccessPopupDialogRef: MatDialogRef<any>;
  pauseConfirmationDialogRef: MatDialogRef<any>;
  sortFilterArray = [this.SORT_BY_DATE, this.PENDING, this.FAILED, this.IN_PROGRESS, this.COMPLETE];
  pausedsortFilterArray = [this.SORT_BY_DATE, this.FAILED, this.PAUSED, this.COMPLETE];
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
    this.activeSortBy=this.pausedSortBy='';
    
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
    this.activeSortBy=this.pausedSortBy='';
    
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
        this.selectedPageSize = this.viewAllbtn ? this.selectedPageSize:this.activeCampaigns.length;
        this.activePaginatedRows =  PaginationComponent.processPages(this.activeCampaigns, this.PAGES, this.selectedPageSize);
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
        this.pausedSelectedPageSize = this.viewAllbtn ? this.pausedSelectedPageSize:this.pausedCampaigns.length;
        this.pausedPaginatedRows = PaginationComponent.processPages(this.pausedCampaigns, this.P_PAGES, this.pausedSelectedPageSize);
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
          campaign.campaignName.toLowerCase().includes(this.searchTerm.toLowerCase())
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

    if (this.activeSortBy === this.SORT_BY_DATE) {
      key = 'startOn';
    } else if (this.activeSortBy ===  this.PENDING) {
      key = 'status.pending';
    } else if (this.activeSortBy === this.FAILED) {
      key = 'status.failed';
    } else if (this.activeSortBy === this.IN_PROGRESS) {
      key = 'status.inProgress';
    } else if (this.activeSortBy === this.COMPLETE) {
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

    if (this.pausedSortBy === this.SORT_BY_DATE) {
      key = 'startOn';
    } else if (this.pausedSortBy === this.FAILED) {
      key = 'status.failed';
    } else if (this.pausedSortBy === this.PAUSED) {
      key = 'status.paused';
    } else if (this.pausedSortBy === this.COMPLETE) {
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

  afterActivePageSelected(page : any) {
    this.CURR_PAGE = page;
  }

  afterPageSelected(page : any) {
    this.P_CURR_PAGE = page;
  }

  onResumeClick(row) {
    this.rowData = row;
    this.resumeConfirmationDialogRef = this.dialog.open(CampaignChangeConfirmationPopupComponent, {
      data:{
        campaign:this.rowData.campaignName,
        resuming:true
      },
      backdropClass: "blur-background"
    });
    this.resumeConfirmationDialogRef.afterClosed().subscribe(result=>{
      if(result)
      {
        this.onConfirmResume();
        this.searchTerm="";
      }
    })
  }

  onConfirmResume() {
    this.pauseCampaignRequestResourceService.resumeCampaignUsingPOST(this.rowData.campaignId).subscribe(
      resp => {
        this.successPopupDialogRef = this.dialog.open(SuccessPopup, {
          data:{
            closable:false,
            title:`Campaign Resumed`,
            message:`${this.rowData.campaignName} has been successfully added in the Active Campaigns list.`
          },
          backdropClass: "blur-background"
        });
        this.closePopup(this.successPopupDialogRef);
        this.getTableData();
      },
      error => {
        this.openErrorDialog('Resume', true);
      }
    );
  }

  openErrorDialog(action: string, isApiError: boolean): void {
    const errorMessage = isApiError ? `An error occurred while trying to ${action.toLowerCase()} the ${this.rowData.campaignName}, Please try again later.`:`${this.rowData.campaignName} could not be ${action.toLowerCase()}d. Please try again later.`;
    this.errorDialogRef = this.dialog.open(ErrorPopup, {
      data:{
        closable:false,
        title:`Error`,
        message:errorMessage
      },
      backdropClass: "blur-background"
    });
    this.closePopup(this.errorDialogRef);
  }
  
  onPauseClick(row) {
    this.rowData = row;
    this.pauseConfirmationDialogRef = this.dialog.open(CampaignChangeConfirmationPopupComponent, {
      data:{
        campaign:this.rowData.campaignName,
        resuming:false
      },
      backdropClass: "blur-background"
    });
    this.pauseConfirmationDialogRef.afterClosed().subscribe(result=>{
      if(result)
      {
        this.onConfirmPause();
        this.searchTerm="";
      }
    });
  }

  onConfirmPause() {
    this.pauseCampaignRequestResourceService.pauseCampaignUsingPOST(this.rowData.campaignId).subscribe(
      resp => {
        this.successPopupDialogRef = this.dialog.open(SuccessPopup, {
          data:{
            closable:false,
            title:`Campaign Paused`,
            message:`${this.rowData.campaignName} has been successfully added in the Paused Campaigns list.`
          },
          backdropClass: "blur-background"
        });
        this.closePopup(this.successPopupDialogRef);
        this.getTableData();
      },
      error => {
        this.openErrorDialog('Pause', true);
      }
    );
  }

  closePopup(popupRef){
    setTimeout(() => {
      popupRef.close();
    }, 3000);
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
    this.approveConfirmationDialogRef = this.dialog.open(CampaignConfirmationPopupComponent, {
      data:{
        alert,
        isApprovalRequest:true
      },
      backdropClass: "blur-background"
    });
    this.approveConfirmationDialogRef.afterClosed().subscribe(result=>{
      if(result)
      {
        this.confirmApprove();
      }
    });
  }

  onRejectClick(alert: any) {
    this.selectedAlert = alert;
    this.rejectConfirmationDialogRef = this.dialog.open(CampaignConfirmationPopupComponent, {
      data:{
        alert,
        isApprovalRequest:false
      },
      backdropClass: "blur-background"
    });
    this.rejectConfirmationDialogRef.afterClosed().subscribe(result=>{
      if(result)
      {
        this.confirmReject();
      }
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
            this.openApproveSuccessPopup(this.selectedAlert);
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
            this.openRejectSuccessPopup(this.selectedAlert);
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

  openApproveSuccessPopup(alert): void {
    this.approveSuccessPopupDialogRef = this.dialog.open(SuccessPopup, {
      data:{
        closable:false,
        title:`Campaign Added`,
        message:`${alert?.displayMessage} has been successfully added in Active Campaigns list..`
      },
      backdropClass: "blur-background"
    });
    this.closePopup(this.approveSuccessPopupDialogRef);
  }

  openRejectSuccessPopup(alert): void {
    this.rejectSuccessPopupDialogRef = this.dialog.open(SuccessPopup, {
      data:{
        closable:false,
        title:`Campaign Rejected`,
        message:`${alert?.displayMessage} has been successfully rejected from Alerts & Notifications.`
      },
      backdropClass: "blur-background"
    });
    this.closePopup(this.rejectSuccessPopupDialogRef);
  }

}