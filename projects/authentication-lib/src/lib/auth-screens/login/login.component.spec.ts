import { AuthenticationService } from '../../authentication/authentication.service';
import { RouterTestingModule } from '@angular/router/testing';
import { BrowserModule, By } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginComponent } from './login.component';
import { DebugElement } from '@angular/core';
import { MatInputModule , MatProgressSpinnerModule, MatIconModule} from '@angular/material';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CommonLibModule } from 'common-lib';

let component: LoginComponent;
let fixture: ComponentFixture<LoginComponent>;
let debugEl: DebugElement;
let authService: AuthenticationService;
const user = {username: 'sandeep', password: 'Qwert@1234'};

describe('LoginComponent', () => {
  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ LoginComponent ],
      imports: [
        ReactiveFormsModule,
        BrowserModule,
        RouterTestingModule,
        MatInputModule,
        MatIconModule,
        MatProgressSpinnerModule,
        CommonLibModule,
        BrowserAnimationsModule
      ],
      providers: [AuthenticationService]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    debugEl = fixture.debugElement;
    authService = TestBed.get(AuthenticationService);
    history.pushState({ errorMessage: ''}, '');
    fixture.detectChanges();
  });

  afterEach(() => {
    component.isLoading = false;
  });

  it('should create LoginComponent', () => {
    expect(component).toBeDefined();
  });

  it('empty form is treated as Invalid', () => {
    expect(component.loginForm.valid).toBeFalsy();
  });

  it('filled form is valid', () => {
    const username = component.loginForm.controls.username;
    username.setValue(user.username);
    const password = component.loginForm.controls.password;
    password.setValue(user.password);

    expect(component.loginForm.valid).toBeTruthy();
  });

  it('Test for invalid username and invalid password', () => {
    const username = component.loginForm.controls.username;
    username.setValue('');
    expect(component.loginForm.controls.username.valid).toBeFalsy();

    const password = component.loginForm.controls.password;
    password.setValue('');
    expect(component.loginForm.controls.password.valid).toBeFalsy();
  });

  it('comparing form inputs', () => {
    expect(component.loginForm.valid).toBeFalsy();

    component.loginForm.patchValue(user);
    expect(component.loginForm.controls.username.value === user.username).toBeTruthy();
    expect(component.loginForm.controls.password.value === user.password).toBeTruthy();
  });


  it('Test for error after submitting invalid form', () => {
    const form = debugEl.query(By.css('.login-form'));
    const submitSpy = spyOn(authService, 'signIn');
    form.triggerEventHandler('ngSubmit', null);
    fixture.detectChanges();

    expect(submitSpy).not.toHaveBeenCalled();
  });

  it('Test after submitting valid form in Success response', async() => {
    component.loginForm.patchValue(user);
    expect(component.loginForm.valid).toBeTruthy();
    const mockSignIn = {username: user.username};
    const form = debugEl.query(By.css('.login-form'));
    spyOn(component.router, 'navigate').and.returnValue(Promise.resolve(true));
    const submitSpy = spyOn(authService, 'signIn').and.returnValue(Promise.resolve(mockSignIn));

    form.triggerEventHandler('ngSubmit', null);
    fixture.detectChanges();

    expect(submitSpy).toHaveBeenCalled();
    fixture.whenStable().then(() => {
      expect(component.router.navigate).not.toHaveBeenCalledWith(['auth/reset-password']);
      expect(component.errorMessage).toBe('');
    });
  });

  it('Failure after submitting valid form', async() => {
    component.loginForm.patchValue(user);
    expect(component.loginForm.valid).toBeTruthy();
    const errorMessage =  'error message';
    const form = debugEl.query(By.css('.login-form'));
    const submitSpy = spyOn(authService, 'signIn').and.returnValue(Promise.reject(errorMessage));

    form.triggerEventHandler('ngSubmit', null);
    fixture.detectChanges();

    expect(submitSpy).toHaveBeenCalled();
    fixture.whenStable().catch((err) => {
      expect(component.errorMessage).toBe(err);
    });
  });

  it('forgot Password navigate to forgotpassword page', async() => {
    const forgotBtn = debugEl.query(By.css('#forgot'));
    spyOn(component.router, 'navigate').and.returnValue(Promise.resolve(true));

    forgotBtn.triggerEventHandler('click', null);
    fixture.detectChanges();
    fixture.whenStable().then(() => {
      expect(component.router.navigate).toHaveBeenCalledWith(['auth/forgot-password']);
    });
  });
});


describe('LoginComponent Session Expired case', () => {
  const message = 'Session Expired';

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ LoginComponent ],
      imports: [
        ReactiveFormsModule,
        BrowserModule,
        RouterTestingModule,
        MatInputModule,
        MatProgressSpinnerModule,
        CommonLibModule,
        MatIconModule,
        BrowserAnimationsModule
      ],
      providers: [AuthenticationService]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    debugEl = fixture.debugElement;
    authService = TestBed.get(AuthenticationService);
    history.pushState({ errorMessage: message}, '');
    fixture.detectChanges();
  });

  afterEach(() => {
    component.isLoading = false;
  });

  it('display Session Expired when refresh token expired', () => {
    expect(component.errorMessage).toBe('Session expired. Please sign in again.');
  });
});
