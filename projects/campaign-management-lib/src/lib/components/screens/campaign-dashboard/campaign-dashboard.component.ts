import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { ErrorPopup, IntercomService, PaginationComponent, SuccessPopup } from 'common-lib';
import { CampaignDataResourceService, PauseCampaignRequestResourceService,UserResourceService, PackageDataResourceService } from 'api-lib';
import { Subscription } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { CampaignApprovalReqDTO } from 'api-lib/model/campaignApprovalReqDTO';
import { CampaignChangeConfirmationPopupComponent } from '../../popups/campaign-change-confirmation-popup/campaign-change-confirmation-popup.component';
import { CampaignConfirmationPopupComponent } from '../../popups/campaign-confirmation-popup/campaign-confirmation-popup.component';
import { MatSelect } from '@angular/material/select';
import { IQuickLinksData } from 'api-lib/model/iQuickLinksData';
import { TranslateService } from '@ngx-translate/core';
import { PackageDataUpdateReqDTO } from 'api-lib/model/packageDataUpdateReqDTO';

@Component({
  selector: 'lib-campaign-dashboard',
  templateUrl: './campaign-dashboard.component.html',
  styleUrls: ['./campaign-dashboard.component.scss'],
})
export class CampaignDashboardComponent implements OnInit {
 /*
    // jscpd:ignore-start
  */
  SORT_BY_DATE = 'CAMPAIGN_MANAGER_DASHBOARD.SORT_BY_DATE';
  PENDING = 'CAMPAIGN_MANAGER_DASHBOARD.PENDING';
  FAILED = 'CAMPAIGN_MANAGER_DASHBOARD.FAILED';
  IN_PROGRESS = 'CAMPAIGN_MANAGER_DASHBOARD.IN_PROGRESS';
  COMPLETE = 'CAMPAIGN_MANAGER_DASHBOARD.COMPLETE';
  PAUSED = 'CAMPAIGN_MANAGER_DASHBOARD.PAUSED';

  breadCrumb = 'CAMPAIGN_MANAGER_DASHBOARD.BREADCRUMB';

  ColumnMode = ColumnMode;
  @ViewChild('dgnRowPerPage') elPagePer: any;
  @ViewChild('ndgFPg') elPagination: any;
  @ViewChild('activeSelect') activeSelect: MatSelect;
  @ViewChild('pausedSelect') pausedSelect: MatSelect;

