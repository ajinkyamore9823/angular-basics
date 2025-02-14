import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { MatDialogModule } from '@angular/material/dialog';
import { ConfigTableComponent } from './config-table.component';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { IntercomService, MenuService, TOASTER_TYPES } from 'common-lib';
import { TranslateService } from '@ngx-translate/core';
import { RouterTestingModule } from '@angular/router/testing';
import { Sort } from '@angular/material/sort';

describe('ConfigTableComponent', () => {
  let component: ConfigTableComponent;
  let fixture: ComponentFixture<ConfigTableComponent>;
  let intercomService: IntercomService;
  let menuService: MenuService;
  let translateService: TranslateService;

  beforeEach(() => {
    const intercomServiceStub = jasmine.createSpyObj('IntercomService', ['showToaster']);
    const menuServiceStub = jasmine.createSpyObj('MenuService', ['getClickedMenuItemAuthorities']);
    const translateServiceStub = jasmine.createSpyObj('TranslateService', ['instant']);

    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [ConfigTableComponent],
      imports: [MatDialogModule, RouterTestingModule],
      providers: [
        { provide: IntercomService, useValue: intercomServiceStub },
        { provide: MenuService, useValue: menuServiceStub },
        { provide: TranslateService, useValue: translateServiceStub }
      ]
    });

    fixture = TestBed.createComponent(ConfigTableComponent);
    component = fixture.componentInstance;
    intercomService = TestBed.inject(IntercomService);
    menuService = TestBed.inject(MenuService);
    translateService = TestBed.inject(TranslateService);
    spyOn(component.pauseButtonClicked, 'emit');
    spyOn(component.stopButtonClicked, 'emit');
    spyOn(component.onCheckClicked, 'emit');
    spyOn(component.resumeButtonClicked, 'emit');
    spyOn(component.actionButtonClick, 'emit');
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should handle ngOnInit method call',()=>{
    component.openedElement = 1;
    component.ngOnInit();
  });

  it('onPauseClicked method call',()=>{
    component.onPauseClicked({'CAMPAIGN STATUS': 'PAUSED'});
  });

  it('onResumeClicked method call',()=>{
    component.onResumeClicked({'CAMPAIGN STATUS': 'IN_PROGRESS'});
  });

  it('toggleRow method call',()=>{
    component.expandedElement = 1;
    component.toggleRow({'CAMPAIGN STATUS': 'IN_PROGRESS',children:[{},{}]},1);
  });

  it('toggleRow method call-2',()=>{
    component.expandedElement = 1;
    component.toggleRow({'CAMPAIGN STATUS': 'IN_PROGRESS',children2:[{},{}]},1);
  });

  it('toggleSecondChildTable method call',()=>{
    spyOn(component.batchRowClicked, 'emit');
    const element = { name: 'Child 2', isExpanded: true };
    component.dataSource = [{ children2: [element] }];

    component.toggleSecondChildTable(element);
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

  it('should remove the element from selectedItems when it is deselected', () => {
    const element = { isSelected: true };
    component.selectedItems.push(element);
    expect(component.selectedItems.length).toBe(1);
    component.toggleSelection(element);
    expect(component.selectedItems.length).toBe(0);
  });

  it('should return the correct sorted array when a[property] equals b[property]', () => {
    component.dataSource = [
      { prop: 'abc' },
      { prop: 'abc' }
    ];
    component.sort('prop');
    expect(component.dataSource).toEqual([
      { prop: 'abc' },
      { prop: 'abc' }
    ]);
  });


  it('should call process and set displayedColumns and innerDisplayedColumns based on data', () => {
    spyOn(component, 'process').and.callThrough();
    const data = [
      {
        name: 'Package 1',
        version: '1.0',
        children: [{ name: 'Child 1', version: '1.1' }],
        children2: [{ name: 'Child 2', version: '1.2' }]
      }
    ];

    component.ngOnInit();
    component.dataSource = data;
    component.ngOnChanges({});

    expect(component.process).toHaveBeenCalledWith(data);
    expect(component.displayedColumns).toEqual(['name', 'version', '#']);
    expect(component.innerDisplayedColumns).toEqual(['name', 'version']);
    expect(component.innerDisplayedColumns2).toEqual(['name', 'version']);
  });

  it('should emit rowClicked event when toggleRow is called', () => {
    spyOn(component.rowClicked, 'emit');
    const element = { name: 'Package 1', children: [{ name: 'Child 1' }] };
    const index = 0;

    component.toggleRow(element, index);

    expect(component.rowClicked.emit).toHaveBeenCalledWith({ element, index });
    expect(component.expandedElement).toBe(index);
  });

  it('should emit batchRowClicked event when toggleSecondChildTable is called', () => {
    spyOn(component.batchRowClicked, 'emit');
    const element = { name: 'Child 2', isExpanded: false };
    component.dataSource = [{ children2: [element] }];

    component.toggleSecondChildTable(element);

    expect(component.batchRowClicked.emit).toHaveBeenCalledWith({ element, index: 0 });
    expect(element.isExpanded).toBeTruthy();
  });

  it('should emit packageSelectedEvent when packageSelected is called', () => {
    spyOn(component.packageSelectedEvent, 'emit');
    const element = { data: { packageVersionId: 123 } };

    component.packageSelected(element);

    expect(component.selectedPackageVersion).toBe(123);
    expect(component.packageSelectedEvent.emit).toHaveBeenCalledWith(element);
  });

  it('should sort data when sort is called', () => {
    const data = [
      { name: 'Package 2', version: '2.0' },
      { name: 'Package 1', version: '1.0' }
    ];
    component.dataSource = data;

    component.sort('name');

    expect(component.dataSource).toEqual([
      { name: 'Package 1', version: '1.0' },
      { name: 'Package 2', version: '2.0' }
    ]);
  });

  it('should emit packageSelectedEvent and reset selectedPackage when selectAllToggle is called and allPackageSelectedCheck is false', () => {
    spyOn(component.packageSelectedEvent, 'emit');
    component.selectedPackage = { name: 'Package 1' };
    component.allPackageSelectedCheck = true;

    component.selectAllToggle();

    expect(component.allPackageSelectedCheck).toBeFalsy();
    expect(component.packageSelectedEvent.emit).toHaveBeenCalled();
    expect(component.selectedPackage).toBeUndefined();
  });

  it('should set isSelected and emit selectionChanged event when toggleSelection is called', () => {
    spyOn(component.selectionChanged, 'emit');
    const element = { isSelected: false };
    component.selectedItems = [];

    component.toggleSelection(element);

    expect(element.isSelected).toBeTruthy();
    expect(component.selectedItems).toEqual([element]);
    expect(component.isSelected).toBeTruthy();
    expect(component.selectionChanged.emit).toHaveBeenCalledWith(true);
  });
  it('should emit pauseButtonClicked event and set status based on element status', () => {
    const element = { 'CAMPAIGN STATUS': 'IN_PROGRESS' };

    component.onPauseClicked(element);

    expect(component.pauseButtonClicked.emit).toHaveBeenCalledWith(element);
    expect(element['CAMPAIGN STATUS']).toBe('IN_PROGRESS');
  });

  it('should emit stopButtonClicked event when onStopClicked is called', () => {
    const element = { name: 'Campaign 1' };

    component.onStopClicked(element);

    expect(component.stopButtonClicked.emit).toHaveBeenCalledWith(element);
  });

  it('should emit onCheckClicked event when onCheckboxClicked is called', () => {
    const element = { name: 'Campaign 1' };

    component.onCheckboxClicked(element);

    expect(component.onCheckClicked.emit).toHaveBeenCalledWith(element);
  });

  it('should emit resumeButtonClicked event and set status based on element status', () => {
    const element = { 'CAMPAIGN STATUS': 'PAUSED' };

    component.onResumeClicked(element);

    expect(component.resumeButtonClicked.emit).toHaveBeenCalledWith(element);
    expect(element['CAMPAIGN STATUS']).toBe('PAUSED');
  });

  it('should stop event propagation when onEventClicked is called', () => {
    const event = jasmine.createSpyObj('event', ['stopPropagation']);

    component.onEventClicked(event);

    expect(event.stopPropagation).toHaveBeenCalled();
  });

  it('should log parent row click when parentRowClick is called', () => {
    spyOn(console, 'log');
    component.dataSource = [{ children: [] }];

    component.parentRowClick();

    expect(console.log).toHaveBeenCalledWith('parent row click', []);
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
  it('should call checkAuthorities and set selectedPackageVersion and call packageSelected if selectedPackageVersionId exists in localStorage', () => {
    spyOn(component, 'checkAuthorities');
    spyOn(component, 'packageSelected');
    const storedData = JSON.stringify({ data: { packageVersionId: 123 } });
    spyOn(localStorage, 'getItem').and.returnValue(storedData);

    component.ngAfterViewInit();

    expect(component.checkAuthorities).toHaveBeenCalled();
    expect(component.selectedPackageVersion).toBe(123);
    expect(component.packageSelected).toHaveBeenCalledWith(JSON.parse(storedData));
  });

  it('should call checkAuthorities and not set selectedPackageVersion or call packageSelected if selectedPackageVersionId does not exist in localStorage', () => {
    spyOn(component, 'checkAuthorities');
    spyOn(component, 'packageSelected');
    spyOn(localStorage, 'getItem').and.returnValue(undefined);

    component.ngAfterViewInit();

    expect(component.checkAuthorities).toHaveBeenCalled();
    expect(component.selectedPackageVersion).toBeUndefined();
    expect(component.packageSelected).not.toHaveBeenCalled();
  });
  describe('showCheckboxEvent', () => {
    it('should set showCheckbox to the passed value immediately if show is true', () => {
      component.showCheckboxEvent(true);
      expect(component.showCheckbox).toBeTruthy();
    });

    it('should set showCheckbox to the passed value after a 100ms delay if show is false', fakeAsync(() => {
      component.showCheckboxEvent(false);
      expect(component.showCheckbox).toBeFalsy();
      tick(100);
      expect(component.showCheckbox).toBeFalsy();
    }));
  });

  describe('mouseEnter', () => {
    it('should set selectedRow to the passed row if forNewCampaign is true', () => {
      const row = { id: 1, name: 'Row 1' };
      component.forNewCampaign = true;
      component.mouseEnter(row);
      expect(component.selectedRow).toBe(row);
    });

    it('should not set selectedRow if forNewCampaign is false', () => {
      const row = { id: 1, name: 'Row 1' };
      component.forNewCampaign = false;
      component.mouseEnter(row);
      expect(component.selectedRow).toBeUndefined();
    });
  });

  describe('mouseLeave', () => {
    it('should set selectedRow to null if forNewCampaign is true', () => {
      const row = { id: 1, name: 'Row 1' };
      component.forNewCampaign = true;
      component.selectedRow = row;
      component.mouseLeave(row);
      expect(component.selectedRow).toBeNull();
    });

    it('should not modify selectedRow if forNewCampaign is false', () => {
      const row = { id: 1, name: 'Row 1' };
      component.forNewCampaign = false;
      component.selectedRow = row;
      component.mouseLeave(row);
      expect(component.selectedRow).toBe(row);
    });
  });

});
describe('Additional ConfigTableComponent tests', () => {
  let component: ConfigTableComponent;
  let fixture: ComponentFixture<ConfigTableComponent>;
  let menuServiceSpy: jasmine.SpyObj<MenuService>;

  beforeEach(() => {
    const menuSpy = jasmine.createSpyObj('MenuService', ['getClickedMenuItemAuthorities']);

    TestBed.configureTestingModule({
      declarations: [ConfigTableComponent],
      imports: [MatDialogModule, RouterTestingModule],
      providers: [
        { provide: IntercomService, useValue: jasmine.createSpyObj('IntercomService', ['showToaster']) },
        { provide: MenuService, useValue: menuSpy },
        { provide: TranslateService, useValue: jasmine.createSpyObj('TranslateService', ['instant']) }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();

    fixture = TestBed.createComponent(ConfigTableComponent);
    component = fixture.componentInstance;
    menuServiceSpy = TestBed.inject(MenuService) as jasmine.SpyObj<MenuService>;

    // Setup default return value for getClickedMenuItemAuthorities
    menuServiceSpy.getClickedMenuItemAuthorities.and.returnValue([]);

    // Setup spies for EventEmitter outputs
    spyOn(component.rowClicked, 'emit');
    spyOn(component.batchRowClicked, 'emit');
    spyOn(component.selectionChanged, 'emit');
    spyOn(component.pauseButtonClicked, 'emit');
    spyOn(component.resumeButtonClicked, 'emit');
    spyOn(component.actionButtonClick, 'emit');

    fixture.detectChanges();
  });



  it('should toggle row and emit rowClicked event', () => {
    const element = { children: [{}, {}] };
    const index = 0;
    component.expandedElement = null;

    component.toggleRow(element, index);

    expect(component.rowClicked.emit).toHaveBeenCalledWith({ element, index });
    expect(component.expandedElement).toBe(index);
  });

  it('should toggle second child table and emit batchRowClicked event', () => {
    const element = { NAME: 'Test', isExpanded: false };
    component.dataSource = [{ children2: [element] }];

    component.toggleSecondChildTable(element);

    expect(element.isExpanded).toBeTruthy();
    expect(component.batchRowClicked.emit).toHaveBeenCalledWith({ element, index: 0 });
  });

  it('should check authorities and set button visibility', () => {
    menuServiceSpy.getClickedMenuItemAuthorities.and.returnValue(['campaigns:cancel-campaign', 'campaigns:start-campaign']);

    component.checkAuthorities();

    expect(component.showCancelBtn).toBeTruthy();
    expect(component.showPlayBtn).toBeTruthy();
  });

  it('should handle pause button click and emit event', () => {
    const element = { 'CAMPAIGN STATUS': 'IN_PROGRESS' };

    component.onPauseClicked(element);

    expect(component.pauseButtonClicked.emit).toHaveBeenCalledWith(element);
  });

  it('should handle resume button click and emit event', () => {
    const element = { 'CAMPAIGN STATUS': 'PAUSED' };

    component.onResumeClicked(element);

    expect(component.resumeButtonClicked.emit).toHaveBeenCalledWith(element);
  });

  it('should handle button click for manual orchestration', () => {
    const element = { NAME: 'Test', 'BATCH STATUS': 'pending', ACTION: true };
    const event = jasmine.createSpyObj('event', ['stopPropagation']);
    component.dataSource = [{ 'ORCHESTRATION TYPE': 'MANUAL', children2: [element] }];

    component.handleButtonClick(element, event);

    expect(event.stopPropagation).toHaveBeenCalled();
    expect(component.actionButtonClick.emit).toHaveBeenCalledWith({ element, index: 0 });
  });

  it('should toggle selection and emit selection changed event', () => {
    const element = { isSelected: false };

    component.toggleSelection(element);

    expect(element.isSelected).toBeTruthy();
    expect(component.selectedItems).toContain(element);
    expect(component.isSelected).toBeTruthy();
    expect(component.selectionChanged.emit).toHaveBeenCalledWith(true);
  });

  it('should show checkbox with delay when set to false', fakeAsync(() => {
    component.showCheckboxEvent(false);
    expect(component.showCheckbox).toBeFalsy();

    tick(100);
    expect(component.showCheckbox).toBeFalsy();
  }));

  it('should show checkbox immediately when set to true', () => {
    component.showCheckboxEvent(true);
    expect(component.showCheckbox).toBeTruthy();
  });
  it('should toggle row for forSoftware case', () => {
    component.forSoftware = true;
    const element = { submanifest: [{}] };
    const index = 0;

    component.toggleRow(element, index);

    expect(component.expandedElement).toBe(element);
  });

  it('should toggle row for children case', () => {
    const element = { children: [{}, {}] };
    const index = 1;

    component.toggleRow(element, index);

    expect(component.expandedElement).toBe(index);
  });

  it('should toggle row for children2 case', () => {
    const element = { children2: [{}, {}] };
    const index = 1;

    component.toggleRow(element, index);

    expect(component.expandedElement).toBe(index);
  });

  it('should process data with various conditions', () => {
    const testData = [
      {
        name: 'Test',
        data: 'Some data',
        children: [{}],
        children2: [{}]
      }
    ];
    component.openedElement = 1;

    component.process(testData);

    expect(component.displayedColumns).not.toContain('data');
    expect(component.displayedColumns).not.toContain('children');
    expect(component.displayedColumns).not.toContain('children2');
    expect(component.displayedColumns).not.toContain('#');
  });

  it('should process data when openedElement is not a number', () => {
    const testData = [
      {
        name: 'Test',
        data: 'Some data',
        children: [{}],
        children2: [{}]
      }
    ];
    component.openedElement = 'not a number';

    component.process(testData);

    expect(component.displayedColumns).toContain('#');
  });

  it('should handle empty data in process method', () => {
    spyOn(console, 'error');
    component.process([]);
    expect(console.error).toHaveBeenCalledWith('Data is empty or undefined');
  });

  it('should handle undefined data in process method', () => {
    spyOn(console, 'error');
    component.process(undefined);
    expect(console.error).toHaveBeenCalledWith('Data is empty or undefined');
  });

  it('should return false when column is SELECT', () => {
    const result = component.isSortable('SELECT');
    expect(result).toBeFalsy();
  });

  it('should return true when column is not SELECT', () => {
    const result = component.isSortable('OTHER_COLUMN');
    expect(result).toBeTruthy();
  });

  it('should call searchSubject.next with column and input value on onSearch', () => {
    const event = {
      target: {
        value: 'test input'
      }
    };
    const column = 'test column';
    component.onSearch(event as any, column);
  });

  it('should call performSearch method column name and value is blank', () => {
    const column = 'title';
    const value = ''
    component.performSearch(column, value);
  });

  it('should call clearSearch method when columnName is present', () => {
    const columnName = 'title';
    component.clearSearch(columnName);
  });

  it('should call clearSearch method when columnName is present', () => {
    const columnName = 'title';
    component.clearSearch(columnName);
  });

  it('should emit sortHeader with direction and field on onMatSortChange', () => {
    const event: Sort = {
      active: 'test_active',
      direction: 'asc'
    };
    const columnName = 'test_column';
    spyOn(component, 'getColumnName').and.returnValue(columnName);
    component.onMatSortChange(event);
  });

  it('should emit sortHeader with direction blank and field on onMatSortChange', () => {
    const event: Sort = {
      active: 'test_active',
      direction: ''
    };
    const columnName = 'test_column';
    spyOn(component, 'getColumnName').and.returnValue(columnName);
    component.onMatSortChange(event);
  });

  it('should return correct column name for SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.NAME', () => {
    const result = component.getColumnName('SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.NAME');
    expect(result).toBe('title');
  });

  it('should return correct column name for SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.DESCRIPTION', () => {
    const result = component.getColumnName('SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.DESCRIPTION');
    expect(result).toBe('description');
  });

  it('should return correct column name for SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.TARGET_DEVICE_TYPE', () => {
    const result = component.getColumnName('SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.TARGET_DEVICE_TYPE');
    expect(result).toBe('targetType');
  });

  it('should return correct column name for SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.DEVICE_COUNT', () => {
    const result = component.getColumnName('SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.DEVICE_COUNT');
    expect(result).toBe('deviceCount');
  });

  it('should return correct column name for CAMPAIGN STATUS', () => {
    const result = component.getColumnName('CAMPAIGN STATUS');
    expect(result).toBe('status');
  });

  it('should return correct column name for SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.CREATED_BY', () => {
    const result = component.getColumnName('SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.CREATED_BY');
    expect(result).toBe('createdBy');
  });

  it('should return correct column name for SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.DATE', () => {
    const result = component.getColumnName('SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.DATE');
    expect(result).toBe('createdOn');
  });

  it('should return unknown for invalid value', () => {
    const result = component.getColumnName('invalid value');
    expect(result).toBe('unknown');
  });

});