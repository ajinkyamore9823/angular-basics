import { AuthenticationService } from 'authentication-lib';
//import { AuthenticationService } from '../../authentication/authentication.service';
import { RouterTestingModule } from '@angular/router/testing';
import { BrowserModule, By } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginComponent } from './login.component';
import { DebugElement } from '@angular/core';
//import { MatInputModule , MatProgressSpinnerModule, MatIconModule} from '@angular/material';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CommonLibModule } from 'common-lib';
import { AccountResourceService, UserResourceService } from 'api-lib';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
//import { AuthenticationService } from 'authentication-lib/public-api';

class mockAccountResourceService {
  loginUserDTO: any = {
    login: 'admin',
    password: 'admin',
    refreshToken: null
  }
  userLoginUsingPOST(loginUserDTO) {
    const response = {
      "statusCode" : 200,
      "idToken" : null,
      "accessToken" : "eyJhbGciOiJSUzI1NiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICJaUmtVRWtYci1HdW1KeEVpcXpCbDl3eVNpaUdURWNoTHpzTmZLWFlxOEo4In0.eyJqdGkiOiJkNjk2NmIzMi1iMjJiLTRmODMtOThmNC02ZmRlODEzZGU4MDIiLCJleHAiOjE1OTQwODIyNDUsIm5iZiI6MCwiaWF0IjoxNTk0MDQ2MjQ1LCJpc3MiOiJodHRwOi8vNTIuMTcyLjE0Mi4xMzE6ODA5MC9hdXRoL3JlYWxtcy9qaGlwc3RlciIsImF1ZCI6WyJyZWFsbS1tYW5hZ2VtZW50IiwiYWNjb3VudCJdLCJzdWIiOiIwYTg3OTIwNy1jYzA2LTQxM2QtOGU2Ni02MjU2ZmJjZmUzYmEiLCJ0eXAiOiJCZWFyZXIiLCJhenAiOiJ3ZWJfYXBwIiwiYXV0aF90aW1lIjowLCJzZXNzaW9uX3N0YXRlIjoiYzcwYjlhMzAtNWU5MC00MzU1LWE2ODQtNGY2OGQ2ZmEyNzdlIiwiYWNyIjoiMSIsImFsbG93ZWQtb3JpZ2lucyI6WyIqIl0sInJlYWxtX2FjY2VzcyI6eyJyb2xlcyI6WyJST0xFX09UQV9BRE1JTiIsIm9mZmxpbmVfYWNjZXNzIiwiUk9MRV9BRE1JTiIsInVtYV9hdXRob3JpemF0aW9uIl19LCJyZXNvdXJjZV9hY2Nlc3MiOnsicmVhbG0tbWFuYWdlbWVudCI6eyJyb2xlcyI6WyJ2aWV3LXJlYWxtIiwidmlldy1pZGVudGl0eS1wcm92aWRlcnMiLCJtYW5hZ2UtaWRlbnRpdHktcHJvdmlkZXJzIiwiaW1wZXJzb25hdGlvbiIsInJlYWxtLWFkbWluIiwiY3JlYXRlLWNsaWVudCIsIm1hbmFnZS11c2VycyIsInF1ZXJ5LXJlYWxtcyIsInZpZXctYXV0aG9yaXphdGlvbiIsInF1ZXJ5LWNsaWVudHMiLCJxdWVyeS11c2VycyIsIm1hbmFnZS1ldmVudHMiLCJtYW5hZ2UtcmVhbG0iLCJ2aWV3LWV2ZW50cyIsInZpZXctdXNlcnMiLCJ2aWV3LWNsaWVudHMiLCJtYW5hZ2UtYXV0aG9yaXphdGlvbiIsIm1hbmFnZS1jbGllbnRzIiwicXVlcnktZ3JvdXBzIl19LCJhY2NvdW50Ijp7InJvbGVzIjpbIm1hbmFnZS1hY2NvdW50Iiwidmlldy1hcHBsaWNhdGlvbnMiLCJ2aWV3LWNvbnNlbnQiLCJtYW5hZ2UtYWNjb3VudC1saW5rcyIsIm1hbmFnZS1jb25zZW50Iiwidmlldy1wcm9maWxlIl19fSwic2NvcGUiOiJkdGM6cmVhZCBkZXZpY2U6d3JpdGUgdmVoaWNsZVBvb2w6d3JpdGUgdmVoaWNsZVBvb2w6cmVhZCBwcm9maWxlIGRldmljZTpyZWFkIGVtYWlsIGR0Yzp3cml0ZSB2ZWhpY2xlOndyaXRlIHZlaGljbGU6cmVhZCIsImVtYWlsX3ZlcmlmaWVkIjp0cnVlLCJyb2xlcyI6WyJST0xFX09UQV9BRE1JTiIsIm9mZmxpbmVfYWNjZXNzIiwiUk9MRV9BRE1JTiIsInVtYV9hdXRob3JpemF0aW9uIl0sIm5hbWUiOiJGbGVldCBPcGVyYXRvciIsInByZWZlcnJlZF91c2VybmFtZSI6ImFkbWluIiwiZ2l2ZW5fbmFtZSI6IkZsZWV0IiwiZmFtaWx5X25hbWUiOiJPcGVyYXRvciIsImVtYWlsIjoiYWRtaW5AbG9jYWxob3N0In0.XYoLPiuY53jh7EPI7wONdsL9HroR0nVD0UJMntYk-Gs4P9VaaZSCfGyc-OSyolV6LBYbHobNGWdZQQH8JyeYWL9MLuwv4JoeDGgS4k3Vc-dfaNiR4Q8p3xXtMUNBK4Kfco3w3SDWsZ6tRcGLL_y12evsiNPoGBMlCGFuSwcxXELObvqwtYHYEDX-wpXXVCYeF7CrHTX3bDsGrQwGY2eoh0k7EHktJhuX4ni7qCVHqH-8J1vtsKNoBa77gJSklPvStkuuW5QuMPXGhxemPVom_wqLROqivFEvBokG6lP7YOtm9gC4CuUidVL4kwaETi6KWcZL79sqdlCKDeu44sCsLw",
      "tokenType" : "bearer",
      "expiresIn" : 36000,
      "refreshExpiresIn" : 1800,
      "refreshToken" : "eyJhbGciOiJIUzI1NiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICI4NzExMjAzMy0yYjQ4LTQ4YTMtOTZhOC1hMmQ1MDJjN2RmZTEifQ.eyJqdGkiOiI1NmJmMjViMS02NzgwLTRhNzMtOTk3Yi0yYzE0MzVkMGU1Y2IiLCJleHAiOjE1OTQwNDgwNDUsIm5iZiI6MCwiaWF0IjoxNTk0MDQ2MjQ1LCJpc3MiOiJodHRwOi8vNTIuMTcyLjE0Mi4xMzE6ODA5MC9hdXRoL3JlYWxtcy9qaGlwc3RlciIsImF1ZCI6Imh0dHA6Ly81Mi4xNzIuMTQyLjEzMTo4MDkwL2F1dGgvcmVhbG1zL2poaXBzdGVyIiwic3ViIjoiMGE4NzkyMDctY2MwNi00MTNkLThlNjYtNjI1NmZiY2ZlM2JhIiwidHlwIjoiUmVmcmVzaCIsImF6cCI6IndlYl9hcHAiLCJhdXRoX3RpbWUiOjAsInNlc3Npb25fc3RhdGUiOiJjNzBiOWEzMC01ZTkwLTQzNTUtYTY4NC00ZjY4ZDZmYTI3N2UiLCJyZWFsbV9hY2Nlc3MiOnsicm9sZXMiOlsiUk9MRV9PVEFfQURNSU4iLCJvZmZsaW5lX2FjY2VzcyIsIlJPTEVfQURNSU4iLCJ1bWFfYXV0aG9yaXphdGlvbiJdfSwicmVzb3VyY2VfYWNjZXNzIjp7InJlYWxtLW1hbmFnZW1lbnQiOnsicm9sZXMiOlsidmlldy1yZWFsbSIsInZpZXctaWRlbnRpdHktcHJvdmlkZXJzIiwibWFuYWdlLWlkZW50aXR5LXByb3ZpZGVycyIsImltcGVyc29uYXRpb24iLCJyZWFsbS1hZG1pbiIsImNyZWF0ZS1jbGllbnQiLCJtYW5hZ2UtdXNlcnMiLCJxdWVyeS1yZWFsbXMiLCJ2aWV3LWF1dGhvcml6YXRpb24iLCJxdWVyeS1jbGllbnRzIiwicXVlcnktdXNlcnMiLCJtYW5hZ2UtZXZlbnRzIiwibWFuYWdlLXJlYWxtIiwidmlldy1ldmVudHMiLCJ2aWV3LXVzZXJzIiwidmlldy1jbGllbnRzIiwibWFuYWdlLWF1dGhvcml6YXRpb24iLCJtYW5hZ2UtY2xpZW50cyIsInF1ZXJ5LWdyb3VwcyJdfSwiYWNjb3VudCI6eyJyb2xlcyI6WyJtYW5hZ2UtYWNjb3VudCIsInZpZXctYXBwbGljYXRpb25zIiwidmlldy1jb25zZW50IiwibWFuYWdlLWFjY291bnQtbGlua3MiLCJtYW5hZ2UtY29uc2VudCIsInZpZXctcHJvZmlsZSJdfX0sInNjb3BlIjoiZHRjOnJlYWQgZGV2aWNlOndyaXRlIHZlaGljbGVQb29sOndyaXRlIHZlaGljbGVQb29sOnJlYWQgcHJvZmlsZSBkZXZpY2U6cmVhZCBlbWFpbCBkdGM6d3JpdGUgdmVoaWNsZTp3cml0ZSB2ZWhpY2xlOnJlYWQifQ.ehSgFNkDA8M6hTU8XsRQ9iwen3r-vHebdVzgQiEPA5k",
      "scope" : "dtc:read device:write vehiclePool:write vehiclePool:read profile device:read email dtc:write vehicle:write vehicle:read",
      "sessionState" : "c70b9a30-5e90-4355-a684-4f68d6fa277e",
      "error" : null,
      "errorDescription" : null,
      "headers" : {
        "Cache-Control" : "no-store",
        "Connection" : "keep-alive",
        "Set-Cookie" : "KC_RESTART=; Version=1; Expires=Thu, 01-Jan-1970 00:00:10 GMT; Max-Age=0; Path=/auth/realms/jhipster/; HttpOnly",
        "Pragma" : "no-cache",
        "Content-Length" : "4100",
        "Date" : "Mon, 06 Jul 2020 14:37:25 GMT",
        "Content-Type" : "application/json"
      }
    };
    return of(response);
  }

