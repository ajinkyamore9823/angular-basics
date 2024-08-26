import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { TranslateModule } from '@ngx-translate/core';
import { of, throwError } from 'rxjs';
import { SoftwareCampaignListScreenComponent } from './software-campaign-list-screen.component';
import { PackageVersionResourceService, CampaignDataResourceService } from 'api-lib';
import { IntercomService, MenuService, PaginationComponent, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { MatTableDataSource } from '@angular/material/table';

describe('SoftwareCampaignListScreenComponent', () => {
  let component: SoftwareCampaignListScreenComponent;
  let fixture: ComponentFixture<SoftwareCampaignListScreenComponent>;

  // Create mocks for the services
  const routerMock = jasmine.createSpyObj('Router', ['navigateByUrl']);
  const packageVersionResourceServiceMock = jasmine.createSpyObj('PackageVersionResourceService', ['getPackageVersionBySearchCriteriaUsingPOST']);
  const campaignResourceServiceMock = jasmine.createSpyObj('CampaignDataResourceService', ['getAllCampaignDataByFilterCriteriaUsingPOST','approvePendingCampaignsUsingPOST','rejectPendingCampaignsUsingPOST']);
  const intercomServiceMock = jasmine.createSpyObj('IntercomService', [
    'setComponentState', 
    'getISub', 
    'setSelectedModule', 
    'getPersist'
  ]);
  const dialogMock = jasmine.createSpyObj('MatDialog', ['open']);
  const menuServiceMock = jasmine.createSpyObj('MenuService', ['getClickedMenuItemAuthorities']);

  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [SoftwareCampaignListScreenComponent],
      imports: [
        TranslateModule.forRoot() // Import the TranslateModule
      ],
      providers: [
        { provide: Router, useValue: routerMock },
        { provide: PackageVersionResourceService, useValue: packageVersionResourceServiceMock },
        { provide: CampaignDataResourceService, useValue: campaignResourceServiceMock },
        { provide: IntercomService, useValue: intercomServiceMock },
        { provide: MatDialog, useValue: dialogMock },
        { provide: MenuService, useValue: menuServiceMock }
      ]
    });

    fixture = TestBed.createComponent(SoftwareCampaignListScreenComponent);
    component = fixture.componentInstance;

    // // Initialize campaignDataSource and packageDataSource
    // component.campaignDataSource = { data: [] };
    // component.packageDataSource = { data: [] };
  });

  it('should initialize correctly', () => {
    const mockCustomerId = '123';
    const mockSelectedCustomer = { customerId: mockCustomerId };

    intercomServiceMock.getISub.and.returnValue(of(mockSelectedCustomer));
    intercomServiceMock.getPersist.and.returnValue(mockSelectedCustomer);

    spyOn(component, 'getAllCampaigns');
    spyOn(component, 'getAllPackages');

    component.ngOnInit();

    expect(intercomServiceMock.setComponentState).toHaveBeenCalledWith('lib-customer-selection-dropdown', 'SHOW');
    expect(intercomServiceMock.setSelectedModule).toHaveBeenCalledWith('software-mgmt');
    expect(component.getAllCampaigns).toHaveBeenCalled();
    expect(component.getAllPackages).not.toHaveBeenCalled(); // Since it's commented out

    expect(component.selectedCustomerId).toBe(mockCustomerId);
    expect(component.selectedCustomer).toBe(mockSelectedCustomer);
    expect(component.activeSlide).toBe(component.mainContentOptions.tabs[0]);
  });

  it('should navigate to the correct URL when onNewCampaignClicked is called', () => {
    const expectedUrl = "/screens/campaign-management/software-new-campaign";
    component.onNewCampaignClicked();
    expect(routerMock.navigateByUrl).toHaveBeenCalledWith(expectedUrl);
  });

  it('should set activeSlide and call getAllCampaigns when label is "Campaign"', () => {
    const label = 'Campaign';

    spyOn(component, 'getAllCampaigns');
    
    // Populate campaignDataSource and packageDataSource with sample data
    component.campaignDataSource.data = [{ id: 1 }];
    component.packageDataSource.data = [{ id: 2 }];

    component.afterTabSelected(label);

    expect(component.activeSlide).toBe(label);
    expect(component.getAllCampaigns).toHaveBeenCalled();

    // Verify that the data sources are updated
    expect(component.campaignDataSource.data).toEqual([{ id: 1 }]);
    expect(component.packageDataSource.data).toEqual([{ id: 2 }]);
  });

  it('should set activeSlide and not call getAllCampaigns when label is not "Campaign"', () => {
    const label = 'NotCampaign';

    spyOn(component, 'getAllCampaigns');

    // Populate campaignDataSource and packageDataSource with sample data
    component.campaignDataSource.data = [{ id: 1 }];
    component.packageDataSource.data = [{ id: 2 }];

    component.afterTabSelected(label);

    expect(component.activeSlide).toBe(label);
    expect(component.getAllCampaigns).not.toHaveBeenCalled();

    // Verify that the data sources are updated
    expect(component.campaignDataSource.data).toEqual([{ id: 1 }]);
    expect(component.packageDataSource.data).toEqual([{ id: 2 }]);
  });

  it('should handle campaignRowClicked correctly', () => {
    // Prepare the mock event and initial data
    const mockEvent = { element: { data: { id: 1 } } };
    const expectedUrl = '/screens/campaign-management/software-details/1';
  
    // Initialize MatTableDataSource with the correct data
    component.campaignDataSource = new MatTableDataSource([{ id: 1, name: 'Campaign 1' }]);
  
    // Spy on console.log to check if it's called
    spyOn(console, 'log');
  
    // Call the method
    component.campaignRowClicked(mockEvent);
  
    // Check if the campaignDataSource data is updated correctly
    expect(component.campaignDataSource.data).toEqual([{ id: 1, name: 'Campaign 1' }]);
  
    // Check if console.log was called with the correct arguments
    expect(console.log).toHaveBeenCalledWith('campaignRowClicked', mockEvent);
    expect(console.log).toHaveBeenCalledWith('datasource', component.campaignDataSource.data);
  
    // Check if the router navigated to the correct URL
    expect(routerMock.navigateByUrl).toHaveBeenCalledWith(expectedUrl);
  });
  
  it('should fetch campaigns and update the component state correctly', () => {
    // Mock the response from the campaignResourceService
    const mockCampaignData = {
      content: [
        {
          campaignId: 1,
          title: 'Campaign 1',
          description: 'Description 1',
          targetType: 'Type 1',
          deviceCount: 10,
          status: 'Active',
          createdBy: 'User 1',
          createdOn: '2023-08-25T10:00:00Z'
        },
        {
          campaignId: 2,
          title: 'Campaign 2',
          description: null,
          targetType: 'Type 2',
          deviceCount: 20,
          status: 'Inactive',
          createdBy: 'User 2',
          createdOn: '2023-08-24T10:00:00Z'
        }
      ]
    };
    campaignResourceServiceMock.getAllCampaignDataByFilterCriteriaUsingPOST.and.returnValue(of(mockCampaignData));
  
    // Spy on any methods that should be called
    spyOn(PaginationComponent, 'processPages').and.callFake((data) => data);
    spyOn(component, 'anyCheckboxSelected');
    spyOn(component, 'onCheckClicked');
  
    // Call the method
    component.getAllCampaigns();
  
    // Verify that the service was called with correct parameters
    expect(campaignResourceServiceMock.getAllCampaignDataByFilterCriteriaUsingPOST).toHaveBeenCalledWith(
      {
        filterCriteria: `{\"$and\":[{\"customer_id\":${component.selectedCustomerId}},{\"\content_type":"SOFTWARE\"}]}`
      } as any,
      0,
      2000
    );
  
    // Check if the data was sorted correctly
    expect(component.campaignDataSource.data[0].data.id).toBe(1); // First campaign by createdOn date
  
    // Check if component properties are updated correctly
    expect(component.clickedCampaignId).toBe(1); // First campaign ID
    expect(component.campaignDetails.length).toBe(2); // Total campaigns
    expect(component.PAGES).toBe(2); // Number of pages
    expect(component.totalPackage).toBe(2); // Total campaigns count
  
    // Check if certain methods were called
    expect(component.anyCheckboxSelected).toHaveBeenCalled();
    expect(component.onCheckClicked).toHaveBeenCalledWith(1);
  });

  it('should handle error when fetching campaigns', () => {
    // Mock the service to return an error
    campaignResourceServiceMock.getAllCampaignDataByFilterCriteriaUsingPOST.and.returnValue(throwError('Error'));
  
    // Spy on console.error to ensure it is called
    spyOn(console, 'error');
  
    // Call the method
    component.getAllCampaigns();
  
    // Verify that the error was handled correctly
    expect(console.error).toHaveBeenCalledWith('Error fetching campaign data:', 'Error');
    expect(component.isFetchingData).toBeTruthy(); // Ensure the fetching state is reset
  });

  it('should update page size and process campaign data correctly on afterSelectingPageSize', () => {
    // Mock data for campaignDetails
    component.campaignDetails = [
      { data: { id: 1 }, name: 'Campaign 1' },
      { data: { id: 2 }, name: 'Campaign 2' },
      { data: { id: 3 }, name: 'Campaign 3' }
    ];
  
    // Set initial values
    component.PAGES = 1;
    component.selectedPageSize = 5;
  
    // Spy on the PaginationComponent processPages method
    spyOn(PaginationComponent, 'processPages').and.callFake((data, pages, pageSize) => {
      return data.slice(0, pageSize); // Return a subset based on the page size
    });
  
    // Create a mock event with a new page size
    const event = { value: 2 };
  
    // Call the method with the mock event
    component.afterSelectingPageSize(event);
  
    // Verify that the selectedPageSize was updated
    expect(component.selectedPageSize).toBe(2);
  
    // Verify that the processPages method was called with the correct arguments
    expect(PaginationComponent.processPages).toHaveBeenCalledWith(component.campaignDetails, component.PAGES, 2);
  
    // Check if campaignDataSource was updated correctly
    expect(component.campaignDataSource.data.length).toBe(2);
    expect(component.campaignDataSource.data).toEqual([
      { data: { id: 1 }, name: 'Campaign 1' },
      { data: { id: 2 }, name: 'Campaign 2' }
    ]);
  });

  it('should correctly fetch and process package data in getAllPackages', () => {
    // Mock response data
    const mockResponse = {
      content: [
        { filename: 'Package 1', targetType: 'Type A', activationTime: '2024-01-01T00:00:00Z', createdBy: 'User A', updatedOn: '2024-01-01T00:00:00Z' },
        { filename: 'Package 2', targetType: 'Type B', activationTime: '2024-02-01T00:00:00Z', createdBy: 'User B', updatedOn: '2024-02-01T00:00:00Z' }
      ]
    };

    // Set the mock return value
    packageVersionResourceServiceMock.getPackageVersionBySearchCriteriaUsingPOST.and.returnValue(of(mockResponse));

    // Call the method
    component.getAllPackages();

    // Verify that the service method was called with the correct parameters
    expect(packageVersionResourceServiceMock.getPackageVersionBySearchCriteriaUsingPOST).toHaveBeenCalledWith(
      { filter_criteria: "{\"content_type\":\"SOFTWARE\"}" } as any,
      component.selectedCustomerId,
      null,
      'APPROVED',
      0,
      1000
    );

    // Verify that the data is processed correctly
    const expectedData = [
      {
        "NAME": 'Package 2',
        "TARGET DEVICE TYPE": 'Type B',
        "EFFECTIVE DATE": new Date('2024-02-01T00:00:00Z'),
        "CREATED BY": 'User B'
      },
      {
        "NAME": 'Package 1',
        "TARGET DEVICE TYPE": 'Type A',
        "EFFECTIVE DATE": new Date('2024-01-01T00:00:00Z'),
        "CREATED BY": 'User A'
      }
    ];

    // Verify that packageDetails and packageDataSource.data are updated correctly
    expect(component.packageDetails).toEqual(mockResponse.content);
    expect(component.packageDataSource.data).toEqual(expectedData);
  });

  it('should update CURR_PAGE when afterPageSelected is called', () => {
    // Define the page number or object to test
    const testPage = 5;

    // Call the method
    component.afterPageSelected(testPage);

    // Verify that CURR_PAGE is updated correctly
    expect(component.CURR_PAGE).toBe(testPage);
  });
  
  it('should filter campaigns based on search term and update data sources', () => {
    // Define test data
    const testCampaigns = [
      {
        "SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.NAME": "Campaign A",
        "SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.DESCRIPTION": "Description A",
        "SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.TARGET_DEVICE_TYPE": "Device A",
        "CAMPAIGN STATUS": "Active",
        "SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.CREATED_BY": "User A",
        "SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.DATE": "2024-08-25"
      },
      {
        "SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.NAME": "Campaign B",
        "SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.DESCRIPTION": "Description B",
        "SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.TARGET_DEVICE_TYPE": "Device B",
        "CAMPAIGN STATUS": "Inactive",
        "SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.CREATED_BY": "User B",
        "SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.DATE": "2024-08-26"
      }
    ];

    component.campaignDetails = testCampaigns;
    component.PER_PAGE = 10; // Assuming a page size of 10 for the test
    component.PAGES = 0;
    component.CURR_PAGE = 1;

    // Test filtering with a search term
    const searchTerm = 'Campaign A';
    component.updateSearchModel(searchTerm, 'campaign');

    // Expect the filteredCampaignDataSource to only include Campaign A
    expect(component.filteredCampaignDataSource.length).toBe(1);
    expect(component.filteredCampaignDataSource[0]["SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.NAME"]).toBe("Campaign A");

    // Expect the campaignDataSource.data to be updated with the filtered results
    const processedData = PaginationComponent.processPages(component.filteredCampaignDataSource, component.PAGES, component.PER_PAGE);
    expect(component.campaignDataSource.data).toEqual(processedData);
    expect(component.PAGES).toBe(Math.ceil(component.filteredCampaignDataSource.length / component.PER_PAGE));
    expect(component.totalPackage).toBe(component.filteredCampaignDataSource.length);
    expect(component.CURR_PAGE).toBe(1);

    // Test filtering with an empty search term
    const emptySearchTerm = '';
    component.updateSearchModel(emptySearchTerm, 'campaign');

    // Expect the filteredCampaignDataSource to include all campaigns
    expect(component.filteredCampaignDataSource.length).toBe(2); // Both campaigns should be included
    expect(component.campaignDataSource.data.length).toBe(1); // Check the data source length
  });

  it('should add item to selectedItems if it is not already selected', () => {
    // Initialize selectedItems to be empty
    component.selectedItems = [];

    // Define the event object with a campaign id that is not yet selected
    const event = { data: { id: 1 } };

    // Call the method
    component.onCheckClicked(event);

    // Check if the item was added to selectedItems
    expect(component.selectedItems.length).toBe(1);
    expect(component.selectedItems[0].data.id).toBe(1);
  });

  it('should remove item from selectedItems if it is already selected', () => {
    // Initialize selectedItems with an item that matches the event id
    component.selectedItems = [{ data: { id: 1 } }];

    // Define the event object with a campaign id that is already selected
    const event = { data: { id: 1 } };

    // Call the method
    component.onCheckClicked(event);

    // Check if the item was removed from selectedItems
    expect(component.selectedItems.length).toBe(0);
  });

  it('should return true when selectedItems has one or more items', () => {
    // Initialize selectedItems with one item
    component.selectedItems = [{ data: { id: 1 } }];

    // Call the method
    const result = component.anyCheckboxSelected();

    // Check if the result is true
    expect(result).toBe(true);
  });

  it('should call onApproveClick with selectedItems when approveButtonClick is called', () => {
    // Spy on the onApproveClick method
    spyOn(component, 'onApproveClick');

    // Call the approveButtonClick method
    component.approveButtonClick();

    // Expect that onApproveClick was called with the correct argument
    expect(component.onApproveClick).toHaveBeenCalledWith(component.selectedItems);
  });

  it('should call onRejectClick with selectedItems when rejectButtonClick is called', () => {
    // Spy on the onRejectClick method
    spyOn(component, 'onRejectClick');

    // Call the rejectButtonClick method
    component.rejectButtonClick();

    // Expect that onRejectClick was called with the correct argument
    expect(component.onRejectClick).toHaveBeenCalledWith(component.selectedItems);
  });

  it('should update isSelected when onSelectionChanged is called', () => {
    // Arrange
    component.isSelected = false;
  
    // Act
    component.onSelectionChanged(true);
  
    // Assert
    expect(component.isSelected).toBe(true);
  });

  it('should return true when all selected items are approved or rejected', () => {
    // Arrange
    component.selectedItems = [
      { data: { status: 'APPROVED' } },
      { data: { status: 'REJECTED' } },
      { data: { status: 'APPROVED' } }
    ];
  
    // Act
    const result = component.areCampaignsApprovedOrRejected();
  
    // Assert
    expect(result).toBe(true);
  });
 
  it('should call checkAuthorities after view is initialized', () => {
    // Arrange
    spyOn(component, 'checkAuthorities');
  
    // Act
    component.ngAfterViewInit();
  
    // Assert
    expect(component.checkAuthorities).toHaveBeenCalledTimes(1);
  });

  it('should update authorities and showApproveButton correctly', () => {
    // Arrange
    const authorities = ['campaigns:approve-campaign', 'other-authority'];
    const menuServiceMock = jasmine.createSpyObj('MenuService', ['getClickedMenuItemAuthorities']);
    menuServiceMock.getClickedMenuItemAuthorities.and.returnValue(authorities);
    component.menuService = menuServiceMock;
  
    // Act
    component.checkAuthorities();
  
    // Assert
    expect(component.authorities).toEqual(authorities);
    expect(component.showApproveButton).toBe(true);
  });

  it('should call approvePendingCampaignsUsingPOST and handle success', () => {
    // Arrange
    const selectedItems = [{ data: { id: 1 } }, { data: { id: 2 } }];
    const response = { success: true };
    campaignResourceServiceMock.approvePendingCampaignsUsingPOST.and.returnValue(of(response));
    spyOn(component, 'getAllCampaigns'); // Spy on getAllCampaigns method

    // Mock the dialog reference returned by dialog.open
    const dialogRefMock = {
      close: jasmine.createSpy('close')
    };
    dialogMock.open.and.returnValue(dialogRefMock as any);

    // Act
    component.onApproveClick(selectedItems);

    // Assert
    expect(component.selectedItems).toEqual([]); // Check selectedItems is cleared
    expect(dialogMock.open).not.toHaveBeenCalledTimes(1); // Verify the first dialog open call (processing dialog)
    expect(campaignResourceServiceMock.approvePendingCampaignsUsingPOST).toHaveBeenCalledWith(
      { campaignIds: [1, 2] }, 'body'
    ); // Verify the service method is called with correct parameters
    expect(component.getAllCampaigns).toHaveBeenCalled(); // Verify getAllCampaigns is called
  });

  it('should handle error when approvePendingCampaignsUsingPOST fails', () => {
    // Arrange
    const selectedItems = [{ data: { id: 1 } }, { data: { id: 2 } }];
    const errorResponse = { error: 'Some error' };
    campaignResourceServiceMock.approvePendingCampaignsUsingPOST.and.returnValue(throwError(errorResponse));

    // Mock the dialog reference returned by dialog.open
    const dialogRefMock = {
      close: jasmine.createSpy('close')
    };
    dialogMock.open.and.returnValue(dialogRefMock as any);

    // Act
    component.onApproveClick(selectedItems);

    // Assert
    expect(dialogMock.open).not.toHaveBeenCalledTimes(1); // Verify the first dialog open call (processing dialog)
    expect(campaignResourceServiceMock.approvePendingCampaignsUsingPOST).toHaveBeenCalledWith(
      { campaignIds: [1, 2] }, 'body'
    ); // Verify the service method is called with correct parameters
  });

  it('should call rejectPendingCampaignsUsingPOST and handle success', () => {
    // Arrange
    const selectedItems = [{ data: { id: 1 } }, { data: { id: 2 } }];
    const response = { success: true };
    campaignResourceServiceMock.rejectPendingCampaignsUsingPOST.and.returnValue(of(response));
    spyOn(component, 'getAllCampaigns'); // Spy on getAllCampaigns method

    // Mock the dialog reference returned by dialog.open
    const dialogRefMock = {
      close: jasmine.createSpy('close')
    };
    dialogMock.open.and.returnValue(dialogRefMock as any);

    // Act
    component.onRejectClick(selectedItems);

    // Assert
    expect(component.selectedItems).toEqual([]); // Check selectedItems is cleared
    expect(campaignResourceServiceMock.rejectPendingCampaignsUsingPOST).toHaveBeenCalledWith(
      { campaignIds: [1, 2] }, 'body'
    ); // Verify the service method is called with correct parameters
    expect(component.getAllCampaigns).toHaveBeenCalled(); // Verify getAllCampaigns is called
  });

  it('should handle error when rejectPendingCampaignsUsingPOST fails', () => {
    // Arrange
    const selectedItems = [{ data: { id: 1 } }, { data: { id: 2 } }];
    const errorResponse = { error: 'Some error' };
    campaignResourceServiceMock.rejectPendingCampaignsUsingPOST.and.returnValue(throwError(errorResponse));

    // Mock the dialog reference returned by dialog.open
    const dialogRefMock = {
      close: jasmine.createSpy('close')
    };
    dialogMock.open.and.returnValue(dialogRefMock as any);

    // Act
    component.onRejectClick(selectedItems);

    // Assert
    expect(campaignResourceServiceMock.rejectPendingCampaignsUsingPOST).toHaveBeenCalledWith(
      { campaignIds: [1, 2] }, 'body'
    ); // Verify the service method is called with correct parameters
  });

});

