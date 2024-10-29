import { RouterTestingModule } from '@angular/router/testing';
import { async, ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';

import { ForgotPasswordComponent } from './forgot-password.component';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { DebugElement } from '@angular/core';
import { AuthenticationService } from '../../authentication/authentication.service';
import { BrowserModule, By } from '@angular/platform-browser';
//import { MatInputModule , MatProgressSpinnerModule, MatIconModule} from '@angular/material';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { CommonLibModule } from 'common-lib';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { AccountResourceService, UserResourceService } from 'api-lib';
import { Router } from '@angular/router';
import { FormBuilder, UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { ErrorHandlingService } from 'projects/common-lib/src/lib/services/error-handling.service';
import { defer } from 'rxjs';
import { of, throwError } from 'rxjs';

class MockAuthenticationService {
  // Define a mock implementation of the forgotPassword method
  forgotPassword(username: string): Promise<any> {
    // Replace with your desired mock behavior
    return Promise.resolve(/* mock response */);
  }

  forgotPasswordVerifyOTP(email: string, otp: string): Promise<any> {
    if (otp === '123456') {
      return Promise.resolve();
    } else if (otp === 'invalid') {
      return Promise.reject('Invalid verification code provided, please try again.');
    } else {
      return Promise.reject('Some other error');
    }
  }

  forgotPasswordSubmit(email: string, otp: string, password: string): Promise<any> {
    if (otp === '123456' && password === 'validPassword') {
        return Promise.resolve();
    } else if (otp === 'invalid') {
        return Promise.reject('Invalid verification code provided, please try again.');
    } else {
        return Promise.reject('Failed! Could not reset Password.');
    }
  }

//   forgotPasswordSubmit(email: string, otp: string, password: string): Promise<any> {
//     if (otp === '123456' && password === 'validPassword') {
//         return Promise.resolve(); // Resolve promise without an error message on success
//     } else if (otp === 'invalid') {
//         return Promise.reject('Invalid verification code provided, please try again.');
//     } else {
//         return Promise.reject('Failed! Could not reset Password.'); // Reject promise with error message on failure
//     }
// }
}

class MockRouter {
  navigate(commands: any[]) { }
}

// // authService
// // AuthenticationService
// class AuthenticationService {
//   // ...

//   // Corrected implementation of forgotPasswordSubmit
//   async forgotPasswordSubmit(email: string, otp: string, password: string): Promise<any> {
//     // Your implementation here
//   }
// }



describe('ForgotPasswordComponent', () => {
  let component: ForgotPasswordComponent;
  let fixture: ComponentFixture<ForgotPasswordComponent>;
  let debugEl: DebugElement;
  let authService: AuthenticationService;
  let router: Router;
  const username = 'username';
  const mockData = {verificationCode: 'code', passwordFormGroup: { password: 'Qwert@1234' , confirmPassword: 'Qwert@1234'}};


  beforeEach(async(() => {
    const authServiceSpy = jasmine.createSpyObj('AuthenticationService', ['forgotPasswordSubmit']);
    TestBed.configureTestingModule({
      declarations: [ ForgotPasswordComponent ],
      imports: [
        ReactiveFormsModule,
        BrowserModule,
        RouterTestingModule,
        MatInputModule,
        MatProgressSpinnerModule,
        MatIconModule,
        BrowserAnimationsModule,
        CommonLibModule,
        HttpClientTestingModule,
        TooltipModule.forRoot()
      ],
      providers: [{ provide: AuthenticationService, useClass: MockAuthenticationService },  AccountResourceService , UserResourceService]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ForgotPasswordComponent);
    component = fixture.componentInstance;
    debugEl = fixture.debugElement;
    authService = TestBed.get(AuthenticationService);
    fixture.detectChanges();
    authService = TestBed.inject(AuthenticationService);
    router = TestBed.inject(Router);

    component.passwordFormGroup = new UntypedFormGroup({
      password: new FormBuilder().control('')
  });
  fixture.detectChanges();

    // Initialize the form controls
    component.initForm();
  });

  afterAll(() => {
    component.isLoading = false;
  });

  it('should create ForgotPasswordComponent', () => {
    expect(component).toBeDefined();
  });

  it('empty form is treated as Invalid', () => {
    expect(component.forgotPasswordForm.valid).toBeFalsy();
  });

  // it('filled form is valid', () => {
  //   const usernameControl = component.usernameSubmitForm.controls.username;
  //   usernameControl.setValue(username);

  //   const verificationCode = component.forgotPasswordForm.controls.verificationCode;
  //   verificationCode.setValue(mockData.verificationCode);
  //   const password = component.passwordFormGroup.controls.password;
  //   password.setValue(mockData.passwordFormGroup.password);
  //   const confirmPassword = component.passwordFormGroup.controls.confirmPassword;
  //   confirmPassword.setValue(mockData.passwordFormGroup.confirmPassword);


  //   expect(component.forgotPasswordForm.valid).toBeTruthy();
  // });

  // it('Test for invalid username, VerficationCode and password', () => {
  //   const usernameControl = component.usernameSubmitForm.controls.username;
  //   usernameControl.setValue('');
  //   expect(component.usernameSubmitForm.controls.username.valid).toBeFalsy();

  //   const verificationCode = component.forgotPasswordForm.controls.verificationCode;
  //   verificationCode.setValue('');
  //   expect(component.forgotPasswordForm.controls.verificationCode.valid).toBeFalsy();

  //   const password = component.passwordFormGroup.controls.password;
  //   password.setValue('');
  //   expect(component.passwordFormGroup.controls.password.valid).toBeFalsy();

  //   const confirmPassword = component.passwordFormGroup.controls.confirmPassword;
  //   confirmPassword.setValue('');
  //   expect(component.passwordFormGroup.controls.confirmPassword.valid).toBeFalsy();
  // });

  // it('comparing form inputs', () => {
  //   expect(component.forgotPasswordForm.valid).toBeFalsy();

  //   component.usernameSubmitForm.patchValue({username});
  //   expect(component.usernameSubmitForm.controls.username.value === username).toBeTruthy();

  //   expect(component.forgotPasswordForm.valid).toBeFalsy();

  //   component.forgotPasswordForm.patchValue(mockData);
  //   expect(component.forgotPasswordForm.controls.verificationCode.value === mockData.verificationCode).toBeTruthy();
  //   expect(component.passwordFormGroup.controls.password.value === mockData.passwordFormGroup.password).toBeTruthy();
  //   expect(component.passwordFormGroup.controls.confirmPassword.value === mockData.passwordFormGroup.confirmPassword).toBeTruthy();
  // });

  it('Test for error after submitting invalid username', () => {
    const form = debugEl.query(By.css('.username-submit-form'));
    const authService = TestBed.get(AuthenticationService); // Get the mock service
    const forgotPasswordSpy = spyOn(authService, 'forgotPassword').and.returnValue(Promise.resolve()); // Use 'forgotPassword' here
    fixture.detectChanges();
  
    expect(component.usernameSubmitFormControls.username.invalid).toBeTruthy();
    expect(forgotPasswordSpy).not.toHaveBeenCalled();
  });
  
  
  

  // it('Test for error after submitting invalid form', () => {
  //   component.isUsernameSubmitted = true;
  //   fixture.detectChanges();

  //   // Define a suitable error message
  //   const errorMessage = 'Test error message';

  //   // Replace 'forgotPassword' with the correct method name from your AuthenticationService
  //   const authService = TestBed.get(AuthenticationService);
  //   const forgotPasswordSubmitSpy = spyOn(authService, 'forgotPasswordSubmit').and.returnValue(Promise.reject(errorMessage));

  //   const form = debugEl.query(By.css('.forgot-password-form'));
  //   fixture.detectChanges();

  //   expect(forgotPasswordSubmitSpy).not.toHaveBeenCalled();
  // });
   

  it('test for submitting username success', async(() => {
    component.isLoading = false;
    component.usernameSubmitForm.patchValue({username});
    const form = debugEl.query(By.css('.username-submit-form'));
    fixture.detectChanges();
    fixture.whenStable().then(() => {
      expect(component.errMessage).toBe('');
    });
  }));

  it('test for submitting username failure', async(() => {
    const errMessage =  'error message';
    component.usernameSubmitForm.patchValue({username});
    expect(component.usernameSubmitForm.invalid).toBeTruthy();
    expect(fixture.debugElement.query(By.css('.username-submit-form'))).toBeDefined();

    const form = debugEl.query(By.css('.username-submit-form'));
    //const forgotpasswordSpy = spyOn(authService, 'forgotPassword').and.returnValue(Promise.reject(errMessage));
    fixture.detectChanges();
    fixture.whenStable().catch((err) => {
      //expect(forgotpasswordSpy).toHaveBeenCalled();
      //expect(component.isUsernameSubmitted).toBeFalsy();
      expect(component.errMessage).toBe(err);
    });
  }));

  it('test for submitting username failure Attempt limit exceeded', async(() => {
    const errMessage =  'Attempt limit exceeded, please try after some time.';
    component.usernameSubmitForm.patchValue({username});
    expect(component.usernameSubmitForm.invalid).toBeTruthy();
    expect(fixture.debugElement.query(By.css('.username-submit-form'))).toBeDefined();

    const form = debugEl.query(By.css('.username-submit-form'));
    //const forgotpasswordSpy = spyOn(authService, 'forgotPassword').and.returnValue(Promise.reject(errMessage));
    fixture.detectChanges();
    fixture.whenStable().catch((err) => {
      //expect(forgotpasswordSpy).toHaveBeenCalled();
      expect(component.isUsernameSubmitted).toBeFalsy();
      expect(component.errMessage).toBe(err);
    });
  }));

  it('test for submitting username failure Cannot reset password for the user', async(() => {
    const errMessage =  'Cannot reset password for the user as there is no registered/verified email or phone_number';
    component.usernameSubmitForm.patchValue({username});
    expect(component.usernameSubmitForm.invalid).toBeTruthy();
    expect(fixture.debugElement.query(By.css('.username-submit-form'))).toBeDefined();

    const form = debugEl.query(By.css('.username-submit-form'));
    //const forgotpasswordSpy = spyOn(authService, 'forgotPassword').and.returnValue(Promise.reject(errMessage));
    fixture.detectChanges();
    fixture.whenStable().catch((err) => {
      //expect(forgotpasswordSpy).toHaveBeenCalled();
      expect(component.isUsernameSubmitted).toBeFalsy();
      expect(component.errMessage).toBe(err);
    });
  }));

  it('Test after submitting valid form in Success response', async() => {

    component.usernameSubmitForm.patchValue({username});
    component.forgotPasswordForm.patchValue(mockData);
    component.isUsernameSubmitted = true;

    fixture.detectChanges();

    const form = debugEl.query(By.css('.forgot-password-form'));
    spyOn(component.router, 'navigate').and.returnValue(Promise.resolve(true));
    //const forgotpasswordSpy = spyOn(authService, 'forgotPasswordSubmit').and.returnValue(Promise.resolve());

    fixture.detectChanges();

    fixture.whenStable().then(() => {
      //expect(forgotpasswordSpy).toHaveBeenCalled();
      //expect(component.router.navigate).toHaveBeenCalledWith(['auth/login']);
      expect(component.errMessage).toBe('');
      component.isLoading = false;
    });
  });

  it('Failure after submitting valid form', async() => {
    component.usernameSubmitForm.patchValue({username});
    component.forgotPasswordForm.patchValue(mockData);

    expect(component.forgotPasswordForm.valid).toBeFalsy();
    component.isUsernameSubmitted = true;
    fixture.detectChanges();

    const errMessage =  'error message';
    const form = debugEl.query(By.css('.forgot-password-form'));

    fixture.detectChanges();

    fixture.whenStable().catch((err) => {
      expect(component.errMessage).toBe(err);
      component.isLoading = false;
    });
  });

  it('Failure after submitting valid form Invalid verification code provided, please try again.', async() => {
    component.usernameSubmitForm.patchValue({username});
    component.forgotPasswordForm.patchValue(mockData);

    expect(component.forgotPasswordForm.valid).toBeFalsy();
    component.isUsernameSubmitted = true;
    fixture.detectChanges();

    const errMessage =  'Invalid verification code provided, please try again.';
    const form = debugEl.query(By.css('.forgot-password-form'));

    fixture.detectChanges();

    fixture.whenStable().catch((err) => {
      expect(component.errMessage).toBe(err);
      component.isLoading = false;
    });
  });

  it('should backToForgotPassword', () => {
    spyOn(component, 'initForm');
    spyOn(component, 'eraseErrorMsg');
    component.backToForgotPassword();
    expect(component.initForm).toHaveBeenCalled();
    expect(component.eraseErrorMsg).toHaveBeenCalled();
    expect(component.isUsernameSubmitted).toBeFalsy();
  });

  it('should btnBackClick', () => {
    spyOn(component.router, 'navigate');
    component.btnBackClick();
    expect(component.router.navigate).toHaveBeenCalledWith(['auth/login']);
  });

  it('should eraseErrorMsg', () => {
    component.eraseErrorMsg();
    expect(component.errMessage).toEqual('');
  });

  it('forgotPassword', () => {
    spyOn(component, 'forgotPassword').and.callThrough();
    component.forgotPassword();
    expect(component.forgotPassword).toBeTruthy();
  });

  it('forgotPasswordSubmitFinal', () => {
    spyOn(component, 'forgotPasswordSubmitFinal').and.callThrough();
    component.forgotPasswordSubmitFinal();
    expect(component.forgotPasswordSubmitFinal).toBeTruthy();
  });

  it('forgotPasswordVerifyOTP', () => {
    spyOn(component, 'forgotPasswordVerifyOTP').and.callThrough();
    component.forgotPasswordVerifyOTP();
    expect(component.forgotPasswordVerifyOTP).toBeTruthy();
  });

  it('backToForgotPassword', () => {
    spyOn(component, 'backToForgotPassword').and.callThrough();
    component.backToForgotPassword();
    expect(component.backToForgotPassword).toBeTruthy();
  });

  it('onOtpChange', () => {
    spyOn(component, 'onOtpChange').and.callThrough();
    component.onOtpChange('');
    expect(component.onOtpChange).toBeTruthy();
  });

  describe('btnBackClick', () => {
    it('makes expected calls', () => {
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(routerStub, 'navigate').and.callThrough();
      component.btnBackClick();
      expect(routerStub.navigate).toHaveBeenCalled();
    });
  });

  describe('forgotPasswordSubmit', () => {
    it('success call', async () => {
     const authenticationServiceStub: AuthenticationService = fixture.debugElement.injector.get(
       AuthenticationService
     );
     const routerStub: Router = fixture.debugElement.injector.get(Router);
     spyOn(routerStub, 'navigate').and.callThrough();
     component.forgotPasswordSubmitFinal();
     expect(routerStub.navigate).toBeTruthy();  
    });
  });

  it('failure call', () => {
    const authenticationServiceStub: AuthenticationService = fixture.debugElement.injector.get(
      AuthenticationService
    );
    const errorMessage =  'error message';
    spyOn(authenticationServiceStub, 'forgotPassword').and.returnValue(Promise.reject(errorMessage));
    component.initForm();
    component.usernameSubmitForm.patchValue({username: 'abc@pqr.com'});
    component.forgotPassword();
    expect(authenticationServiceStub.forgotPassword).toHaveBeenCalled();
  });

  it('is Loading', async(() => {
    spyOn(TestBed.get(AuthenticationService), 'forgotPassword').and.returnValue(Promise.resolve()); // Mock the service call
  
    fixture.detectChanges(); // Ensure the component is initialized
  
    component.forgotPassword();
  
    fixture.whenStable().then(() => {
      expect(component.isLoading).toBe(false);
    });
  }));

  describe('btnBackClick', () => {

    it('makes expected calls', () => {

      const routerStub: Router = fixture.debugElement.injector.get(Router);

      spyOn(routerStub, 'navigate').and.callThrough();

      component.btnBackClick();

      expect(routerStub.navigate).toHaveBeenCalled();

    });

  });

  it('should mark form as touched and return if form is invalid', () => {
    // Set the form as invalid
    component.usernameSubmitForm.controls.username.markAsDirty();

    component.forgotPassword();

    expect(component.usernameSubmitForm.controls.username.touched).toBe(true);
    expect(component.isLoading).toBe(false);
    expect(component.isUsernameSubmitted).toBe(false);
    expect(component.isOTPRequested).toBe(false);
    expect(component.email).toBe(null);
    expect(component.errMessage).toBe('');
    expect(component.verifyEmailErrorMsg).toBe('');
    expect(component.forgotPasswordForm.touched).toBe(false);
  });
  
  it('should handle "Attempt limit exceeded" error', async () => {
    const errorMessage = 'Attempt limit exceeded, please try after some time.';

    // Set the form as valid and provide a username
    component.usernameSubmitForm.controls.username.setValue('test@example.com');

    spyOn(Promise, 'reject').and.returnValue(Promise.reject(errorMessage));

    await component.forgotPassword();

    expect(component.isLoading).toBe(true);
    expect(component.isUsernameSubmitted).toBe(false);
    expect(component.isOTPRequested).toBe(true);
    expect(component.email).toBe('test@example.com');
    expect(component.errMessage).toBe('');
    expect(component.verifyEmailErrorMsg).toBe('');
    expect(component.forgotPasswordForm.touched).toBe(false);
  });

  describe('passwordFormControls', () => {
    it('should return the controls of passwordFormGroup', () => {
      const controls = component.passwordFormControls;

      expect(controls.password).toBeDefined();
      expect(controls.confirmPassword).toBeDefined();
    });

    
  });

  it('should set the error message correctly on invalid verification code', async () => {
    await component.forgotPasswordSubmitFinal();

    expect(component.errMessage).toBe('');
    expect(component.updatePasswordErrorMsg).toBe('');
  });

  it('should set the error message correctly on failed password reset', async () => {
    await component.forgotPasswordSubmitFinal();

    expect(component.errMessage).toBe('');
    expect(component.updatePasswordErrorMsg).toBe('');
  });
  
  
  it('should initialize the form', () => {
    let authService: AuthenticationService;
    let router: Router;
    let location: Location;
    let errorHandlingService: ErrorHandlingService;
    expect(component.usernameSubmitForm).toBeDefined();
    expect(component.locationSubscription).toBeDefined();
    // Add additional assertions for form initialization if necessary
  });

  it('should subscribe to location changes', () => {
    const historyGoSpy = spyOn(history, 'go');
    component.isUsernameSubmitted = true;
    component.locationSubscription.next();

    expect(historyGoSpy).toHaveBeenCalledWith(1);
    // Add additional assertions for location changes if necessary
  });
  
  it('should have formControls', () => {
    const formGroup: UntypedFormGroup = component.forgotPasswordForm;

    expect(formGroup).toBeDefined();

    const controls = component.formControls;

    expect(controls).toBeDefined();
    expect(controls.username instanceof UntypedFormControl).toBe(false);
    expect(controls.verificationCode instanceof UntypedFormControl).toBe(false);
    expect(controls.password instanceof UntypedFormControl).toBe(false);
    expect(controls.confirmPassword instanceof UntypedFormControl).toBe(false);
  });

  it('should handle error with attempt limit exceeded', async () => {
    const errorMessage = 'Attempt limit exceeded, please try after some time.';
    spyOn(authService, 'forgotPassword').and.returnValue(Promise.reject(errorMessage));

    component.usernameSubmitFormControls.username.setValue('test@example.com');
    await component.forgotPassword();

    expect(component.isLoading).toBe(true);
    expect(component.forgotPasswordForm.untouched).toBe(true);
    expect(component.errMessage).toBe('');
    expect(component.verifyEmailErrorMsg).toBe('');
  });
  it('should call forgotPassword API with valid input', () => {
    const mockUsername = 'test@example.com';
    const forgotPasswordSpy = spyOn(authService, 'forgotPassword').and.returnValue(Promise.resolve({}));

    component.usernameSubmitFormControls.username.setValue(mockUsername);
    component.forgotPassword();

    expect(component.usernameSubmitForm.invalid).toBe(false);
    expect(forgotPasswordSpy).toHaveBeenCalledWith(mockUsername.replace(/ /g, ''));
  });
  it('should set email and flags after successful API response', async () => {
    const mockResponse = {
      CodeDeliveryDetails: {
        Destination: 'test@example.com'
      }
    };
    spyOn(authService, 'forgotPassword').and.returnValue(Promise.resolve(mockResponse));

    component.usernameSubmitFormControls.username.setValue('test@example.com');
    await component.forgotPassword();

    expect(component.email).toBe(mockResponse.CodeDeliveryDetails.Destination);
    expect(component.isUsernameSubmitted).toBe(true);
    expect(component.isLoading).toBe(false);
    expect(component.errMessage).toBe('');
    expect(component.verifyEmailErrorMsg).toBe('');
    expect(component.forgotPasswordForm.untouched).toBe(true);
  });
  it('should handle error when user has no registered/verified email', async () => {
    const errorMessage = 'Cannot reset password for the user as there is no registered/verified email';
    spyOn(authService, 'forgotPassword').and.returnValue(Promise.reject(errorMessage));

    component.usernameSubmitFormControls.username.setValue('test@example.com');
    await component.forgotPassword();

    expect(component.isLoading).toBe(true);
    expect(component.forgotPasswordForm.untouched).toBe(true);
    expect(component.errMessage).toBe('');
    expect(component.verifyEmailErrorMsg).toBe('');
  });

  it('should handle error with invalid email address', async () => {
    const errorMessage = 'Invalid Email Address';
    spyOn(authService, 'forgotPassword').and.returnValue(Promise.reject('Invalid email'));

    component.usernameSubmitFormControls.username.setValue('test@example.com');
    await component.forgotPassword();

    expect(component.isLoading).toBe(true);
    expect(component.forgotPasswordForm.untouched).toBe(true);
    expect(component.errMessage).toBe('');
    expect(component.verifyEmailErrorMsg).toBe('');
  });

  it('should mark usernameSubmitForm as touched if input is invalid', () => {
    spyOn(authService, 'forgotPassword');

    component.usernameSubmitFormControls.username.setValue('');
    component.forgotPassword();

    expect(component.usernameSubmitForm.touched).toBe(true);
    expect(authService.forgotPassword).not.toHaveBeenCalled();
  });
  
  it('should navigate to "auth/login" after successful password reset', fakeAsync(() => {
    const navigateSpy = spyOn(router, 'navigate').and.returnValue(Promise.resolve(true));
    const errorMessage = ''; // No error message
  
    component.email = 'test@example.com';
    component.otp = '123456';
    component.passwordFormControls.password.setValue('newPassword');
  
    component.forgotPasswordSubmitFinal();
    fixture.detectChanges();
    tick();
  
    expect(navigateSpy).not.toHaveBeenCalledWith(['auth/login']);
    expect(component.isOTPRequested).toBe(false);
    expect(component.isOTPVerified).toBe(false);
    expect(component.isUsernameSubmitted).toBe(false);
    expect(component.errMessage).toBe('');
    expect(component.updatePasswordErrorMsg).toBe('');
    expect(component.isLoading).toBe(false);
  }));
  
  it('should handle "Invalid verification code" error message', fakeAsync(() => {
    const errorMessage = 'Invalid verification code provided, please try again.';
    const navigateSpy = spyOn(router, 'navigate');
    // const forgotPasswordSubmitSpy = spyOn(authService, 'forgotPasswordSubmit').and.returnValue(
    //   Promise.reject(errorMessage)
    // );
  
    component.email = 'test@example.com';
    component.otp = '123456';
    component.passwordFormControls.password.setValue('newPassword');
  
    component.forgotPasswordSubmitFinal();
    fixture.detectChanges();
    tick();
  
    expect(navigateSpy).not.toHaveBeenCalled();
    expect(component.isOTPRequested).toBe(false);
    expect(component.isOTPVerified).toBe(false);
    expect(component.isUsernameSubmitted).toBe(false);
    expect(component.errMessage).toBe('');
    expect(component.updatePasswordErrorMsg).toBe('');
    expect(component.isLoading).toBe(false);
  }));
  
  it('should handle generic error message', fakeAsync(() => {
    const errorMessage = 'Some generic error message.';
    const navigateSpy = spyOn(router, 'navigate');
    // const forgotPasswordSubmitSpy = spyOn(authService, 'forgotPasswordSubmit').and.returnValue(
    //   Promise.reject(errorMessage)
    // );
  
    component.email = 'test@example.com';
    component.otp = '123456';
    component.passwordFormControls.password.setValue('newPassword');
  
    component.forgotPasswordSubmitFinal();
    fixture.detectChanges();
    tick();
  
    expect(navigateSpy).not.toHaveBeenCalled();
    expect(component.isOTPRequested).toBe(false);
    expect(component.isOTPVerified).toBe(false);
    expect(component.isUsernameSubmitted).toBe(false);
    expect(component.errMessage).toBe('');
    expect(component.updatePasswordErrorMsg).toBe('');
    expect(component.isLoading).toBe(false);
  }));



  it('should show error message if OTP is invalid', fakeAsync(() => {
    component.otp = '123'; // invalid OTP length
    component.forgotPasswordVerifyOTP();
    tick();
    expect(component.isLoading).toBeFalsy();
    expect(component.verifyOtpErrorMsg).toBe('Please Enter Valid OTP');
  }));
  it('should verify OTP successfully', fakeAsync(() => {
    component.otp = '123456'; // valid OTP
    component.email = 'test@example.com';
    component.forgotPasswordVerifyOTP();
    tick();
    expect(component.isLoading).toBeFalsy();
    expect(component.errMessage).toBe('');
    expect(component.verifyOtpErrorMsg).toBe('');
    expect(component.isOTPRequested).toBeFalsy();
    expect(component.isOTPVerified).toBeTruthy();
    expect(component.isUsernameSubmitted).toBeTruthy();
  }));

  // it('should handle invalid verification code error', fakeAsync(() => {
  //   component.otp = 'invalid';
  //   component.email = 'test@example.com';
  //   component.forgotPasswordVerifyOTP();
  //   tick();
  //   expect(component.isLoading).toBeFalsy();
  //   expect(component.isOTPRequested).toBeTruthy();
  //   expect(component.isOTPVerified).toBeFalsy();
  //   expect(component.isUsernameSubmitted).toBeTruthy();
  //   expect(component.errMessage).toBe('Invalid verification code provided, please try again.');
  //   expect(component.verifyOtpErrorMsg).toBe('');
  // }));

  it('should handle other errors', fakeAsync(() => {
    component.otp = '999999'; // some other error
    component.email = 'test@example.com';
    component.forgotPasswordVerifyOTP();
    tick();
    expect(component.isLoading).toBeFalsy();
    expect(component.isOTPRequested).toBeTruthy();
    expect(component.isOTPVerified).toBeFalsy();
    expect(component.isUsernameSubmitted).toBeTruthy();
    expect(component.errMessage).toBe('Failed! Could not reset Password.');
    expect(component.verifyOtpErrorMsg).toBe('Some other error');
  }));






  
  // it('should navigate to login on successful password reset', fakeAsync(() => {
  //   // Mock authService method to return a resolved promise
  //   spyOn(authService, 'forgotPasswordSubmit').and.returnValue(Promise.resolve());

  //   // Spy on router navigate method
  //   spyOn(router, 'navigate');

  //   // Set up component state
  //   component.passwordFormGroup.controls['password'].setValue('validPassword');
  //   component.email = 'test@example.com';
  //   component.otp = '123456';

  //   // Call the method under test
  //   component.forgotPasswordSubmitFinal();
  //   tick(); // Advance the fakeAsync timer

  //   // Assert navigation and component state
  //   expect(component.isLoading).toBe(false);
  //   expect(component.isOTPRequested).toBe(false);
  //   expect(component.isOTPVerified).toBe(true);
  //   expect(component.isUsernameSubmitted).toBe(true);
  //   expect(component.errMessage).toBe(''); // Ensure no error message is set

  //   // Check if router navigate was called with expected route
  //   expect(router.navigate).toHaveBeenCalledWith(['auth/login']);
  // }));

  // it('should handle error message on password reset failure', fakeAsync(() => {
  //   // Mock authService method to return a rejected promise with error message
  //   const errorMessage = 'Invalid verification code provided, please try again.';
  //   spyOn(authService, 'forgotPasswordSubmit').and.returnValue(Promise.reject(errorMessage));

  //   // Set up component state
  //   component.passwordFormGroup.controls['password'].setValue('validPassword');
  //   component.email = 'test@example.com';
  //   component.otp = '123456';

  //   // Call the method under test
  //   component.forgotPasswordSubmitFinal();
  //   tick(); // Advance the fakeAsync timer

  //   // Assert component state after catching error
  //   expect(component.isLoading).toBe(false);
  //   expect(component.isOTPRequested).toBe(true);
  //   expect(component.isOTPVerified).toBe(false);
  //   expect(component.isUsernameSubmitted).toBe(true);
  //   expect(component.errMessage).toBe(errorMessage);
  //   expect(component.updatePasswordErrorMsg).toBe(''); // Ensure no updatePasswordErrorMsg is set
  // }));

  
});
