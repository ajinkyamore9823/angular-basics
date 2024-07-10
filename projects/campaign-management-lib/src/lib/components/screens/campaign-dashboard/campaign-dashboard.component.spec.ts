import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CampaignDashboardComponent } from './campaign-dashboard.component';
import { IntercomService, PaginationComponent } from 'common-lib';
import { CampaignDataResourceService, PauseCampaignRequestResourceService, BatchDetailResourceService } from 'api-lib';
import { of } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { MatMenuModule } from '@angular/material/menu';
import { Router, ActivatedRoute } from '@angular/router';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';
import { HttpClientModule } from '@angular/common/http';
import { TranslateModule } from '@ngx-translate/core';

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
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CampaignDashboardComponent, AppDropdownStubComponent],
      imports: [MatMenuModule, NgbTooltipModule, HttpClientModule,TranslateModule.forRoot()],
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
        { provide: Router, useValue: jasmine.createSpyObj('Router', ['navigate']) },
        { provide: ActivatedRoute, useValue: {} },
        { provide: BatchDetailResourceService, useValue: {} },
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
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize properties and call getTableData and getAlertData on ngOnInit', () => {
    spyOn(component, 'getTableData');
    spyOn(component, 'getAlertData');
    // spyOn(component, 'pageSizeOptionsSelection');
    // spyOn(component, 'pageSizeOptionsSelectionPaused');
    component.ngOnInit();
    expect(component.CURR_PAGE).toBe(1);
    expect(component.PAGES).toBe(0);
    expect(component.P_CURR_PAGE).toBe(1);
    expect(component.P_PAGES).toBe(0);
    expect(component.selectedCustomerId).toBe(1);
    expect(component.getTableData).toHaveBeenCalled();
    expect(component.getAlertData).toHaveBeenCalled();
    // expect(component.pageSizeOptionsSelection).toHaveBeenCalled();
    // expect(component.pageSizeOptionsSelectionPaused).toHaveBeenCalled();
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

  it('should open resume confirmation dialog on resume click', () => {
    component.onResumeClick({});
    expect(dialog.open).toHaveBeenCalled();
  });

  it('should open pause confirmation dialog on pause click', () => {
    component.onPauseClick({});
    expect(dialog.open).toHaveBeenCalled();
  });

  it('should assign row data on tooltip', () => {
    const row = { id: 1 };
    component.tooltip(row);
    expect(component.rowData).toBe(row);
  });

  it('should fetch alert data on getAlertData', () => {
    component.getAlertData();
    expect(campaignDataResourceService.getCampaignalertsUsingGET).toHaveBeenCalled();
  });

  it('should navigate to software-details on view click for HIGH severity alert', () => {
    const item = { severity: 'HIGH', campaignId: '123' };
    component.onViewClick(item);
    expect(router.navigate).toHaveBeenCalledWith(['/screens/campaign-management/software-details', '123']);
  });
});
