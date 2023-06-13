import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerSelectionScreenComponent } from './customer-selection-screen.component';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { COMPONENT_STATE, IntercomService } from 'common-lib';
import { ErrorHandlingService } from 'common-lib';
import { AccountResourceService, UserResourceService } from 'api-lib';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { AuthenticationService } from 'projects/authentication-lib/src/lib/authentication/authentication.service';



xdescribe('CustomerSelectionScreenComponent', () => {
  let component: CustomerSelectionScreenComponent;
  let fixture: ComponentFixture<CustomerSelectionScreenComponent>;
  let userResourceService: UserResourceService;
  let intercomService: IntercomService;
  let router: Router;

  beforeEach(() => {
    const activatedRouteStub = () => ({
      queryParams: { subscribe: f => f({}) }
    });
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
      imports : [HttpClientTestingModule],
      declarations: [CustomerSelectionScreenComponent],
      providers: [AuthenticationService , AccountResourceService,
        {provide: ActivatedRoute, useFactory: activatedRouteStub},
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
        { provide: UserResourceService, },
        { provide: Router, useFactory: routerStub }
      ]
    });
    fixture = TestBed.createComponent(CustomerSelectionScreenComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
