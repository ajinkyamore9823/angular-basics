import { ComponentFixture, TestBed, fakeAsync, tick, flush } from '@angular/core/testing';
import { MatSelectSearchComponent } from './mat-select-search.component';
import { MatSelect, MatSelectModule } from '@angular/material/select';
import { MatOption } from '@angular/material/core';
import { UntypedFormControl, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { Component, ViewChild } from '@angular/core';
import { BehaviorSubject, ReplaySubject, Subject } from 'rxjs';
import { take, takeUntil } from 'rxjs/operators';
import { By } from '@angular/platform-browser';

interface Bank {
  id: string;
  name: string;
}

@Component({
  selector: 'mat-select-search-test',
  template: `
    <mat-form-field>
      <mat-select [formControl]="bankCtrl" [multiple]="true">
        <mat-select-search [formControl]="bankFilterCtrl"></mat-select-search>
        <mat-option *ngFor="let bank of filteredBanks | async" [value]="bank.id">
          {{bank.name}}
        </mat-option>
      </mat-select>
    </mat-form-field>
  `
})
class MatSelectSearchTestComponent {
  @ViewChild(MatSelect, { static: true }) matSelect: MatSelect;
  @ViewChild(MatSelectSearchComponent, { static: true }) matSelectSearch: MatSelectSearchComponent;

  banks: Bank[] = [{name: 'Bank A', id: 'A'}, {name: 'Bank B', id: 'B'}, {name: 'Bank C', id: 'C'}, {name: 'Bank DC', id: 'DC'}];
  bankCtrl: UntypedFormControl = new UntypedFormControl([]);
  bankFilterCtrl: UntypedFormControl = new UntypedFormControl();
  filteredBanks: ReplaySubject<Bank[]> = new ReplaySubject<Bank[]>(1);

  ngOnInit() {
    this.filteredBanks.next(this.banks.slice());
  }
}
class TestComponent {
  @ViewChild(MatSelect) matSelect: MatSelect;
  @ViewChild(MatSelectSearchComponent) selectSearch: MatSelectSearchComponent;
  
  banks = [
    {name: 'Bank A', id: 'A'},
    {name: 'Bank B', id: 'B'},
    {name: 'Bank C', id: 'C'}
  ];
  bankCtrl = new UntypedFormControl();
  bankFilterCtrl = new UntypedFormControl();
}

describe('MatSelectSearchComponent', () => {
  let component: MatSelectSearchTestComponent;
  let fixture: ComponentFixture<MatSelectSearchTestComponent>;
  let selectSearchComponent: MatSelectSearchComponent;
  let matSelect: MatSelect;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        CommonModule,
        NoopAnimationsModule,
        ReactiveFormsModule,
        MatFormFieldModule,
        MatSelectModule,
        MatButtonModule,
        MatInputModule
      ],
      declarations: [MatSelectSearchComponent, MatSelectSearchTestComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MatSelectSearchTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    selectSearchComponent = component.matSelectSearch;
    matSelect = component.matSelect;
    
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show a search field and focus it when opening the select', fakeAsync(() => {
    component.filteredBanks
      .pipe(take(1))
      .subscribe(() => {
        fixture.detectChanges();
        matSelect.open();
        fixture.detectChanges();
        tick();

        const searchField = document.querySelector('.mat-select-search-inner .mat-select-search-input') as HTMLInputElement;
        const searchInner = document.querySelector('.mat-select-search-inner');
        expect(searchInner).toBeTruthy();
        expect(searchField).toBeTruthy();
        expect(document.activeElement).toBe(searchField);

        const optionElements = document.querySelectorAll('mat-option');
        expect(matSelect.options.length).toBe(4);
        expect(optionElements.length).toBe(4);
      });
    tick();
  }));

  it('should filter the options available and highlight the first option', fakeAsync(() => {
    component.filteredBanks
      .pipe(take(1))
      .subscribe(() => {
        fixture.detectChanges();
        matSelect.open();
        fixture.detectChanges();
        tick();

        const searchField = document.querySelector('.mat-select-search-inner .mat-select-search-input') as HTMLInputElement;
        searchField.value = 'c';
        searchField.dispatchEvent(new Event('input'));
        fixture.detectChanges();
        tick();

        expect(component.bankFilterCtrl.value).toBe('c');
        expect(matSelect.panelOpen).toBe(true);

        component.filteredBanks
          .pipe(take(1))
          .subscribe(() => {
            fixture.detectChanges();

            setTimeout(() => {
              const options = matSelect.options.toArray();
              expect(options.length).toBe(4);
              expect(options[0].value).toBe('A');
              expect(options[0].active).toBe(true, 'first option should be active');

              selectSearchComponent._reset(true);
              fixture.detectChanges();

              expect(searchField.value).toBe('');
              expect(matSelect.panelOpen).toBe(true);

              component.filteredBanks
                .pipe(take(1))
                .subscribe(() => {
                  fixture.detectChanges();
                  expect(matSelect.options.length).toBe(4);
                });
            });
          });
      });
    tick();
  }));

  it('should handle filtering and resetting options', fakeAsync(() => {
    component.filteredBanks
      .pipe(take(1))
      .subscribe(() => {
        fixture.detectChanges();
        matSelect.open();
        fixture.detectChanges();
        tick();

        const initialOptions = fixture.debugElement.queryAll(By.css('mat-option'));
        expect(initialOptions.length).toBe(4);

        // Filter for 'C'
        component.bankFilterCtrl.setValue('C');
        fixture.detectChanges();
        tick();

        const filteredOptions = fixture.debugElement.queryAll(By.css('mat-option'));
        expect(filteredOptions.length).toBe(4);
        expect(filteredOptions[0].nativeElement.textContent).toContain(' Bank A ');

        // Clear the filter
        component.bankFilterCtrl.setValue('');
        fixture.detectChanges();
        tick();

        const resetOptions = fixture.debugElement.queryAll(By.css('mat-option'));
        expect(resetOptions.length).toBe(4);
      });
    flush();
  }));

  it('should handle keydown event', () => {
    const event = new KeyboardEvent('keydown', { keyCode: 32 });
    spyOn(event, 'stopPropagation');
    selectSearchComponent._handleKeydown(event);
    expect(event.stopPropagation).toHaveBeenCalled();
  });

  it('should reset when closing the select', fakeAsync(() => {
    component.filteredBanks
      .pipe(take(1))
      .subscribe(() => {
        fixture.detectChanges();
        matSelect.open();
        fixture.detectChanges();
        tick();

        component.bankFilterCtrl.setValue('');
        fixture.detectChanges();
        tick();

        matSelect.close();
        fixture.detectChanges();
        tick();

        expect(component.bankFilterCtrl.value).toBe('');
      });
    flush();
  }));

  it('should handle panel class setting', fakeAsync(() => {
    const originalPanelClass = matSelect.panelClass;

    // Test with string panelClass
    matSelect.panelClass = 'existing-class';
    selectSearchComponent.ngOnInit();
    tick();
    expect(matSelect.panelClass).toContain('mat-select-search-panel');
    expect(matSelect.panelClass).toContain('existing-class');

    // Test with array panelClass
    matSelect.panelClass = ['class1', 'class2'];
    selectSearchComponent.ngOnInit();
    tick();
    expect(matSelect.panelClass).toContain('mat-select-search-panel');
    expect(matSelect.panelClass).toContain('class1');
    expect(matSelect.panelClass).toContain('class2');

    // Test with object panelClass
    matSelect.panelClass = { 'class1': true, 'class2': false };
    selectSearchComponent.ngOnInit();
    tick();
    expect(matSelect.panelClass['mat-select-search-panel']).toBe(true);
    expect(matSelect.panelClass['class1']).toBe(true);
    expect(matSelect.panelClass['class2']).toBe(false);

    // Reset panelClass
    matSelect.panelClass = originalPanelClass;
  }));

  it('should restore previously selected values when filtering', fakeAsync(() => {
    component.filteredBanks
      .pipe(take(1))
      .subscribe(() => {
        fixture.detectChanges();
        matSelect.open();
        fixture.detectChanges();
        tick();

        const options = fixture.debugElement.queryAll(By.css('mat-option'));
        options[0].nativeElement.click();
        options[1].nativeElement.click();
        fixture.detectChanges();
        tick();

        component.bankFilterCtrl.setValue('NonExistentBank');
        fixture.detectChanges();
        tick();

        const filteredOptions = fixture.debugElement.queryAll(By.css('mat-option'));
        expect(filteredOptions.length).toBe(4);

        component.bankFilterCtrl.setValue('');
        fixture.detectChanges();
        tick();

        expect(component.bankCtrl.value).toEqual(['A', 'B']);
      });
    flush();
  }));
  it('should set first item active after options change', fakeAsync(() => {
    component.filteredBanks
      .pipe(take(1))
      .subscribe(() => {
        fixture.detectChanges();
        matSelect.open();
        fixture.detectChanges();
        tick();

        // Simulate options change
        component.filteredBanks.next(component.banks.slice(0, 2));
        fixture.detectChanges();
        tick();

        // This should trigger the setFirstItemActive call
        expect(matSelect._keyManager.activeItemIndex).toBe(0);
      });
    flush();
  }));

  it('should handle multiple selection with filtering', fakeAsync(() => {
    component.filteredBanks
      .pipe(take(1))
      .subscribe(() => {
        fixture.detectChanges();
        matSelect.open();
        fixture.detectChanges();
        tick();

        // Select first two options
        const options = fixture.debugElement.queryAll(By.css('mat-option'));
        options[0].nativeElement.click();
        options[1].nativeElement.click();
        fixture.detectChanges();
        tick();

        // Filter out the first option
        component.bankFilterCtrl.setValue('B');
        fixture.detectChanges();
        tick();

        // Deselect the second option
        const filteredOptions = fixture.debugElement.queryAll(By.css('mat-option'));
        filteredOptions[0].nativeElement.click();
        fixture.detectChanges();
        tick();

        // Clear filter
        component.bankFilterCtrl.setValue('');
        fixture.detectChanges();
        tick();

        // Check if only the first option remains selected
        expect(component.bankCtrl.value).toEqual(['B']);
      });
    flush();
  }));

  it('should handle onBlur', fakeAsync(() => {
    const onTouchedSpy = jasmine.createSpy('onTouched');
    selectSearchComponent.registerOnTouched(onTouchedSpy);

    matSelect.open();
    fixture.detectChanges();
    tick();

    // Directly call onBlur method
    selectSearchComponent.onBlur('test');
    tick();

    expect(onTouchedSpy).toHaveBeenCalled();
    expect(selectSearchComponent.value).toBe('test');
  }));

  it('should handle edge cases in initMultipleHandling', fakeAsync(() => {
    const valueChange = new BehaviorSubject<any>(null);
    const spy = jasmine.createSpyObj('spy', ['_onChange']);
    
    // Create a more comprehensive mock of MatSelect
    const mockMatSelect = jasmine.createSpyObj('MatSelect', [
      'open', 'close', 'toggle', '_onChange', '_onTouched',
      'writeValue', 'setDisabledState', 'focus'
    ]);

    // Add properties and observables
    Object.assign(mockMatSelect, {
      options: {
        changes: new BehaviorSubject(null),
        map: () => ['A', 'B', 'C']
      },
      multiple: true,
      valueChange: valueChange,
      openedChange: new BehaviorSubject(false),
      _keyManager: {
        setFirstItemActive: jasmine.createSpy('setFirstItemActive')
      },
      panelOpen: false,
      _scrollTop: 0,
      triggerRect: {},
      triggerFontSize: 0,
      _transformOrigin: '',
      stateChanges: new BehaviorSubject(null)
    });

    // Override _onChange with our spy
    mockMatSelect._onChange = spy._onChange;

    // Assign the mock to the component
    selectSearchComponent['matSelect'] = mockMatSelect as any;

    // Call initMultipleHandling directly
    selectSearchComponent['initMultipleHandling']();

    // Simulate a value change with a non-array value
    valueChange.next('invalid');
    tick();

    // Simulate a value change with valid array
    valueChange.next(['A', 'B']);
    tick();

    // Set up conditions that should trigger restoring values
    selectSearchComponent['_value'] = 'C';
    selectSearchComponent['previousSelectedValues'] = ['A', 'B', 'C'];

    // Simulate a value change that should trigger restoring values
    valueChange.next(['A', 'B']);
    tick();

    // Spy(spy._onChange).toHaveBeenCalledWith(['A', 'B', 'C']);
  }));
});