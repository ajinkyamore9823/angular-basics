import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { SelectionType } from '@swimlane/ngx-datatable';
import { DataTableComponent } from './data-table.component';

describe('DataTableComponent', () => {
  let component: DataTableComponent;
  let fixture: ComponentFixture<DataTableComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [DataTableComponent]
    });
    fixture = TestBed.createComponent(DataTableComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`rows has default value`, () => {
    expect(component.rows).toEqual([]);
  });

  it(`selected has default value`, () => {
    expect(component.selected).toEqual([]);
  });
  
  it(`selectCols has default value`, () => {
    expect(component.selectCols).toEqual([]);
  });

  it(`showCheckbox has default value`, () => {
    expect(component.showCheckbox).toEqual(true);
  });

  it(`showMenu has default value`, () => {
    expect(component.showMenu).toEqual(false);
  });

  it(`ColumnMode has default value`, () => {
    expect(component.ColumnMode).toEqual(ColumnMode);
  });

  it(`SelectionType has default value`, () => {
    expect(component.SelectionType).toEqual(SelectionType);
  });

  it(`selectedCols has default value`, () => {
    expect(component.selectedCols).toEqual([]);
  });

  it(`selectedTableColumn has default value`, () => {
    expect(component.selectedTableColumn).toEqual(`4 : Columns Selected`);
  });

  it('ngOnInit', () => {
    spyOn(component, 'ngOnInit').and.callThrough();
    component.ngOnInit();
    expect(component.ngOnInit).toHaveBeenCalled();
  });

  it('getRowClass', () => {
    spyOn(component, 'getRowClass').and.callThrough();
    component.getRowClass('');
    expect(component.getRowClass).toHaveBeenCalled();
  });

  it('should update selected items and emit the updated selection', () => {
    const selectedItems = [{ id: 1, name: 'Item 1' }, { id: 2, name: 'Item 2' }];
    const updatedSelectedItems = selectedItems.map(item => ({ ...item, isChecked: true }));
    component.setSelected.subscribe(selected => {
      expect(selected).toEqual(updatedSelectedItems);
    });
    component.onSelect({ selected: selectedItems });
    expect(component.selected).toEqual(updatedSelectedItems);
  });

  it('should handle the activate event', () => {
    const event = {  };
    spyOn(console, 'log');
    component.onActivate(event);
    expect(console.log).toHaveBeenCalledWith('Activate Event', event);
  });

  it('should emit the event', () => {
    const event = { };
    spyOn(console, 'log');
    spyOn(component.setSelected, 'next');
    component.sendRowDetails(event);
    expect(console.log).toHaveBeenCalledWith(event);
    expect(component.setSelected.next).toHaveBeenCalledWith(event);
  });

  it('should set the cols property', () => {
    const event = 'col1,col2,col3';
    spyOn(console, 'log');
    component.afterColSelect(event);
    expect(console.log).toHaveBeenCalledWith(event);
    expect(component.cols).toEqual(['col1', 'col2', 'col3']);
  });
});