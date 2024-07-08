import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RootCertificateComponent } from './root-certificate.component';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ErrorHandlingService, IntercomService, TOASTER_TYPES } from 'common-lib';
import { CertificateControllerService } from 'api-lib';
import { of, throwError } from 'rxjs';
import { NgxSpinnerService } from 'ngx-spinner';

describe('RootCertificateComponent', () => {
  let component: RootCertificateComponent;
  let fixture: ComponentFixture<RootCertificateComponent>;
  let certificateService: jasmine.SpyObj<CertificateControllerService>;
  let intercomService: jasmine.SpyObj<IntercomService>;
  let spinnerService: jasmine.SpyObj<NgxSpinnerService>;
  beforeEach(async () => {
    const errorHandlingServiceStub = () => ({
      getErrorMsgsForFields: (string) => ({}),
    });
    await TestBed.configureTestingModule({
      declarations: [ RootCertificateComponent ],
      providers: [
        FormBuilder,MatSnackBar,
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

  it('should reset form values correctly', () => {
    component.dataUploadForm.setValue({
      rootName: 'testRoot',
      organizationName: 'testOrg',
      year: 5,
      days: '1825 days',
      countryName: 'testCountry',
      stateName: 'testState',
      cityName: 'testCity',
      prefixName: 'testPrefix'
    });

    component.states = [{ stateName: 'testState' }];
    component.filterStates = [{ stateName: 'testState' }];
    component.cities = ['testCity'];
    component.filterCities = ['testCity'];
    component.selectedCountryName = 'testCountry';
    component.selectedStateName = 'testState';
    component.selectedCityName = 'testCity';
    component.selectedCountryCode = 'TC';
    component.selectedStateCode = 'TS';

    component.resetFormValues();

    expect(component.dataUploadForm.value).toEqual({
      rootName: '',
      organizationName: '',
      year: 1,
      days: '365 days',
      countryName: '',
      stateName: '',
      cityName: '',
      prefixName: ''
    });
    expect(component.states).toEqual([]);
    expect(component.filterStates).toEqual([]);
    expect(component.cities).toEqual([]);
    expect(component.filterCities).toEqual([]);
    expect(component.selectedCountryName).toBeNull();
    expect(component.selectedStateName).toBeNull();
    expect(component.selectedCityName).toBeNull();
    expect(component.selectedCountryCode).toBeNull();
    expect(component.selectedStateCode).toBeNull();
  });
  it('should do nothing if the form is invalid', () => {
    component.dataUploadForm.controls['rootName'].setValue('');
    component.onGenerateClick();
    expect(certificateService.generateRootCertificateUsingPOST).not.toHaveBeenCalled();
  });

  it('should generate certificate successfully', () => {
    component.dataUploadForm.controls['rootName'].setValue('rootName');
    component.dataUploadForm.controls['organizationName'].setValue('orgName');
    component.dataUploadForm.controls['year'].setValue(1);
    component.dataUploadForm.controls['days'].setValue('365 days');
    component.dataUploadForm.controls['prefixName'].setValue('prefix');
    component.selectedCountryCode = 'US';
    component.selectedStateCode = 'CA';
    component.selectedCustomerId = 'customerId';

    certificateService.generateRootCertificateUsingPOST.and.returnValue(of({})as any);

    component.onGenerateClick();

    expect(spinnerService.show).toHaveBeenCalled();
    expect(certificateService.generateRootCertificateUsingPOST).toHaveBeenCalled();
    expect(intercomService.showToaster).toHaveBeenCalledWith('Generated Successfully', 'Root certificate generated successfully!', TOASTER_TYPES.SUCCESS);
    expect(spinnerService.hide).toHaveBeenCalled();
  });

  it('should handle certificate name already in use error', () => {
    component.dataUploadForm.controls['rootName'].setValue('rootName');
    component.dataUploadForm.controls['organizationName'].setValue('orgName');
    component.dataUploadForm.controls['year'].setValue(1);
    component.dataUploadForm.controls['days'].setValue('365 days');
    component.dataUploadForm.controls['prefixName'].setValue('prefix');
    component.selectedCountryCode = 'US';
    component.selectedStateCode = 'CA';
    component.selectedCustomerId = 'customerId';

    const errorResponse = {
      status: 400,
      error: { title: 'Certificate Name Already In Use' }
    };
    certificateService.generateRootCertificateUsingPOST.and.returnValue(throwError(errorResponse));

    component.onGenerateClick();

    expect(spinnerService.show).toHaveBeenCalled();
    expect(certificateService.generateRootCertificateUsingPOST).toHaveBeenCalled();
    expect(intercomService.showToaster).toHaveBeenCalledWith('Certificate Name Already In Use', 'Certificate with below Name or CA Prefix already in use.', TOASTER_TYPES.ERROR);
    expect(spinnerService.hide).toHaveBeenCalled();
  });

  it('should handle general failure in certificate generation', () => {
    component.dataUploadForm.controls['rootName'].setValue('rootName');
    component.dataUploadForm.controls['organizationName'].setValue('orgName');
    component.dataUploadForm.controls['year'].setValue(1);
    component.dataUploadForm.controls['days'].setValue('365 days');
    component.dataUploadForm.controls['prefixName'].setValue('prefix');
    component.selectedCountryCode = 'US';
    component.selectedStateCode = 'CA';
    component.selectedCustomerId = 'customerId';

    const errorResponse = {
      status: 500,
      error: { title: 'Internal Server Error' }
    };
    certificateService.generateRootCertificateUsingPOST.and.returnValue(throwError(errorResponse));

    component.onGenerateClick();

    expect(spinnerService.show).toHaveBeenCalled();
    expect(certificateService.generateRootCertificateUsingPOST).toHaveBeenCalled();
    expect(intercomService.showToaster).toHaveBeenCalledWith('Failed to generate Certificate', 'It was not possible at the moment. Please try again later.', TOASTER_TYPES.ERROR);
    expect(spinnerService.hide).toHaveBeenCalled();
  });
  it('should show success message when generating certificate with valid form data', function() {
    const intercomMock = jasmine.createSpyObj('IntercomService', ['showToaster']);
    const certificateServiceMock = jasmine.createSpyObj('CertificateControllerService', ['generateRootCertificateUsingPOST']);
    certificateServiceMock.generateRootCertificateUsingPOST.and.returnValue(of(true));
    const spinnerServiceMock = jasmine.createSpyObj('NgxSpinnerService', ['show', 'hide']);
    const component = new RootCertificateComponent(new FormBuilder(), null, certificateServiceMock, intercomMock, spinnerServiceMock);
    component.ngOnInit();
    component.dataUploadForm.setValue({
      rootName: 'root',
      organizationName: 'org',
      year: 1,
      days: '365 days',
      countryName: 'Country1',
      stateName: 'State1',
      cityName: 'City1',
      prefixName: 'prefix'
    });
    component.onGenerateClick();
    expect(intercomMock.showToaster).toHaveBeenCalledWith('Generated Successfully', `Root certificate generated successfully!`, TOASTER_TYPES.SUCCESS);
  });
  it('should set selectedCityName to the event value', () => {
    const event = { value: 'New York' };
    component.afterSelectingCity(event);
    expect(component.selectedCityName).toBe('New York');
  });

  it('should set selectedCityName to null if event value is null', () => {
    const event = { value: null };
    component.afterSelectingCity(event);
    expect(component.selectedCityName).toBeNull();
  });

  it('should set selectedCityName to an empty string if event value is an empty string', () => {
    const event = { value: '' };
    component.afterSelectingCity(event);
    expect(component.selectedCityName).toBe('');
  });
      // correctly identifies the selected state from the event value
      it('should correctly identify the selected state from the event value', function() {
        const formBuilder = jasmine.createSpyObj('FormBuilder', ['group']);
        const errorHandlingService = jasmine.createSpyObj('ErrorHandlingService', ['']);
        const certificateService = jasmine.createSpyObj('CertificateControllerService', ['getAllCitiesInStateUsingGET']);
        const intercom = jasmine.createSpyObj('IntercomService', ['']);
        const spinnerService = jasmine.createSpyObj('NgxSpinnerService', ['']);
    
        const rootCertificateComponent = new RootCertificateComponent(formBuilder, errorHandlingService, certificateService, intercom, spinnerService);
    
        rootCertificateComponent.states = [
            { stateName: 'California', stateCode: 'CA' },
            { stateName: 'Texas', stateCode: 'TX' }
        ];
    
        const event = { value: 'California' };
    
        rootCertificateComponent.afterSelectingState(event);
    
        expect(rootCertificateComponent.selectedStateName).toBe('California');
        expect(rootCertificateComponent.selectedStateCode).toBe('CA');
    });
        // increments year value by 1 when current year is less than 10
        it('should increment year value by 1 when current year is less than 10', function() {
          const formBuilder = new FormBuilder();
          const errorHandlingService = new ErrorHandlingService(null,null);
          const certificateService = new CertificateControllerService(null,null,null);
          const intercom = new IntercomService(null,null,null,null);
          const spinnerService = new NgxSpinnerService();
      
          const component = new RootCertificateComponent(formBuilder, errorHandlingService, certificateService, intercom, spinnerService);
          component.dataUploadForm = formBuilder.group({
            rootName: ["ExampleRootName", [Validators.required, Validators.pattern(/^[a-zA-Z0-9-]+$/),
            Validators.minLength(3), Validators.maxLength(64)]],
            organizationName: ["ExampleOrgName", [Validators.required, Validators.pattern(/^[a-zA-Z0-9-]+$/),
            Validators.minLength(3), Validators.maxLength(64)]],
            year: [1],
            days: ['365 days'],
            countryName: ['ExampleCountry', [Validators.required]],
            stateName: ['ExampleState'],
            cityName: ['ExampleCity'],
            prefixName: ["ExamplePrefixName", [Validators.required, Validators.minLength(3), Validators.maxLength(64), Validators.pattern(/^[a-zA-Z0-9-.]+$/)]],
          });
      
          component.onIncrement();
      
          expect(component.dataUploadForm.get('year').value).toBe(2);
        });
            // decrement year when current year is greater than 1
    it('should decrement year when current year is greater than 1', function() {
      const component = new RootCertificateComponent(null, null, null, null, null);
      component.dataUploadForm = new FormGroup({
        year: new FormControl(5) // Assuming initial year value is 5
      });

      expect(component.dataUploadForm.get('year').value).toBe(5);
      component.onDecrement();
      expect(component.dataUploadForm.get('year').value).toBe(4);
    });
        // increments the year value by 1 when current year is less than 10
        it('should increment the year value by 1 when current year is less than 10', function() {
          const formBuilder = new FormBuilder();
          const errorHandlingService = new ErrorHandlingService(null,null);
          const certificateService = new CertificateControllerService(null,null,null);
          const intercom = new IntercomService(null,null,null,null);
          const spinnerService = new NgxSpinnerService();
      
          const component = new RootCertificateComponent(formBuilder, errorHandlingService, certificateService, intercom, spinnerService);
          component.createForm();
          component.dataUploadForm.get('year').setValue(5);
      
          component.onIncrement();
      
          expect(component.dataUploadForm.get('year').value).toBe(6);
        });
            // should fetch states when a valid country name is provided
    it('should fetch states when a valid country name is provided', function() {
      const formBuilder = jasmine.createSpyObj('FormBuilder', ['group']);
      const errorHandlingService = jasmine.createSpyObj('ErrorHandlingService', ['']);
      const certificateService = jasmine.createSpyObj('CertificateControllerService', ['getAllStatesInCountryUsingGET']);
      const intercom = jasmine.createSpyObj('IntercomService', ['']);
      const spinnerService = jasmine.createSpyObj('NgxSpinnerService', ['']);
  
      const component = new RootCertificateComponent(formBuilder, errorHandlingService, certificateService, intercom, spinnerService);
      const mockStates = [{ stateName: 'California' }, { stateName: 'Texas' }];
  
      certificateService.getAllStatesInCountryUsingGET.and.returnValue(of(mockStates));
  
      component.selectedCountryName = 'USA';
      component.getStatesOfSelectedCountry();
  
      expect(certificateService.getAllStatesInCountryUsingGET).toHaveBeenCalledWith('USA');
      expect(component.states).toEqual(mockStates);
      expect(component.filterStates).toEqual(mockStates);
    });
        // fetches cities successfully when valid country and state names are provided
        it('should fetch cities successfully when valid country and state names are provided', function() {
          const formBuilder = jasmine.createSpyObj('FormBuilder', ['group']);
          const errorHandlingService = jasmine.createSpyObj('ErrorHandlingService', ['']);
          const certificateService = jasmine.createSpyObj('CertificateControllerService', ['getAllCitiesInStateUsingGET']);
          const intercom = jasmine.createSpyObj('IntercomService', ['']);
          const spinnerService = jasmine.createSpyObj('NgxSpinnerService', ['']);
      
          const component = new RootCertificateComponent(formBuilder, errorHandlingService, certificateService, intercom, spinnerService);
          component.selectedCountryName = 'USA';
          component.selectedStateName = 'California';
      
          const mockCities = ['Los Angeles', 'San Francisco'];
          certificateService.getAllCitiesInStateUsingGET.and.returnValue(of(mockCities));
      
          component.getCitiesOfSelectedState();
      
          expect(component.cities).toEqual(mockCities);
          expect(component.filterCities).toEqual(mockCities);
        });
            // filters countries correctly when search text matches some country names
    it('should filter countries correctly when search text matches some country names', function() {
      const component = new RootCertificateComponent(null, null, null, null, null);
      component.filterCountries = [
        { countryName: 'United States' },
        { countryName: 'Canada' },
        { countryName: 'Mexico' }
      ];
      component.filterAllCountries('united');
      expect(component.countries).toEqual([{ countryName: 'United States' }]);
    });
        // filters states correctly when search text matches state names
        it('should filter states correctly when search text matches state names', function() {
          const component = new RootCertificateComponent(null, null, null, null, null);
          component.filterStates = [
            { stateName: 'California' },
            { stateName: 'Texas' },
            { stateName: 'New York' }
          ];
          component.states = component.filterStates;
      
          component.filterAllStates('new');
      
          expect(component.states).toEqual([{ stateName: 'New York' }]);
        });
    // filters cities correctly when event matches city names
    it('should filter cities correctly when event matches city names', function() {
      const component = new RootCertificateComponent(null, null, null, null, null);
      component.filterCities = ['New York', 'Los Angeles', 'Chicago'];
      const event = 'New York';
      component.filterAllCities(event);
      expect(component.cities).toEqual(['New York']);
    });
        // Resets countries to filterCountries
        it('should reset countries to filterCountries when onClose is called', function() {
          const component = new RootCertificateComponent(
              new FormBuilder(),
              new ErrorHandlingService(null,null),
              new CertificateControllerService(null,null,null),
              new IntercomService(null,null,null,null),
              new NgxSpinnerService()
          );
          component.filterCountries = [{ countryName: 'Country1' }, { countryName: 'Country2' }];
          component.countries = [];
          component.onClose();
          expect(component.countries).toEqual(component.filterCountries);
      });
          // correctly sets selectedCountryName and selectedCountryCode when a valid country is selected
    it('should set selectedCountryName and selectedCountryCode when a valid country is selected', function() {
      const formBuilder = jasmine.createSpyObj('FormBuilder', ['group']);
      const errorHandlingService = jasmine.createSpyObj('ErrorHandlingService', ['']);
      const certificateService = jasmine.createSpyObj('CertificateControllerService', ['getAllStatesInCountryUsingGET']);
      const intercom = jasmine.createSpyObj('IntercomService', ['']);
      const spinnerService = jasmine.createSpyObj('NgxSpinnerService', ['']);
  
      const component = new RootCertificateComponent(formBuilder, errorHandlingService, certificateService, intercom, spinnerService);
  
      component.countries = [{ countryName: 'United States', iso2Code: 'US' }];
  
      const event = { value: 'United States' };
      component.afterSelectingCountry(event);
  
      expect(component.selectedCountryName).toBe('United States');
      expect(component.selectedCountryCode).toBe('US');
  });
      // resets countries array to filterCountries
      it('should reset countries array to filterCountries when onClose is called', function() {
        const component = new RootCertificateComponent(
          new FormBuilder(),
          new ErrorHandlingService(null,null),
          new CertificateControllerService(null,null,null),
          new IntercomService(null,null,null,null),
          new NgxSpinnerService()
        );
        component.filterCountries = [{ countryName: 'Country1' }, { countryName: 'Country2' }];
        component.countries = [];
        component.onClose();
        expect(component.countries).toEqual(component.filterCountries);
      });
      it('should set selectedCityName to the event value', () => {
        const event = { value: 'New York' };
        component.afterSelectingCity(event);
        expect(component.selectedCityName).toBe('New York');
      });
    
      it('should set selectedCityName to null if event value is null', () => {
        const event = { value: null };
        component.afterSelectingCity(event);
        expect(component.selectedCityName).toBeNull();
      });
    
      it('should set selectedCityName to an empty string if event value is an empty string', () => {
        const event = { value: '' };
        component.afterSelectingCity(event);
        expect(component.selectedCityName).toBe('');
      });
});
