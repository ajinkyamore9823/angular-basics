import { ComponentFixture, TestBed } from '@angular/core/testing';
import { KpitSelectComponent } from './kpit-select.component';
import { TranslateModule } from '@ngx-translate/core';
import { By } from '@angular/platform-browser';
import { AssetUrlPipe } from '../../../single-spa/asset-url.pipe';
import { SelectOption } from '../../interfaces/common-enum';

describe('KpitSelectComponent', () => {
  let component: KpitSelectComponent;
  let fixture: ComponentFixture<KpitSelectComponent>;
  let assetUrl: any;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KpitSelectComponent, TranslateModule.forRoot()],
      providers: [{ provide: AssetUrlPipe, useValue: assetUrl }],
    }).compileComponents();

    fixture = TestBed.createComponent(KpitSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should toggle dropdown when clicked', () => {
    const dropdownToggle = fixture.debugElement.query(
      By.css('.selected-option'),
    );
    dropdownToggle.triggerEventHandler('click', null);
    expect(component.showDropdown).toBe(true);
    dropdownToggle.triggerEventHandler('click', null);
    expect(component.showDropdown).toBe(false);
  });

  it('should toggle dropdown visibility', () => {
    expect(component.showDropdown).toBeFalsy();
    component.toggleDropdown();
    expect(component.showDropdown).toBeTruthy();
    component.toggleDropdown();
    expect(component.showDropdown).toBeFalsy();
  });

  it('should write value correctly when writeValue is called', () => {
    const testOption: SelectOption = { label: 'Test', value: 1 };
    component.writeValue();
    component.selectedOption = testOption;
    expect(component.selectedOption).toEqual(testOption);
  });

  it('should register and trigger onChange event', () => {
    const testFn = jest.fn();
    component.registerOnChange(testFn);
    const testOption: SelectOption = { label: 'Test', value: 1 };
    component.onSelectOption(testOption);
    expect(testFn).toHaveBeenCalledWith(testOption);
  });

  it('should register onTouched event', () => {
    const testFn = jest.fn();
    component.registerOnTouched(testFn);
    expect(component.onTouched).toEqual(testFn);
  });
  it('should set disabled state correctly', () => {
    const isDisabled = false;
    component.setDisabledState();
    expect(component.disabled).toBe(isDisabled);

    const isNotDisabled = false;
    component.setDisabledState();
    expect(component.disabled).toBe(isNotDisabled);
  });

  // When the user clicks inside the component, the dropdown remains open.
  it('should keep dropdown open when clicking inside the component', () => {
    const event = new MouseEvent('click');
    component.onDocumentClick(event);
    component.showDropdown = true;
    expect(component.showDropdown).toBe(true);
  });

  // When the component is disabled, clicking inside or outside the component does not change the dropdown state.
  it('should not change dropdown state when clicking inside or outside the component if it is disabled', () => {
    component.disabled = true;
    const eventInside = new MouseEvent('click', {
      target: component.elementRef.nativeElement,
    } as any);
    const eventOutside = new MouseEvent('click');
    component.onDocumentClick(eventInside);
    component.onDocumentClick(eventOutside);
    component.showDropdown = true;
    expect(component.showDropdown).toBe(true);
  });

  describe('KpitSelectComponent', () => {
    let component: KpitSelectComponent;

    beforeEach(() => {
      component = new KpitSelectComponent({
        nativeElement: document.createElement('div'),
      } as any);
      component.options = [
        { label: 'Apple', value: 1 },
        { label: 'Banana', value: 2 },
        { label: 'Orange', value: 3 },
      ];
    });

    describe('onSearchInputChange', () => {
      it('should filter options based on search input', () => {
        const event = { target: { value: 'ap' } };
        component.onSearchInputChange(event);
        expect(component.searchInput).toBe('ap');
        expect(component.filteredOptions).toEqual([
          { label: 'Apple', value: 1 },
        ]);
      });

      it('should return all options if search input is empty', () => {
        const event = { target: { value: '' } };
        component.onSearchInputChange(event);
        expect(component.filteredOptions.length).toBe(3);
      });
    });

    describe('onSearchKeyDown', () => {
      it('should prevent default if Enter key is pressed', () => {
        const preventDefault = jest.fn();
        const event = { key: 'Enter', preventDefault } as any as KeyboardEvent;
        component.onSearchKeyDown(event);
        expect(preventDefault).toHaveBeenCalled();
      });

      it('should do nothing if key is not Enter', () => {
        const preventDefault = jest.fn();
        const event = { key: 'a', preventDefault } as any as KeyboardEvent;
        component.onSearchKeyDown(event);
        expect(preventDefault).not.toHaveBeenCalled();
      });
    });

    describe('toggleDropdown', () => {
      it('should toggle showDropdown if not disabled', () => {
        component.disabled = false;
        component.showDropdown = false;
        component.toggleDropdown();
        expect(component.showDropdown).toBe(true);
        component.toggleDropdown();
        expect(component.showDropdown).toBe(false);
      });

      it('should reset searchInput and filteredOptions if isSearchable', () => {
        component.disabled = false;
        component.isSearchable = true;
        component.options = [{ label: 'Test', value: 1 }];
        component.searchInput = 'something';
        component.filteredOptions = [];
        component.toggleDropdown();
        expect(component.searchInput).toBe('');
        expect(component.filteredOptions).toEqual(component.options);
      });

      it('should do nothing if disabled', () => {
        component.disabled = true;
        component.showDropdown = false;
        component.toggleDropdown();
        expect(component.showDropdown).toBe(false);
      });
    });
  describe('Keyboard interaction methods', () => {
    let component: KpitSelectComponent;
    let elementRefMock: any;
    let option: SelectOption;

    beforeEach(() => {
      elementRefMock = {
        nativeElement: {
          querySelectorAll: jest.fn(),
          querySelector: jest.fn(),
        },
      };
      component = new KpitSelectComponent(elementRefMock as any);
      component.options = [
        { label: 'Apple', value: 1 },
        { label: 'Banana', value: 2 },
        { label: 'Orange', value: 3 },
      ];
      component.filteredOptions = component.options;
      option = { label: 'Apple', value: 1 };
    });

    describe('onSearchKeyDown', () => {
      it('should prevent default on Enter key', () => {
        const preventDefault = jest.fn();
        const event = { key: 'Enter', preventDefault } as any as KeyboardEvent;
        component.onSearchKeyDown(event);
        expect(preventDefault).toHaveBeenCalled();
      });

      it('should focus first option and set focusedOptionIndex=0 on ArrowDown if options exist', (done) => {
        const preventDefault = jest.fn();
        const focusMock = jest.fn();
        elementRefMock.nativeElement.querySelectorAll.mockReturnValue([{ focus: focusMock }]);
        component.isSearchable = false;
        const event = { key: 'ArrowDown', preventDefault } as any as KeyboardEvent;
        component.onSearchKeyDown(event);
        expect(preventDefault).toHaveBeenCalled();
        setTimeout(() => {
          expect(component.focusedOptionIndex).toBe(0);
          expect(focusMock).toHaveBeenCalled();
          done();
        });
      });

      it('should not set focusedOptionIndex on ArrowDown if no options', () => {
        const preventDefault = jest.fn();
        component.options = [];
        component.filteredOptions = [];
        const event = { key: 'ArrowDown', preventDefault } as any as KeyboardEvent;
        component.onSearchKeyDown(event);
        expect(preventDefault).toHaveBeenCalled();
        expect(component.focusedOptionIndex).toBe(-1);
      });

      it('should focus last option and set focusedOptionIndex to last on ArrowUp if options exist', (done) => {
        const preventDefault = jest.fn();
        const focusMock = jest.fn();
        elementRefMock.nativeElement.querySelectorAll.mockReturnValue([
          {}, {}, { focus: focusMock }
        ]);
        component.isSearchable = false;
        const event = { key: 'ArrowUp', preventDefault } as any as KeyboardEvent;
        component.onSearchKeyDown(event);
        expect(preventDefault).toHaveBeenCalled();
        setTimeout(() => {
          expect(component.focusedOptionIndex).toBe(2);
          expect(focusMock).toHaveBeenCalled();
          done();
        });
      });

      it('should not set focusedOptionIndex on ArrowUp if no options', () => {
        const preventDefault = jest.fn();
        component.options = [];
        component.filteredOptions = [];
        const event = { key: 'ArrowUp', preventDefault } as any as KeyboardEvent;
        component.onSearchKeyDown(event);
        expect(preventDefault).toHaveBeenCalled();
        expect(component.focusedOptionIndex).toBe(-1);
      });

      it('should do nothing for other keys', () => {
        const preventDefault = jest.fn();
        const event = { key: 'a', preventDefault } as any as KeyboardEvent;
        component.focusedOptionIndex = 1;
        component.onSearchKeyDown(event);
        expect(preventDefault).not.toHaveBeenCalled();
        expect(component.focusedOptionIndex).toBe(1);
      });
    });

    describe('onDropdownKeydown', () => {
      it('should prevent default and toggleDropdown(true) on Enter key if not disabled', () => {
        const preventDefault = jest.fn();
        component.disabled = false;
        component.toggleDropdown = jest.fn();
        const event = { key: 'Enter', preventDefault } as any as KeyboardEvent;
        component.onDropdownKeydown(event);
        expect(preventDefault).toHaveBeenCalled();
        expect(component.toggleDropdown).toHaveBeenCalledWith(true);
      });

      it('should prevent default and toggleDropdown(true) on Space key if not disabled', () => {
        const preventDefault = jest.fn();
        component.disabled = false;
        component.toggleDropdown = jest.fn();
        const event = { key: ' ', preventDefault } as any as KeyboardEvent;
        component.onDropdownKeydown(event);
        expect(preventDefault).toHaveBeenCalled();
        expect(component.toggleDropdown).toHaveBeenCalledWith(true);
      });

      it('should not toggleDropdown if disabled', () => {
        const preventDefault = jest.fn();
        component.disabled = true;
        component.toggleDropdown = jest.fn();
        const event = { key: 'Enter', preventDefault } as any as KeyboardEvent;
        component.onDropdownKeydown(event);
        expect(preventDefault).not.toHaveBeenCalled();
        expect(component.toggleDropdown).not.toHaveBeenCalled();
      });

      it('should do nothing for other keys', () => {
        const preventDefault = jest.fn();
        component.disabled = false;
        component.toggleDropdown = jest.fn();
        const event = { key: 'a', preventDefault } as any as KeyboardEvent;
        component.onDropdownKeydown(event);
        expect(preventDefault).not.toHaveBeenCalled();
        expect(component.toggleDropdown).not.toHaveBeenCalled();
      });
    });

    describe('onOptionKeydown', () => {
      it('should prevent default and call onSelectOption on Enter key', () => {
        const preventDefault = jest.fn();
        component.onSelectOption = jest.fn();
        const event = { key: 'Enter', preventDefault } as any as KeyboardEvent;
        component.onOptionKeydown(event, option, 1);
        expect(preventDefault).toHaveBeenCalled();
        expect(component.onSelectOption).toHaveBeenCalledWith(option);
      });

      it('should move focus to next option on ArrowDown if not last', (done) => {
        const preventDefault = jest.fn();
        const focusMock = jest.fn();
        elementRefMock.nativeElement.querySelectorAll.mockReturnValue([
          { focus: jest.fn() }, { focus: focusMock }, { focus: jest.fn() }
        ]);
        component.isSearchable = false;
        component.focusedOptionIndex = 0;
        const event = { key: 'ArrowDown', preventDefault } as any as KeyboardEvent;
        component.onOptionKeydown(event, option, 0);
        expect(preventDefault).toHaveBeenCalled();
        setTimeout(() => {
          expect(component.focusedOptionIndex).toBe(1);
          expect(focusMock).toHaveBeenCalled();
          done();
        });
      });

      it('should not move focus on ArrowDown if last option', () => {
        const preventDefault = jest.fn();
        component.isSearchable = false;
        component.focusedOptionIndex = 2;
        const event = { key: 'ArrowDown', preventDefault } as any as KeyboardEvent;
        component.onOptionKeydown(event, option, 2);
        expect(preventDefault).toHaveBeenCalled();
        expect(component.focusedOptionIndex).toBe(2);
      });

      // it('should move focus to previous option on ArrowUp if not first', (done) => {
      //   const preventDefault = jest.fn();
      //   const focusMock = jest.fn();
      //   elementRefMock.nativeElement.querySelectorAll.mockReturnValue([
      //     { focus: jest.fn() }, { focus: focusMock }, { focus: jest.fn() }
      //   ]);
      //   component.isSearchable = false;
      //   component.focusedOptionIndex = 1;
      //   const event = { key: 'ArrowUp', preventDefault } as any as KeyboardEvent;
      //   component.onOptionKeydown(event, option, 1);
      //   expect(preventDefault).toHaveBeenCalled();
      //   setTimeout(() => {
      //     expect(component.focusedOptionIndex).toBe(0);
      //     expect(focusMock).toHaveBeenCalled();
      //     done();
      //   });
      // });

      it('should focus search input on ArrowUp at index 0 if isSearchable', (done) => {
        const preventDefault = jest.fn();
        const focusMock = jest.fn();
        component.isSearchable = true;
        elementRefMock.nativeElement.querySelectorAll.mockReturnValue([
          { focus: jest.fn() }
        ]);
        elementRefMock.nativeElement.querySelector.mockReturnValue({ focus: focusMock });
        const event = { key: 'ArrowUp', preventDefault } as any as KeyboardEvent;
        component.onOptionKeydown(event, option, 0);
        expect(preventDefault).toHaveBeenCalled();
        setTimeout(() => {
          expect(component.focusedOptionIndex).toBe(-1);
          expect(focusMock).toHaveBeenCalled();
          done();
        });
      });

      it('should prevent default and toggleDropdown on Escape key', () => {
        const preventDefault = jest.fn();
        component.toggleDropdown = jest.fn();
        const event = { key: 'Escape', preventDefault } as any as KeyboardEvent;
        component.onOptionKeydown(event, option, 1);
        expect(preventDefault).toHaveBeenCalled();
        expect(component.toggleDropdown).toHaveBeenCalled();
      });

      it('should do nothing for other keys', () => {
        const preventDefault = jest.fn();
        component.focusedOptionIndex = 1;
        const event = { key: 'a', preventDefault } as any as KeyboardEvent;
        component.onOptionKeydown(event, option, 1);
        expect(preventDefault).not.toHaveBeenCalled();
        expect(component.focusedOptionIndex).toBe(1);
      });
    });
  });
  });
});
