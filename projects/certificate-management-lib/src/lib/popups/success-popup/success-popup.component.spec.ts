import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuccessPopupComponent } from './success-popup.component';
import { CertificateControllerService } from 'api-lib';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ErrorHandlingService, IntercomService, SnackBarService, TOASTER_TYPES } from 'common-lib';
import { OverlayModule } from '@angular/cdk/overlay';
import { of } from 'rxjs';
import { InjectionToken } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
describe('SuccessPopupComponent', () => {
  // let component: SuccessPopupComponent;
  let fixture: ComponentFixture<SuccessPopupComponent>;
  let dialogRef: MatDialogRef<any>;
  let dialogSpy = jasmine.createSpyObj('MatDialogRef', ['close']);
  let MAT_DIALOG_DATA = new InjectionToken<any>('MAT_DIALOG_DATA');
  let dialog: MatDialog;
  const mockDialogRef = {} as MatDialogRef<SuccessPopupComponent>;
  const mockDialog = {} as MatDialog;
  const testData = { message: 'Success message' };
  
  let component = new SuccessPopupComponent(mockDialogRef, mockDialog, testData);
  beforeEach(async () => {
    const errorHandlingServiceStub = () => ({
      getErrorMsgsForFields: (string) => ({}),
    });
    await TestBed.configureTestingModule({
      declarations: [ SuccessPopupComponent ],
      providers: [
        MatSnackBar,SnackBarService,OverlayModule,
        { provide: MatDialogRef, useValue: {} },
        { provide: MatDialog, useValue: {} },
        { provide: MAT_DIALOG_DATA, useValue: {} },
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
          generateLeafCertificateUsingPOST: jasmine.createSpy().and.returnValue(of([])),
        },
      },
    ]
    })
    .compileComponents();
    dialogRef = TestBed.inject(MatDialogRef);
    component = TestBed.inject(SuccessPopupComponent);
    dialogRef = TestBed.inject(MatDialogRef);
    dialog = TestBed.inject(MatDialog);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SuccessPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // it('should create', () => {
  //   expect(component).toBeTruthy();
  // });
  
});
