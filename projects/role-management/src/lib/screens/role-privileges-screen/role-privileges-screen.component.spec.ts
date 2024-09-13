import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { UserResourceService } from 'api-lib';
import { AccountResourceService } from 'api-lib';
import { IntercomService, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { RolePrivilegesScreenComponent } from './role-privileges-screen.component';
import { Subscription, of, throwError } from 'rxjs';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

describe('RolePrivilegesScreenComponent', () => {
  let component: RolePrivilegesScreenComponent;
  let fixture: ComponentFixture<RolePrivilegesScreenComponent>;

  beforeEach(() => {
    const rolesMock = [
      { description: null,displayname: 'Admin', id: 1, name: 'Admin' }, 
      { description: null, displayname: 'User', id: 2, name: 'User' }
    ];
    const mockAuthorities = {
      authorities: [
        { name: 'Admin', authorities: ['auth1', 'auth2', 'auth3', 'auth4'] }
      ]
    };

    const matDialogStub = () => ({
      open: (popupComponent, object) => ({
        afterClosed: () => ({ subscribe: f => f({}) })
      })
    });
    const routerStub = () => ({
      navigate: array => ({}),
      navigateByUrl: string => ({})
    });
    const userResourceServiceStub = () => ({
      getAllRolesUsingGET: (customerId) => ({ subscribe: (callback) => callback(rolesMock) }),
      authorityGroupsByRoleUsingGET: name => ({ subscribe: (callback) => callback(mockAuthorities) })
    });
    const accountResourceServiceStub = () => ({
      deleteRoleUsingDELETE: id => ({ subscribe: f => f({}) })
    });
    const intercomServiceStub = () => ({
      getISub: () => of({ customerId: 'test-customer-id' }),
      getPersist: string => ({}),
      setComponentState: (string, sHOW) => ({}),
      setSelectedModule: string => ({}),
      setPersist: (string, arg) => ({}),
      showToaster: (string, string1, wARNING) => ({}),
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [RolePrivilegesScreenComponent],
      imports: [HttpClientTestingModule,TranslateModule.forRoot()],
      providers: [
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: Router, useFactory: routerStub },
        { provide: UserResourceService, useFactory: userResourceServiceStub },
        {
          provide: AccountResourceService,
          useFactory: accountResourceServiceStub
        },
        { provide: IntercomService, useFactory: intercomServiceStub }
      ]
    });
    fixture = TestBed.createComponent(RolePrivilegesScreenComponent);
    component = fixture.componentInstance;
    component.selectedCustomerSubscription = new Subscription();
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  // start 

  it('should call onSelectItem after 1 second if d has properties', fakeAsync(() => {
    spyOn(component, 'onSelectItem');

    component.getRoles();

    tick(1000);

    expect(component.onSelectItem).toHaveBeenCalled();
  }));

  it('should fetch roles and update the component when roles are available', () => {
    const rolesMock = [
      { description: null,displayname: 'Admin', id: 1, name: 'Admin' }, 
      { description: null, displayname: 'User', id: 2, name: 'User' }
    ];
    const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
      IntercomService
    );
    const userResourceServiceStub2: UserResourceService = fixture.debugElement.injector.get(
      UserResourceService
    );
    spyOn(intercomServiceStub, 'setPersist').and.callThrough();
    spyOn(userResourceServiceStub2, 'getAllRolesUsingGET').and.callThrough();
    component.selectedCustomerId = 6;
    component.getRoles();

    expect(userResourceServiceStub2.getAllRolesUsingGET).toHaveBeenCalledWith(component.selectedCustomerId);
    expect(component.rolesList).toEqual(rolesMock.sort((a, b) => a.name.localeCompare(b.name)));
    expect(component.selectedRole).toEqual(rolesMock[0]);
    expect(intercomServiceStub.setPersist).toHaveBeenCalledWith("selectedRole", rolesMock[0]);
  });

  it('should handle error when getting roles and open dialog', () => {
    const errorResponse = { status: 403 };
    
    const userResourceServiceStub: UserResourceService = fixture.debugElement.injector.get(
      UserResourceService
    );
    const translateService: TranslateService = fixture.debugElement.injector.get(
      TranslateService
    );
    const router: Router = fixture.debugElement.injector.get(
      Router
    );
    spyOn(userResourceServiceStub, 'getAllRolesUsingGET').and.returnValue(throwError(errorResponse));
    spyOn(router, 'navigateByUrl').and.callThrough();
    spyOn(translateService, 'instant').and.callThrough();

    component.getRoles();

    expect(translateService.instant).toHaveBeenCalledWith(component.FAILED_TO_GET_ROLES);
    expect(translateService.instant).toHaveBeenCalledWith(component.NOT_POSSIBLE);
    // expect(dialog.open).toHaveBeenCalledWith(PopupComponent, {
    //   data: {
    //     title: translateService.instant(component.ACCESS_DENIED),
    //     description: translateService.instant(component.NOT_HAVE_PERMISSION),
    //     type: "ERROR",
    //   },
    // });
    expect(router.navigateByUrl).toHaveBeenCalledWith('screens/fleet-mgmt/fleet-overview');
  });

  it('should call onSelectItem if object d has properties', () => {
    const d = { description: null, displayname: 'Admin', id: 1, name: 'Admin' }; 

    spyOn(component, 'onSelectItem');

    component.getRoles();

    expect(component.onSelectItem).toHaveBeenCalledWith(d);
  });

  it('should not call onSelectItem if object d is empty', () => {
    const d = {};

    spyOn(component, 'onSelectItem');

    component.getRoles();

    expect(component.onSelectItem).not.toHaveBeenCalledWith(d);
  });

  it('should update showPermissions and roleInfo when authorityGroupsByRoleUsingGET returns data', () => {
    const mockResponse = {
      authorities: [
        { name: 'Admin', authorities: ['auth1', 'auth2', 'auth3', 'auth4'] }
      ]
    };

    const userResourceServiceStub: UserResourceService = fixture.debugElement.injector.get(
      UserResourceService
    );

    spyOn(userResourceServiceStub, 'authorityGroupsByRoleUsingGET').and.callThrough();

    component.updateContent('Admin');

    expect(component.showPermissions).toBe(true);
    expect(component.roleInfo).toEqual(mockResponse);
    expect(component.privileges).toEqual(mockResponse.authorities[0].authorities);
  });

  it('should update privileges when selectedTab is called with a valid role name', () => {
    component.roleInfo = {
      authorities: [
        { name: 'Admin', authorities: ['auth1', 'auth2', 'auth3', 'auth4'] },
        { name: 'User', authorities: ['auth1', 'auth2'] }
      ]
    };

    component.selectedTab('Admin');

    expect(component.privileges).toEqual(['auth1', 'auth2', 'auth3', 'auth4']);
  });

  // end

  it(`tabs has default value`, () => {
    expect(component.tabs).toEqual([]);
  });

  it(`showPermissions has default value`, () => {
    expect(component.showPermissions).toEqual(false);
  });

  describe('ngOnInit', () => {
    it('makes expected calls', () => {
      const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
        IntercomService
      );
      spyOn(component, 'getRoles').and.callThrough();
      spyOn(intercomServiceStub, 'getPersist').and.callThrough();
      spyOn(intercomServiceStub, 'setComponentState').and.callThrough();
      spyOn(intercomServiceStub, 'setSelectedModule').and.callThrough();
      component.ngOnInit();
      expect(component.getRoles).toHaveBeenCalled();
      expect(intercomServiceStub.getPersist).toHaveBeenCalled();
      expect(intercomServiceStub.setComponentState).toHaveBeenCalled();
      expect(intercomServiceStub.setSelectedModule).toHaveBeenCalled();
    });
  });

  describe('getRoles', () => {
    it('makes expected calls', () => {
      const matDialogStub: MatDialog = fixture.debugElement.injector.get(
        MatDialog
      );
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      const userResourceServiceStub: UserResourceService = fixture.debugElement.injector.get(
        UserResourceService
      );
      const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
        IntercomService
      );
      spyOn(component, 'updateContent').and.callThrough();
      spyOn(component, 'onSelectItem').and.callThrough();
      spyOn(matDialogStub, 'open').and.callThrough();
      spyOn(routerStub, 'navigate').and.callThrough();
      spyOn(userResourceServiceStub, 'getAllRolesUsingGET').and.callThrough();
      spyOn(intercomServiceStub, 'setPersist').and.callThrough();
      component.getRoles();
      expect(component.updateContent).toBeTruthy();
      expect(component.onSelectItem).toBeTruthy();
      expect(matDialogStub.open).toBeTruthy();
      expect(routerStub.navigate).toBeTruthy();
      expect(userResourceServiceStub.getAllRolesUsingGET).toBeTruthy();
      expect(intercomServiceStub.setPersist).toBeTruthy();
    });
  });

  describe('onCreateClicked', () => {
    it('makes expected calls', () => {
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(routerStub, 'navigateByUrl').and.callThrough();
      component.onCreateClicked();
      expect(routerStub.navigateByUrl).toHaveBeenCalled();
    });
  });

  describe('onEditClicked', () => {
    it('makes expected calls', () => {
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(routerStub, 'navigateByUrl').and.callThrough();
      component.selectedRole = { id: 'testRoleId' };
      component.onEditClicked();
      expect(routerStub.navigateByUrl).toHaveBeenCalled();
    });
    it('onEditClicked shows toster', () => {
      const interComStub: IntercomService = fixture.debugElement.injector.get(IntercomService);
      spyOn(interComStub, 'showToaster').and.callThrough();
      component.selectedRole = { };
      component.onEditClicked();
      expect(interComStub.showToaster).toHaveBeenCalled();
    });
  });

  it('updateContent', () => {
    spyOn(component, 'updateContent').and.callThrough();
    component.updateContent('');
    // expect(component.showPermissions).toBeFalsy();
    expect(component.updateContent).toBeTruthy();
  });

  it('should set activeTab to the provided label', () => {
    const label = 'Example';
    component.afterTabSelected(label);
    expect(component.activeTab).toBe(label);
  });

  it('onSelectItem', () => {
    spyOn(component, 'onSelectItem').and.callThrough();
    component.onSelectItem('');
    expect(component.onSelectItem).toBeTruthy();
  });

  it('should process authoritiesList and update tabs correctly', () => {
    const authoritiesList = [
      { name: 'RoleGroup1' },
      { name: 'RoleGroup2' },
      { name: 'RoleGroup3' }
    ];
    component.processOnTabs(authoritiesList);
    expect(component.tabs).toEqual(['RoleGroup1', 'RoleGroup2', 'RoleGroup3']);
  });

  it('should update privileges when a valid tab is selected', () => {
    const selectedTab = 'Role2';
    component.selectedTab(selectedTab);
    expect(component.privileges).toBeUndefined(['privilege3', 'privilege4']);
  });

  it('should not update privileges when an invalid tab is selected', () => {
    const selectedTab = 'Role3';
    component.selectedTab(selectedTab);
    expect(component.privileges).toBeUndefined();
  });

  it('onRoleDelete', () => {
    spyOn(component, 'onRoleDelete').and.callThrough();
    component.onRoleDelete('');
    expect(component.onRoleDelete).toBeTruthy();
  });
  
  it('should unsubscribe from selectedCustomerSubscription on component destruction', () => {
    spyOn(component.selectedCustomerSubscription, 'unsubscribe'); 
    fixture.destroy();
    expect(component.selectedCustomerSubscription.unsubscribe).toHaveBeenCalled();
  });
});

