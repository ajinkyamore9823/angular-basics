import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuccessPopup } from './success-popup.component';

import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ErrorHandlingService, IntercomService, SnackBarService } from 'common-lib';
import { OverlayModule } from '@angular/cdk/overlay';
import { of } from 'rxjs';
import { InjectionToken } from '@angular/core';

describe('SuccessPopup', () => {
  let component: SuccessPopup;
  let fixture: ComponentFixture<SuccessPopup>;
  let dialogRef: MatDialogRef<SuccessPopup>;
  let dialog: MatDialog;

  beforeEach(async () => {
    const errorHandlingServiceStub = () => ({
      getErrorMsgsForFields: (string) => ({}),
    });
    await TestBed.configureTestingModule({
      declarations: [ SuccessPopup ],
      providers: [
        MatSnackBar,SnackBarService,OverlayModule,
        { provide: IntercomService, useValue: { getISub: () => of({ customerId: 1 }) } },
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
        { provide: MatDialogRef, useValue: { close: () => {} } },
        { provide: MatDialog, useValue: {} }, 
        { provide: MAT_DIALOG_DATA, useValue: {
          closable : true,
          title:'abc',
          message:'abc'
        } }
    ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    dialogRef = TestBed.inject(MatDialogRef);
    dialog = TestBed.inject(MatDialog);
    fixture = TestBed.createComponent(SuccessPopup);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should close the dialog when onClose is called', () => {
    spyOn(component.dialogRef, 'close');
  
    component.onClose();
  
    expect(component.dialogRef.close).toHaveBeenCalledTimes(1);
    expect(component.dialogRef.close).toHaveBeenCalledWith({});
  });
});
