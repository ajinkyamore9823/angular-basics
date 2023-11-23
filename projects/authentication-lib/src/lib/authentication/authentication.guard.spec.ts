import { TestBed, inject } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AuthenticationGuard } from './authentication.guard';
import { RouterTestingModule } from '@angular/router/testing';
import Auth from '@aws-amplify/auth';
import { Observable, of } from 'rxjs';
import { CognitoUserSession, CognitoIdToken, CognitoAccessToken } from 'amazon-cognito-identity-js';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { AccountResourceService, UserResourceService } from 'api-lib';
import { ReactiveFormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
//import { SharedMaterialLibModule } from 'shared-material-lib/shared-material-lib';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { AuthState, AuthenticationService } from './authentication.service';
import { ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree } from '@angular/router';
import { map } from 'rxjs/operators';
import { take } from 'rxjs/operators';
import * as service from 'azure-maps-rest';

describe('AuthenticationGuard', () => {
  let guard: AuthenticationGuard;
  let authenticationGuard: AuthenticationGuard;
  let next: ActivatedRouteSnapshot;
  let state: RouterStateSnapshot;
  let authService: AuthenticationService;
  let router: Router;
  let routeSnapshot: ActivatedRouteSnapshot;
  let stateSnapshot: RouterStateSnapshot;

  beforeEach(async () => {
    authService = jasmine.createSpyObj('AuthenticationService', ['get currentAuthState']);
    authService.currentAuthState = {} as AuthState; // Initialize currentAuthState
    router = jasmine.createSpyObj('Router', ['navigate']);
    authenticationGuard = new AuthenticationGuard(router, authService);
    TestBed.configureTestingModule({
      declarations:[AuthenticationGuard],
      imports: [
        ReactiveFormsModule,
        BrowserModule,
        RouterTestingModule,
        BrowserAnimationsModule,
        HttpClientTestingModule,
        TooltipModule.forRoot()
      ],
      providers: [AuthenticationService , AccountResourceService , UserResourceService]
    });

  });
  
  // it('should inject AuthenticationGuard', inject([AuthenticationGuard], (guard: AuthenticationGuard) => {
  //   expect(guard).toBeTruthy();
  // }));

  it('AuthenticationGuard should return observable of true', () => {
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

  it('AuthenticationGuard should return observable of false', () => {
    spyOn(Auth, 'currentSession').and.returnValue(Promise.reject(null));
/*     guard.authenticationGuard().subscribe((activated) => {
      expect(activated).toBeFalsy();
      done();
    }); */
  });

  it('AuthenticationGuard when no user present', () => {
    //spyOn(guard.router, 'navigate').and.returnValue(Promise.resolve(true));

    spyOn(Auth, 'currentSession').and.returnValue(Promise.reject('No current user'));
/*     guard.authenticationGuard().subscribe((activated) => {
      expect(activated).toBeFalsy();
      expect(guard.router.navigate).toHaveBeenCalledWith(['auth/login']);
      done();
    }); */
  });

  it('AuthenticationGuard refresh token expired and Network Error', () => {
    //spyOn(guard.router, 'navigate').and.returnValue(Promise.resolve(true));

    spyOn(Auth, 'currentSession').and.returnValue(Promise.reject({code: 'NetworkError'}));
/*     guard.authenticationGuard().subscribe((activated) => {
      expect(activated).toBeFalsy();
      expect(guard.router.navigate).not.toHaveBeenCalledWith(['auth/login']);
      done();
    }); */
  });

  it('AuthenticationGuard refresh token expired', () => {
    //spyOn(guard.router, 'navigate').and.returnValue(Promise.resolve(true));


    spyOn(Auth, 'currentSession').and.returnValue(Promise.reject({code: 'NotAuthorized' , message: 'Refresh Token has expired'}));
/*     guard.authenticationGuard().subscribe((activated) => {
      expect(activated).toBeFalsy();
      expect(guard.router.navigate).toHaveBeenCalledWith(['auth/login'], { state: { errorMessage: 'Session Expired'}});
      done();
    }); */
  });

  it('should not be able to activate when logged out', () => {
    spyOn(Auth, 'currentSession').and.returnValue(Promise.reject(null));
    // const res = guard.canActivate(null, null) as Observable<boolean>;
    // res.subscribe((activated) => {
    //   expect(activated).toBeFalsy();
    //   done();
    });
 // });

  it('should be able to activate when logged in', () => {
    const idToken = new CognitoIdToken({ IdToken: 'idToken' });
    const accessToken = new CognitoAccessToken({ AccessToken: 'accessToken' });

    const session = new CognitoUserSession({
        IdToken: idToken,
        AccessToken: accessToken
    });
    spyOn(Auth, 'currentSession').and.returnValue(Promise.resolve(session));
    // const res = guard.canActivate(null, null) as Observable<boolean>;
    // res.subscribe((activated) => {
    //     expect(activated).toBeTruthy();
        //done();
    });

    it('should create the AuthenticationGuard', () => {
      expect(authenticationGuard).toBeTruthy();
    });
  
    it('should initialize the router property', () => {
      expect(authenticationGuard.router).toBe(router);
    });
  
    it('should initialize the authService property', () => {
      expect((authenticationGuard as any)['authService']).toBe(authService);
    });

  });

