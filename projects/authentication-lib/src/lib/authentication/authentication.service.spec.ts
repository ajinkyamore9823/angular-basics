import { async, fakeAsync, tick, flush, TestBed } from '@angular/core/testing';
import Auth from '@aws-amplify/auth';
import { AuthenticationService, AuthState } from '../authentication/authentication.service';
import { take } from 'rxjs/operators';
import Amplify from '@aws-amplify/core';
import { Router } from '@angular/router';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { AccountResourceService, UserResourceService } from 'api-lib';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
//import { IntercomService } from 'common-lib/public-api';
import { Overlay } from '@angular/cdk/overlay';
import { ReactiveFormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { RouterTestingModule } from '@angular/router/testing';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { IntercomService } from 'projects/common-lib/src/public-api';
//import { MatDialogModule } from '@angular/material/dialog/public-api';

describe('AuthenticationService', () => {
  let authService: AuthenticationService;
  const router = {
    navigate: jasmine.createSpy('navigate').and.returnValue(true)
};
  beforeAll(() => {
    //Amplify.configure(awsconfig);
  });

  beforeEach(async() => {
    TestBed.configureTestingModule({
      imports: [ReactiveFormsModule,
        BrowserModule,
        RouterTestingModule,
        MatDialogModule,
        BrowserAnimationsModule,
        HttpClientTestingModule,
        TooltipModule.forRoot()],
      providers: [AuthenticationService , AccountResourceService , UserResourceService ,
          {provide: Router, useValue: router}
      ]
    }).compileComponents(); // compile template and css
    authService = TestBed.get(AuthenticationService);
  });

//   it('onAuthHub when sign in event is called', async(() => {
//     const mockPayload = {
//       channel: 'auth',
//       payload: { event: 'signIn', message: 'A user kunusoths has been signed in' }
//     };

//     const getUserSpy = spyOn(authService, 'getUser');
//     // authService.onAuthHub(mockPayload);
//     expect(getUserSpy).toHaveBeenCalled();
//   }));

//   it('setUser when authenticated', ((done) => {
//     const mockPayload = {
//       username: 'username', attributes: { family_name: 'lastname', email: 'abc@sd' },
//       signInUserSession: { idToken: {payload: {'cognito:groups' :  ['ADMIN']}} },
//       challengeParam: { userAttributes: { family_name: 'lastname' } }
//     };
//     // authService.setUser(mockPayload);

//     authService.authState.pipe(take(1)).subscribe((authState: AuthState) => {
//       expect(authState.isLoggedIn).toBeTruthy();
//      // expect(authState.userId).toEqual(mockPayload.username);
//       done();
//     });
//   }));

//   it('setUser when not authenticated', ((done) => {
//     authService.setUser(null);
//     authService.authState.pipe(take(1)).subscribe((authState: AuthState) => {
//       expect(authState.isLoggedIn).toBeFalsy();
//       expect(authState.userId).toBeNull();
//       done();
//     });
//   }));

//   it('getUser when authenticated', fakeAsync(() => {
//     const mockPayload = {
//       username: 'username', attributes: { family_name: 'lastname', email: 'abc@sd' },
//       signInUserSession: { idToken: {payload: {'cognito:groups' :  ['ADMIN']}} },
//       challengeParam: { userAttributes: { family_name: 'lastname' } }
//     };
//     spyOn(Auth, 'currentAuthenticatedUser').and.returnValue(Promise.resolve(mockPayload));
//   //  authService.getUser();
//     flush();
//     authService.authState.subscribe((authState: AuthState) => {
//       if (authState.isLoggedIn) {
//         expect(authState.isLoggedIn).toBeTruthy();
//      //   expect(authState.userId).toEqual(mockPayload.username);
//       }
//     });
//   }));

//   it('getUser when not authenticated', ((done) => {
//     spyOn(Auth, 'currentAuthenticatedUser').and.returnValue(Promise.reject((null)));
//   //  authService.getUser();
//     authService.authState.subscribe((authState: AuthState) => {
//       expect(authState.isLoggedIn).toBeFalsy();
//       done();
//     });
//   }));

//   it('signIn with ChallengeName', async () => {
//     const mockPayload = { challengeName: 'NEW_PASSWORD_REQUIRED' };
//     spyOn(Auth, 'signIn').and.returnValue(Promise.resolve(mockPayload));
//     await authService.signIn('username', 'password');
//     expect(router.navigate).toHaveBeenCalledWith(['auth/reset-password']);
//   });
  
//   it('signIn without ChallengeName', async () => {
//     const mockPayload = { challengeName: null };
//     spyOn(Auth, 'signIn').and.returnValue(Promise.resolve(mockPayload));
//     await authService.signIn('username', 'password');
//     expect(router.navigate).toHaveBeenCalledWith(['screens']);
//   });

//   it('signIn Error InvalidCredentials', (done) => {
//     const mockPayload = { code: 'NotAuthorizedException', message: 'Invalid Username or Password.' };
//     spyOn(Auth, 'signIn').and.returnValue(Promise.reject(mockPayload));
//     const error = authService.signIn('username', 'password');
//     error.catch((errMessage) => {
//       expect(errMessage).toEqual(mockPayload.message);
//       done();
//     });
//   });

//   it('signIn Error UserNotConfirmedException', (done) => {
//     const mockPayload = { code: 'UserNotConfirmedException', message: 'Please Confirm the user email or PhoneNumber' };
//     spyOn(Auth, 'signIn').and.returnValue(Promise.reject(mockPayload));
//     const error = authService.signIn('username', 'password');
//     error.catch((errMessage) => {
//       expect(errMessage).toEqual(mockPayload.message);
//       done();
//     });
//   });

//   it('signIn Error PasswordResetRequiredException', (done) => {
//     const mockPayload = { code: 'PasswordResetRequiredException', message: 'Please Reset Password' };
//     spyOn(Auth, 'signIn').and.returnValue(Promise.reject(mockPayload));
//     const error = authService.signIn('username', 'password');
//     error.catch((errMessage) => {
//       expect(errMessage).toEqual(mockPayload.message);
//       done();
//     });
//   });

//   it('signIn Error NotAuthorizedException Incorrect username or password.', (done) => {
//     const mockPayload = { code: 'NotAuthorizedException', message: 'Incorrect username or password.' };
//     spyOn(Auth, 'signIn').and.returnValue(Promise.reject(mockPayload));
//     const error = authService.signIn('username', 'password');
//     error.catch((errMessage) => {
//       expect(errMessage).toEqual('Invalid user credentials');
//       done();
//     });
//   });

//   it('signIn Error NotAuthorizedException', (done) => {
//     const mockPayload = { code: 'NotAuthorizedException', message: 'Not Authorized' };
//     spyOn(Auth, 'signIn').and.returnValue(Promise.reject(mockPayload));
//     const error = authService.signIn('username', 'password');
//     error.catch((errMessage) => {
//       expect(errMessage).toEqual(mockPayload.message);
//       done();
//     });
//   });

//   it('signIn Error NotAuthorizedException User is disabled', (done) => {
//     const mockPayload = { code: 'NotAuthorizedException', message: 'User is disabled' };
//     spyOn(Auth, 'signIn').and.returnValue(Promise.reject(mockPayload));
//     const error = authService.signIn('username', 'password');
//     error.catch((errMessage) => {
//       expect(errMessage).toEqual(mockPayload.message);
//       done();
//     });
//   });

//   it('signIn Error UserNotFoundException', (done) => {
//     const mockPayload = { code: 'UserNotFoundException', message: 'Invalid user credentials' };
//     spyOn(Auth, 'signIn').and.returnValue(Promise.reject(mockPayload));
//     const error = authService.signIn('username', 'password');
//     error.catch((errMessage) => {
//       expect(errMessage).toEqual(mockPayload.message);
//       done();
//     });
//   });

//   it('completeNewPassword Success', (done) => {
//     const mockPayload = { challengeName: null };
//     spyOn(Auth, 'completeNewPassword').and.returnValue(Promise.resolve(mockPayload));
//     const setUserSpy = spyOn(authService, 'setUser');
// /*     authService.user = {
//       username: 'username', challengeParam: {
//                                 userAttributes: {
//                                   name: 'name',
//                                   family_name: 'family_name'
//                                 }
//                               }
//                             }; */
//     const completeNewPassword = authService.completeNewPassword('password');

//     completeNewPassword.then(() => {
//       expect(setUserSpy).toHaveBeenCalled();
//       done();
//     });
//   });

//   it('completeNewPassword Failure', (done) => {
//     spyOn(Auth, 'completeNewPassword').and.returnValue(Promise.reject(null));
//   //  authService.user = 'username';
//     const completeNewPassword = authService.completeNewPassword('password');
//     completeNewPassword.catch(() => {
//       expect(true).toBeTruthy();
//       done();
//     });
//   });

//   it('signOut when authenticated', () => {
//     const mockData = { message: 'successfully logged out' };
//     spyOn(Auth, 'signOut').and.returnValue(Promise.resolve((mockData)));
//     authService.signOut();
//     authService.authState.subscribe((authState: AuthState) => {
//       expect(authState.isLoggedIn).toBeFalsy();
//     });
//   });

//   it('signOut when failed', () => {
//     const mockData = { message: 'user has already logged out' };
//     spyOn(Auth, 'signOut').and.returnValue(Promise.reject((mockData)));
//     authService.signOut();
//     authService.authState.subscribe((authState: AuthState) => {
//       expect(authState.isLoggedIn).toBeFalsy();
//     });
//   });

//   it('forgotPassword Success', (done) => {
//     const mockData = { message: 'forgot password success' };
//     spyOn(Auth, 'forgotPassword').and.returnValue(Promise.resolve(mockData));
//     const forgotPassword = authService.forgotPassword('username');

//     forgotPassword.then((data) => {
//     //  expect(data).toBe(mockData);
//       done();
//     });
//   });

//   it('forgotPassword Failure', (done) => {
//     const mockData = { message: 'forgot password failure' };
//     spyOn(Auth, 'forgotPassword').and.returnValue(Promise.reject(mockData));
//     const forgotPassword = authService.forgotPassword('username');

//     forgotPassword.catch((error) => {
//       expect(error).toBe(mockData.message);
//       done();
//     });
//   });

//   it('forgotPasswordSubmit Success', (done) => {
//     //spyOn(Auth, 'forgotPasswordSubmit').and.returnValue(Promise.resolve());
//    // authService.user = { username: 'username' };

//     const forgotPassword = authService.forgotPasswordSubmit('email', 'code', 'newPassword');

//     forgotPassword.then((data) => {
//       expect(data).toBeTruthy();
//       done();
//     });
//   });

//   it('forgotPasswordSubmit Failure', (done) => {
//     const mockData = { message: 'forgot password submit failure' };
//  //   authService.user = { username: 'username' };

//     spyOn(Auth, 'forgotPasswordSubmit').and.returnValue(Promise.reject(mockData));
//     const forgotPassword = authService.forgotPasswordSubmit('username', 'code', 'newPassword');

//     forgotPassword.catch((error) => {
//       expect(error).toBe(mockData.message);
//       done();
//     });
//   });
});
