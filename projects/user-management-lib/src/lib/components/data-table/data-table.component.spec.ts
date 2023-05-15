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

  // it(`cols has default value`, () => {
  //   expect(component.cols).toEqual([]);
  // });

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

  // it('onSelect', () => {
  //   spyOn(component, 'onSelect').and.callThrough();
  //   //component.onSelect{('')};
  //   expect(component.onSelect).toHaveBeenCalled();
  // });
});
