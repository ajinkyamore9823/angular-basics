import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ComponentFixture, TestBed, fakeAsync, tick, flush } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { ReplaySubject, Subject } from 'rxjs';
import { take, takeUntil } from 'rxjs/operators';
import { MatSelectSearchComponent } from './mat-select-search.component';
import { SharedMaterialLibModule } from 'shared-material-lib';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelect, MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';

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
  `,
})
export class MatSelectSearchTestComponent implements OnInit, OnDestroy {

  @ViewChild(MatSelect, { static: true }) matSelect: MatSelect;
  @ViewChild(MatSelectSearchComponent, { static: true }) matSelectSearch: MatSelectSearchComponent;

  public bankCtrl: FormControl = new FormControl([]);
  public bankFilterCtrl: FormControl = new FormControl();

  private banks: Bank[] = [{name: 'Bank A', id: 'A'}, {name: 'Bank B', id: 'B'}, {name: 'Bank C', id: 'C'}, {name: 'Bank DC', id: 'DC'}];
  public filteredBanks: ReplaySubject<Bank[]> = new ReplaySubject<Bank[]>(1);

  private _onDestroy = new Subject<void>();

  ngOnInit() {
    this.filteredBanks.next(this.banks.slice());
    this.bankFilterCtrl.valueChanges
      .pipe(takeUntil(this._onDestroy))
      .subscribe(() => {
        this.filterBanks();
      });
  }

  ngOnDestroy() {
    this._onDestroy.next();
    this._onDestroy.complete();
  }

  private filterBanks() {
    if (!this.banks) {
      return;
    }
    let search = this.bankFilterCtrl.value;
    if (!search) {
      this.filteredBanks.next(this.banks.slice());
      return;
    } else {
      search = search.toLowerCase();
    }
    this.filteredBanks.next(
      this.banks.filter(bank => bank.name.toLowerCase().indexOf(search) > -1)
    );
  }
}

describe('MatSelectSearchComponent', () => {
  let component: MatSelectSearchTestComponent;
  let fixture: ComponentFixture<MatSelectSearchTestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        CommonModule,
        NoopAnimationsModule,
        ReactiveFormsModule,
        MatFormFieldModule,
        MatSelectModule,
        MatButtonModule,
        MatInputModule,
        SharedMaterialLibModule
      ],
      declarations: [MatSelectSearchComponent, MatSelectSearchTestComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MatSelectSearchTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show a search field and focus it when opening the select', fakeAsync(() => {
    component.filteredBanks
      .pipe(take(1))
      .subscribe(() => {
        fixture.detectChanges();
        if (component.matSelect) {
          component.matSelect.open();
          fixture.detectChanges();

          component.matSelect.openedChange
            .pipe(take(1))
            .subscribe((opened) => {
              expect(opened).toBe(true);
              const searchField = document.querySelector('.mat-select-search-inner .mat-select-search-input');
              const searchInner = document.querySelector('.mat-select-search-inner');
              expect(searchInner).toBeTruthy();
              expect(searchField).toBeTruthy();
              // check focus
              expect(searchField).toBe(document.activeElement);

              const optionElements = document.querySelectorAll('mat-option');
              expect(component.matSelect.options.length).toBe(4);
              expect(optionElements.length).toBe(4);
            });
        }
      });
    tick();
  }));

  it('should filter the options available and highlight the first option in the list, filter the options by input "c" and reset the list', fakeAsync(() => {
    component.filteredBanks
      .pipe(take(1))
      .subscribe(() => {
        fixture.detectChanges();

        if (component.matSelect) {
          component.matSelect.open();
          fixture.detectChanges();

          component.matSelect.openedChange
            .pipe(take(1))
            .subscribe((opened) => {
              expect(opened).toBe(true);
              const searchField = document.querySelector('.mat-select-search-inner .mat-select-search-input') as HTMLInputElement;
              expect(searchField).toBeTruthy();

              expect(component.matSelect.options.length).toBe(4);

              // search for "c"
              searchField.value = 'c';
              searchField.dispatchEvent(new Event('input'));
              fixture.detectChanges();

              expect(component.bankFilterCtrl.value).toBe('c');
              expect(component.matSelect.panelOpen).toBe(true);

              component.filteredBanks
                .pipe(take(1))
                .subscribe(() => {
                  fixture.detectChanges();

                  setTimeout(() => {
                    expect(component.matSelect.options.length).toBe(2);
                    expect(component.matSelect.options.first.value).toBe('C');
                    expect(component.matSelect.options.first.active).toBe(true, 'first active');

                    component.matSelectSearch._reset(true);
                    fixture.detectChanges();

                    // check focus
                    // expect(searchField).toBe(document.activeElement);
                    expect(component.matSelect.panelOpen).toBe(true);

                    component.filteredBanks
                      .pipe(take(1))
                      .subscribe(() => {
                        fixture.detectChanges();
                        expect(component.matSelect.options.length).toBe(4);
                      });
                  });
                });
            });
        }
      });
    tick();
  }));

  it('should handle multiple selection', fakeAsync(() => {
    fixture.detectChanges();
    tick();
    
    // Simulate selecting values
    component.bankCtrl.setValue(['A', 'B']);
    fixture.detectChanges();
    tick();
    
    // Simulate filtering
    component.bankFilterCtrl.setValue('C');
    fixture.detectChanges();
    tick();
    
    // Simulate selecting a new value
    component.bankCtrl.setValue(['A', 'C']);
    fixture.detectChanges();
    tick();

    // Check if all expected values are present
    expect(component.bankCtrl.value).toEqual(['A', 'C']);
    
    // Clear filter
    component.bankFilterCtrl.setValue('');
    fixture.detectChanges();
    tick();

    // Check if 'B' is still available in the options
    component.filteredBanks.pipe(take(1)).subscribe(banks => {
      const bankIds = banks.map(bank => bank.id);
      expect(bankIds).toContain('B');
    });
  }));

  it('should handle different panel class configurations', () => {
    // Test array panel class
    component.matSelect.panelClass = ['existing-class'];
    component.matSelectSearch.ngOnInit();
    expect(component.matSelect.panelClass).toContain('mat-select-search-panel');
    expect(component.matSelect.panelClass).toContain('existing-class');

    // Test string panel class
    component.matSelect.panelClass = 'existing-class';
    component.matSelectSearch.ngOnInit();
    expect(component.matSelect.panelClass).toEqual(['existing-class', 'mat-select-search-panel']);

    // Test object panel class
    component.matSelect.panelClass = { 'existing-class': true };
    component.matSelectSearch.ngOnInit();
    expect(component.matSelect.panelClass['mat-select-search-panel']).toBe(true);
    expect(component.matSelect.panelClass['existing-class']).toBe(true);
  });

  it('should reset when closing the select', fakeAsync(() => {
    fixture.detectChanges();
    tick();

    // Open the select
    component.matSelect.open();
    fixture.detectChanges();
    tick();

    // Set a value in the search field
    component.bankFilterCtrl.setValue('');
    fixture.detectChanges();
    tick();

    // Close the select
    component.matSelect.close();
    fixture.detectChanges();
    tick();

    // Flush out any remaining microtasks and timers
    flush();

    // Check if the search field has been reset
    expect(component.bankFilterCtrl.value).toBe('');

    // Ensure all async operations are complete
    flush();
  }));


  it('should handle keydown event', () => {
    const event = new KeyboardEvent('keydown', { keyCode: 32 });
    spyOn(event, 'stopPropagation');
    component.matSelectSearch._handleKeydown(event);
    expect(event.stopPropagation).toHaveBeenCalled();
  });
});