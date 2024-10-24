import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomPaginaterComponent } from './custom-paginater.component';

describe('CustomPaginaterComponent', () => {
  let component: CustomPaginaterComponent;
  let fixture: ComponentFixture<CustomPaginaterComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CustomPaginaterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CustomPaginaterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should update totalPages correctly on ngOnChanges', () => {
    // Set the input properties
    component.length = 15; // For example, set the total number of items
    component.pageSize = 5; // For example, set the page size
    component.pageIndex = 0; // For example, set the current page index

    // Manually trigger ngOnChanges
    component.ngOnChanges();

    // Assert that totalPages is updated correctly based on the input properties
    const expectedTotalPages = Math.ceil(component.length / component.pageSize);
    expect(component.totalPages).toBe(expectedTotalPages);
  });

  it('should disable next button when hasNextPage() is false', () => {
    // Set the input properties
    component.length = 10; // For example, set the total number of items
    component.pageSize = 5; // For example, set the page size
    component.pageIndex = 1; // For example, set the current page index

    // Call the method under test
    component.checkButtonDisable();

    // Assert that nextPageDisabled is set to true since hasNextPage() is false for pageIndex 1
    expect(component.nextPageDisabled).toBe(true);
  });

  it('should enable next button when hasNextPage() is true', () => {
    // Set the input properties
    component.length = 10; // For example, set the total number of items
    component.pageSize = 5; // For example, set the page size
    component.pageIndex = 0; // For example, set the current page index
  
    // Call the method under test
    component.checkButtonDisable();
  
    // Assert that nextPageDisabled is set to false since hasNextPage() is true for pageIndex 0
    expect(component.nextPageDisabled).toBe(false);
  });

  it('should set pageIndex to 0 and call onPageOptionsChange() on firstPage()', () => {
    // Set the input properties and initialize pageIndex to a non-zero value
    component.length = 20; // For example, set the total number of items
    component.pageSize = 5; // For example, set the page size
    component.pageIndex = 3; // For example, set the current page index

    // Spy on the onPageOptionsChange method to check if it's called
    spyOn(component, 'onPageOptionsChange');

    // Call the method under test
    component.firstPage();

    // Assert that pageIndex is set to 0
    expect(component.pageIndex).toBe(0);

    // Assert that previousPageIndex is updated correctly
    expect(component.previousPageIndex).toBe(3);

    // Assert that onPageOptionsChange is called
    expect(component.onPageOptionsChange).toHaveBeenCalled();
  });

  it('should set pageIndex to last page index and call onPageOptionsChange() on lastPage()', () => {
    // Set the input properties and initialize pageIndex to a non-last page value
    component.length = 20; // For example, set the total number of items
    component.pageSize = 5; // For example, set the page size
    component.pageIndex = 2; // For example, set the current page index

    // Spy on the onPageOptionsChange method to check if it's called
    spyOn(component, 'onPageOptionsChange');

    // Call the method under test
    component.lastPage();

    // Assert that pageIndex is set to the last page index
    const lastPageIndex = component.getNumberOfPages() - 1;
    expect(component.pageIndex).toBe(lastPageIndex);

    // Assert that previousPageIndex is updated correctly
    expect(component.previousPageIndex).toBe(2);

    // Assert that onPageOptionsChange is called
    expect(component.onPageOptionsChange).toHaveBeenCalled();
  });

  it('should increment pageIndex and call onPageOptionsChange() when nextPage() is called', () => {
    // Set the input properties and initialize pageIndex to a non-last page value
    component.length = 20; // For example, set the total number of items
    component.pageSize = 5; // For example, set the page size
    component.pageIndex = 1; // For example, set the current page index

    // Spy on the onPageOptionsChange method to check if it's called
    spyOn(component, 'onPageOptionsChange');

    // Call the method under test
    component.nextPage();

    // Assert that pageIndex is incremented by 1
    expect(component.pageIndex).toBe(2);

    // Assert that previousPageIndex is updated correctly
    expect(component.previousPageIndex).toBe(1);

    // Assert that onPageOptionsChange is called
    expect(component.onPageOptionsChange).toHaveBeenCalled();
  });

  it('should decrement pageIndex and call onPageOptionsChange() when previousPage() is called', () => {
    // Set the input properties and initialize pageIndex to a non-first page value
    component.length = 20; // For example, set the total number of items
    component.pageSize = 5; // For example, set the page size
    component.pageIndex = 3; // For example, set the current page index

    // Spy on the onPageOptionsChange method to check if it's called
    spyOn(component, 'onPageOptionsChange');

    // Call the method under test
    component.previousPage();

    // Assert that pageIndex is decremented by 1
    expect(component.pageIndex).toBe(2);

    // Assert that previousPageIndex is updated correctly
    expect(component.previousPageIndex).toBe(3);

    // Assert that onPageOptionsChange is called
    expect(component.onPageOptionsChange).toHaveBeenCalled();
  });

  it('should convert pageSize to number, set pageIndex to 0, and call onPageOptionsChange() when onPageSizeChange() is called', () => {
    // Set the input properties and initialize pageIndex to a non-zero value
    component.length = 20; // For example, set the total number of items
    component.pageSize = 5; // For example, set the page size
    component.pageIndex = 3; // For example, set the current page index

    // Spy on the onPageOptionsChange method to check if it's called
    spyOn(component, 'onPageOptionsChange');

    // Call the method under test
    component.onPageSizeChange();

    // Assert that pageSize is converted to a number
    expect(component.pageSize).toBe(5);

    // Assert that pageIndex is set to 0
    expect(component.pageIndex).toBe(0);

    // Assert that onPageOptionsChange is called
    expect(component.onPageOptionsChange).toHaveBeenCalled();
  });

  it('should update component properties and emit the expected event when onPageOptionsChange() is called', () => {
    // Set the input properties
    component.length = 20; // For example, set the total number of items
    component.pageSize = 5; // For example, set the page size
    component.pageIndex = 1; // For example, set the current page index
    component.previousPageIndex = 0; // For example, set the previous page index

    // Spy on the checkButtonDisable method to check if it's called
    spyOn(component, 'checkButtonDisable');

    // Spy on the page.emit() method to check the emitted event
    spyOn(component.page, 'emit');

    // Call the method under test
    component.onPageOptionsChange();

    // Assert that component properties are updated correctly
    expect(component.totalPages).toBe(4); // total items / page size
    expect(component.currentPage).toBe(2); // pageIndex + 1

    // Assert that checkButtonDisable is called
    expect(component.checkButtonDisable).toHaveBeenCalled();

    // Assert that the expected event is emitted with the correct data
    expect(component.page.emit).toHaveBeenCalledWith({
      length: 20,
      pageIndex: 1,
      pageSize: 5,
      previousPageIndex: 0,
    });
  });

});
