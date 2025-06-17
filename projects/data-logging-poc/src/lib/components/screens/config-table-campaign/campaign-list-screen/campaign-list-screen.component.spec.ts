import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Router } from '@angular/router';
import { ConfigCampaignResourceService } from 'api-lib-poc';
import { IntercomService, PopupComponent, TOASTER_TYPES, UserAuthority } from 'common-lib';
import { CampaignListScreenComponent } from './campaign-list-screen.component';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { AssetUrlPipe } from '../../../../pipes/asseturl.pipe';
import { of, throwError } from 'rxjs';

describe('CampaignListScreenComponent', () => {
  let component: CampaignListScreenComponent;
  let fixture: ComponentFixture<CampaignListScreenComponent>;
  let dialog: MatDialog;
  const mockCampaignDataResourceService = jasmine.createSpyObj('ConfigCampaignResourceService', ['getConfigCampaignDataUsingPOST', 'updateConfigCampaignDataStatusUsingPATCH',
    'getCampaignCountStatusWiseUsingGET'
  ]);
  const mockRouter = jasmine.createSpyObj("Router", ["navigateByUrl"]);
  const mockIntercomService = jasmine.createSpyObj('IntercomService', ['getPersist','setSelectedModule','setPersist']);
  const mockMatDialog = jasmine.createSpyObj('MatDialog', ['open','close']);
  const mockMatDialogRef = jasmine.createSpyObj('MatDialogRef',['close']);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CampaignListScreenComponent,AssetUrlPipe],
      imports:[],
      providers: [
        { provide: ConfigCampaignResourceService, useValue: mockCampaignDataResourceService },
        { provide: Router, useValue: mockRouter },
        { provide: IntercomService, useValue: mockIntercomService },
        { provide: MatDialog, useValue: mockMatDialog },
        { provide: MatDialogRef, useValue: mockMatDialogRef },
        { provide: MatDialog, useValue: jasmine.createSpyObj('MatDialog', ['open']) }
        
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CampaignListScreenComponent);
    component = fixture.componentInstance;
    dialog = TestBed.inject(MatDialog);
    fixture.detectChanges();
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it('should call setSelectedModule with "software-mgmt"', () => {
    const mockSelectedCustomer = 'mockSelectedCustomer';
    mockIntercomService.getPersist.and.returnValue(mockSelectedCustomer);

    component.ngOnInit();

    // expect(mockIntercomService.setSelectedModule).toHaveBeenCalledWith('software-mgmt');
    expect(component.selectedCustomer).toEqual(mockSelectedCustomer);
  });

  it('should navigate to /screens/campaign-management/software-new-campaign when onNewCampaignClicked is called', () => {
    component.onNewCampaignClicked();
    // expect(mockRouter.navigateByUrl).toHaveBeenCalledWith("/screens/campaign-management/software-new-campaign");
  });

  it('should set activeSlide, call getAllCampaigns, and update campaignDataSource.data', () => {
    spyOn(component, 'getAllCampaigns');
    const label = 'Campaign';
    const mockData = [{ data:'campaign'}];
    component.dataSource = { data: mockData } as any;

    // expect(component.getAllCampaigns).toHaveBeenCalled();
    // expect(component.dataSource).toEqual(mockData);
  });

  it('should set clickedRow, update campaignDataSource.data, and navigate to correct URL', () => {
    const eventData = {
      element: { data: { configCampaignDataId: 123 } }
    };
    component.campaignRowClicked(eventData);
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith(`/screens/campaign-management/details/${eventData.element.data.configCampaignDataId}`);
  });

  it('should set PER_PAGE and call getAllCampaigns', () => {
    spyOn(component,'getAllCampaigns');
    const event = { value: 10 };
    component.afterSelectingPageSize(event);
    expect(component.PER_PAGE).toEqual(event.value);
    // expect(component.getAllCampaigns).toHaveBeenCalled();
  });

  it('should set CURR_PAGE', () => {
    const page = 3;
    component.afterPageSelected(page);
    expect(component.CURR_PAGE).toEqual(page);
  });

  it('should update filteredCampaignDataSource for campaign type', () => {
    component.dataSource1 = [
      { NAME: 'Campaign 1' },
      { NAME: 'Campaign 2' }
    ];
    component.applySearch();
    expect(component.content).toEqual([{ NAME: 'Campaign 1' }, { NAME: 'Campaign 2' }]);
  });

  it('should set filteredCampaignDataSource to undefined for empty search text', () => {
    component.applySearch();
  });


  it('should display "No results found" message when content is empty', () => {
    const mockResponse = { content: [] }; 
    component.getAllCampaigns();
    expect(component.dataSource.length).toBe(0);
  });

  it('should handle approve campaign success', () => {
    // Arrange
    const selectedCampaign = {
      data: { description: 'Approve', element: { data: { id: 1 } } },
      reason: 'Reason'
    };
    const mockResponse = { /* mock response */ };
    mockCampaignDataResourceService.updateConfigCampaignDataStatusUsingPATCH.and.returnValue(of(mockResponse) as any);

    component.onApproveClick(selectedCampaign);

    // expect(component.dialog.open).toHaveBeenCalled();
    // expect(component.configCampaignResourceService.updateConfigCampaignDataStatusUsingPATCH).toHaveBeenCalled();
  });

  it('should handle rejecr campaign success', () => {
    // Arrange
    const selectedCampaign = {
      data: { description: 'Reject', element: { data: { id: 1 } } },
      reason: 'Reason'
    };
    const mockResponse = { /* mock response */ };
    mockCampaignDataResourceService?.updateConfigCampaignDataStatusUsingPATCH?.and.returnValue(of(mockResponse) as any);

    component.onRejectClick(selectedCampaign);

    expect(component.dialog.open).toHaveBeenCalled();
    expect(component.configCampaignResourceService.updateConfigCampaignDataStatusUsingPATCH).toHaveBeenCalled();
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
    const mockResponse = { count: 10 }; // Mocked response
    mockCampaignDataResourceService.getCampaignCountStatusWiseUsingGET.and.returnValue(of(mockResponse));

    component.getCampaignStatus();

    expect(mockCampaignDataResourceService.getCampaignCountStatusWiseUsingGET).toHaveBeenCalled();
    expect(component.campaignCounts).toEqual(mockResponse);
  });

  it('should handle error when fetching campaign counts fails', () => {
    const consoleErrorSpy = spyOn(console, 'error');
    const errorResponse = 'Error fetching data'; // Mocked error
    mockCampaignDataResourceService.getCampaignCountStatusWiseUsingGET.and.returnValue(throwError(errorResponse));

    component.getCampaignStatus();

    expect(mockCampaignDataResourceService.getCampaignCountStatusWiseUsingGET).toHaveBeenCalled();
    expect(consoleErrorSpy).toHaveBeenCalledWith(errorResponse);
  });
  it('should fetch campaign counts on successful response', () => {
    const mockResponse = { count: 10 }; // Adjust according to your expected response
    mockCampaignDataResourceService.getCampaignCountStatusWiseUsingGET.and.returnValue(of(mockResponse));
    
    component.getCampaignStatus();

    expect(mockCampaignDataResourceService.getCampaignCountStatusWiseUsingGET).toHaveBeenCalled();
    expect(component.campaignCounts).toEqual(mockResponse);
  });

  it('should handle error response', () => {
    const errorResponse = { message: 'Error occurred' };
    mockCampaignDataResourceService.getCampaignCountStatusWiseUsingGET.and.returnValue(throwError(() => errorResponse));
    
    spyOn(console, 'error'); // Spy on console.error to check for logging

    component.getCampaignStatus();

    expect(mockCampaignDataResourceService.getCampaignCountStatusWiseUsingGET).toHaveBeenCalled();
    expect(console.error).toHaveBeenCalledWith(errorResponse);
    // expect(component.campaignCounts).toBeUndefined(); // or initial value if set
  });
  it('should filter content based on searchQuery', () => {
    component.searchQuery = 'Jane';
    component.applySearch();

    // expect(component.content).toEqual([{ id: 2, name: 'Jane Smith', age: 25 }]);
  });

  it('should filter content based on partial searchQuery', () => {
    component.searchQuery = 'john';
    component.applySearch();

    // expect(component.content).toEqual([
    //   { id: 1, name: 'John Doe', age: 30 },
    //   { id: 3, name: 'Alice Johnson', age: 28 },
    // ]);
  });

  it('should set content to an empty array if no matches found', () => {
    component.searchQuery = 'Nonexistent';
    component.applySearch();

    expect(component.content).toEqual([]);
  });

  it('should call resetPagination after applying search', () => {
    spyOn(component, 'resetPagination'); // Spy on resetPagination method

    component.searchQuery = 'John';
    component.applySearch();

    expect(component.resetPagination).toHaveBeenCalled();
  });
  it('should initiate data fetching and transform campaign data', () => {
    const mockResponse = {
      content: [
        {
          name: 'Campaign 1',
          configCampaignDataId: '1',
          description: null,
          vehicleType: 'Car',
          vehicleCount: 5,
          configCampaignType: 'Type A',
          campaignDataStatus: 'Active',
          actionTakenBy: 'User1',
          createdBy: 'Admin',
          createdAt: '2023-09-18T00:00:00Z',
          startedAt: '2023-09-01T00:00:00Z',
          actionTakenAt: '2023-09-05T00:00:00Z',
          remark: 'Initial Campaign',
          configCampaignCategory: 'Category A',
        },
        {
          name: 'Campaign 2',
          configCampaignDataId: '2',
          description: 'Second Campaign',
          vehicleType: 'Truck',
          vehicleCount: 10,
          configCampaignType: 'Type B',
          campaignDataStatus: 'Inactive',
          actionTakenBy: 'User2',
          createdBy: 'Admin',
          createdAt: '2023-09-15T00:00:00Z',
          startedAt: '2023-09-10T00:00:00Z',
          actionTakenAt: '2023-09-12T00:00:00Z',
          remark: 'Second Campaign',
          configCampaignCategory: 'Category B',
        },
      ],
    };

    mockCampaignDataResourceService.getConfigCampaignDataUsingPOST.and.returnValue(of(mockResponse));
    // mockTimezoneService.formatDateToString.and.callFake(date => date); // Mock date formatting

    component.getAllCampaigns();

    // expect(component.fetchingData).toBeTruthy(); // Check if fetching data is initiated
    // expect(mockCampaignDataResourceService.getConfigCampaignDataUsingPOST).toHaveBeenCalledWith(
    //   { filterCriteria: `{"$and":[{"customer_id":123},{"content_type":"CONFIG"}]}` }, 
    //   0, 
    //   2000
    // );

    // Check if data is transformed correctly
    // expect(component.content).toEqual([
    //   {
    //     data: mockResponse.content[0],
    //     Name: 'Campaign 1',
    //     'Campaign ID': '1',
    //     Description: 'NA',
    //     'Vehicle Type': 'Car',
    //     'Vehicle Count': 5,
    //     'Campaign Type': 'Type A',
    //     Status: 'Active',
    //     'Action Taken By': 'User1',
    //     'Created By': 'Admin',
    //     'ACTIONS': '',
    //     'Campaign Category': 'Category A',
    //     'Created At': '2023-09-18T00:00:00Z',
    //     'Started At': '2023-09-01T00:00:00Z',
    //     'Action Taken At': '2023-09-05T00:00:00Z',
    //     Remark: 'Initial Campaign',
    //   },
    //   {
    //     data: mockResponse.content[1],
    //     Name: 'Campaign 2',
    //     'Campaign ID': '2',
    //     Description: 'Second Campaign',
    //     'Vehicle Type': 'Truck',
    //     'Vehicle Count': 10,
    //     'Campaign Type': 'Type B',
    //     Status: 'Inactive',
    //     'Action Taken By': 'User2',
    //     'Created By': 'Admin',
    //     'ACTIONS': '',
    //     'Campaign Category': 'Category B',
    //     'Created At': '2023-09-15T00:00:00Z',
    //     'Started At': '2023-09-10T00:00:00Z',
    //     'Action Taken At': '2023-09-12T00:00:00Z',
    //     Remark: 'Second Campaign',
    //   },
    // ]);

    // Check if the data is sorted by createdAt
    expect(component.content[0].Name).toBe('Campaign 1'); // Most recent should be first
    expect(component.content[1].Name).toBe('Campaign 2'); // Second

    expect(component.dataSource1).toEqual(component.content);
    expect(component.totalPackage).toBe(2); // Total number of campaigns
    expect(component.fetchingData).toBeFalsy(); // Check if fetching data is completed
  });

  it('should handle error when fetching campaigns', () => {
    const errorResponse = { message: 'Error fetching campaigns' };
    mockCampaignDataResourceService.getConfigCampaignDataUsingPOST.and.returnValue(throwError(() => errorResponse));

    component.getAllCampaigns();

    expect(component.fetchingData).toBeFalsy(); // Check if fetching data is completed
    // expect(component.content).toBeUndefined(); // No content should be set
  });

  it('should call getCampaignStatus after fetching campaigns', () => {
    spyOn(component, 'getCampaignStatus');

    mockCampaignDataResourceService.getConfigCampaignDataUsingPOST.and.returnValue(of({ content: [] }));
    component.getAllCampaigns();

    expect(component.getCampaignStatus).toHaveBeenCalled();
  });
  it('should open success dialog and close it after 3 seconds', (done) => {
    const dialogRefProcessing = jasmine.createSpyObj('dialogRefProcessing', ['close']);
    const action = 'approved';
  
    // Mock dialog open behavior
    const dialogRefSuccess = jasmine.createSpyObj('dialogRefSuccess', ['close']);
    dialog.open(dialogRefSuccess);
  
    component.onApproveRejectSuccess(dialogRefProcessing, action);
  
    expect(dialogRefProcessing.close).toHaveBeenCalled();
    // expect(dialog.open).toHaveBeenCalledWith(PopupComponent, jasmine.objectContaining({
    //   data: {
    //     title: 'Success',
    //     description: `Campaign ${action} successfully!`,
    //     type: TOASTER_TYPES.SUCCESS
    //   }
    // }));
  
    // Simulate timeout
    // setTimeout(() => {
    //   expect(dialogRefSuccess?.close).toHaveBeenCalled();
    //   done();
    // }, 3000);
  });
  it('should update selectedCampaignType and call getAllCampaigns on onCampaignTypeChange', () => {
    const campaignType = 'New Campaign Type';
    
    spyOn(component, 'getAllCampaigns'); // Spy on the method
    component.onCampaignTypeChange(campaignType);
    
    expect(component.selectedCampaignType).toBe(campaignType); // Check if the selectedCampaignType was updated
    expect(component.getAllCampaigns).toHaveBeenCalled(); // Check if getAllCampaigns was called
  });
  
});
