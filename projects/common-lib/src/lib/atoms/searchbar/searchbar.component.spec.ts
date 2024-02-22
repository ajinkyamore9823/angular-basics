import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SearchbarComponent } from './searchbar.component';

describe('SearchbarComponent', () => {
  let component: SearchbarComponent;
  let fixture: ComponentFixture<SearchbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SearchbarComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SearchbarComponent);
    component = fixture.componentInstance;
  });

  // it('should update the search model and emit the search event', () => {
  //   const content = [
  //     { name: 'John', age: 30 },
  //     { name: 'Jane', age: 25 },
  //     { name: 'Alice', age: 35 }
  //   ];
  //   const searchLabels = ['name'];
  //   const searchModel = '';
  //   const filterDataKeys = [];
  //   component.content = content;
  //   component.searchLabels = searchLabels;
  //   component.searchModel = searchModel;
  //   component.filterDataKeys = filterDataKeys;
  //   spyOn(component.afterSearch, 'emit');
  //   const searchText = 'John';
  //   component.updateSearchModel(searchText);
  //   expect(component.filterDataKeys).toEqual(searchLabels);
  //   expect(component.filteredContents).toEqual([{ name: 'John', age: 30 }]);
  //   expect(component.afterSearch.emit).toBeTruthy({ search: searchText, value: component.filteredContents });
  // });

  // it('should initialize the filterDataKeys based on searchLabels or content', () => {
  //   const content = [
  //     { name: 'John', age: 30 },
  //     { name: 'Jane', age: 25 },
  //     { name: 'Alice', age: 35 }
  //   ];
  //   const searchLabels = ['name'];
  //   const searchModel = '';
  //   const filterDataKeys = [];
  //   component.content = content;
  //   component.searchLabels = searchLabels;
  //   component.searchModel = searchModel;
  //   component.filterDataKeys = filterDataKeys;
  //   component.ngOnInit();
  //   expect(component.filterDataKeys).toEqual(searchLabels);
  //   component.searchLabels = [];
  //   component.ngOnInit();
  //   expect(component.filterDataKeys).toEqual(Object.keys(content[0]));
  // });
});
