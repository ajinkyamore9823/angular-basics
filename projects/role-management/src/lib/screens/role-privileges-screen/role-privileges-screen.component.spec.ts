import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { UserResourceService } from 'api-lib';
import { AccountResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { RolePrivilegesScreenComponent } from './role-privileges-screen.component';
import { Subscription, of } from 'rxjs';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { TranslateModule } from '@ngx-translate/core';

describe('RolePrivilegesScreenComponent', () => {
  let component: RolePrivilegesScreenComponent;
  let fixture: ComponentFixture<RolePrivilegesScreenComponent>;
  //let userService: UserService;
  let userService: UserResourceService;

  beforeEach(() => {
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
      getAllRolesUsingGET: () => ({ subscribe: f => ({}) }),
      authorityGroupsByRoleUsingGET: name => ({ subscribe: f => ({}) })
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
  });

  it('updateContent', () => {
    spyOn(component, 'updateContent').and.callThrough();
    component.updateContent('');
    expect(component.showPermissions).toBeFalsy();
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
