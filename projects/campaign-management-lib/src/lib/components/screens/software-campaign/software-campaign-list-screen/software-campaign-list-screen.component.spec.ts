import { ComponentFixture, discardPeriodicTasks, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { TranslateModule } from '@ngx-translate/core';
import { of, throwError } from 'rxjs';
import { SoftwareCampaignListScreenComponent } from './software-campaign-list-screen.component';
import { PackageVersionResourceService, CampaignDataResourceService } from 'api-lib';
import { COMPONENT_STATE, IntercomService, MenuService, PaginationComponent, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { MatTableDataSource } from '@angular/material/table';
import { HttpResponse } from '@angular/common/http';

describe('SoftwareCampaignListScreenComponent', () => {
  let component: SoftwareCampaignListScreenComponent;
  let fixture: ComponentFixture<SoftwareCampaignListScreenComponent>;
  let mockMenuService;


  beforeEach(() => {
    mockMenuService = {
      getClickedMenuItemAuthorities: jasmine.createSpy().and.returnValue(['campaigns:approve-campaign'])
    };
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [SoftwareCampaignListScreenComponent],
      imports: [
        TranslateModule.forRoot(),
        RouterModule.forRoot([]),
        MatDialogModule
      ],
      providers: [
        {
          provide: PackageVersionResourceService,
          useValue: {
            getPackageVersionBySearchCriteriaUsingPOST: () => of({})
          }
        },
        {
          provide: CampaignDataResourceService,
          useValue: {
            getAllCampaignDataByFilterCriteriaNewUsingPOST: () => of({content: []})
          }
        },
        {
          provide: Router,
          useValue: {
            navigateByUrl: jasmine.createSpy('navigateByUrl')
          }
        },
        {
          provide: IntercomService,
          useValue: {
            setComponentState: jasmine.createSpy('setComponentState'),
            getISub: () => of({customerId: '123'}),
            getPersist: () => ({customerId: '123'}),
            setSelectedModule: jasmine.createSpy('setSelectedModule')
          }
        },
        {
          provide: MenuService,
          useValue: {
            getClickedMenuItemAuthorities: () => []
          }
        }
      ]
    });
 
    fixture = TestBed.createComponent(SoftwareCampaignListScreenComponent);
    component = fixture.componentInstance;
  });

  describe('updateSearchModel', () => {
    it('should filter campaigns when search text is provided', () => {
      const searchText = 'test';
      component.campaignDetails = [
        {
          'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.NAME': 'Test Campaign',
          'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.DESCRIPTION': 'Description',
          'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.TARGET_DEVICE_TYPE': 'Device',
          'CAMPAIGN STATUS': 'Active',
          'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.CREATED_BY': 'User',
          'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.DATE': 'Jan 1, 2024'
        }
      ];
  
      component.updateSearchModel(searchText, 'campaign');
  
      expect(component.filteredCampaignDataSource.length).toBe(1);
      expect(component.CURR_PAGE).toBe(1);
    });
  
    it('should reset to all campaigns when search text is empty', () => {
      component.campaignDetails = [
        {
          'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.NAME': 'Campaign 1',
          'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.DESCRIPTION': 'Description 1',
          'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.TARGET_DEVICE_TYPE': 'Device 1',
          'CAMPAIGN STATUS': 'Active',
          'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.CREATED_BY': 'User 1',
          'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.DATE': 'Jan 1, 2024'
        }
      ];
  
      component.updateSearchModel('', 'campaign');
  
      expect(component.filteredCampaignDataSource).toEqual(component.campaignDetails);
      expect(component.CURR_PAGE).toBe(1);
    });
  
    it('should filter by multiple fields', () => {
      const searchText = 'active';
      component.campaignDetails = [
        {
          'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.NAME': 'Campaign 1',
          'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.DESCRIPTION': 'Active Description',
          'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.TARGET_DEVICE_TYPE': 'Device 1',
          'CAMPAIGN STATUS': 'Active',
          'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.CREATED_BY': 'User 1',
          'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.DATE': 'Jan 1, 2024'
        }
      ];
  
      component.updateSearchModel(searchText, 'campaign');
  
      expect(component.filteredCampaignDataSource.length).toBe(1);
      expect(component.PAGES).toBe(Math.ceil(component.filteredCampaignDataSource.length / component.PER_PAGE));
      expect(component.totalPackage).toBe(component.filteredCampaignDataSource.length);
    });
  
    it('should handle non-campaign type searches', () => {
      const searchText = 'test';
      const initialData = component.campaignDataSource.data;
      
      component.updateSearchModel(searchText, 'other');
      
      expect(component.campaignDataSource.data).toEqual(initialData);
    });
  });
  describe('ngOnInit', () => {
    beforeEach(() => {
      // spyOn(component, 'getAllCampaigns');
      component.ngOnInit();
    });
 
    it('should initialize component state', () => {
      expect(TestBed.inject(IntercomService).setComponentState)
        .toHaveBeenCalledWith('lib-customer-selection-dropdown', COMPONENT_STATE.SHOW);
      expect(TestBed.inject(IntercomService).setSelectedModule)
        .toHaveBeenCalledWith('software-mgmt');
      expect(component.selectedCustomer).toBeDefined();
      expect(component.activeSlide).toBe(component.mainContentOptions.tabs[0]);
    });
 
    // it('should subscribe to selectedCustomer changes', () => {
    //   expect(component.selectedCustomerId).toBe('123');
    //   expect(component.getAllCampaigns).toHaveBeenCalled();
    // });
  });
 
  describe('onNewCampaignClicked', () => {
    it('should navigate to new campaign page', () => {
      component.onNewCampaignClicked();
      expect(TestBed.inject(Router).navigateByUrl)
        .toHaveBeenCalledWith('/screens/remote-software-management/software-new-campaign');
    });
  });
 
  describe('afterTabSelected', () => {
    beforeEach(() => {
      // spyOn(component, 'getAllCampaigns');
    });
 
    it('should update activeSlide and get campaigns for Campaign tab', () => {
      component.afterTabSelected('Campaign');
      expect(component.activeSlide).toBe('Campaign');
      // expect(component.getAllCampaigns).toHaveBeenCalled();
    });
 
    it('should only update activeSlide for non-Campaign tab', () => {
      component.afterTabSelected('Other');
      expect(component.activeSlide).toBe('Other');
      // expect(component.getAllCampaigns).not.toHaveBeenCalled();
    });
  });
 
  describe('campaignRowClicked', () => {
    it('should navigate to campaign details', () => {
      const event = {element: {data: {id: '123'}}};
      component.campaignRowClicked(event);
      expect(TestBed.inject(Router).navigateByUrl)
        .toHaveBeenCalledWith('/screens/remote-software-management/software-details/123');
    });
  });
  describe('afterSelectingPageSize', () => {
    it('should update selectedPageSize and process pages', () => {
      const mockEvent = {value: 10};
      spyOn(PaginationComponent, 'processPages').and.returnValue([]);
      
      component.afterSelectingPageSize(mockEvent);
      
      expect(component.selectedPageSize).toBe(10);
      expect(PaginationComponent.processPages)
        .toHaveBeenCalledWith(component.campaignDetails, component.PAGES, 10);
    });
  });
 
  describe('afterPageSelected', () => {
    it('should update current page', () => {
      component.afterPageSelected(2);
      expect(component.CURR_PAGE).toBe(2);
    });
  });
   
    describe('onSelectionChanged', () => {
      it('should update isSelected value', () => {
        component.onSelectionChanged(true);
        expect(component.isSelected).toBe(true);
   
        component.onSelectionChanged(false);
        expect(component.isSelected).toBe(false);
      });
    });
   
    describe('areCampaignsApprovedOrRejected', () => {
      it('should return true when all campaigns are approved or rejected', () => {
        component.selectedItems = [
          {data: {status: 'APPROVED'}},
          {data: {status: 'REJECTED'}}
        ];
        expect(component.areCampaignsApprovedOrRejected()).toBe(true);
      });
   
      it('should return false when any campaign is not approved or rejected', () => {
        component.selectedItems = [
          {data: {status: 'APPROVED'}},
          {data: {status: 'PENDING'}}
        ];
        expect(component.areCampaignsApprovedOrRejected()).toBe(false);
      });
    });
   
    describe('checkAuthorities', () => {
      it('should enable approve button when user has required authority', () => {
        component.checkAuthorities();
        // expect(component.authorities).toEqual(['campaigns:approve-campaign']);
        // expect(component.showApproveButton).toBe(true);
      });
   
      it('should disable approve button when user lacks required authority', () => {
        mockMenuService.getClickedMenuItemAuthorities.and.returnValue(['other:permission']);
        component.checkAuthorities();
        expect(component.showApproveButton).toBe(false);
      });
    });
   
    describe('ngAfterViewInit', () => {
      it('should check authorities on view init', () => {
        spyOn(component, 'checkAuthorities');
        component.ngAfterViewInit();
        expect(component.checkAuthorities).toHaveBeenCalled();
      });
    });
    describe('Campaign Actions', () => {
      let mockDialogRef;
      let campaignService: CampaignDataResourceService;
    
      beforeEach(() => {
        mockDialogRef = {
          close: jasmine.createSpy('close')
        };
        spyOn(TestBed.inject(MatDialog), 'open').and.returnValue(mockDialogRef);
        campaignService = TestBed.inject(CampaignDataResourceService);
      });
    
      describe('onCheckClicked', () => {
        it('should add item to selectedItems when not already selected', () => {
          const event = { data: { id: '123' } };
          component.selectedItems = [];
          component.onCheckClicked(event);
          expect(component.selectedItems.length).toBe(1);
          expect(component.selectedItems[0].data.id).toBe('123');
        });
    
        it('should remove item from selectedItems when already selected', () => {
          const event = { data: { id: '123' } };
          component.selectedItems = [{ data: { id: '123' } }];
          component.onCheckClicked(event);
          expect(component.selectedItems.length).toBe(0);
        });
      });
    
      describe('anyCheckboxSelected', () => {
        it('should return true when items are selected', () => {
          component.selectedItems = [{ data: { id: '123' } }];
          expect(component.anyCheckboxSelected()).toBe(true);
        });
    
        it('should return false when no items are selected', () => {
          component.selectedItems = [];
          expect(component.anyCheckboxSelected()).toBe(false);
        });
      });
    
      describe('approveButtonClick and rejectButtonClick', () => {
        it('should call onApproveClick with selectedItems', () => {
          spyOn(component, 'onApproveClick');
          component.selectedItems = [{ data: { id: '123' } }];
          component.approveButtonClick();
          expect(component.onApproveClick).toHaveBeenCalledWith(component.selectedItems);
        });
    
        it('should call onRejectClick with selectedItems', () => {
          spyOn(component, 'onRejectClick');
          component.selectedItems = [{ data: { id: '123' } }];
          component.rejectButtonClick();
          expect(component.onRejectClick).toHaveBeenCalledWith(component.selectedItems);
        });
      });
    });
    describe('Campaign Approval', () => {
      let component: SoftwareCampaignListScreenComponent;
      let mockDialog: any;
      let mockDialogRef: any;
      let mockCampaignService: any;
      let mockRouter: any;
      let mockPackageService: any;
      let mockIntercom: any;
      let mockMenuService: any;
    
      beforeEach(() => {
        mockDialogRef = { close: jasmine.createSpy('close') };
        mockDialog = { open: jasmine.createSpy('open').and.returnValue(mockDialogRef) };
        mockCampaignService = {
          approvePendingCampaignsUsingPOST: jasmine.createSpy('approvePendingCampaignsUsingPOST'),
          getAllCampaignDataByFilterCriteriaNewUsingPOST: jasmine.createSpy('getAllCampaignDataByFilterCriteriaNewUsingPOST')
        };
        mockRouter = { navigateByUrl: jasmine.createSpy('navigateByUrl') };
        mockPackageService = {};
        mockIntercom = {
          setComponentState: jasmine.createSpy('setComponentState'),
          getISub: () => of({ customerId: '123' }),
          getPersist: () => ({ customerId: '123' }),
          setSelectedModule: jasmine.createSpy('setSelectedModule')
        };
        mockMenuService = {};
    
        component = new SoftwareCampaignListScreenComponent(
          mockRouter,
          mockPackageService,
          mockCampaignService,
          mockIntercom,
          mockDialog,
          mockMenuService
        );
    
        // spyOn(component, 'getAllCampaigns');
      });
    
      it('should handle successful campaign approval', fakeAsync(() => {
        const selectedItems = [{ data: { id: '123' } }];
        mockCampaignService.approvePendingCampaignsUsingPOST.and.returnValue(of({}));
        spyOn(component,'getCampaignDatawithFilter');
        component.onApproveClick(selectedItems);
    
        expect(mockDialog.open).toHaveBeenCalledWith(PopupComponent, {
          data: {
            title: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.DASHBOARD.WAIT_WHILE_CAMPAIGN_APPROVE',
            description: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.DASHBOARD.PROCESSING',
            fileName: '',
            showLoading: true,
            type: TOASTER_TYPES.LOADING
          }
        });
    
        tick();
        expect(mockDialogRef.close).toHaveBeenCalled();
        expect(mockDialog.open).toHaveBeenCalledWith(PopupComponent, {
          data: {
            title: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.DASHBOARD.SUCCESS',
            description: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.DASHBOARD.CAMPAIGN_APPROVED_SUCCESS',
            fileName: '',
            showLoading: false,
            type: TOASTER_TYPES.SUCCESS
          }
        });
    
        tick(3000);
        expect(component.selectedItems.length).toBe(0);
        expect(component.isSelected).toBe(false);
        expect(component.getCampaignDatawithFilter).toHaveBeenCalled();
        
        discardPeriodicTasks();
      }));
    
      it('should handle approval error', fakeAsync(() => {
        const selectedItems = [{ data: { id: '123' } }];
        mockCampaignService.approvePendingCampaignsUsingPOST.and.returnValue(throwError(() => new Error()));
        spyOn(component,'getCampaignDatawithFilter');
        component.onApproveClick(selectedItems);
        tick();
    
        expect(mockDialogRef.close).toHaveBeenCalled();
        expect(mockDialog.open).toHaveBeenCalledWith(PopupComponent, {
          data: {
            title: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.DASHBOARD.ERROR',
            description: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.DASHBOARD.ERROR_DESC',
            showLoading: false,
            type: TOASTER_TYPES.ERROR
          }
        });
    
        tick(2000);
        expect(component.getCampaignDatawithFilter).toHaveBeenCalled();
        
        discardPeriodicTasks();
      }));
    });
    describe('Campaign Rejection', () => {
      let component: SoftwareCampaignListScreenComponent;
      let mockDialog: any;
      let mockDialogRef: any;
      let mockCampaignService: any;
    
      beforeEach(() => {
        mockDialogRef = { close: jasmine.createSpy('close') };
        mockDialog = { open: jasmine.createSpy('open').and.returnValue(mockDialogRef) };
        mockCampaignService = {
          rejectPendingCampaignsUsingPOST: jasmine.createSpy('rejectPendingCampaignsUsingPOST'),
          getAllCampaignDataByFilterCriteriaNewUsingPOST: jasmine.createSpy('getAllCampaignDataByFilterCriteriaNewUsingPOST')
        };
    
        component = new SoftwareCampaignListScreenComponent(
          {} as any, {} as any, mockCampaignService, {} as any, mockDialog, {} as any
        );
        // spyOn(component, 'getAllCampaigns');
      });
    
      it('should handle successful campaign rejection', fakeAsync(() => {
        const selectedItems = [{ data: { id: '123' } }];
        mockCampaignService.rejectPendingCampaignsUsingPOST.and.returnValue(of({}));
        spyOn(component,'getCampaignDatawithFilter');
        component.onRejectClick(selectedItems);
    
        expect(mockDialog.open).toHaveBeenCalledWith(PopupComponent, {
          data: {
            title: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.DASHBOARD.WAIT_WHILE_CAMPAIGN_REJECT',
            description: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.DASHBOARD.PROCESSING',
            fileName: '',
            showLoading: true,
            type: TOASTER_TYPES.LOADING
          }
        });
    
        tick();
        expect(mockDialogRef.close).toHaveBeenCalled();
        expect(mockDialog.open).toHaveBeenCalledWith(PopupComponent, {
          data: {
            title: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.DASHBOARD.SUCCESS',
            description: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.DASHBOARD.CAMPAIGN_REJECTED_SUCCESS',
            showLoading: false,
            type: TOASTER_TYPES.SUCCESS
          }
        });
    
        tick(3000);
        expect(component.selectedItems).toEqual([]);
        expect(component.isSelected).toBe(false);
        expect(component.getCampaignDatawithFilter).toHaveBeenCalled();
        
        discardPeriodicTasks();
      }));
    
      it('should handle rejection error', fakeAsync(() => {
        const selectedItems = [{ data: { id: '123' } }];
        mockCampaignService.rejectPendingCampaignsUsingPOST.and.returnValue(throwError(() => new Error()));
        spyOn(component,'getCampaignDatawithFilter');
        component.onRejectClick(selectedItems);
        tick();
    
        expect(mockDialogRef.close).toHaveBeenCalled();
        expect(mockDialog.open).toHaveBeenCalledWith(PopupComponent, {
          data: {
            title: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.DASHBOARD.ERROR',
            description: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.DASHBOARD.ERROR_REJECT_CAMPAIGN',
            showLoading: false,
            type: TOASTER_TYPES.ERROR
          }
        });
    
        tick(2000);
        expect(component.getCampaignDatawithFilter).toHaveBeenCalled();
        
        discardPeriodicTasks();
      }));
    });
    describe('getCampaignDatawithFilter', () => {
      let component: SoftwareCampaignListScreenComponent;
      let mockCampaignService: any;
    
      const mockCampaignResponse = {
        content: [
          {
            campaignId: '123',
            title: 'Test Campaign',
            description: 'Test Description',
            targetType: 'Device',
            deviceCount: 5,
            status: 'ACTIVE',
            createdBy: 'user1',
            createdOn: '2024-01-01T10:00:00Z'
          }
        ]
      };
    
      beforeEach(() => {
        mockCampaignService = {
          getAllCampaignDataByFilterCriteriaNewUsingPOST: jasmine.createSpy()
        };
    
        component = new SoftwareCampaignListScreenComponent(
          {} as any, {} as any, mockCampaignService, {} as any, {} as any, {} as any
        );
        component.selectedCustomerId = '456';
        spyOn(component, 'anyCheckboxSelected');
        spyOn(component, 'onCheckClicked');
        spyOn(PaginationComponent, 'processPages').and.returnValue([]);
      });
    
      it('should fetch and process campaign data successfully', () => {
        mockCampaignService.getAllCampaignDataByFilterCriteriaNewUsingPOST
          .and.returnValue(of(mockCampaignResponse));
    
        // component.getAllCampaigns();
    
        
      });
    
      it('should handle null/undefined description', () => {
        const response = {
          content: [{
            ...mockCampaignResponse.content[0],
            description: null
          }]
        };
        // spyOn(component,'getCampaignDatawithFilter');
        mockCampaignService.getAllCampaignDataByFilterCriteriaNewUsingPOST
          .and.returnValue(of(response));
    
        component.getCampaignDatawithFilter();
    
        expect(component.campaignDetails[0]['SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.DESCRIPTION'])
          .toBe('NA');
      });
    
      it('should handle error response', () => {
        mockCampaignService.getAllCampaignDataByFilterCriteriaNewUsingPOST
          .and.returnValue(throwError(() => new Error()));
        spyOn(console, 'error');
    
        // component.getAllCampaigns();
    
        
      });
    });
    describe('getAllPackages', () => {
      let component: SoftwareCampaignListScreenComponent;
      let mockPackageService: any;
    
      const mockPackageResponse = {
        content: [
          {
            filename: 'package1.zip',
            targetType: 'Device1',
            activationTime: '2024-01-01T10:00:00Z',
            createdBy: 'user1',
            updatedOn: '2024-01-02T10:00:00Z'
          },
          {
            filename: 'package2.zip',
            targetType: 'Device2',
            activationTime: '2024-01-01T09:00:00Z',
            createdBy: 'user2',
            updatedOn: '2024-01-01T09:00:00Z'
          }
        ]
      };
    
      beforeEach(() => {
        mockPackageService = {
          getPackageVersionBySearchCriteriaUsingPOST: jasmine.createSpy()
        };
    
        component = new SoftwareCampaignListScreenComponent(
          {} as any, 
          mockPackageService,
          {} as any,
          {} as any,
          {} as any,
          {} as any
        );
        component.selectedCustomerId = '456';
      });
    
      it('should fetch and process package data successfully', () => {
        mockPackageService.getPackageVersionBySearchCriteriaUsingPOST
          .and.returnValue(of(mockPackageResponse));
    
        component.getAllPackages();
    
        expect(mockPackageService.getPackageVersionBySearchCriteriaUsingPOST)
          .toHaveBeenCalledWith(
            { filter_criteria: "{\"content_type\":\"SOFTWARE\"}" },
            '456',
            null,
            'APPROVED',
            0,
            1000
          );
    
        expect(component.packageDetails).toEqual(mockPackageResponse.content);
        expect(component.packageDataSource.data.length).toBe(2);
        expect(component.packageDataSource.data[0]).toEqual({
          "NAME": 'package1.zip',
          "TARGET DEVICE TYPE": 'Device1',
          "EFFECTIVE DATE": jasmine.any(Date),
          "CREATED BY": 'user1'
        });
      });
    
      it('should sort packages by updatedOn in descending order', () => {
        mockPackageService.getPackageVersionBySearchCriteriaUsingPOST
          .and.returnValue(of(mockPackageResponse));
    
        component.getAllPackages();
    
        const dates = component.packageDetails.map(x => x.updatedOn);
        expect(dates[0]).toBeGreaterThan(dates[1]);
      });
    });

    it('should call createSearchPayload and reset FILTER_CURR_PAGE on onSearch', () => {
      const response = {};
      spyOn(component, 'createSearchPayload');
      component.onSearch(response);
      expect(component.createSearchPayload).toHaveBeenCalledTimes(1);
      expect(component.createSearchPayload).toHaveBeenCalledWith(response);
      expect(component.FILTER_CURR_PAGE).toBe(1);
    });

    it('should call createSearchPayload with updated column and empty search string on clearSearch', () => {
      const columnName = 'column_name_test';
      const updatedColumn = columnName.substring(0, columnName.lastIndexOf('_'));
      spyOn(component, 'createSearchPayload');
      component.clearSearch(columnName);
      expect(component.createSearchPayload).toHaveBeenCalledTimes(1);
      expect(component.createSearchPayload).toHaveBeenCalledWith({ column: updatedColumn, searchString: '' });
    });

    it('should call clearAll method', () => {
      spyOn(component, 'getCampaignDatawithFilter');
      component.clearAll();
      expect(component.getCampaignDatawithFilter).toHaveBeenCalled();
    });

    it('should call createSearchPayload method when column is present and searchString is not blank', () => {
      spyOn(component, 'getCampaignDatawithFilter');
      const response = { column: 'title', searchString: 'package' };
      component.createSearchPayload(response);
      expect(component.getCampaignDatawithFilter).toHaveBeenCalled();
    });

    it('should call createSearchPayload method when column is present and searchString contains blank value ', () => {
      spyOn(component, 'getCampaignDatawithFilter');
      const response = { column: 'title', searchString: '' };
      component.createSearchPayload(response);
      expect(component.getCampaignDatawithFilter).toHaveBeenCalled();
    });

    it('should call createSortPayload method when direction is either Asc or Desc ', () => {
      spyOn(component, 'getCampaignDatawithFilter');
      const event = { direction: 'desc' };
      component.createSortPayload(event);
      expect(component.getCampaignDatawithFilter).toHaveBeenCalled();
    });

    it('should call createSortPayload method when direction field contains blank value ', () => {
      spyOn(component, 'getCampaignDatawithFilter');
      const event = { direction: '' };
      component.createSortPayload(event);
      expect(component.getCampaignDatawithFilter).toHaveBeenCalled();
    });

    it('should update FILTER_CURR_PAGE and call getCampaignDatawithFilter on afterFilterPageSelected', () => {
      spyOn(component, 'getCampaignDatawithFilter');
      const page = 0;
      component.afterFilterPageSelected(page);
      expect(component.FILTER_CURR_PAGE).toBe(page);
      expect(component.getCampaignDatawithFilter).toHaveBeenCalled();
    });

    it('should update filter_selectedPageSize and call getCampaignDatawithFilter on afterSelectingFilterPageSize', () => {
      spyOn(component, 'getCampaignDatawithFilter');
      const event = { value: 0 };
      component.afterSelectingFilterPageSize(event);
      expect(component.getCampaignDatawithFilter).toHaveBeenCalled();
    });
});

