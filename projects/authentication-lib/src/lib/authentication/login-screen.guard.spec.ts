import { TestBed, inject } from '@angular/core/testing';

import { LoginScreenGuard } from './login-screen.guard';
import { RouterTestingModule } from '@angular/router/testing';
import Auth from '@aws-amplify/auth';
import { CognitoUserSession, CognitoIdToken, CognitoAccessToken } from 'amazon-cognito-identity-js';
import { AuthenticationService } from './authentication.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { AccountResourceService, UserResourceService } from 'api-lib';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CommonLibModule, IntercomService } from 'common-lib/common-lib';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Keycloak } from 'keycloak-angular/lib/core/services/keycloak.service';

describe('LoginScreenGuard', () => {
    let guard: LoginScreenGuard;

    beforeEach(async () => {
        TestBed.configureTestingModule({
            declarations :[],
        imports: [ReactiveFormsModule,
            BrowserModule,
            RouterTestingModule,
            MatDialogModule,
            MatProgressSpinnerModule,
            BrowserAnimationsModule,
            HttpClientTestingModule,],
        providers: [ AuthenticationService , AccountResourceService , UserResourceService]
        });

        guard = TestBed.get(LoginScreenGuard);
    });

    // it('should inject LoginScreenGuard', inject([LoginScreenGuard], (guard: LoginScreenGuard) => {
    //     guard.canActivate(null, null);
    //     expect(guard).toBeTruthy();
    // }));

//     it('should return true when user not logged in', () => {
//         spyOn(Auth, 'currentSession').and.returnValue(Promise.reject(null));
// /*         guard.loginGuard().then((user) => {
//           expect(user).toBeTruthy();
//           done();
//         }); */
//     });

//     it('should return false when user logged in', () => {
//         const idToken = new CognitoIdToken({ IdToken: 'idToken' });
//         const accessToken = new CognitoAccessToken({ AccessToken: 'accessToken' });
//         const session = new CognitoUserSession({
//             IdToken: idToken,
//             AccessToken: accessToken
//         });
//         spyOn(Auth, 'currentSession').and.returnValue(Promise.resolve(session));
// /*         guard.loginGuard().catch((user) => {
//           expect(user).toBeFalsy();
//           done();
//         }); */
//     });

//     it('should return false when null user logged in', () => {
//         spyOn(Auth, 'currentSession').and.returnValue(Promise.resolve(null));
// /*         guard.loginGuard().catch((user) => {
//           expect(user).toBeFalsy();
//           done();
//         }); */
//     });
});
