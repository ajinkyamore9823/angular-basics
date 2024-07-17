import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DefaultCertificateComponent } from './default-certificate.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ErrorHandlingService, IntercomService, SnackBarService, TOASTER_TYPES } from 'common-lib';
import { of } from 'rxjs';
import { CertificateControllerService } from 'api-lib';
import { OverlayModule } from '@angular/cdk/overlay';
import { FormControl, FormGroup } from '@angular/forms';
import { NgxSpinnerService } from 'ngx-spinner';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { TranslateModule } from '@ngx-translate/core';

describe('DefaultCertificateComponent', () => {
  let component: DefaultCertificateComponent;
  let fixture: ComponentFixture<DefaultCertificateComponent>;
  let dialogRef: MatDialogRef<any>;
  beforeEach(async () => {
    const errorHandlingServiceStub = () => ({
      getErrorMsgsForFields: (string) => ({}),
    });
    await TestBed.configureTestingModule({
      imports:[TranslateModule.forRoot()],
      declarations: [ DefaultCertificateComponent ],
      providers: [
        MatSnackBar,SnackBarService,OverlayModule,
        { provide: IntercomService, useValue: { getISub: () => of({ customerId: 1 }) } },
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
        { provide: MatDialog, useValue: dialogRef },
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
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DefaultCertificateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });
  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should handle basic event with string values', () => {

    component.afterSelectingIntrCert('IntermediateCert1');
    expect(component.selectInterCnName).toBe('IntermediateCert1');
    expect(component.intermediateValue).toBe('IntermediateCert1');
  });
  it('should handle basic event with string value', () => {
    spyOn(component, 'getInterMCertificate').and.callThrough();

    component.afterSelectingRootCert('RootCert1');
    
    expect(component.selectedRootName).toBe('RootCert1');
    expect(component.intermediateValue).toBe('Select');
    expect(component.getInterMCertificate).toHaveBeenCalledWith('RootCert1');
});


});
