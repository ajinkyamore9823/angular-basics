import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { BehaviorSubject } from 'rxjs';
import { PaginatedDropdownComponent } from './paginated-dropdown.component';

describe('PaginatedDropdownComponent', () => {
  let component: PaginatedDropdownComponent;

  beforeEach(() => {
    component = new PaginatedDropdownComponent();
    component.dropdownCtrl = new FormControl();
    component.filterCtrl = new FormControl();
    // component.filteredItems = new BehaviorSubject<any[]>([]);
    component.ngOnInit();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default values', () => {
    expect(component.isLoadingDropdown).toBe(true);
    expect(component.openedOneTime).toBe(false);
    expect(component.isFirstPage).toBe(true);
    expect(component.listItems).toEqual([]);
    expect(component.isFormField).toBe(false);
    expect(component.isDisabled).toBe(false);
  });

  it('should set listItems and call parseResponse when listitems input changes', () => {
    const mockItems = [{ id: 1, name: 'Item 1' }, { id: 2, name: 'Item 2' }];
    spyOn(component, 'parseResponse');
    component.listitems = mockItems;
    expect(component.listItems).toEqual(mockItems);
    expect(component.parseResponse).toHaveBeenCalledWith(mockItems);
  });

  it('should emit selectionChange when onItemChange is called', () => {
    spyOn(component.selectionChange, 'emit');
    const mockItem = { id: 1, name: 'Test Item' };
    component.onItemChange(mockItem);
    expect(component.selectedItem).toEqual(mockItem);
    expect(component.selectionChange.emit).toHaveBeenCalledWith(mockItem);
  });

  it('should filter items based on search text', fakeAsync(() => {
    component.nameOfItem = 'name';
    component.listItems = [
      { id: 1, name: 'Apple' },
      { id: 2, name: 'Banana' },
      { id: 3, name: 'Cherry' }
    ];
    component.filterCtrl.setValue('an');
    tick();
    component.filteredItems.subscribe(items => {
      expect(items.length).toBe(1);
      expect(items[0].name).toBe('Banana');
    });
  }));

  it('should parse response and set selectedItem', () => {
    component.idOfItem = 'id';
    component.selectedItemId = 2;
    const mockItems = [
      { id: 1, name: 'Item 1' },
      { id: 2, name: 'Item 2' },
      { id: 3, name: 'Item 3' }
    ];
    spyOn(component.initialValueLoaded, 'emit');
    spyOn(component, 'searchDropdown');
    spyOn(component, 'filterItems');

    component.parseResponse(mockItems);

    expect(component.selectedItem).toEqual({ id: 2, name: 'Item 2' });
    expect(component.dropdownCtrl.value).toEqual({ id: 2, name: 'Item 2' });
    expect(component.initialValueLoaded.emit).toHaveBeenCalledWith(true);
    expect(component.searchDropdown).toHaveBeenCalled();
    expect(component.filterItems).toHaveBeenCalled();
  });

  it('should compare items correctly', () => {
    component.idOfItem = 'id';
    const item1 = { id: 1, name: 'Item 1' };
    const item2 = { id: 1, name: 'Item 1' };
    const item3 = { id: 2, name: 'Item 2' };

    expect(component.compareWith(item1, item2)).toBe(true);
    expect(component.compareWith(item1, item3)).toBe(false);
  });

  it('should clean up subscriptions on ngOnDestroy', () => {
    spyOn(component['_onDestroy'], 'next');
    spyOn(component['_onDestroy'], 'complete');

    component.ngOnDestroy();

    expect(component['_onDestroy'].next).toHaveBeenCalled();
    expect(component['_onDestroy'].complete).toHaveBeenCalled();
  });
});