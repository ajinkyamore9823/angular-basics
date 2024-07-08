import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DownloadCertificateComponent } from './download-certificate.component';
import { IntercomService,TOASTER_TYPES } from 'common-lib';
import { of } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CertificateControllerService } from 'api-lib';

describe('DownloadCertificateComponent', () => {
  let component: DownloadCertificateComponent;
  let fixture: ComponentFixture<DownloadCertificateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DownloadCertificateComponent ],
      providers: [ MatSnackBar,
        { provide: IntercomService, useValue: { getISub: () => of({ customerId: 1 }) } },
        {
          provide: CertificateControllerService,
          useValue: {
            fetchCertificateNamesUsingGET: jasmine.createSpy().and.returnValue(of([])),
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
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  // describe('DownloadCertificateComponent', function() {

  // Initialize form group on component initialization
  it('should initialize form group on component initialization', function() {
    const component = new DownloadCertificateComponent(null, null);
    component.ngOnInit();
    expect(component.downloadCertificateForm).toBeDefined();
  });

  // Subscribe to 'selectedCustomer' on component initialization
  it('should subscribe to "selectedCustomer" on component initialization', function() {
    const intercomServiceMock = jasmine.createSpyObj('IntercomService', ['getISub']);
    intercomServiceMock.getISub.and.returnValue({ subscribe: jasmine.createSpy() });
    const component = new DownloadCertificateComponent(intercomServiceMock, null);
    component.ngOnInit();
    expect(intercomServiceMock.getISub).toHaveBeenCalledWith('selectedCustomer');
  });

  // Fetch certificate names when a certificate type is selected
  it('should fetch certificate names when a certificate type is selected', function() {
    const certificateServiceMock = jasmine.createSpyObj('CertificateControllerService', ['fetchCertificateNamesUsingGET']);
    certificateServiceMock.fetchCertificateNamesUsingGET.and.returnValue({ subscribe: jasmine.createSpy() });
    const component = new DownloadCertificateComponent(null, certificateServiceMock);
    component.selectedCertType = 'Root';
    spyOn(localStorage, 'getItem').and.returnValue(JSON.stringify({ customerId: '123' }));
    component.getCertificateName();
    expect(certificateServiceMock.fetchCertificateNamesUsingGET).toHaveBeenCalledWith('Root', '123');
  });

  // Enable download button when a certificate name is selected
  it('should enable download button when a certificate name is selected', function() {
    const component = new DownloadCertificateComponent(null, null);
    component.afterSelectingCertificateName('certName');
    expect(component.isDisabled).toBeFalsy();
  });

  // Successfully download certificate and show success toaster
  it('should successfully download certificate and show success toaster', function() {
    const intercomServiceMock = jasmine.createSpyObj('IntercomService', ['showToaster']);
    const certificateServiceMock = jasmine.createSpyObj('CertificateControllerService', ['downloadCertificateByNameUsingGET']);
    certificateServiceMock.downloadCertificateByNameUsingGET.and.returnValue({ subscribe: (success) => success(new Blob()) });
    const component = new DownloadCertificateComponent(intercomServiceMock, certificateServiceMock);
    // spyOn(document, 'createElement').and.returnValue({ click: jasmine.createSpy(), href: '', download: '' });
    component.selectedCerName = 'certName';
    component.download();
    expect(intercomServiceMock.showToaster).toHaveBeenCalledWith('Success', 'Certificate downloaded successfully', TOASTER_TYPES.SUCCESS);
  });

  // Reset certificate type and name labels after successful download
  it('should reset certificate type and name labels after successful download', function() {
    const intercomServiceMock = jasmine.createSpyObj('IntercomService', ['showToaster']);
    const certificateServiceMock = jasmine.createSpyObj('CertificateControllerService', ['downloadCertificateByNameUsingGET']);
    certificateServiceMock.downloadCertificateByNameUsingGET.and.returnValue({ subscribe: (success) => success(new Blob()) });
    const component = new DownloadCertificateComponent(intercomServiceMock, certificateServiceMock);
    component.elCertType = { resetLabel: jasmine.createSpy() };
    component.elCertName = { resetLabel: jasmine.createSpy() };
    // spyOn(document, 'createElement').and.returnValue({ click: jasmine.createSpy(), href: '', download: '' });
    component.selectedCerName = 'certName';
    component.download();
    expect(component.elCertType.resetLabel).toHaveBeenCalled();
    expect(component.elCertName.resetLabel).toHaveBeenCalled();
  });

  // Handle empty or null response when fetching certificate names
  it('should handle empty or null response when fetching certificate names', function() {
    const certificateServiceMock = jasmine.createSpyObj('CertificateControllerService', ['fetchCertificateNamesUsingGET']);
    certificateServiceMock.fetchCertificateNamesUsingGET.and.returnValue({ subscribe: (success) => success({ certificateNames: null }) });
    const component = new DownloadCertificateComponent(null, certificateServiceMock);
    spyOn(localStorage, 'getItem').and.returnValue(JSON.stringify({ customerId: '123' }));
    component.selectedCertType = 'Root';
    component.getCertificateName();
    expect(component.certificateNameOption.length).toBe(0);
  });

  // Handle errors when fetching certificate names
  it('should handle errors when fetching certificate names', function() {
    const intercomServiceMock = jasmine.createSpyObj('IntercomService', ['showToaster']);
    const certificateServiceMock = jasmine.createSpyObj('CertificateControllerService', ['fetchCertificateNamesUsingGET']);
    certificateServiceMock.fetchCertificateNamesUsingGET.and.returnValue({ subscribe: (success, error) => error(new Error()) });
    const component = new DownloadCertificateComponent(intercomServiceMock, certificateServiceMock);
    spyOn(localStorage, 'getItem').and.returnValue(JSON.stringify({ customerId: '123' }));
    component.selectedCertType = 'Root';
    component.getCertificateName();
    expect(intercomServiceMock.showToaster).toHaveBeenCalledWith('Failed to fetch certificates', 'It was not possible to fetch certificates at the moment. Please try again later.', TOASTER_TYPES.ERROR);
  });

  // Handle errors during certificate download
  it('should handle errors during certificate download', function() {
    const intercomServiceMock = jasmine.createSpyObj('IntercomService', ['showToaster']);
    const certificateServiceMock = jasmine.createSpyObj('CertificateControllerService', ['downloadCertificateByNameUsingGET']);
    certificateServiceMock.downloadCertificateByNameUsingGET.and.returnValue({ subscribe: (success, error) => error(new Error()) });
    const component = new DownloadCertificateComponent(intercomServiceMock, certificateServiceMock);
    component.selectedCerName = 'certName';
    component.download();
    expect(intercomServiceMock.showToaster).toHaveBeenCalledWith('Failed to download file', 'It was not possible to download this file at the moment. Please try again later.', TOASTER_TYPES.ERROR);
  });

  // Handle case when no certificate type is selected
  it('should handle case when no certificate type is selected', function() {
    const component = new DownloadCertificateComponent(null, null);
    spyOn(component, 'getCertificateName');
    component.afterSelectingCertificate(null);
    expect(component.getCertificateName).not.toHaveBeenCalled();
  });

  // Handle case when no certificate name is selected
  it('should handle case when no certificate name is selected', function() {
    const component = new DownloadCertificateComponent(null, null);
    component.afterSelectingCertificateName(null);
    expect(component.isDisabled).toBeTruthy();
  });

  // Ensure 'isDisabled' is true initially and after selecting certificate type
  it('should ensure "isDisabled" is true initially and after selecting certificate type', function() {
    const component = new DownloadCertificateComponent(null, null);
    expect(component.isDisabled).toBeTruthy();
    component.afterSelectingCertificate('Root');
    expect(component.isDisabled).toBeTruthy();
  });
// });
});
