import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { BehaviorSubject, of } from 'rxjs';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CampaignDashboardComponent } from './campaign-dashboard.component';
import { IntercomService, PaginationComponent } from 'common-lib';
import { CampaignDataResourceService, PauseCampaignRequestResourceService } from 'api-lib';
import { MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { RouterTestingModule } from '@angular/router/testing';
import { ActivatedRoute, Router, Params } from '@angular/router';
import { HttpClientModule, HttpEvent, HttpEventType } from '@angular/common/http';
import { TranslateModule, TranslateLoader, TranslateFakeLoader } from '@ngx-translate/core';
import { MatMenuModule } from '@angular/material/menu';
import { NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CampaignChangeConfirmationPopupComponent } from '../../popups/campaign-change-confirmation-popup/campaign-change-confirmation-popup.component';
import { CampaignConfirmationPopupComponent } from '../../popups/campaign-confirmation-popup/campaign-confirmation-popup.component';
import { ActiveCampaignRespDTO } from 'api-lib/model/activeCampaignRespDTO';
import { PauseCampaignRequestDTO } from 'api-lib/model/pauseCampaignRequestDTO';
import { HttpResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-dropdown',
  template: '',
})
class AppDropdownStubComponent {
  @Input() options: any[];
  @Input() key: string;
  @Input() value: any;
  @Output() afterSelected = new EventEmitter<any>();
}


