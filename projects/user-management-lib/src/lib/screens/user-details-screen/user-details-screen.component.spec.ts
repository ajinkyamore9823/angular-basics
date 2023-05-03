import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { IntercomService } from 'common-lib';
import { UserResourceService } from 'api-lib';
import { UserDetailsScreenComponent } from './user-details-screen.component';

describe('UserDetailsScreenComponent', () => {
  let component: UserDetailsScreenComponent;
  let fixture: ComponentFixture<UserDetailsScreenComponent>;

  beforeEach(() => {
    const activatedRouteStub = () => ({});
    const routerStub = () => ({ navigateByUrl: string => ({}) });
    const intercomServiceStub = () => ({
      setPersist: (string, arg) => ({}),
      getPersist: string => ({}),
      setSelectedModule: string => ({}),
      setComponentState: (string, sHOW) => ({}),
      getISub: string => ({ subscribe: f => f({}) })
    });
    const userResourceServiceStub = () => ({
      usersWithCustomerIdUsingGET: (customerId, number, number1) => ({
        subscribe: f => f({})
      }),
      getUserDetailsByIdUsingGET: userId => ({ subscribe: f => f({}) }),
      getCustomersByIdUsingGET: customerId => ({ subscribe: f => f({}) })
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [UserDetailsScreenComponent],
      providers: [
        { provide: ActivatedRoute, useFactory: activatedRouteStub },
        { provide: Router, useFactory: routerStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        { provide: UserResourceService, useFactory: userResourceServiceStub }
      ]
    });
    fixture = TestBed.createComponent(UserDetailsScreenComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  describe('onNewUserClicked', () => {
    it('makes expected calls', () => {
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(routerStub, 'navigateByUrl').and.callThrough();
      component.onNewUserClicked();
      expect(routerStub.navigateByUrl).toHaveBeenCalled();
    });
  });

  // describe('onEditClicked', () => {
  //   it('makes expected calls', () => {
  //     const routerStub: Router = fixture.debugElement.injector.get(Router);
  //     spyOn(routerStub, 'navigateByUrl').and.callThrough();
  //     component.onEditClicked();
  //     expect(routerStub.navigateByUrl).toHaveBeenCalled();
  //   });
  // });

  // describe('ngOnInit', () => {
  //   it('makes expected calls', () => {
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(component, 'updateList').and.callThrough();
  //     spyOn(component, 'updateUserContent').and.callThrough();
  //     spyOn(intercomServiceStub, 'getPersist').and.callThrough();
  //     spyOn(intercomServiceStub, 'setSelectedModule').and.callThrough();
  //     spyOn(intercomServiceStub, 'setComponentState').and.callThrough();
  //     spyOn(intercomServiceStub, 'getISub').and.callThrough();
  //     component.ngOnInit();
  //     expect(component.updateList).toHaveBeenCalled();
  //     expect(component.updateUserContent).toHaveBeenCalled();
  //     expect(intercomServiceStub.getPersist).toHaveBeenCalled();
  //     expect(intercomServiceStub.setSelectedModule).toHaveBeenCalled();
  //     expect(intercomServiceStub.setComponentState).toHaveBeenCalled();
  //     expect(intercomServiceStub.getISub).toHaveBeenCalled();
  //   });
  // });
});
