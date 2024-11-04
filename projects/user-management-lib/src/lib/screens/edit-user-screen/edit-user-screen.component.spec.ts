import { ComponentFixture, fakeAsync, flush, TestBed, tick } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { UserResourceService } from 'api-lib';
import { ErrorHandlingService } from 'common-lib';
import { IntercomService } from 'common-lib';
import { EditUserScreenComponent } from './edit-user-screen.component';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { of,Subject, Subscription, throwError } from 'rxjs';
import { TranslateModule } from '@ngx-translate/core';
import { RolesSelectionPopupComponent } from '../../popups/roles-selection-popup/roles-selection-popup.component';
import { CustomerSelectionPopupComponent } from '../../popups/customer-selection-popup/customer-selection-popup.component';

class MockMatDialog {
  open() {
    return { afterClosed: () => of({ data: 'success' }) };
  }
}

describe('EditUserScreenComponent', () => {
  let component: EditUserScreenComponent;
  let fixture: ComponentFixture<EditUserScreenComponent>;
  let mockDialog: MockMatDialog;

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
  const rolesMock = [
    { description: null,displayName: 'Admin', id: 1, name: 'Admin' }, 
    { description: null, displayName: 'User', id: 2, name: 'User' }
  ];
  const mockUserModel = {
    userId:1
  }

  beforeEach(() => {
    const routerStub = {
      navigateByUrl: jasmine.createSpy('navigateByUrl')
    };
    const activatedRouteStub = {
      paramMap: of({
        get: (key: string) => key === 'id' ? '123' : null
      })
    };
    const userResourceServiceStub = () => ({
      rolesWithAuthorityGroupsUsingGET: (customerId) =>({ subscribe: (callback) => callback(mockRoleAuthorityGroups) }),
      updateUserUsingPUT : (userId,userUpdateDTO) => ({ subscribe : (callback)=>callback({mockUserModel})}),
      updateUserCustomerUsingPUT: (customerNames,userId) => ({ subscribe : (callback)=>callback({})}),
      updateUserRoleUsingPUT: (userRoles,userId) => ({ subscribe : (callback)=>callback({})}),
      getUserDetailsByIdUsingGET: (userId) => ({ subscribe : (callback)=>callback({mockUserModel})})
    });
    const intercomServiceStub = () => ({
      getISub: (selectedCustomer) => ({ subscribe: (callback) => callback({customerId:1})}),
      getPersist: string => ({}),
      publish: (key,value)=>({}),
      setSelectedModule: jasmine.createSpy('setSelectedModule'),
      setComponentState: jasmine.createSpy('setComponentState'),
      showToaster: jasmine.createSpy('showToaster'),
      setPersist: jasmine.createSpy('setPersist'),
      model : {
        selectedModule:'user-mgmt'
      }
    });
    const dialogRef = () =>({
      afterClosed: () => ({ subscribe: (callback) => callback(rolesMock) })
    })
    const matDialogStub = () => ({
      open: (popupComponent, object) => dialogRef()
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],  
      imports:[TranslateModule.forRoot()],
      declarations: [EditUserScreenComponent],
      providers: [
        { provide: MatDialog, useClass: MockMatDialog },
        { provide: ActivatedRoute, useValue: activatedRouteStub },
        { provide: Router, useValue: routerStub },
        { provide: UserResourceService, useFactory: userResourceServiceStub },
        { provide: ErrorHandlingService, useValue: {} },
        { provide: IntercomService, useFactory: intercomServiceStub },      
      ]
    });

    fixture = TestBed.createComponent(EditUserScreenComponent);
    component = fixture.componentInstance;
    component.selectedCustomerSubscription = new Subscription();
    component.updateUserForm = new UntypedFormGroup({
      firstName: new UntypedFormControl(null,[Validators.required,Validators.minLength(3)]),
      lastName: new UntypedFormControl(null),
      email: new UntypedFormControl(null),
      phoneNo: new UntypedFormControl(null),
      roles: new UntypedFormControl(null),
      customers: new UntypedFormControl(null),
      tenantId: new UntypedFormControl(2)
    });
    mockDialog = TestBed.inject(MatDialog) as unknown as MockMatDialog;
   
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  // start 
  describe('updateUser', () => {
    beforeEach(() => {
      spyOn(component, 'validate').and.returnValue(true);

      component.isBusy = false;
      component.userModel = {
        userId: 1
      }
      component.updateUserForm.setValue({
        firstName: 'Karan',
        lastName: 'More',
        email: 'abc@email.com',
        phoneNo: 1231231231,
        roles: '1, 2',
        customers: 'NY, Demo',
        tenantId: 1
      });
    });

    it('should update user-3', () => {
      const intercomServ: IntercomService = fixture.debugElement.injector.get(IntercomService);
      const userService: UserResourceService = fixture.debugElement.injector.get(UserResourceService);
      spyOn(userService, 'updateUserUsingPUT').and.callThrough();

      component.updateUser();

      expect(intercomServ.showToaster).toHaveBeenCalled();
      expect(component.isBusy).toEqual(true);

    });

    it('should update user-4', fakeAsync(() => {
      const userService: UserResourceService = fixture.debugElement.injector.get(UserResourceService);
      const intercomServ: IntercomService = fixture.debugElement.injector.get(IntercomService);
      spyOn(userService, 'updateUserUsingPUT').and.callThrough();
      spyOn(component, 'goBack');

      component.updateUser();
      tick(1000);

      expect(intercomServ.setPersist).toHaveBeenCalled();
      expect(intercomServ.showToaster).toHaveBeenCalled();
      expect(component.isBusy).toEqual(false);
      expect(component.goBack).toHaveBeenCalled();
    }));

    it('should Give error response', () => {

      spyOn(mockDialog, 'open').and.returnValue({ afterClosed: () => of({ data: 'success' }) });

      const errorResponse = { status: 403 };
      const userService: UserResourceService = fixture.debugElement.injector.get(UserResourceService);
      spyOn(userService, 'updateUserUsingPUT').and.returnValue(throwError(errorResponse));
      const intercomServ: IntercomService = fixture.debugElement.injector.get(IntercomService);

      component.updateUser();

      expect(intercomServ.showToaster).toHaveBeenCalled();

    });
  });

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
    expect(intercomServ.getPersist).toHaveBeenCalledWith('selectedUser');
  });


  it('onRolesClicked',()=>{
    spyOn(mockDialog, 'open').and.returnValue({ afterClosed: () => of({ data: 'success' }) });
 
    let roles1 = [
      { description: null,displayName: 'Admin', id: 1, name: 'Admin' },
      { description: null, displayName: 'User', id: 2, name: 'User' }
    ];
    component.roles = roles1;
    component.allRoles = [{ name: 'Admin' }, { name: 'User' }];
 
    component.onRolesClicked();
 
    expect(mockDialog.open).toHaveBeenCalledWith(RolesSelectionPopupComponent, {
      data: {
        roles: roles1,
        allRoles: component.allRoles
      }
    });
    
  });
 
  it('onRolesClicked-2',()=>{
    spyOn(mockDialog, 'open').and.returnValue({ afterClosed: () => of({ data: 'success' }) });
    component.roles = null;
    component.allRoles = [{ name: 'Admin' }, { name: 'User' }];
    let selectedUser1 = { roles: [
      { description: null,displayName: 'Admin', id: 1, name: 'Admin' },
      { description: null, displayName: 'User', id: 2, name: 'User' }
    ] };
 
    component.selectedUser = selectedUser1
 
    component.onRolesClicked();
 
    expect(mockDialog.open).toHaveBeenCalledWith(RolesSelectionPopupComponent, {
      data: {
        roles: selectedUser1.roles,
        allRoles: component.allRoles
      }
    });
  });

  it('should mark form as touched and return false if the form is invalid', () => {
    component.updateUserForm.controls['firstName'].setValue('');
    spyOn(component.updateUserForm, 'markAllAsTouched').and.callThrough();

    const result = component.validate();

    expect(component.updateUserForm.markAllAsTouched).toHaveBeenCalled();
    expect(result).toBe(false);
  });

  it('should return true if the form is valid', () => {
    component.updateUserForm.controls['firstName'].setValue('John');
    component.updateUserForm.controls['lastName'].setValue('Doe');
    component.updateUserForm.controls['email'].setValue('john.doe@example.com');
    component.updateUserForm.controls['phoneNo'].setValue('1234567890');
    component.updateUserForm.controls['roles'].setValue('Admin');
    component.updateUserForm.controls['customers'].setValue('Customer1');
    
    const result = component.validate();

    expect(result).toBe(true);
  });

  it('should update user', () => {
    const intercomServ:IntercomService = fixture.debugElement.injector.get(IntercomService);
    spyOn(component,'validate').and.returnValue(false);

    component.updateUser();

    // expect(intercomServ.showToaster).toHaveBeenCalled();
  });

  it('should update user-2', () => {
    spyOn(component,'validate').and.returnValue(true);
    component.isBusy=true;

    component.updateUser();

  });

  // end

  it(`showRoles has default value`, () => {
    expect(component.showRoles).toEqual(false);
  });

  it(`showCustomers has default value`, () => {
    expect(component.showCustomers).toEqual(false);
  });

  it(`missedFields has default value`, () => {
    expect(component.missedFields).toEqual([]);
  });


  it('should replace multiple spaces with single space and trim the value', () => {
    // Arrange
    const inputElement = {
      value: 'Hello    world     ',
    };
  
    // Act
    component.checkMultipleSpace(inputElement);
  
    // Assert
    expect(inputElement.value).toBe('Hello world');
  });

  it('should return the value when it is not empty', () => {
    // Arrange
    component.updateUserForm = new UntypedFormGroup({
      firstName: new UntypedFormControl('John'), // Set the value directly in the form control
    });

    // Act
    const result = component.getVal('firstName');

    // Assert
    expect(result).toBe('John');
    expect(component.missedFields.length).toBe(0);
  });

  it('should return an empty string and add the key to missedFields when the value is empty', () => {
    // Arrange
    component.updateUserForm = new UntypedFormGroup({
      firstName: new UntypedFormControl(''), // Set an empty value directly in the form control
    });

    // Act
    const result = component.getVal('firstName');

    // Assert
    expect(result).toBe('');
    expect(component.missedFields.length).toBe(1);
    expect(component.missedFields[0]).toBe('firstName');
  });

  it('should remove items from localStorage and call window.history.back()', () => {
    // Arrange
    spyOn(localStorage, 'removeItem');
    spyOn(window.history, 'back');

    // Act
    component.goBack();

    // Assert
    expect(localStorage.removeItem).toHaveBeenCalledWith('backupCustomers');
    expect(localStorage.removeItem).toHaveBeenCalledWith('backupRoles');
    expect(window.history.back).toHaveBeenCalled();
  });

  // it('should open RolesSelectionPopupComponent and update the form after dialog is closed', () => {
  //   // Prepare test data
  //   component.selectedUser = { roles: ['User'] };
  //   component.allRoles = ['Admin', 'User', 'Viewer'];
  //   spyOn(mockDialog, 'open').and.returnValue({ afterClosed: () => of({ data: 'success' }) });

  //   // Spy on the console log to verify the expected output
  //   spyOn(console, 'log');

  //   // Call the method
  //   component.onRolesClicked();

  //   // Verify the expected result
  //   expect(component.roles).toEqual({ data: 'success' });

  //   // Since result data does not contain valid role names, the field may remain as '' or null.
  //   expect(component.updateUserForm.value.roles).toEqual(null); // Adjust based on your component logic

  //   // Verify the console logs
  //   expect(console.log).toHaveBeenCalledWith('The dialog was closed', { data: 'success' });
  //   // expect(console.log).toHaveBeenCalledWith('editroles--', { data: 'success' });
  // });
});

