import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatSnackBarModule } from '@angular/material/snack-bar';

import { IntermediateCertificateComponent } from './intermediate-certificate.component';
import { Router } from '@angular/router';
import { IntercomService } from 'common-lib';
import { of } from 'rxjs';
import { CertificateControllerService } from 'api-lib';

describe('IntermediateCertificateComponent', () => {
  let component: IntermediateCertificateComponent;
  let fixture: ComponentFixture<IntermediateCertificateComponent>;

  beforeEach(async () => {
    const routerStub = () => ({
      navigate: array => ({}),
      navigateByUrl: string => ({})
    });
    await TestBed.configureTestingModule({
      declarations: [ IntermediateCertificateComponent ],
      imports: [ MatSnackBarModule ],
      providers: [
        { provide: Router, useFactory: routerStub },
        { provide: IntercomService, useValue: { getISub: () => of({ customerId: 1 }) } },
        {
          provide: CertificateControllerService,
          useValue: {
            fetchCertificateNamesUsingGET: jasmine.createSpy().and.returnValue(of([])),
            intermediateCertificateUsingPOST: jasmine.createSpy().and.returnValue(of([])),
          },
        },
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(IntermediateCertificateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