  resumeConfirmationDialogRef: MatDialogRef<any>;
  errorDialogRef: MatDialogRef<any>;
  approveSuccessPopupDialogRef: MatDialogRef<any>;
  rejectSuccessPopupDialogRef: MatDialogRef<any>;
  pauseConfirmationDialogRef: MatDialogRef<any>;
  sortFilterArray = ['CAMPAIGN_MANAGER_DASHBOARD.SORT_BY_DATE', 'CAMPAIGN_MANAGER_DASHBOARD.PENDING', 'CAMPAIGN_MANAGER_DASHBOARD.IN_PROGRESS', 'CAMPAIGN_MANAGER_DASHBOARD.COMPLETE','CAMPAIGN_MANAGER_DASHBOARD.FAILED'];
  pausedsortFilterArray = ['CAMPAIGN_MANAGER_DASHBOARD.SORT_BY_DATE', 'CAMPAIGN_MANAGER_DASHBOARD.PAUSED', 'CAMPAIGN_MANAGER_DASHBOARD.COMPLETE','CAMPAIGN_MANAGER_DASHBOARD.FAILED'];
  activeSortBy: string | null = null;
  pausedSortBy: string | null = null;
  quickLinks: IQuickLinksData[] = [];
  rowData;
  selectedItem: any;
  successMessage: string;
  resumedCampaignName: string;
  successPopupDialogRef: MatDialogRef<any>;
  originalActiveCampaigns: any[] = [];
  originalPausedCampaigns: any[] = [];
  pausedCampaignName: string;
  pausedsuccessPopupDialogRef: MatDialogRef<any>;
  approveConfirmationDialogRef: MatDialogRef<any>;
  rejectConfirmationDialogRef: MatDialogRef<any>;
  selectedAlert: any;
  viewAllbtn=true;
  showActiveCampaign=true;
  showPausedCampaign=true;
  isResetActiveForActive = false;
  isResetActiveForPaused = false;
  isViewAll: boolean = true;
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
    private userResourceService: UserResourceService,
    private router: Router,
    private route: ActivatedRoute,
    private translateService:TranslateService,
    private packageDataService: PackageDataResourceService
  ) { }

  ngOnInit(): void {
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data?.customerId;
      if (this.selectedCustomerId) {
        this.initializeViewAndData();
        this.getQuickLinks();
        this.getAlertData();
        this.getTableData();
      }
    });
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
    this.activeSortBy=this.pausedSortBy=null;
    this.isResetActiveForPaused = this.isResetActiveForActive = false;

    
    if (campaign === 'paused') {
      this.pausedSelectedPageSize = pageSize || this.pausedCampaigns.length || this.pausedSelectedPageSize;
      this.getPausedTableData(this.pausedSelectedPageSize);
      this.breadCrumb='CAMPAIGN_MANAGER_DASHBOARD.PAUSED_CAMPAIGN_MANAGER.BREADCRUMB';
    } else {
      this.selectedPageSize = pageSize || this.activeCampaigns.length || this.selectedPageSize;
      this.getActiveTableData(this.selectedPageSize);
      this.breadCrumb='CAMPAIGN_MANAGER_DASHBOARD.ACTIVE_CAMPAIGN_MANAGER.BREADCRUMB';
    }
    
    if (!isInitialLoad) {
      this.router.navigate([], {
        relativeTo: this.route,
        queryParams: { view: campaign, pageSize: campaign === 'active' ? this.selectedPageSize : this.pausedSelectedPageSize },
        queryParamsHandling: 'merge'
      });
    }
  }
  getQuickLinks() {
    this.userResourceService.getQuickLinksUsingGET().subscribe(
      response => {
        this.quickLinks=response;
      }
    );
  }
  
  showBothTables(isInitialLoad: boolean = false) {
    this.viewAllbtn = true;
    this.showActiveCampaign = true;
    this.showPausedCampaign = true;
    this.pausedSelectedPageSize = this.selectedPageSize = 5;
    this.getTableData();
    this.searchTerm = "";
    this.activeSortBy=this.pausedSortBy=null;
    this.isResetActiveForPaused = this.isResetActiveForActive = false;
    
    this.breadCrumb='CAMPAIGN_MANAGER_DASHBOARD.BREADCRUMB';
    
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
      this.applyFilters('active');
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
      this.applyFilters('paused');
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
    // jscpd:ignore-start// case 'Failed': key = 'status.failed'; break;
  */
    applyFilters(type: 'active' | 'paused') {
      let campaigns = type === 'active' ? [...this.activeCampaigns] : [...this.pausedCampaigns];
      let sortBy = type === 'active' ? this.activeSortBy : this.pausedSortBy;
  
      if (sortBy) {
        let key = '';
        switch (sortBy) {
          case 'CAMPAIGN_MANAGER_DASHBOARD.SORT_BY_DATE': key = 'startOn'; break;
          case 'CAMPAIGN_MANAGER_DASHBOARD.PENDING': key = 'status.pending'; break;
          case 'CAMPAIGN_MANAGER_DASHBOARD.FAILED': key = 'status.failed'; break;
          case 'CAMPAIGN_MANAGER_DASHBOARD.IN_PROGRESS': key = 'status.inProgress'; break;
          case 'CAMPAIGN_MANAGER_DASHBOARD.COMPLETE': key = 'status.complete'; break;
          case 'CAMPAIGN_MANAGER_DASHBOARD.PAUSED': key = 'status.paused'; break;
        }
  
        campaigns.sort((a, b) => {
          let valueA = key === 'startOn' ? new Date(a[key]).getTime() : key.split('.').reduce((obj, prop) => obj[prop], a);
          let valueB = key === 'startOn' ? new Date(b[key]).getTime() : key.split('.').reduce((obj, prop) => obj[prop], b);
          return valueB - valueA; // Descending order for all sort options
        });
      } else {
        // Default sorting (ascending order by date) when no sort option is selected or after reset
        campaigns.sort((a, b) => new Date(a.startOn).getTime() - new Date(b.startOn).getTime());
      }
  
      // Update paginated rows
      if (type === 'active') {
        this.filteredActiveCampaigns = campaigns;
        this.activePaginatedRows = PaginationComponent.processPages(campaigns, this.PAGES, this.selectedPageSize);
        this.PAGES = this.activePaginatedRows.length;
        this.CURR_PAGE = 1;
      } else {
        this.filteredPausedCampaigns = campaigns;
        this.pausedPaginatedRows = PaginationComponent.processPages(campaigns, this.P_PAGES, this.pausedSelectedPageSize);
        this.P_PAGES = this.pausedPaginatedRows.length;
        this.P_CURR_PAGE = 1;
      }
    }
  
    resetFilter(type: 'active' | 'paused') {
      if (type === 'active') {
        this.activeSortBy = null;
        this.filteredActiveCampaigns = [...this.activeCampaigns];
        this.isResetActiveForActive = false;
      } else {
        this.pausedSortBy = null;
        this.filteredPausedCampaigns = [...this.pausedCampaigns];
        this.isResetActiveForPaused = false;
      }
      this.applyFilters(type); // This will apply the default ascending sort
    }
  
    filterClickHandle(e) {
      this.activeSortBy = e;
      this.isResetActiveForActive = true;
      this.applyFilters('active');
    }
  
    pausedFilterClickHandle(e) { 
      this.pausedSortBy = e;
      this.isResetActiveForPaused = true;
      this.applyFilters('paused');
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
        const titleStr = this.translateService.instant('CAMPAIGN_MANAGER_DASHBOARD.CAMPAIGN_RESUMED');
        const messageStr = this.translateService.instant('CAMPAIGN_MANAGER_DASHBOARD.CAMPAIGN_ADDED_SUCCESS', {campaign:this.rowData.campaignName});
        this.successPopupDialogRef = this.dialog.open(SuccessPopup, {
          data:{
            closable:true,
            title: titleStr,
            message:messageStr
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
    let errorMessage='';
    if(action === 'Resume'){
      errorMessage = this.translateService.instant('RESUME_ERROR_MSG',{campaign:this.rowData.campaignName})
    }else{
      errorMessage = this.translateService.instant('PAUSE_ERROR_MSG',{campaign:this.rowData.campaignName})
    }
    const errorStr = this.translateService.instant('COMMON.ERROR_TITLE');

    this.errorDialogRef = this.dialog.open(ErrorPopup, {
      data:{
        closable:true,
        title:errorStr,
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
        const titleStr = this.translateService.instant('CAMPAIGN_MANAGER_DASHBOARD.CAMPAIGN_PAUSED');
        const messageStr = this.translateService.instant('CAMPAIGN_MANAGER_DASHBOARD.CAMPAIGN_PAUSED_SUCCESS', {campaign:this.rowData.campaignName});

        this.successPopupDialogRef = this.dialog.open(SuccessPopup, {
          data:{
            closable:true,
            title:titleStr,
            message:messageStr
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
    // setTimeout(() => {
    //   popupRef.close();
    // }, 3000);
  }


  tooltip(row) {
    this.rowData = row;
  }
  onRowClick(rows) {
    this.rowData.Data = rows;
  }

  

  getAlertData() {
    this.campaignDataResourceService.getCampaignalertsUsingGET(this.selectedCustomerId).subscribe(
      (resp) => {
        this.alertsData = resp.map(alert => ({
          ...alert,
        }));
      },
      (error) => {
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
    if (this.selectedAlert?.type === 'campaign') {
      // if type is campaign
      if (this.selectedAlert && this.selectedAlert.id) {
        const campaignId = [this.selectedAlert.id];
        const campaignApprovalReqDTO: CampaignApprovalReqDTO = {
          campaignIds: campaignId,
        };
        this.campaignDataResourceService.approvePendingCampaignsUsingPOST(campaignApprovalReqDTO, 'body')
          .subscribe(
            (response) => {
              this.approveConfirmationDialogRef.close();
              this.openApproveSuccessPopup(this.selectedAlert,'campaign');
              setTimeout(() => {
                this.getTableData(); 
                this.getAlertData(); 
              }, 1500);
            }
          );
      } else {
        this.approveConfirmationDialogRef.close();
      }
    } else if (this.selectedAlert?.type === 'package') {
      // if type is campaign
      if (this.selectedAlert && this.selectedAlert.id) {
        const packageIds = [this.selectedAlert.id];
        const pkgDataUpdateReqDTO: PackageDataUpdateReqDTO = {
          packageDataIds: packageIds,
          packageStatus: 'approved',
        };

        this.packageDataService.updateStatusForMultiplePackageDataUsingPUT(pkgDataUpdateReqDTO, 'body')
          .subscribe(
            (response) => {
              this.approveConfirmationDialogRef.close();
              this.openApproveSuccessPopup(this.selectedAlert,'package');
              setTimeout(() => {
                this.getAlertData();
              }, 1500);
            }
          );
      } else {
        this.approveConfirmationDialogRef.close();
      } 
    }
  }

  confirmReject() {
    if (this.selectedAlert?.type === 'campaign') {
      // if type is campaign
      if (this.selectedAlert && this.selectedAlert.id) {
        const campaignId = [this.selectedAlert.id];
        const campaignApprovalReqDTO: CampaignApprovalReqDTO = {
          campaignIds: campaignId,
        };
        this.campaignDataResourceService.rejectPendingCampaignsUsingPOST(campaignApprovalReqDTO, 'body')
          .subscribe(
            (response) => {
              this.rejectConfirmationDialogRef.close();
              this.openRejectSuccessPopup(this.selectedAlert, 'campaign');
              setTimeout(() => {
                this.getAlertData();
                this.getTableData();
              }, 1500)
            }
          );
      } else {
        this.rejectConfirmationDialogRef.close();
      }
    } else if (this.selectedAlert?.type === 'package') {
      if (this.selectedAlert && this.selectedAlert.id) {
        const packageIds = [this.selectedAlert.id];
        const pkgDataUpdateReqDTO: PackageDataUpdateReqDTO = {
          packageDataIds: packageIds,
          packageStatus: 'rejected',
        };
        this.packageDataService.updateStatusForMultiplePackageDataUsingPUT(pkgDataUpdateReqDTO, 'body')
          .subscribe(
            (response) => {
              this.rejectConfirmationDialogRef.close();
              this.openRejectSuccessPopup(this.selectedAlert, 'package');
              setTimeout(() => {
                this.getAlertData();
              }, 1500)
            }
          );
      } else {
        this.rejectConfirmationDialogRef.close();
      }
    }
  }

  onViewClick(item: any) {
    if (item.severity === 'HIGH') {
      this.router.navigate(['/screens/remote-software-management/software-details', item.id]);
    }
  }

  openApproveSuccessPopup(alert, type): void {

    const titleStr = type === 'campaign' ? this.translateService.instant('CAMPAIGN_MANAGER_DASHBOARD.CAMPAIGN_ADDED') :
      this.translateService.instant('CAMPAIGN_MANAGER_DASHBOARD.PACKAGE_ADDED');;

    const messageStr = type === 'campaign' ? this.translateService.instant('CAMPAIGN_MANAGER_DASHBOARD.CAMPAIGN_ADDED_SUCCESS', { campaign: alert?.displayMessage }) :
      this.translateService.instant('CAMPAIGN_MANAGER_DASHBOARD.PACKAGE_ADDED_SUCCESS', { package: alert?.displayMessage })

    this.approveSuccessPopupDialogRef = this.dialog.open(SuccessPopup, {
      data:{
        closable:true,
        title:titleStr,
        message:messageStr
      },
      backdropClass: "blur-background"
    });
    this.closePopup(this.approveSuccessPopupDialogRef);
  }

  openRejectSuccessPopup(alert, type): void {
    const titleStr = type === 'campaign' ? this.translateService.instant('CAMPAIGN_MANAGER_DASHBOARD.CAMPAIGN_REJECTED') :
      this.translateService.instant('CAMPAIGN_MANAGER_DASHBOARD.PACKAGE_REJECTED');
    const messageStr = type === 'campaign' ? this.translateService.instant('CAMPAIGN_MANAGER_DASHBOARD.CAMPAIGN_REJECTED_SUCCESS_ALERTS', { campaign: alert?.displayMessage }) :
      this.translateService.instant('CAMPAIGN_MANAGER_DASHBOARD.PACKAGE_REJECTED_SUCCESS_ALERTS', { package: alert?.displayMessage });

    this.rejectSuccessPopupDialogRef = this.dialog.open(SuccessPopup, {
      data:{
        closable:true,
        title:titleStr,
        message:messageStr
      },
      backdropClass: "blur-background"
    });
    this.closePopup(this.rejectSuccessPopupDialogRef);
  }

  onScroll(){    
    this.rowData = null;
  }

}
/*
    // jscpd:ignore-end
  */