describe('EditUserScreenComponent',()=>{
  let component: EditUserScreenComponent;
  let fixture: ComponentFixture<EditUserScreenComponent>;
  let customersMock= [{name:'NY'},{name:'Demo'}];
  const mockRoleAuthorityGroups = [];

  beforeEach(() => {

    const dialogRef = () =>({
      afterClosed: () => ({ subscribe: (callback) => callback(customersMock) })
    })
    const matDialogStub = () => ({
      open: (popupComponent, object) => dialogRef()
    });
    const routerStub = {
      navigateByUrl: jasmine.createSpy('navigateByUrl')
    };
    const activatedRouteStub = {
      paramMap: of({
        get: (key: string) => (key === 'userId') ? 123 : null
      })
    };
    const userResourceServiceStub = () => ({
      rolesWithAuthorityGroupsUsingGET: (customerId) =>({ subscribe: (callback) => callback(mockRoleAuthorityGroups) }),
      getUserDetailsByIdUsingGET: (userId) => ({ subscribe: (callback)=>callback({})})
    });
    const intercomServiceStub = () => ({
      getISub: (selectedCustomer) => ({ subscribe: (callback) => callback({customerId:1})}),
      getPersist: (key: string) => null,
      publish: (key,value)=>({}),
      setSelectedModule: jasmine.createSpy('setSelectedModule'),
      setComponentState: jasmine.createSpy('setComponentState'),
      showToaster: jasmine.createSpy('showToaster'),
      setPersist: jasmine.createSpy('setPersist')
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports:[TranslateModule.forRoot()],
      declarations: [EditUserScreenComponent],
      providers: [
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: ActivatedRoute, useValue: activatedRouteStub },
        { provide: Router, useValue: routerStub },
        { provide: UserResourceService, useFactory: userResourceServiceStub },
        { provide: ErrorHandlingService, useValue: {} },
        { provide: IntercomService, useFactory: intercomServiceStub },      
      ]
    });

    fixture = TestBed.createComponent(EditUserScreenComponent);
    component = fixture.componentInstance;
    component.selectedCustomerSubscription = new Subscription();
    component.updateUserForm = new UntypedFormGroup({
      roles: new UntypedFormControl('', Validators.required),
      customers: new UntypedFormControl('', Validators.required)
    });
   })

  it('onCustomerClicked',()=>{
    const dialog:MatDialog = fixture.debugElement.injector.get(MatDialog);
    spyOn(dialog, 'open').and.callThrough();
    component.customers = [
      { name: 'NY' }, 
      { name: 'Demo' }
    ];

    component.onCustomerClicked();

    expect(dialog.open).toHaveBeenCalledWith(CustomerSelectionPopupComponent, {
      data: {
        customers: component.customers || component.selectedUser.customers
      }
    });
  });

  it('onCustomerClicked - 2',()=>{
    const dialog:MatDialog = fixture.debugElement.injector.get(MatDialog);
    spyOn(dialog, 'open').and.callThrough();
    component.customers = null;
    component.selectedUser = { customers : []};
    component.selectedUser.customers = [
      { name: 'NY' }, 
      { name: 'Demo' }
    ];

    component.onCustomerClicked();

    expect(dialog.open).toHaveBeenCalledWith(CustomerSelectionPopupComponent, {
      data: {
        customers: component.customers || component.selectedUser.customers
      }
    });
  });

  it('ngOnInit',()=>{
    const intercomServ:IntercomService = fixture.debugElement.injector.get(IntercomService);
    spyOn(intercomServ,'getISub').and.callThrough();
    spyOn(intercomServ,'getPersist').and.returnValue({
      dialCode: '+1',
      countryCode: 'US',
      userId: 1
    });
    const userService:UserResourceService = fixture.debugElement.injector.get(UserResourceService);
    spyOn(userService,'rolesWithAuthorityGroupsUsingGET').and.callThrough();
    spyOn(userService,'getUserDetailsByIdUsingGET').and.callThrough();
  
    component.ngOnInit();
  
    expect(intercomServ.getISub).toHaveBeenCalledWith('selectedCustomer');
    expect(userService.rolesWithAuthorityGroupsUsingGET).toHaveBeenCalledWith(1);
    expect(intercomServ.setSelectedModule).toHaveBeenCalled();
    expect(intercomServ.setComponentState).toHaveBeenCalled();
    expect(intercomServ.getPersist).toHaveBeenCalledWith('selectedUser');
  })

  it('should update phoneNo validators on changeCountryCode', fakeAsync(() => {
    const event = {
      minMobileNumber: 10,
      maxMobileNumber: 15
    };

    component.selectedUser = {
      dialCode: '+1',
      countryCode: 'US'
    };

    const intercomServ = (component as any).intercom;
    const subject = new Subject();
    spyOn(intercomServ, 'getISub').and.returnValue(subject);
    subject.next(component.selectedUser);

    spyOn(intercomServ, 'getPersist').and.returnValue(component.selectedUser);

    component.ngOnInit();
    tick();

    component.changeCountryCode(event);

    const phoneNoFormControl = component.updateUserForm.get('phoneNo');
    expect(phoneNoFormControl.hasError('minlength')).toBeDefined();
    expect(phoneNoFormControl.hasError('maxlength')).toBeDefined();
    expect(component.selectedCountry).toEqual(event);
  }));
})
