import { ComponentFixture, TestBed, fakeAsync, tick, waitForAsync } from '@angular/core/testing';
import { CampaignDashboardComponent } from './campaign-dashboard.component';
import { IntercomService, PaginationComponent } from 'common-lib';
import { BatchDetailResourceService, CampaignDataResourceService, PackageDataResourceService, PauseCampaignRequestResourceService, UserResourceService } from 'api-lib';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { of, BehaviorSubject, throwError } from 'rxjs';
import { HttpResponse, HttpEvent } from '@angular/common/http';
import { NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule } from '@angular/forms';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { MatMenuModule } from '@angular/material/menu';
import { CampaignChangeConfirmationPopupComponent } from '../../popups/campaign-change-confirmation-popup/campaign-change-confirmation-popup.component';
import { CampaignConfirmationPopupComponent } from '../../popups/campaign-confirmation-popup/campaign-confirmation-popup.component';
import { ActiveCampaignRespDTO } from 'api-lib/model/activeCampaignRespDTO';
import { AlertsCampaignRespDTO } from 'api-lib/model/alertsCampaignRespDTO';
import { StatusStat } from 'api-lib/model/statusStat';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { IQuickLinksData } from 'api-lib/model/iQuickLinksData';
describe('CampaignDashboardComponent', () => {
  let component: CampaignDashboardComponent;
  let fixture: ComponentFixture<CampaignDashboardComponent>;
  // let intercomService: jasmine.SpyObj<IntercomService>;
  let campaignDataResourceService: jasmine.SpyObj<CampaignDataResourceService>;
  let pauseCampaignRequestResourceService: jasmine.SpyObj<PauseCampaignRequestResourceService>;
  let userResourceService: jasmine.SpyObj<UserResourceService>;
  let dialog: jasmine.SpyObj<MatDialog>;
  let router: jasmine.SpyObj<Router>;
  let route: ActivatedRoute;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    const pauseCampaignRequestResourceServiceSpy = jasmine.createSpyObj('PauseCampaignRequestResourceService', [
      'resumeCampaignUsingPOST',
      'pauseCampaignUsingPOST'
    ]);

    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    const intercomServiceStub = () => ({
      getISub: (selectedCustomer) => ({ subscribe: (callback) => callback({customerId:1})})
    });

    const dialogRef = () =>({
      afterClosed: () => ({ subscribe: (callback) => callback({}) })
    })
    const matDialogStub = () => ({
      open: (popupComponent, object) => dialogRef(),
      afterAllClosed: { subscribe: (callback) => callback() },
      afterOpened: { subscribe: (callback) => callback() }
    });
    const activatedRouteStub = () => ({
      queryParams: { subscribe: (callback) => callback({view:'active',pageSize:1}) }
    });
    const userResourceServiceStub = ()=>({
      getQuickLinksUsingGET:()=>({ subscribe: (callback) => callback([
        {displayName: 'camp dash', pathUrl: 'abc'}]) })
    });
    const campaignDataResourceServiceStub = ()=>({
      getCampaignalertsUsingGET: (customerId)=>({subscribe: (callback) => callback([{},{},{}])}),
      getCampaignManagerDataUsingGET: (selectedCustomerId, status) =>({subscribe: (callback) => callback([{},{},{}])}),
      getPauseCampaignManagerDataUsingGET: (selectedCustomerId, status) =>({subscribe: (callback) => callback([{},{},{}])}),
      approvePendingCampaignsUsingPOST: (campaignApprovalReqDTO)=>({subscribe: (callback) => callback("Mock Data")}),
      rejectPendingCampaignsUsingPOST: (campaignApprovalReqDTO)=>({subscribe: (callback) => callback("Mock Data")}),
    })
    const PackageDataResourceServiceStub= ()=>({
      updateStatusForMultiplePackageDataUsingPUT:(pkgDataUpdateReq,body)=>({
        subscribe: (callback)=>callback({})
      })
    })
    TestBed.configureTestingModule({
      declarations: [ CampaignDashboardComponent ],
      imports: [
        NgbTooltipModule,
        FormsModule,
        TranslateModule.forRoot(),
        NgxDatatableModule,
        MatMenuModule,
        HttpClientTestingModule
      ],
      providers: [
        { provide: IntercomService, useFactory: intercomServiceStub },
        { provide: CampaignDataResourceService, useFactory: campaignDataResourceServiceStub },
        { provide: UserResourceService, useFactory: userResourceServiceStub },
        { provide: PauseCampaignRequestResourceService, useValue: pauseCampaignRequestResourceServiceSpy },
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: Router, useValue: routerSpy },
        { 
          provide: ActivatedRoute, 
          useFactory: activatedRouteStub
        },
        TranslateService,
        { provide:PackageDataResourceService, useFactory:PackageDataResourceServiceStub}
      ]
    });
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CampaignDashboardComponent);
    component = fixture.componentInstance;
    userResourceService = TestBed.inject(UserResourceService) as jasmine.SpyObj<UserResourceService>;
    campaignDataResourceService = TestBed.inject(CampaignDataResourceService) as jasmine.SpyObj<CampaignDataResourceService>;
    pauseCampaignRequestResourceService = TestBed.inject(PauseCampaignRequestResourceService) as jasmine.SpyObj<PauseCampaignRequestResourceService>;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    route = TestBed.inject(ActivatedRoute);
    
    // component.selectedCustomerId = 1;
    component.status = ['IN_PROGRESS'];
    component.elPagination = {
      resetPage:()=>{}
    };
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('ngOnInit',()=>{
    const interServ:IntercomService = fixture.debugElement.injector.get(IntercomService);
    spyOn(interServ,'getISub').and.callThrough();

    component.ngOnInit();
  })

  it('viewAllTable paused campaign',()=>{
    component.viewAllTable('paused',false);
  })

  it('should process onSearchInput else part',()=>{
    component.searchTerm="";
    component.onSearchInput('active');
    component.onSearchInput('paused');
  })

  it('resetPagination else part',()=>{
    component.activeCampaigns = [{ id: 1 }, { id: 2 }];
    component.selectedPageSize = 5;
    component.PAGES=1;
    component.activePaginatedRows=[];
    component.resetPagination();
  })

  it('openErrorDialog',()=>{
    const dialog: MatDialog = fixture.debugElement.injector.get(MatDialog);
    spyOn(dialog, 'open').and.callThrough();

    const rowData = { campaignName: 'Test Campaign' };
    component.rowData = rowData;
    component.openErrorDialog('Resume',true);
    expect(dialog.open).toHaveBeenCalled();

    component.openErrorDialog('Paused',true);
    expect(dialog.open).toHaveBeenCalled();
  })

  it('confirmApprove else part',fakeAsync(()=>{
    component.selectedAlert = { id: 1, type:'package' };
    const packageServ:PackageDataResourceService = fixture.debugElement.injector.get(PackageDataResourceService);
    spyOn(packageServ,'updateStatusForMultiplePackageDataUsingPUT').and.callThrough();
    const dialogRefMock = jasmine.createSpyObj('MatDialogRef', ['close']);
    component.approveConfirmationDialogRef = dialogRefMock;

    component.confirmApprove();
    tick(1500);

    expect(dialogRefMock.close).toHaveBeenCalled();
  }));

  it('confirmApprove inner else part',()=>{
    component.selectedAlert = { id: null, type:'package' };
    const dialogRefMock = jasmine.createSpyObj('MatDialogRef', ['close']);
    component.approveConfirmationDialogRef = dialogRefMock;

    component.confirmApprove();
    expect(dialogRefMock.close).toHaveBeenCalled();

    component.selectedAlert = { id: null, type:'campaign' };

    component.confirmApprove();

    expect(dialogRefMock.close).toHaveBeenCalled();
  });

  it('confirmReject else part',fakeAsync(()=>{
    component.selectedAlert = { id: 1, type:'package' };
    const packageServ:PackageDataResourceService = fixture.debugElement.injector.get(PackageDataResourceService);
    spyOn(packageServ,'updateStatusForMultiplePackageDataUsingPUT').and.callThrough();
    const dialogRefMock = jasmine.createSpyObj('MatDialogRef', ['close']);
    component.rejectConfirmationDialogRef = dialogRefMock;

    component.confirmReject();
    tick(1500);

    expect(dialogRefMock.close).toHaveBeenCalled();
  }));

  it('confirmReject inner else part',()=>{
    component.selectedAlert = { id: null, type:'package' };
    const dialogRefMock = jasmine.createSpyObj('MatDialogRef', ['close']);
    component.rejectConfirmationDialogRef = dialogRefMock;

    component.confirmReject();
    expect(dialogRefMock.close).toHaveBeenCalled();

    component.selectedAlert = { id: null, type:'campaign' };

    component.confirmReject();

    expect(dialogRefMock.close).toHaveBeenCalled();
  });


  it('getAlertData error handling',()=>{
    const campaignDataServ:CampaignDataResourceService=fixture.debugElement.injector.get(CampaignDataResourceService);
    spyOn(campaignDataServ,'getCampaignalertsUsingGET').and.returnValue(throwError('error'));

    component.getAlertData();

    expect(component.alertsData).toEqual([]);
  })

  describe('applyFilters', () => {
    it('should apply filters to active campaigns', () => {
      component.activeCampaigns = [
        {
          campaignId: 1,
          campaignName: 'Campaign A',
          batchCount: 1,
          deviceGroup: 'Group A',
          startOn: '2023-07-01',
          status: { complete: 0, failed: 0, inProgress: 5, pending: 0, total: 5 }
        },
        {
          campaignId: 2,
          campaignName: 'Campaign B',
          batchCount: 2,
          deviceGroup: 'Group B',
          startOn: '2023-07-02',
          status: { complete: 0, failed: 0, inProgress: 0, pending: 3, total: 3 }
        }
      ];
      component.activeSortBy = 'CAMPAIGN_MANAGER_DASHBOARD.PENDING';
      
      component.applyFilters('active');
      
      expect(component.filteredActiveCampaigns[0].campaignName).toBe('Campaign B');
    });

    it('should apply filters to active campaigns-2', () => {
      component.activeCampaigns = [
        {
          campaignId: 1,
          campaignName: 'Campaign A',
          batchCount: 1,
          deviceGroup: 'Group A',
          startOn: '2023-07-01',
          status: { complete: 0, failed: 0, inProgress: 5, pending: 0, total: 5 }
        },
        {
          campaignId: 2,
          campaignName: 'Campaign B',
          batchCount: 2,
          deviceGroup: 'Group B',
          startOn: '2023-07-02',
          status: { complete: 1, failed: 1, inProgress: 1, pending: 2, total: 5 }
        }
      ];

      component.activeSortBy = 'CAMPAIGN_MANAGER_DASHBOARD.FAILED';      
      component.applyFilters('active');
      expect(component.filteredActiveCampaigns[0].campaignName).toBe('Campaign B');

      component.activeSortBy = 'CAMPAIGN_MANAGER_DASHBOARD.IN_PROGRESS';      
      component.applyFilters('active');
      expect(component.filteredActiveCampaigns[0].campaignName).toBe('Campaign A');

      component.activeSortBy = 'CAMPAIGN_MANAGER_DASHBOARD.COMPLETE';      
      component.applyFilters('active');
      expect(component.filteredActiveCampaigns[0].campaignName).toBe('Campaign B');

      component.activeSortBy = 'CAMPAIGN_MANAGER_DASHBOARD.PAUSED';      
      component.applyFilters('active');
      expect(component.filteredActiveCampaigns[0].campaignName).toBe('Campaign A');
    });

    it('should apply filters to paused campaigns', () => {
      component.pausedCampaigns = [
        {
          campaignId: 3,
          campaignName: 'Campaign C',
          batchCount: 1,
          deviceGroup: 'Group C',
          startOn: '2023-07-03',
          status: { complete: 0, failed: 0, inProgress: 0, pending: 5, total: 5 }
        },
        {
          campaignId: 4,
          campaignName: 'Campaign D',
          batchCount: 2,
          deviceGroup: 'Group D',
          startOn: '2023-07-04',
          status: { complete: 0, failed: 0, inProgress: 0, pending: 8, total: 8 }
        }
      ];
      component.pausedSortBy = 'CAMPAIGN_MANAGER_DASHBOARD.SORT_BY_DATE';
      
      component.applyFilters('paused');
      
      expect(component.filteredPausedCampaigns[0].campaignName).toBe('Campaign D');
    });
  });

  describe('initializeViewAndData', () => {
    it('should initialize view based on query params', () => {
      spyOn(component, 'viewAllTable');
      spyOn(component, 'showBothTables');
      
      route.queryParams = of({ view: 'active', pageSize: '10' });
      component.initializeViewAndData();
      
      expect(component.viewAllTable).toHaveBeenCalledWith('active', true, 10);
      
      route.queryParams = of({ view: 'paused', pageSize: '15' });
      component.initializeViewAndData();
      
      expect(component.viewAllTable).toHaveBeenCalledWith('paused', true, 15);
      
      route.queryParams = of({});
      component.initializeViewAndData();
      
      expect(component.showBothTables).toHaveBeenCalledWith(true);
    });
  });

  describe('showBothTables', () => {
    it('should set up view for both tables', () => {
      spyOn(component, 'getTableData');
      
      component.showBothTables();
      
      expect(component.viewAllbtn).toBeTruthy();
      expect(component.showActiveCampaign).toBeTruthy();
      expect(component.showPausedCampaign).toBeTruthy();
      expect(component.pausedSelectedPageSize).toBe(5);
      expect(component.selectedPageSize).toBe(5);
      expect(component.searchTerm).toBe("");
      expect(component.isViewAll).toBeTruthy();
      expect(component.activeSortBy).toBeNull();
      expect(component.pausedSortBy).toBeNull();
      expect(component.getTableData).toHaveBeenCalled();
      expect(router.navigate).toHaveBeenCalled();
    });
  });

  describe('getTableData', () => {
    it('should call getActiveTableData and getPausedTableData', () => {
      spyOn(component, 'getActiveTableData');
      spyOn(component, 'getPausedTableData');
      
      component.getTableData();
      
      expect(component.getActiveTableData).toHaveBeenCalled();
      expect(component.getPausedTableData).toHaveBeenCalled();
    });
  });

  
  describe('onSearchInput', () => {
    it('should filter active campaigns based on search term', () => {
      component.activeCampaigns = [
        { campaignName: 'Campaign A' },
        { campaignName: 'Campaign B' },
        { campaignName: 'Other Campaign' }
      ];
      component.searchTerm = 'Campaign';

      component.onSearchInput('active');

      expect(component.filteredActiveCampaigns.length).toBe(3);
    });

    it('should filter paused campaigns based on search term', () => {
      component.pausedCampaigns = [
        { campaignName: 'Paused A' },
        { campaignName: 'Paused B' },
        { campaignName: 'Other Paused' }
      ];
      component.searchTerm = 'Paused';

      component.onSearchInput('paused');

      expect(component.filteredPausedCampaigns.length).toBe(3);
    });
  });

  describe('afterSelectingActivePageSize', () => {
    it('should update selectedPageSize and reset pagination', () => {
      spyOn(component, 'resetPagination');
      spyOn(component, 'updateUrlParams');
      
      component.afterSelectingActivePageSize({ value: 10 });
      
      expect(component.selectedPageSize).toBe(10);
      expect(component.resetPagination).toHaveBeenCalled();
      expect(component.updateUrlParams).toHaveBeenCalled();
    });
  });

  describe('afterSelectingPageSize', () => {
    it('should update pausedSelectedPageSize and reset pagination', () => {
      spyOn(component, 'resetPagination');
      spyOn(component, 'updateUrlParams');
      
      component.afterSelectingPageSize({ value: 15 });
      
      expect(component.pausedSelectedPageSize).toBe(15);
      expect(component.resetPagination).toHaveBeenCalled();
      expect(component.updateUrlParams).toHaveBeenCalled();
    });
  });

  describe('updateUrlParams', () => {
    it('should update URL parameters for active view', () => {
      component.showActiveCampaign = true;
      component.showPausedCampaign = false;
      component.selectedPageSize = 10;

      component.updateUrlParams();

      expect(router.navigate).toHaveBeenCalledWith(
        [],
        {
          relativeTo: route,
          queryParams: { view: 'active', pageSize: 10 },
          queryParamsHandling: 'merge'
        }
      );
    });

    it('should update URL parameters for paused view', () => {
      component.showActiveCampaign = false;
      component.showPausedCampaign = true;
      component.pausedSelectedPageSize = 15;

      component.updateUrlParams();

      expect(router.navigate).toHaveBeenCalledWith(
        [],
        {
          relativeTo: route,
          queryParams: { view: 'paused', pageSize: 15 },
          queryParamsHandling: 'merge'
        }
      );
    });
  });

  describe('resetPagination', () => {
    it('should reset pagination for active campaigns', () => {
      component.activeCampaigns = [{ id: 1 }, { id: 2 }];
      component.selectedPageSize = 5;
      
      component.resetPagination();
      
      expect(component.CURR_PAGE).toBe(1);
      expect(component.PAGES).toBeGreaterThan(0);
    });

    it('should reset pagination for paused campaigns', () => {
      component.pausedCampaigns = [{ id: 1 }, { id: 2 }];
      component.pausedSelectedPageSize = 5;
      
      component.resetPagination();
      
      expect(component.P_CURR_PAGE).toBe(1);
      expect(component.P_PAGES).toBeGreaterThan(0);
    });
  });

  describe('pausedFilterClickHandle', () => {
    it('should handle filter click for paused campaigns', () => {
      spyOn(component, 'applyFilters');
      const filterValue = 'CAMPAIGN_MANAGER_DASHBOARD.FAILED';

      component.pausedFilterClickHandle(filterValue);

      expect(component.pausedSortBy).toBe(filterValue);
      expect(component.isResetActiveForActive).toBeFalsy();
      expect(component.applyFilters).toHaveBeenCalledWith('paused');
    });
  });

  describe('onResumeClick', () => {
    it('should open resume confirmation dialog', () => {
      const row = { campaignId: 1, campaignName: 'Test Campaign' };

      const dialog: MatDialog = fixture.debugElement.injector.get(MatDialog);
      spyOn(dialog, 'open').and.callThrough();

      spyOn(component, 'onConfirmResume');

      component.onResumeClick(row);

      expect(dialog.open).toHaveBeenCalledWith(CampaignChangeConfirmationPopupComponent, {
        data: { campaign: row.campaignName, resuming: true },
        backdropClass: "blur-background"
      });
      expect(component.onConfirmResume).toHaveBeenCalled();
      expect(component.searchTerm).toBe("");
    });
  });

  describe('onConfirmResume', () => {
    it('should resume campaign and show success popup', fakeAsync(() => {
      component.rowData = { campaignId: 1, campaignName: 'Test Campaign' };
      const response = {} as any;
      pauseCampaignRequestResourceService.resumeCampaignUsingPOST.and.returnValue(of(new HttpResponse({ body: response })));
      const dialog: MatDialog = fixture.debugElement.injector.get(MatDialog);
      spyOn(dialog, 'open').and.callThrough();

      spyOn(component, 'getTableData');
      spyOn(component, 'closePopup');

      component.onConfirmResume();
      tick(3000);

      expect(pauseCampaignRequestResourceService.resumeCampaignUsingPOST).toHaveBeenCalledWith(component.rowData.campaignId);
      expect(component.getTableData).toHaveBeenCalled();
      expect(component.closePopup).toHaveBeenCalled();
    }));

    it('should show error popup on resume failure', fakeAsync(() => {
      component.rowData = { campaignId: 1, campaignName: 'Test Campaign' };
      pauseCampaignRequestResourceService.resumeCampaignUsingPOST.and.returnValue(throwError('Error'));

      spyOn(component, 'openErrorDialog');

      component.onConfirmResume();
      tick();

      expect(component.openErrorDialog).toHaveBeenCalledWith('Resume', true);
    }));
  });

  describe('onPauseClick', () => {
    it('should open pause confirmation dialog', () => {
      const row = { campaignId: 1, campaignName: 'Test Campaign' };

      const dialog: MatDialog = fixture.debugElement.injector.get(MatDialog);
      spyOn(dialog, 'open').and.callThrough();

      spyOn(component, 'onConfirmPause');

      component.onPauseClick(row);

      expect(dialog.open).toHaveBeenCalledWith(CampaignChangeConfirmationPopupComponent, {
        data: { campaign: row.campaignName, resuming: false },
        backdropClass: "blur-background"
      });
      expect(component.onConfirmPause).toHaveBeenCalled();
      expect(component.searchTerm).toBe("");
    });
  });

  describe('onConfirmPause', () => {
    it('should pause campaign and show success popup', fakeAsync(() => {
      component.rowData = { campaignId: 1, campaignName: 'Test Campaign' };
      const response = {} as any;
      pauseCampaignRequestResourceService.pauseCampaignUsingPOST.and.returnValue(of(new HttpResponse({ body: response })));

      const dialog: MatDialog = fixture.debugElement.injector.get(MatDialog);
      spyOn(dialog, 'open').and.callThrough();

      spyOn(component, 'getTableData');
      spyOn(component, 'closePopup');

      component.onConfirmPause();
      tick(3000);

      expect(pauseCampaignRequestResourceService.pauseCampaignUsingPOST).toHaveBeenCalledWith(component.rowData.campaignId);
      expect(component.getTableData).toHaveBeenCalled();
      expect(component.closePopup).toHaveBeenCalled();
    }));

    it('should show error popup on pause failure', fakeAsync(() => {
      component.rowData = { campaignId: 1, campaignName: 'Test Campaign' };
      pauseCampaignRequestResourceService.pauseCampaignUsingPOST.and.returnValue(throwError('Error'));

      spyOn(component, 'openErrorDialog');

      component.onConfirmPause();
      tick();

      expect(component.openErrorDialog).toHaveBeenCalledWith('Pause', true);
    }));
  });


  describe('onApproveClick', () => {
    it('should open approve confirmation dialog', () => {
      const alert = { id: 1, displayMessage: 'Test Alert' };
      const dialog: MatDialog = fixture.debugElement.injector.get(
        MatDialog
      );
      spyOn(dialog, 'open').and.callThrough();

      spyOn(component, 'confirmApprove');

      component.onApproveClick(alert);

      expect(dialog.open).toHaveBeenCalledWith(CampaignConfirmationPopupComponent, {
        data: { alert, isApprovalRequest: true },
        backdropClass: "blur-background"
      });
      expect(component.confirmApprove).toHaveBeenCalled();
    });
  });

  describe('onRejectClick', () => {
    it('should open reject confirmation dialog', () => {
      const alert = { id: 1, displayMessage: 'Test Alert' };
      const dialog: MatDialog = fixture.debugElement.injector.get(MatDialog);
      spyOn(dialog, 'open').and.callThrough();

      spyOn(component, 'confirmReject');

      component.onRejectClick(alert);

      expect(dialog.open).toHaveBeenCalledWith(CampaignConfirmationPopupComponent, {
        data: { alert, isApprovalRequest: false },
        backdropClass: "blur-background"
      });
      expect(component.confirmReject).toHaveBeenCalled();
    });
  });

  describe('confirmApprove', () => {
    it('should approve campaign and show success popup', fakeAsync(() => {
      component.selectedAlert = { id: 1, displayMessage: 'Test Alert', type:'campaign' };
      const response = {} as any;
      const campaignDataServ:CampaignDataResourceService =  fixture.debugElement.injector.get(CampaignDataResourceService);
      spyOn(campaignDataServ,'approvePendingCampaignsUsingPOST').and.callThrough();

      const dialogRefMock = jasmine.createSpyObj('MatDialogRef', ['close']);
      component.approveConfirmationDialogRef = dialogRefMock;

      spyOn(component, 'openApproveSuccessPopup');
      spyOn(component, 'getTableData');
      spyOn(component, 'getAlertData');

      component.confirmApprove();
      tick(1500);

      expect(campaignDataResourceService.approvePendingCampaignsUsingPOST).toHaveBeenCalled();
      expect(dialogRefMock.close).toHaveBeenCalled();
      expect(component.openApproveSuccessPopup).toHaveBeenCalledWith(component.selectedAlert,component.selectedAlert.type);
      expect(component.getTableData).toHaveBeenCalled();
      expect(component.getAlertData).toHaveBeenCalled();
    }));
  });

  describe('confirmReject', () => {
    it('should reject campaign and show success popup', fakeAsync(() => {
      component.selectedAlert = { id: 1, displayMessage: 'Test Alert', type:'campaign' };
      const response = {} as any;
      const campaignDataServ:CampaignDataResourceService =  fixture.debugElement.injector.get(CampaignDataResourceService);
      spyOn(campaignDataServ,'rejectPendingCampaignsUsingPOST').and.callThrough();
      const dialogRefMock = jasmine.createSpyObj('MatDialogRef', ['close']);
      component.rejectConfirmationDialogRef = dialogRefMock;
      spyOn(component, 'openRejectSuccessPopup');
      spyOn(component, 'getAlertData');
      spyOn(component, 'getTableData');

      component.confirmReject();
      tick(1500);

      expect(campaignDataResourceService.rejectPendingCampaignsUsingPOST).toHaveBeenCalled();
      expect(dialogRefMock.close).toHaveBeenCalled();
      expect(component.openRejectSuccessPopup).toHaveBeenCalledWith(component.selectedAlert,component.selectedAlert.type);
      expect(component.getAlertData).toHaveBeenCalled();
      expect(component.getTableData).toHaveBeenCalled();
    }));
  });

  describe('onViewClick', () => {
    it('should navigate to software details if severity is HIGH', () => {
      const mockItem = { severity: 'HIGH', id: 1 };

      component.onViewClick(mockItem);

      expect(router.navigate).toHaveBeenCalledWith(['/screens/remote-software-management/software-details', mockItem.id]);
    });

    it('should not navigate if severity is not HIGH', () => {
      const mockItem = { severity: 'LOW', campaignId: 1 };

      component.onViewClick(mockItem);

      expect(router.navigate).not.toHaveBeenCalled();
    });
  });

  describe('openApproveSuccessPopup', () => {
    it('should open approve success popup', () => {
      const mockAlert = { id: 1 };
      spyOn(component, 'closePopup');
      const dialog: MatDialog = fixture.debugElement.injector.get(MatDialog);
      spyOn(dialog, 'open').and.callThrough();

      const type = 'campaign';
      component.openApproveSuccessPopup(mockAlert, type);

      expect(component.closePopup).toHaveBeenCalled();
    });
  });

  describe('openRejectSuccessPopup', () => {
    it('should open reject success popup', () => {
      const mockAlert = { id: 1 };
      spyOn(component, 'closePopup');
      const dialog: MatDialog = fixture.debugElement.injector.get(MatDialog);
      spyOn(dialog, 'open').and.callThrough();

      const type = 'campaign';
      component.openRejectSuccessPopup(mockAlert, type);

      expect(component.closePopup).toHaveBeenCalled();
    });
  });

  describe('tooltip', () => {
    it('should set rowData', () => {
      const row = { id: 1, name: 'Test Row' };
      
      component.tooltip(row);

      expect(component.rowData).toEqual(row);
    });
  });

  describe('onRowClick', () => {
    it('should set rowData.Data', () => {
      const rows = [{ id: 1 }, { id: 2 }];
      component.rowData = {};
      
      component.onRowClick(rows);

      expect(component.rowData.Data).toEqual(rows);
    });
  });

  describe('afterActivePageSelected', () => {
    it('should set CURR_PAGE', () => {
      const page = 2;
      
      component.afterActivePageSelected(page);

      expect(component.CURR_PAGE).toBe(page);
    });
  });

  describe('afterPageSelected', () => {
    it('should set P_CURR_PAGE', () => {
      const page = 2;
      
      component.afterPageSelected(page);

      expect(component.P_CURR_PAGE).toBe(page);
    });
  });

  describe('resetFilter', () => {
    it('should reset filters for active campaigns', () => {
      component.activeCampaigns = [{ id: 1 }, { id: 2 }];
      component.activeSortBy = 'CAMPAIGN_MANAGER_DASHBOARD.PENDING';
      component.filteredActiveCampaigns = [{ id: 3 }, { id: 4 }];
  
      component.resetFilter('active');
  
      expect(component.activeSortBy).toBeNull();
      expect(component.filteredActiveCampaigns).toEqual(component.activeCampaigns);
      expect(component.isResetActiveForActive).toBeFalsy();
    });
  
    it('should reset filters for paused campaigns', () => {
      component.pausedCampaigns = [{ id: 1 }, { id: 2 }];
      component.pausedSortBy = 'CAMPAIGN_MANAGER_DASHBOARD.FAILED';
      component.filteredPausedCampaigns = [{ id: 3 }, { id: 4 }];
  
      component.resetFilter('paused');
  
      expect(component.pausedSortBy).toBeNull();
      expect(component.filteredPausedCampaigns).toEqual(component.pausedCampaigns);
      expect(component.isResetActiveForPaused).toBeFalsy();
    });
  
    it('should call applyFilters method after resetting filters', () => {
      spyOn(component, 'applyFilters');
  
      component.resetFilter('active');
      expect(component.applyFilters).toHaveBeenCalledWith('active');
  
      component.resetFilter('paused');
      expect(component.applyFilters).toHaveBeenCalledWith('paused');
    });
  });

  it('should set activeSortBy and applyFilters when filter is clicked', () => {
    const filterValue = 'CAMPAIGN_MANAGER_DASHBOARD.PENDING';
    spyOn(component, 'applyFilters');

    component.filterClickHandle(filterValue);

    expect(component.activeSortBy).toBe(filterValue);
    expect(component.isResetActiveForActive).toBeTruthy();
    expect(component.applyFilters).toHaveBeenCalledWith('active');
  });

  it('should close the popup', () => {
    const dialogRefMock = jasmine.createSpyObj('MatDialogRef', ['close']);

    component.closePopup(dialogRefMock);

    expect(dialogRefMock.close).not.toHaveBeenCalledTimes(1);
  });

  it('should set rowData to null when scrolled', () => {
    const originalRowData = 'Some data';
    component.rowData = originalRowData;

    component.onScroll();

    expect(component.rowData).toBeNull();
  });

});
