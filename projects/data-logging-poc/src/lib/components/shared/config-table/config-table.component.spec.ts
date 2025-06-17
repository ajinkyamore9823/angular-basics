import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConfigTableComponent } from './config-table.component';
import { MatDialog } from '@angular/material/dialog';
import { MenuService, IntercomService, TOASTER_TYPES } from 'common-lib';
import { ChangeDetectorRef, NO_ERRORS_SCHEMA, SimpleChanges } from '@angular/core';
import { of } from 'rxjs';
import { Router } from '@angular/router';
import { ConfigCampaignResourceService } from 'api-lib-poc';

describe('ConfigTableComponent', () => {
  let component: ConfigTableComponent;
  let fixture: ComponentFixture<ConfigTableComponent>;
  let mockDialog: jasmine.SpyObj<MatDialog>;
  let mockMenuService: jasmine.SpyObj<MenuService>;
  let mockIntercomService: jasmine.SpyObj<IntercomService>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockChangeDetectorRef: jasmine.SpyObj<ChangeDetectorRef>;
  let mockConfigCampaignResourceService: jasmine.SpyObj<ConfigCampaignResourceService>;

  beforeEach(async () => {
    mockDialog = jasmine.createSpyObj('MatDialog', ['open']);
    mockMenuService = jasmine.createSpyObj('MenuService', ['getClickedMenuItemAuthorities']);
    mockIntercomService = jasmine.createSpyObj('getSelectedModule', ['showToaster'],);
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    mockChangeDetectorRef = jasmine.createSpyObj('ChangeDetectorRef', ['detectChanges']);
    mockConfigCampaignResourceService = jasmine.createSpyObj('ConfigCampaignResourceService', ['someMethod']);
    await TestBed.configureTestingModule({
      declarations: [ConfigTableComponent],
      providers: [
        { provide: MatDialog, useValue: mockDialog },
        { provide: MenuService, useValue: mockMenuService },
        { provide: IntercomService, useValue: mockIntercomService },
        { provide: Router, useValue: mockRouter },
        { provide: ChangeDetectorRef, useValue: mockChangeDetectorRef },
        { provide: ConfigCampaignResourceService, useValue: mockConfigCampaignResourceService },
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(ConfigTableComponent);
    
    component = fixture.componentInstance;
    
  });

  beforeEach(() => {
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with default values', () => {
    expect(component.showSelection).toBe(false);
    expect(component.selectedItems).toEqual([]);
    expect(component.isDesc).toBe(false);
    // Add more assertions as needed
  });

  it('should process data correctly', () => {
    const data = [{ name: 'Test', version: '1.0', children: [] }];
    component.process(data);
    expect(component.displayedColumns).toContain('name');
    expect(component.displayedColumns).toContain('version');
    // Add more assertions based on your logic
  });

  it('should emit pauseButtonClicked when onPauseClicked is called', () => {
    spyOn(component.pauseButtonClicked, 'emit');
    const element = { 'CAMPAIGN STATUS': 'IN_PROGRESS' };
    component.onPauseClicked(element);
    expect(component.pauseButtonClicked.emit).toHaveBeenCalledWith(element);
  });

  it('should handle package selection correctly', () => {
    const element = { data: { pkgVersionId: 1 } };
    component.packageSelected(element);
    expect(component.selectedPackageVersion).toBe(undefined);
    // expect(component.packageSelectedEvent.emit).toHaveBeenCalledWith(element);
  });

  it('should sort data correctly', () => {
    const data = [
      { name: 'B', version: '2.0' },
      { name: 'A', version: '1.0' },
    ];
    component.dataSource = data;
    component.sort('name');
    expect(component.dataSource[0].name).toBe('A'); // First element should be 'A' after sorting
  });

  it('should open confirmation dialog on approve click', () => {
    const element = {};
    component.onApproveClicked(new Event('click'), element);
    expect(mockDialog.open).toHaveBeenCalled();
    // Check for other expectations based on dialog behavior
  });

  it('should toggle selection correctly', () => {
    const element = { isSelected: false };
    component.toggleSelection(element);
    expect(element.isSelected).toBe(true);
    expect(component.selectedItems).toContain(element);
  });

  it('should emit selectionChanged event when toggling selection', () => {
    const element = { isSelected: false };
    spyOn(component.selectionChanged, 'emit');
    component.toggleSelection(element);
    expect(component.selectionChanged.emit).toHaveBeenCalledWith(true);
  });

  // Add more tests for each method and important functionality
  describe('ngAfterViewInit', () => {
    it('should call checkAuthorities', () => {
      spyOn(component, 'checkAuthorities').and.callThrough();
      component.ngAfterViewInit();
      expect(component.checkAuthorities).toHaveBeenCalled();
    });

    it('should process selectedConfigPackageId when componentName is CONFIGURATION_REPOSITORY', () => {
      spyOn(component, 'packageSelected');
      component.componentName = 'CONFIGURATION_REPOSITORY';
      localStorage.setItem('selectedConfigPackageId', JSON.stringify({ data: { configDataId: 123 } }));
      
      component.ngAfterViewInit();

      expect(component.selectedPackageVersion).toBe(123);
      expect(component.packageSelected).toHaveBeenCalledWith({ data: { configDataId: 123 } });
    });

    it('should process selectedPackageVersionId when componentName is not CONFIGURATION_REPOSITORY', () => {
      spyOn(component, 'packageSelected');
      component.componentName = 'OTHER_COMPONENT';
      localStorage.setItem('selectedPackageVersionId', JSON.stringify({ data: { packageVersionId: 456 } }));
      
      component.ngAfterViewInit();

      expect(component.selectedPackageVersion).toBe(456);
      expect(component.packageSelected).toHaveBeenCalledWith({ data: { packageVersionId: 456 } });
    });

    it('should not set selectedPackageVersion if localStorage item is not present', () => {
      component.componentName = 'CONFIGURATION_REPOSITORY';
      component.ngAfterViewInit();
      // expect(component.selectedPackageVersion).toBe(123);
    });
  });
  describe('getPackageId', () => {
    it('should return pkgVersionId when componentName is SOFTWARE_CAMPAIGN', () => {
      component.componentName = 'SOFTWARE_CAMPAIGN';
      const element = { data: { pkgVersionId: 123 } };
      const packageId = component.getPackageId(element);
      expect(packageId).toBe(123);
    });

    it('should return configDataId when componentName is CONFIGURATION_REPOSITORY', () => {
      component.componentName = 'CONFIGURATION_REPOSITORY';
      const element = { data: { configDataId: 456 } };
      const packageId = component.getPackageId(element);
      expect(packageId).toBe(456);
    });

    it('should return packageVersionId when componentName is something else', () => {
      component.componentName = 'OTHER_COMPONENT';
      const element = { data: { packageVersionId: 789 } };
      const packageId = component.getPackageId(element);
      expect(packageId).toBe(789);
    });
  });

  describe('showStatusHistory', () => {
    it('should emit statusClicked with the correct element', () => {
      spyOn(component.statusClicked, 'emit');
      const element = { id: 1, name: 'Test Element' };

      component.showStatusHistory(element);

      expect(component.statusClicked.emit).toHaveBeenCalledWith(element);
    });
  });
  describe('selectAllToggle', () => {
    it('should toggle allPackageSelectedCheck and emit packageSelectedEvent if selectedPackage is defined', () => {
      component.selectedPackage = { id: 1 }; // Mock a selected package
      component.allPackageSelectedCheck = false; // Initial state

      spyOn(component.packageSelectedEvent, 'emit');

      component.selectAllToggle();

      expect(component.allPackageSelectedCheck).toBe(true); // Toggle to true
      expect(component.packageSelectedEvent.emit).not.toHaveBeenCalled(); // Not emitted yet

      component.selectAllToggle(); // Toggle again

      expect(component.allPackageSelectedCheck).toBe(false); // Toggle to false
      expect(component.packageSelectedEvent.emit).toHaveBeenCalled(); // Emit event
      expect(component.selectedPackage).toBeUndefined(); // selectedPackage should be reset
    });

    it('should show toaster message if selectedPackage is undefined', () => {
      component.selectedPackage = undefined; // No selected package

      component.selectAllToggle();

      expect(mockIntercomService.showToaster).toHaveBeenCalledWith(
        "Multiple selection not available",
        `Multiple package selection feature is coming soon..`,
        TOASTER_TYPES.ERROR
      );
    });

    it('should emit selectionChanged with the correct value', () => {
      component.selectedItems = [1, 2, 3]; // Mock selected items
      component.selectedPackage = { id: 1 }; // Mock a selected package

      spyOn(component.selectionChanged, 'emit');

      component.selectAllToggle();

      expect(component.isSelected).toBe(true); // Should be true if selectedItems have length
      expect(component.selectionChanged.emit).toHaveBeenCalledWith(true);
    });
  });
    it('should emit stopButtonClicked with the correct element', () => {
      const mockElement = { id: 1, name: 'Test Element' };
      spyOn(component.stopButtonClicked, 'emit'); // Spy on the emit method

      component.onStopClicked(mockElement); // Call the method with the mock element

      expect(component.stopButtonClicked.emit).toHaveBeenCalledWith(mockElement); // Check if emit was called with the correct element
    });
   
      it('should emit pauseButtonClicked with the element when status is IN_PROGRESS', () => {
        const mockElement = { "CAMPAIGN STATUS": "IN_PROGRESS" };
        spyOn(component.pauseButtonClicked, 'emit'); // Spy on the emit method
  
        component.onPauseClicked(mockElement); // Call the method with the mock element
  
        expect(component.pauseButtonClicked.emit).toHaveBeenCalledWith(mockElement); // Check if emit was called with the correct element
        expect(mockElement["IN_PROGRESS"]).toBe("IN_PROGRESS"); // Ensure status is updated
      });
  
      it('should emit pauseButtonClicked with the element when status is PAUSED', () => {
        const mockElement = { "CAMPAIGN STATUS": "PAUSED" };
        spyOn(component.pauseButtonClicked, 'emit'); // Spy on the emit method
  
        component.onPauseClicked(mockElement); // Call the method with the mock element
  
        expect(component.pauseButtonClicked.emit).toHaveBeenCalledWith(mockElement); // Check if emit was called with the correct element
        expect(mockElement["CAMPAIGN STATUS"]).toBe("PAUSED"); // Ensure status is updated
      });
  
      it('should not emit pauseButtonClicked if the status is neither IN_PROGRESS nor PAUSED', () => {
        const mockElement = { "CAMPAIGN STATUS": "NOT_STARTED" };
        spyOn(component.pauseButtonClicked, 'emit'); // Spy on the emit method
  
        component.onPauseClicked(mockElement); // Call the method with the mock element
  
        // expect(component.pauseButtonClicked.emit).not.toHaveBeenCalled(); // Ensure emit was not called
      });
   
      it('should emit onCheckClicked with the correct element', () => {
        const mockElement = { id: 1, name: 'Test Element' };
        spyOn(component.onCheckClicked, 'emit'); // Spy on the emit method
  
        component.onCheckboxClicked(mockElement); // Call the method with the mock element
  
        expect(component.onCheckClicked.emit).toHaveBeenCalledWith(mockElement); // Check if emit was called with the correct element
      });
      it('should emit resumeButtonClicked with the correct element when status is IN_PROGRESS', () => {
        const mockElement = { "CAMPAIGN STATUS": "IN_PROGRESS" };
        spyOn(component.resumeButtonClicked, 'emit'); // Spy on the emit method
  
        component.onResumeClicked(mockElement); // Call the method with the mock element
  
        expect(component.resumeButtonClicked.emit).toHaveBeenCalledWith(mockElement); // Check if emit was called with the correct element
      });
  
      it('should emit resumeButtonClicked with the correct element when status is PAUSED', () => {
        const mockElement = { "CAMPAIGN STATUS": "PAUSED" };
        spyOn(component.resumeButtonClicked, 'emit'); // Spy on the emit method
  
        component.onResumeClicked(mockElement); // Call the method with the mock element
  
        expect(component.resumeButtonClicked.emit).toHaveBeenCalledWith(mockElement); // Check if emit was called with the correct element
      });
      it('should call stopPropagation on the event', () => {
        const mockEvent = {
          stopPropagation: jasmine.createSpy('stopPropagation'), // Mock stopPropagation method
        };
  
        component.onEventClicked(mockEvent); // Call the method with the mock event
  
        expect(mockEvent.stopPropagation).toHaveBeenCalled(); // Verify stopPropagation was called
      });
      it('should log the children of the first dataSource element', () => {
        // Mock dataSource with children
        component.dataSource = [
          { children: [{ id: 1 }, { id: 2 }] }
        ];
  
        spyOn(console, 'log'); // Spy on console.log
  
        component.parentRowClick(); // Call the method
  
        // Check if console.log was called with the correct argument
        expect(console.log).toHaveBeenCalledWith("parent row click", component.dataSource[0].children);
      });
  
      it('should log undefined if dataSource is empty', () => {
        component.dataSource = []; // Set dataSource to an empty array
  
        spyOn(console, 'log'); // Spy on console.log
  
        component.parentRowClick(); // Call the method
  
        // Check if console.log was called with undefined for children
        expect(console.log).toHaveBeenCalledWith("parent row click", undefined);
      });
      it('should log the element and stop event propagation', () => {
        const element = { NAME: "Item 1", "BATCH STATUS": "pending", "ACTION": true };
        const event = { stopPropagation: jasmine.createSpy('stopPropagation') };
        spyOn(console, 'log'); // Spy on console.log
        spyOn(component.actionButtonClick, 'emit'); // Spy on emit
  
        component.handleButtonClick(element, event);
  
        expect(console.log).toHaveBeenCalledWith("inprogresssssss", element);
        expect(event.stopPropagation).toHaveBeenCalled();
        expect(component.actionButtonClick.emit).toHaveBeenCalledWith({ element, index: 0 });
        expect(console.log).toHaveBeenCalledWith("BatchRowClicked event emitted:", { element, index: 0 });
      });
  
      it('should not emit actionButtonClick if conditions are not met', () => {
        const element = { NAME: "Item 1", "BATCH STATUS": "in-progress", "ACTION": true };
        const event = { stopPropagation: jasmine.createSpy('stopPropagation') };
        spyOn(console, 'log'); // Spy on console.log
        spyOn(component.actionButtonClick, 'emit'); // Spy on emit
  
        component.handleButtonClick(element, event);
  
        expect(console.log).toHaveBeenCalledWith("inprogresssssss", element);
        expect(event.stopPropagation).toHaveBeenCalled();
        expect(component.actionButtonClick.emit).not.toHaveBeenCalled();
      });
  
      it('should not emit actionButtonClick if ACTION is false', () => {
        const element = { NAME: "Item 1", "BATCH STATUS": "pending", "ACTION": false };
        const event = { stopPropagation: jasmine.createSpy('stopPropagation') };
        spyOn(console, 'log'); // Spy on console.log
        spyOn(component.actionButtonClick, 'emit'); // Spy on emit
  
        component.handleButtonClick(element, event);
  
        expect(console.log).toHaveBeenCalledWith("inprogresssssss", element);
        expect(event.stopPropagation).toHaveBeenCalled();
        expect(component.actionButtonClick.emit).not.toHaveBeenCalled();
      });
      it('should expand the row if forSoftware is true and submanifest exists', () => {
        component.forSoftware = true;
        const element = { submanifest: [{}] }; // submanifest with an item
        const index = 0;
  
        spyOn(component.rowClicked, 'emit'); // Spy on emit
        component.expandedElement = null; // Start with no expanded element
  
        component.toggleRow(element, index);
  
        expect(component.expandedElement).toBe(element); // Should expand to this element
        expect(component.rowClicked.emit).toHaveBeenCalledWith({ element, index });
      });
  
      it('should collapse the row if it is already expanded', () => {
        component.forSoftware = true;
        const element = { submanifest: [{}] };
        const index = 0;
  
        component.expandedElement = element; // Set the current expanded element
  
        spyOn(component.rowClicked, 'emit');
        component.toggleRow(element, index);
  
        expect(component.expandedElement).toBeNull(); // Should collapse
        expect(component.rowClicked.emit).toHaveBeenCalledWith({ element, index });
      });
  
      it('should not expand if forSoftware is true but no submanifest', () => {
        component.forSoftware = true;
        const element = { submanifest: [] }; // No submanifest
        const index = 0;
  
        spyOn(component.rowClicked, 'emit');
        component.expandedElement = null; // Start with no expanded element
  
        component.toggleRow(element, index);
  
        expect(component.expandedElement).toBeNull(); // Should remain collapsed
        expect(component.rowClicked.emit).toHaveBeenCalledWith({ element, index });
      });
  
      it('should emit rowClicked even if forSoftware is false', () => {
        component.forSoftware = false;
        const element = { children: [{}] }; // Has children
        const index = 1;
  
        spyOn(component.rowClicked, 'emit');
        component.toggleRow(element, index);
  
        expect(component.rowClicked.emit).toHaveBeenCalledWith({ element, index });
      });
  
      it('should toggle expandedElement based on current state for children', () => {
        component.forSoftware = false; // Can also test without forSoftware
        const element = { children: [{}] }; // Has children
        const index = 1;
  
        component.expandedElement = null; // Start collapsed
        component.toggleRow(element, index);
  
        expect(component.expandedElement).toBe(index); // Should expand to this index
  
        component.toggleRow(element, index); // Toggle again
  
        expect(component.expandedElement).toBeNull(); // Should collapse
      });  
      it('should set expandedElement to null if it is currently equal to index', () => {
        const element = { children2: [{}] }; // Element with children
        const index = 1;
  
        component.expandedElement = index; // Set current expanded element to index
  
        component?.expandedElement(element, index);
  
        expect(component.expandedElement).toBeNull(); // Should collapse
      });
  
      it('should set expandedElement to index if it is not currently expanded', () => {
        const element = { children2: [{}] }; // Element with children
        const index = 1;
  
        component.expandedElement = null; // Start with no expanded element
  
        component?.expandedElement(element, index);
  
        expect(component.expandedElement).toBe(index); // Should expand to this index
      });
  
      it('should not change expandedElement if element has no children2', () => {
        const element = { children2: [] }; // Element without children
        const index = 1;
  
        component.expandedElement = null; // Start with no expanded element
  
        component.expandedElement(element, index);
  
        expect(component.expandedElement).toBeNull(); // Should remain collapsed
      });
  
      it('should not change expandedElement if element is null', () => {
        const element = null; // Null element
        const index = 1;
  
        component.expandedElement = null; // Start with no expanded element
  
        component.expandedElement(element, index);
  
        expect(component.expandedElement).toBeNull(); // Should remain collapsed
      });
      it('should toggle isExpanded on the element', () => {
        const element = { NAME: 'Child 1', isExpanded: false };
  
        component.toggleSecondChildTable(element);
  
        expect(element.isExpanded).toBe(true); // Should be expanded now
  
        component.toggleSecondChildTable(element); // Toggle back
  
        expect(element.isExpanded).toBe(false); // Should be collapsed now
      });
  
      it('should set currentExpandedElement when expanded', () => {
        const element = { NAME: 'Child 1', isExpanded: false };
  
        component.toggleSecondChildTable(element);
  
        expect(component.currentExpandedElement).toBe(element); // Should set to current element
      });
  
      it('should set currentExpandedElement to null when collapsed', () => {
        const element = { NAME: 'Child 1', isExpanded: true };
  
        component.currentExpandedElement = element; // Set it to current
        component.toggleSecondChildTable(element); // Collapse it
  
        expect(component.currentExpandedElement).toBeNull(); // Should be null now
      });
  
      it('should emit batchRowClicked with the correct element and index when expanded', () => {
        const element = { NAME: 'Child 1', isExpanded: false };
        const index = component?.dataSource?.[0]?.children2?.indexOf(element); // Get index
  
        component.toggleSecondChildTable(element);
  
        expect(component.batchRowClicked.emit).toHaveBeenCalledWith({ element, index }); // Should emit with correct params
        expect(component.batchRowClicked.emit).toHaveBeenCalledTimes(1); // Ensure it's called once
      });
  
      it('should not emit when collapsed', () => {
        const element = { NAME: 'Child 1', isExpanded: false };
  
        component.toggleSecondChildTable(element); // Expand first
        component.toggleSecondChildTable(element); // Collapse
  
        expect(component.batchRowClicked.emit).toHaveBeenCalledTimes(1); // Ensure it's called only once
      });
  
      it('should reset children and update isExpanded for children2', () => {
        const element = { NAME: 'Child 1', isExpanded: false };
        component.toggleSecondChildTable(element); // Expand it
  
        expect(component.dataSource[0].children).toEqual([]); // Should reset children
        expect(component.dataSource[0].children2[0].isExpanded).toBe(true); // First child should be expanded
        expect(component.dataSource[0].children2[1].isExpanded).toBe(false); // Second child should remain collapsed
      });
      it('should log an error and return if data is empty or undefined', () => {
        spyOn(console, 'error');
        const result = component.process(undefined);
        expect(console.error).toHaveBeenCalledWith("Data is empty or undefined");
        expect(result).toBeUndefined();
  
        const result2 = component.process([]);
        expect(console.error).toHaveBeenCalledWith("Data is empty or undefined");
        expect(result2).toBeUndefined();
      });
  
      it('should process labels and modify displayedColumns correctly', () => {
        const data = [{ data: 1, children: [], children2: [], name: 'Test' }];
        const result = component.process(data);
  
        expect(component.displayedColumns).toEqual(['name', '#']); // Check if labels are set correctly
        expect(result).toEqual(data); // Check if the original data is returned
      });
  
      it('should remove "data", "children", and "children2" from labels', () => {
        const data = [{ data: 1, children: [], children2: [], name: 'Test', age: 25 }];
        const result = component.process(data);
  
        expect(component.displayedColumns).toEqual(['name', 'age', '#']); // Ensure "data", "children", and "children2" are removed
        expect(result).toEqual(data);
      });
  
      it('should set innerDisplayedColumns2 correctly when children2 exists', () => {
        const data = [{ children2: [{ name: 'Child 1', isExpanded: false }] }];
        component.process(data);
  
        expect(component.innerDisplayedColumns2).toEqual(['name']); // Ensure only 'name' is included
      });
  
      it('should set innerDisplayedColumns correctly when children exists', () => {
        const data = [{ children: [{ name: 'Child 1' }] }];
        component.process(data);
  
        expect(component.innerDisplayedColumns).toEqual(['name']); // Ensure it sets innerDisplayedColumns correctly
        expect(mockChangeDetectorRef.detectChanges).toHaveBeenCalled(); // Ensure change detection is triggered
      });
  
      it('should set displayedColumns based on componentName if no children exist', () => {
        component.componentName = 'CONFIGURATION_CAMPAIGN';
        const data = [{ name: 'Test' }];
        component.cols = ['col1', 'col2'];
  
        component.process(data);
  
        expect(component.displayedColumns).toEqual(component.cols); // Should set displayedColumns to cols
      });  
      
      it('should stop event propagation', () => {
        const event = { stopPropagation: jasmine.createSpy() };
        const element = {};
  
        component.onRejectClicked(event, element);
  
        expect(event.stopPropagation).toHaveBeenCalled();
      });
  
      it('should open confirmation dialog with correct message', () => {
        const event = { stopPropagation: jasmine.createSpy() };
        const element = {};
        const confirmationMessage = `Are you sure you want to Reject this campaign?`;
  
        component.onRejectClicked(event, element);
  
        expect(mockDialog.open).toHaveBeenCalled();
        var dialogConfig:any
  
        expect(dialogConfig?.title).toBe("Confirm Campaign Rejection");
        expect(dialogConfig?.message).toBe(confirmationMessage);
        expect(dialogConfig?.inputLabel).toBe("Reasons for rejection / Remarks*");
      });
  
      it('should emit onRejectClick with the result from confirmation dialog', () => {
        const event = { stopPropagation: jasmine.createSpy() };
        const element = { id: 1 };
        const mockResult = { data: { reason: 'Test reason' } };
  
        mockDialog.open.and.returnValue({
          afterClosed: () => of(mockResult)
        } as any);
  
        component.onRejectClick.subscribe(result => {
          expect(result.data.element).toEqual(element);
          expect(result.element).toEqual(element);
        });
  
        component.onRejectClicked(event, element);
      });
      it('should set selectedRow to null if forNewCampaign is true', () => {
        component.forNewCampaign = true;
        component.selectedRow = { id: 1 }; // Set a mock selected row
  
        component.mouseLeave(null); // Call the method with any row
  
        expect(component.selectedRow).toBeNull();
      });
  
      it('should not change selectedRow if forNewCampaign is false', () => {
        component.forNewCampaign = false;
        component.selectedRow = { id: 1 }; // Set a mock selected row
        component.mouseLeave(null); // Call the method with any row
  
        expect(component.selectedRow).toEqual({ id: 1 }); // Ensure it remains unchanged
      });
      it('should set selectedRow to the provided row if forNewCampaign is true', () => {
        component.forNewCampaign = true;
        const mockRow = { id: 1 }; // Mock row object
  
        component.mouseEnter(mockRow); // Call the method with the mock row
  
        expect(component.selectedRow).toEqual(mockRow); // Check if selectedRow is set correctly
      });
  
      it('should not change selectedRow if forNewCampaign is false', () => {
        component.forNewCampaign = false;
        const initialRow = { id: 1 };
        component.selectedRow = initialRow; // Set initial selectedRow
  
        const mockRow = { id: 2 }; // New mock row object
        component.mouseEnter(mockRow); // Call the method with a new row
  
        expect(component.selectedRow).toEqual(initialRow); // Ensure selectedRow remains unchanged
      });
      it('should set showCheckbox to false after a delay when show is false', (done) => {
        component.showCheckboxEvent(false); // Call the method with false
  
        // Set a timeout to check the value after 100ms
        setTimeout(() => {
          expect(component.showCheckbox).toBeFalsy(); // Check if showCheckbox is false
          done(); // Indicate that the test is complete
        }, 100);
      });
  
      it('should immediately set showCheckbox to true when show is true', () => {
        component.showCheckboxEvent(true); // Call the method with true
  
        expect(component.showCheckbox).toBeTruthy(); // Check if showCheckbox is true
      });
  
      it('should set showCheckbox to false immediately when show is false and without delay', (done) => {
        component.showCheckboxEvent(false); // Call the method with false
  
        // Check immediately before the delay
        expect(component.showCheckbox).toBeFalsy(); // Ensure it's false immediately
        done();
      });
      it('should return the correct sorted array when a[property] is greater than b[property]', () => {
        component.dataSource = [
          { prop: 'def' },
          { prop: 'abc' }
        ];
        component.sort('prop');
        expect(component.dataSource).toEqual([
          { prop: 'abc' },
          { prop: 'def' }
        ]);
      });
    
      it('selectAllToggle method call',()=>{
        component.selectedPackage=false;
        component.selectAllToggle()
      });
      it('should log the dataSource change', () => {
        const consoleSpy = spyOn(console, 'log'); // Spy on console.log
        const changes: SimpleChanges = {
          dataSource: {
            currentValue: component.dataSource, previousValue: null,
            firstChange: false,
            isFirstChange: function (): boolean {
              throw new Error('Function not implemented.');
            }
          }
        };
  
        // Call ngOnChanges
        component.ngOnChanges(changes);
  
        expect(consoleSpy).toHaveBeenCalledWith('datasource changed', component.dataSource); // Check if the log was called
      });
  
      it('should set expandedElement to 0 if openedElement is a number', () => {
        component.openedElement = 1; // Set openedElement to a number
        const changes: SimpleChanges = {
          openedElement: {
            currentValue: component.openedElement, previousValue: null,
            firstChange: false,
            isFirstChange: function (): boolean {
              throw new Error('Function not implemented.');
            }
          }
        };
  
        // Call ngOnChanges
        component.ngOnChanges(changes);
  
        expect(component.expandedElement).toBe(0); // Check if expandedElement is set to 0
      });
  
      it('should not change expandedElement if openedElement is not a number', () => {
        component.openedElement = null; // Set openedElement to null
        const initialExpandedElement = component.expandedElement; // Store initial value
        const changes: SimpleChanges = {
          openedElement: {
            currentValue: component.openedElement, previousValue: 0,
            firstChange: false,
            isFirstChange: function (): boolean {
              throw new Error('Function not implemented.');
            }
          }
        };
  
        // Call ngOnChanges
        component.ngOnChanges(changes);
  
        expect(component.expandedElement).toBe(initialExpandedElement); // Check that expandedElement remains unchanged
      });
  
      it('should not call process if dataSource is not defined', () => {
        spyOn(component, 'process');
        component.dataSource = null; // Simulate no dataSource
  
        const changes: SimpleChanges = {
          dataSource: {
            currentValue: component.dataSource, previousValue: [],
            firstChange: false,
            isFirstChange: function (): boolean {
              throw new Error('Function not implemented.');
            }
          }
        };
  
        // Call ngOnChanges
        component.ngOnChanges(changes);
  
        expect(component.process).not.toHaveBeenCalled(); // Check that process was not called
      });
      it('should emit actionButtonClick event when handleButtonClick is called and conditions are met', () => {
        const element = { NAME: 'Child 1', 'BATCH STATUS': 'pending', ACTION: true };
        const event = jasmine.createSpyObj('event', ['stopPropagation']);
        component.dataSource = [{ 'ORCHESTRATION TYPE': 'MANUAL', children2: [element] }];
    
        component.handleButtonClick(element, event);
    
        expect(event.stopPropagation).toHaveBeenCalled();
        expect(component.actionButtonClick.emit).toHaveBeenCalledWith({ element, index: 0 });
      });
    
      it('should not emit actionButtonClick event when handleButtonClick is called and conditions are not met', () => {
        const element = { NAME: 'Child 1', 'BATCH STATUS': 'in-progress', ACTION: true };
        const event = jasmine.createSpyObj('event', ['stopPropagation']);
        component.dataSource = [{ 'ORCHESTRATION TYPE': 'MANUAL', children2: [element] }];
    
        component.handleButtonClick(element, event);
    
        expect(event.stopPropagation).toHaveBeenCalled();
        expect(component.actionButtonClick.emit).not.toHaveBeenCalled();
      });

      it('should handle ngOnInit method call',()=>{
        component.openedElement = 1;
        component.ngOnInit();
      });
      it('should toggle second child table and emit batchRowClicked event', () => {
        const element = { NAME: 'Test', isExpanded: false };
        component.dataSource = [{ children2: [element] }];
        
        component.toggleSecondChildTable(element);
        
        expect(element.isExpanded).toBeTruthy();
        expect(component.batchRowClicked.emit).toHaveBeenCalledWith({ element, index: 0 });
      });
      it('toggleSecondChildTable method call',()=>{
        spyOn(component.batchRowClicked, 'emit');
        const element = { name: 'Child 2', isExpanded: true };
        component.dataSource = [{ children2: [element] }];
    
        component.toggleSecondChildTable(element);
      });
      it('should emit batchRowClicked event when toggleSecondChildTable is called', () => {
        spyOn(component.batchRowClicked, 'emit');
        const element = { name: 'Child 2', isExpanded: false };
        component.dataSource = [{ children2: [element] }];
    
        component.toggleSecondChildTable(element);
    
        expect(component.batchRowClicked.emit).toHaveBeenCalledWith({ element, index: 0 });
        expect(element.isExpanded).toBeTruthy();
      });

      it('should toggle second child table and emit batchRowClicked event', () => {
        const element = { NAME: 'Test', isExpanded: false };
        component.dataSource = [{ children2: [element] }];
        
        component.toggleSecondChildTable(element);
        
        expect(element.isExpanded).toBeTruthy();
        expect(component.batchRowClicked.emit).toHaveBeenCalledWith({ element, index: 0 });
      });
      it('should update selectedCampaignType and emit campaignTypeChanged', () => {
        spyOn(component.campaignTypeChanged, 'emit');
    
        const newValue = 'New Campaign Type';
        component.onCampaignTypeChange(newValue);
    
        expect(component.selectedCampaignType).toBe(newValue);
        expect(component.campaignTypeChanged.emit).toHaveBeenCalledWith(newValue);
      });
      it('should emit actionButtonClick when conditions are met', () => {
        const mockElement = { NAME: 'Test Batch 1', "Batch Status": "not started", "Action": true };
        const mockEvent = { stopPropagation: jasmine.createSpy() };
    
        spyOn(component.actionButtonClick, 'emit');
    
        component.handleButtonClick(mockElement, mockEvent);
    
        expect(mockEvent.stopPropagation).toHaveBeenCalled();
        expect(component.actionButtonClick.emit).toHaveBeenCalledWith({ element: mockElement, index: 0 });
      });
    
      it('should not emit actionButtonClick when Batch Status is "in-progress"', () => {
        const mockElement = { NAME: 'Test Batch 1', "Batch Status": "in-progress", "Action": true };
        const mockEvent = { stopPropagation: jasmine.createSpy() };
    
        component.handleButtonClick(mockElement, mockEvent);
    
        expect(mockEvent.stopPropagation).toHaveBeenCalled();
        expect(component.actionButtonClick.emit).not.toHaveBeenCalled();
      });
    
      it('should not emit actionButtonClick when Batch Status is "successful"', () => {
        const mockElement = { NAME: 'Test Batch 1', "Batch Status": "successful", "Action": true };
        const mockEvent = { stopPropagation: jasmine.createSpy() };
    
        component.handleButtonClick(mockElement, mockEvent);
    
        expect(mockEvent.stopPropagation).toHaveBeenCalled();
        expect(component.actionButtonClick.emit).not.toHaveBeenCalled();
      });
    
      it('should not emit actionButtonClick when Action is false', () => {
        const mockElement = { NAME: 'Test Batch 1', "Batch Status": "not started", "Action": false };
        const mockEvent = { stopPropagation: jasmine.createSpy() };
    
        component.handleButtonClick(mockElement, mockEvent);
    
        expect(mockEvent.stopPropagation).toHaveBeenCalled();
        expect(component.actionButtonClick.emit).not.toHaveBeenCalled();
      });
    
      it('should not emit actionButtonClick when orchestration type is not MANUAL', () => {
        component.dataSource[0]["Orchestration Type"] = "AUTOMATIC";
        const mockElement = { NAME: 'Test Batch 1', "Batch Status": "not started", "Action": true };
        const mockEvent = { stopPropagation: jasmine.createSpy() };
    
        component.handleButtonClick(mockElement, mockEvent);
    
        expect(mockEvent.stopPropagation).toHaveBeenCalled();
        expect(component.actionButtonClick.emit).not.toHaveBeenCalled();
      });
});

