import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataTableComponent } from './data-table.component';

describe('DataTableComponent', () => {
  let component: DataTableComponent;
  let fixture: ComponentFixture<DataTableComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DataTableComponent]
    });
    fixture = TestBed.createComponent(DataTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

    component.filtersModel = [];
    component.searchSubject = jasmine.createSpyObj('Subject', ['next']);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });


  it('should update filtersModel with the given value', () => {
    component.onSearchInputChange(1, 'test');
    expect(component.filtersModel[1]).toBe('test');
  });

  it('should call searchSubject.next immediately if column.field is "deviceCount"', () => {
    component.onSearchInputChange(0, 'abc', { field: 'deviceCount' });
    expect(component.searchSubject.next).toHaveBeenCalledWith('abc');
  });

  it('should call searchSubject.next immediately if column.field is "id"', () => {
    component.onSearchInputChange(0, 'abc', { field: 'id' });
    expect(component.searchSubject.next).toHaveBeenCalledWith('abc');
  });

  it('should call searchSubject.next if value is empty string', () => {
    component.onSearchInputChange(0, '', { field: 'someOtherField' });
    expect(component.searchSubject.next).toHaveBeenCalledWith('');
  });

  it('should call searchSubject.next if value.length >= MIN_SEARCH_LENGTH', () => {
    component.onSearchInputChange(0, 'searchTerm', { field: 'name' });
    expect(component.searchSubject.next).toHaveBeenCalledWith('searchTerm');
  });

  it('should NOT call searchSubject.next if value is shorter than MIN_SEARCH_LENGTH and no special column', () => {
    component.onSearchInputChange(0, 'ab', { field: 'name' });
    expect(component.searchSubject.next).not.toHaveBeenCalled();
  });

  it('should NOT fail if column is undefined and value is below MIN_SEARCH_LENGTH', () => {
    component.onSearchInputChange(0, 'ab'); // no column provided
    expect(component.searchSubject.next).not.toHaveBeenCalled();
  });

  it('should call searchSubject.next if column is undefined and value is empty string', () => {
    component.onSearchInputChange(0, '');
    expect(component.searchSubject.next).toHaveBeenCalledWith('');
  });
});
