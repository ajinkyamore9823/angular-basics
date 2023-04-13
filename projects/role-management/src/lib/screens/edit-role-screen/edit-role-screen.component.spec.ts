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

describe('EditRoleScreenComponent', () => {
  let component: EditRoleScreenComponent;
  let fixture: ComponentFixture<EditRoleScreenComponent>;

  beforeEach(() => {
    const matDialogStub = () => ({
      open: (rolesSelectionPopupComponent, object) => ({
        afterClosed: () => ({ subscribe: f => f({}) })
      })
    });
    const routerStub = () => ({ navigateByUrl: string => ({}) });
    const accountResourceServiceStub = () => ({
      updateRoleUsingPUT: newRole => ({ subscribe: f => f({}) }),
      getAuthorityGroupsUsingGET: () => ({ subscribe: f => f({}) })
    });
    const userResourceServiceStub = () => ({
      getAllRolesUsingGET: () => ({ subscribe: f => f({}) }),
      authorityGroupsByRoleUsingGET: name => ({ subscribe: f => f({}) })
    });
    const errorHandlingServiceStub = () => ({});
    const intercomServiceStub = () => ({
      showToaster: (string, string1, eRROR) => ({}),
      setPersist: (string, resp) => ({}),
      getPersist: string => ({}),
      setSelectedModule: string => ({})
    });
    TestBed.configureTestingModule({
      imports: [FormsModule , ReactiveFormsModule],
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
        { provide: IntercomService, useFactory: intercomServiceStub }
      ]
    });
    fixture = TestBed.createComponent(EditRoleScreenComponent);
    component = fixture.componentInstance;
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

  // describe('createRole', () => {
  //   it('makes expected calls', () => {
  //     const routerStub: Router = fixture.debugElement.injector.get(Router);
  //     const accountResourceServiceStub: AccountResourceService = fixture.debugElement.injector.get(
  //       AccountResourceService
  //     );
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(routerStub, 'navigateByUrl').and.callThrough();
  //     spyOn(accountResourceServiceStub, 'updateRoleUsingPUT').and.callThrough();
  //     spyOn(intercomServiceStub, 'showToaster').and.callThrough();
  //     spyOn(intercomServiceStub, 'setPersist').and.callThrough();
  //     component.createRole();
  //     expect(routerStub.navigateByUrl).toHaveBeenCalled();
  //     expect(accountResourceServiceStub.updateRoleUsingPUT).toHaveBeenCalled();
  //     expect(intercomServiceStub.showToaster).toHaveBeenCalled();
  //     expect(intercomServiceStub.setPersist).toHaveBeenCalled();
  //   });
  // });

  // describe('ngOnInit', () => {
  //   it('makes expected calls', () => {
  //     const routerStub: Router = fixture.debugElement.injector.get(Router);
  //     const accountResourceServiceStub: AccountResourceService = fixture.debugElement.injector.get(
  //       AccountResourceService
  //     );
  //     const userResourceServiceStub: UserResourceService = fixture.debugElement.injector.get(
  //       UserResourceService
  //     );
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(component, 'processOnData').and.callThrough();
  //     spyOn(routerStub, 'navigateByUrl').and.callThrough();
  //     spyOn(
  //       accountResourceServiceStub,
  //       'getAuthorityGroupsUsingGET'
  //     ).and.callThrough();
  //     spyOn(userResourceServiceStub, 'getAllRolesUsingGET').and.callThrough();
  //     spyOn(
  //       userResourceServiceStub,
  //       'authorityGroupsByRoleUsingGET'
  //     ).and.callThrough();
  //     spyOn(intercomServiceStub, 'getPersist').and.callThrough();
  //     spyOn(intercomServiceStub, 'setSelectedModule').and.callThrough();
  //     component.ngOnInit();
  //     expect(component.processOnData).toHaveBeenCalled();
  //     expect(routerStub.navigateByUrl).toHaveBeenCalled();
  //     expect(
  //       accountResourceServiceStub.getAuthorityGroupsUsingGET
  //     ).toHaveBeenCalled();
  //     expect(userResourceServiceStub.getAllRolesUsingGET).toHaveBeenCalled();
  //     expect(
  //       userResourceServiceStub.authorityGroupsByRoleUsingGET
  //     ).toHaveBeenCalled();
  //     expect(intercomServiceStub.getPersist).toHaveBeenCalled();
  //     expect(intercomServiceStub.setSelectedModule).toHaveBeenCalled();
  //   });
  // });

  // describe('onRolesClicked', () => {
  //   it('makes expected calls', () => {
  //     const matDialogStub: MatDialog = fixture.debugElement.injector.get(
  //       MatDialog
  //     );
  //     const userResourceServiceStub: UserResourceService = fixture.debugElement.injector.get(
  //       UserResourceService
  //     );
  //     spyOn(matDialogStub, 'open').and.callThrough();
  //     spyOn(
  //       userResourceServiceStub,
  //       'authorityGroupsByRoleUsingGET'
  //     ).and.callThrough();
  //     component.onRolesClicked();
  //     expect(matDialogStub.open).toHaveBeenCalled();
  //     expect(
  //       userResourceServiceStub.authorityGroupsByRoleUsingGET
  //     ).toHaveBeenCalled();
  //   });
  // });
});
