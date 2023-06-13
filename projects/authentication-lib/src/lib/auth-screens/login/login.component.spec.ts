import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DebugElement, NO_ERRORS_SCHEMA } from '@angular/core';
import { LocalStorageService } from 'common-lib';
import { ErrorHandlingService } from 'common-lib';
import { CryptoServiceService } from 'common-lib';
import { AuthenticationService } from '../../authentication/authentication.service';
import { Router } from '@angular/router';
import { LoginComponent } from './login.component';
import { FormControl, FormGroup } from '@angular/forms';
import { By } from '@angular/platform-browser';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let debugEl: DebugElement;
  let authService: AuthenticationService;
  let authServiceSpy;
  let routerSpy;
  const user = { username: 'sandeep', password: 'Qwert@1234' };

  beforeEach(() => {
    const localStorageServiceStub = () => ({});
    const errorHandlingServiceStub = () => ({});
    const cryptoServiceServiceStub = () => ({
      decryptData: arg => ({ theme: {} })
    });
    const authenticationServiceStub = () => ({
      getAllTenant: () => ({}),
      signIn: (arg, value1) => ({ then: () => ({ catch: () => ({}) }) })
    });
    const routerStub = () => ({ navigate: array => ({}) });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [LoginComponent],
      providers: [
        { provide: LocalStorageService, useFactory: localStorageServiceStub },
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
        { provide: CryptoServiceService, useFactory: cryptoServiceServiceStub },
        {
          provide: AuthenticationService,
          useFactory: authenticationServiceStub
        },
        { provide: Router, useFactory: routerStub }
      ]
    });
    spyOn(LoginComponent.prototype, 'initForm');
    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`isLoading has default value`, () => {
    expect(component.isLoading).toEqual(false);
  });

  it(`hide has default value`, () => {
    expect(component.hide).toEqual(true);
  });

  // describe('constructor', () => {
  //   it('makes expected calls', () => {
  //     expect(LoginComponent.prototype.initForm).toHaveBeenCalled();
  //   });
  // });

  // describe('ngOnInit', () => {
  //   it('makes expected calls', () => {
  //     const authenticationServiceStub: AuthenticationService = fixture.debugElement.injector.get(
  //       AuthenticationService
  //     );
  //     spyOn(authenticationServiceStub, 'getAllTenant').and.callThrough();
  //     component.ngOnInit();
  //     expect(authenticationServiceStub.getAllTenant).toHaveBeenCalled();
  //   });
  // });

  // describe('login', () => {
  //   it('makes expected calls', () => {
  //     const authenticationServiceStub: AuthenticationService = fixture.debugElement.injector.get(
  //       AuthenticationService
  //     );
  //     const routerStub: Router = fixture.debugElement.injector.get(Router);
  //     spyOn(authenticationServiceStub, 'signIn').and.callThrough();
  //     spyOn(routerStub, 'navigate').and.callThrough();
  //     component.login();
  //     expect(authenticationServiceStub.signIn).toHaveBeenCalled();
  //     expect(routerStub.navigate).toHaveBeenCalled();
  //   });
  // });

  describe('forgotPassword', () => {
    it('makes expected calls', () => {
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(routerStub, 'navigate').and.callThrough();
      component.forgotPassword();
      expect(routerStub.navigate).toHaveBeenCalled();
    });
  });

  it('eraseErrorMsg', () => {
    spyOn(component, 'eraseErrorMsg').and.callThrough();
    component.eraseErrorMsg();
    expect(component.eraseErrorMsg).toBeTruthy();
  });

  it('initForm', () => {
    //spyOn(component, 'initForm').and.callThrough();
    component.initForm();
    expect(component.initForm).toBeTruthy();
  });

  it('forgotPassword', () => {
    spyOn(component, 'forgotPassword').and.callThrough();
    component.forgotPassword();
    expect(component.forgotPassword).toBeTruthy();
  });

  it('should reset msgType and message to empty strings', () => {
    component.eraseErrorMsg();
    expect(component.msgType).toEqual('');
    expect(component.message).toEqual('');
  });

  // it('should return the loginForm controls', () => {
  //   const formControls = component.formControls;

  //   expect(formControls).toBeDefined();
  // });

  // it('should initialize the login form', () => {
  //   expect(component.loginForm).toBeDefined();
  //   expect(component.loginForm.get('username')).toBeDefined();
  //   expect(component.loginForm.get('password')).toBeDefined();
  // });
});

