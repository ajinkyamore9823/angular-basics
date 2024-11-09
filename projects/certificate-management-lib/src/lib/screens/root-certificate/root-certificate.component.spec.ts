import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RootCertificateComponent } from './root-certificate.component';
import { UntypedFormBuilder } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ErrorHandlingService, IntercomService,  } from 'common-lib';
import { CertificateControllerService } from 'api-lib';
import { of,  } from 'rxjs';
import { NgxSpinnerService } from 'ngx-spinner';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { TranslateModule } from '@ngx-translate/core';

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
    certificateService = jasmine.createSpyObj(['getCitiesOfSelectedState']);
    await TestBed.configureTestingModule({
      imports:[TranslateModule.forRoot()],
      declarations: [ RootCertificateComponent ],
      providers: [
        UntypedFormBuilder,MatSnackBar,
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
        { provide: MatDialog, useValue: dialogRef },
        { provide: certificateService, useValue: certificateService },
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

  it('should increment current year when it is less than 10', () => {
    component.dataUploadForm.get('year').setValue(5);
    component.onIncrement();
    expect(component.dataUploadForm.get('year').value).toBe(6);
  });

  it('should not increment current year when it is exactly 10', () => {
    component.dataUploadForm.get('year').setValue(10);
    component.onIncrement();
    expect(component.dataUploadForm.get('year').value).toBe(10);
  });

  it('should not increment current year when it is greater than 10', () => {
    component.dataUploadForm.get('year').setValue(15);
    component.onIncrement();
    expect(component.dataUploadForm.get('year').value).toBe(15);
  });

  it('should increment current year from 0 to 1', () => {
    component.dataUploadForm.get('year').setValue(0);
    component.onIncrement();
    expect(component.dataUploadForm.get('year').value).toBe(1);
  });
  it('should decrement current year when it is greater than 1', () => {
    component.dataUploadForm.get('year').setValue(5);
    component.onDecrement();
    expect(component.dataUploadForm.get('year').value).toBe(4);
  });

  it('should not decrement current year when it is exactly 1', () => {
    component.dataUploadForm.get('year').setValue(1);
    component.onDecrement();
    expect(component.dataUploadForm.get('year').value).toBe(1);
  });

  it('should not decrement current year when it is less than 1', () => {
    component.dataUploadForm.get('year').setValue(0);
    component.onDecrement();
    expect(component.dataUploadForm.get('year').value).toBe(0);
  });

  it('should decrement current year from 100 to 99', () => {
    component.dataUploadForm.get('year').setValue(100);
    component.onDecrement();
    expect(component.dataUploadForm.get('year').value).toBe(99);
  });
  it('should update selectedCityName correctly', () => {
    // Arrange
    const event = { value: 'New York' };
  
    // Act
    component.afterSelectingCity(event);
  
    // Assert
    expect(component.selectedCityName).toBe('New York');
  });
  
  it('should handle null event value', () => {
    // Arrange
    const event = { value: null };
  
    // Act
    component.afterSelectingCity(event);
  
    // Assert
    expect(component.selectedCityName).toBeNull();
  });
  
  it('should handle empty event value', () => {
    // Arrange
    const event = { value: '' };
  
    // Act
    component.afterSelectingCity(event);
  
    // Assert
    expect(component.selectedCityName).toBe('');
  });
  
  it('should handle multiple event calls', () => {
    // Arrange
    const event1 = { value: 'Los Angeles' };
    const event2 = { value: 'Chicago' };
  
    // Act
    component.afterSelectingCity(event1);
    component.afterSelectingCity(event2);
  
    // Assert
    expect(component.selectedCityName).toBe('Chicago');
  });
  it('should update selectedStateName and selectedStateCode correctly and call getCitiesOfSelectedState', () => {
    // Arrange
    const event = { value: 'California' };
    const selectedState = { stateName: 'California', stateCode: 'CA' };
    spyOn(component, 'getCitiesOfSelectedState');
  
    // Mocking this.states for the test
    component.states = [selectedState];
  
    // Act
    component.afterSelectingState(event);
  
    // Assert
    expect(component.selectedStateName).toBe('California');
    expect(component.selectedStateCode).toBe('CA');
    expect(component.getCitiesOfSelectedState).toHaveBeenCalled();
  });
  
  // it('should handle state not found in this.states', () => {
  //   // Arrange
  //   const event = { value: 'Nonexistent State' };
  //   spyOn(component, 'getCitiesOfSelectedState');
  
  //   // Mocking this.states for the test
  //   component.states = [{ stateName: 'California', stateCode: 'CA' }];
  
  //   // Act
  //   component.afterSelectingState(event);
  
  //   // Assert
  //   expect(component.selectedStateName).toBe('');
  //   expect(component.selectedStateCode).toBe('');
  //   expect(component.selectedStateCode).toBeUndefined();
  //   expect(component.selectedStateName).toBeUndefined();
  //   expect(component.getCitiesOfSelectedState).not.toHaveBeenCalled();
  // });
  
  it('should handle edge cases', () => {
    // Arrange
    const event = { value: '' }; // Empty string event value
    spyOn(component, 'getCitiesOfSelectedState');
  
    // Mocking this.states for the test
    component.states = [{ stateName: '', stateCode: 'XX' }];
  
    // Act
    component.afterSelectingState(event);
  
    // Assert
    expect(component.selectedStateName).toBe('');
    expect(component.selectedStateCode).toBe('XX');
    expect(component.getCitiesOfSelectedState).toHaveBeenCalled();
  });
    //   // filters countries correctly when event matches some country names
    //   it('should filter countries correctly when event matches some country names', function() {
    //     const component = new RootCertificateComponent(null, null, null, null, null, null);
    //     component.filterCountries = [
    //       { countryName: 'United States' },
    //       { countryName: 'Canada' },
    //       { countryName: 'Mexico' }
    //     ];
    //     component.filterAllCountries('united');
    //     expect(component.countries).toEqual([{ countryName: 'United States' }]);
    //   });
    //   // filters states correctly with a matching substring
    //   it('should filter states correctly when a matching substring is provided', function() {
    //     const component = new RootCertificateComponent(null, null, null, null, null, null);
    //     component.filterStates = [
    //       {  stateName: 'New York' },
    //       { stateName: 'California' },
    //       { stateName: 'New Jersey' }
    //     ];
    //     component.filterAllStates('new');
    //     expect(component.states).toEqual([
    //       { stateName: 'New York' },
    //       { stateName: 'New Jersey' }
    //     ]);
    //   });

    //   // filters cities correctly when event matches some city names
    //   it('should filter cities correctly when event matches some city names', function() {
    //     const rootCertificateComponent = new RootCertificateComponent(null, null, null, null, null, null);
    //     rootCertificateComponent.filterCities = ['New York', 'Los Angeles', 'Chicago'];
    //     const event = 'new';
    //     rootCertificateComponent.filterAllCities(event);
    //     expect(rootCertificateComponent.cities).toEqual(['New York']);
    //   });
    //   // resets countries list to initial state
    // it('should reset countries list to initial state when onClose is called', function() {
    //   component.filterCountries = [{ countryName: 'Country1' }, { countryName: 'Country2' }];
    //   component.countries = [];
    //   component.onClose();
    //   expect(component.countries).toEqual(component.filterCountries);
    // });
    //     // updates selectedCountryName with the correct country name from the event
    //     it('should update selectedCountryName with the correct country name from the event', function() {
    //       const formBuilder = jasmine.createSpyObj('FormBuilder', ['group']);
    //       const errorHandlingService = jasmine.createSpyObj('ErrorHandlingService', ['handleError']);
    //       const certificateService = jasmine.createSpyObj('CertificateControllerService', ['getAllCountriesUsingGET', 'getAllStatesInCountryUsingGET']);
    //       const intercom = jasmine.createSpyObj('IntercomService', ['getISub']);
    //       const dialog = jasmine.createSpyObj('MatDialog', ['open']);
    //       const spinnerService = jasmine.createSpyObj('NgxSpinnerService', ['show', 'hide']);
      
    //       const component = new RootCertificateComponent(formBuilder, errorHandlingService, certificateService, intercom, dialog, spinnerService);
      
    //       component.countries = [{ countryName: 'United States', iso2Code: 'US' }];
      
    //       const event = { value: 'United States' };
    //       component.afterSelectingCountry(event);
      
    //       expect(component.selectedCountryName).toBe('United States');
    //       expect(component.selectedCountryCode).toBe('US');
    //       expect(component.selectedCityName).toBe(null)
    //       expect(component.selectedCountryName).toBeUndefined();
    //       expect(component.selectedCountryCode).toBeUndefined();
    //   });
         // form fields are reset to initial values
    // it('should reset form fields to initial values when invoked', function() {
    //   const formBuilder = new FormBuilder();
     
    //   component.createForm();
    //   component.dataUploadForm.setValue({
    //     rootName: 'testRoot',
    //     organizationName: 'testOrg',
    //     year: 5,
    //     days: '1825 days',
    //     countryName: 'testCountry',
    //     stateName: 'testState',
    //     cityName: 'testCity',
    //     prefixName: 'testPrefix'
    //   });
    //   component.resetFormValues();
    //   expect(component.dataUploadForm.value).toEqual({
    //     rootName: '',
    //     organizationName: '',
    //     year: 1,
    //     days: '365 days',
    //     countryName: '',
    //     stateName: '',
    //     cityName: '',
    //     prefixName: ''
    //   });
    //   expect(component.states).toEqual([]);
    //   expect(component.filterStates).toEqual([]);
    //   expect(component.cities).toEqual([]);
    //   expect(component.filterCities).toEqual([]);
    //   expect(component.selectedCountryName).toBeNull();
    //   expect(component.selectedStateName).toBeNull();
    //   expect(component.selectedCityName).toBeNull();
    //   expect(component.selectedCountryCode).toBeNull();
    //   expect(component.selectedStateCode).toBeNull();
    // }); 
});
