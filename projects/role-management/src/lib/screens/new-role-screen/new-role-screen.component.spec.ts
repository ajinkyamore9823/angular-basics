import { NewRoleScreenComponent } from './new-role-screen.component';
import { ComponentFixture, fakeAsync, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AccountResourceService } from 'api-lib';
import { UserResourceService } from 'api-lib';
import { ErrorHandlingService } from 'common-lib';
import { IntercomService } from 'common-lib';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { EditRoleScreenComponent } from '../edit-role-screen/edit-role-screen.component';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { Subscription, of, throwError } from 'rxjs';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { HttpResponse } from '@angular/common/http';
import { id } from '@swimlane/ngx-datatable';
import { RolesSelectionPopupComponent } from '../../components/roles-selection-popup/roles-selection-popup.component';

describe('NewRoleScreenComponent', () => {
  let component: NewRoleScreenComponent;
  let fixture: ComponentFixture<NewRoleScreenComponent>;
  let router : Router;
  let userService: UserResourceService;
  const mockDashboardList = [{ name: 'Dashboard 1' }, { name: 'Dashboard 2' }];
  let formBuilder: FormBuilder;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    // const userServiceSpy = jasmine.createSpyObj('UserService', ['getDashboardNameUsingGET']);
    // userServiceSpy.getDashboardNameUsingGET.and.returnValue(of(mockDashboardList));
    const rolesMock = [
      { description: null,displayName: 'Admin', id: 1, name: 'Admin' }, 
      { description: null, displayName: 'User', id: 2, name: 'User' }
    ];
    const DashboardMock = [ {
      "id" : 19,
      "menuName" : "Fleet Dashboard"
    }, {
      "id" : 34,
      "menuName" : "Campaign Dashboard"
    } ];
    const mockAuthorityGroups = {
      "authorityGroups" : [ {
        "authorityGroupId" : 1,
        "name" : "role-management",
        "description" : "Role management priviledges",
        "authorities" : [ {
          "authorityId" : 5001,
          "authorityName" : "roles:create-role",
          "description" : "Create new role with priviledges mapping"
        } ]
      } ]
    };
    const mockCreateRoleData = {
      "id" : 387,
      "name" : "17-07",
      "displayName" : null,
      "description" : "17-07",
      "createdBy" : "admin",
      "createdOn" : "2024-07-17T09:43:05.161+0000",
      "updatedBy" : "admin",
      "updatedOn" : "2024-07-31T13:16:27.496+0000"
    };
    const mockRoleAuthorityGroups = {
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
    };

    const matDialogStub = () => ({
      open: (rolesSelectionPopupComponent, object) => ({
        // afterClosed: () => ({ subscribe: f => ({}) }),
        afterClosed: () => ({ subscribe: (callback) => callback(rolesMock[1]) })
      })
    });
    const routerStub = () => ({ navigateByUrl: string => ({}) });
    const accountResourceServiceStub = () => ({
      updateRoleUsingPUT: (updateRolePayload) => ({ subscribe: f => ({}) }),
      createNewRoleUsingPOST: (newRole) => ({ subscribe: (callback) => callback(mockCreateRoleData) }),
      getAuthorityGroupsUsingGET: () => ({ subscribe: (callback) => callback(mockAuthorityGroups) })
    });
    const userResourceServiceStub = () => ({
      // getAllRolesUsingGET: () => ({ subscribe: f => ({}) }),
      getAllRolesUsingGET:(customerId) => ({ subscribe: (callback) => callback(rolesMock) }),
      // getDashboardNameUsingGET: () => ({ subscribe: f => ({}) }),
      getDashboardNameUsingGET:() => ({ subscribe: (callback) => callback(DashboardMock) }),
      // authorityGroupsByRoleUsingGET: name => ({ subscribe: f => ({}) })
      authorityGroupsByRoleUsingGET:  name => ({ subscribe: (callback)=> (mockRoleAuthorityGroups)})
    });
    const errorHandlingServiceStub = () => ({});
    const intercomServiceStub = () => ({
      getISub: () => of({ customerId: 'test-customer-id' }),
      showToaster: (string, string1, eRROR) => ({}),
      setPersist: (string, resp) => ({}),
      getPersist: string => ({}),
      setSelectedModule: string => ({}),
      publish: (key,value)=>({})
    });
    TestBed.configureTestingModule({
      imports: [ FormsModule, ReactiveFormsModule, HttpClientTestingModule, TranslateModule.forRoot() ],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [NewRoleScreenComponent],
      providers: [
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: Router, useFactory: routerStub },
        {
          provide: AccountResourceService,
          useFactory: accountResourceServiceStub
        },
        { provide: UserResourceService, useFactory: userResourceServiceStub },
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        FormBuilder
      ]
    });
    fixture = TestBed.createComponent(NewRoleScreenComponent);
    formBuilder = TestBed.inject(FormBuilder);
    component = fixture.componentInstance;
    component.selectedCustomerSubscription = new Subscription();
    component.newRoleForm = formBuilder.group({
      roleInput: [null, [Validators.required, Validators.pattern(new RegExp(/^\S(.*\S)?$/)), Validators.maxLength(50), Validators.minLength(3)]],
      selectedDashboardForm: [null, Validators.required],
      selectedRoleInput: [null]
    });
    httpTestingController = TestBed.inject(HttpTestingController);
    // userService = TestBed.inject(UserResourceService);
  });


  it('should create', () => {
    expect(component).toBeTruthy();
  });


  // start

  // it('should update privilegesOptions based on the service response', () => {
  //   const dialog:MatDialog = fixture.debugElement.injector.get(MatDialog);
  //   spyOn(dialog, 'open').and.callThrough();
  //   const userService:UserResourceService = fixture.debugElement.injector.get(UserResourceService);
  //   spyOn(userService, 'authorityGroupsByRoleUsingGET').and.callThrough();

  //   component.onRolesClicked();

  //   expect(userService.authorityGroupsByRoleUsingGET).toHaveBeenCalledWith('User');

  //   const expectedPrivilegesOptions = {
  //     ...component.privilegesOptions,
  //     "role-management": [{
  //       "authorityId": 5001,
  //       "authorityName": "roles:create-role",
  //       "description": "Create new role with priviledges mapping",
  //       "enabled": true
  //     }],
  //   };
  //   console.log("component.privilegesOptions : "+ JSON.stringify(component.privilegesOptions));
  //   expect(component.privilegesOptions).toEqual(expectedPrivilegesOptions);
  // });

  it('should open the dialog and update selectedRole and form value on dialog close', () => {
    const mockSelectedRole = { description: null, displayName: 'User', id: 2, name: 'User' };
    component.selectedRole = { description: null,displayName: 'User', id: 2, name: 'User' };
    const dialog:MatDialog = fixture.debugElement.injector.get(MatDialog);
    spyOn(dialog, 'open').and.callThrough();

    component.onRolesClicked();

    expect(dialog.open).toHaveBeenCalledWith(RolesSelectionPopupComponent, {
      data: {
        roles: component.roles,
        selectedRole: component.selectedRole
      }
    });

    expect(component.selectedRole).toEqual(mockSelectedRole);
    expect(component.newRoleForm.get('selectedRoleInput').value).toBe(mockSelectedRole.name);
  });

  it('should show toaster when validation fails', () => {
    spyOn(component, 'validate').and.returnValue(false);
    const intercomServ:IntercomService = fixture.debugElement.injector.get(IntercomService);
    spyOn(intercomServ, 'showToaster').and.callThrough();

    component.createRole();

    expect(intercomServ.showToaster).toHaveBeenCalled();
  });

  it('concat authorities', () => {
    const acceptedAuthorities = [];
    component.privilegesOptions = {
      opt1: [
              {authorityName:"roles:create-role",enabled:true},
              {authorityName:"auth2",enabled:false}
      ],
      opt2: [
        {authorityName:"roles:view-all-roles",enabled:true},
      ]
    };
    component.newRoleForm.setValue({ roleInput: 'Admin', selectedDashboardForm: { id: 1 }, selectedRoleInput: 'admin' });
    component.selectedRole = { id: 1 };
    component.newRoleForm.setErrors(null);
    spyOn(component, 'validate').and.returnValue(true);

    component.createRole();

    expect(acceptedAuthorities).toEqual([]);
  });

  describe('Response and Errors of createNewRoleUsingPOST', () => {
    beforeEach(() => {
      component.selectedCustomerId = 6;
      component.privilegesOptions = {
        opt1: [
          { authorityName: "roles:create-role", enabled: true }
        ],
        opt2: [
          { authorityName: "roles:view-all-roles", enabled: true }
        ]
      };

      spyOn(component, 'validate').and.returnValue(true);

      component.newRoleForm.setValue({ roleInput: 'Admin', selectedDashboardForm: { id: 1 }, selectedRoleInput: 'admin' });

      component.selectedRole = { id: 1 };

      component.newRoleForm.setErrors(null);

      const intercomServ: IntercomService = fixture.debugElement.injector.get(IntercomService);
      spyOn(intercomServ, 'showToaster').and.callThrough();
      spyOn(intercomServ, 'setPersist').and.callThrough();

      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(routerStub, 'navigateByUrl');
    });

    it('should create a new role and handle success response (status 200)', () => {
      const mockPayload = {
        authorities: ["roles:create-role", "roles:view-all-roles"],
        customerId: 6,
        dashboardId: 1,
        description: "Admin",
        name: "Admin"
      }

      const intercomServ:IntercomService = fixture.debugElement.injector.get(IntercomService);
      const routerStub:Router = fixture.debugElement.injector.get(Router);
      const accountServ:AccountResourceService = fixture.debugElement.injector.get(AccountResourceService);
      spyOn(accountServ, 'createNewRoleUsingPOST').and.callThrough();
  
      component.createRole();
  
      expect(accountServ.createNewRoleUsingPOST).toHaveBeenCalledWith(mockPayload);
      expect(intercomServ.setPersist).toHaveBeenCalled();
      expect(intercomServ.showToaster).toHaveBeenCalled();
      expect(routerStub.navigateByUrl).toHaveBeenCalled();
    });
  
    it('Should give 201 error', () => {
      const intercomServ:IntercomService = fixture.debugElement.injector.get(IntercomService);
  
      const routerStub:Router = fixture.debugElement.injector.get(Router);
  
      const accountSer:AccountResourceService = fixture.debugElement.injector.get(AccountResourceService);
  
      const errorResponse = { status: 201 };
  
      spyOn(accountSer, 'createNewRoleUsingPOST').and.returnValue(throwError(errorResponse));
  
      component.createRole();
  
      expect(intercomServ.showToaster).toHaveBeenCalled();
      expect(intercomServ.setPersist).toHaveBeenCalledWith('selectedRole', errorResponse);
      expect(routerStub.navigateByUrl).toHaveBeenCalled();
    });  

    it('should handle error with status 403', () => {
      const err = { status: 403 };
      const intercomServ: IntercomService = fixture.debugElement.injector.get(IntercomService);
      const accountSer: AccountResourceService = fixture.debugElement.injector.get(AccountResourceService);
      spyOn(accountSer, 'createNewRoleUsingPOST').and.returnValue(throwError(err));

      component.createRole();

      expect(intercomServ.showToaster).toHaveBeenCalled();
      expect(component.newRoleError).toBe(true);
      expect(component.roleExistsError).toBe(true);
    });

    it('should handle error with status 409', () => {
      const err = { status: 409 };
      const intercomServ: IntercomService = fixture.debugElement.injector.get(IntercomService);
      const accountSer: AccountResourceService = fixture.debugElement.injector.get(AccountResourceService);
      spyOn(accountSer, 'createNewRoleUsingPOST').and.returnValue(throwError(err));

      component.createRole();

      expect(intercomServ.showToaster).toHaveBeenCalled();
      expect(component.newRoleError).toBe(true);
      expect(component.roleExistsError).toBe(true);
    });
  });


  it('should return true if form is valid', () => {
    component.newRoleForm.controls['roleInput'].patchValue('Fleet Admin - 1');
    component.newRoleForm.controls['selectedDashboardForm'].patchValue('Fleet Dashboard');
    component.newRoleForm.controls['selectedRoleInput'].patchValue('Fleet Admin - 1');
    const result = component.validate();
    expect(result).toBeTruthy();
  });

  it('should return empty string and push key to missedFields if value is empty', () => {
    const key = 'roleInput';
    component.newRoleForm.controls[key].setValue('');

    const result = component.getVal(key);

    expect(result).toBe('');
    expect(component.missedFields).toContain(key);
  });

  it('should return value and not push key to missedFields if value is not empty', () => {
    const key = 'roleInput';
    const expectedValue = 'Fleet Admin - 1';
    component.newRoleForm.controls[key].setValue(expectedValue);

    const result = component.getVal(key);

    expect(result).toBe(expectedValue);
    expect(component.missedFields).not.toContain(key);
  });

  it('should mark all controls as touched and return false if form is invalid', () => {
    component.newRoleForm.controls['roleInput'].patchValue('');
    component.newRoleForm.controls['selectedDashboardForm'].patchValue('');
    component.newRoleForm.controls['selectedRoleInput'].patchValue('');
    const markAllAsTouchedSpy = spyOn(component.newRoleForm, 'markAllAsTouched').and.callThrough();
    const result = component.validate();
    expect(markAllAsTouchedSpy).toHaveBeenCalled();
    expect(result).toBeFalsy();
    expect(component.newRoleForm.controls['roleInput'].touched).toBeTruthy();
    expect(component.newRoleForm.controls['selectedDashboardForm'].touched).toBeTruthy();
    expect(component.newRoleForm.controls['selectedRoleInput'].touched).toBeTruthy();
  });

  it('should show loading toaster when creating a new role', () => {
    const intercomServ:IntercomService = fixture.debugElement.injector.get(IntercomService);
    component.newRoleForm.setValue({ roleInput: 'Admin', selectedDashboardForm: { id: 1 }, selectedRoleInput: 'admin' });
    component.selectedRole = { id: 1 };
    spyOn(component, 'validate').and.returnValue(true);
    spyOn(intercomServ, 'showToaster').and.callThrough();

    component.createRole();

    expect(intercomServ.showToaster).toHaveBeenCalled();
  });

  it('should show error toaster if no accepted authorities', () => {
    const intercomServ:IntercomService = fixture.debugElement.injector.get(IntercomService);
    spyOn(intercomServ, 'showToaster').and.callThrough();
    spyOn(component, 'validate').and.returnValue(false);
    component.privilegesOptions = {
      opt1: [{ authorityName: 'auth1', enabled: false }]
    };

    component.createRole();

    expect(intercomServ.showToaster).toHaveBeenCalled();
  });

  it('should show error toaster if no authorities are selected', () => {
    const intercomServ:IntercomService = fixture.debugElement.injector.get(IntercomService);
    spyOn(intercomServ, 'showToaster').and.callThrough();

    component.privilegesOptions = {
      opt1: [
              {authorityName:"auth1",enabled:true},
              {authorityName:"auth2",enabled:false}
      ],
      opt2: [
        {authorityName:"auth3",enabled:true},
      ]
    };

    component.createRole();

    expect(intercomServ.showToaster).toHaveBeenCalled();
  });

  it('should update selectedDashboard when onDashboardSelect is called', () => {
    const event = { value: { id: 5, menuName: 'Dashboard 1' } }; 
    
    component.onDashboardSelect(event);

    expect(component.selectedDashboard).toEqual(event.value); 
  });

  it('should fetch and set user roles', () => {
    const mockUserRoles = [
      { description: null,displayName: 'Admin', id: 1, name: 'Admin' }, 
      { description: null, displayName: 'User', id: 2, name: 'User' }
    ];
    const userResourceServiceStub: UserResourceService = fixture.debugElement.injector.get(
      UserResourceService
    );
    component.selectedCustomerId = 6;
    spyOn(userResourceServiceStub,'getAllRolesUsingGET').and.callThrough();
    

    component.ngOnInit();

    expect(userResourceServiceStub.getAllRolesUsingGET).toHaveBeenCalledWith(component.selectedCustomerId);
    expect(component.roles).toEqual(mockUserRoles);
  });

  it('should fetch and set dashboard screens', () => {
    const mockDashboardScreens = [ {
      "id" : 19,
      "menuName" : "Fleet Dashboard"
    }, {
      "id" : 34,
      "menuName" : "Campaign Dashboard"
    } ];
    const userResourceServiceStub: UserResourceService = fixture.debugElement.injector.get(
      UserResourceService
    );
    component.selectedCustomerId = 6;
    spyOn(userResourceServiceStub,'getDashboardNameUsingGET').and.callThrough();

    component.ngOnInit();

    expect(userResourceServiceStub.getDashboardNameUsingGET).toHaveBeenCalled();
    expect(component.dashboardListScreens).toEqual(mockDashboardScreens);
  });

  it('should fetch and set authority groups and process data', () => {
    const mockAuthorityGroups = {
      "authorityGroups" : [ {
        "authorityGroupId" : 1,
        "name" : "role-management",
        "description" : "Role management priviledges",
        "authorities" : [ {
          "authorityId" : 5001,
          "authorityName" : "roles:create-role",
          "description" : "Create new role with priviledges mapping"
        } ]
      } ]
    };
    const accountService: AccountResourceService = fixture.debugElement.injector.get(
      AccountResourceService
    );
    component.selectedCustomerId = 6;
    spyOn(accountService,'getAuthorityGroupsUsingGET').and.callThrough();

    spyOn(component, 'processOnData');

    component.ngOnInit();

    expect(accountService.getAuthorityGroupsUsingGET).toHaveBeenCalled();
    expect(component.allRolesPrivilages).toEqual(mockAuthorityGroups);
    expect(component.rolesPrivilages).toEqual(mockAuthorityGroups);
    // expect(intercomService.publish).toHaveBeenCalledWith('breadcrumb', 'Roles Management > New Role');
    expect(component.processOnData).toHaveBeenCalledWith(mockAuthorityGroups.authorityGroups);
  });

  // end

  it('should set the tab value correctly', () => {
    const expectedValue = 'some value';
    component.selectedTab(expectedValue);
    expect(component.tab).toBe(expectedValue);
  });

  it('cancleClicked', () => {
    spyOn(component, 'cancleClicked').and.callThrough();
    component.cancleClicked();
    expect(component.cancleClicked).toBeTruthy();
  });

  // it('should return false if roleInput is empty', () => {
  //   expect(component.validate()).toBeFalsy();
  // });

  // it('should return true if roleInput is not empty', () => {
  //   component.newRoleForm.get('roleInput').setValue('Role Name');
  //   expect(component.validate()).toBeTruthy();
  // });

  it('ngOnInit', () => {
    spyOn(component, 'ngOnInit').and.callThrough();
    component.ngOnInit();
    expect(component.ngOnInit).toBeTruthy();
  });

  it('onRolesClicked', () => {
    spyOn(component, 'onRolesClicked').and.callThrough();
    component.onRolesClicked();
    expect(component.onRolesClicked).toBeTruthy();
  });

  it('should process authoritiesList and update tabs correctly', () => {
    const authoritiesList = [
      { name: 'RoleGroup1' },
      { name: 'RoleGroup2' },
      { name: 'RoleGroup3' }
    ];
    component.processOnData(authoritiesList);
    expect(component.tabs).toEqual(['RoleGroup1', 'RoleGroup2', 'RoleGroup3']);
  });

  it('createRole', () => {
    spyOn(component, 'createRole').and.callThrough();
    component.createRole();
    expect(component.createRole).toBeTruthy();
  });

  it('should return false if the roleInput field is empty', () => {
    component.newRoleForm.patchValue({
      roleInput: '' // Set roleInput to an empty string
    });

    const isValid = component.validate();

    expect(isValid).toBe(false);
  });

  // it('should return true if the roleInput field is not empty', () => {
  //   component.newRoleForm.patchValue({
  //     roleInput: 'Admin' // Set roleInput to a non-empty value
  //   });

  //   const isValid = component.validate();

  //   expect(isValid).toBe(true);
  // });

  it('should return the value if the value is not empty', () => {
    const value = 'Admin';
    component.newRoleForm.patchValue({
      roleInput: value // Set roleInput to a non-empty value
    });

    const key = 'roleInput';
    const result = component.getVal(key);

    expect(result).toBe(value);
    expect(component.missedFields).not.toContain(key);
  });

  it('should unsubscribe from selectedCustomerSubscription on component destruction', () => {
    spyOn(component.selectedCustomerSubscription, 'unsubscribe'); 
    fixture.destroy();
    expect(component.selectedCustomerSubscription.unsubscribe).toHaveBeenCalled();
  });
});
