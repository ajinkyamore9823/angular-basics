import { TestBed, inject } from '@angular/core/testing';

import { AuthenticationGuard } from './authentication.guard';
import { RouterTestingModule } from '@angular/router/testing';
import Auth from '@aws-amplify/auth';
import { Observable } from 'rxjs';
import { CognitoUserSession, CognitoIdToken, CognitoAccessToken } from 'amazon-cognito-identity-js';

xdescribe('AuthenticationGuard', () => {
  let guard: AuthenticationGuard;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      providers: [AuthenticationGuard]
    });

    guard = TestBed.get(AuthenticationGuard);
  });

  it('should inject AuthenticationGuard', inject([AuthenticationGuard], (guard: AuthenticationGuard) => {
    expect(guard).toBeTruthy();
  }));

  it('AuthenticationGuard should return observable of true', (done) => {
    const idToken = new CognitoIdToken({ IdToken: 'idToken' });
    const accessToken = new CognitoAccessToken({ AccessToken: 'accessToken' });

    const session = new CognitoUserSession({
        IdToken: idToken,
        AccessToken: accessToken
    });
    spyOn(Auth, 'currentSession').and.returnValue(Promise.resolve(session));
/*     guard.authenticationGuard().subscribe((activated) => {
      expect(activated).toBeTruthy();
      done();
    }); */
  });

  it('AuthenticationGuard should return observable of false', (done) => {
    spyOn(Auth, 'currentSession').and.returnValue(Promise.reject(null));
/*     guard.authenticationGuard().subscribe((activated) => {
      expect(activated).toBeFalsy();
      done();
    }); */
  });

  it('AuthenticationGuard when no user present', (done) => {
    spyOn(guard.router, 'navigate').and.returnValue(Promise.resolve(true));

    spyOn(Auth, 'currentSession').and.returnValue(Promise.reject('No current user'));
/*     guard.authenticationGuard().subscribe((activated) => {
      expect(activated).toBeFalsy();
      expect(guard.router.navigate).toHaveBeenCalledWith(['auth/login']);
      done();
    }); */
  });

  it('AuthenticationGuard refresh token expired and Network Error', (done) => {
    spyOn(guard.router, 'navigate').and.returnValue(Promise.resolve(true));

    spyOn(Auth, 'currentSession').and.returnValue(Promise.reject({code: 'NetworkError'}));
/*     guard.authenticationGuard().subscribe((activated) => {
      expect(activated).toBeFalsy();
      expect(guard.router.navigate).not.toHaveBeenCalledWith(['auth/login']);
      done();
    }); */
  });

  it('AuthenticationGuard refresh token expired', (done) => {
    spyOn(guard.router, 'navigate').and.returnValue(Promise.resolve(true));


    spyOn(Auth, 'currentSession').and.returnValue(Promise.reject({code: 'NotAuthorized' , message: 'Refresh Token has expired'}));
/*     guard.authenticationGuard().subscribe((activated) => {
      expect(activated).toBeFalsy();
      expect(guard.router.navigate).toHaveBeenCalledWith(['auth/login'], { state: { errorMessage: 'Session Expired'}});
      done();
    }); */
  });

  it('should not be able to activate when logged out', (done) => {
    spyOn(Auth, 'currentSession').and.returnValue(Promise.reject(null));
    const res = guard.canActivate(null, null) as Observable<boolean>;
    res.subscribe((activated) => {
      expect(activated).toBeFalsy();
      done();
    });
  });

  it('should be able to activate when logged in', (done) => {
    const idToken = new CognitoIdToken({ IdToken: 'idToken' });
    const accessToken = new CognitoAccessToken({ AccessToken: 'accessToken' });

    const session = new CognitoUserSession({
        IdToken: idToken,
        AccessToken: accessToken
    });
    spyOn(Auth, 'currentSession').and.returnValue(Promise.resolve(session));
    const res = guard.canActivate(null, null) as Observable<boolean>;
    res.subscribe((activated) => {
        expect(activated).toBeTruthy();
        done();
    });
  });
});
