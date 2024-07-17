import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DownloadCertificateComponent } from './download-certificate.component';
import { IntercomService } from 'common-lib';
import { of, throwError } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CertificateControllerService } from 'api-lib';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { SuccessPopupComponent } from '../../popups/success-popup/success-popup.component';
import { ErrorPopupComponent } from '../../popups/error-popup/error-popup.component';
import { TranslateModule } from '@ngx-translate/core';

describe('DownloadCertificateComponent', () => {
  let component: DownloadCertificateComponent;
  let fixture: ComponentFixture<DownloadCertificateComponent>;
  let dialogRef: MatDialogRef<any>;
  let certificateService: CertificateControllerService;
  let selectedCustomer = { customerId: 1 };
  let mockEvent: any = 'MockEventType';
  let dialog: MatDialog;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DownloadCertificateComponent,
      ],
      imports:[TranslateModule.forRoot()],
      providers: [MatSnackBar,
        { provide: IntercomService, useValue: { getISub: () => of({ customerId: 1 }) } },
        {
          provide: MatDialog, useValue: { open: jasmine.createSpy() }
        },
        {
          provide: CertificateControllerService,
          useValue: {
            fetchCertificateNamesUsingGET: jasmine.createSpy().and.returnValue(of({ certificateNames: [] })),
            downloadCertificateByNameUsingGET: jasmine.createSpy().and.returnValue(of([])),
          },
        },
      ]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DownloadCertificateComponent);
    component = fixture.componentInstance;
    certificateService = TestBed.inject(CertificateControllerService);
    dialog = TestBed.inject(MatDialog);
    component.elCertType = jasmine.createSpyObj('elCertType', ['resetLabel']);
    component.elCertName = jasmine.createSpyObj('elCertName', ['resetLabel']);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  beforeEach(() => {
    spyOn(localStorage, 'getItem').and.returnValue(JSON.stringify(selectedCustomer));
  });

  it('should retrieve selectedCustomer from localStorage', () => {
    component.getCertificateName();
    expect(localStorage.getItem).toHaveBeenCalledWith('selectedCustomer');
  });

  it('should call fetchCertificateNamesUsingGET and populate certificateNameOption on success', () => {
    const mockResponse = { certificateNames: ['Cert1', 'Cert2'] };
    (certificateService.fetchCertificateNamesUsingGET as jasmine.Spy).and.returnValue(of(mockResponse));
    component.getCertificateName();
    expect(certificateService.fetchCertificateNamesUsingGET).toHaveBeenCalledWith(component.selectedCertType, selectedCustomer.customerId);
    expect(component.certificateNameOption).toEqual(mockResponse.certificateNames);
  });

  it('should handle error and set certificateNameOption to empty array', () => {
    component.getCertificateName();
    expect(certificateService.fetchCertificateNamesUsingGET).toHaveBeenCalledWith(component.selectedCertType, selectedCustomer.customerId);
    expect(component.certificateNameOption).toEqual([]);
  });

  
  it('should disable the component and reset values correctly after selecting certificate', () => {
    component.isDisabled = false;
    component.selectedCerName = 'Cert1';
    component.certName = 'CertificateName';
    component.selectedCertType = null;
    spyOn(component, 'getCertificateName').and.callThrough();

    component.afterSelectingCertificate(mockEvent);
    expect(component.isDisabled).toBe(true);
    expect(component.selectedCerName).toEqual('');
    expect(component.certName).toEqual('COMMON.SELECT');
    expect(component.selectedCertType).toEqual(mockEvent);
    expect(component.getCertificateName).toHaveBeenCalled();
  });

  it('should set selectedCerName, certName, and isDisabled correctly after selecting certificate name', () => {
    component.selectedCerName = '';
    component.certName = '';
    component.isDisabled = true;
    component.afterSelectingCertificateName(mockEvent);
    expect(component.selectedCerName).toEqual(mockEvent);
    expect(component.certName).toEqual(mockEvent);
    expect(component.isDisabled).toBe(false);
  });

  it('should download certificate and open success dialog on success', () => {
    const mockResponse = new Blob(['Certificate data'], { type: 'application/x-pem-file' });
    (certificateService.downloadCertificateByNameUsingGET as jasmine.Spy).and.returnValue(of(mockResponse));
    const createElementSpy = spyOn(document, 'createElement').and.callFake(() => {
      return {
        href: '',
        download: '',
        click: jasmine.createSpy('click')
      } as unknown as HTMLAnchorElement;
    });
    const createObjectURLSpy = spyOn(URL, 'createObjectURL').and.callFake(() => 'blob:mock-url');
    component.elCertType = { resetLabel: jasmine.createSpy() };
    component.elCertName = { resetLabel: jasmine.createSpy() };
    component.download();
    expect(certificateService.downloadCertificateByNameUsingGET).toHaveBeenCalledWith(component.selectedCerName);
    expect(createElementSpy).toHaveBeenCalledWith('a');
    const downloadLink = createElementSpy.calls.mostRecent().returnValue as HTMLAnchorElement;
    expect(createObjectURLSpy).toHaveBeenCalledWith(mockResponse);
    expect(downloadLink.href).toBe('blob:mock-url');
    expect(downloadLink.download).toBe(`${component.selectedCerName}.pem`);
    expect(downloadLink.click).toHaveBeenCalled();
    expect(dialog.open).toHaveBeenCalledWith(SuccessPopupComponent, {
      data: {
        name: component.selectedCerName,
        action: 'download'
      },
      backdropClass: "blur-background"
    });

    expect(component.elCertType.resetLabel).toHaveBeenCalled();
    expect(component.elCertName.resetLabel).toHaveBeenCalled();
  });

  it('should open error dialog on error', () => {
    const mockError = { error: { detail: 'Error detail' } };
    (certificateService.downloadCertificateByNameUsingGET as jasmine.Spy).and.returnValue(throwError(mockError));

    component.download();

    expect(certificateService.downloadCertificateByNameUsingGET).toHaveBeenCalledWith(component.selectedCerName);
    expect(dialog.open).toHaveBeenCalledWith(ErrorPopupComponent, {
      data: {
        title: "Failed to download certificate",
        desc: mockError.error.detail
      },
      backdropClass: "blur-background"
    });
  });

});
