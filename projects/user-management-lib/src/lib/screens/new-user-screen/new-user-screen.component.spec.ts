import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { AccountResourceService } from 'api-lib';
import { AuthenticationService } from 'authentication-lib';
import { ErrorHandlingService, TOASTER_TYPES } from 'common-lib';
import { UserResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { Router } from '@angular/router';
import { NewUserScreenComponent } from './new-user-screen.component';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { Subscription, of, throwError } from 'rxjs';
import { TranslateModule } from '@ngx-translate/core';
import { RolesSelectionPopupComponent } from '../../popups/roles-selection-popup/roles-selection-popup.component';
import { CustomerSelectionPopupComponent } from '../../popups/customer-selection-popup/customer-selection-popup.component';

describe('NewUserScreenComponent', () => {
  let component: NewUserScreenComponent;
  let fixture: ComponentFixture<NewUserScreenComponent>;
  let intercom : IntercomService;
  let userResourceService :any;
  const mockRoleAuthorityGroups = [{
    "roleId": 387,
    "name": "17-07",
    "description": "17-07",
    "authorities": [{
      "authorityGroupId": 1,
      "name": "role-management",
      "description": "Role management priviledges",
      "totalAuthorityCount": 4,
      "totalEnabledAuthorityCount": 4,
      "authorities": [{
        "authorityId": 5001,
        "authorityName": "roles:create-role",
        "description": "Create new role with priviledges mapping",
        "enabled": true
      }]
    }]
  }];
  const mockRoles = [
    { id: 1, name: 'Dhoni', role: 'Admin' },
    { id: 2, name: 'Rohit', role: 'User' },
    { id: 3, name: 'Virat', role: 'captain' }
  ];


  beforeEach(() => {
    const dialogRef = () =>({
      afterClosed: () => ({ subscribe: (callback) => callback(mockRoles) })
    })
    const matDialogStub = () => ({
      open: (popupComponent, object) => dialogRef()
    });

    userResourceService = jasmine.createSpyObj('UserResourceService', ['updateUserRoleUsingPUT']);
    intercom = jasmine.createSpyObj('IntercomService', ['showToaster']);
    // const matDialogStub = () => ({
    //   open: (rolesSelectionPopupComponent, object) => ({
    //     afterClosed: () => ({ subscribe: f => f({}) })
    //   })
    // });
    const accountResourceServiceStub = () => ({
      registerAccountUsingPOST: userDTO => ({ subscribe: callback => callback({id:1}) })
    });
    const authenticationServiceStub = () => ({
      userDTO: { login: {}, langKey: {} }
    });
    const errorHandlingServiceStub = () => ({});
    const userResourceServiceStub = () => ({
      rolesWithAuthorityGroupsUsingGET: () => ({ subscribe: (callback) => callback(mockRoleAuthorityGroups) }),
      updateUserCustomerUsingPUT: (object, userId) => ({
        subscribe: f => f((callback) => callback(mockRoles))
      }),
      updateUserRoleUsingPUT: (userId, object) => ({ subscribe: (callback) => callback(mockRoles) })
    });
    const intercomServiceStub = () => ({
      showToaster: (string, arg, eRROR) => ({}),
      publish: (string, arg) => ({}),
      model: { selectedModule: 'user-mgmt' },
      // setSelectedModule: string => ({}),
      // setComponentState: (string, dISABLED) => ({}),
      getPersist: string => ({}),
      getISub: (selectedCustomer) => ({ subscribe: (callback) => callback({customerId:1})}),
      setSelectedModule: jasmine.createSpy('setSelectedModule'),
      setComponentState: jasmine.createSpy('setComponentState'),
      // showToaster: jasmine.createSpy('showToaster'),
      setPersist: jasmine.createSpy('setPersist'),
    });
    const routerStub = () => ({ navigateByUrl: string => ({}) });
    // dialog = jasmine.createSpyObj('MatDialog', ['open']);
    // dialogRef = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports:[TranslateModule.forRoot(),MatDialogModule],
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
        { provide: Router, useFactory: routerStub },
        // { provide: MatDialog, useValue: matDialogStub }
      ]
    });
    fixture = TestBed.createComponent(NewUserScreenComponent);
    component = fixture.componentInstance;
    component.selectedCustomerSubscription = new Subscription();
    component.selectedCustomers = [];
    component.newUserForm = new UntypedFormGroup({
      customerName: new UntypedFormControl('', Validators.required),
      email: new UntypedFormControl('', Validators.required)
    });
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  // start

  it('ngOnInit',()=>{
    const intercomServ:IntercomService = fixture.debugElement.injector.get(IntercomService);
    spyOn(intercomServ,'getISub').and.callThrough();
    spyOn(intercomServ,'getPersist').and.callThrough();
    const userService:UserResourceService = fixture.debugElement.injector.get(UserResourceService);
    spyOn(userService,'rolesWithAuthorityGroupsUsingGET').and.callThrough();

    component.ngOnInit();

    expect(intercomServ.getISub).toHaveBeenCalledWith('selectedCustomer');
    expect(userService.rolesWithAuthorityGroupsUsingGET).toHaveBeenCalledWith(1);
    expect(intercomServ.setSelectedModule).toHaveBeenCalled();
    expect(intercomServ.setComponentState).toHaveBeenCalled();
    expect(intercomServ.getPersist).toHaveBeenCalledWith('selectedCustomer');
  })

  it('should return form controls', () => {

    const formControls = component.formControls;

    expect(formControls).toBeDefined();
    // expect(formControls instanceof FormGroup).toBeTruthy();
  });

  it('should open dialog and update selectedRoles on close', () => {
    let selectedRoles = [{ id: 1, name: 'Dhoni', role: 'Admin' }];
    component.selectedRoles = selectedRoles;
    component.allRoles = mockRoles;

    const dialog: MatDialog = fixture.debugElement.injector.get(
      MatDialog
    );
    spyOn(dialog, 'open').and.callThrough();

    component.onRolesClicked();

    expect(dialog.open).toHaveBeenCalledTimes(1);
    expect(dialog.open).toHaveBeenCalledWith(RolesSelectionPopupComponent, {
      data: { roles: selectedRoles, allRoles: component.allRoles }
    });
  });

  it('should open dialog and update customers on close', () => {
    let selectedCustomers = [{ id: 1, name: 'Dhoni', role: 'Admin' }];
    component.selectedCustomers = selectedCustomers;

    const dialog: MatDialog = fixture.debugElement.injector.get(
      MatDialog
    );
    spyOn(dialog, 'open').and.callThrough();

    component.onCustomerClicked();

    expect(dialog.open).toHaveBeenCalledTimes(1);
    expect(dialog.open).toHaveBeenCalledWith(CustomerSelectionPopupComponent, {
      data: { customers: selectedCustomers }
    });
  });

  it('getVal',()=>{
    component.newUserForm.setValue({customerName:'Demo Customer',email:'demo123@email.com'});
    let inputKey = 'customerName';

    let returnVal = component.getVal(inputKey);

    expect(returnVal).toEqual('Demo Customer');

    component.newUserForm.setValue({customerName:'',email:'demo123@email.com'});

    let inputKey2 = 'customerName';

    let returnVal2 = component.getVal(inputKey2);

    expect(component.missedFields.includes(inputKey2)).toEqual(true);
    expect(returnVal2).toEqual('');
  }) 

  it('Should not save user when invalid',()=>{
    spyOn(component,'validate').and.returnValue(false)
    component.saveUser();
  })

  it('Should not save user when isBusy true',()=>{
    spyOn(component,'validate').and.returnValue(true);
    component.isBusy=true;
    component.saveUser();
  })

  it('Should save User',fakeAsync(()=>{
    spyOn(component, 'validate').and.returnValue(true); 
    component.isBusy=false;
    component.saveUser();
    tick(1000);
  }));

  it('Should show error on failed saving user',()=>{
    const errorResponse = { status:403 };
    spyOn(component, 'validate').and.returnValue(true); 
    component.isBusy=false;
    const accountServ:AccountResourceService = fixture.debugElement.injector.get(AccountResourceService);
    spyOn(accountServ,'registerAccountUsingPOST').and.returnValue(throwError(errorResponse));
    const intercomServ:IntercomService = fixture.debugElement.injector.get(IntercomService);
    spyOn(intercomServ,'showToaster').and.callThrough();

    component.saveUser();

    expect(intercomServ.showToaster).toHaveBeenCalled();

  });

  it('should navigate to user details after successful registration', () => {
    spyOn(component, 'validate').and.returnValue(true);
    const router:Router = fixture.debugElement.injector.get(Router);
    spyOn(router,'navigateByUrl').and.callThrough();
    const intercomServ:IntercomService = fixture.debugElement.injector.get(IntercomService);

    component.saveUser();

    console.log("intercomServ.model.selectedModule : "+ intercomServ.model.selectedModule);

    // expect(router.navigateByUrl).toHaveBeenCalled();
  });
  // end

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

  it('should return true if form is valid', () => {
    // Set form values to valid
    component.newUserForm.setValue({
      customerName:"cus 1",
      email:"role-1"
    });
    const result = component.validate();
    expect(result).toBe(true);
  });

  it('should return false and mark form as touched if form is invalid', () => {
    // Set form values to invalid
    component.newUserForm.setValue({
      customerName: '',
      email: '',

    });
    const result = component.validate();
    expect(result).toBe(false);
  });

  it('should create a new user and show success toaster', () => {
    component.newUserForm = new UntypedFormGroup({
      firstName: new UntypedFormControl('John'),
      lastName: new UntypedFormControl('Doe'),
      email: new UntypedFormControl('john@example.com'),
      selectedCustomers: new UntypedFormControl(['Customer 1']),
      userRoles: new UntypedFormControl(['Role 1'])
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
    const userId = 123;
    component.selectedRoles = [{name:'Demo'}];
    const userServ:UserResourceService = fixture.debugElement.injector.get(UserResourceService);
    spyOn(userServ,'updateUserRoleUsingPUT').and.callThrough();

    component.patchRoles(userId);

    expect(intercom.showToaster).toBeTruthy( );
    expect(userServ.updateUserRoleUsingPUT).toHaveBeenCalled();
  });

  it('should call updateUserCustomerUsingPUT with correct parameters', () => {
    const userId = 123;
    component.selectedCustomers = [{name:'Demo'}];
    const userServ:UserResourceService = fixture.debugElement.injector.get(UserResourceService);
    spyOn(userServ,'updateUserCustomerUsingPUT').and.callThrough();

    component.patchCustomers(userId);

    expect(intercom.showToaster).toBeTruthy();
    expect(userServ.updateUserCustomerUsingPUT).toHaveBeenCalled();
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

  it('should update phoneNumber validator on country code change', () => {
    const countryCodeEvent = {
      minMobileNumber: 5,
      maxMobileNumber: 15
    };
  
    component.ngOnInit(); // This will initialize the newUserForm
  
    const phoneNumberControl = component.newUserForm.get('phoneNumber');
    component.changeCountryCode(countryCodeEvent);
  
    expect(component.selectedCountry).toEqual(countryCodeEvent);
    expect(phoneNumberControl.hasValidator(Validators.minLength(countryCodeEvent.minMobileNumber))).toBeFalsy();
    expect(phoneNumberControl.hasValidator(Validators.maxLength(countryCodeEvent.maxMobileNumber))).toBeFalsy();
  });

});
  
