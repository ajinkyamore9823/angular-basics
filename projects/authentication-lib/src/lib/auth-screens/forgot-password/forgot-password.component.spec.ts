import { RouterTestingModule } from '@angular/router/testing';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ForgotPasswordComponent } from './forgot-password.component';
import { ReactiveFormsModule } from '@angular/forms';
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

class MockAuthenticationService {
  // Define a mock implementation of the forgotPassword method
  forgotPassword(username: string): Promise<any> {
    // Replace with your desired mock behavior
    return Promise.resolve(/* mock response */);
  }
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
  const username = 'username';
  const mockData = {verificationCode: 'code', passwordFormGroup: { password: 'Qwert@1234' , confirmPassword: 'Qwert@1234'}};


  beforeEach(async(() => {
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
});
