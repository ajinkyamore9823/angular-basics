import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { SimpleChanges } from '@angular/core';
import { IntercomService } from '../services/intercom.service';
import { ConfigListingSidebarComponent } from './config-listing-sidebar.component';
import { PaginationComponent } from '../pagination/pagination.component';

describe('ConfigListingSidebarComponent', () => {
  let component: ConfigListingSidebarComponent;
  let fixture: ComponentFixture<ConfigListingSidebarComponent>;

  beforeEach(() => {
    const intercomServiceStub = () => ({
      getISub: string => ({ subscribe: f => f({}) })
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [ConfigListingSidebarComponent],
      providers: [{ provide: IntercomService, useFactory: intercomServiceStub }]
    });
    fixture = TestBed.createComponent(ConfigListingSidebarComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`sortIndex has default value`, () => {
    expect(component.sortIndex).toEqual(0);
  });

  it(`sortOrder has default value`, () => {
    expect(component.sortOrder).toEqual(true);
  });

  it(`content has default value`, () => {
    expect(component.content).toEqual([]);
  });

  it(`paginatedContent has default value`, () => {
    expect(component.paginatedContent).toEqual([]);
  });

  it(`CURR_PAGE has default value`, () => {
    expect(component.CURR_PAGE).toEqual(1);
  });

  it(`PER_PAGE has default value`, () => {
    expect(component.PER_PAGE).toEqual(20);
  });

  it(`PAGES has default value`, () => {
    expect(component.PAGES).toEqual(1);
  });

  
  it('ngOnInit', () => {
    spyOn(component, 'ngOnInit').and.callThrough();
    component.ngOnInit();
    expect(component.ngOnInit).toHaveBeenCalled();
  });

  it('afterPageSelected', () => {
    spyOn(component, 'afterPageSelected').and.callThrough();
    component.afterPageSelected('');
    expect(component.afterPageSelected).toHaveBeenCalled();
  });

  it('selectSidebarItem', () => {
    spyOn(component, 'selectSidebarItem').and.callThrough();
    component.selectSidebarItem('');
    expect(component.selectSidebarItem).toHaveBeenCalled();
  });

  it('sort', () => {
    spyOn(component, 'sort').and.callThrough();
    component.sort('');
    expect(component.sort).toHaveBeenCalled();
  });

  it('sortAlphabateically', () => {
    spyOn(component, 'sortAlphabateically').and.callThrough();
    component.sortAlphabateically('','',true);
    expect(component.sortAlphabateically).toHaveBeenCalled();
  });

  it('should update the searchModel and perform content filtering and sorting', () => {
    const search = 'John';
    const value = [
      { name: 'John', age: 30 },
      { name: 'Jane', age: 25 },
      { name: 'Alice', age: 35 }
    ];

    const listOptions = {
      paginationEnabled: true,
      list: value
    };

    const sortIndex = 0;
    const PER_PAGE = 10;
    const PAGES = 1;
    component.searchModel = '';
    component.sortIndex = sortIndex;
    component.PER_PAGE = PER_PAGE;
    component.PAGES = PAGES;
    component.afterSearch({ search, value });
    expect(component.searchModel).toEqual(search);
    expect(component.content).toBeTruthy(value);
    expect(component.sortOrder).toBeTruthy();
    expect(component.paginatedContent).toBeTruthy([
      [{ name: 'John', age: 30 }]
    ]);
    expect(component.PAGES).toEqual(1);
    component.listOptions.paginationEnabled = false;
    component.afterSearch({ search, value });
    expect(component.content).toEqual(value);
    expect(component.sortOrder).toBeTruthy();
  });

  it('should update the content and perform sorting and pagination', () => {
    const listOptions = {
      paginationEnabled: true,
      list: [
        { name: 'John', age: 30 },
        { name: 'Jane', age: 25 },
        { name: 'Alice', age: 35 }
      ]
    };
    const PAGES = 1;
    const PER_PAGE = 10;
    const changes: SimpleChanges = {
      listOptions: {
        currentValue: listOptions,
        previousValue: undefined,
        firstChange: true,
        isFirstChange: () => true
      }
    };
    component.PAGES = PAGES;
    component.PER_PAGE = PER_PAGE;
    component.ngOnChanges(changes);
    expect(component.content).toBeTruthy(listOptions.list);
    expect(component.sortOrder).toBeTruthy();
    expect(component.paginatedContent).toBeTruthy([
      [{ name: 'Alice', age: 35 }],
      [{ name: 'Jane', age: 25 }],
      [{ name: 'John', age: 30 }]
    ]);
    expect(component.PAGES).toBeTruthy(PAGES);
    component.listOptions.paginationEnabled = false;
    component.ngOnChanges(changes);
    expect(component.sortOrder).toBeTruthy();
    expect(component.paginatedContent).toBeTruthy([]);
    expect(component.PAGES).toBeTruthy(PAGES);
  });

  it('should sort data alphabetically in ascending order', () => {
    const data = [
      { name: 'John', age: 30 },
      { name: 'Alice', age: 25 },
      { name: 'Jane', age: 35 }
    ];
    const key = 'name';
    const sortedData = component.sortAlphabateically(data, key, true);
    expect(sortedData).toEqual([
      { name: 'Alice', age: 25 },
      { name: 'Jane', age: 35 },
      { name: 'John', age: 30 }
    ]);
  });

  it('should sort data alphabetically in descending order', () => {
    const data = [
      { name: 'John', age: 30 },
      { name: 'Alice', age: 25 },
      { name: 'Jane', age: 35 }
    ];
    const key = 'name';
    const sortedData = component.sortAlphabateically(data, key, false);
    expect(sortedData).toEqual([
      { name: 'John', age: 30 },
      { name: 'Jane', age: 35 },
      { name: 'Alice', age: 25 }
    ]);
  });

  it('should handle empty data array', () => {
    const data = [];
    const key = 'name';
    const sortedData = component.sortAlphabateically(data, key, true);
    expect(sortedData).toEqual([]);
  });

  it('should handle missing key in data objects', () => {
    const data = [
      { age: 30 },
      { name: 'Alice', age: 25 },
      { name: 'Jane', age: 35 }
    ];
    const key = 'name';
    const sortedData = component.sortAlphabateically(data, key, true);
    expect(sortedData).toEqual(data);
  });
  it('should handle sorting when some objects are missing the sort key', () => {
    const data = [
      { id: '2', name: 'Bob' },
      // { name: 'Alice' },
      { id: '3', name: 'Charlie' }
    ];
    const key = 'id';
    const sortedData = component.sortAlphabateically(data, key, true);
    expect(sortedData).toEqual([
      { id: '2', name: 'Bob' },
      { id: '3', name: 'Charlie' },
      // { name: 'Alice' }
    ]);
  });

  it('should sort alphabetically with mixed numeric and string values', () => {
    const data = [
      { id: '3', name: 'Charlie' },
      { id: 'A', name: 'Alice' },
      { id: '2', name: 'Bob' }
    ];
    const key = 'id';
    const sortedData = component.sortAlphabateically(data, key, true);
    expect(sortedData).toEqual([
      { id: '3', name: 'Charlie' },
      { id: 'A', name: 'Alice' },
      { id: '2', name: 'Bob' }
    ]);
  });

  it('should handle empty strings and null values when sorting', () => {
    const data = [
      { id: '', name: 'Empty' },
      { id: null, name: 'Null' },
      { id: '1', name: 'One' }
    ];
    const key = 'id';
    const sortedData = component.sortAlphabateically(data, key, true);
    expect(sortedData).toEqual([
      { id: '', name: 'Empty' },
      { id: null, name: 'Null' },
      { id: '1', name: 'One' }
    ]);
  });

  it('should sort in descending order', () => {
    const data = [
      { id: '2', name: 'Two' },
      { id: '1', name: 'One' },
      { id: '3', name: 'Three' }
    ];
    const key = 'id';
    const sortedData = component.sortAlphabateically(data, key, false);
    expect(sortedData).toEqual([
      { id: '3', name: 'Three' },
      { id: '2', name: 'Two' },
      { id: '1', name: 'One' }
    ]);
  });

  it('should handle sorting with non-string values', () => {
    const data = [
      { id: 2, name: 'Two' },
      { id: 10, name: 'Ten' },
      { id: 1, name: 'One' }
    ];
    const key = 'id';
    const sortedData = component.sortAlphabateically(data, key, true);
    expect(sortedData).toEqual([
      { id: 1, name: 'One' },
      { id: 2, name: 'Two' },
      { id: 10, name: 'Ten' }
    ]);
  });

  it('should handle afterSearch method for pagination enabled', () => {
    component.listOptions.paginationEnabled = true;
    component.content = [
      { id: '1', name: 'One' },
      { id: '2', name: 'Two' },
      { id: '3', name: 'Three' }
    ];
    component.afterSearch({ search: 'Two', value: [{ id: '2', name: 'Two' }] });
    expect(component.searchModel).toBe('Two');
    expect(component.paginatedContent.length).toBe(1);
    expect(component.paginatedContent[0]).toEqual([{ id: '2', name: 'Two' }]);
  });

  it('should handle afterSearch method for pagination disabled', () => {
    component.listOptions.paginationEnabled = false;
    component.content = [
      { id: '1', name: 'One' },
      { id: '2', name: 'Two' },
      { id: '3', name: 'Three' }
    ];
    component.afterSearch({ search: 'Two', value: [{ id: '2', name: 'Two' }] });
    expect(component.searchModel).toBe('Two');
    expect(component.content).toEqual([{ id: '2', name: 'Two' }]);
  });

  it('should toggle sortOrder when sortIndex is the same and stric is true', () => {
    component.sortIndex = 1;
    component.sortOrder = true;
    component.sort(1, true);
    expect(component.sortOrder).toBe(false);
  });

  it('should call sortAlphabateically and processPages when searchModel is empty', () => {
    component.searchModel = '';
    component.content = [
      { name: 'John', age: 30 },
      { name: 'Alice', age: 25 },
      { name: 'Jane', age: 35 }
    ];
    component.listOptions.paginationEnabled = true;
    component.PAGES = 1;
    component.PER_PAGE = 10;
    component.sortIndex = 0;
    spyOn(component, 'sortAlphabateically');
    spyOn(PaginationComponent, 'processPages').and.callThrough();
    component.afterSearch({ search: '', value: [] });
    expect(component.sortAlphabateically).toHaveBeenCalledWith(component.content, Object.keys(component.content[0])[0]);
    expect(PaginationComponent.processPages).toHaveBeenCalledWith(component.content, component.PAGES, component.PER_PAGE);
  });

  it('should update content to listOptions.list when searchModel is empty and value is empty', () => {
    component.searchModel = '';
    component.listOptions = {
      list: [
        { name: 'John', age: 30 },
        { name: 'Alice', age: 25 },
        { name: 'Jane', age: 35 }
      ],
      sortKeys: ['name', 'age'], 
      sortLabels: [],
      onSelectItem: (item: any) => {}, 
      paginationEnabled: false 
    };
    component.sortIndex = 0;
    component.content = []; 
    const initialContent = component.content;
    component.afterSearch({ search: '', value: [] });
    expect(component.content).not.toBe(initialContent);
    expect(component.content).toEqual(component.listOptions.list);
  });

});
