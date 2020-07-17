import { TestBed, inject } from '@angular/core/testing';

import { LoginScreenGuard } from './login-screen.guard';
import { RouterTestingModule } from '@angular/router/testing';
import Auth from '@aws-amplify/auth';
import { CognitoUserSession, CognitoIdToken, CognitoAccessToken } from 'amazon-cognito-identity-js';

describe('LoginScreenGuard', () => {
    let guard: LoginScreenGuard;

    beforeEach(async () => {
        TestBed.configureTestingModule({
        imports: [RouterTestingModule],
        providers: [LoginScreenGuard]
        });

        guard = TestBed.get(LoginScreenGuard);
    });

    it('should inject LoginScreenGuard', inject([LoginScreenGuard], (guard: LoginScreenGuard) => {
        guard.canActivate(null, null);
        expect(guard).toBeTruthy();
    }));

    it('should return true when user not logged in', (done) => {
        spyOn(Auth, 'currentSession').and.returnValue(Promise.reject(null));
/*         guard.loginGuard().then((user) => {
          expect(user).toBeTruthy();
          done();
        }); */
    });

    it('should return false when user logged in', (done) => {
        const idToken = new CognitoIdToken({ IdToken: 'idToken' });
        const accessToken = new CognitoAccessToken({ AccessToken: 'accessToken' });
        const session = new CognitoUserSession({
            IdToken: idToken,
            AccessToken: accessToken
        });
        spyOn(Auth, 'currentSession').and.returnValue(Promise.resolve(session));
/*         guard.loginGuard().catch((user) => {
          expect(user).toBeFalsy();
          done();
        }); */
    });

    it('should return false when null user logged in', (done) => {
        spyOn(Auth, 'currentSession').and.returnValue(Promise.resolve(null));
/*         guard.loginGuard().catch((user) => {
          expect(user).toBeFalsy();
          done();
        }); */
    });
});
