import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerSelectionScreenComponent } from './customer-selection-screen.component';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { COMPONENT_STATE, IntercomService, LocalStorageService, TOASTER_TYPES } from 'common-lib';
import { ErrorHandlingService } from 'common-lib';
import { AccountResourceService, UserResourceService } from 'api-lib';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { AuthenticationService } from 'projects/authentication-lib/src/lib/authentication/authentication.service';
import { of } from 'rxjs';


describe('CustomerSelectionScreenComponent', () => {
  let component: CustomerSelectionScreenComponent;
  let fixture: ComponentFixture<CustomerSelectionScreenComponent>;
  let userResourceService: UserResourceService;
  let intercomService: IntercomService;
  let router: Router;
  let userResourceServiceMock: jasmine.SpyObj<UserResourceService>;
  let authServiceMock: jasmine.SpyObj<AuthenticationService>;
  let interComMock: jasmine.SpyObj<IntercomService>;
  let routerMock: jasmine.SpyObj<Router>;
  let routeMock: jasmine.SpyObj<ActivatedRoute>;
  let localStorageServiceMock: jasmine.SpyObj<LocalStorageService>;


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
/*
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call showToaster method when initialWelcom param is present', () => {
    // Create a ParamMap with the 'get' method
    const paramMap: jasmine.SpyObj<ParamMap> = jasmine.createSpyObj('ParamMap', ['get']);
    // Setting up the mock for paramMap.get('initialWelcom')
    paramMap.get.and.returnValue('true');

    // Set the snapshot to use the created paramMap
    const activatedRouteSnapshot = { paramMap };
    routeMock.snapshot = activatedRouteSnapshot as any; // Type assertion to ActivatedRouteSnapshot

    // Call the ngAfterViewInit method to trigger the code inside ngAfterViewInit
    component.ngAfterViewInit();

    // Expectations
    expect(interComMock.showToaster).toHaveBeenCalledWith(
      'Welcome!',
      `Welcome to the DMS Portal. Your account has been verified and the authentication process has been completed. A world of Device Management experience awaits. So, let’s begin!`,
      TOASTER_TYPES.SUCCESS
    );
  });

 
  it('should correctly filter the array by the first letter of the name', () => {
    // Mocked array with data
    const array = [
      { name: 'Alice', age: 30 },
      { name: 'Bob', age: 25 },
      { name: 'Carl', age: 40 },
      { name: 'David', age: 22 },
    ];

    // Mocked key for filtering
    const key = 'a';

    // Call the sortByKey method with the mocked array and key
    const filteredArray = component.sortByKey(array, key);

    // Expectations
    expect(filteredArray).toEqual([{ name: 'Alice', age: 30 }]);
  });
  */
});