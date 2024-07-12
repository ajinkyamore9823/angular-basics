import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErrorPopup } from './error-popup.component';

import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ErrorHandlingService, IntercomService, SnackBarService, TOASTER_TYPES } from 'common-lib';
import { OverlayModule } from '@angular/cdk/overlay';
import { of } from 'rxjs';
import { InjectionToken } from '@angular/core';

describe('ErrorPopupComponent', () => {
  let component: ErrorPopup;
  let fixture: ComponentFixture<ErrorPopup>;
  let dialogRef: MatDialogRef<any>;
  const dialogSpy = jasmine.createSpyObj('MatDialogRef', ['close']);
  const MAT_DIALOG_DATA = new InjectionToken<any>('MAT_DIALOG_DATA');

  beforeEach(async () => {
    const errorHandlingServiceStub = () => ({
      getErrorMsgsForFields: (string) => ({}),
    });
    await TestBed.configureTestingModule({
      declarations: [ ErrorPopup ],
      providers: [
        MatSnackBar,SnackBarService,OverlayModule,
        { provide: MatDialogRef, useValue: {} },
        { provide: MAT_DIALOG_DATA, useValue: {  } },
        { provide: IntercomService, useValue: { getISub: () => of({ customerId: 1 }) } },
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
        {
        provide: MatDialog, useValue: dialogRef 
      }
    ]
    })
    .compileComponents();
    dialogRef = TestBed.inject(MatDialogRef);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ErrorPopup);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
