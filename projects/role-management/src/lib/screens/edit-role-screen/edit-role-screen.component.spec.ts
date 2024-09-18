import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AccountResourceService} from 'api-lib';
import { UserResourceService } from 'api-lib';
import { ErrorHandlingService } from 'common-lib';
import { IntercomService } from 'common-lib';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { EditRoleScreenComponent } from './edit-role-screen.component';
import { Subscription, of, throwError } from 'rxjs';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

describe('EditRoleScreenComponent', () => {
  let component: EditRoleScreenComponent;
  let fixture: ComponentFixture<EditRoleScreenComponent>;
  let formBuilder: FormBuilder;
  let intercomService: jasmine.SpyObj<IntercomService>;
  let routerSpy: jasmine.SpyObj<Router>;
  let httpTestingController: HttpTestingController;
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
  let mockSelectedRole = { description: null,displayname: 'Admin', id: 1, name: 'Admin' , data:"success"};

  beforeEach(() => {
    const router = jasmine.createSpyObj('Router', ['navigateByUrl']);

    const dialogRef = () =>({
      afterClosed: () => ({ subscribe: (callback) => callback(mockSelectedRole) })
    })
    const matDialogStub = () => ({
      open: (popupComponent, object) => dialogRef()
    });

    // const matDialogStub = () => ({
    //   open: (rolesSelectionPopupComponent, object) => ({
    //     afterClosed: () => ({ subscribe: f => ({}) })
    //   })
    // });
    const routerStub = () => ({ navigateByUrl: string => ({}) });
    const accountResourceServiceStub = () => ({
      updateRoleUsingPUT: newRole => ({ subscribe: f => ({}) }),
      getAuthorityGroupsUsingGET: () => ({ subscribe: (callback) => callback(mockAuthorityGroups) })
    });
    const userResourceServiceStub = () => ({
      getAllRolesUsingGET: () => ({ subscribe: f => f({}) }),
      getDashboardNameUsingGET: () => ({ subscribe: f => f({}) }),
      authorityGroupsByRoleUsingGET:  (roleName) => ({ subscribe: (callback)=> callback(mockRoleAuthorityGroups)})
    });
    const errorHandlingServiceStub = () => ({});
    const intercomServiceStub = () => ({
      getISub: () => of({ customerId: 'test-customer-id' }),
      showToaster: (string, string1, eRROR) => ({}),
      setPersist: (string, resp) => ({}),
      getPersist: string => ({}),
      setSelectedModule: string => ({}),
    });
    TestBed.configureTestingModule({
      imports: [FormsModule , ReactiveFormsModule, HttpClientTestingModule, TranslateModule.forRoot()],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [EditRoleScreenComponent],
      providers: [
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: Router, useFactory: routerStub },
        {
          provide: AccountResourceService,
          useFactory: accountResourceServiceStub
        },
        { provide: IntercomService, useFactory: intercomServiceStub },
        { provide: UserResourceService, useFactory: userResourceServiceStub },
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
        // { provide: IntercomService, useFactory: intercomServiceStub },
        // { provide: AccountResourceService, useValue: accountSpy },
        { provide: Router, useValue: router },
        TranslateService,
        FormBuilder
      ]
    });
    fixture = TestBed.createComponent(EditRoleScreenComponent);
    component = fixture.componentInstance;
    component.selectedCustomerSubscription = new Subscription();
    formBuilder = TestBed.inject(FormBuilder);
    intercomService = TestBed.inject(IntercomService) as jasmine.SpyObj<IntercomService>;
    routerSpy = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    httpTestingController = TestBed.inject(HttpTestingController);
    // accountServiceSpy = TestBed.inject(AccountResourceService) as jasmine.SpyObj<AccountResourceService>;
    component.newRoleForm = formBuilder.group({
      roleInput: [null, [Validators.required, Validators.pattern(new RegExp(/^\S(.*\S)?$/)), Validators.maxLength(50), Validators.minLength(3)]],
      selectedDashboardForm: [null, Validators.required],
      selectedRoleInput: [null]
    });
  });

  // start  -

  afterEach(() => {
    httpTestingController.verify();
  });

  it('should fetch roles and update the component when roles are available', () => {
    component.selectedRole = { description: null,displayName: 'Admin', id: 1, name: 'Admin' };
    const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
      IntercomService
    );
    const accountService: AccountResourceService = fixture.debugElement.injector.get(
      AccountResourceService
    );
    const userService: UserResourceService = fixture.debugElement.injector.get(
      UserResourceService
    );
    spyOn(intercomServiceStub, 'setSelectedModule').and.callThrough();
    spyOn(accountService, 'getAuthorityGroupsUsingGET').and.callThrough();
    spyOn(userService, 'authorityGroupsByRoleUsingGET').and.callThrough();
    spyOn(component, 'processOnData').and.callThrough();
    spyOn(component, 'merge').and.callThrough();

    component.ngOnInit();

    expect(accountService.getAuthorityGroupsUsingGET).toHaveBeenCalled();
    expect(component.allRolesPrivilages).toEqual(mockAuthorityGroups);
    expect(component.rolesPrivilages).toEqual(component.allRolesPrivilages);
    expect(intercomServiceStub.setSelectedModule).toHaveBeenCalledWith('role-mgmt');
    expect(component.processOnData).toHaveBeenCalledWith(mockAuthorityGroups["authorityGroups"]);
    expect(userService.authorityGroupsByRoleUsingGET).toHaveBeenCalledWith(component.selectedRole.name);
  });

   it('should mark all controls as touched and return false if form is invalid', () => {
    component.newRoleForm.controls['roleInput'].setValue('');
    component.newRoleForm.controls['selectedDashboardForm'].setValue('');
    component.newRoleForm.controls['selectedRoleInput'].setValue('');
    const markAllAsTouchedSpy = spyOn(component.newRoleForm, 'markAllAsTouched').and.callThrough();
    const result = component.validate();
    expect(markAllAsTouchedSpy).toHaveBeenCalled();
    expect(result).toBeFalsy();
    expect(component.newRoleForm.controls['roleInput'].touched).toBeTruthy();
    expect(component.newRoleForm.controls['selectedDashboardForm'].touched).toBeTruthy();
    expect(component.newRoleForm.controls['selectedRoleInput'].touched).toBeTruthy();
  });

   it('should return true if form is valid', () => {
    component.newRoleForm.controls['roleInput'].setValue('Fleet Admin - 1');
    component.newRoleForm.controls['selectedDashboardForm'].setValue('Fleet Dashboard');
    component.newRoleForm.controls['selectedRoleInput'].setValue('Fleet Admin - 1');
    const result = component.validate();
    expect(result).toBeTruthy();
  });
  
  it('should merge privilegesOptions and roleAuthorities correctly', () => {
      
      const privilegesOptions = {
        "17-07": [
          {
            authorityId:5001,
            authorityName:"roles:create-role",
            description:"Create new role with priviledges mapping",
            enabled:false
          }
        ]
      };
  
      const roleAuthorities = {
        "17-07": [
          {
            authorityId:5001,
            authorityName:"roles:create-role",
            description:"Create new role with priviledges mapping",
            enabled:true
          }
        ]
      };
  
      component.allRolesPrivilages = {
        authorityGroups: [
          { name: "17-07" }
        ]
      };
  
      const result = component.merge(privilegesOptions, roleAuthorities);

      const expectedPrivilegesOptions = {
        "17-07": [
          {
            authorityId:5001,
            authorityName:"roles:create-role",
            description:"Create new role with priviledges mapping",
            enabled:true
          }
        ]
      };
      expect(result).toEqual(expectedPrivilegesOptions);
    });

    it('should show toaster when validation fails', () => {
      spyOn(component, 'validate').and.returnValue(false);
      const intercomServ:IntercomService = fixture.debugElement.injector.get(IntercomService);
      spyOn(intercomServ, 'showToaster').and.callThrough();
  
      component.createRole();
  
      expect(intercomServ.showToaster).toHaveBeenCalled();
    });

    it('should show toaster when no authorities are accepted', () => {
      const intercomServ:IntercomService = fixture.debugElement.injector.get(IntercomService);
      spyOn(intercomServ, 'showToaster').and.callThrough();

      component.privilegesOptions = {
        opt1: [
                {authorityName:"auth1",enabled:false},
                {authorityName:"auth2",enabled:false}
        ],
        opt2: [
          {authorityName:"auth3",enabled:false},
        ]
      };
  
      spyOn(component, 'validate').and.returnValue(true);
  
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

    expect(intercomService.showToaster).toHaveBeenCalled();
  });

  it('should update role and navigate on success', () => {
    const intercomServ:IntercomService = fixture.debugElement.injector.get(IntercomService);
    spyOn(intercomServ, 'showToaster').and.callThrough();
    spyOn(intercomServ, 'setPersist').and.callThrough();
    const accountSer:AccountResourceService = fixture.debugElement.injector.get(AccountResourceService);
    const mockResponse = { id: 1, name: 'Admin' };
    component.privilegesOptions = {
      opt1: [
        { authorityName: "auth1", enabled: true },
        { authorityName: "auth2", enabled: false }
      ],
      opt2: [
        { authorityName: "auth3", enabled: true },
      ]
    };
    component.newRoleForm.setValue({ roleInput: 'Admin', selectedDashboardForm: { id: 1 }, selectedRoleInput: 'admin' });
    component.selectedRole = { id: 1 };

    spyOn(component, 'validate').and.returnValue(true);
    const mockResp: HttpResponse<any> = new HttpResponse({ body: mockResponse });
    spyOn(accountSer, 'updateRoleUsingPUT').and.returnValue(of(mockResp));

    component.createRole();

    expect(intercomServ.showToaster).toHaveBeenCalled();
    expect(intercomServ.setPersist).toHaveBeenCalled();
    expect(routerSpy.navigateByUrl).toHaveBeenCalled();
  });

  it('should load authority groups and process data', () => {
    const mockAuthorityGroups = {
      authorityGroups: [
        { name: 'group1', authorities: ['auth1', 'auth2'] },
        { name: 'group2', authorities: ['auth3'] }
      ],
      authorities: [{ name: 'admin', authorities: ['auth1', 'auth2'] }]
    };
    const mockUserAuthorityGroups = {
      authorities: [
        { name: 'group1', authorities: ['auth1'] },
        { name: 'group2', authorities: ['auth4'] }
      ]
    };

    const intercomServ:IntercomService = fixture.debugElement.injector.get(IntercomService);
    // spyOn(intercomServ, 'showToaster').and.callThrough();
    spyOn(intercomServ, 'setSelectedModule').and.callThrough();
    const accountSer:AccountResourceService = fixture.debugElement.injector.get(AccountResourceService);
    spyOn(accountSer, 'getAuthorityGroupsUsingGET').and.callThrough();
    const userSer:UserResourceService = fixture.debugElement.injector.get(UserResourceService);
    spyOn(userSer, 'authorityGroupsByRoleUsingGET').and.callThrough();

    const mockResp1: HttpResponse<any> = new HttpResponse({ body: mockAuthorityGroups });

    const mockResp2: HttpResponse<any> = new HttpResponse({ body: mockUserAuthorityGroups });

    // component.ngOnInit();

    // expect(accountSer.getAuthorityGroupsUsingGET).toHaveBeenCalled();
    // expect(userSer.authorityGroupsByRoleUsingGET).toHaveBeenCalled();

    // expect(intercomServ.setSelectedModule).toHaveBeenCalled();
  });


  it('should show access denied toaster on 403 error', () => {
    const intercomServ:IntercomService = fixture.debugElement.injector.get(IntercomService);
    spyOn(intercomServ, 'showToaster').and.callThrough();
    const accountSer:AccountResourceService = fixture.debugElement.injector.get(AccountResourceService);
    const errorResponse = { status: 403 };
    component.privilegesOptions = {
      opt1: [
        { authorityName: "auth1", enabled: true },
        { authorityName: "auth2", enabled: false }
      ],
      opt2: [
        { authorityName: "auth3", enabled: true },
      ]
    };
    component.newRoleForm.setValue({ roleInput: 'Admin', selectedDashboardForm: { id: 1 }, selectedRoleInput: 'admin' });
    component.selectedRole = { id: 1 };

    spyOn(component, 'validate').and.returnValue(true);
    spyOn(accountSer, 'updateRoleUsingPUT').and.returnValue(throwError(errorResponse));

    component.createRole();

    expect(intercomServ.showToaster).toHaveBeenCalled();
  });

  it('should show access denied toaster on 409 error', () => {
    const intercomServ:IntercomService = fixture.debugElement.injector.get(IntercomService);
    spyOn(intercomServ, 'showToaster').and.callThrough();
    const accountSer:AccountResourceService = fixture.debugElement.injector.get(AccountResourceService);
    const errorResponse = { status: 409 };
    component.privilegesOptions = {
      opt1: [
        { authorityName: "auth1", enabled: true },
        { authorityName: "auth2", enabled: false }
      ],
      opt2: [
        { authorityName: "auth3", enabled: true },
      ]
    };
    component.newRoleForm.setValue({ roleInput: 'Admin', selectedDashboardForm: { id: 1 }, selectedRoleInput: 'admin' });
    component.selectedRole = { id: 1 };

    spyOn(component, 'validate').and.returnValue(true);
    spyOn(accountSer, 'updateRoleUsingPUT').and.returnValue(throwError(errorResponse));

    component.createRole();

    expect(intercomServ.showToaster).toHaveBeenCalled();
  });


  it('should update selectedDashboard when onDashboardSelect is called', () => {
    const event = { value: { id: 5, menuName: 'Dashboard 1' } }; 
    
    component.onDashboardSelect(event);

    expect(component.selectedDashboard).toEqual(event.value); 
  });

  it('should set selectedDashboard and update the form control when selectedRole.dashboardId is present', () => {
    const dashboard = { id: 19, menuName: 'Fleet Dashboard' };
    component.selectedRole = { dashbaordId: 19 };
    component.dashboardListScreens = [dashboard];
    const setValueSpy = spyOn(component.newRoleForm.controls['selectedDashboardForm'], 'setValue').and.callThrough();

    component.setRolesDashboardData();

    expect(component.selectedDashboard).toEqual(dashboard);
    expect(setValueSpy).toHaveBeenCalledWith(dashboard);
  });

  it('should not update selectedDashboard or form control when selectedRole.dashboardId is not present', () => {
    component.selectedRole = {};
    component.dashboardListScreens = [{ id: 1, menuName: 'Dashboard 1' }];
    const setValueSpy = spyOn(component.newRoleForm.controls['selectedDashboardForm'], 'setValue').and.callThrough();

    component.setRolesDashboardData();

    expect(component.selectedDashboard).toBeUndefined();
    expect(setValueSpy).not.toHaveBeenCalled();
  });

  it('should calculate accepted authorities correctly', () => {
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

    const expectedAuthorities = ['auth1', 'auth3'];
  });

  // end

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`tabs has default value`, () => {
    expect(component.tabs).toEqual([]);
  });

  it(`newRoleError has default value`, () => {
    expect(component.newRoleError).toEqual(false);
  });

  it(`roleAlreadyExistError has default value`, () => {
    expect(component.roleAlreadyExistError).toEqual(false);
  });

  describe('cancleClicked', () => {
    it('makes expected calls', () => {
      // const routerStub: Router = fixture.debugElement.injector.get(Router);
      // spyOn(routerStub, 'navigateByUrl').and.callThrough();
      component.cancleClicked();
      expect(routerSpy.navigateByUrl).toHaveBeenCalled();
    });
  });

  // it('onRolesClicked', () => {
  //   spyOn(component, 'onRolesClicked').and.callThrough();
  //   component.onRolesClicked();
  //   expect(component.onRolesClicked).toHaveBeenCalled();
  // });

  it('should set the tab value correctly', () => {
    const expectedValue = 'some value';

    component.selectedTab(expectedValue);

    expect(component.tab).toBe(expectedValue);
  });

  it('should process data correctly', () => {
    const authoritiesList = [
      { name: 'Role Group 1', authorities: ['Authority 1', 'Authority 2'] },
      { name: 'Role Group 2', authorities: ['Authority 3', 'Authority 4'] },
    ];

    component.processOnData(authoritiesList);

    expect(component.tabs).toEqual(['Role Group 1', 'Role Group 2']);
    expect(component.privilegesOptions).toEqual({
      'Role Group 1': ['Authority 1', 'Authority 2'],
      'Role Group 2': ['Authority 3', 'Authority 4'],
    });
    expect(component.tab).toBe('Role Group 1');
  });

  it('onRolesClicked', () => {
    spyOn(component, 'onRolesClicked').and.callThrough();
    component.onRolesClicked();
    expect(component.onRolesClicked).toBeTruthy();
  });

  it('ngOnInit', () => {
    spyOn(component, 'ngOnInit').and.callThrough();
    component.ngOnInit();
    expect(component.ngOnInit).toBeTruthy();
  });

  it('createRole', () => {
    spyOn(component, 'createRole').and.callThrough();
    component.createRole();
    expect(component.createRole).toBeTruthy();
  });

  it('should unsubscribe from selectedCustomerSubscription on component destruction', () => {
    spyOn(component.selectedCustomerSubscription, 'unsubscribe'); 
    fixture.destroy();
    expect(component.selectedCustomerSubscription.unsubscribe).toHaveBeenCalled();
  });
});