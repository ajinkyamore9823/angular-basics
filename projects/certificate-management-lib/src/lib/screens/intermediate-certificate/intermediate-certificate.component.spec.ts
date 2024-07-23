import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatSnackBarModule } from '@angular/material/snack-bar';

import { IntermediateCertificateComponent } from './intermediate-certificate.component';
import { Router } from '@angular/router';
import { ErrorHandlingService, IntercomService, TOASTER_TYPES } from 'common-lib';
import { of, throwError } from 'rxjs';
import { CertificateControllerService } from 'api-lib';
import { NgxSpinnerService } from 'ngx-spinner';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { SuccessPopupComponent } from '../../popups/success-popup/success-popup.component';
import { ErrorPopupComponent } from '../../popups/error-popup/error-popup.component';

describe('IntermediateCertificateComponent', () => {
  let component: IntermediateCertificateComponent;
  let fixture: ComponentFixture<IntermediateCertificateComponent>;
  let certificateService: CertificateControllerService;
  let spinnerService: NgxSpinnerService;
  let dialogRef: MatDialogRef<any>;
  let dialog: MatDialog;

  beforeEach(async () => {
    const routerStub = () => ({
      navigate: array => ({}),
      navigateByUrl: string => ({})
    });
    await TestBed.configureTestingModule({
      declarations: [IntermediateCertificateComponent],
      imports: [MatSnackBarModule, TranslateModule.forRoot()],
      providers: [TranslateService,
        { provide: Router, useFactory: routerStub },
        { provide: IntercomService, useValue: { getISub: () => of({ customerId: 1 }) } },
        {
          provide: MatDialog, useValue: { open: jasmine.createSpy() }
        },
        {
          provide: CertificateControllerService,
          useValue: {
            fetchCertificateNamesUsingGET: jasmine.createSpy().and.returnValue(of({ certificateNames: [] })),
            intermediateCertificateUsingPOST: jasmine.createSpy().and.returnValue(of([])),
          },
        },
        { provide: NgxSpinnerService, useValue: { show: jasmine.createSpy(), hide: jasmine.createSpy() } },
      ]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(IntermediateCertificateComponent);
    component = fixture.componentInstance;
    certificateService = TestBed.inject(CertificateControllerService);
    spinnerService = TestBed.inject(NgxSpinnerService);
    dialog = TestBed.inject(MatDialog);
    component.elRootDrop = jasmine.createSpyObj('elRootDrop', ['resetLabel']);

    component.intermediateCertForm = {
      value: {
        intermediateCA: 'MockIntermediateCA',
        certificateName: 'MockCertificateName'
      },
      reset: jasmine.createSpy()
    } as any;

    component.selectedCertName = 'MockRootCertName';
    spyOn(localStorage, 'getItem').and.returnValue(JSON.stringify({ customerId: 1 }));

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should set selectedCertName when afterSelectingCertificate is called', () => {
    const mockEvent = 'Mock Certificate Name';
    component.afterSelectingCertificate(mockEvent);
    expect(component.selectedCertName).toBe(mockEvent);
  });

  it('should populate certificateOption when getRootCertificate is called', () => {
    const mockSelectedCustomer = { customerId: 1 };

    const mockResponse = { certificateNames: ['Cert1', 'Cert2'] };
    (certificateService.fetchCertificateNamesUsingGET as jasmine.Spy).and.returnValue(of(mockResponse));

    component.certificateOption = [];
    component.getRootCertificate();

    expect(certificateService.fetchCertificateNamesUsingGET).toHaveBeenCalledWith('root', mockSelectedCustomer.customerId);
    expect(component.certificateOption).toEqual(['Cert1', 'Cert2']);
  });

  it('should call intermediateCertificateUsingPOST and handle success', () => {
    const mockResponse = { success: true };
    (certificateService.intermediateCertificateUsingPOST as jasmine.Spy).and.returnValue(of(mockResponse));
    component.intermediateCertForm.value.intermediateCA = 'MockIntermediateCA';
    component.intermediateCertForm.value.certificateName = 'MockCertificateName';

    component.elRootDrop = { resetLabel: jasmine.createSpy() };

    component.download();

    expect(spinnerService.show).toHaveBeenCalled();
    expect(certificateService.intermediateCertificateUsingPOST).toHaveBeenCalledWith({
      customerId: 1,
      intermediateCaPrefix: 'MockIntermediateCA',
      intermediateCnName: 'MockCertificateName',
      rootCnName: 'MockRootCertName'
    });
    expect(dialog.open).toHaveBeenCalledWith(SuccessPopupComponent, {
      data: { action: 'intermediate' },
      backdropClass: "blur-background"
    });
    // expect(component.intermediateCertForm.reset).toHaveBeenCalled();
    expect(component.elRootDrop.resetLabel).toHaveBeenCalled();
    expect(spinnerService.hide).toHaveBeenCalled();
  });


  it('should call intermediateCertificateUsingPOST and handle error', () => {
    const mockError = { error: { detail: 'Error details' } };
    (certificateService.intermediateCertificateUsingPOST as jasmine.Spy).and.returnValue(throwError(mockError));
    component.intermediateCertForm.value.intermediateCA = 'MockIntermediateCA';
    component.intermediateCertForm.value.certificateName = 'MockCertificateName';

    component.download();

    expect(spinnerService.show).toHaveBeenCalled();
    expect(certificateService.intermediateCertificateUsingPOST).toHaveBeenCalledWith({
      customerId: 1,
      intermediateCaPrefix: 'MockIntermediateCA',
      intermediateCnName: 'MockCertificateName',
      rootCnName: 'MockRootCertName'
    });
    expect(dialog.open).toHaveBeenCalledWith(ErrorPopupComponent, {
      data: {
        title: "CERTIFICATE_MANAGEMENT.FAILED_TO_GENERATE_CERTIFICATE",
        desc: 'Error details'
      },
      backdropClass: "blur-background"
    });
    expect(spinnerService.hide).toHaveBeenCalled();
  });


});
