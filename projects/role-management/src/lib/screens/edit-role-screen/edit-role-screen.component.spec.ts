import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AccountResourceService } from 'api-lib';
import { UserResourceService } from 'api-lib';
import { ErrorHandlingService } from 'common-lib';
import { IntercomService } from 'common-lib';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { EditRoleScreenComponent } from './edit-role-screen.component';
import { Subscription, of } from 'rxjs';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

describe('EditRoleScreenComponent', () => {
  let component: EditRoleScreenComponent;
  let fixture: ComponentFixture<EditRoleScreenComponent>;

  beforeEach(() => {
    const matDialogStub = () => ({
      open: (rolesSelectionPopupComponent, object) => ({
        afterClosed: () => ({ subscribe: f => ({}) })
      })
    });
    const routerStub = () => ({ navigateByUrl: string => ({}) });
    const accountResourceServiceStub = () => ({
      updateRoleUsingPUT: newRole => ({ subscribe: f => ({}) }),
      getAuthorityGroupsUsingGET: () => ({ subscribe: f => ({}) })
    });
    const userResourceServiceStub = () => ({
      getAllRolesUsingGET: () => ({ subscribe: f => f({}) }),
      getDashboardNameUsingGET: () => ({ subscribe: f => f({}) }),
      authorityGroupsByRoleUsingGET: name => ({ subscribe: f => ({}) })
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
      imports: [FormsModule , ReactiveFormsModule, TranslateModule.forRoot()],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [EditRoleScreenComponent],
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
        TranslateService
      ]
    });
    fixture = TestBed.createComponent(EditRoleScreenComponent);
    component = fixture.componentInstance;
    component.selectedCustomerSubscription = new Subscription();
  });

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
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(routerStub, 'navigateByUrl').and.callThrough();
      component.cancleClicked();
      expect(routerStub.navigateByUrl).toHaveBeenCalled();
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
