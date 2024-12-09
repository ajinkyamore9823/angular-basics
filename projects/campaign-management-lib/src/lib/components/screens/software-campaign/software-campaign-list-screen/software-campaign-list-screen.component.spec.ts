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
        TranslateModule.forRoot() 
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
    expect(component.getAllPackages).not.toHaveBeenCalled(); 

    expect(component.selectedCustomerId).toBe(mockCustomerId);
    expect(component.selectedCustomer).toBe(mockSelectedCustomer);
    expect(component.activeSlide).toBe(component.mainContentOptions.tabs[0]);
  });

  it('should navigate to the correct URL when onNewCampaignClicked is called', () => {
    const expectedUrl = "/screens/remote-software-management/software-new-campaign";
    component.onNewCampaignClicked();
    expect(routerMock.navigateByUrl).toHaveBeenCalledWith(expectedUrl);
  });

  it('should set activeSlide and call getAllCampaigns when label is "Campaign"', () => {
    const label = 'Campaign';

    spyOn(component, 'getAllCampaigns');
    
    component.campaignDataSource.data = [{ id: 1 }];
    component.packageDataSource.data = [{ id: 2 }];

    component.afterTabSelected(label);

    expect(component.activeSlide).toBe(label);
    expect(component.getAllCampaigns).toHaveBeenCalled();
    expect(component.campaignDataSource.data).toEqual([{ id: 1 }]);
    expect(component.packageDataSource.data).toEqual([{ id: 2 }]);
  });

  it('should set activeSlide and not call getAllCampaigns when label is not "Campaign"', () => {
    const label = 'NotCampaign';

    spyOn(component, 'getAllCampaigns');

    component.campaignDataSource.data = [{ id: 1 }];
    component.packageDataSource.data = [{ id: 2 }];

    component.afterTabSelected(label);

    expect(component.activeSlide).toBe(label);
    expect(component.getAllCampaigns).not.toHaveBeenCalled();
    expect(component.campaignDataSource.data).toEqual([{ id: 1 }]);
    expect(component.packageDataSource.data).toEqual([{ id: 2 }]);
  });

  it('should handle campaignRowClicked correctly', () => {
    const mockEvent = { element: { data: { id: 1 } } };
    const expectedUrl = '/screens/remote-software-management/software-details/1';
  
    component.campaignDataSource = new MatTableDataSource([{ id: 1, name: 'Campaign 1' }]);
  
    spyOn(console, 'log');
  
    component.campaignRowClicked(mockEvent);
  
    expect(component.campaignDataSource.data).toEqual([{ id: 1, name: 'Campaign 1' }]);
    expect(console.log).toHaveBeenCalledWith('campaignRowClicked', mockEvent);
    expect(console.log).toHaveBeenCalledWith('datasource', component.campaignDataSource.data);
    expect(routerMock.navigateByUrl).toHaveBeenCalledWith(expectedUrl);
  });
  
  it('should fetch campaigns and update the component state correctly', () => {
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
  
    spyOn(PaginationComponent, 'processPages').and.callFake((data) => data);
    spyOn(component, 'anyCheckboxSelected');
    spyOn(component, 'onCheckClicked');
  
    component.getAllCampaigns();
  
    expect(campaignResourceServiceMock.getAllCampaignDataByFilterCriteriaUsingPOST).toHaveBeenCalledWith(
      {
        filterCriteria: `{\"$and\":[{\"customer_id\":${component.selectedCustomerId}},{\"\content_type":"SOFTWARE\"}]}`
      } as any,
      0,
      2000
    );
  
    expect(component.campaignDataSource.data[0].data.id).toBe(1); 
    expect(component.clickedCampaignId).toBe(1); 
    expect(component.campaignDetails.length).toBe(2);
    expect(component.PAGES).toBe(2);
    expect(component.totalPackage).toBe(2);
    expect(component.anyCheckboxSelected).toHaveBeenCalled();
    expect(component.onCheckClicked).toHaveBeenCalledWith(1);
  });

  it('should handle error when fetching campaigns', () => {
    campaignResourceServiceMock.getAllCampaignDataByFilterCriteriaUsingPOST.and.returnValue(throwError('Error'));
  
    spyOn(console, 'error');
  
    component.getAllCampaigns();
  
    expect(console.error).toHaveBeenCalledWith('Error fetching campaign data:', 'Error');
    expect(component.isFetchingData).toBeTruthy(); 
  });

  it('should update page size and process campaign data correctly on afterSelectingPageSize', () => {
    component.campaignDetails = [
      { data: { id: 1 }, name: 'Campaign 1' },
      { data: { id: 2 }, name: 'Campaign 2' },
      { data: { id: 3 }, name: 'Campaign 3' }
    ];
  
    component.PAGES = 1;
    component.selectedPageSize = 5;
  
    spyOn(PaginationComponent, 'processPages').and.callFake((data, pages, pageSize) => {
      return data.slice(0, pageSize); 
    });
  
    const event = { value: 2 };
  
    component.afterSelectingPageSize(event);
  
    expect(component.selectedPageSize).toBe(2);
    expect(PaginationComponent.processPages).toHaveBeenCalledWith(component.campaignDetails, component.PAGES, 2);
    expect(component.campaignDataSource.data.length).toBe(2);
    expect(component.campaignDataSource.data).toEqual([
      { data: { id: 1 }, name: 'Campaign 1' },
      { data: { id: 2 }, name: 'Campaign 2' }
    ]);
  });

  it('should correctly fetch and process package data in getAllPackages', () => {
    const mockResponse = {
      content: [
        { filename: 'Package 1', targetType: 'Type A', activationTime: '2024-01-01T00:00:00Z', createdBy: 'User A', updatedOn: '2024-01-01T00:00:00Z' },
        { filename: 'Package 2', targetType: 'Type B', activationTime: '2024-02-01T00:00:00Z', createdBy: 'User B', updatedOn: '2024-02-01T00:00:00Z' }
      ]
    };

    packageVersionResourceServiceMock.getPackageVersionBySearchCriteriaUsingPOST.and.returnValue(of(mockResponse));

    component.getAllPackages();

    expect(packageVersionResourceServiceMock.getPackageVersionBySearchCriteriaUsingPOST).toHaveBeenCalledWith(
      { filter_criteria: "{\"content_type\":\"SOFTWARE\"}" } as any,
      component.selectedCustomerId,
      null,
      'APPROVED',
      0,
      1000
    );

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

    expect(component.packageDetails).toEqual(mockResponse.content);
    expect(component.packageDataSource.data).toEqual(expectedData);
  });

  it('should update CURR_PAGE when afterPageSelected is called', () => {
    const testPage = 5;

    component.afterPageSelected(testPage);

    expect(component.CURR_PAGE).toBe(testPage);
  });
  
  it('should filter campaigns based on search term and update data sources', () => {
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
    component.PER_PAGE = 10; 
    component.PAGES = 0;
    component.CURR_PAGE = 1;

    const searchTerm = 'Campaign A';
    component.updateSearchModel(searchTerm, 'campaign');

    expect(component.filteredCampaignDataSource.length).toBe(1);
    expect(component.filteredCampaignDataSource[0]["SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.NAME"]).toBe("Campaign A");

    const processedData = PaginationComponent.processPages(component.filteredCampaignDataSource, component.PAGES, component.PER_PAGE);
    expect(component.campaignDataSource.data).toEqual(processedData);
    expect(component.PAGES).toBe(Math.ceil(component.filteredCampaignDataSource.length / component.PER_PAGE));
    expect(component.totalPackage).toBe(component.filteredCampaignDataSource.length);
    expect(component.CURR_PAGE).toBe(1);

    const emptySearchTerm = '';
    component.updateSearchModel(emptySearchTerm, 'campaign');

    expect(component.filteredCampaignDataSource.length).toBe(2); 
    expect(component.campaignDataSource.data.length).toBe(1); 
  });

  it('should add item to selectedItems if it is not already selected', () => {
    component.selectedItems = [];

    const event = { data: { id: 1 } };
    component.onCheckClicked(event);

    expect(component.selectedItems.length).toBe(1);
    expect(component.selectedItems[0].data.id).toBe(1);
  });

  it('should remove item from selectedItems if it is already selected', () => {
    component.selectedItems = [{ data: { id: 1 } }];

    const event = { data: { id: 1 } };
    component.onCheckClicked(event);

    expect(component.selectedItems.length).toBe(0);
  });

  it('should return true when selectedItems has one or more items', () => {
    component.selectedItems = [{ data: { id: 1 } }];

    const result = component.anyCheckboxSelected();

    expect(result).toBe(true);
  });

  it('should call onApproveClick with selectedItems when approveButtonClick is called', () => {
    spyOn(component, 'onApproveClick');

    component.approveButtonClick();

    expect(component.onApproveClick).toHaveBeenCalledWith(component.selectedItems);
  });

  it('should call onRejectClick with selectedItems when rejectButtonClick is called', () => {
    spyOn(component, 'onRejectClick');

    component.rejectButtonClick();

    expect(component.onRejectClick).toHaveBeenCalledWith(component.selectedItems);
  });

  it('should update isSelected when onSelectionChanged is called', () => {
    component.isSelected = false;
  
    component.onSelectionChanged(true);
  
    expect(component.isSelected).toBe(true);
  });

  it('should return true when all selected items are approved or rejected', () => {
    component.selectedItems = [
      { data: { status: 'APPROVED' } },
      { data: { status: 'REJECTED' } },
      { data: { status: 'APPROVED' } }
    ];
  
    const result = component.areCampaignsApprovedOrRejected();
  
    expect(result).toBe(true);
  });
 
  it('should call checkAuthorities after view is initialized', () => {
    spyOn(component, 'checkAuthorities');
  
    component.ngAfterViewInit();
  
    expect(component.checkAuthorities).toHaveBeenCalledTimes(1);
  });

  it('should update authorities and showApproveButton correctly', () => {
    const authorities = ['campaigns:approve-campaign', 'other-authority'];
    const menuServiceMock = jasmine.createSpyObj('MenuService', ['getClickedMenuItemAuthorities']);
    menuServiceMock.getClickedMenuItemAuthorities.and.returnValue(authorities);
    component.menuService = menuServiceMock;
  
    component.checkAuthorities();
  
    expect(component.authorities).toEqual(authorities);
    expect(component.showApproveButton).toBe(true);
  });

  it('should call approvePendingCampaignsUsingPOST and handle success', () => {
    const selectedItems = [{ data: { id: 1 } }, { data: { id: 2 } }];
    const response = { success: true };
    campaignResourceServiceMock.approvePendingCampaignsUsingPOST.and.returnValue(of(response));
    spyOn(component, 'getAllCampaigns'); 

    const dialogRefMock = {
      close: jasmine.createSpy('close')
    };
    dialogMock.open.and.returnValue(dialogRefMock as any);

    component.onApproveClick(selectedItems);

    expect(component.selectedItems).toEqual([]);
    expect(dialogMock.open).not.toHaveBeenCalledTimes(1);
    expect(campaignResourceServiceMock.approvePendingCampaignsUsingPOST).toHaveBeenCalledWith(
      { campaignIds: [1, 2] }, 'body'
    ); 
    expect(component.getAllCampaigns).toHaveBeenCalled();
  });

  it('should handle error when approvePendingCampaignsUsingPOST fails', () => {
    const selectedItems = [{ data: { id: 1 } }, { data: { id: 2 } }];
    const errorResponse = { error: 'Some error' };
    campaignResourceServiceMock.approvePendingCampaignsUsingPOST.and.returnValue(throwError(errorResponse));

    const dialogRefMock = {
      close: jasmine.createSpy('close')
    };
    dialogMock.open.and.returnValue(dialogRefMock as any);

    component.onApproveClick(selectedItems);

    expect(dialogMock.open).not.toHaveBeenCalledTimes(1); 
    expect(campaignResourceServiceMock.approvePendingCampaignsUsingPOST).toHaveBeenCalledWith(
      { campaignIds: [1, 2] }, 'body'
    ); 
  });

  it('should call rejectPendingCampaignsUsingPOST and handle success', () => {
    const selectedItems = [{ data: { id: 1 } }, { data: { id: 2 } }];
    const response = { success: true };
    campaignResourceServiceMock.rejectPendingCampaignsUsingPOST.and.returnValue(of(response));
    spyOn(component, 'getAllCampaigns'); 

    const dialogRefMock = {
      close: jasmine.createSpy('close')
    };
    dialogMock.open.and.returnValue(dialogRefMock as any);

    component.onRejectClick(selectedItems);

    expect(component.selectedItems).toEqual([]); 
    expect(campaignResourceServiceMock.rejectPendingCampaignsUsingPOST).toHaveBeenCalledWith(
      { campaignIds: [1, 2] }, 'body'
    ); 
    expect(component.getAllCampaigns).toHaveBeenCalled(); 
  });

  it('should handle error when rejectPendingCampaignsUsingPOST fails', () => {
    const selectedItems = [{ data: { id: 1 } }, { data: { id: 2 } }];
    const errorResponse = { error: 'Some error' };
    campaignResourceServiceMock.rejectPendingCampaignsUsingPOST.and.returnValue(throwError(errorResponse));

    const dialogRefMock = {
      close: jasmine.createSpy('close')
    };
    dialogMock.open.and.returnValue(dialogRefMock as any);

    component.onRejectClick(selectedItems);
    expect(campaignResourceServiceMock.rejectPendingCampaignsUsingPOST).toHaveBeenCalledWith(
      { campaignIds: [1, 2] }, 'body'
    );
  });

});

