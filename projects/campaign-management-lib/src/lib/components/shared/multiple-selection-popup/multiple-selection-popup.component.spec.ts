import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MultipleSelectionPopupComponent } from './multiple-selection-popup.component';

describe('MultipleSelectionPopupComponent', () => {
  let component: MultipleSelectionPopupComponent;
  let fixture: ComponentFixture<MultipleSelectionPopupComponent>;

  beforeEach(() => {
    const dialogRef = () =>({
      close: () => ({ subscribe: (callback) => callback() })
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [MultipleSelectionPopupComponent],
      imports: [MatDialogModule],
      providers: [{ provide: MatDialogRef, useFactory: dialogRef }
      ]
    });
    fixture = TestBed.createComponent(MultipleSelectionPopupComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it('ngOnInit',()=>{
    component.ngOnInit();
  });

  it('onClose',()=>{
    component.onClose();
  })
});
