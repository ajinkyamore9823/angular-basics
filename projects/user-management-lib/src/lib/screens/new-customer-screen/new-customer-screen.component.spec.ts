import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { IntercomService } from 'common-lib';
import { ErrorHandlingService } from 'common-lib';
import { UserResourceService } from 'api-lib';
import { Router } from '@angular/router';
import { NewCustomerScreenComponent } from './new-customer-screen.component';

describe('NewCustomerScreenComponent', () => {
  let component: NewCustomerScreenComponent;
  let fixture: ComponentFixture<NewCustomerScreenComponent>;

  beforeEach(() => {
    const matDialogStub = () => ({});
    const intercomServiceStub = () => ({
      showToaster: (string, arg, eRROR) => ({}),
      setPersist: (string, newCustomer) => ({})
    });
    const errorHandlingServiceStub = () => ({});
    const userResourceServiceStub = () => ({
      createCustomerUsingPOST: requestObj => ({ subscribe: f => f({}) })
    });
    const routerStub = () => ({ navigate: array => ({}) });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [NewCustomerScreenComponent],
      providers: [
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
        { provide: UserResourceService, useFactory: userResourceServiceStub },
        { provide: Router, useFactory: routerStub }
      ]
    });
    fixture = TestBed.createComponent(NewCustomerScreenComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`showCustomers has default value`, () => {
    expect(component.showCustomers).toEqual(false);
  });

  it(`missedFields has default value`, () => {
    expect(component.missedFields).toEqual([]);
  });

  // describe('validate', () => {
  //   it('makes expected calls', () => {
  //     spyOn(component, 'getVal').and.callThrough();
  //     component.validate();
  //     expect(component.getVal).toHaveBeenCalled();
  //   });
  // });

  // describe('saveCustomer', () => {
  //   it('makes expected calls', () => {
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     const userResourceServiceStub: UserResourceService = fixture.debugElement.injector.get(
  //       UserResourceService
  //     );
  //     const routerStub: Router = fixture.debugElement.injector.get(Router);
  //     spyOn(component, 'validate').and.callThrough();
  //     spyOn(intercomServiceStub, 'showToaster').and.callThrough();
  //     spyOn(intercomServiceStub, 'setPersist').and.callThrough();
  //     spyOn(
  //       userResourceServiceStub,
  //       'createCustomerUsingPOST'
  //     ).and.callThrough();
  //     spyOn(routerStub, 'navigate').and.callThrough();
  //     component.saveCustomer();
  //     expect(component.validate).toHaveBeenCalled();
  //     expect(intercomServiceStub.showToaster).toHaveBeenCalled();
  //     expect(intercomServiceStub.setPersist).toHaveBeenCalled();
  //     expect(
  //       userResourceServiceStub.createCustomerUsingPOST
  //     ).toHaveBeenCalled();
  //     expect(routerStub.navigate).toHaveBeenCalled();
  //   });
  // });
});
