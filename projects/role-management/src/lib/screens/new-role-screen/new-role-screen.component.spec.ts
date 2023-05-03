import { NewRoleScreenComponent } from './new-role-screen.component';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AccountResourceService } from 'api-lib';
import { UserResourceService } from 'api-lib';
import { ErrorHandlingService } from 'common-lib';
import { IntercomService } from 'common-lib';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { EditRoleScreenComponent } from '../edit-role-screen/edit-role-screen.component';

describe('NewRoleScreenComponent', () => {
  let component: NewRoleScreenComponent;
  let fixture: ComponentFixture<NewRoleScreenComponent>;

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
    fixture = TestBed.createComponent(NewRoleScreenComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
