import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { T2FPopupComponent } from './T2F-popup.component';
import { TranslateFakeLoader, TranslateLoader, TranslateModule } from '@ngx-translate/core';

class MatDialogRefMock {
  close() { }
}

describe('T2FPopupComponent', () => {
  let component: T2FPopupComponent;
  let fixture: ComponentFixture<T2FPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [T2FPopupComponent],
      imports: [TranslateModule.forRoot({
        loader: { provide: TranslateLoader, useClass: TranslateFakeLoader }
      })],
      providers: [
        { provide: Router, useValue: {} },
        { provide: MatDialogRef, useClass: MatDialogRefMock },
        { provide: MAT_DIALOG_DATA, useValue: {} }
      ]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(T2FPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should close the dialog on cancel click', () => {
    const closeSpy = spyOn(component.dialogRef, 'close');

    component.onCancelClick();

    expect(closeSpy).toHaveBeenCalled();
  });

});
