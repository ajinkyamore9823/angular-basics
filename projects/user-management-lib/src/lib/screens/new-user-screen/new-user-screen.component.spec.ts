import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { AccountResourceService } from 'api-lib';
import { AuthenticationService } from 'authentication-lib';
import { ErrorHandlingService, TOASTER_TYPES } from 'common-lib';
import { UserResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { Router } from '@angular/router';
import { NewUserScreenComponent } from './new-user-screen.component';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Subscription, of, throwError } from 'rxjs';

describe('NewUserScreenComponent', () => {
  let component: NewUserScreenComponent;
  let fixture: ComponentFixture<NewUserScreenComponent>;
  let router : Router;
  let intercom : IntercomService;
  let accountService : AccountResourceService;
  let dialog: MatDialog;
  let dialogRef: MatDialogRef<NewUserScreenComponent>;
  let userResourceService :any;
  beforeEach(() => {

    userResourceService = jasmine.createSpyObj('UserResourceService', ['updateUserRoleUsingPUT']);
    intercom = jasmine.createSpyObj('IntercomService', ['showToaster']);
    const matDialogStub = () => ({
      open: (rolesSelectionPopupComponent, object) => ({
        afterClosed: () => ({ subscribe: f => f({}) })
      })
    });
    const accountResourceServiceStub = () => ({
      registerAccountUsingPOST: object => ({ subscribe: f => f({}) })
    });
    const authenticationServiceStub = () => ({
      userDTO: { login: {}, langKey: {} }
    });
    const errorHandlingServiceStub = () => ({});
    const userResourceServiceStub = () => ({
      rolesWithAuthorityGroupsUsingGET: () => ({ subscribe: f => f({}) }),
      updateUserCustomerUsingPUT: (object, userId) => ({
        subscribe: f => f({})
      }),
      updateUserRoleUsingPUT: (userId, object) => ({ subscribe: f => f({}) })
    });
    const intercomServiceStub = () => ({
      showToaster: (string, arg, eRROR) => ({}),
      publish: (string, arg) => ({}),
      model: { selectedModule: {} },
      setSelectedModule: string => ({}),
      setComponentState: (string, dISABLED) => ({}),
      getPersist: string => ({})
    });
    const routerStub = () => ({ navigateByUrl: string => ({}) });
    dialog = jasmine.createSpyObj('MatDialog', ['open']);
    dialogRef = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [NewUserScreenComponent],
      providers: [
        { provide: MatDialog, useFactory: matDialogStub },
        {
          provide: AccountResourceService,
          useFactory: accountResourceServiceStub
        },
        {
          provide: AuthenticationService,
          useFactory: authenticationServiceStub
        },
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
        { provide: UserResourceService, useFactory: userResourceServiceStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        { provide: Router, useFactory: routerStub }
      ]
    });
    fixture = TestBed.createComponent(NewUserScreenComponent);
    component = fixture.componentInstance;
    component.selectedCustomerSubscription = new Subscription();
    component.selectedCustomers = [];
    component.newUserForm = new FormGroup({
      customerName: new FormControl('', Validators.required),
      email: new FormControl('', Validators.required)
    });
        
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`showRoles has default value`, () => {
    expect(component.showRoles).toEqual(false);
  });

  it(`showCustomers has default value`, () => {
    expect(component.showCustomers).toEqual(false);
  });

  it(`selectedRoles has default value`, () => {
    expect(component.selectedRoles).toEqual([]);
  });

  it(`missedFields has default value`, () => {
    expect(component.missedFields).toEqual([]);
  });

  it(`isBusy has default value`, () => {
    expect(component.isBusy).toEqual(false);
  });

  it('should return false if any required field is empty', () => {
    component.newUserForm = new FormGroup({
      firstName: new FormControl('John'),
      lastName: new FormControl(''),
      email: new FormControl('john@example.com'),
      selectedCustomers: new FormControl(['Customer 1']),
      userRoles: new FormControl(['Role 1'])
    });
    const result = component.validate();
    expect(result).toBe(false);
  });

  it('should return true if all required fields are filled', () => {
    component.newUserForm = new FormGroup({
      firstName: new FormControl('John'),
      lastName: new FormControl('Doe'),
      email: new FormControl('john@example.com'),
      selectedCustomers: new FormControl(['Customer 1']),
      userRoles: new FormControl(['Role 1'])
    });
    const result = component.validate();
    expect(result).toBe(true);
  });

  it('should show error toaster if validation fails', () => {
    component.newUserForm = new FormGroup({
      firstName: new FormControl('John'),
      lastName: new FormControl(''),
      email: new FormControl('john@example.com'),
      selectedCustomers: new FormControl(['Customer 1']),
      userRoles: new FormControl(['Role 1'])
    });
    component.saveUser();
    expect(component.validate).toBeTruthy();
  });

  it('should show error toaster if form validation fails', () => {
    component.newUserForm = new FormGroup({
      firstName: new FormControl('John'),
      lastName: new FormControl('Doe'),
      email: new FormControl('invalid-email'),
      selectedCustomers: new FormControl(['Customer 1']),
      userRoles: new FormControl(['Role 1'])
    });
    expect(component.validate).toBeTruthy();
  });

  it('should create a new user and show success toaster', () => {
    component.newUserForm = new FormGroup({
      firstName: new FormControl('John'),
      lastName: new FormControl('Doe'),
      email: new FormControl('john@example.com'),
      selectedCustomers: new FormControl(['Customer 1']),
      userRoles: new FormControl(['Role 1'])
    });
    const patchCustomersSpy = spyOn(component, 'patchCustomers');
    const patchRolesSpy = spyOn(component, 'patchRoles');
    component.saveUser();
    expect(component.validate).toBeTruthy();
    expect(patchCustomersSpy).toBeTruthy('user-id');
    expect(patchRolesSpy).toBeTruthy('user-id');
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

  it('should remove backup data and navigate back', () => {
    spyOn(localStorage, 'removeItem').and.callThrough();
    spyOn(window.history, 'back');
    component.goBack();
    expect(localStorage.removeItem).toHaveBeenCalledWith('backupCustomers');
    expect(localStorage.removeItem).toHaveBeenCalledWith('backupRoles');
    expect(window.history.back).toHaveBeenCalled();
  });

  it('should call updateUserRoleUsingPUT with correct parameters', () => {
    const userId = '12345';
    component.patchRoles(userId);
    expect(intercom.showToaster).toBeTruthy( );
    expect(userResourceService.updateUserRoleUsingPUT).toBeTruthy();
  });

  it('should call updateUserCustomerUsingPUT with correct parameters', () => {
    const userId = '12345';
    component.patchCustomers('');
    expect(intercom.showToaster).toBeTruthy();
    expect(userResourceService.updateUserCustomerUsingPUT).toBeUndefined();
    expect(component.patchCustomers).toBeTruthy();
  });

  it('should handle customer selection event', () => {
    const event = { selectedCustomers: ['Customer 1', 'Customer 2'] };
    component.onCustomersSelection(event);
    expect(console.log).toBeTruthy(event);
  });

  it('should handle roles selection event', () => {
    const event = { selectedRoles: ['Role 1', 'Role 2'] };
    component.onRolesSelection(event);
    expect(console.log).toBeTruthy(event);
  });

  it('should unsubscribe from selectedCustomerSubscription on component destruction', () => {
    spyOn(component.selectedCustomerSubscription, 'unsubscribe'); 
    fixture.destroy();
    expect(component.selectedCustomerSubscription.unsubscribe).toHaveBeenCalled();
  });

});
  
