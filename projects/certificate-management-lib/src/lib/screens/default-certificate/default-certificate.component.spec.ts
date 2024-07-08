import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DefaultCertificateComponent } from './default-certificate.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ErrorHandlingService, IntercomService, SnackBarService, TOASTER_TYPES } from 'common-lib';
import { of } from 'rxjs';
import { CertificateControllerService } from 'api-lib';
import { OverlayModule } from '@angular/cdk/overlay';
import { FormControl, FormGroup } from '@angular/forms';
import { NgxSpinnerService } from 'ngx-spinner';

describe('DefaultCertificateComponent', () => {
  let component: DefaultCertificateComponent;
  let fixture: ComponentFixture<DefaultCertificateComponent>;

  beforeEach(async () => {
    const errorHandlingServiceStub = () => ({
      getErrorMsgsForFields: (string) => ({}),
    });
    await TestBed.configureTestingModule({
      declarations: [ DefaultCertificateComponent ],
      providers: [
        MatSnackBar,SnackBarService,OverlayModule,
        { provide: IntercomService, useValue: { getISub: () => of({ customerId: 1 }) } },
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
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
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DefaultCertificateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });
  it('should create', () => {
    expect(component).toBeTruthy();
  });
    // Form initializes with default values and validators on ngOnInit
    it('should initialize form with default values and validators on ngOnInit', function() {
      const errorHandlingService = jasmine.createSpyObj('ErrorHandlingService', ['handleError']);
      const intercomService = jasmine.createSpyObj('IntercomService', ['getISub', 'showToaster']);
      const certificateService = jasmine.createSpyObj('CertificateControllerService', ['fetchCertificateNamesUsingGET']);
      const spinnerService = jasmine.createSpyObj('NgxSpinnerService', ['show', 'hide']);
  
      const component = new DefaultCertificateComponent(
        errorHandlingService,
        intercomService,
        certificateService,
        spinnerService
      );
  
      component.ngOnInit();
  
      expect(component.defaultCertForm).toBeDefined();
      expect(component.defaultCertForm.controls['defaultCertificateName'].valid).toBeFalsy();
      expect(component.defaultCertForm.controls['defaultCA'].valid).toBeFalsy();
    });
        // correctly sets selectedRootName to the event value
        it('should set selectedRootName to the event value when event is provided', function() {
          // Arrange
          const component = new DefaultCertificateComponent(
              jasmine.createSpyObj('ErrorHandlingService', ['']),
              jasmine.createSpyObj('IntercomService', ['']),
              jasmine.createSpyObj('CertificateControllerService', ['']),
              jasmine.createSpyObj('NgxSpinnerService', [''])
          );
          const event = 'testRootCert';
  
          // Act
          component.afterSelectingRootCert(event);
  
          // Assert
          expect(component.selectedRootName).toBe(event);
      });
      // fetches intermediate certificates successfully when valid root certificate name is provided
      it('should fetch intermediate certificates successfully when valid root certificate name is provided', function() {
        const certificateServiceMock = jasmine.createSpyObj('CertificateControllerService', ['fetchCertificateNamesUsingGET']);
        const intercomMock = jasmine.createSpyObj('IntercomService', ['getISub']);
        const spinnerServiceMock = jasmine.createSpyObj('NgxSpinnerService', ['show', 'hide']);
        const errorHandlingServiceMock = jasmine.createSpyObj('ErrorHandlingService', ['handleError']);
    
        const component = new DefaultCertificateComponent(
            errorHandlingServiceMock,
            intercomMock,
            certificateServiceMock,
            spinnerServiceMock
        );
    
        const selectedRootName = 'validRootCert';
        const selectedCustomer = { customerId: 123 };
        localStorage.setItem('selectedCustomer', JSON.stringify(selectedCustomer));
    
        const response = { certificateNames: ['interCert1', 'interCert2'] };
        certificateServiceMock.fetchCertificateNamesUsingGET.and.returnValue({
            subscribe: (callback) => callback(response)
        });
    
        component.getInterMCertificate(selectedRootName);
    
        expect(component.intermediateCertificateOption).toEqual(['interCert1', 'interCert2']);
        expect(certificateServiceMock.fetchCertificateNamesUsingGET).toHaveBeenCalledWith('intermediate', selectedCustomer.customerId, selectedRootName);
    });
        // fetches root certificates successfully for a valid customer
        it('should fetch root certificates successfully for a valid customer', function() {
          const mockCertificateService = jasmine.createSpyObj('CertificateControllerService', ['fetchCertificateNamesUsingGET']);
          const mockIntercomService = jasmine.createSpyObj('IntercomService', ['getISub']);
          const mockSpinnerService = jasmine.createSpyObj('NgxSpinnerService', ['show', 'hide']);
          const mockErrorHandlingService = jasmine.createSpyObj('ErrorHandlingService', ['handleError']);
          const component = new DefaultCertificateComponent(mockErrorHandlingService, mockIntercomService, mockCertificateService, mockSpinnerService);
      
          const mockResponse = { certificateNames: ['cert1', 'cert2'] };
          mockCertificateService.fetchCertificateNamesUsingGET.and.returnValue(of(mockResponse));
      
          spyOn(localStorage, 'getItem').and.returnValue(JSON.stringify({ customerId: 123 }));
      
          component.getRootCertificate();
      
          expect(component.rootCertificateOption).toEqual(['cert1', 'cert2']);
          expect(mockCertificateService.fetchCertificateNamesUsingGET).toHaveBeenCalledWith('root', 123);
        });
            // fetches root certificates successfully for a valid customer
    it('should fetch root certificates successfully for a valid customer', function() {
      const mockCertificateService = jasmine.createSpyObj('CertificateControllerService', ['fetchCertificateNamesUsingGET']);
      const mockIntercomService = jasmine.createSpyObj('IntercomService', ['getISub']);
      const mockSpinnerService = jasmine.createSpyObj('NgxSpinnerService', ['show', 'hide']);
      const mockErrorHandlingService = jasmine.createSpyObj('ErrorHandlingService', ['handleError']);
      const component = new DefaultCertificateComponent(mockErrorHandlingService, mockIntercomService, mockCertificateService, mockSpinnerService);
  
      const mockResponse = { certificateNames: ['cert1', 'cert2'] };
      mockCertificateService.fetchCertificateNamesUsingGET.and.returnValue(of(mockResponse));
  
      spyOn(localStorage, 'getItem').and.returnValue(JSON.stringify({ customerId: 123 }));
  
      component.getRootCertificate();
  
      expect(component.rootCertificateOption).toEqual(['cert1', 'cert2']);
      expect(mockCertificateService.fetchCertificateNamesUsingGET).toHaveBeenCalledWith('root', 123);
    });
        // Successfully saves certificate when all inputs are valid
        it('should save certificate successfully when all inputs are valid', function() {
          const mockSpinnerService = jasmine.createSpyObj('NgxSpinnerService', ['show', 'hide']);
          const mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster']);
          const mockCertificateService = jasmine.createSpyObj('CertificateControllerService', ['defaultCertificateUsingPOST']);
          const mockErrorHandlingService = jasmine.createSpyObj('ErrorHandlingService', ['handleError']);
      
          const component = new DefaultCertificateComponent(
            mockErrorHandlingService,
            mockIntercomService,
            mockCertificateService,
            mockSpinnerService
          );
      
          component.defaultCertForm = new FormGroup({
            defaultCertificateName: new FormControl('validName'),
            defaultCA: new FormControl('validCA')
          });
      
          component.selectedRootName = 'rootCert';
          component.selectInterCnName = 'interCert';
      
          const selectedCustomer = { customerId: 123 };
          spyOn(localStorage, 'getItem').and.returnValue(JSON.stringify(selectedCustomer));
      
          const response = {};
          mockCertificateService.defaultCertificateUsingPOST.and.returnValue(of(response));
      
          component.saveCertificate();
      
          expect(mockSpinnerService.show).toHaveBeenCalled();
          expect(mockCertificateService.defaultCertificateUsingPOST).toHaveBeenCalledWith({
            customerId: 123,
            defaultCaPrefix: 'validCA',
            defaultCnName: 'validName',
            intermediateCnName: 'interCert',
            rootCnName: 'rootCert'
          });
          expect(mockSpinnerService.hide).toHaveBeenCalled();
          expect(mockIntercomService.showToaster).toHaveBeenCalledWith('Generated Successfully', 'Default certificate generated successfully', TOASTER_TYPES.SUCCESS);
        });
            // correctly assigns the event value to selectInterCnName
    it('should correctly assign the event value to selectInterCnName', function() {
      const component = new DefaultCertificateComponent(
        new ErrorHandlingService(null,null),
        new IntercomService(null,null,null,null),
        new CertificateControllerService(null,null,null),
        new NgxSpinnerService()
      );
      const event = 'testEventValue';
      component.afterSelectingIntrCert(event);
      expect(component.selectInterCnName).toBe(event);
    });
        // Successfully saves certificate when all form fields are valid
        it('should successfully save certificate when all form fields are valid', function() {
          const mockSpinnerService = jasmine.createSpyObj('NgxSpinnerService', ['show', 'hide']);
          const mockCertificateService = jasmine.createSpyObj('CertificateControllerService', ['defaultCertificateUsingPOST']);
          const mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster']);
          const mockErrorHandlingService = jasmine.createSpyObj('ErrorHandlingService', ['handleError']);
          const mockFormGroup = new FormGroup({
            defaultCertificateName: new FormControl('validName'),
            defaultCA: new FormControl('validCA')
          });
          const component = new DefaultCertificateComponent(
            mockErrorHandlingService,
            mockIntercomService,
            mockCertificateService,
            mockSpinnerService
          );
          component.defaultCertForm = mockFormGroup;
          component.selectedRootName = 'rootCert';
          component.selectInterCnName = 'interCert';
          localStorage.setItem('selectedCustomer', JSON.stringify({ customerId: 1 }));
      
          const response = {};
          mockCertificateService.defaultCertificateUsingPOST.and.returnValue(of(response));
      
          component.saveCertificate();
      
          expect(mockSpinnerService.show).toHaveBeenCalled();
          expect(mockCertificateService.defaultCertificateUsingPOST).toHaveBeenCalledWith({
            customerId: 1,
            defaultCaPrefix: 'validCA',
            defaultCnName: 'validName',
            intermediateCnName: 'interCert',
            rootCnName: 'rootCert'
          });
          expect(mockSpinnerService.hide).toHaveBeenCalled();
          expect(mockIntercomService.showToaster).toHaveBeenCalledWith('Generated Successfully', 'Default certificate generated successfully', TOASTER_TYPES.SUCCESS);
        });
            // Successfully saves certificate when all form fields are valid
    it('should successfully save certificate when all form fields are valid', function() {
      const mockSpinnerService = jasmine.createSpyObj('NgxSpinnerService', ['show', 'hide']);
      const mockCertificateService = jasmine.createSpyObj('CertificateControllerService', ['defaultCertificateUsingPOST']);
      const mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster']);
      const mockErrorHandlingService = jasmine.createSpyObj('ErrorHandlingService', ['handleError']);
      const mockFormGroup = new FormGroup({
        defaultCertificateName: new FormControl('validName'),
        defaultCA: new FormControl('validCA')
      });
      const component = new DefaultCertificateComponent(
        mockErrorHandlingService,
        mockIntercomService,
        mockCertificateService,
        mockSpinnerService
      );
      component.defaultCertForm = mockFormGroup;
      component.selectedRootName = 'rootCert';
      component.selectInterCnName = 'interCert';
      localStorage.setItem('selectedCustomer', JSON.stringify({ customerId: 1 }));
  
      const response = {};
      mockCertificateService.defaultCertificateUsingPOST.and.returnValue(of(response));
  
      component.saveCertificate();
  
      expect(mockSpinnerService.show).toHaveBeenCalled();
      expect(mockCertificateService.defaultCertificateUsingPOST).toHaveBeenCalledWith({
        customerId: 1,
        defaultCaPrefix: 'validCA',
        defaultCnName: 'validName',
        intermediateCnName: 'interCert',
        rootCnName: 'rootCert'
      });
      expect(mockSpinnerService.hide).toHaveBeenCalled();
      expect(mockIntercomService.showToaster).toHaveBeenCalledWith('Generated Successfully', 'Default certificate generated successfully', TOASTER_TYPES.SUCCESS);
    });
        // Successfully saves certificate when all form fields are valid
        it('should successfully save certificate when all form fields are valid', function() {
          const mockSpinnerService = jasmine.createSpyObj('NgxSpinnerService', ['show', 'hide']);
          const mockCertificateService = jasmine.createSpyObj('CertificateControllerService', ['defaultCertificateUsingPOST']);
          const mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster']);
          const mockErrorHandlingService = jasmine.createSpyObj('ErrorHandlingService', ['handleError']);
          const mockFormGroup = new FormGroup({
            defaultCertificateName: new FormControl('validName'),
            defaultCA: new FormControl('validCA')
          });
          const component = new DefaultCertificateComponent(
            mockErrorHandlingService,
            mockIntercomService,
            mockCertificateService,
            mockSpinnerService
          );
          component.defaultCertForm = mockFormGroup;
          component.selectedRootName = 'rootCert';
          component.selectInterCnName = 'interCert';
          localStorage.setItem('selectedCustomer', JSON.stringify({ customerId: 1 }));
      
          const response = {};
          mockCertificateService.defaultCertificateUsingPOST.and.returnValue(of(response));
      
          component.saveCertificate();
      
          expect(mockSpinnerService.show).toHaveBeenCalled();
          expect(mockCertificateService.defaultCertificateUsingPOST).toHaveBeenCalledWith({
            customerId: 1,
            defaultCaPrefix: 'validCA',
            defaultCnName: 'validName',
            intermediateCnName: 'interCert',
            rootCnName: 'rootCert'
          });
          expect(mockSpinnerService.hide).toHaveBeenCalled();
          expect(mockIntercomService.showToaster).toHaveBeenCalledWith('Generated Successfully', 'Default certificate generated successfully', TOASTER_TYPES.SUCCESS);
        });
          // sets selectInterCnName to the event value
    it('should set selectInterCnName to the event value when event is provided', function() {
      const component = new DefaultCertificateComponent(
        new ErrorHandlingService(null,null),
        new IntercomService(null,null,null,null),
        new CertificateControllerService(null,null,null),
        new NgxSpinnerService()
      );
      const event = 'testEvent';
      component.afterSelectingIntrCert(event);
      expect(component.selectInterCnName).toBe(event);
      expect(component.intermediateValue).toBe(event);
    });  
});
