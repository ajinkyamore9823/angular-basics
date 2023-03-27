import { RouterTestingModule } from '@angular/router/testing';
import { BrowserModule, By } from '@angular/platform-browser';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ResetPasswordComponent } from './reset-password.component';
import { ReactiveFormsModule } from '@angular/forms';
import { DebugElement } from '@angular/core';
//import { AuthenticationService } from '../authentication/authentication.service';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { SharedMaterialLibModule } from 'shared-material-lib';
import { CommonLibModule } from 'common-lib';
import { AuthenticationService } from '../../authentication/authentication.service';

describe('ResetPasswordComponent', () => {
  let component: ResetPasswordComponent;
  let fixture: ComponentFixture<ResetPasswordComponent>;
  let debugEl: DebugElement;
  let authService: AuthenticationService;
  const user = { passwordFormGroup: { password: 'Qwert@1234' , confirmPassword: 'Qwert@1234'}};

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ResetPasswordComponent ],
      imports: [
        ReactiveFormsModule,
        BrowserModule,
        RouterTestingModule,
        BrowserAnimationsModule,
        SharedMaterialLibModule,
        CommonLibModule,
        TooltipModule.forRoot()
      ],
      providers: [AuthenticationService]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ResetPasswordComponent);
    component = fixture.componentInstance;
    debugEl = fixture.debugElement;
    authService = TestBed.get(AuthenticationService);
    fixture.detectChanges();
  });

  afterEach(() => {
    component.isLoading = false;
    TestBed.resetTestingModule();
  });

  it('should create ResetPasswordComponent', () => {
    expect(component).toBeDefined();
  });

  it('empty form is treated as Invalid', () => {
    expect(component.resetPasswordForm.valid).toBeFalsy();
  });


  it('filled form is valid', () => {
    const password = component.passwordFormGroup.controls.password;
    password.setValue(user.passwordFormGroup.password);
    const confirmPassword = component.passwordFormGroup.controls.confirmPassword;
    confirmPassword.setValue(user.passwordFormGroup.confirmPassword);

    expect(component.resetPasswordForm.valid).toBeTruthy();
  });

  it('Test for invalid password', () => {
    const password = component.passwordFormGroup.controls.password;
    password.setValue('');
    expect(component.passwordFormGroup.controls.password.valid).toBeFalsy();

    const confirmPassword = component.passwordFormGroup.controls.confirmPassword;
    confirmPassword.setValue('');
    expect(component.passwordFormGroup.controls.confirmPassword.valid).toBeFalsy();
  });

  it('comparing form inputs', () => {
    expect(component.resetPasswordForm.valid).toBeFalsy();

    component.resetPasswordForm.patchValue(user);
    expect(component.passwordFormGroup.controls.password.value === user.passwordFormGroup.password).toBeTruthy();
    expect(component.passwordFormGroup.controls.confirmPassword.value === user.passwordFormGroup.confirmPassword).toBeTruthy();
  });

  it('Test for error after submitting invalid form', () => {
    const form = debugEl.query(By.css('.reset-password-form'));
    const submitSpy = spyOn(authService, 'completeNewPassword');
    form.triggerEventHandler('ngSubmit', null);
    fixture.detectChanges();

    expect(submitSpy).not.toHaveBeenCalled();
  });

  it('Test after submitting valid form in Success response', async() => {
    component.resetPasswordForm.patchValue(user);
    expect(component.resetPasswordForm.valid).toBeTruthy();
    const form = debugEl.query(By.css('.reset-password-form'));
    const submitSpy = spyOn(authService, 'completeNewPassword').and.returnValue(Promise.resolve());

    form.triggerEventHandler('ngSubmit', null);
    fixture.detectChanges();

    fixture.whenStable().then(() => {
      expect(submitSpy).toHaveBeenCalled();
      expect(component.errMessage).toBe('');
    });
  });

  it('Failure after submitting valid form in failure response', async() => {
    component.resetPasswordForm.patchValue(user);
    expect(component.resetPasswordForm.valid).toBeTruthy();
    const errMessage =  'error message';
    const form = debugEl.query(By.css('.reset-password-form'));
    const submitSpy = spyOn(authService, 'completeNewPassword').and.returnValue(Promise.reject(errMessage));

    form.triggerEventHandler('ngSubmit', null);
    fixture.detectChanges();

    fixture.whenStable().catch((err) => {
      expect(submitSpy).toHaveBeenCalled();
      expect(component.errMessage).toBe(err);
    });
  });
});
