import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { TranslateModule } from '@ngx-translate/core';
import { of, throwError } from 'rxjs';
import { SoftwareCampaignListScreenComponent } from './software-campaign-list-screen.component';
import { PackageVersionResourceService, CampaignDataResourceService } from 'api-lib';
import { IntercomService, MenuService, PaginationComponent } from 'common-lib';
import { MatTableDataSource } from '@angular/material/table';

describe('SoftwareCampaignListScreenComponent', () => {
  let component: SoftwareCampaignListScreenComponent;
  let fixture: ComponentFixture<SoftwareCampaignListScreenComponent>;

  // Create mocks for the services
  const routerMock = jasmine.createSpyObj('Router', ['navigateByUrl']);
  const packageVersionResourceServiceMock = jasmine.createSpyObj('PackageVersionResourceService', ['getPackageVersionBySearchCriteriaUsingPOST']);
  const campaignResourceServiceMock = jasmine.createSpyObj('CampaignDataResourceService', ['getAllCampaignDataByFilterCriteriaUsingPOST']);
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
  
});