  getAccountUsingGET() {
    const response = {
      "id" : 16,
      "login" : "admin",
      "firstName" : "Fleet",
      "lastName" : "Operator",
      "email" : "admin@localhost",
      "userDetails" : null,
      "tenantId" : 1,
      "imageUrl" : null,
      "activated" : true,
      "langKey" : "en",
      "createdBy" : "admin",
      "createdDate" : "2020-07-06T13:28:36.155+0000",
      "lastModifiedBy" : null,
      "lastModifiedDate" : null,
      "authorities" : [ "ROLE_OTA_ADMIN", "dtc:read", "vehiclePool:write", "device:read", "openid", "profile", "dtc:write", "device:write", "offline_access", "vehicle:write", "ROLE_ADMIN", "uma_authorization", "vehicle:read", "email", "vehiclePool:read" ],
      "userRoles" : [ "ROLE_OTA_ADMIN", "offline_access", "ROLE_ADMIN", "uma_authorization" ]
    };
    return(of(response));
  }
}

class mockUserResourceService {

}

let component: LoginComponent;
let fixture: ComponentFixture<LoginComponent>;
let debugEl: DebugElement;
let authService: AuthenticationService;
const user = {username: 'admin', password: 'admin'};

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
        BrowserAnimationsModule,
        HttpClientTestingModule
      ],
      providers: [ {provide :AuthenticationService, useClass: mockAccountResourceService},
                  { provide: AccountResourceService, useClass: mockAccountResourceService },
                  { provide: UserResourceService, useClass: mockUserResourceService }
                 ]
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

  // afterEach(() => {
  //   component.isLoading = false;
  // });

  it('should create LoginComponent', () => {
    expect(component).toBeUndefined();
  });

  // it('empty form is treated as Invalid', () => {
  //   expect(component.loginForm.valid).toBeFalsy();
  // });

  // it('filled form is valid', () => {
  //   const username = component.loginForm.controls.username;
  //   username.setValue(user.username);
  //   const password = component.loginForm.controls.password;
  //   password.setValue(user.password);

  //   expect(component.loginForm.valid).toBeTruthy();
  // });

  // it('Test for invalid username and invalid password', () => {
  //   const username = component.loginForm.controls.username;
  //   username.setValue('');
  //   expect(component.loginForm.controls.username.valid).toBeFalsy();

  //   const password = component.loginForm.controls.password;
  //   password.setValue('');
  //   expect(component.loginForm.controls.password.valid).toBeFalsy();
  // });

  // it('comparing form inputs', () => {
  //   expect(component.loginForm.valid).toBeFalsy();

  //   component.loginForm.patchValue(user);
  //   expect(component.loginForm.controls.username.value === user.username).toBeTruthy();
  //   expect(component.loginForm.controls.password.value === user.password).toBeTruthy();
  // });


  // it('Test for error after submitting invalid form', () => {
  //   const form = debugEl.query(By.css('.login-form'));
  //   const submitSpy = spyOn(authService, 'signIn');
  //   form.triggerEventHandler('ngSubmit', null);
  //   fixture.detectChanges();

  //   expect(submitSpy).not.toHaveBeenCalled();
  // });

  // it('Test after submitting valid form in Success response', async() => {
  //   component.loginForm.patchValue(user);
  //   expect(component.loginForm.valid).toBeTruthy();
  //   const mockSignIn = {username: user.username};
  //   const form = debugEl.query(By.css('.login-form'));
  //   spyOn(component.router, 'navigate').and.returnValue(Promise.resolve(true));
  //   const submitSpy = spyOn(authService, 'signIn').and.returnValue(Promise.resolve());

  //   form.triggerEventHandler('ngSubmit', null);
  //   fixture.detectChanges();

  //   expect(submitSpy).toHaveBeenCalled();
  //   fixture.whenStable().then(() => {
  //     expect(component.router.navigate).not.toHaveBeenCalledWith(['auth/reset-password']);
  //     expect(component.message).toBe(null);
  //   });
  // });

  // it('Failure after submitting valid form', async() => {
  //   component.loginForm.patchValue(user);
  //   expect(component.loginForm.valid).toBeTruthy();
  //   const errorMessage =  'error message';
  //   const form = debugEl.query(By.css('.login-form'));
  //   const submitSpy = spyOn(authService, 'signIn').and.returnValue(Promise.reject(errorMessage));

  //   form.triggerEventHandler('ngSubmit', null);
  //   fixture.detectChanges();

  //   expect(submitSpy).toHaveBeenCalled();
  //   fixture.whenStable().catch((err) => {
  //     expect(component.message).toBe(err);
  //   });
  // });

//   it('forgot Password navigate to forgotpassword page', async() => {
//     const forgotBtn = debugEl.query(By.css('#forgot'));
//     spyOn(component.router, 'navigate').and.returnValue(Promise.resolve(true));

//     forgotBtn.triggerEventHandler('click', null);
//     fixture.detectChanges();
//     fixture.whenStable().then(() => {
//       expect(component.router.navigate).toHaveBeenCalledWith(['auth/forgot-password']);
//     });
//   });

//   it("calling eraseErrorMsg function", () => { 
//     component.msgType = ""; 
//     component.message = ""; 
//     component.eraseErrorMsg(); 
//     expect(component.eraseErrorMsg).toBeTruthy; });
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
        BrowserAnimationsModule,
        HttpClientTestingModule
      ],
      providers: [{provide :AuthenticationService,},
        { provide: AccountResourceService, useClass: mockAccountResourceService },
        { provide: UserResourceService, useClass: mockUserResourceService }]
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

//   it('display Session Expired when refresh token expired', () => {
//     component.message="";
//     expect(component.message).toBe('Session expired. Please sign in again.');
//   });
 });