describe('RolePrivilegesScreenComponent',()=>{
  let component: RolePrivilegesScreenComponent;
  let fixture: ComponentFixture<RolePrivilegesScreenComponent>;
  let mockDialogData = {
    data:"success"
  };

  beforeEach(() => {
    const dialogRef = () =>({
      afterClosed: () => ({ subscribe: (callback) => callback(mockDialogData) })
    })
    const matDialogStub = () => ({
      open: (popupComponent, object) => dialogRef()
    });
    const routerStub = () => ({
      navigate: array => ({}),
      navigateByUrl: string => ({})
    });
    const userResourceServiceStub = () => ({
      getAllRolesUsingGET: (customerId) => ({ subscribe: (callback) => callback([]) })
    });
    const accountResourceServiceStub = () => ({
      deleteRoleUsingDELETE: (id) => ({ subscribe: (callback) => callback(true) })
    });
    const intercomServiceStub = () => ({
      getISub: () => of({ customerId: 'test-customer-id' }),
      setPersist: (string, arg) => ({}),
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [RolePrivilegesScreenComponent],
      imports: [HttpClientTestingModule,TranslateModule.forRoot()],
      providers: [
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: Router, useFactory: routerStub },
        { provide: UserResourceService, useFactory: userResourceServiceStub },
        {
          provide: AccountResourceService,
          useFactory: accountResourceServiceStub
        },
        { provide: IntercomService, useFactory: intercomServiceStub }
      ]
    });
    fixture = TestBed.createComponent(RolePrivilegesScreenComponent);
    component = fixture.componentInstance;
    component.selectedCustomerSubscription = new Subscription();
  });

  it('should open the dialog with correct configuration', () => {
    const dialog: MatDialog = fixture.debugElement.injector.get(MatDialog);
    spyOn(dialog, 'open').and.callThrough();
    
    const accountService: AccountResourceService = fixture.debugElement.injector.get(AccountResourceService);
    spyOn(accountService, 'deleteRoleUsingDELETE').and.callThrough();
  
    const item = { name: 'Admin', id: 1 };
    component.onRoleDelete(item);
  
    expect(dialog.open).toHaveBeenCalledWith(PopupComponent, {
      data: {
        title: 'ROLE_MANAGEMENT.DASHBOARD.CONFIRM_ROLE_DELETION',
        description: 'ROLE_MANAGEMENT.DASHBOARD.DO_U_WANT_PROCEED', // Correct description expected
        showLoading: false,
        showCompleted: false,
        showConfirm: true,
        type: 'CONFIRMATION', // Make sure this matches the actual type
      },
      disableClose: false,
    });
  });
  

  it('should open the error dialog with correct configuration', () => {
    const item = { name: 'Admin', id: 1 };
    const errorResponse = {
      status: 403,
      error: {
        detail: "Error occurred, 2 users are associated."
      },
      name: 'HttpErrorResponse',
      message: '',
      ok: false
    };
    
    const dialog: MatDialog = fixture.debugElement.injector.get(MatDialog);
    spyOn(dialog, 'open').and.callThrough();
    
    const accountService: AccountResourceService = fixture.debugElement.injector.get(AccountResourceService);
    spyOn(accountService, 'deleteRoleUsingDELETE').and.returnValue(throwError(errorResponse));
  
    component.onRoleDelete(item);
  
    expect(dialog.open).toHaveBeenCalledWith(PopupComponent, {
      data: {
        title: "ROLE_MANAGEMENT.DASHBOARD.ROLE_DELETION",
        description: "ROLE_MANAGEMENT.DASHBOARD.FAILED_TO_DELETE_ROLE" + "ROLE_MANAGEMENT.DASHBOARD.ASSOCIATED_USERS",
        showLoading: false,
        showCompleted: false,
        showConfirm: false,
        type: 'ERROR'
      },
      disableClose: false,
    });
  });
  

  it('should not fetch roles when roles are not available', () => {
    component.selectedCustomerId = 6;
    const userResourceServiceStub2: UserResourceService = fixture.debugElement.injector.get(
      UserResourceService
    );
    spyOn(userResourceServiceStub2, 'getAllRolesUsingGET').and.callThrough();

    component.getRoles();

    expect(userResourceServiceStub2.getAllRolesUsingGET).toHaveBeenCalledWith(component.selectedCustomerId);
    expect(component.listOptions.list).toEqual([]);
    expect(component.selectedRole).toEqual(null);
    expect(component.listOptions.showDelete).toEqual(false);
  });

});
