import { ComponentFixture, fakeAsync, flush, TestBed, tick } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { UserResourceService } from 'api-lib';
import { ErrorHandlingService, TOASTER_TYPES } from 'common-lib';
import { IntercomService } from 'common-lib';
import { EditUserScreenComponent } from './edit-user-screen.component';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { of, Subscription, throwError } from 'rxjs';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { RolesSelectionPopupComponent } from '../../popups/roles-selection-popup/roles-selection-popup.component';
import { CustomerSelectionPopupComponent } from '../../popups/customer-selection-popup/customer-selection-popup.component';
import { HttpEvent, HttpEventType } from '@angular/common/http';


describe('EditUserScreenComponent', () => {
  let component: EditUserScreenComponent;
  let fixture: ComponentFixture<EditUserScreenComponent>;
  let dialog: MatDialog;
  let intercomServ: IntercomService;
  let userService: UserResourceService;
  let translateService: TranslateService;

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
  const rolesMock = [{ description: null, displayname: 'Admin', id: 1, name: 'Admin', data: 'success' }];
  const allRolesMock = ['Admin', 'User', 'Guest'];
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
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: ActivatedRoute, useValue: activatedRouteStub },
        { provide: Router, useValue: routerStub },
        { provide: UserResourceService, useFactory: userResourceServiceStub },
        { provide: ErrorHandlingService, useValue: {} },
        { provide: IntercomService, useFactory: intercomServiceStub },    
        { provide: TranslateService, useValue: jasmine.createSpyObj('TranslateService', ['instant']) }  
      ]
    });

    fixture = TestBed.createComponent(EditUserScreenComponent);
    component = fixture.componentInstance;
    component.selectedCustomerSubscription = new Subscription();
    component.updateUserForm = new FormGroup({
      firstName: new FormControl(null,[Validators.required,Validators.minLength(3)]),
      lastName: new FormControl(null),
      email: new FormControl(null),
      phoneNo: new FormControl(null),
      roles: new FormControl(null),
      customers: new FormControl(null),
      tenantId: new FormControl(2)
    });   
    component.roles = rolesMock;
    component.allRoles = allRolesMock;
    dialog = TestBed.inject(MatDialog);
    intercomServ = TestBed.inject(IntercomService);
    userService = TestBed.inject(UserResourceService);
    translateService = TestBed.inject(TranslateService);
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

    it('should update user-3', fakeAsync(() => {
      // Spy on the updateUserUsingPUT method
      const httpEvent: HttpEvent<any> = {
        type: HttpEventType.Response,
        body: {} as any,
        headers: null as any,
        status: 200,
        statusText: 'OK',
        url: ''
      } as HttpEvent<any>;
      spyOn(userService, 'updateUserUsingPUT').and.returnValue(of(httpEvent));
  
      // Spy on the dialog open method
      const dialogRef = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
      dialogRef.afterClosed.and.returnValue(of({ data: 'success' }));
      spyOn(dialog, 'open').and.returnValue(dialogRef);
  
      // Spy on showToaster
      // spyOn(intercomServ, 'showToaster').and.callThrough();
  
      // Mock translateService.instant
      const translations = {
        PLEASE_FILL_DETAILS: 'Please fill details',
        FILL_REQUIRED: 'Fill required',
        PLEASE_WAIT: 'Please wait',
        UPDATING_USER: 'Updating user',
        USER_UPDATED: 'User updated',
        UPDATE_SUCCESS: 'Update success',
        SUCCESS: 'Success',
        FORM_VALIDATION_FAILED: 'Form validation failed',
        ENTER_VALID_DATA: 'Enter valid data',
        HAS_BEEN_UPDATED: 'has been updated',
        FAILED_UPDATE_USER: 'Failed to update user',
        THERE_IS_ERROR: 'There is an error',
        ACCESS_DENIED: 'Access denied',
        DOSENT_HAVE_PERMISSION: 'Doesn\'t have permission'
      };
      // spyOn(translateService, 'instant').and.callFake((key: string) => translations[key]);
  
      // Call the updateUser method
      component.updateUser();
      
      // Simulate passage of time
      tick(); 
      flush(); 
  
      // Check if showToaster was called
      expect(intercomServ.showToaster).toHaveBeenCalled();
  
      // Check if isBusy is set to true
      expect(component.isBusy).toEqual(false);
  
      // Check if updateUserUsingPUT was called
      expect(userService.updateUserUsingPUT).toHaveBeenCalled();
    }));
    

    // it('should update user-4', fakeAsync(() => {
    //   const userService: UserResourceService = fixture.debugElement.injector.get(UserResourceService);
    //   const intercomServ: IntercomService = fixture.debugElement.injector.get(IntercomService);
    //   spyOn(userService, 'updateUserUsingPUT').and.callThrough();
    //   spyOn(component, 'goBack');
    //   spyOn(intercomServ, 'setPersist');
    //   spyOn(intercomServ, 'showToaster');

    //   component.updateUser();
    //   tick(1000);
    //   flush(); 

    //   expect(intercomServ.setPersist).toHaveBeenCalled();
    //   expect(intercomServ.showToaster).toHaveBeenCalled();
    //   expect(component.isBusy).toEqual(false);
    //   expect(component.goBack).toHaveBeenCalled();
    // }));

    // it('should handle error response and show toaster', fakeAsync(() => {
    //   // Mock error response with status 403
    //   const errorResponse = { status: 403 };
    
    //   // Configure the existing spy for instant to return specific values
    //   const translateService = TestBed.inject(TranslateService) as jasmine.SpyObj<TranslateService>;
    //   translateService.instant.and.callFake((key: string) => {
    //     const translations = {
    //       [component.FAILED_UPDATE_USER]: 'FAILED_UPDATE_USER',
    //       [component.THERE_IS_ERROR]: 'THERE_IS_ERROR',
    //       [component.ACCESS_DENIED]: 'ACCESS_DENIED',
    //       [component.DOSENT_HAVE_PERMISSION]: 'DOSENT_HAVE_PERMISSION'
    //     };
    //     return translations[key] || key;
    //   });
    //   // Spy on the updateUserUsingPUT method to return an error
    //   spyOn(userService, 'updateUserUsingPUT').and.returnValue(throwError(errorResponse));
    
    //   // Spy on the showToaster method
    //   // spyOn(intercomServ, 'showToaster');
    
    //   // Call the updateUser method
    //   component.updateUser();
    
    //   // Simulate passage of time and flush all asynchronous operations
    //   tick();
    //   flush();
    
    //   // Check if showToaster was called with correct arguments
    //   expect(intercomServ.showToaster).toHaveBeenCalledWith(
    //     'ACCESS_DENIED', // Title from the mocked translation
    //     'DOSENT_HAVE_PERMISSION', // Description from the mocked translation
    //     TOASTER_TYPES.ERROR
    //   );
    
    //   // Check if isBusy is set to false
    //   expect(component.isBusy).toBeFalsy();
    // }));
    
    
    
    
    
    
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
  })

  // it('onRolesClicked',()=>{
  //   const dialog:MatDialog = fixture.debugElement.injector.get(MatDialog);
  //   spyOn(dialog, 'open').and.callThrough();
  //   component.roles = [
  //     { description: null,displayName: 'Admin', id: 1, name: 'Admin' }, 
  //     { description: null, displayName: 'User', id: 2, name: 'User' }
  //   ];
  //   component.allRoles = [{ name: 'Admin' }, { name: 'User' }];

  //   component.onRolesClicked();

  //   expect(dialog.open).toHaveBeenCalledWith(RolesSelectionPopupComponent, {
  //     data: {
  //       roles: component.roles || component.selectedUser.roles,
  //       allRoles: component.allRoles
  //     }
  //   });
  // });

  // it('onRolesClicked-2',()=>{
  //   const dialog:MatDialog = fixture.debugElement.injector.get(MatDialog);
  //   spyOn(dialog, 'open').and.callThrough();
  //   component.roles = null;
  //   component.allRoles = [{ name: 'Admin' }, { name: 'User' }];
  //   component.selectedUser = { roles: [
  //     { description: null,displayName: 'Admin', id: 1, name: 'Admin' }, 
  //     { description: null, displayName: 'User', id: 2, name: 'User' }
  //   ] };

  //   component.onRolesClicked();

  //   expect(dialog.open).toHaveBeenCalledWith(RolesSelectionPopupComponent, {
  //     data: {
  //       roles: component.roles || component.selectedUser.roles,
  //       allRoles: component.allRoles
  //     }
  //   });
  // });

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

  // it('should update user', () => {
  //   const intercomServ:IntercomService = fixture.debugElement.injector.get(IntercomService);
  //   spyOn(component,'validate').and.returnValue(false);

  //   component.updateUser();

  //   // expect(intercomServ.showToaster).toHaveBeenCalled();
  // });

  // it('should update user-2', () => {
  //   spyOn(component,'validate').and.returnValue(true);
  //   component.isBusy=true;

  //   component.updateUser();

  // });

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
    component.updateUserForm = new FormGroup({
      firstName: new FormControl('John'), // Set the value directly in the form control
    });

    // Act
    const result = component.getVal('firstName');

    // Assert
    expect(result).toBe('John');
    expect(component.missedFields.length).toBe(0);
  });

  it('should return an empty string and add the key to missedFields when the value is empty', () => {
    // Arrange
    component.updateUserForm = new FormGroup({
      firstName: new FormControl(''), // Set an empty value directly in the form control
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

  it('should open the RolesSelectionPopupComponent dialog and update roles and form after dialog close', () => {
    // Spy on the patchValue method of the form
    spyOn(component.updateUserForm, 'patchValue');

    // Spy on the dialog open method indirectly by checking the outcome
    const openSpy = spyOn(dialog, 'open').and.callThrough();

    // Call the method under test
    component.onRolesClicked();

    // Check that the dialog was opened
    expect(openSpy).toHaveBeenCalled();

    // Verify the dialog was opened with the correct data
    const expectedData = {
      roles: rolesMock,
      allRoles: allRolesMock,
    };
    expect(openSpy).toHaveBeenCalledWith(RolesSelectionPopupComponent, { data: expectedData });

    // Since the dialog returns rolesMock upon close, expect the roles to be updated
    expect(component.roles).toEqual(rolesMock);

    // Expect the form's patchValue to be called with the correct roles string
    expect(component.updateUserForm.patchValue).toHaveBeenCalledWith({
      roles: rolesMock.map(role => role.name).join(', ')
    });

    // Optionally, verify console logs if necessary
    spyOn(console, 'log');
    component.onRolesClicked();
    expect(console.log).toHaveBeenCalledWith('The dialog was closed', rolesMock);
    expect(console.log).toHaveBeenCalledWith('editroles--', rolesMock);
  });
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
    component.updateUserForm = new FormGroup({
      roles: new FormControl('', Validators.required),
      customers: new FormControl('', Validators.required)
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
    spyOn(intercomServ,'getPersist').and.callThrough();
    const userService:UserResourceService = fixture.debugElement.injector.get(UserResourceService);
    spyOn(userService,'rolesWithAuthorityGroupsUsingGET').and.callThrough();
    spyOn(userService,'getUserDetailsByIdUsingGET').and.callThrough();
    component.selectedUser = null;

    component.ngOnInit();
    console.log('component.selectedUser : '+ component.selectedUser);

    expect(intercomServ.getISub).toHaveBeenCalledWith('selectedCustomer');
    expect(userService.rolesWithAuthorityGroupsUsingGET).toHaveBeenCalledWith(1);
    expect(intercomServ.setSelectedModule).toHaveBeenCalled();
    expect(intercomServ.setComponentState).toHaveBeenCalled();
    expect(intercomServ.getPersist).toHaveBeenCalledWith('selectedUser');
    expect(userService.getUserDetailsByIdUsingGET).toHaveBeenCalled();
  })
  

})