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
        TooltipModule.forRoot()
      ],
      providers: [AuthenticationService]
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

  it('filled form is valid', () => {
    const usernameControl = component.usernameSubmitForm.controls.username;
    usernameControl.setValue(username);

    const verificationCode = component.forgotPasswordForm.controls.verificationCode;
    verificationCode.setValue(mockData.verificationCode);
    const password = component.passwordFormGroup.controls.password;
    password.setValue(mockData.passwordFormGroup.password);
    const confirmPassword = component.passwordFormGroup.controls.confirmPassword;
    confirmPassword.setValue(mockData.passwordFormGroup.confirmPassword);


    expect(component.forgotPasswordForm.valid).toBeTruthy();
  });

  it('Test for invalid username, VerficationCode and password', () => {
    const usernameControl = component.usernameSubmitForm.controls.username;
    usernameControl.setValue('');
    expect(component.usernameSubmitForm.controls.username.valid).toBeFalsy();

    const verificationCode = component.forgotPasswordForm.controls.verificationCode;
    verificationCode.setValue('');
    expect(component.forgotPasswordForm.controls.verificationCode.valid).toBeFalsy();

    const password = component.passwordFormGroup.controls.password;
    password.setValue('');
    expect(component.passwordFormGroup.controls.password.valid).toBeFalsy();

    const confirmPassword = component.passwordFormGroup.controls.confirmPassword;
    confirmPassword.setValue('');
    expect(component.passwordFormGroup.controls.confirmPassword.valid).toBeFalsy();
  });

  it('comparing form inputs', () => {
    expect(component.forgotPasswordForm.valid).toBeFalsy();

    component.usernameSubmitForm.patchValue({username});
    expect(component.usernameSubmitForm.controls.username.value === username).toBeTruthy();

    expect(component.forgotPasswordForm.valid).toBeFalsy();

    component.forgotPasswordForm.patchValue(mockData);
    expect(component.forgotPasswordForm.controls.verificationCode.value === mockData.verificationCode).toBeTruthy();
    expect(component.passwordFormGroup.controls.password.value === mockData.passwordFormGroup.password).toBeTruthy();
    expect(component.passwordFormGroup.controls.confirmPassword.value === mockData.passwordFormGroup.confirmPassword).toBeTruthy();
  });

  it('Test for error after submitting invalid username', () => {
    const form = debugEl.query(By.css('.username-submit-form'));
    const forgotpasswordSpy = spyOn(authService, 'forgotPassword');
    form.triggerEventHandler('ngSubmit', null);
    fixture.detectChanges();

    expect(component.usernameSubmitFormControls.username.invalid).toBeTruthy();
    expect(forgotpasswordSpy).not.toHaveBeenCalled();
  });

  it('Test for error after submitting invalid form', () => {
    component.isUsernameSubmitted = true;
    fixture.detectChanges();
    const form = debugEl.query(By.css('.forgot-password-form'));
    const forgotpasswordSpy = spyOn(authService, 'forgotPasswordSubmit');
    form.triggerEventHandler('ngSubmit', null);
    fixture.detectChanges();

    expect(forgotpasswordSpy).not.toHaveBeenCalled();
  });

  it('test for submitting username success', async(() => {
    component.isLoading = false;
    component.usernameSubmitForm.patchValue({username});
    const form = debugEl.query(By.css('.username-submit-form'));
    const forgotpasswordSpy = spyOn(authService, 'forgotPassword').and.returnValue(Promise.resolve());
    form.triggerEventHandler('ngSubmit', null);
    fixture.detectChanges();
    fixture.whenStable().then(() => {
      expect(forgotpasswordSpy).toHaveBeenCalled();
      expect(component.isUsernameSubmitted).toBeTruthy();
      expect(component.errMessage).toBe('');
    });
  }));

  it('test for submitting username failure', async(() => {
    const errMessage =  'error message';
    component.usernameSubmitForm.patchValue({username});
    expect(component.usernameSubmitForm.invalid).toBeFalsy();
    expect(fixture.debugElement.query(By.css('.username-submit-form'))).toBeDefined();

    const form = debugEl.query(By.css('.username-submit-form'));
    const forgotpasswordSpy = spyOn(authService, 'forgotPassword').and.returnValue(Promise.reject(errMessage));
    form.triggerEventHandler('ngSubmit', null);
    fixture.detectChanges();
    fixture.whenStable().catch((err) => {
      expect(forgotpasswordSpy).toHaveBeenCalled();
      expect(component.isUsernameSubmitted).toBeFalsy();
      expect(component.errMessage).toBe(err);
    });
  }));

  it('test for submitting username failure Attempt limit exceeded', async(() => {
    const errMessage =  'Attempt limit exceeded, please try after some time.';
    component.usernameSubmitForm.patchValue({username});
    expect(component.usernameSubmitForm.invalid).toBeFalsy();
    expect(fixture.debugElement.query(By.css('.username-submit-form'))).toBeDefined();

    const form = debugEl.query(By.css('.username-submit-form'));
    const forgotpasswordSpy = spyOn(authService, 'forgotPassword').and.returnValue(Promise.reject(errMessage));
    form.triggerEventHandler('ngSubmit', null);
    fixture.detectChanges();
    fixture.whenStable().catch((err) => {
      expect(forgotpasswordSpy).toHaveBeenCalled();
      expect(component.isUsernameSubmitted).toBeFalsy();
      expect(component.errMessage).toBe(err);
    });
  }));

  it('test for submitting username failure Cannot reset password for the user', async(() => {
    const errMessage =  'Cannot reset password for the user as there is no registered/verified email or phone_number';
    component.usernameSubmitForm.patchValue({username});
    expect(component.usernameSubmitForm.invalid).toBeFalsy();
    expect(fixture.debugElement.query(By.css('.username-submit-form'))).toBeDefined();

    const form = debugEl.query(By.css('.username-submit-form'));
    const forgotpasswordSpy = spyOn(authService, 'forgotPassword').and.returnValue(Promise.reject(errMessage));
    form.triggerEventHandler('ngSubmit', null);
    fixture.detectChanges();
    fixture.whenStable().catch((err) => {
      expect(forgotpasswordSpy).toHaveBeenCalled();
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
    const forgotpasswordSpy = spyOn(authService, 'forgotPasswordSubmit').and.returnValue(Promise.resolve());

    form.triggerEventHandler('ngSubmit', null);
    fixture.detectChanges();

    fixture.whenStable().then(() => {
      expect(forgotpasswordSpy).toHaveBeenCalled();
      expect(component.router.navigate).toHaveBeenCalledWith(['auth/login']);
      expect(component.errMessage).toBe('');
      component.isLoading = false;
    });
  });

  it('Failure after submitting valid form', async() => {
    component.usernameSubmitForm.patchValue({username});
    component.forgotPasswordForm.patchValue(mockData);

    expect(component.forgotPasswordForm.valid).toBeTruthy();
    component.isUsernameSubmitted = true;
    fixture.detectChanges();

    const errMessage =  'error message';
    const form = debugEl.query(By.css('.forgot-password-form'));
    const forgotpasswordSpy = spyOn(authService, 'forgotPasswordSubmit').and.returnValue(Promise.reject(errMessage));

    form.triggerEventHandler('ngSubmit', null);
    fixture.detectChanges();

    expect(forgotpasswordSpy).toHaveBeenCalled();
    fixture.whenStable().catch((err) => {
      expect(component.errMessage).toBe(err);
      component.isLoading = false;
    });
  });

  it('Failure after submitting valid form Invalid verification code provided, please try again.', async() => {
    component.usernameSubmitForm.patchValue({username});
    component.forgotPasswordForm.patchValue(mockData);

    expect(component.forgotPasswordForm.valid).toBeTruthy();
    component.isUsernameSubmitted = true;
    fixture.detectChanges();

    const errMessage =  'Invalid verification code provided, please try again.';
    const form = debugEl.query(By.css('.forgot-password-form'));
    const forgotpasswordSpy = spyOn(authService, 'forgotPasswordSubmit').and.returnValue(Promise.reject(errMessage));

    form.triggerEventHandler('ngSubmit', null);
    fixture.detectChanges();

    expect(forgotpasswordSpy).toHaveBeenCalled();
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
});