describe('CampaignDashboardComponent', () => {
  let component: CampaignDashboardComponent;
  let fixture: ComponentFixture<CampaignDashboardComponent>;
  let activatedRoute: ActivatedRoute;
  let mockDialogRef: MatDialogRef<CampaignChangeConfirmationPopupComponent>;
  let paginationComponent: PaginationComponent;
  let intercomService: IntercomService;
  let campaignDataResourceService: CampaignDataResourceService;
  let pauseCampaignRequestResourceService: PauseCampaignRequestResourceService;
  let dialog: MatDialog;
  let router: jasmine.SpyObj<Router>;
  let route: ActivatedRoute;


  const mockActivatedRoute = new BehaviorSubject({
    snapshot: {
      queryParams: {},
    },
    queryParams: of({}),
  });

  beforeEach(async () => {
    const intercomServiceSpy = jasmine.createSpyObj('IntercomService', ['getISub']);
    const campaignDataResourceServiceSpy = jasmine.createSpyObj('CampaignDataResourceService', [
      'getCampaignManagerDataUsingGET',
      'getPauseCampaignManagerDataUsingGET',
      'approvePendingCampaignsUsingPOST',
      'rejectPendingCampaignsUsingPOST',
      'getCampaignalertsUsingGET'
    ]);
    const pauseCampaignRequestResourceServiceSpy = jasmine.createSpyObj('PauseCampaignRequestResourceService', [
      'resumeCampaignUsingPOST',
      'pauseCampaignUsingPOST'
    ]);
    const dialogSpy = jasmine.createSpyObj('MatDialog', ['open']);
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      declarations: [CampaignDashboardComponent, AppDropdownStubComponent],
      imports: [
        MatMenuModule,
        NgbTooltipModule,
        HttpClientModule,
        TranslateModule.forRoot(),
        RouterTestingModule,
        HttpClientTestingModule,
        MatDialogModule,
      ],
      providers: [
        { provide: IntercomService, useValue: { getISub: () => new BehaviorSubject({ customerId: 1 }) } },
        {
          provide: CampaignDataResourceService,
          useValue: {
            getCampaignManagerDataUsingGET: jasmine.createSpy().and.returnValue(of([])),
            getPauseCampaignManagerDataUsingGET: jasmine.createSpy().and.returnValue(of([])),
            getCampaignalertsUsingGET: jasmine.createSpy().and.returnValue(of([])),
          },
        },
        {
          provide: PauseCampaignRequestResourceService,
          useValue: {
            resumeCampaignUsingPOST: jasmine.createSpy().and.returnValue(of({})),
            pauseCampaignUsingPOST: jasmine.createSpy().and.returnValue(of({})),
          },
        },
        { provide: Router, useValue: routerSpy },
        { provide: MatDialog, useValue: { open: () => ({ afterClosed: () => of(true) }) } },        
        { provide: ActivatedRoute, useValue: { queryParams: mockActivatedRoute } },
        PaginationComponent
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(CampaignDashboardComponent);
    component = fixture.componentInstance;
    intercomService = TestBed.inject(IntercomService);
    campaignDataResourceService = TestBed.inject(CampaignDataResourceService);
    pauseCampaignRequestResourceService = TestBed.inject(PauseCampaignRequestResourceService);
    dialog = TestBed.inject(MatDialog);
    route = TestBed.inject(ActivatedRoute);
    activatedRoute = TestBed.inject(ActivatedRoute);
    paginationComponent = TestBed.inject(PaginationComponent);
    spyOn(component, 'initializeViewAndData');
    spyOn(component, 'getAlertData');
    fixture.detectChanges();
  });

  it('should initialize component with selected customer data and get alerts', () => {
    component.ngOnInit();
    fixture.detectChanges();

    expect(component.selectedCustomerId).toEqual(1);
    expect(component.initializeViewAndData).toHaveBeenCalled();
    expect(component.getAlertData).toHaveBeenCalled();
  });

  it('should initialize activePaginatedRows and call getActiveTableData and getPausedTableData', () => {
    spyOn(component, 'getActiveTableData');
    spyOn(component, 'getPausedTableData');

    component.getTableData();

    expect(component.activePaginatedRows).toEqual([]);
    expect(component.getActiveTableData).toHaveBeenCalled();
    expect(component.getPausedTableData).toHaveBeenCalled();
  });

  it('should update selectedPageSize, reset pagination, and update URL params', () => {
    const mockEvent = { value: 20 };

    spyOn(component, 'resetPagination');
    spyOn(component, 'updateUrlParams');

    component.afterSelectingActivePageSize(mockEvent);

    expect(component.selectedPageSize).toEqual(mockEvent.value);
    expect(component.resetPagination).toHaveBeenCalled();
    expect(component.updateUrlParams).toHaveBeenCalled();
  });

  it('should update pausedSelectedPageSize, reset pagination, and update URL params', () => {
    const mockEvent = { value: 30 }; 

    spyOn(component, 'resetPagination');
    spyOn(component, 'updateUrlParams');

    component.afterSelectingPageSize(mockEvent);

    expect(component.pausedSelectedPageSize).toEqual(mockEvent.value);
    expect(component.resetPagination).toHaveBeenCalled();
    expect(component.updateUrlParams).toHaveBeenCalled();
  });

  it('should correctly handle filter click', () => {
    component.activeCampaigns = [
      { id: 1, startOn: '2024-07-15', status: { pending: 'pending' } },
      { id: 2, startOn: '2024-07-10', status: { failed: 'failed' } },
      { id: 3, startOn: '2024-07-20', status: { inProgress: 'inProgress' } },
    ];

    component.activePaginatedRows = [];
    component.PAGES = 0;
    component.CURR_PAGE = 0;
    component.selectedPageSize = 10;

    spyOn(PaginationComponent, 'processPages').and.callThrough();

    component.filterClickHandle(component.SORT_BY_DATE);
    expect(component.activeSortBy).toEqual(component.SORT_BY_DATE);
    expect(PaginationComponent.processPages).toHaveBeenCalled();
    expect(component.activePaginatedRows.length).toBeGreaterThan(0);
    expect(component.PAGES).toEqual(component.activePaginatedRows.length);
    expect(component.CURR_PAGE).toEqual(1);

    component.filterClickHandle(component.PENDING);
    expect(component.activeSortBy).toEqual(component.PENDING);
    expect(PaginationComponent.processPages).toHaveBeenCalled();
    expect(component.activePaginatedRows.length).toBeGreaterThan(0);
    expect(component.PAGES).toEqual(component.activePaginatedRows.length);
    expect(component.CURR_PAGE).toEqual(1);

    component.filterClickHandle(component.FAILED);
    expect(component.activeSortBy).toEqual(component.FAILED);
    expect(PaginationComponent.processPages).toHaveBeenCalled();
    expect(component.activePaginatedRows.length).toBeGreaterThan(0);
    expect(component.PAGES).toEqual(component.activePaginatedRows.length);
    expect(component.CURR_PAGE).toEqual(1);

    component.filterClickHandle(component.IN_PROGRESS);
    expect(component.activeSortBy).toEqual(component.IN_PROGRESS);
    expect(PaginationComponent.processPages).toHaveBeenCalled();
    expect(component.activePaginatedRows.length).toBeGreaterThan(0);
    expect(component.PAGES).toEqual(component.activePaginatedRows.length);
    expect(component.CURR_PAGE).toEqual(1);

    component.filterClickHandle(component.COMPLETE);
    expect(component.activeSortBy).toEqual(component.COMPLETE);
    expect(PaginationComponent.processPages).toHaveBeenCalled();
    expect(component.activePaginatedRows.length).toBeGreaterThan(0);
    expect(component.PAGES).toEqual(component.activePaginatedRows.length);
    expect(component.CURR_PAGE).toEqual(1);
  });
  
  it('should correctly handle paused filter click', () => {
    component.pausedCampaigns = [
      { id: 1, startOn: '2024-07-15', status: { failed: 'failed' } },
      { id: 2, startOn: '2024-07-10', status: { paused: 'paused' } },
      { id: 3, startOn: '2024-07-20', status: { complete: 'complete' } },
    ];

    component.pausedPaginatedRows = [];
    component.P_PAGES = 0;
    component.P_CURR_PAGE = 0;
    component.pausedSelectedPageSize = 20;

    spyOn(PaginationComponent, 'processPages').and.callThrough();

    component.pausedFilterClickHandle(component.SORT_BY_DATE);
    expect(component.pausedSortBy).toEqual(component.SORT_BY_DATE);
    expect(PaginationComponent.processPages).toHaveBeenCalled();
    expect(component.pausedPaginatedRows.length).toBeGreaterThan(0);
    expect(component.P_PAGES).toEqual(component.pausedPaginatedRows.length);
    expect(component.P_CURR_PAGE).toEqual(1);

    component.pausedFilterClickHandle(component.FAILED);
    expect(component.pausedSortBy).toEqual(component.FAILED);
    expect(PaginationComponent.processPages).toHaveBeenCalled();
    expect(component.pausedPaginatedRows.length).toBeGreaterThan(0);
    expect(component.P_PAGES).toEqual(component.pausedPaginatedRows.length);
    expect(component.P_CURR_PAGE).toEqual(1);

    component.pausedFilterClickHandle(component.PAUSED);
    expect(component.pausedSortBy).toEqual(component.PAUSED);
    expect(PaginationComponent.processPages).toHaveBeenCalled();
    expect(component.pausedPaginatedRows.length).toBeGreaterThan(0);
    expect(component.P_PAGES).toEqual(component.pausedPaginatedRows.length);
    expect(component.P_CURR_PAGE).toEqual(1);

    component.pausedFilterClickHandle(component.COMPLETE);
    expect(component.pausedSortBy).toEqual(component.COMPLETE);
    expect(PaginationComponent.processPages).toHaveBeenCalled();
    expect(component.pausedPaginatedRows.length).toBeGreaterThan(0);
    expect(component.P_PAGES).toEqual(component.pausedPaginatedRows.length);
    expect(component.P_CURR_PAGE).toEqual(1);
  });

  it('should update CURR_PAGE when afterActivePageSelected is called', () => {
    component.CURR_PAGE = 1;

    const mockPage = 3;
    component.afterActivePageSelected(mockPage);

    expect(component.CURR_PAGE).toEqual(mockPage);
  });

  it('should update P_CURR_PAGE when afterPageSelected is called', () => {
    component.P_CURR_PAGE = 1;

    const mockPage = 3;
    component.afterPageSelected(mockPage);

    expect(component.P_CURR_PAGE).toEqual(mockPage);
  });

  it('should open resume confirmation dialog and call onConfirmResume', fakeAsync(() => {
    const mockRow = { campaignName: 'Test Campaign' };

    spyOn(dialog, 'open').and.callThrough();
    spyOn(component, 'onConfirmResume');

    component.onResumeClick(mockRow);
    fixture.detectChanges();
    tick();

    expect(component.rowData).toEqual(mockRow); 
    expect(dialog.open).toHaveBeenCalled(); 

    component.resumeConfirmationDialogRef.afterClosed().subscribe((result: boolean) => {
      if (result) {
        expect(component.onConfirmResume).toHaveBeenCalled(); 
        expect(component.searchTerm).toEqual(''); 
      }
    });
    fixture.detectChanges();
    tick();
  }));

it('should set rowData correctly when tooltip method is called', () => {
    const mockRow = { campaignId: 1, campaignName: 'Test Campaign' };
    component.tooltip(mockRow);
    expect(component.rowData).toEqual(mockRow);
  });

  // it('should show both tables and navigate with queryParams null', () => {
  //   spyOn(component, 'getTableData');
  //   spyOn(router, 'navigate');

  //   expect(component.viewAllbtn).toBeTruthy();
  //   expect(component.showActiveCampaign).toBeTruthy();
  //   expect(component.showPausedCampaign).toBeTruthy();
  //   expect(component.pausedSelectedPageSize).toEqual(component.selectedPageSize);
  //   expect(component.searchTerm).toEqual('');

  //   component.showBothTables();

  //   expect(component.viewAllbtn).toBeTruthy();
  //   expect(component.showActiveCampaign).toBeTruthy();
  //   expect(component.showPausedCampaign).toBeTruthy();
  //   expect(component.pausedSelectedPageSize).toEqual(component.selectedPageSize);
  //   expect(component.getTableData).toHaveBeenCalled();
  //   expect(component.searchTerm).toEqual('');
  //   expect(router.navigate).toHaveBeenCalledWith([], {
  //     relativeTo: activatedRoute,
  //     queryParams: { view: null, pageSize: null },
  //     queryParamsHandling: 'merge',
  //   });
  // });

  it('should update activeCampaigns and related properties on getActiveTableData call', fakeAsync(() => {
    const mockCampaigns = [
      { id: 1, name: 'Campaign 1', status: 'Active' },
      { id: 2, name: 'Campaign 2', status: 'Active' },
    ];

    (campaignDataResourceService as any).getCampaignManagerDataUsingGET = () => of(mockCampaigns);
    component.getActiveTableData();
    tick();
    fixture.detectChanges();
    expect(component.activeCampaigns).toEqual(mockCampaigns); 
    expect(component.filteredActiveCampaigns).toEqual(mockCampaigns); 
  }));

  it('should update pausedCampaigns and related properties on getPausedTableData call', fakeAsync(() => {
    const mockPausedCampaigns = [
      { id: 1, name: 'Paused Campaign 1', status: 'PAUSED' },
      { id: 2, name: 'Paused Campaign 2', status: 'PAUSED' },
    ];
    (campaignDataResourceService as any).getPauseCampaignManagerDataUsingGET = () => of(mockPausedCampaigns);
    component.getPausedTableData();
    tick();
    fixture.detectChanges();
    expect(component.pausedCampaigns).toEqual(mockPausedCampaigns); 
    expect(component.filteredPausedCampaigns).toEqual(mockPausedCampaigns);
  }));

  it('should filter active campaigns correctly when campaign is "active" and searchTerm is present', () => {
    component.activeCampaigns = [
      { id: 1, campaignName: 'Active Campaign 1', status: 'ACTIVE' },
      { id: 2, campaignName: 'Active Campaign 2', status: 'ACTIVE' },
    ];
    component.filteredActiveCampaigns = [...component.activeCampaigns];
    component.searchTerm = 'campaign 1'; 

    component.onSearchInput('active');

    expect(component.filteredActiveCampaigns.length).toEqual(1); 
    expect(component.filteredActiveCampaigns[0].campaignName).toEqual('Active Campaign 1'); 
  });

  it('should reset filtered active campaigns when searchTerm is empty', () => {
    component.activeCampaigns = [
      { id: 1, campaignName: 'Active Campaign 1', status: 'ACTIVE' },
      { id: 2, campaignName: 'Active Campaign 2', status: 'ACTIVE' },
    ];
    component.filteredActiveCampaigns = [...component.activeCampaigns];
    component.searchTerm = ''; 

    component.onSearchInput('active');

    expect(component.filteredActiveCampaigns).toEqual(component.activeCampaigns); 
  });

  it('should filter paused campaigns correctly when campaign is not "active" and searchTerm is present', () => {
    component.pausedCampaigns = [
      { id: 1, campaignName: 'Paused Campaign 1', status: 'PAUSED' },
      { id: 2, campaignName: 'Paused Campaign 2', status: 'PAUSED' },
    ];
    component.filteredPausedCampaigns = [...component.pausedCampaigns];
    component.searchTerm = 'campaign 1'; 

    component.onSearchInput('paused');

    expect(component.filteredPausedCampaigns.length).toEqual(1); 
    expect(component.filteredPausedCampaigns[0].campaignName).toEqual('Paused Campaign 1');
  });

  it('should reset filtered paused campaigns when searchTerm is empty', () => {
    component.pausedCampaigns = [
      { id: 1, campaignName: 'Paused Campaign 1', status: 'PAUSED' },
      { id: 2, campaignName: 'Paused Campaign 2', status: 'PAUSED' },
    ];
    component.filteredPausedCampaigns = [...component.pausedCampaigns];
    component.searchTerm = ''; 
    component.onSearchInput('paused');
    expect(component.filteredPausedCampaigns).toEqual(component.pausedCampaigns); 
  });

  it('should reset pagination for active campaigns when activeCampaigns is defined', () => {
    component.activeCampaigns = [
      { id: 1, campaignName: 'Active Campaign 1', status: 'ACTIVE' },
      { id: 2, campaignName: 'Active Campaign 2', status: 'ACTIVE' },
    ];
    component.selectedPageSize = 10;
    component.PAGES = 1;

    spyOn(PaginationComponent, 'processPages').and.callThrough();
    component.resetPagination();

    expect(component.activePaginatedRows).toBeDefined(); 
    expect(PaginationComponent.processPages).toHaveBeenCalledWith(
      component.activeCampaigns,
      component.PAGES,
      component.selectedPageSize
    ); 
    expect(component.CURR_PAGE).toEqual(1); 
    expect(component.PAGES).toEqual(component.activePaginatedRows.length); 
  });

  it('should reset elPagination if available', () => {
    component.activeCampaigns = [
      { id: 1, campaignName: 'Active Campaign 1', status: 'ACTIVE' },
    ];
    component.elPagination = {
      resetPage: jasmine.createSpy('resetPage')
    };

    component.resetPagination();
    expect(component.elPagination.resetPage).toHaveBeenCalled(); 
  });

  // it('should update URL params when showActiveCampaign is true and showPausedCampaign is false', () => {
  //   component.showActiveCampaign = true;
  //   component.showPausedCampaign = false;
  //   component.selectedPageSize = 10;
  //   component.pausedSelectedPageSize = 20;

  //   spyOn(router, 'navigate').and.stub();

  //   component.updateUrlParams();

  //   expect(router.navigate).toHaveBeenCalledWith([], {
  //     relativeTo: route,
  //     queryParams: { view: 'active', pageSize: component.selectedPageSize },
  //     queryParamsHandling: 'merge'
  //   });
  // });


  it('should open approve confirmation dialog and call confirmApprove', fakeAsync(() => {
    const mockAlert = { id: 1, message: 'Test Alert' };

    spyOn(dialog, 'open').and.callFake(() => {
      return {
        afterClosed: () => {
          return of(true); 
        }
      } as MatDialogRef<CampaignConfirmationPopupComponent>; 
    });

    spyOn(component, 'confirmApprove');

    component.onApproveClick(mockAlert);
    fixture.detectChanges();
    tick();

    expect(component.selectedAlert).toEqual(mockAlert); 

    expect(dialog.open).toHaveBeenCalledWith(CampaignConfirmationPopupComponent, {
      data: {
        alert: mockAlert,
        isApprovalRequest: true
      },
      backdropClass: 'blur-background'
    });

    expect(component.confirmApprove).toHaveBeenCalled();
  }));
  
  it('should open reject confirmation dialog and call confirmReject', fakeAsync(() => {
    const mockAlert = { id: 1, message: 'Test Alert' };

    spyOn(dialog, 'open').and.callFake(() => {
      return {
        afterClosed: () => of(true) 
      } as MatDialogRef<CampaignConfirmationPopupComponent>; 
    });

    spyOn(component, 'confirmReject');

    component.onRejectClick(mockAlert);
    fixture.detectChanges();
    tick();

    expect(component.selectedAlert).toEqual(mockAlert); 

    expect(dialog.open).toHaveBeenCalledWith(CampaignConfirmationPopupComponent, {
      data: {
        alert: mockAlert,
        isApprovalRequest: false
      },
      backdropClass: 'blur-background'
    });

    expect(component.confirmReject).toHaveBeenCalled();
  }));

  // it('should navigate to software-details if item severity is HIGH', () => {
  //   const item = { severity: 'HIGH', campaignId: '123' };
  //   component.onViewClick(item);
  //   spyOn(router, 'navigate');
  //   expect(router.navigate).not.toHaveBeenCalledWith(['/screens/campaign-management/software-details', '123']);
  // });
});