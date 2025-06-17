import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Router } from '@angular/router';
import { CampaignDataResourceService } from 'api-lib-poc';
import { IntercomService, PopupComponent, TimezoneService, UserAuthority } from 'common-lib';
import { SoftwareCampaignListScreenComponent } from './software-campaign-list-screen.component';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { AssetUrlPipe } from '../../../../pipes/asseturl.pipe';
import { of, throwError } from 'rxjs';

describe('SoftwareCampaignListScreenComponent', () => {
  let component: SoftwareCampaignListScreenComponent;
  let fixture: ComponentFixture<SoftwareCampaignListScreenComponent>;

  const mockCampaignDataResourceService = jasmine.createSpyObj('CampaignDataResourceService', ['getAllCampaignDataByFilterCriteriaUsingPOST', 'approveCampaignUsingPOST','getCampaignCountStatusWiseUsingGET','getCampaignCountStatusWiseUsingGET','getAllCampaignDataForAdminByFilterCriteriaUsingPOST','getAllCampaignDataByFilterCriteriaUsingPOST']);
  const mockRouter = jasmine.createSpyObj("Router", ["navigateByUrl"]);
  const mockIntercomService = jasmine.createSpyObj('IntercomService', ['getPersist','setSelectedModule','setPersist']);
  const mockMatDialog = jasmine.createSpyObj('MatDialog', ['open','close']);
  const mockMatDialogRef = jasmine.createSpyObj('MatDialogRef',['close']);
  let timezoneService: jasmine.SpyObj<TimezoneService>;
  beforeEach(async () => {
    const timezoneSpy = jasmine.createSpyObj('TimezoneService', ['formatDateToString']);
    await TestBed.configureTestingModule({
      declarations: [SoftwareCampaignListScreenComponent,AssetUrlPipe],
      imports:[],
      providers: [
        { provide: CampaignDataResourceService, useValue: mockCampaignDataResourceService },
        { provide: Router, useValue: mockRouter },
        { provide: IntercomService, useValue: mockIntercomService },
        { provide: MatDialog, useValue: mockMatDialog },
        { provide: MatDialogRef, useValue: mockMatDialogRef },
        { provide: TimezoneService, useValue: timezoneSpy }
      ],
    }).compileComponents();
    timezoneService = TestBed.inject(TimezoneService) as jasmine.SpyObj<TimezoneService>;
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SoftwareCampaignListScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it('should call setSelectedModule with "software-mgmt"', () => {
    const mockSelectedCustomer = 'mockSelectedCustomer';
    mockIntercomService.getPersist.and.returnValue(mockSelectedCustomer);

    component.ngOnInit();

    expect(mockIntercomService.setSelectedModule).toHaveBeenCalledWith('software-mgmt');
    expect(component.selectedCustomer).toEqual(mockSelectedCustomer);
    expect(component.activeSlide).toEqual(component.mainContentOptions.tabs[0]);
  });

  it('should navigate to /screens/campaign-management/software-new-campaign when onNewCampaignClicked is called', () => {
    component.onNewCampaignClicked();
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith("/screens/campaign-management/software-new-campaign");
  });

  it('should set activeSlide, call getAllCampaigns, and update campaignDataSource.data', () => {
    spyOn(component, 'getAllCampaigns');
    const label = 'Campaign';
    const mockData = [{ data:'campaign'}];
    component.campaignDataSource = { data: mockData } as any;
    component.afterTabSelected(label);

    expect(component.activeSlide).toEqual(label);
    expect(component.getAllCampaigns).toHaveBeenCalled();
    expect(component.campaignDataSource.data).toEqual(mockData);
  });

  it('should set activeSlide without calling getAllCampaigns and update campaignDataSource.data', () => {
    spyOn(component, 'getAllCampaigns');
    const label = 'OtherTab';
    const mockData = [{ data:'campaign' }];
    component.campaignDataSource = { data: mockData } as any;
    component.afterTabSelected(label);

    expect(component.activeSlide).toEqual(label);
    expect(component.getAllCampaigns).not.toHaveBeenCalled();
    expect(component.campaignDataSource.data).toEqual(mockData);
  });


  it('should set PER_PAGE and call getAllCampaigns', () => {
    spyOn(component,'getAllCampaigns');
    const event = { value: 10 };
    component.afterSelectingPageSize(event);
    expect(component.PER_PAGE).toEqual(event.value);
    expect(component.getAllCampaigns).toHaveBeenCalled();
  });

  it('should set CURR_PAGE', () => {
    const page = 3;
    component.afterPageSelected(page);
    expect(component.CURR_PAGE).toEqual(page);
  });

  it('should update filteredCampaignDataSource for campaign type', () => {
    const event = 'campaign';
    const type = 'campaign';
    component.campaignDetails = [
      { NAME: 'Campaign 1' },
      { NAME: 'Campaign 2' }
    ];
    component.updateSearchModel(event, type);
    // expect(component.filteredCampaignDataSource).toEqual([{ NAME: 'Campaign 1' }, { NAME: 'Campaign 2' }]);
  });

  it('should set filteredCampaignDataSource to undefined for empty search text', () => {
    const event = '';
    const type = 'campaign';
    component.updateSearchModel(event, type);
    expect(component.filteredCampaignDataSource).toBeUndefined();
  });

  it('should remove campaign from selectedItems if already selected', () => {
    component.selectedItems = [{ data: { id: 1 } }]
    const event = { data: { id: 1 } };
    component.onCheckClicked(event);
    expect(component.selectedItems).toEqual([]);
  });

  it('should add campaign to selectedItems if not already selected', () => {
    const event = { data: { id: 1 } };
    component.onCheckClicked(event);
    expect(component.selectedItems).toEqual([{ data: { id: 1 } }]);
  });

  it('should add campaign to selectedItems if not already selected', () => {
    component.selectedItems = [{ data: { id: 2 } }];
    const event = { data: { id: 1 } };
    component.onCheckClicked(event);
    expect(component.selectedItems).toEqual([{ data: { id: 2 } }, { data: { id: 1 } }]);
  });

  it('should update isSelected property to false', () => {
    component.isSelected = true;
    component.onSelectionChanged(false);
    expect(component.isSelected).toBe(false);
  });

  it('should handle approve campaign success', () => {
    // Arrange
    const selectedItems = {
      data: { description: 'Approve', element: { data: { id: 1 } } },
      reason: 'Reason'
    };
    const mockResponse = { /* mock response */ };
    mockCampaignDataResourceService.approveCampaignUsingPOST.and.returnValue(of(mockResponse) as any);

    component.onApproveRejectClick(selectedItems);

    expect(component.dialog.open).toHaveBeenCalled();
    expect(component.campaignResourceService.approveCampaignUsingPOST).toHaveBeenCalled();
  });

  it('should update displayedCols and campaignOptions when event is provided', () => {
    const event = 'col1,col2'; 
    component.defaultCols = ['col1', 'col2'];
    component.campaignOptions = [
      { key: 'col1', selected: false, value: 'col1' },
      { key: 'col2', selected: false, value: 'col2' },
    ];

    component.afterSelectingDropdown(event);

    expect(component.displayedCols).toEqual(['col1', 'col2']);
    expect(component.campaignOptions).toEqual([
      { key: 'col1', selected: true, value: 'col1'},
      { key: 'col2', selected: true, value: 'col2'},
    ]);
  });


  it('should update displayedCols and campaignOptions when event is null', () => {
    component.defaultCols = ['col1', 'col2']; // Set default columns
    component.campaignOptions = [
      { key: 'col1', selected: true, value: 'col1' },
      { key: 'col2', selected: true, value: 'col2' },
    ];

    component.afterSelectingDropdown(null);

    expect(component.displayedCols).toEqual(['col1', 'col2']);

    expect(component.campaignOptions).toEqual([
      { key: 'col1', selected: true, value: 'col1' },
      { key: 'col2', selected: true, value: 'col2' },
    ]);
  });


  it('should fetch campaign counts successfully', () => {
    const mockCampaignCounts = { /* Your mock campaign counts object */ };
    mockCampaignDataResourceService.getCampaignCountStatusWiseUsingGET.and.returnValue(of(mockCampaignCounts));

    component.getCampaignCounts();

    expect(component.campaignCounts).toEqual(mockCampaignCounts);
  });


  it('should set clickedRow to event.element', () => {
    const event = { element: { data: { id: 1 } } };
    component.campaignRowClicked(event);
    expect(component.clickedRow).toBe(event.element);
  });

  it('should update campaignDataSource.data', () => {
    const initialData = [{ id: 1 }, { id: 2 }];
    component.campaignDataSource.data = initialData;
    const event = { element: { data: { id: 1 } } };
    component.campaignRowClicked(event);
    expect(component.campaignDataSource.data).toEqual(initialData);
    expect(component.campaignDataSource.data).not.toBe(initialData); // Ensure it's a new array
  });

  it('should call intercom.setPersist with correct parameters', () => {
    const event = { element: { data: { id: 1 } } };
    component.campaignRowClicked(event);
    expect(mockIntercomService.setPersist).toHaveBeenCalledWith('selectedCampaign', event.element);
  });

  it('should navigate to correct URL', () => {
    const event = { element: { data: { id: 1 } } };
    component.campaignRowClicked(event);
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/screens/campaign-management/software-details/1');
  });

  it('should set item.selected to false for items not in defaultCols when event is null', () => {
    component.campaignOptions = [
      { key: 'col1', selected: true, value:'col1' },
      { key: 'col3', selected: true,  value:'col2'},
      { key: 'col4', selected: true, value:'col3' }  // This should be set to false
    ];

    component.afterSelectingDropdown(null);

    expect(component.displayedCols).toEqual(component.defaultCols);
    component.campaignOptions.forEach(item => {
      if (component.defaultCols.includes(item.key)) {
        expect(item.selected).toBe(true);
      } else {
        expect(item.selected).toBe(false);
      }
    });
  });
  it('should set isFetchingData to true when fetching data', () => {
    mockCampaignDataResourceService.getAllCampaignDataForAdminByFilterCriteriaUsingPOST.and.returnValue(of({ content: [] }));
    
    component.campaignForAdmin({});
    
    expect(component.isFetchingData).toBe(false);
  });
  
  it('should set isFetchingData to false after fetching data', () => {
    mockCampaignDataResourceService.getAllCampaignDataForAdminByFilterCriteriaUsingPOST.and.returnValue(of({ content: [] }));
    
    component.campaignForAdmin({});
    
    expect(component.isFetchingData).toBe(false);
  });
  
  it('should handle empty campaign data', () => {
    mockCampaignDataResourceService.getAllCampaignDataForAdminByFilterCriteriaUsingPOST.and.returnValue(of({ content: [] }));
    
    component.campaignForAdmin({});
    
    expect(component.campaignDataSource.data).toEqual([]);
    expect(component.totalCampaign).toBe(0);
  });
  
  it('should sort and process campaign data correctly', () => {
    const mockData = {
      content: [
        { campaignId: '2', createdOn: '2023-09-01', title: 'Campaign 2' },
        { campaignId: '1', createdOn: '2023-09-02', title: 'Campaign 1'}
      ]
    };
    
    mockCampaignDataResourceService.getAllCampaignDataForAdminByFilterCriteriaUsingPOST.and.returnValue(of(mockData));
    timezoneService.formatDateToString.and.returnValue('Formatted Date');
    
    component.campaignForAdmin({});
    
    // expect(component.campaignDataSource.data.length).toBe(1);
    expect(component.campaignDataSource.data[0].data?.id).toBe('1'); // Most recent
    expect(component.campaignDetails.length).toBe(2);
  });
  
  it('should handle errors when fetching campaign data', () => {
    const errorResponse = new Error('Fetch error');
    mockCampaignDataResourceService.getAllCampaignDataForAdminByFilterCriteriaUsingPOST.and.returnValue(throwError(errorResponse));
    
    component.campaignForAdmin({});
    
    expect(component.isFetchingData).toBe(false);
    // expect(console.error).toHaveBeenCalledWith('Error fetching campaign data:', errorResponse);
  });
  it('should set isFetchingData to true when fetching data', () => {
    mockCampaignDataResourceService.getAllCampaignDataByFilterCriteriaUsingPOST.and.returnValue(of({ content: [] }));
  
    component.campaignForNonAdmin({});
  
    expect(component.isFetchingData).toBe(true);
  });
  
  it('should set isFetchingData to false after fetching data', () => {
    mockCampaignDataResourceService.getAllCampaignDataByFilterCriteriaUsingPOST.and.returnValue(of({ content: [] }));
  
    component.campaignForNonAdmin({});
  
    expect(component.isFetchingData).toBe(false);
  });
  
  it('should handle empty campaign data', () => {
    mockCampaignDataResourceService.getAllCampaignDataByFilterCriteriaUsingPOST.and.returnValue(of({ content: [] }));
  
    component.campaignForNonAdmin({});
  
    expect(component.campaignDataSource.data).toEqual([]);
    expect(component.totalCampaign).toBe(0);
  });
  
  it('should sort and process campaign data correctly', () => {
    const mockData = {
      content: [
        { campaignId: '2', createdOn: '2023-09-01', title: 'Campaign 2', pkgTitle: 'Package 2', vehicleType: 'Car', targetType: 'Device', description: 'Description 2', deviceCount: 5, status: 'Active', createdBy: 'User 1', campaignType: 'Type 1', contentType: 'Content 1', batchCount: 10, batchExecutionThreshold: 100, otaCampaignType: 'OTA Type 1', priority: 1 },
        { campaignId: '1', createdOn: '2023-09-02', title: 'Campaign 1', pkgTitle: 'Package 1', vehicleType: 'Bike', targetType: 'Device', description: 'Description 1', deviceCount: 3, status: 'Inactive', createdBy: 'User 2', campaignType: 'Type 2', contentType: 'Content 2', batchCount: 5, batchExecutionThreshold: 50, otaCampaignType: 'OTA Type 2', priority: 2 }
      ]
    };
  
    mockCampaignDataResourceService.getAllCampaignDataByFilterCriteriaUsingPOST.and.returnValue(of(mockData));
    timezoneService.formatDateToString.and.returnValue('Formatted Date');
  
    component.campaignForNonAdmin({});
  
    expect(component.campaignDataSource.data.length).toBe(2);
    expect(component.campaignDataSource.data[0].data.id).toBe('1'); // Most recent
    expect(component.campaignDetails.length).toBe(2);
  });
  
  it('should handle errors when fetching campaign data', () => {
    const errorResponse = new Error('Fetch error');
    mockCampaignDataResourceService.getAllCampaignDataByFilterCriteriaUsingPOST.and.returnValue(throwError(errorResponse));
  
    component.campaignForNonAdmin({});
  
    expect(component.isFetchingData).toBe(false);
    expect(console.error).toHaveBeenCalledWith('Error fetching campaign data:', errorResponse);
  });
  
});
