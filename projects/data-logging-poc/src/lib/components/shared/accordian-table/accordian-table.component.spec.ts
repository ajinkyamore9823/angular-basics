import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccordianTableComponent } from './accordian-table.component';
import { IntercomService } from 'common-lib';
import { SimpleChange, SimpleChanges } from '@angular/core';

describe('AccordianTableComponent', () => {
  let component: AccordianTableComponent;
  let fixture: ComponentFixture<AccordianTableComponent>;

  const mockIntercomService = jasmine.createSpyObj('IntercomService', ['getPersist','setSelectedModule']);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AccordianTableComponent ],
      providers:[{provide:IntercomService, value: mockIntercomService}]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AccordianTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });


  it('should emit statusClicked with merged data from element and childElement', () => {
    spyOn(component.statusClicked, 'emit');

    const element = { data: { a: 1, b: 2 } };
    const childElement = { data: { c: 3, d: 4 } };

    component.showStatusHistory(element, childElement);

    expect(component.statusClicked.emit).toHaveBeenCalledWith({ a: 1, b: 2, c: 3, d: 4 });
  });


  it('should clear childTableData and set expandedElement to the provided element', () => {
    const element = { id: 1 };

    component.toggleExpand(element);

    expect(component.childTableData).toEqual([]);
    expect(component.expandedElement).toBe(element);
  });

  it('should process data correctly for parent table', () => {
    const data = [
      { 'Device Sr No.': '12345', 'Device Type': 'TypeA', 'OTA Status': 'Active', 'Timestamp': '2021-07-21' }
    ];

    const result = component.process(data, 'parent');

    expect(result).toBe(data);
    expect(component.displayedColumns).toEqual(['Device Sr No.', 'Device Type', 'OTA Status', 'Timestamp']);
    // expect(component.childDisplayedColumns).toEqual([]);
  });

  it('should process data correctly for child table', () => {
    const data = [{ id: 1, name: 'Test', data: 'someData' }];

    const result = component.process(data, 'child');

    expect(result).toBe(data);
    expect(component.childDisplayedColumns).toEqual(['id', 'name']);
    // expect(component.displayedColumns).toEqual([]);
  });

  it('should remove "data" label from columns', () => {
    const data = [{ id: 1, name: 'Test', data: 'someData' }];

    const result = component.process(data);

    expect(result).toBe(data);
    expect(component.displayedColumns).toEqual(['id', 'name']);
  });

  it('should handle data without "data" field', () => {
    const data = [{ id: 1, name: 'Test' }];

    const result = component.process(data);

    expect(result).toBe(data);
    expect(component.displayedColumns).toEqual(['id', 'name']);
  });


  it('should toggle isExpanded property and emit event if expanded', () => {
    component.dataSource = [
      { data: { vehicleId: 1, isExpanded: false } },
      { data: { vehicleId: 2, isExpanded: false } },
      { data: { vehicleId: 3, isExpanded: false } }
    ];
    const element = { data: { vehicleId: 1, isExpanded: false } };
    spyOn(component.batchRowClicked, 'emit');

    component.toggleSecondChildTable(element);

    expect(element.data.isExpanded).toBe(true);
    expect(component.batchRowClicked.emit).toHaveBeenCalledWith(element);
  });

  it('should not emit event if not expanded', () => {
    component.dataSource = [
      { data: { vehicleId: 1, isExpanded: false } },
      { data: { vehicleId: 2, isExpanded: false } },
      { data: { vehicleId: 3, isExpanded: false } }
    ];
    const element = { data: { vehicleId: 1, isExpanded: true } };
    spyOn(component.batchRowClicked, 'emit');

    component.toggleSecondChildTable(element);

    expect(element.data.isExpanded).toBe(false);
    expect(component.batchRowClicked.emit).not.toHaveBeenCalled();
  });

  it('should set isExpanded to false for all other elements in dataSource', () => {
    component.dataSource = [
      { data: { vehicleId: 1, isExpanded: false } },
      { data: { vehicleId: 2, isExpanded: false } },
      { data: { vehicleId: 3, isExpanded: false } }
    ];

    const element = { data: { vehicleId: 1, isExpanded: false } };
    component.dataSource = [
      element,
      { data: { vehicleId: 2, isExpanded: true } },
      { data: { vehicleId: 3, isExpanded: true } }
    ];

    component.toggleSecondChildTable(element);

    expect(component.dataSource[1].data.isExpanded).toBe(false);
    expect(component.dataSource[2].data.isExpanded).toBe(false);
  });

  it('should not change isExpanded property of the toggled element in dataSource', () => {
    component.dataSource = [
      { data: { vehicleId: 1, isExpanded: false } },
      { data: { vehicleId: 2, isExpanded: false } },
      { data: { vehicleId: 3, isExpanded: false } }
    ];
    const element = { data: { vehicleId: 1, isExpanded: false } };
    component.dataSource = [element];

    component.toggleSecondChildTable(element);

    expect(component.dataSource[0].data.isExpanded).toBe(true);
  });


  it('should call process with dataSource', () => {
    component.dataSource = [1, 2, 3];
    spyOn(component, 'process');
    fixture.detectChanges();
    component.ngOnInit();
    expect(component.process).toHaveBeenCalledWith(component.dataSource);
  });

  it('should set displayedColumns if cols has items', () => {
    component.cols = ['col1', 'col2'];
    fixture.detectChanges();
    component.ngOnInit();
    expect(component.displayedColumns).toEqual(['col1', 'col2']);
  });

  it('should set expandedElement to null', () => {
    fixture.detectChanges();
    component.ngOnInit();
    expect(component.expandedElement).toBeNull();
  });

  it('should call process with dataSource on changes', () => {
    component.dataSource = [1, 2, 3];
    spyOn(component, 'process');
    const changes: SimpleChanges = {
      dataSource: new SimpleChange(null, component.dataSource, false)
    };
    component.ngOnChanges(changes);
    expect(component.process).toHaveBeenCalledWith(component.dataSource);
  });

  it('should set childTableData and call process with childTableData if childTableData has currentValue', () => {
    const childData = [4, 5, 6];
    const changes: SimpleChanges = {
      childTableData: new SimpleChange(null, childData, false)
    };
    spyOn(component, 'process');
    component.ngOnChanges(changes);
    expect(component.childTableData).toBe(childData);
    expect(component.process).toHaveBeenCalledWith(childData, 'child');
  });

  it('should not call process with childTableData if childTableData does not have currentValue', () => {
    const changes: SimpleChanges = {
      childTableData: new SimpleChange(null, null, false)
    };
    spyOn(component, 'process');
    component.ngOnChanges(changes);
    expect(component.childTableData).toBeUndefined();
    expect(component.process).not.toHaveBeenCalledWith(null, 'child');
  });

  it('should call process with dataSource and not call process with childTableData if changes does not include childTableData', () => {
    component.dataSource = [1, 2, 3];
    const changes: SimpleChanges = {
      dataSource: new SimpleChange(null, component.dataSource, false)
    };
    spyOn(component, 'process');
    component.ngOnChanges(changes);
    expect(component.process).toHaveBeenCalledWith(component.dataSource);
    expect(component.process).not.toHaveBeenCalledWith(undefined, 'child');
  });
});
