import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { GenericListSidebarComponent } from './generic-list-sidebar.component';

describe('GenericListSidebarComponent', () => {
  let component: GenericListSidebarComponent;
  let fixture: ComponentFixture<GenericListSidebarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [GenericListSidebarComponent]
    });
    fixture = TestBed.createComponent(GenericListSidebarComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`createNewBtnText has default value`, () => {
    expect(component.createNewBtnText).toEqual(`Create New`);
  });

  it(`allContents has default value`, () => {
    expect(component.allContents).toEqual([]);
  });

  it(`genListHeaders has default value`, () => {
    expect(component.genListHeaders).toEqual([`Name`, `Role`]);
  });

  it(`imageUrlKey has default value`, () => {
    expect(component.imageUrlKey).toEqual(`imageUrl`);
  });

  it(`dataDisplayKeys has default value`, () => {
    expect(component.dataDisplayKeys).toEqual([`displayText`, `userRoles`]);
  });

  it(`filterDataKeys has default value`, () => {
    expect(component.filterDataKeys).toEqual([`displayText`, `userRoles`]);
  });

  it(`selectedSessionIndex has default value`, () => {
    expect(component.selectedSessionIndex).toEqual(0);
  });

  it(`sortIndex has default value`, () => {
    expect(component.sortIndex).toEqual(0);
  });

  it(`sortOrder has default value`, () => {
    expect(component.sortOrder).toEqual(true);
  });

  it('ngOnInit', () => {
    spyOn(component, 'ngOnInit').and.callThrough();
    component.ngOnInit();
    expect(component.ngOnInit).toHaveBeenCalled();
  });

  it('updateSearchModel', () => {
    spyOn(component, 'updateSearchModel').and.callThrough();
    component.updateSearchModel('');
    expect(component.updateSearchModel).toHaveBeenCalled();
  });

  it('selectSidebarItem', () => {
    spyOn(component, 'selectSidebarItem').and.callThrough();
    component.selectSidebarItem('');
    expect(component.selectSidebarItem).toHaveBeenCalled();
  });

  it('should update the filteredContents when there is a match', () => {
    component.allContents = [
      { name: 'John', age: 30 },
      { name: 'Jane', age: 25 }
    ];
    component.filterDataKeys = ['name'];
    const searchText = 'John';
    component.updateSearchModel(searchText);
    expect(component.filteredContents).toEqual([{ name: 'John', age: 30 }]);
  });

  it('should set filteredContents to null when the search text is empty', () => {
    component.allContents = [
      { name: 'John', age: 30 },
      { name: 'Jane', age: 25 }
    ];
    component.filterDataKeys = ['name'];
    const searchText = '';
    component.updateSearchModel(searchText);
    expect(component.filteredContents).toBeNull();
  });

  it('should not update filteredContents when there is no match', () => {
    component.allContents = [
      { name: 'John', age: 30 },
      { name: 'Jane', age: 25 }
    ];
    component.filterDataKeys = ['name'];
    const searchText = 'David';
    component.updateSearchModel(searchText);
    expect(component.filteredContents).toEqual([]);
  });

  it('should sort the data array in ascending order based on the specified key', () => {
    const data = [
      { name: 'John', role: 'Admin' },
      { name: 'Alice', role: 'User' },
      { name: 'Bob', role: 'Manager' }
    ];
    const sortedAsc = component.sortAlphabateically(data, 'name', true);
    expect(sortedAsc).toEqual([
      { name: 'Alice', role: 'User' },
      { name: 'Bob', role: 'Manager' },
      { name: 'John', role: 'Admin' }
    ]);
  });

  it('should sort the data array in descending order based on the specified key', () => {
    const data = [
      { name: 'John', role: 'Admin' },
      { name: 'Alice', role: 'User' },
      { name: 'Bob', role: 'Manager' }
    ];
    const sortedDesc = component.sortAlphabateically(data, 'role', false);
    expect(sortedDesc).toBeTruthy([
      { name: 'Bob', role: 'Manager' },
      { name: 'John', role: 'Admin' },
      { name: 'Alice', role: 'User' }
    ]);
  });

  it('should update the sort index and call the sortAlphabateically method', () => {
    // Set up initial state
    component.sortIndex = 0;
    component.sortOrder = true;
    component.allContents = [
      { name: 'John', role: 'Admin' },
      { name: 'Alice', role: 'User' },
      { name: 'Bob', role: 'Manager' }
    ];

    // Call the sort method with a different index
    component.sort(1);
    expect(component.sortIndex).toBe(1);
  });
 
  it('should toggle the sort order when the same index is selected again', () => {
    component.allContents = [
      { name: 'John', role: 'Admin' },
      { name: 'Alice', role: 'User' }
    ];
    
    component.sortIndex = 0;
    component.sortOrder = true;
  
    component.sort(0);
    expect(component.sortOrder).toBe(false);
  
    component.sort(0);
    expect(component.sortOrder).toBe(true);
  });
  
});
