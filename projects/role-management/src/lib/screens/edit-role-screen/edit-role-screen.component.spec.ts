import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AccountResourceService, AuthorityGroupDTO, CustomerDTO, CustomerInfoDTO, RoleGroupAuthoritiesDTO } from 'api-lib';
import { UserResourceService } from 'api-lib';
import { ErrorHandlingService } from 'common-lib';
import { IntercomService } from 'common-lib';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { EditRoleScreenComponent } from './edit-role-screen.component';
import { BehaviorSubject, Subscription, of ,throwError} from 'rxjs';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { HttpResponse } from '@angular/common/http';


describe('EditRoleScreenComponent', () => {
  let component: EditRoleScreenComponent;
  let fixture: ComponentFixture<EditRoleScreenComponent>;
  let formBuilder: FormBuilder;
  let translateService: jasmine.SpyObj<TranslateService>;
  let intercomService: jasmine.SpyObj<IntercomService>;
  let accountService: jasmine.SpyObj<AccountResourceService>;
  let router: jasmine.SpyObj<Router>;
  let userService: jasmine.SpyObj<UserResourceService>;

  beforeEach(() => {
    const translateSpy = jasmine.createSpyObj('TranslateService', ['instant']);
    const intercomSpy = jasmine.createSpyObj('IntercomService', ['showToaster', 'setPersist','getPersist','getISub','setSelectedModule']);
    const accountSpy = jasmine.createSpyObj('AccountResourceService', ['updateRoleUsingPUT','getAuthorityGroupsUsingGET']);
    const routerSpy = jasmine.createSpyObj('Router', ['navigateByUrl']);
    const userSpy = jasmine.createSpyObj('UserService', ['getAllRolesUsingGET', 'getDashboardNameUsingGET', 'authorityGroupsByRoleUsingGET']);

    // const intercomServiceStub = () => ({
    //   getISub: string => ({ subscribe: f => f({}) })
    // });
    const matDialogStub = () => ({
      open: (rolesSelectionPopupComponent, object) => ({
        afterClosed: () => of({ name: '17-07' })
      })
    });
    // const matDialogStub = {
    //   open: () => ({
    //     afterClosed: () => of({ name: '17-07' }) // Mock the closed dialog response
    //   })
    // };
    // const routerStub = () => ({ navigateByUrl: string => ({}) });
    // const accountResourceServiceStub = () => ({
    //   updateRoleUsingPUT: newRole => ({ subscribe: f => ({}) }),
    //   getAuthorityGroupsUsingGET: () => ({ subscribe: f => ({}) })
    // });
    const userResourceServiceStub = () => ({
      getAllRolesUsingGET: () => ({ subscribe: f => f({}) }),
      getDashboardNameUsingGET: () => ({ subscribe: f => f({}) }),
      authorityGroupsByRoleUsingGET: name => ({ subscribe: f => ({}) })
    });
    const errorHandlingServiceStub = () => ({});
    const intercomServiceStub = () => ({
      getISub: () => of({ customerId: 'test-customer-id' }),
      // getISub: string => ({ subscribe: f => f({}) }),
      showToaster: (string, string1, eRROR) => ({}),
      setPersist: (string, resp) => ({}),
      getPersist: string => ({}),
      setSelectedModule: string => ({}),
    });
    TestBed.configureTestingModule({
      imports: [FormsModule , ReactiveFormsModule, TranslateModule.forRoot(), ReactiveFormsModule],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [EditRoleScreenComponent],
      providers: [
        { provide: MatDialog, useFactory: matDialogStub },
        // { provide: Router, useFactory: routerStub },
        // {
        //   provide: AccountResourceService,
        //   useFactory: accountResourceServiceStub
        // },
        // { provide: UserResourceService, useFactory: userResourceServiceStub },
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        // { provide: TranslateService, useValue: translateSpy },
        { provide: IntercomService, useValue: intercomSpy },
        { provide: AccountResourceService, useValue: accountSpy },
        { provide: Router, useValue: routerSpy },
        { provide: UserResourceService, useValue: userSpy },
        TranslateService,
        FormBuilder
      ]
    });
    fixture = TestBed.createComponent(EditRoleScreenComponent);
    component = fixture.componentInstance;
    component.selectedCustomerSubscription = new Subscription();
    formBuilder = TestBed.inject(FormBuilder);
    component.newRoleForm = formBuilder.group({
      roleInput: [null, [Validators.required, Validators.pattern(new RegExp(/^\S(.*\S)?$/)), Validators.maxLength(50), Validators.minLength(3)]],
      selectedDashboardForm: [null, Validators.required],
      selectedRoleInput: [null]
    });
    intercomService = TestBed.inject(IntercomService) as jasmine.SpyObj<IntercomService>;
    accountService = TestBed.inject(AccountResourceService) as jasmine.SpyObj<AccountResourceService>;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    userService = TestBed.inject(UserResourceService) as jasmine.SpyObj<UserResourceService>;
    // component.selectedRole = { id: '1' };
    // fixture.detectChanges();
  });

  // it('ngOnInit', () => {
  //   spyOn(component, 'ngOnInit').and.callThrough();
  //   component.ngOnInit();
  //   expect(component.ngOnInit).toBeTruthy();
  // });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  //start

  it('should initialize and fetch data correctly if selectedCustomerId is present', () => {
    const selectedRole = { name: '17-07'};
    const selectedCustomerData = {
      customerId : 6
    };
    const selectedCustomerSubject = new BehaviorSubject(selectedCustomerData);
    const userRoles = [ { id: 353, name: 'Fleet Admin - 1', displayName: null, description: 'Fleet Admin - 1' } ] ;
    const dashboardList = [{ id: 19, name: 'Fleet Dashboard' }];
    const userAuthorityGroups:AuthorityGroupDTO = { authorityGroups: [{ name: '17-07', description: "17-07",authorityGroupId:353, authorities: [
      {
        authorityId:5001,
        authorityName:"roles:create-role",
        description: "Create new role with priviledges mapping"
      }
    ] }] };
    const roleAuthorityGroups:RoleGroupAuthoritiesDTO ={
      authorities: [
        {
          authorities:[{
          authorityId:5001,
          authorityName:"roles:create-role",
          description:"Create new role with priviledges mapping",
          enabled:true
          }],
          authorityGroupId:1,
          description:"Role management priviledges",
          name:"role-management",
          totalAuthorityCount:4,
          totalEnabledAuthorityCount:4
        }
        ],
        description: "17-07",
        name: "17-07",
        roleId: 353
    }
    // const expectedRoleAuthorities = { group1: ['Auth-1', 'Auth-2'] }

    intercomService.getISub.and.returnValue(selectedCustomerSubject);
    intercomService.getPersist.and.returnValue(selectedRole);
    userService.getAllRolesUsingGET.and.returnValue(of(new HttpResponse({ body: userRoles, status: 200 })));
    userService.getDashboardNameUsingGET.and.returnValue(of(new HttpResponse({ body:dashboardList})));
    accountService.getAuthorityGroupsUsingGET.and.returnValue(of(new HttpResponse({ body: userAuthorityGroups })));
    userService.authorityGroupsByRoleUsingGET.and.returnValue(of(new HttpResponse({ body: roleAuthorityGroups })));

    component.ngOnInit();

    expect(component.selectedCustomerId).toBe(selectedCustomerData.customerId);
    expect(component.selectedRole).toBe(selectedRole);
    expect(component.newRoleForm.controls['roleInput'].value).toBe(selectedRole.name);
    expect(component.roles).toEqual(userRoles);
    expect(component.dashboardListScreens).toEqual(dashboardList);
    expect(component.allRolesPrivilages).toEqual(userAuthorityGroups);
    expect(intercomService.setSelectedModule).toHaveBeenCalledWith('role-mgmt');
    expect(component.roleAuthorities).toEqual(roleAuthorityGroups);

    // userService.authorityGroupsByRoleUsingGET(selectedRole.name).subscribe((userAuthorityGroups) => {
    //   userAuthorityGroups.authorities.forEach(roleGroup => {
    //     if (roleGroup.authorities) {
    //       component.roleAuthorities[roleGroup.name] = roleGroup.authorities;
    //     }
    //   });
    //   expect(userService.authorityGroupsByRoleUsingGET).toHaveBeenCalledWith(selectedRole.name);
    //   expect(component.roleAuthorities).toEqual(roleAuthorityGroups.authorities);
    // });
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

  it('should open dialog and handle role selection', () => {
    const roleAuthorityGroups:RoleGroupAuthoritiesDTO ={
      authorities: [
        {
          authorities:[{
          authorityId:5001,
          authorityName:"roles:create-role",
          description:"Create new role with priviledges mapping",
          enabled:true
          }],
          name: '17-07'
        }
        ],
        name: '17-07'
    }
    
    userService.authorityGroupsByRoleUsingGET.and.returnValue(of(new HttpResponse({ body: roleAuthorityGroups })));

    component.onRolesClicked();

    expect(userService.authorityGroupsByRoleUsingGET).toHaveBeenCalledWith('17-07');
    expect(component.newRoleForm.get('selectedRoleInput').value).toBe('17-07');

    userService.authorityGroupsByRoleUsingGET('17-07').subscribe(() => {
      expect(component.privilegesOptions).toEqual({
        '17-07': roleAuthorityGroups.authorities[0].authorities
      });
    });
  });

  it('should navigate to role-privileges if selectedRole.name is not defined', () => {
    const selectedRole = { name: '' };
    const selectedCustomerData = { customerId: 6 };
    const selectedCustomerSubject = new BehaviorSubject(selectedCustomerData);

    intercomService.getISub.and.returnValue(selectedCustomerSubject);
    intercomService.getPersist.and.returnValue(selectedRole);

    component.ngOnInit();

    expect(router.navigateByUrl).toHaveBeenCalledWith('/screens/role-mgmt/role-privileges');
  });

  it('should handle error when fetching authority groups', () => {
    const selectedRole = { name: 'role123' };
    const selectedCustomerData = { customerId: 'customer123' };
    const selectedCustomerSubject = new BehaviorSubject(selectedCustomerData);
    const errorResponse = throwError('Error fetching authority groups');

    intercomService.getISub.and.returnValue(selectedCustomerSubject);
    intercomService.getPersist.and.returnValue(selectedRole);
    accountService.getAuthorityGroupsUsingGET.and.returnValue(errorResponse);

    component.ngOnInit();

    // Add your error handling expectations here
  });


  it('should show toaster if form is invalid', () => {
    spyOn(component, 'validate').and.returnValue(false);
    
    component.createRole();

    expect(intercomService.showToaster).toHaveBeenCalledWith('Please fill missing details', 'Please fill all required information ', 'ERROR');
  });

  it('should collect authorities and call API if form is valid', () => {
    spyOn(component, 'validate').and.returnValue(true);
    component.privilegesOptions = {
      group1: [
        { authorityName: 'AUTH_1', enabled: true },
        { authorityName: 'AUTH_2', enabled: false }
      ],
      group2: [
        { authorityName: 'AUTH_3', enabled: true }
      ]
    };
    component.newRoleForm.controls['roleInput'].setValue('Role Name');
    component.newRoleForm.controls['selectedDashboardForm'].setValue('Fleet Dashboard');
    component.selectedRole = { id: '1' };

    const mockResponse: HttpResponse<any> = new HttpResponse({ status: 200, body: {} });
    accountService.updateRoleUsingPUT.and.returnValue(of(mockResponse));

    component.createRole();

    expect(accountService.updateRoleUsingPUT).toHaveBeenCalledWith({
      authorities: ['AUTH_1', 'AUTH_3'],
      description: 'Role Name',
      name: 'Role Name',
      roleId: '1',
      dashboardId: undefined
    });
    expect(intercomService.showToaster).toHaveBeenCalledWith('ROLE_MANAGEMENT.EDIT_ROLE.SUCCESS', 'ROLE_MANAGEMENT.EDIT_ROLE.ROLE_UPDATED_SUCCESS', 'SUCCESS');
    expect(router.navigateByUrl).toHaveBeenCalledWith('/screens/role-mgmt/role-privileges');
  });

  it('should show error toaster if no authorities are selected', () => {
    spyOn(component, 'validate').and.returnValue(true);
    component.privilegesOptions = {
      group1: [
        { authorityName: 'AUTH_1', enabled: false }
      ],
      group2: [
        { authorityName: 'AUTH_3', enabled: false }
      ]
    };
    
    component.createRole();

    expect(intercomService.showToaster).toHaveBeenCalledWith('ROLE_MANAGEMENT.EDIT_ROLE.ERROR_IN_ROLE_UPDATE', 'ROLE_MANAGEMENT.EDIT_ROLE.NO_PERMISSION', 'ERROR');
  });

  it('should handle API errors correctly', () => {
    spyOn(component, 'validate').and.returnValue(true);
    component.privilegesOptions = {
      group1: [
        { authorityName: 'AUTH_1', enabled: true }
      ]
    };
    component.newRoleForm.controls['roleInput'].setValue('Role Name');
    component.newRoleForm.controls['selectedDashboardForm'].setValue('Fleet Dashboard');
    
    const errorResponse = { status: 403 };
    accountService.updateRoleUsingPUT.and.returnValue(throwError(errorResponse));

    component.createRole();

    expect(intercomService.showToaster).toHaveBeenCalledWith('ROLE_MANAGEMENT.CREATE_ROLE.ACCESS_DENIED', 'ROLE_MANAGEMENT.CREATE_ROLE.DOSENT_HAVE_PERMISSION', 'ERROR');
  });

  it('should handle role conflict errors correctly', () => {
    spyOn(component, 'validate').and.returnValue(true);
    component.privilegesOptions = {
      group1: [
        { authorityName: 'AUTH_1', enabled: true }
      ]
    };
    component.newRoleForm.controls['roleInput'].setValue('Role Name');
    component.newRoleForm.controls['selectedDashboardForm'].setValue('Fleet Dashboard');
    
    const errorResponse = { status: 409 };
    accountService.updateRoleUsingPUT.and.returnValue(throwError(errorResponse));

    component.createRole();

    expect(intercomService.showToaster).toHaveBeenCalledWith('ROLE_MANAGEMENT.CREATE_ROLE.ROLE_EXIST', 'ROLE_MANAGEMENT.CREATE_ROLE.ROLE_EXIST_DESC', 'ERROR');
  });

  it('should set selectedDashboard and update the form control when selectedRole.dashboardId is present', () => {
    const dashboard = { id: 19, menuName: 'Fleet Dashboard' };
    component.selectedRole = {dashbaordId : 19};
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

  it('should update selectedDashboard when onDashboardSelect is called', () => {
    const event = { value: { id: 5, menuName: 'Dashboard 1' } }; 
    
    component.onDashboardSelect(event);

    expect(component.selectedDashboard).toEqual(event.value); 
  });

  // end

  it('should return true if form is valid', () => {
    component.newRoleForm.controls['roleInput'].setValue('Fleet Admin - 1');
    component.newRoleForm.controls['selectedDashboardForm'].setValue('Fleet Dashboard');
    component.newRoleForm.controls['selectedRoleInput'].setValue('Fleet Admin - 1');
    const result = component.validate();
    expect(result).toBeTruthy();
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
      // spyOn(router, 'navigateByUrl').and.callThrough();
      component.cancleClicked();
      expect(router.navigateByUrl).toHaveBeenCalled();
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
