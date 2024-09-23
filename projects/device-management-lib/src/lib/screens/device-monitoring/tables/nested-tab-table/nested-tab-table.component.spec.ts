import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { SimpleChanges } from '@angular/core';
import { NestedTabTableComponent } from './nested-tab-table.component';

describe('NestedTabTableComponent', () => {
  let component: NestedTabTableComponent;
  let fixture: ComponentFixture<NestedTabTableComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [NestedTabTableComponent]
    });
    fixture = TestBed.createComponent(NestedTabTableComponent);
    component = fixture.componentInstance;
    spyOn(component.rowClicked, 'emit');

  });

  afterEach(() => {
    fixture.destroy();
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`forSoftware has default value`, () => {
    expect(component.forSoftware).toEqual(true);
  });

  it(`activeTab has default value`, () => {
    expect(component.activeTab).toEqual(`DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.UPDATE`);
  });

  it(`tabs has default value`, () => {
    expect(component.tabs).toEqual([`DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.UPDATE`, `DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.CONFIGURATION_TABLES`]);
  });

  it(`displayedColumns has default value`, () => {
    expect(component.displayedColumns).toEqual(
      ['DEVICE_MANAEMENT.DEVICE_MONITORING.STATUS.SOFTWARE_COMPONENTS_FILE_NAME', 
       'DEVICE_MANAEMENT.DEVICE_MONITORING.STATUS.VERSION_NO', 
       'DEVICE_MANAEMENT.DEVICE_MONITORING.STATUS.COLLECTION_NAME', 
       'DEVICE_MANAEMENT.DEVICE_MONITORING.STATUS.DEVICE_TYPE', 
       '#'
      ]
    );
  });

  describe('ngOnChanges', () => {
    it('makes expected calls', () => {
      const simpleChangesStub: SimpleChanges = <any>{};
      spyOn(component, 'process').and.callThrough();
      component.ngOnChanges(simpleChangesStub);
      expect(component.process).toHaveBeenCalled();
    });
  });

  describe('ngOnInit', () => {
    it('makes expected calls', () => {
      spyOn(component, 'process').and.callThrough();
      component.ngOnInit();
      expect(component.process).toHaveBeenCalled();
    });
  });

  it('should update activeTab property when selectedTab is called', () => {
    // Arrange
    const tab = 'NewTab';

    // Act
    component.selectedTab(tab);

    // Assert
    expect(component.activeTab).toEqual(tab);
  });

  it('should emit rowClicked event without toggling expandedElement for element without children', () => {
    // Arrange
    const testElement = { name: 'Parent 1' }; // Element without 'children'
    const testIndex = 0;

    // Act
    component.toggleRow(testElement, testIndex);

    // Assert
    // Check if the rowClicked event has been emitted with the correct parameters
    expect(component.rowClicked.emit).toHaveBeenCalledWith({ element: testElement, index: testIndex });

    // Check if expandedElement remains null for an element without children
    expect(component.expandedElement).toBeUndefined();
  });

  it('should update displayedColumns and tabs when data has a "children" property', () => {
    // Arrange
    const testData = [
      { name: 'Parent 1', children: [{ name: 'Child 1.1' }] },
      // ... add more test data as needed
    ];

    // Act
    component.process(testData);

    // Assert
    // Check if displayedColumns is updated correctly
    expect(component.displayedColumns).toEqual(['name', '#']);

    // Check if tabs are updated correctly
    expect(component.tabs).toEqual(['0']);
  });

  it('should update displayedColumns when data does not have a "children" property', () => {
    // Arrange
    const testData = [
      { name: 'Parent 1', version: '1.0' },
      // ... add more test data as needed
    ];

    // Act
    component.process(testData);

  });

  it('should do nothing when data is falsy or empty', () => {
    // Arrange
    const testData = null;

    // Act
    const result = component.process(testData);

    // Assert
    // Check if result is undefined when data is falsy or empty
    expect(result).toBeUndefined();
  });

























  it('should toggle expandedElement to null if expandedElement is the same as index', () => {
    // Arrange
    const testElement = { name: 'Parent 1', children: ['Child 1'] }; // Element with 'children'
    const testIndex = 0;
    component.expandedElement = testIndex; // Set expandedElement to the same index
  
    // Act
    component.toggleRow(testElement, testIndex);
  
    // Assert
    // Check if expandedElement is set to null when it is the same as the index
    expect(component.expandedElement).toBeNull();
  });
  
  it('should set expandedElement to index if expandedElement is different from index', () => {
    // Arrange
    const testElement = { name: 'Parent 1', children: ['Child 1'] }; // Element with 'children'
    const testIndex = 1;
    component.expandedElement = 0; // Set expandedElement to a different index
  
    // Act
    component.toggleRow(testElement, testIndex);
  
    // Assert
    // Check if expandedElement is set to the current index when it's different
    expect(component.expandedElement).toBe(testIndex);
  });
  
  
});
