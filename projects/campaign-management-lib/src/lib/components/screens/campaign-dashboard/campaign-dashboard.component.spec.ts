import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CampaignDashboardComponent } from './campaign-dashboard.component';
import { IntercomService, PaginationComponent } from 'common-lib';
import { CampaignDataResourceService, PauseCampaignRequestResourceService } from 'api-lib';
import { of } from 'rxjs';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatMenuModule } from '@angular/material/menu';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { AlertsCampaignRespDTO } from 'api-lib/model/alertsCampaignRespDTO';
import { ActiveCampaignRespDTO } from 'api-lib/model/activeCampaignRespDTO';

// Create a stub component for app-dropdown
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
  let intercomService: IntercomService;
  let campaignDataResourceService: CampaignDataResourceService;
  let pauseCampaignRequestResourceService: PauseCampaignRequestResourceService;
  let dialog: MatDialog;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CampaignDashboardComponent, AppDropdownStubComponent],
      imports: [MatMenuModule],
      providers: [
        { provide: IntercomService, useValue: { getISub: () => of({ customerId: 1 }) } },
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
        { provide: MatDialog, useValue: jasmine.createSpyObj('MatDialog', ['open']) },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CampaignDashboardComponent);
    component = fixture.componentInstance;
    intercomService = TestBed.inject(IntercomService);
    campaignDataResourceService = TestBed.inject(CampaignDataResourceService);
    pauseCampaignRequestResourceService = TestBed.inject(PauseCampaignRequestResourceService);
    dialog = TestBed.inject(MatDialog);
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.destroy();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize properties and call getTableData and getAlertData on ngOnInit', () => {
    spyOn(component, 'getTableData');
    spyOn(component, 'getAlertData');
    spyOn(component, 'pageSizeOptionsSelection');
    spyOn(component, 'pageSizeOptionsSelectionPaused');
    component.ngOnInit();
    expect(component.CURR_PAGE).toBe(1);
    expect(component.PAGES).toBe(0);
    expect(component.P_CURR_PAGE).toBe(1);
    expect(component.P_PAGES).toBe(0);
    expect(component.selectedCustomerId).toBe(1);
    expect(component.getTableData).toHaveBeenCalled();
    expect(component.getAlertData).toHaveBeenCalled();
    expect(component.pageSizeOptionsSelection).toHaveBeenCalled();
    expect(component.pageSizeOptionsSelectionPaused).toHaveBeenCalled();
  });

  it('should fetch active and paused campaigns and process pagination on getTableData', () => {
    component.selectedCustomerId = 1;
    component.status = ['IN_PROGRESS'];
    spyOn(PaginationComponent, 'processPages').and.returnValue([[]]);
    component.getTableData();
    expect(campaignDataResourceService.getCampaignManagerDataUsingGET).toHaveBeenCalledWith(
      component.selectedCustomerId,
      component.status
    );
    expect(campaignDataResourceService.getPauseCampaignManagerDataUsingGET).toHaveBeenCalledWith(
      component.selectedCustomerId,
      'PAUSED'
    );
    expect(component.activePaginatedRows).toEqual([[]]);
    expect(component.pausedPaginatedRows).toEqual([[]]);
    expect(component.PAGES).toBe(1);
    expect(component.P_PAGES).toBe(1);
  });

  it('should update selected page size and reset pagination for active campaigns', () => {
    spyOn(component, 'resetPagination');
    component.afterSelectingActivePageSize({ value: 10 });
    expect(component.selectedPageSize).toBe(10);
    expect(component.resetPagination).toHaveBeenCalled();
  });

  it('should update selected page size and reset pagination for paused campaigns', () => {
    spyOn(component, 'resetPagination');
    component.afterSelectingPageSize({ value: 20 });
    expect(component.pausedSelectedPageSize).toBe(20);
    expect(component.resetPagination).toHaveBeenCalled();
  });

  it('should process pages and reset pagination on resetPagination', () => {
    component.elPagination = {
      resetPage: jasmine.createSpy('resetPage'),
    } as any;
    spyOn(PaginationComponent, 'processPages').and.returnValue([[]]);
    component.activeCampaigns = [{ id: 1 }];
    component.pausedCampaigns = [{ id: 2 }];
    component.resetPagination();
    expect(component.activePaginatedRows).toEqual([[]]);
    expect(component.pausedPaginatedRows).toEqual([[]]);
    expect(component.CURR_PAGE).toBe(1);
    expect(component.P_CURR_PAGE).toBe(1);
    expect(component.PAGES).toBe(1);
    expect(component.P_PAGES).toBe(1);
    expect(component.elPagination.resetPage).toHaveBeenCalledTimes(2);
  });

  it('should sort active campaigns based on selected filter', () => {
    spyOn(PaginationComponent, 'processPages').and.returnValue([[]]);
    component.activeCampaigns = [
      { startOn: '2023-06-18', status: { pending: 10 } },
      { startOn: '2023-06-17', status: { pending: 20 } },
    ];
    component.filterClickHandle('Sort by Date');
    expect(component.activeSortBy).toBe('Sort by Date');
    expect(component.activePaginatedRows).toEqual([[]]);
    expect(component.PAGES).toBe(1);
    expect(component.CURR_PAGE).toBe(1);
  });

  it('should sort paused campaigns based on selected filter', () => {
    spyOn(PaginationComponent, 'processPages').and.returnValue([[]]);
    component.pausedCampaigns = [
      { status: { pending: 10 } },
      { status: { pending: 20 } },
    ];
    component.pausedFilterClickHandle('Pending');
    expect(component.pausedSortBy).toBe('Pending');
    expect(component.pausedPaginatedRows).toEqual([[]]);
    expect(component.P_PAGES).toBe(1);
    expect(component.P_CURR_PAGE).toBe(1);
  });

  it('should update current page for active campaigns', () => {
    component.afterActivePageSelected(2);
    expect(component.CURR_PAGE).toBe(2);
  });

  it('should update current page for paused campaigns', () => {
    component.afterPageSelected(3);
    expect(component.P_CURR_PAGE).toBe(3);
  });

  it('should open resume confirmation dialog on resume click', () => {
    component.onResumeClick(null);
    expect(dialog.open).toHaveBeenCalledWith(component.resumeConfirmationTemplate, {
      width: '500px',
      disableClose: true,
    });
  });

  it('should close resume confirmation dialog on cancel', () => {
    component.resumeConfirmationDialogRef = jasmine.createSpyObj('MatDialogRef', ['close']);
    component.onCancelResume();
    expect(component.resumeConfirmationDialogRef.close).toHaveBeenCalled();
  });

  it('should resume campaign on confirm resume', () => {
    component.resumeConfirmationDialogRef = jasmine.createSpyObj('MatDialogRef', ['close']);
    component.rowData = { campaignId: 1 };
    spyOn(component, 'getTableData');
    component.onConfirmResume();
    expect(component.resumeConfirmationDialogRef.close).toHaveBeenCalled();
    expect(pauseCampaignRequestResourceService.resumeCampaignUsingPOST).toHaveBeenCalledWith(1);
    expect(component.getTableData).toHaveBeenCalled();
  });

  it('should open pause confirmation dialog on pause click', () => {
    component.onPauseClick(null);
    expect(dialog.open).toHaveBeenCalledWith(component.pauseConfirmationTemplate, {
      width: '500px',
      disableClose: true,
    });
  });

  it('should close pause confirmation dialog on cancel', () => {
    component.pauseConfirmationDialogRef = jasmine.createSpyObj('MatDialogRef', ['close']);
    component.onCancelPause();
    expect(component.pauseConfirmationDialogRef.close).toHaveBeenCalled();
  });

  it('should pause campaign on confirm pause', () => {
    component.pauseConfirmationDialogRef = jasmine.createSpyObj('MatDialogRef', ['close']);
    component.rowData = { campaignId: 1 };
    spyOn(component, 'getTableData');
    component.onConfirmPause();
    expect(component.pauseConfirmationDialogRef.close).toHaveBeenCalled();
    expect(pauseCampaignRequestResourceService.pauseCampaignUsingPOST).toHaveBeenCalledWith(1);
    expect(component.getTableData).toHaveBeenCalled();
  });

  it('should assign row data on tooltip', () => {
    const row = { id: 1 };
    component.tooltip(row);
    expect(component.rowData).toBe(row);
  });

  it('should populate page size options based on active paginated rows count', () => {
    component.activePaginatedRows = new Array(15);
    component.elPagePer = {
      afterSelected: new EventEmitter<any>(),
    } as any;
    spyOn(component.elPagePer.afterSelected, 'emit');
    component.pageSizeOptionsSelection();
    expect(component.pageSizeOptions).toEqual([{ value: 10 }, { value: 20 }]);
    expect(component.selectedPageSize).toBe(20);
    expect(component.elPagePer.afterSelected.emit).toHaveBeenCalledWith(20);
  });

  it('should populate page size options based on paused paginated rows count', () => {
    component.pausedPaginatedRows = new Array(35);
    component.elPagePer = {
      afterSelected: new EventEmitter<any>(),
    } as any;
    spyOn(component.elPagePer.afterSelected, 'emit');
    component.pageSizeOptionsSelectionPaused();
    expect(component.pageSizeOptionsPaused).toEqual([{ value: 10 }, { value: 20 }, { value: 30 }, { value: 50 }]);
    expect(component.pausedSelectedPageSize).toBe(50);
    expect(component.elPagePer.afterSelected.emit).toHaveBeenCalledWith(50);
  });

  it('should fetch alert data on getAlertData', () => {
    component.getAlertData();
    expect(campaignDataResourceService.getCampaignalertsUsingGET).toHaveBeenCalled();
  });
});