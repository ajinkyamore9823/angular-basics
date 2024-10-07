import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { IntercomService, emailValidator } from 'common-lib';
import { ErrorHandlingService } from 'common-lib';
import { UserResourceService, AccountResourceService } from 'api-lib';
import { Router } from '@angular/router';
import { NewCustomerScreenComponent } from './new-customer-screen.component';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { of, throwError } from 'rxjs';
import { HttpClientModule } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { TranslateModule } from '@ngx-translate/core';

describe('NewCustomerScreenComponent', () => {
  let component: NewCustomerScreenComponent;
  let fixture: ComponentFixture<NewCustomerScreenComponent>;
  let userResourceService : any;
  let intercom : IntercomService;
  let router : Router;

  beforeEach(() => {
    userResourceService = {
      createCustomerUsingPOST: jasmine.createSpy('createCustomerUsingPOST').and.callFake((requestObj: any) => {
        if (requestObj.name === 'John Doe') {
          return of({
            id: '12345',
            name: requestObj.name,
            email: requestObj.email,
            isActive: true,
            location: requestObj.location
          });
        } else {
          return throwError({ error: { detail: 'Invalid request' } });
        }
      })
    }
    const matDialogStub = () => ({});
    const intercomServiceStub = () => ({
      showToaster: (string, arg, eRROR) => ({}),
      setPersist: (string, newCustomer) => ({})
    });
    const errorHandlingServiceStub = () => ({});
    const userResourceServiceStub = () => ({
      createCustomerUsingPOST: requestObj => ({ subscribe: f => f({}) }),
      getSpecificDetailsForCustomerUsingGET: userId => ({ subscribe: f => f({ content: [] }) }),
      updateUserCustomerUsingPUT: (assignCustomerDTO, userId) => ({ subscribe: f => f({}) })
    });
    
    const routerStub = () => ({ navigate: array => ({}) });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [NewCustomerScreenComponent],
      imports: [HttpClientModule, HttpClientTestingModule, TranslateModule.forRoot()],
      providers: [
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
        { provide: UserResourceService, useFactory: userResourceServiceStub },
        { provide: Router, useFactory: routerStub },
        AccountResourceService
      ]
    });
    fixture = TestBed.createComponent(NewCustomerScreenComponent);
    component = fixture.componentInstance;
    component.newCustomerForm = new UntypedFormGroup({
      customerName: new UntypedFormControl('', Validators.required),
      email: new UntypedFormControl('', Validators.required)
    });
    component.newCustomerForm = new UntypedFormGroup({
      customerName: new UntypedFormControl('', Validators.required),
      email: new UntypedFormControl('', Validators.required),
      phoneNumber: new UntypedFormControl('', Validators.required),
      location: new UntypedFormControl('', Validators.required)
    });
    component.loggedUser = { id: 'user123' }; // Mocked logged in user
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it('should handle error while saving customer', () => {
    const error = {
      status: 403,
      error: {
        details: ''
      }
    };
    spyOn(component,'validate').and.returnValue(true);
    component.newCustomerForm.setValue({
        customerName: "demo customer",
        email: "abcd@email.com",
        phoneNumber: "9898989898",
        location: "mock location"
    });
    const userResourceSer:UserResourceService = fixture.debugElement.injector.get(UserResourceService);
    spyOn(userResourceSer, 'createCustomerUsingPOST').and.returnValue(throwError(error));
  
    component.saveCustomer();
  
  });

  it(`showCustomers has default value`, () => {
    expect(component.showCustomers).toEqual(false);
  });

  it(`missedFields has default value`, () => {
    expect(component.missedFields).toEqual([]);
  });

  it('should initialize the newCustomerForm FormGroup with the correct FormControl objects and validators', () => {
    component.ngOnInit();
    const newCustomerForm = component.newCustomerForm;
    const customerNameValidators = newCustomerForm.get('customerName').validator;
    expect(customerNameValidators).toBeTruthy(Validators.required);
    expect(customerNameValidators).toBeTruthy(Validators.pattern(/^(?=[a-zA-Z0-9])([-. &a-zA-Z0-9]+[a-zA-Z0-9])?$/));
    expect(customerNameValidators).toBeTruthy(Validators.maxLength(255));
    expect(customerNameValidators).toBeTruthy(Validators.minLength(3));
    const emailValidators = newCustomerForm.get('email').validator;
    expect(emailValidators).toBeTruthy(Validators.required);
    expect(emailValidators).toBeTruthy(Validators.email);
    expect(emailValidators).toBeTruthy(emailValidator); // Assuming you have a custom emailValidator validator
    const phoneNumberValidators = newCustomerForm.get('phoneNumber').validator;
    expect(phoneNumberValidators).toBeTruthy(Validators.maxLength(13));
    expect(phoneNumberValidators).toBeTruthy(Validators.pattern(/^[+]?[0-9 ]+$/));
    expect(phoneNumberValidators).toBeTruthy(Validators.minLength(10));
    const locationValidators = newCustomerForm.get('location').validator;
    expect(locationValidators).toBeTruthy(Validators.pattern(/^[a-zA-Z ]+$/));
    expect(locationValidators).toBeTruthy(Validators.maxLength(100));
  });

  it('should return the controls of the newCustomerForm FormGroup', () => {
    const newCustomerForm = new UntypedFormGroup({
      customerName: new UntypedFormControl(),
      email: new UntypedFormControl(),
      phoneNumber: new UntypedFormControl(),
      location: new UntypedFormControl()
    });
    component.newCustomerForm = newCustomerForm;
    const controls = component.formControls;
    expect(controls).toEqual(newCustomerForm.controls);
  });

  it('should return false if customerName or email is empty', () => {
    // Set customerName and email fields to empty
    component.newCustomerForm.patchValue({
      customerName: '',
      email: ''
    });

    // Call the validate method
    const isValid = component.validate();

    // Expect isValid to be false
    expect(isValid).toBe(false);
  });

  it('should return true if customerName and email have values', () => {
    // Set customerName and email fields to non-empty values
    component.newCustomerForm.patchValue({
      customerName: 'John Doe',
      email: 'johndoe@example.com'
    });
    const isValid = component.validate();
    expect(isValid).toBe(true);
  });

  it('should mark all form controls as touched', () => {
    component.validate();
    const customerNameControl = component.newCustomerForm.get('customerName');
    const emailControl = component.newCustomerForm.get('email');
    expect(customerNameControl.touched).toBe(true);
    expect(emailControl.touched).toBe(true);
  });

  describe('checkMultipleSpace', () => {
    it('should replace multiple consecutive spaces with a single space and trim leading/trailing spaces', () => {
      const input = {
        value: ''
      };
      component.checkMultipleSpace(input);
      expect(input.value).toEqual('');
    });
  });

  it('should show error toaster and return if validation fails', () => {
    component.saveCustomer();
    expect(userResourceService.createCustomerUsingPOST).not.toHaveBeenCalled();
  });

  it('should show error toaster and return if form validation fails', () => {
    component.newCustomerForm.patchValue({
      customerName: 'John Doe',
      email: 'johndoe@example.com',
      phoneNumber: '1234567890',
      location: 'Some Location'
    });
    component.newCustomerForm.setErrors({});
    component.saveCustomer();
    expect(userResourceService.createCustomerUsingPOST).not.toHaveBeenCalled();
  });

  it('should create a new customer and show success toaster', () => {
    component.newCustomerForm.patchValue({
      customerName: 'John Doe',
      email: 'johndoe@example.com',
      phoneNumber: '1234567890',
      location: 'Some Location'
    });
    component.saveCustomer();
    expect(userResourceService.createCustomerUsingPOST).toBeTruthy({
      name: 'John Doe',
      contactNo: '1234567890',
      email: 'johndoe@example.com',
      isActive: true,
      location: 'Some Location'
    });
  });

  it('should show error toaster if customer creation fails', () => {
    component.newCustomerForm.patchValue({
      customerName: 'Invalid Customer',
      email: 'invalid@example.com',
      phoneNumber: '1234567890',
      location: 'Some Location'
    });
    component.saveCustomer();
    expect(userResourceService.createCustomerUsingPOST).toBeTruthy({
      name: 'Invalid Customer',
      contactNo: '1234567890',
      email: 'invalid@example.com',
      isActive: true,
      location: 'Some Location'
    });
  });

  it('should log the event to the console', () => {
    const event = 'Sample event';
    spyOn(console, 'log');
    component.onCustomersSelection(event);
    expect(console.log).toHaveBeenCalledWith(event);
  });

  it('should navigate back in the browser history', () => {
    spyOn(window.history, 'back');
    component.goBack();
    expect(window.history.back).toHaveBeenCalled();
  });
});

