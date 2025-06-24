import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaginationComponentPoc } from './pagination-paccar-poc.component';

fdescribe('PaginationComponentPoc', () => {
  let component: PaginationComponentPoc;
  let fixture: ComponentFixture<PaginationComponentPoc>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PaginationComponentPoc ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PaginationComponentPoc);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit the next page number when onNextClick is called and currentPage is less than pageCount', () => {
    // Arrange
    component.currentPage = 2;
    component.pageCount = 5;

    spyOn(component.afterPageSelected, 'emit'); // Spy on the EventEmitter

    // Act
    component.onNextClick();

    // Assert
    expect(component.currentPage).toBe(3); // currentPage should be incremented by 1
    expect(component.afterPageSelected.emit).toHaveBeenCalledWith(3); // The event should be emitted with the new currentPage value
  });

  it('should emit the previous page number when onPrevClick is called and currentPage is greater than 1', () => {
    // Arrange
    component.currentPage = 3;
    component.pageCount = 5;

    spyOn(component.afterPageSelected, 'emit'); // Spy on the EventEmitter

    // Act
    component.onPrevClick();

    // Assert
    expect(component.currentPage).toBe(2); // currentPage should be decremented by 1
    expect(component.afterPageSelected.emit).toHaveBeenCalledWith(2); // The event should be emitted with the new currentPage value
  });

  it('should set the currentPage to the specified page number and emit the event with that value', () => {
    // Arrange
    component.currentPage = 3;
    component.pageCount = 5;

    spyOn(component.afterPageSelected, 'emit'); // Spy on the EventEmitter

    // Act
    const pageNumberToSet = 4;
    component.onClick(pageNumberToSet);

    // Assert
    expect(component.currentPage).toBe(pageNumberToSet); // currentPage should be set to the specified page number
    expect(component.afterPageSelected.emit).toHaveBeenCalledWith(pageNumberToSet); // The event should be emitted with the specified page number
  });

  it('should set the currentPage to the specified page number and emit the event with that value', () => {
    // Arrange
    component.currentPage = 3;
    component.pageCount = 5;

    spyOn(component.afterPageSelected, 'emit'); // Spy on the EventEmitter

    // Act
    const pageNumberToSet = 4;
    component.onClick(pageNumberToSet);

    // Assert
    expect(component.currentPage).toBe(pageNumberToSet); // currentPage should be set to the specified page number
    expect(component.afterPageSelected.emit).toHaveBeenCalledWith(pageNumberToSet); // The event should be emitted with the specified page number
  });

  it('should reset the currentPage to 1 and call renderVisiblePages()', () => {
    // Arrange
    component.currentPage = 3;
    spyOn(component, 'renderVisiblePages');

    // Act
    component.resetPage();

    // Assert
    expect(component.currentPage).toBe(1); // currentPage should be reset to 1
    expect(component.renderVisiblePages).toHaveBeenCalled(); // renderVisiblePages() method should have been called
  });

});
