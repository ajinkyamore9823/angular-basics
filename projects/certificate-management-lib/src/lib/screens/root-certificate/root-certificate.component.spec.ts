import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RootCertificateComponent } from './root-certificate.component';
import { UntypedFormBuilder } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ErrorHandlingService, IntercomService } from 'common-lib';
import { CertificateControllerService } from 'api-lib';
import { of } from 'rxjs';

describe('RootCertificateComponent', () => {
  let component: RootCertificateComponent;
  let fixture: ComponentFixture<RootCertificateComponent>;

  beforeEach(async () => {
    const errorHandlingServiceStub = () => ({
      getErrorMsgsForFields: (string) => ({}),
    });
    await TestBed.configureTestingModule({
      declarations: [ RootCertificateComponent ],
      providers: [
        UntypedFormBuilder,MatSnackBar,
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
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
