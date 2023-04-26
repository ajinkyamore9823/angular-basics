import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { AccountResourceService } from 'api-lib';
import { AuthenticationService } from 'authentication-lib';
import { ErrorHandlingService } from 'common-lib';
import { UserResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { Router } from '@angular/router';
import { NewUserScreenComponent } from './new-user-screen.component';

describe('NewUserScreenComponent', () => {
  let component: NewUserScreenComponent;
  let fixture: ComponentFixture<NewUserScreenComponent>;

  beforeEach(() => {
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

  // describe('validate', () => {
  //   it('makes expected calls', () => {
  //     spyOn(component, 'getVal').and.callThrough();
  //     component.validate();
  //     expect(component.getVal).toHaveBeenCalled();
  //   });
  // });

  // describe('saveUser', () => {
  //   it('makes expected calls', () => {
  //     const accountResourceServiceStub: AccountResourceService = fixture.debugElement.injector.get(
  //       AccountResourceService
  //     );
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     const routerStub: Router = fixture.debugElement.injector.get(Router);
  //     spyOn(component, 'validate').and.callThrough();
  //     spyOn(component, 'patchCustomers').and.callThrough();
  //     spyOn(component, 'patchRoles').and.callThrough();
  //     spyOn(
  //       accountResourceServiceStub,
  //       'registerAccountUsingPOST'
  //     ).and.callThrough();
  //     spyOn(intercomServiceStub, 'showToaster').and.callThrough();
  //     spyOn(intercomServiceStub, 'publish').and.callThrough();
  //     spyOn(routerStub, 'navigateByUrl').and.callThrough();
  //     component.saveUser();
  //     expect(component.validate).toHaveBeenCalled();
  //     expect(component.patchCustomers).toHaveBeenCalled();
  //     expect(component.patchRoles).toHaveBeenCalled();
  //     expect(
  //       accountResourceServiceStub.registerAccountUsingPOST
  //     ).toHaveBeenCalled();
  //     expect(intercomServiceStub.showToaster).toHaveBeenCalled();
  //     expect(intercomServiceStub.publish).toHaveBeenCalled();
  //     expect(routerStub.navigateByUrl).toHaveBeenCalled();
  //   });
  // });

  // describe('ngOnInit', () => {
  //   it('makes expected calls', () => {
  //     const userResourceServiceStub: UserResourceService = fixture.debugElement.injector.get(
  //       UserResourceService
  //     );
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(
  //       userResourceServiceStub,
  //       'rolesWithAuthorityGroupsUsingGET'
  //     ).and.callThrough();
  //     spyOn(intercomServiceStub, 'setSelectedModule').and.callThrough();
  //     spyOn(intercomServiceStub, 'setComponentState').and.callThrough();
  //     spyOn(intercomServiceStub, 'getPersist').and.callThrough();
  //     component.ngOnInit();
  //     expect(
  //       userResourceServiceStub.rolesWithAuthorityGroupsUsingGET
  //     ).toHaveBeenCalled();
  //     expect(intercomServiceStub.setSelectedModule).toHaveBeenCalled();
  //     expect(intercomServiceStub.setComponentState).toHaveBeenCalled();
  //     expect(intercomServiceStub.getPersist).toHaveBeenCalled();
  //   });
  // });

  // describe('onRolesClicked', () => {
  //   it('makes expected calls', () => {
  //     const matDialogStub: MatDialog = fixture.debugElement.injector.get(
  //       MatDialog
  //     );
  //     spyOn(matDialogStub, 'open').and.callThrough();
  //     component.onRolesClicked();
  //     expect(matDialogStub.open).toHaveBeenCalled();
  //   });
  // });

  // describe('onCustomerClicked', () => {
  //   it('makes expected calls', () => {
  //     const matDialogStub: MatDialog = fixture.debugElement.injector.get(
  //       MatDialog
  //     );
  //     spyOn(matDialogStub, 'open').and.callThrough();
  //     component.onCustomerClicked();
  //     expect(matDialogStub.open).toHaveBeenCalled();
  //   });
  // });
});
