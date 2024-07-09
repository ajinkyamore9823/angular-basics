import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RootCertificateComponent } from './root-certificate.component';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ErrorHandlingService, IntercomService, TOASTER_TYPES } from 'common-lib';
import { CertificateControllerService } from 'api-lib';
import { of, throwError } from 'rxjs';
import { NgxSpinnerService } from 'ngx-spinner';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';

describe('RootCertificateComponent', () => {
  let component: RootCertificateComponent;
  let fixture: ComponentFixture<RootCertificateComponent>;
  let certificateService: jasmine.SpyObj<CertificateControllerService>;
  let intercomService: jasmine.SpyObj<IntercomService>;
  let spinnerService: jasmine.SpyObj<NgxSpinnerService>;
  let dialogRef: MatDialogRef<any>;
  beforeEach(async () => {
    const errorHandlingServiceStub = () => ({
      getErrorMsgsForFields: (string) => ({}),
    });
    await TestBed.configureTestingModule({
      declarations: [ RootCertificateComponent ],
      providers: [
        FormBuilder,MatSnackBar,
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
        { provide: MatDialog, useValue: dialogRef },
        {
          provide: CertificateControllerService,
          useValue: {
            getAllCountriesUsingGET: jasmine.createSpy().and.returnValue(of([])),
            getAllCitiesInStateUsingGET: jasmine.createSpy().and.returnValue(of([])),
            generateRootCertificateUsingPOST: jasmine.createSpy().and.returnValue(of([])),
          },
        },
        { provide: IntercomService, useValue: { getISub: () => of({ customerId: 1 }) } },
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RootCertificateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  
});
