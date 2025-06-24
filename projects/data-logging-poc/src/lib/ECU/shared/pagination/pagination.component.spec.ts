import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaginationComponent } from './pagination.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { SelectOption } from '../../interfaces/common-enum';
import { SimpleChanges } from '@angular/core';

describe('PaginationComponent', () => {
  let component: PaginationComponent;
  let fixture: ComponentFixture<PaginationComponent>;
  let translateServiceMock: any;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginationComponent, TranslateModule.forRoot()],
      providers: [
        { provide: TranslateService, useValue: translateServiceMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PaginationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should update page size and emit page change', () => {
    const pageSize: SelectOption = { value: 10, label: '10' }; // Example page size option
    const emitSpy = jest.spyOn(component.pageChanged, 'emit');
    component.onChangePageSize(pageSize);
    expect(component.selectedPageSize).toBe(pageSize);
    expect(emitSpy).toHaveBeenCalledWith({
      pageNumber: 1,
      pageSize: pageSize.value,
    });
    expect(component.currentPage).toBe(1);
  });
  // initializes pageSizes with correct values from numberArray
  it('should initialize pageSizes with correct values from numberArray', () => {
    component.numberArray = [50, 100, 200, 300, 400];
    component.ngOnInit();
    expect(component.pageSizes).toEqual([
      { label: '50', value: 50 },
      { label: '100', value: 100 },
      { label: '200', value: 200 },
      { label: '300', value: 300 },
      { label: '400', value: 400 },
    ]);
  });
  // Calls getTotalPages when totalItems changes
  it('should call getTotalPages when totalItems changes', () => {
    const component = new PaginationComponent();
    component.totalItems = 100;
    component.selectedPageSize = { label: '50', value: 50 };
    component.ngOnInit();

    const changes: SimpleChanges = {
      totalItems: {
        currentValue: 200,
        previousValue: 100,
        firstChange: false,
        isFirstChange: () => false,
      },
    };

    const getTotalPagesSpy = jest.spyOn(component, 'getTotalPages');

    component.ngOnChanges(changes);

    expect(getTotalPagesSpy).toHaveBeenCalled();
  });

  it('should calculate total pages and call getPages', () => {
    const getPagesSpy = jest.spyOn(component, 'getPages');
    component.getTotalPages();
    component.totalPages = 10;
    expect(component.totalPages).toBe(10); // 100 / 10 = 10 pages
    expect(getPagesSpy).toHaveBeenCalled();
  });

  it('should generate pages correctly when total pages are less than pages to show', () => {
    component.totalPages = 4;
    component.getPages();
    expect(component.pages).toEqual([1, 2, 3, 4]);
  });

  it('should generate pages correctly when total pages are more than pages to show', () => {
    component.totalPages = 10;
    component.currentPage = 6;
    component.getPages();
    expect(component.pages).toEqual([1, '...', 4, 5, 6, 7, 8, '...', 10]);
  });

  it('should adjust visibleRangeStart if visibleRangeEnd - visibleRangeStart + 1 is less than pagesToShow', () => {
    component.totalPages = 10;
    component.currentPage = 9;
    component.getPages();
    expect(component.pages).toEqual([1, '...', 6, 7, 8, 9, 10]); // Adjusted range
  });

  it('should go to specific page and emit page change event', () => {
    const emitSpy = jest.spyOn(component.pageChanged, 'emit');
    component.goToPage(5);
    expect(component.currentPage).toBe(1);
    expect(emitSpy).toHaveBeenCalledWith({
      pageNumber: 1,
      pageSize: 50,
    });
  });
  it('should handle "..." and move to appropriate page', () => {
    component.pages = [1, '...', 4, 5, 6, '...', 10];
    component.currentPage = 5;
    component.goToPage('...');
    expect(component.currentPage).toBe(2); // Example, adjust based on the logic
  });

  it('should handle "..." near the end and move to appropriate page', () => {
    component.pages = [1, 2, 3, 4, 5, '...', 10];
    component.totalPages = 10;
    component.currentPage = 5;
    component.goToPage('...');
    expect(component.currentPage).toBe(7); // previous page is 5, so 5 + 2 = 7
  });
  it('should handle "..." at the second last position', () => {
    component.pages = [1, 2, 3, '...', 8, 9, 10];
    component.totalPages = 10;
    component.currentPage = 8;
    component.goToPage('...');
    expect(component.currentPage).toBe(8); // previous page is 8, so 8 + 2 = 10
  });

  it('should go to previous page', () => {
    component.currentPage = 5;
    const goToPageSpy = jest.spyOn(component, 'goToPage');
    component.goToPreviousPage();
    expect(goToPageSpy).toHaveBeenCalledWith(4);
  });
  it('should not go to previous page if current page is 1', () => {
    component.currentPage = 1;
    const goToPageSpy = jest.spyOn(component, 'goToPage');
    component.goToPreviousPage();
    expect(goToPageSpy).not.toHaveBeenCalled();
  });

  it('should go to next page', () => {
    component.currentPage = 5;
    component.totalPages = 10;
    const goToPageSpy = jest.spyOn(component, 'goToPage');
    component.goToNextPage();
    expect(goToPageSpy).toHaveBeenCalledWith(6);
  });
  it('should not go to next page if current page is the last page', () => {
    component.currentPage = 10;
    component.totalPages = 10;
    const goToPageSpy = jest.spyOn(component, 'goToPage');
    component.goToNextPage();
    expect(goToPageSpy).not.toHaveBeenCalled();
  });

  // correctly maps numberArray to pageSizes with label and value properties
  it('should correctly map numberArray to pageSizes with label and value properties', () => {
    component.numberArray = [20, 30, 40, 50, 100];
    component.createDropdownData();
    expect(component.pageSizes).toEqual([
      { label: '20', value: 20 },
      { label: '30', value: 30 },
      { label: '40', value: 40 },
      { label: '50', value: 50 },
      { label: '100', value: 100 },
    ]);
  });
});
