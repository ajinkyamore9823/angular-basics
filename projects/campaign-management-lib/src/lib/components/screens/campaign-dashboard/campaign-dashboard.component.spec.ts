import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { CampaignDashboardComponent } from './campaign-dashboard.component';
import { IntercomService, PaginationComponent } from 'common-lib';
import { BatchDetailResourceService, CampaignDataResourceService, PauseCampaignRequestResourceService } from 'api-lib';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { of, BehaviorSubject } from 'rxjs';
import { ActiveCampaignRespDTO } from 'api-lib/model/activeCampaignRespDTO';
import { PauseCampaignRequestDTO } from 'api-lib/model/pauseCampaignRequestDTO';
import { HttpResponse } from '@angular/common/http';
import { NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule } from '@angular/forms';

describe('CampaignDashboardComponent', () => {
  let component: CampaignDashboardComponent;
  let fixture: ComponentFixture<CampaignDashboardComponent>;
  let intercomService: jasmine.SpyObj<IntercomService>;
  let campaignDataResourceService: jasmine.SpyObj<CampaignDataResourceService>;
  let pauseCampaignRequestResourceService: jasmine.SpyObj<PauseCampaignRequestResourceService>;
  let dialog: jasmine.SpyObj<MatDialog>;
  let router: jasmine.SpyObj<Router>;
  let route: ActivatedRoute;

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
      declarations: [ CampaignDashboardComponent ],
      imports: [ NgbTooltipModule, FormsModule ],
      providers: [
        { provide: IntercomService, useValue: intercomServiceSpy },
        { provide: CampaignDataResourceService, useValue: campaignDataResourceServiceSpy },
        { provide: PauseCampaignRequestResourceService, useValue: pauseCampaignRequestResourceServiceSpy },
        { provide: MatDialog, useValue: dialogSpy },
        { provide: Router, useValue: routerSpy },
        { provide: ActivatedRoute, useValue: { queryParams: of({}) } }
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CampaignDashboardComponent);
    component = fixture.componentInstance;
    intercomService = TestBed.inject(IntercomService) as jasmine.SpyObj<IntercomService>;
    campaignDataResourceService = TestBed.inject(CampaignDataResourceService) as jasmine.SpyObj<CampaignDataResourceService>;
    pauseCampaignRequestResourceService = TestBed.inject(PauseCampaignRequestResourceService) as jasmine.SpyObj<PauseCampaignRequestResourceService>;
    dialog = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    route = TestBed.inject(ActivatedRoute);

    component.selectedCustomerId = 1;
    component.status = ['IN_PROGRESS'];
  });

  describe('onConfirmResume', () => {
    it('should resume campaign and update table data', fakeAsync(() => {
      component.rowData = { campaignId: 1, campaignName: 'Campaign 1' };
      const response: PauseCampaignRequestDTO = {} as PauseCampaignRequestDTO;
      pauseCampaignRequestResourceService.resumeCampaignUsingPOST.and.returnValue(of(new HttpResponse({ body: response })));
      spyOn(component, 'getTableData');
      spyOn(component, 'closePopup');

      component.onConfirmResume();
      tick(3000);

      expect(pauseCampaignRequestResourceService.resumeCampaignUsingPOST).toHaveBeenCalledWith(component.rowData.campaignId);
      expect(dialog.open).toHaveBeenCalled();
      expect(component.getTableData).toHaveBeenCalled();
      expect(component.closePopup).toHaveBeenCalled();
    }));
  });

  describe('onConfirmPause', () => {
    it('should pause campaign and update table data', fakeAsync(() => {
      component.rowData = { campaignId: 1, campaignName: 'Campaign 1' };
      const response: PauseCampaignRequestDTO = {} as PauseCampaignRequestDTO;
      pauseCampaignRequestResourceService.pauseCampaignUsingPOST.and.returnValue(of(new HttpResponse({ body: response })));
      spyOn(component, 'getTableData');
      spyOn(component, 'closePopup');

      component.onConfirmPause();
      tick(3000);

      expect(pauseCampaignRequestResourceService.pauseCampaignUsingPOST).toHaveBeenCalledWith(component.rowData.campaignId);
      expect(dialog.open).toHaveBeenCalled();
      expect(component.getTableData).toHaveBeenCalled();
      expect(component.closePopup).toHaveBeenCalled();
    }));
  });

  describe('confirmApprove', () => {
    it('should approve campaign and update data', fakeAsync(() => {
      component.selectedAlert = { campaignId: 1 };
      const response = 'Success';
      campaignDataResourceService.approvePendingCampaignsUsingPOST.and.returnValue(of(new HttpResponse({ body: response })));
      spyOn(component, 'openApproveSuccessPopup');
      spyOn(component, 'getTableData');
      spyOn(component, 'getAlertData');
      const dialogRefMock = jasmine.createSpyObj('MatDialogRef', ['close']);
      component.approveConfirmationDialogRef = dialogRefMock;

      component.confirmApprove();
      tick(1500);

      expect(campaignDataResourceService.approvePendingCampaignsUsingPOST).toHaveBeenCalled();
      expect(dialogRefMock.close).toHaveBeenCalled();
      expect(component.openApproveSuccessPopup).toHaveBeenCalledWith(component.selectedAlert);
      expect(component.getTableData).toHaveBeenCalled();
      expect(component.getAlertData).toHaveBeenCalled();
    }));
  });

  describe('confirmReject', () => {
    it('should reject campaign and update data', fakeAsync(() => {
      component.selectedAlert = { campaignId: 1 };
      const response = 'Success';
      campaignDataResourceService.rejectPendingCampaignsUsingPOST.and.returnValue(of(new HttpResponse({ body: response })));
      spyOn(component, 'openRejectSuccessPopup');
      spyOn(component, 'getAlertData');
      spyOn(component, 'getTableData');
      const dialogRefMock = jasmine.createSpyObj('MatDialogRef', ['close']);
      component.rejectConfirmationDialogRef = dialogRefMock;

      component.confirmReject();
      tick(1500);

      expect(campaignDataResourceService.rejectPendingCampaignsUsingPOST).toHaveBeenCalled();
      expect(dialogRefMock.close).toHaveBeenCalled();
      expect(component.openRejectSuccessPopup).toHaveBeenCalledWith(component.selectedAlert);
      expect(component.getAlertData).toHaveBeenCalled();
      expect(component.getTableData).toHaveBeenCalled();
    }));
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

  describe('applyFilters', () => {
    it('should apply filters for active campaigns', () => {
      component.activeCampaigns = [
        { startOn: '2023-06-01', status: { pending: 10, failed: 5, inProgress: 20, complete: 65 } },
        { startOn: '2023-06-02', status: { pending: 5, failed: 10, inProgress: 15, complete: 70 } }
      ];
      component.activeSortBy = 'Sort by Date';
      component.isResetActive = false;

      component.applyFilters('active');

      expect(component.filteredActiveCampaigns.length).toBe(2);
      expect(component.filteredActiveCampaigns[0].startOn).toBe('2023-06-01');
    });

    it('should apply filters for paused campaigns', () => {
      component.pausedCampaigns = [
        { startOn: '2023-06-01', status: { failed: 5, paused: 20, complete: 75 } },
        { startOn: '2023-06-02', status: { failed: 10, paused: 15, complete: 75 } }
      ];
      component.pausedSortBy = 'Failed';
      component.isResetActive = false;

      component.applyFilters('paused');

      expect(component.filteredPausedCampaigns.length).toBe(2);
      expect(component.filteredPausedCampaigns[0].status.failed).toBe(5);
    });
  });

  describe('resetFilter', () => {
    it('should reset active filter', () => {
      component.activeSortBy = 'Pending';
      component.filteredActiveCampaigns = [];
      component.activeCampaigns = [{ id: 1 }, { id: 2 }];

      component.resetFilter('active');

      expect(component.activeSortBy).toBeNull();
      expect(component.filteredActiveCampaigns).toEqual(component.activeCampaigns);
      expect(component.isResetActive).toBeTruthy();
    });

    it('should reset paused filter', () => {
      component.pausedSortBy = 'Failed';
      component.filteredPausedCampaigns = [];
      component.pausedCampaigns = [{ id: 1 }, { id: 2 }];

      component.resetFilter('paused');

      expect(component.pausedSortBy).toBeNull();
      expect(component.filteredPausedCampaigns).toEqual(component.pausedCampaigns);
      expect(component.isResetActive).toBeTruthy();
    });
  });

  describe('filterClickHandle', () => {
    it('should handle filter click for active campaigns', () => {
      spyOn(component, 'applyFilters');
      const filterValue = 'Pending';

      component.filterClickHandle(filterValue);

      expect(component.activeSortBy).toBe(filterValue);
      expect(component.isResetActive).toBeFalsy();
      expect(component.applyFilters).toHaveBeenCalledWith('active');
    });
  });

  describe('pausedFilterClickHandle', () => {
    it('should handle filter click for paused campaigns', () => {
      spyOn(component, 'applyFilters');
      const filterValue = 'Failed';

      component.pausedFilterClickHandle(filterValue);

      expect(component.pausedSortBy).toBe(filterValue);
      expect(component.isResetActive).toBeFalsy();
      expect(component.applyFilters).toHaveBeenCalledWith('paused');
    });
  });

  describe('onViewClick', () => {
    it('should navigate to software details if severity is HIGH', () => {
      const mockItem = { severity: 'HIGH', campaignId: 1 };

      component.onViewClick(mockItem);

      expect(router.navigate).toHaveBeenCalledWith(['/screens/campaign-management/software-details', mockItem.campaignId]);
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
      const dialogRefMock = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
      dialogRefMock.afterClosed.and.returnValue(of(null));
      dialog.open.and.returnValue(dialogRefMock);

      component.openApproveSuccessPopup(mockAlert);

      expect(dialog.open).toHaveBeenCalled();
      expect(component.closePopup).toHaveBeenCalled();
    });
  });

  describe('openRejectSuccessPopup', () => {
    it('should open reject success popup', () => {
      const mockAlert = { id: 1 };
      spyOn(component, 'closePopup');
      const dialogRefMock = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
      dialogRefMock.afterClosed.and.returnValue(of(null));
      dialog.open.and.returnValue(dialogRefMock);

      component.openRejectSuccessPopup(mockAlert);

      expect(dialog.open).toHaveBeenCalled();
      expect(component.closePopup).toHaveBeenCalled();
    });
  });
});
