import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { UserResourceService } from 'api-lib';
import { ErrorHandlingService } from 'common-lib';
import { IntercomService } from 'common-lib';
import { EditUserScreenComponent } from './edit-user-screen.component';

describe('EditUserScreenComponent', () => {
  let component: EditUserScreenComponent;
  let fixture: ComponentFixture<EditUserScreenComponent>;

  beforeEach(() => {
    const matDialogStub = () => ({
      open: (rolesSelectionPopupComponent, object) => ({
        afterClosed: () => ({ subscribe: f => f({}) })
      })
    });
    const activatedRouteStub = () => ({ paramMap: { subscribe: f => f({}) } });
    const routerStub = () => ({});
    const userResourceServiceStub = () => ({
      getUserDetailsByIdUsingGET: userId => ({ subscribe: f => f({}) }),
      rolesWithAuthorityGroupsUsingGET: () => ({ subscribe: f => f({}) }),
      updateUserUsingPUT: (userId, object) => ({ subscribe: f => f({}) }),
      updateUserCustomerUsingPUT: (object, userId) => ({
        subscribe: f => f({})
      }),
      updateUserRoleUsingPUT: (userId, object) => ({ subscribe: f => f({}) })
    });
    const errorHandlingServiceStub = () => ({});
    const intercomServiceStub = () => ({
      getPersist: string => ({}),
      setComponentState: (string, dISABLED) => ({}),
      setSelectedModule: string => ({}),
      setPersist: (string, userDetails) => ({}),
      showToaster: (string, arg, eRROR) => ({}),
      model: { selectedModule: {} }
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [EditUserScreenComponent],
      providers: [
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: ActivatedRoute, useFactory: activatedRouteStub },
        { provide: Router, useFactory: routerStub },
        { provide: UserResourceService, useFactory: userResourceServiceStub },
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
        { provide: IntercomService, useFactory: intercomServiceStub }
      ]
    });
    fixture = TestBed.createComponent(EditUserScreenComponent);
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

  it(`missedFields has default value`, () => {
    expect(component.missedFields).toEqual([]);
  });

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
  //       'getUserDetailsByIdUsingGET'
  //     ).and.callThrough();
  //     spyOn(
  //       userResourceServiceStub,
  //       'rolesWithAuthorityGroupsUsingGET'
  //     ).and.callThrough();
  //     spyOn(intercomServiceStub, 'getPersist').and.callThrough();
  //     spyOn(intercomServiceStub, 'setComponentState').and.callThrough();
  //     spyOn(intercomServiceStub, 'setSelectedModule').and.callThrough();
  //     spyOn(intercomServiceStub, 'setPersist').and.callThrough();
  //     component.ngOnInit();
  //     expect(
  //       userResourceServiceStub.getUserDetailsByIdUsingGET
  //     ).toHaveBeenCalled();
  //     expect(
  //       userResourceServiceStub.rolesWithAuthorityGroupsUsingGET
  //     ).toHaveBeenCalled();
  //     expect(intercomServiceStub.getPersist).toHaveBeenCalled();
  //     expect(intercomServiceStub.setComponentState).toHaveBeenCalled();
  //     expect(intercomServiceStub.setSelectedModule).toHaveBeenCalled();
  //     expect(intercomServiceStub.setPersist).toHaveBeenCalled();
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

  // describe('validate', () => {
  //   it('makes expected calls', () => {
  //     spyOn(component, 'getVal').and.callThrough();
  //     component.validate();
  //     expect(component.getVal).toHaveBeenCalled();
  //   });
  // });

  // describe('updateUser', () => {
  //   it('makes expected calls', () => {
  //     const userResourceServiceStub: UserResourceService = fixture.debugElement.injector.get(
  //       UserResourceService
  //     );
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(component, 'validate').and.callThrough();
  //     spyOn(component, 'patchCustomers').and.callThrough();
  //     spyOn(component, 'patchRoles').and.callThrough();
  //     spyOn(component, 'goBack').and.callThrough();
  //     spyOn(userResourceServiceStub, 'updateUserUsingPUT').and.callThrough();
  //     spyOn(
  //       userResourceServiceStub,
  //       'getUserDetailsByIdUsingGET'
  //     ).and.callThrough();
  //     spyOn(intercomServiceStub, 'showToaster').and.callThrough();
  //     spyOn(intercomServiceStub, 'setPersist').and.callThrough();
  //     component.updateUser();
  //     expect(component.validate).toHaveBeenCalled();
  //     expect(component.patchCustomers).toHaveBeenCalled();
  //     expect(component.patchRoles).toHaveBeenCalled();
  //     expect(component.goBack).toHaveBeenCalled();
  //     expect(userResourceServiceStub.updateUserUsingPUT).toHaveBeenCalled();
  //     expect(
  //       userResourceServiceStub.getUserDetailsByIdUsingGET
  //     ).toHaveBeenCalled();
  //     expect(intercomServiceStub.showToaster).toHaveBeenCalled();
  //     expect(intercomServiceStub.setPersist).toHaveBeenCalled();
  //   });
  // });
});
