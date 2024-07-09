import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuccessPopupComponent } from './success-popup.component';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { CertificateControllerService } from 'api-lib';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ErrorHandlingService, IntercomService, SnackBarService, TOASTER_TYPES } from 'common-lib';
import { OverlayModule } from '@angular/cdk/overlay';
import { of } from 'rxjs';
import { InjectionToken } from '@angular/core';
describe('SuccessPopupComponent', () => {
  let component: SuccessPopupComponent;
  let fixture: ComponentFixture<SuccessPopupComponent>;
  let dialogRef: MatDialogRef<any>;
  const dialogSpy = jasmine.createSpyObj('MatDialogRef', ['close']);
  const MAT_DIALOG_DATA = new InjectionToken<any>('MAT_DIALOG_DATA');
  beforeEach(async () => {
    const errorHandlingServiceStub = () => ({
      getErrorMsgsForFields: (string) => ({}),
    });
    await TestBed.configureTestingModule({
      declarations: [ SuccessPopupComponent ],
      providers: [
        MatSnackBar,SnackBarService,OverlayModule,
        { provide: MatDialogRef, useValue: {} },
        { provide: MAT_DIALOG_DATA, useValue: {  } },
        { provide: IntercomService, useValue: { getISub: () => of({ customerId: 1 }) } },
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
        {
        provide: MatDialog, useValue: dialogRef 
      },
      {
        provide: CertificateControllerService,
        useValue: {
          fetchCertificateNamesUsingGET: jasmine.createSpy().and.returnValue(of([])),
          downloadCertificateByNameUsingGET: jasmine.createSpy().and.returnValue(of([])),
          defaultCertificateUsingPOST: jasmine.createSpy().and.returnValue(of([])),
        },
      },
    ]
    })
    .compileComponents();
    dialogRef = TestBed.inject(MatDialogRef);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SuccessPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
