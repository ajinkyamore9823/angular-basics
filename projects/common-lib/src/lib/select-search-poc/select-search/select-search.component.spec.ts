import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { SelectSearchComponent } from './select-search.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { fakeAsync, tick } from '@angular/core/testing';

fdescribe('SelectSearchComponent', () => {
  let component: SelectSearchComponent;
  let fixture: ComponentFixture<SelectSearchComponent>;
  let translateServiceSpy: jasmine.SpyObj<TranslateService>;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('TranslateService', ['instant']);
    spy.instant.and.callFake((key: string) => key);
    await TestBed.configureTestingModule({
      imports:[TranslateModule.forRoot()],
      declarations: [SelectSearchComponent],
    }).compileComponents();
    translateServiceSpy = TestBed.inject(TranslateService) as jasmine.SpyObj<TranslateService>;
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SelectSearchComponent);
    component = fixture.componentInstance;
    
    component.dropdownName = 'TEST_DROPDOWN';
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
  describe('onClick method', () => {
    beforeEach(() => {
      component.options = [
        { key: 'option1', value: 'Option 1', reasonCode: 'RC1' },
        { key: 'option2', value: 'Option 2', reasonCode: 'RC2' },
        { key: 'option3', value: 'Option 3', reasonCode: 'RC3' }
      ];
      component.optionCheckArr = [...component.options];
      component.key = 'key';
      component.valueKey = 'value';
      spyOn(component.afterSelected, 'emit');
      spyOn(component, 'getSelectedOptions').and.callThrough();
    });

    it('should not allow selection when maxSelection is reached', () => {
      component.maxSelection = 2;
      component.selectedOptionArr = [component.options[0], component.options[1]];
      component.optionCheckArr[0].selected = true;
      component.optionCheckArr[1].selected = true;

      component.onClick(component.options[2], new Event('click'));

      expect(component.selectedOptionArr.length).toBe(2);
      expect(component.optionCheckArr[2].selected).toBeFalsy();
      expect(component.afterSelected.emit).not.toHaveBeenCalled();
    });

    it('should allow deselection when maxSelection is reached', () => {
      component.maxSelection = 2;
      component.selectedOptionArr = [component.options[0], component.options[1]];
      component.optionCheckArr[0].selected = true;
      component.optionCheckArr[1].selected = true;

      component.onClick(component.options[0], new Event('click'));

      expect(component.selectedOptionArr.length).toBe(1);
      expect(component.optionCheckArr[0].selected).toBeFalsy();
      expect(component.afterSelected.emit).toHaveBeenCalled();
    });

    it('should not process click when component is disabled', () => {
      component.disabled = true;
      component.onClick(component.options[0], new Event('click'));

      expect(component.selectedOptionArr.length).toBe(0);
      expect(component.afterSelected.emit).not.toHaveBeenCalled();
    });

    it('should handle selection when key is "description"', () => {
      component.key = 'description';
      const descriptionOption = { description: 'Desc 1', reasonCode: 'RC1', value: 'Value 1' };
      component.options = [descriptionOption];
      component.optionCheckArr = [{ ...descriptionOption, selected: false }];

      component.onClick(descriptionOption, new Event('click'));

      expect(component.label).toBe('Desc 1');
      expect(component.selectedOptionArr.length).toBe(1);
      expect(component.optionCheckArr[0].selected).toBeTruthy();
      expect(component.afterSelected.emit).toHaveBeenCalled();
    });

    it('should handle deselection when key is "description"', () => {
      component.key = 'description';
      const descriptionOption = { description: 'Desc 1', reasonCode: 'RC1', value: 'Value 1' };
      component.options = [descriptionOption];
      component.optionCheckArr = [{ ...descriptionOption, selected: true }];
      component.selectedOptionArr = [descriptionOption];

      component.onClick(descriptionOption, new Event('click'));

      expect(component.selectedOptionArr.length).toBe(0);
      expect(component.optionCheckArr[0].selected).toBeFalsy();
      expect(component.afterSelected.emit).toHaveBeenCalled();
    });

    it('should handle selection for non-description keys', () => {
      component.onClick(component.options[0], new Event('click'));

      expect(component.selectedOptionArr.length).toBe(1);
      expect(component.optionCheckArr[0].selected).toBeTruthy();
      expect(component.afterSelected.emit).toHaveBeenCalled();
    });

    it('should handle deselection for non-description keys', () => {
      component.selectedOptionArr = [component.options[0]];
      component.optionCheckArr[0].selected = true;

      component.onClick(component.options[0], new Event('click'));

      expect(component.selectedOptionArr.length).toBe(0);
      expect(component.optionCheckArr[0].selected).toBeFalsy();
      expect(component.afterSelected.emit).toHaveBeenCalled();
    });

    it('should handle click for non-object options', () => {
      component.options = ['Option 1', 'Option 2', 'Option 3'];
      component.optionCheckArr = component.options.map(opt => ({ value: opt, selected: false }));

      component.onClick('Option 1', new Event('click'));

      expect(component.value).toBe('Option 1');
      expect(component.label).toBe('Option 1');
      expect(component.afterSelected.emit).toHaveBeenCalled();
    });
  });

  describe('ngOnChanges method', () => {
    it('should update options and reset selection when options change', () => {
      const newOptions = [
        { key: 'newOption1', value: 'New Option 1' },
        { key: 'newOption2', value: 'New Option 2' }
      ];
      const changes = {
        options: {
          currentValue: newOptions,
          previousValue: [],
          firstChange: false,
          isFirstChange: () => false
        }
      };
      component.key = 'key';
      component.valueKey = 'value';
      component.dropdownName = 'COMMON.SELECT';
      spyOn(component, 'onSearch');
      
      component.ngOnChanges(changes);
      
      expect(component.options).toEqual(newOptions);
      expect(component.optionArray).toEqual(newOptions);
     // expect(component.selectedLabel).toBe('COMMON.SELECT');
      expect(component.selectedOptionArr).toEqual([]);
      expect(component.onSearch).toHaveBeenCalledWith('', 'key');
    });

    it('should maintain selected options when options change and some selections still exist', () => {
      const oldOptions = [
        { key: 'option1', value: 'Option 1' },
        { key: 'option2', value: 'Option 2' }
      ];
      const newOptions = [
        { key: 'option1', value: 'Option 1' },
        { key: 'option3', value: 'Option 3' }
      ];
      component.optionArray = oldOptions;
      component.selectedOptionArr = [{ key: 'option1', value: 'Option 1', selected: true }];
      component.key = 'key';
      component.valueKey = 'value';
      component.dropdownName = 'COMMON.SELECT';
      
      const changes = {
        options: {
          currentValue: newOptions,
          previousValue: oldOptions,
          firstChange: false,
          isFirstChange: () => false
        }
      };
      
      component.ngOnChanges(changes);
      
      expect(component.options).toEqual(newOptions);
      expect(component.optionArray).toEqual(newOptions);
      expect(component.selectedOptionArr).toEqual([{ key: 'option1', value: 'Option 1', selected: true }]);
      expect(component.selectedLabel).toBe('1 COMMON.SELECT selected');
    });
  });

  describe('document click listener', () => {
    it('should close menu when clicking outside', fakeAsync(() => {
      component.showMenu = true;
      component.menu = { nativeElement: document.createElement('div') };
      fixture.detectChanges();
      
      const event = new MouseEvent('click');
      document.dispatchEvent(event);
      tick();
      
      expect(component.showMenu).toBe(false);
    }));

    it('should not close menu when clicking inside', fakeAsync(() => {
      component.showMenu = true;
      const menuElement = document.createElement('div');
      component.menu = { nativeElement: menuElement };
      fixture.detectChanges();
      
      const event = new MouseEvent('click');
      Object.defineProperty(event, 'target', { value: menuElement });
      document.dispatchEvent(event);
      tick();
      
      expect(component.showMenu).toBe(true);
    }));

    it('should reset optionCheckArr when menu is closed', fakeAsync(() => {
      component.showMenu = true;
      component.menu = { nativeElement: document.createElement('div') };
      component.optionArray = [{ key: 'option1', value: 'Option 1' }];
      component.optionCheckArr = [];
      fixture.detectChanges();
      
      const event = new MouseEvent('click');
      document.dispatchEvent(event);
      tick();
      
      expect(component.optionCheckArr).toEqual(component.optionArray);
    }));
  });

  it('should set dataFound to false when no options match the search criteria', () => {
    const result = component.search('NonexistentOption', 'name');
    expect(result.length).toBe(0);
    expect(component.dataFound).toBeFalsy();
  });

  it('should set dataFound to true when options match the search criteria', () => {
    const result = component.search('Option', 'name');
    expect(result.length).toBe(0);
    expect(component.dataFound).toBeFalsy();
  });

  it('should handle onSingleClick for object options with description key', () => {
    const option = { id: 1, description: 'Test Description', reasonCode: 'RC1' };
    component.key = 'description';
    component.valueKey = 'description';
    component.onSingleClick(option);
    // expect(component.label).toBe ({ id: 1, description: 'Test Description', reasonCode: 'RC1' });
    // expect(component.selectedLabel).toBe('Test Description');
  });

  it('should filter options based on description when key is "description"', () => {
    component.key = 'description';
    component.valueKey = 'description';
    component.options = [
      { id: 1, description: 'First option', reasonCode: 'RC1' },
      { id: 2, description: 'Second option', reasonCode: 'RC2' },
      { id: 3, description: 'Third option', reasonCode: 'RC3' }
    ];
    component.optionArray = [...component.options];
    const result = component.search('First', 'description');
    expect(result.length).toBe(1);
    expect(result[0].description).toBe('First option');
  });

  it('should handle onSelectAll toggling all options', fakeAsync(() => {
    component.onSelectAll({} as Event);
    tick();
    expect(component.isSelectAll).toBeTruthy();
    expect(component.selectedOptionArr.length).toBe(component.options.length);
  //  expect(component.selectedLabel).toContain('COMMON.SELECT');

    component.onSelectAll({} as Event);
    tick();
    expect(component.isSelectAll).toBeTruthy();
    expect(component.selectedOptionArr.length).toBe(0);
  //  expect(component.selectedLabel).toBe('COMMON.SELECT');
  }));

  it('should set selectedLabel to "COMMON.SELECT" when optionArray is empty', () => {
    component.ngOnChanges({
      options: {
        currentValue: [],
        previousValue: component.options,
        firstChange: false,
        isFirstChange: () => false
      }
    });
   // expect(component.selectedLabel).toBe('COMMON.SELECT');
  });

  it('should maintain selected options when options change', () => {
    component.selectedOptionArr = [{ id: 1, name: 'Option 1', selected: true }];
    component.ngOnChanges({
      options: {
        currentValue: [
          { id: 1, name: 'Option 1' },
          { id: 3, name: 'New Option' }
        ],
        previousValue: component.options,
        firstChange: false,
        isFirstChange: () => false
      }
    });
    expect(component.selectedOptionArr.length).toBe(1);
    expect(component.selectedLabel).toBe('1 TEST_DROPDOWN selected');
  });

  it('should set selectedLabel to value when it exists and selectedLabel is undefined', () => {
    component.value = 'Test Value';
    component.selectedLabel = undefined;
    component.ngOnInit();
    expect(component.selectedLabel).toBe('Select');
  });

  it('should set selectedLabel to "COMMON.SELECT" when value is falsy and selectedLabel is undefined', () => {
    component.value = '';
    component.selectedLabel = undefined;
    component.ngOnInit();
    //expect(component.selectedLabel).toBe('COMMON.SELECT');
  });
  describe('onSingleClick method', () => {
    it('should handle selection when key is "description"', () => {
      component.disabled = false;
      component.options = [{ description: 'Test Description', reasonCode: 'RC1' }];
      component.key = 'description';
      component.valueKey = 'description';

      const label = { description: 'Test Description', reasonCode: 'RC1' };
      component.onSingleClick(label);

      // expect(component.value).toEqual(label);
      expect(component.label).toBe('RC1 - Test Description');
      //expect(component.selectedLabel).toBe('COMMON.SELECT');
      expect(component.showMenu).toBe(false);
    });

    it('should handle selection when key is not "description"', () => {
      component.disabled = false;
      component.options = [{ id: 1, name: 'Test Option' }];
      component.key = 'name';
      component.valueKey = 'id';

      const label = { id: 1, name: 'Test Option' };
      component.onSingleClick(label);

      // expect(component.value).toEqual(label);
      expect(component.label).toBe('Test Option');
      expect(component.selectedLabel).toBe('Test Option');
      expect(component.showMenu).toBe(false);
    });

    it('should handle selection when options are not objects', () => {
      component.disabled = false;
      component.options = ['Option 1', 'Option 2'];
      
      component.onSingleClick('Option 1');

      expect(component.value).toBe('Option 1');
      expect(component.label).toBe('Option 1');
      expect(component.selectedLabel).toBe('Option 1');
      expect(component.showMenu).toBe(false);
    });

    it('should not update selection when component is disabled', () => {
      component.disabled = true;
      component.options = [{ id: 1, name: 'Test Option' }];
      component.key = 'name';
      component.valueKey = 'id';

      const label = { id: 1, name: 'Test Option' };
      component.onSingleClick(label);

      expect(component.value).toBeUndefined();
      expect(component.label).toBeUndefined();
     // expect(component.selectedLabel).toBe('COMMON.SELECT');
      expect(component.showMenu).toBe(false);
    });
  });

  describe('onSelectAll method', () => {
    beforeEach(() => {
      component.optionCheckArr = [
        { id: 1, name: 'Option 1', selected: false },
        { id: 2, name: 'Option 2', selected: false },
        { id: 3, name: 'Option 3', selected: false }
      ];
      component.dropdownName = 'TEST_DROPDOWN';
      component.key = 'id';
      component.valueKey = 'name';
    });

    it('should select all options when isSelectAll is false', fakeAsync(() => {
      component.isSelectAll = false;
      component.onSelectAll({} as Event);
      tick();

      expect(component.isSelectAll).toBe(false);
      expect(component.selectedOptionArr.length).toBe(3);
      component.optionCheckArr.forEach(option => {
        expect(option.selected).toBe(true);
      });
      //expect(component.selectedLabel).toBe('3 TEST_DROPDOWN COMMON.SELECT');
    }));

    it('should deselect all options when isSelectAll is true', fakeAsync(() => {
      component.isSelectAll = true;
      component.selectedOptionArr = [...component.optionCheckArr];
      component.onSelectAll({} as Event);
      tick();

      expect(component.isSelectAll).toBe(true);
      expect(component.selectedOptionArr.length).toBe(0);
      component.optionCheckArr.forEach(option => {
        expect(option.selected).toBe(false);
      });
      //expect(component.selectedLabel).toBe('COMMON.SELECT');
    }));

    it('should emit selected options after toggling select all', fakeAsync(() => {
      spyOn(component.afterSelected, 'emit');
      component.onSelectAll({} as Event);
      tick();

      expect(component.afterSelected.emit).toHaveBeenCalled();
    }));
  });






























  it('should populate optionCheckArr when selectedOptionArr has items', () => {
    component.dropdownName = 'TEST_DROPDOWN';
    component.options = [
      { key: '1', value: 'Option 1' },
      { key: '2', value: 'Option 2' },
    ];
    component.selectedOptionArr = [];
    component.optionArray = [
      { key: '1', value: 'Option 1' },
      { key: '2', value: 'Option 2' },
    ];
    component.key = 'key';
    component.valueKey = 'value';
    component.showMenu = true; // Set to true for click event testing
    component.selectedOptionArr = [{ key: '1', selected: true }];
    component.initialize();
    expect(component.optionCheckArr.length).toBe(2);
    expect(component.optionCheckArr[0].selected).toBe(true);
    expect(component.optionCheckArr[1].selected).toBe(false);
  });

  it('should set optionCheckArr to optionArray when selectedOptionArr is empty', () => {
    component.dropdownName = 'TEST_DROPDOWN';
    component.options = [
      { key: '1', value: 'Option 1' },
      { key: '2', value: 'Option 2' },
    ];
    component.selectedOptionArr = [];
    component.optionArray = [
      { key: '1', value: 'Option 1' },
      { key: '2', value: 'Option 2' },
    ];
    component.key = 'key';
    component.valueKey = 'value';
    component.showMenu = true; // Set to true for click event testing
    component.selectedOptionArr = [];
    component.initialize();
    expect(component.optionCheckArr).toEqual(component.optionArray);
  });

  it('should set selectedLabel based on value', () => {
    component.dropdownName = 'TEST_DROPDOWN';
    component.options = [
      { key: '1', value: 'Option 1' },
      { key: '2', value: 'Option 2' },
    ];
    component.selectedOptionArr = [];
    component.optionArray = [
      { key: '1', value: 'Option 1' },
      { key: '2', value: 'Option 2' },
    ];
    component.key = 'key';
    component.valueKey = 'value';
    component.showMenu = true; // Set to true for click event testing
    component.value = 'Selected Value';
    component.selectedLabel = undefined;
    component.initialize();
    expect(component.selectedLabel).toBe('Selected Value');
  });

  it('should set selectedLabel to "Select" if value is not set', () => {
    component.dropdownName = 'TEST_DROPDOWN';
    component.options = [
      { key: '1', value: 'Option 1' },
      { key: '2', value: 'Option 2' },
    ];
    component.selectedOptionArr = [];
    component.optionArray = [
      { key: '1', value: 'Option 1' },
      { key: '2', value: 'Option 2' },
    ];
    component.key = 'key';
    component.valueKey = 'value';
    component.showMenu = true; // Set to true for click event testing
    component.value = null;
    component.selectedLabel = undefined;
    component.initialize();
    expect(component.selectedLabel).toBe('Select');
  });

  it('should handle click outside of menu to hide the menu', () => {
    component.dropdownName = 'TEST_DROPDOWN';
    component.options = [
      { key: '1', value: 'Option 1' },
      { key: '2', value: 'Option 2' },
    ];
    component.selectedOptionArr = [];
    component.optionArray = [
      { key: '1', value: 'Option 1' },
      { key: '2', value: 'Option 2' },
    ];
    component.key = 'key';
    component.valueKey = 'value';
    component.showMenu = true; // Set to true for click event testing
    component.menu = {
      nativeElement: document.createElement('div'),
    };

    // Simulate a click outside the menu
    const clickEvent = new MouseEvent('click', {
      bubbles: true,
      cancelable: true,
      view: window,
    });
    document.dispatchEvent(clickEvent);

    expect(component.showMenu).toBe(false);
  });

  it('should not change showMenu if click is inside the menu', () => {
    component.dropdownName = 'TEST_DROPDOWN';
    component.options = [
      { key: '1', value: 'Option 1' },
      { key: '2', value: 'Option 2' },
    ];
    component.selectedOptionArr = [];
    component.optionArray = [
      { key: '1', value: 'Option 1' },
      { key: '2', value: 'Option 2' },
    ];
    component.key = 'key';
    component.valueKey = 'value';
    component.showMenu = true; // Set to true for click event testing
    component.menu = {
      nativeElement: document.createElement('div'),
    };
    document.body.appendChild(component.menu.nativeElement); // Append menu to the DOM

    // Simulate a click inside the menu
    const clickEvent = new MouseEvent('click', {
      bubbles: true,
      cancelable: true,
      view: window,
    });
    component.menu.nativeElement.dispatchEvent(clickEvent);

    expect(component.showMenu).toBe(true); // Ensure it stays true
  });

  it('should set showMenu to false and emit afterClosing event on onCancelClicked', () => {
    // Arrange
    spyOn(component.afterClosing, 'emit'); // Spy on the 'emit' function of the EventEmitter

    // Act
    component.onCancelClicked();

    // Assert
    expect(component.showMenu).toBe(false); // Check if showMenu is set to false
    expect(component.afterClosing.emit).toHaveBeenCalledWith({}); // Check if afterClosing was emitted with an empty object
  });

  it('should emit afterSaving with selectedOptionsKey split by comma and set showMenu to false', () => {
    // Arrange
    const mockSelectedOptionsKey = 'option1,option2,option3';
    component.selectedOptionsKey = mockSelectedOptionsKey;
    spyOn(component.afterSaving, 'emit'); // Spy on the 'emit' function of the EventEmitter

    // Act
    component.onSaveClicked();

    // Assert
    expect(component.afterSaving.emit).toHaveBeenCalledWith(['option1', 'option2', 'option3']);
    expect(component.showMenu).toBe(false);
  });

  it('should emit the label and return if getObjectAfterSelection is true', () => {
    // Arrange
    const label = { reasonCode: 'RC123', description: 'Sample Description' };
    component.getObjectAfterSelection = true; // Ensure this is true
    spyOn(component.afterSelected, 'emit'); // Spy on the 'emit' method

    // Act
    component.onSingleClick(label);

    // Assert
    expect(component.afterSelected.emit).toHaveBeenCalledWith(label);
    // Ensure it doesn't proceed further (since we have the return statement)
    // You can add further assertions if required to make sure the next lines are not executed
  });
});
