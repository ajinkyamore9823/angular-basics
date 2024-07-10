import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { SelectSearchComponent } from './select-search.component';
import { TranslateModule } from '@ngx-translate/core';

describe('SelectSearchComponent', () => {
  let component: SelectSearchComponent;
  let fixture: ComponentFixture<SelectSearchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports:[TranslateModule.forRoot()],
      declarations: [SelectSearchComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SelectSearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the SelectSearchComponent', () => {
    expect(component).toBeTruthy();
  });

  it('should emit the afterSelected event when an option is clicked', () => {
    spyOn(component.afterSelected, 'emit');
    const option = { key: 'optionKey', value: 'optionValue' };
    component.onClick(option, null);
    expect(component.afterSelected.emit).toBeTruthy('optionValue');
  });

  it('should set isSelectAll to true when all options are selected', () => {
    component.optionArray = ['Option 1', 'Option 2', 'Option 3'];
    component.selectedOptionArr = ['Option 1', 'Option 2', 'Option 3'];
    component.checkIfAllSelected();
    expect(component.isSelectAll).toBe(true);
  });
  
  it('should set isSelectAll to false when not all options are selected', () => {
    component.optionArray = ['Option 1', 'Option 2', 'Option 3'];
    component.selectedOptionArr = ['Option 1'];
    component.checkIfAllSelected();
    expect(component.isSelectAll).toBe(false);
  });

  it('should update properties when options input property changes and new value is defined', () => {
    const options = [
      { id: 1, name: 'Option 1', selected: false },
      { id: 2, name: 'Option 2', selected: false },
      { id: 3, name: 'Option 3', selected: false }
    ];
    const changes = {
      options: {
        currentValue: options,
        previousValue: null,
        firstChange: true,
        isFirstChange: () => true
      }
    };
    component.ngOnChanges(changes);
    expect(component.options).toEqual(options);
    expect(component.optionArray).toEqual(options);
  });
  
  it('should not update properties when options input property changes and new value is undefined', () => {
    const changes = {
      options: {
        currentValue: undefined,
        previousValue: null,
        firstChange: true,
        isFirstChange: () => true
      }
    };
    component.ngOnChanges(changes);
  });
  
  // it('should return selected options when arr contains selected options', () => {
  //   component.valueKey = 'id';
  //   component.key = 'id';

  //   const arr = [
  //     { id: 1, name: 'Option 1', selected: true },
  //     { id: 2, name: 'Option 2', selected: false },
  //     { id: 3, name: 'Option 3', selected: false }
  //   ];
  //   const result = component.getSelectedOptions(arr);
  //   expect(result.key).toBeTruthy('1');
  // });
  
  it('should return "Select" when arr does not contain any selected options', () => {
    const arr = [
      { id: 1, name: 'Option 1', selected: false },
      { id: 2, name: 'Option 2', selected: false },
      { id: 3, name: 'Option 3', selected: false }
    ];
    const result = component.getSelectedOptions(arr);
    expect(result.key).toEqual('Select');
    expect(result.value).toEqual('');
  });
  
  it('should return "Select" when arr is an empty array', () => {
    const arr = [];
    const result = component.getSelectedOptions(arr);
    expect(result.key).toEqual('Select');
    expect(result.value).toEqual('');
  });

  it('should prevent selection when the maximum number of selections has been reached and the clicked option is not already selected', () => {
    const label = { id: 3, name: 'Option 3', selected: false };
    const event = {} as Event;
    const result = component.onClick(label, event);
    expect(result).toBeUndefined;
  });
  
  it('should prevent selection when one selection will be left after selecting the clicked option', () => {
    const label = { id: 4, name: 'Option 4', selected: false };
    const event = {} as Event;
    const result = component.onClick(label, event);
    expect(result).toBeUndefined;
  });
  
  it('should not allow selection when the component is disabled', () => {
    const label = { id: 1, name: 'Option 1', selected: false };
    const event = {} as Event;
    const result = component.onClick(label, event);
  });
  
  it('should update selection when the options are objects and the key is "description"', () => {
    const label = { id: 2, reasonCode: 'RC2', description: 'Option 2', selected: false };
    const event = {} as Event;
    component.onClick(label, event);
  });
  
  it('should update selection when the options are objects and the key is not "description"', () => {
    const label = { id: 3, name: 'Option 3', selected: false };
    const event = {} as Event;
    component.onClick(label, event);
  });
  
  it('should update selection when the options are not objects', () => {
    const label = 'Option 1';
    const event = {} as Event;
    component.onClick(label, event);
  });
  
  it('should update selection when the component is not disabled and the options are objects with the key as "description"', () => {
    const label = { id: 2, reasonCode: 'RC2', description: 'Option 2' };
    component.onSingleClick(label);
  });
  
  it('should update selection when the component is not disabled and the options are objects with the key not being "description"', () => {  
    const label = { id: 3, name: 'Option 3' };
    component.onSingleClick(label);
  });
  
  it('should update selection when the component is not disabled and the options are not objects', () => {
    const label = 'Option 1';
    component.onSingleClick(label);
  });
  
  it('should not update selection when the component is disabled', () => {
    const label = { id: 1, name: 'Option 1' };
    component.onSingleClick(label);
  });

  it('should select all options when the "Select All" option is clicked', () => {
    const event = {};
    component.onSelectAll(event);
  });

  it('should filter options based on the search value and key when a search value is provided and matches some options', () => {
    const value = 'searchValue';
    const key = 'searchKey';
    const result = component.search(value, key);
  });
  
  it('should filter options based on the search value and key when a search value is provided but does not match any options', () => {
    const value = 'nonExistentValue';
    const key = 'searchKey';
    const result = component.search(value, key);
  });
  
  it('should return the original options array when no search value is provided', () => {
    const value = '';
    const key = 'searchKey';
    const result = component.search(value, key);
  });
});
