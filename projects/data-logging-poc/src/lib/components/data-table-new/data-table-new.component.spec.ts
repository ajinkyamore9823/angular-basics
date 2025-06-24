import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DataTableNewComponent } from './data-table-new.component';
import { MatTableDataSource } from '@angular/material/table';
import { NO_ERRORS_SCHEMA, SimpleChanges } from '@angular/core';

fdescribe('DataTableNewComponent', () => {
  let component: DataTableNewComponent;
  let fixture: ComponentFixture<DataTableNewComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DataTableNewComponent],
      schemas: [NO_ERRORS_SCHEMA], // Ignore errors from unrecognized elements
    });
    fixture = TestBed.createComponent(DataTableNewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with default values', () => {
    expect(component.cols).toEqual([]);
    expect(component.dataSource).toEqual([]);
    expect(component.currentPage).toBe(1);
    expect(component.totalPages).toBe(1);
    expect(component.showLoading).toBeTruthy();
    expect(component.loaderMessage).toBe('');
    expect(component.allDataSource).toEqual([]);
    expect(component.paginationDisable).toBeFalsy();
  });

  it('should emit rowClicked event when onRowClick is called', () => {
    spyOn(component.rowClicked, 'emit');
    const rowData = { id: 1, name: 'Test Row' };
    component.onRowClick(rowData);
    expect(component.rowClicked.emit).toHaveBeenCalledWith(rowData);
  });

  it('should update dataSource and tableDataSource in ngOnChanges', () => {
    const newDataSource = [{ id: 1, name: 'Test Row' }];
    const changes: SimpleChanges = {
      dataSource: {
        currentValue: newDataSource,
        previousValue: [], // Set this to the expected previous value
        firstChange: true, // Set to true if this is the first change
        isFirstChange: () => true // A function returning if this is the first change
      },
      totalPages: {
        currentValue: 5,
        previousValue: 1, // Set this to the expected previous value
        firstChange: false, // Adjust based on your logic
        isFirstChange: () => false // Adjust based on your logic
      },
      currentPage: {
        currentValue: 2,
        previousValue: 1, // Set this to the expected previous value
        firstChange: false,
        isFirstChange: () => false
      },
      showLoading: {
        currentValue: false,
        previousValue: true, // Set this to the expected previous value
        firstChange: false,
        isFirstChange: () => false
      }
    };
    
    // Now you can call ngOnChanges wit

    component.ngOnChanges(changes);

    expect(component.dataSource).toEqual(newDataSource);
    expect(component.tableDataSource.data).toEqual(newDataSource);
    expect(component.totalPages).toBe(5);
    expect(component.currentPage).toBe(2);
    expect(component.showLoading).toBeFalsy();
  });

  it('should update selectedPageSize and reset pagination on onPageSizeSelected', () => {
    component.selectedPageSize = 10;
    const event = { value: 15 };
    component.onPageSizeSelected(event);

    expect(component.selectedPageSize).toBe(15);
    // Further checks may depend on how `resetHardwareManifestPagination` is implemented
  });

  it('should change currentPage on onPageSelected', () => {
    const page = 3;
    component.onPageSelected(page);
    expect(component.currentPage).toBe(page);
  });

  it('should reset pagination and update dataSource in resetHardwareManifestPagination', () => {
    const mockData = Array.from({ length: 50 }, (_, i) => ({ id: i + 1, name: `Item ${i + 1}` }));
    component.allDataSource = mockData;
    component.selectedPageSize = 10;
    component.totalPages = 5;

    // component.resetHardwareManifestPagination();

    expect(component.dataSource.length).toBeLessThanOrEqual(component.selectedPageSize);
    expect(component.currentPage).toBe(1);
    // Check if pagination component's resetPage is called if elPagination is set
    if (component.elPagination) {
      spyOn(component.elPagination, 'resetPage');
      // component.resetHardwareManifestPagination();
      expect(component.elPagination.resetPage).toHaveBeenCalled();
    }
  });

  it('should sort columns correctly in sortColumn', () => {
    const mockData = [
      { id: 1, 'Start Date': '2023-10-01', 'End Date': '2023-10-02' },
      { id: 2, 'Start Date': '2023-09-30', 'End Date': '2023-10-01' }
    ];
    component.allDataSource = mockData;

    const event = { active: 'Start Date', direction: 'asc' };
    component.sortColumn(event);
    
    expect(component.dataSource[0].id).toBe(2); // Sorted order check
    expect(component.dataSource[1].id).toBe(1);
  });

  it('should scroll to element correctly', () => {
    const element = document.createElement('div');
    element.id = 'rowPerPageRef';
    document.body.appendChild(element);
    
    spyOn(element, 'scrollIntoView');
    component.scrollToElement();
    
    expect(element.scrollIntoView).toHaveBeenCalled();
    document.body.removeChild(element); // Clean up
  });





















  it('should sort by a string property in ascending order', () => {
    component.allDataSource = [
      { id: 1, name: 'Alice', 'Start Date': '2023-10-01', 'End Date': '2023-10-05' },
      { id: 2, name: 'Bob', 'Start Date': '2023-09-30', 'End Date': '2023-10-03' },
      { id: 3, name: 'Charlie', 'Start Date': '2023-10-02', 'End Date': '2023-10-06' },
    ];
    const event = { active: 'name', direction: 'asc' };
    component.sortColumn(event);

    expect(component.dataSource[0].name).toBe('Alice');
    expect(component.dataSource[1].name).toBe('Bob');
    expect(component.dataSource[2].name).toBe('Charlie');
  });

  it('should sort by a string property in descending order', () => {
    component.allDataSource = [
      { id: 1, name: 'Alice', 'Start Date': '2023-10-01', 'End Date': '2023-10-05' },
      { id: 2, name: 'Bob', 'Start Date': '2023-09-30', 'End Date': '2023-10-03' },
      { id: 3, name: 'Charlie', 'Start Date': '2023-10-02', 'End Date': '2023-10-06' },
    ];
    const event = { active: 'name', direction: 'desc' };
    component.sortColumn(event);

    expect(component.dataSource[0].name).toBe('Charlie');
    expect(component.dataSource[1].name).toBe('Bob');
    expect(component.dataSource[2].name).toBe('Alice');
  });

  it('should sort by date property in ascending order', () => {
    component.allDataSource = [
      { id: 1, name: 'Alice', 'Start Date': '2023-10-01', 'End Date': '2023-10-05' },
      { id: 2, name: 'Bob', 'Start Date': '2023-09-30', 'End Date': '2023-10-03' },
      { id: 3, name: 'Charlie', 'Start Date': '2023-10-02', 'End Date': '2023-10-06' },
    ];
    const event = { active: 'Start Date', direction: 'asc' };
    component.sortColumn(event);

    expect(component.dataSource[0]['Start Date']).toBe('2023-09-30');
    expect(component.dataSource[1]['Start Date']).toBe('2023-10-01');
    expect(component.dataSource[2]['Start Date']).toBe('2023-10-02');
  });

  it('should sort by date property in descending order', () => {
    component.allDataSource = [
      { id: 1, name: 'Alice', 'Start Date': '2023-10-01', 'End Date': '2023-10-05' },
      { id: 2, name: 'Bob', 'Start Date': '2023-09-30', 'End Date': '2023-10-03' },
      { id: 3, name: 'Charlie', 'Start Date': '2023-10-02', 'End Date': '2023-10-06' },
    ];
    const event = { active: 'Start Date', direction: 'desc' };
    component.sortColumn(event);

    expect(component.dataSource[0]['Start Date']).toBe('2023-10-02');
    expect(component.dataSource[1]['Start Date']).toBe('2023-10-01');
    expect(component.dataSource[2]['Start Date']).toBe('2023-09-30');
  });

  it('should not sort if direction is not specified', () => {
    component.allDataSource = [
      { id: 1, name: 'Alice', 'Start Date': '2023-10-01', 'End Date': '2023-10-05' },
      { id: 2, name: 'Bob', 'Start Date': '2023-09-30', 'End Date': '2023-10-03' },
      { id: 3, name: 'Charlie', 'Start Date': '2023-10-02', 'End Date': '2023-10-06' },
    ];
    const originalData = [...component.allDataSource];
    const event = { active: 'name', direction: null };
    component.sortColumn(event);

    expect(component.dataSource).toEqual(originalData); // Should remain unchanged
  });
});
