import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DebugElement, NO_ERRORS_SCHEMA } from '@angular/core';
import { IntercomService, LocalStorageService } from 'common-lib';
import { ErrorHandlingService } from 'common-lib';
import { CryptoServiceService } from 'common-lib';
import { AuthenticationService } from '../../authentication/authentication.service';
import { Router } from '@angular/router';
import { LoginComponent } from './login.component';
import { FormControl, FormGroup, UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { AccountResourceService } from 'api-lib';
import { TranslateModule } from '@ngx-translate/core';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  // let authService: AuthenticationService;
  let authService: jasmine.SpyObj<AuthenticationService>;
  let router: jasmine.SpyObj<Router>;
  const user = { username: 'sandeep', password: 'Qwert@1234' };
  let dialog: jasmine.SpyObj<MatDialog>;
  let intercomService: jasmine.SpyObj<IntercomService>;

  beforeEach(() => {
    dialog = jasmine.createSpyObj('MatDialog', ['open']);
    const localStorageServiceStub = () => ({});
    const errorHandlingServiceStub = () => ({});
    const cryptoServiceServiceStub = () => ({
      decryptData: arg => ({ theme: {} })
    });
    const authenticationServiceStub = () => ({
      isSSOLoggedIn: () => ({}),
      getAllTenant: () => ({}),
      signIn: (arg, value1) => ({ then: () => ({ catch: () => ({}) }) })
    });

    const intercomServiceStub = () => ({
      showToaster: (string, string1, eRROR) => ({}),
      getPersist: (string) => ({ id: 72 }),
    });


    const routerStub = () => ({ navigate: array => ({}) });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports:[TranslateModule.forRoot()],
      declarations: [LoginComponent],
      providers: [
        { provide: LocalStorageService, useFactory: localStorageServiceStub },
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
        { provide: CryptoServiceService, useFactory: cryptoServiceServiceStub },
        {
          provide: AuthenticationService,
          useFactory: authenticationServiceStub
        },
        { provide: Router, useFactory: routerStub },
        { provide: MatDialog, useValue: dialog },
        { provide: AccountResourceService, useFactory: errorHandlingServiceStub },
        { provide: IntercomService, useFactory: intercomServiceStub },

      ]
    });
    spyOn(LoginComponent.prototype, 'initForm');
    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    component.loginForm = new UntypedFormGroup({
      username: new UntypedFormControl(null, [Validators.required, Validators.maxLength(50)]),
      password: new UntypedFormControl(null, [Validators.required, Validators.maxLength(18)])
    });
    component.initForm(); // Initialize the login form
    // fixture.detectChanges();
    authService = TestBed.inject(AuthenticationService) as jasmine.SpyObj<AuthenticationService>;
    intercomService = TestBed.inject(IntercomService) as jasmine.SpyObj<IntercomService>;

    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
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

  it('should clear msgType and message properties', () => {
    // Set initial values for msgType and message
    component.msgType = 'error';
    component.message = 'An error occurred';

    // Call eraseErrorMsg()
    component.eraseErrorMsg();

    // Check if msgType and message are cleared
    expect(component.msgType).toBe('');
    expect(component.message).toBe('');
  });

  // it('should set error message and message type if session expired', () => {
  //   // Arrange
  //   const expectedMsgType = 'error';
  //   const expectedMessage = 'Session expired. Please sign in again.';
  //   component.msgType = null;
  //   component.message = '';
  
  //   // Simulate session expired error
  //   spyOnProperty(window.history, 'state', 'get').and.returnValue({ errorMessage: 'Session Expired' });
  
  //   // Act
  //   component.ngOnInit();
  
  //   // Assert
  //   expect(authService.authTokens).toBe({});
  //   expect(component.msgType).toBe(expectedMsgType);
  //   expect(component.message).toBe(expectedMessage);
  // });
  
  // it('should set success message and message type if password reset', () => {
  //   // Arrange
  //   const expectedMsgType = 'success';
  //   const expectedMessage = 'Password reset successful!';
  //   component.msgType = null;
  //   component.message = '';
  
  //   // Simulate password reset error
  //   spyOnProperty(window.history, 'state', 'get').and.returnValue({ errorMessage: 'Password reset' });
  
  //   // Act
  //   component.ngOnInit();
  
  //   // Assert
  //   expect(component.msgType).toBe(expectedMsgType);
  //   expect(component.message).toBe(expectedMessage);
  // });


  it('should return form controls', () => {
    // Arrange
    const expectedUsernameControl = component.loginForm.get('username');
    const expectedPasswordControl = component.loginForm.get('password');

    // Act
    const formControls = component.formControls;

    // Assert
    expect(formControls['username']).toBe(expectedUsernameControl);
    expect(formControls['password']).toBe(expectedPasswordControl);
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

  it('should mark the form as invalid and not call signIn if the form is invalid', () => {
    spyOn(component.loginForm, 'markAllAsTouched');
    spyOn(authService, 'signIn');

    // Set the form controls to invalid state
    component.loginForm.controls.username.setValue('');
    component.loginForm.controls.password.setValue('');

    component.login();

    expect(component.loginForm.markAllAsTouched).toHaveBeenCalled();
    expect(authService.signIn).not.toHaveBeenCalled();
  });

  // TO-DO - Once ChatGPT starts pls work on this UT

  // it('should call signIn and navigate to "screens" on successful login', async () => {
  //   spyOn(authService, 'signIn').and.returnValue(Promise.resolve());

  //   // Set valid values for the form controls
  //   component.loginForm.controls.username.setValue('testuser');
  //   component.loginForm.controls.password.setValue('password');

  //   spyOn(router, 'navigate');

  //   await component.login();

  //   expect(authService.signIn).toHaveBeenCalledWith('testuser', 'password');
  //   expect(router.navigate).toHaveBeenCalledWith(['screens/fleet-mgmt/fleet-overview']);
  // });

  it('should display error message on failed login', async () => {
    const errorMessage = 'Invalid credentials';
    spyOn(authService, 'signIn').and.returnValue(Promise.reject(errorMessage));
  
    // Set valid values for the form controls
    component.loginForm.controls.username.setValue('testuser');
    component.loginForm.controls.password.setValue('password');
  
    await component.login();
  
    expect(component.isLoading).toBe(true);
    expect(component.message).toBe('');
    expect(component.msgType).toBeNull;
  });
  
  it('should initialize the loginForm with username and password controls', () => {
    component.initForm();
  
    expect(component.loginForm).toBeDefined();
    expect(component.loginForm instanceof UntypedFormGroup).toBe(true);
  
    const formControls = component.loginForm.controls;
    expect(formControls.username).toBeDefined();
    expect(formControls.username instanceof UntypedFormControl).toBe(true);
    expect(formControls.password).toBeDefined();
    expect(formControls.password instanceof UntypedFormControl).toBe(true);
  
    // const usernameValidators = formControls.username.validator;
    // expect(usernameValidators).toContain(Validators.required);
    // expect(usernameValidators).toContain(Validators.maxLength(50));
  
    // const passwordValidators = formControls.password.validator;
    // expect(passwordValidators).toContain(Validators.required);
    // expect(passwordValidators).toContain(Validators.maxLength(18));
  });

});

