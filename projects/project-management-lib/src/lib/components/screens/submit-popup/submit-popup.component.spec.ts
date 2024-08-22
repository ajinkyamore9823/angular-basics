import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SubmitPopupComponent } from './submit-popup.component';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

describe('SubmitPopupComponent', () => {
  let component: SubmitPopupComponent;
  let fixture: ComponentFixture<SubmitPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SubmitPopupComponent],
      // Provide mock values for MAT_DIALOG_DATA and MatDialogRef
      imports: [TranslateModule.forRoot()],
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: {} }, // Mock data being passed to dialog
        { provide: MatDialogRef, useValue: {} } ,// Mock MatDialogRef if needed
        TranslateService
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SubmitPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
