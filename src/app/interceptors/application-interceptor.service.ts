import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable, from, of, throwError } from 'rxjs';
import { map, mergeMap, catchError, timeout } from 'rxjs/operators';
import { CognitoUserSession } from 'amazon-cognito-identity-js';
import Auth from '@aws-amplify/auth';
import { environment } from '../../environments/environment';
import { ErrorHandlingService, ErrorType, LocalStorageService, CryptoServiceService } from 'common-lib';
import { AuthenticationService } from 'authentication-lib';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class ApplicationInterceptor implements HttpInterceptor {

  constructor(private errorHandlingService: ErrorHandlingService, private authService: AuthenticationService,
    private router: Router, private localStorageService: LocalStorageService, private cryptoService: CryptoServiceService) { }
  error401Count = 0;
  /*
  Application interceptor to add jwt token in aws APIs and handle error scenarios
  */
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const loginUrlPart = 'profile/account/user/login';
    const forgetUrlPart = 'profile/resetpassword';
    const getAllTenantPart = 'profile/tenants';
    const refreshLoginPart = 'profile/account/user/refresh-login';
    const regionsPart = 'assets/data/regions';
    const webhookEndpoint = this.cryptoService.decryptData(this.localStorageService.getItem('config')).webhookEndpoint;
    // const logoutUrlPart = 'profile/users/logoutCurrent';

    // check to see if there's internet
    if (!window.navigator.onLine) {
      // if there is no internet, throw a HttpErrorResponse error
      // since an error is thrown, the function will terminate here
      this.errorHandlingService.goToErrorPage(ErrorType.UNABLE_TO_CONNECT);
      return throwError(new HttpErrorResponse({ error: 'Internet is required.', status: 523 }));
    } else {
      let request = req.clone({});
      if (!req.url.includes('analytics-rul-test-bucket.s3.amazonaws.com')) {
        request = req.clone({
          headers: req.headers. //  append('Content-Type', 'application/json').
            append('Cache-control', 'no-cache').
            append('Cache-control', 'no-store').
            append('Expires', '0').
            append('Pragma', 'no-cache')
        });
      }

      // set authorization (id-token) in header only for urls pointing to aws domain.
      // if (req.url.includes(environment.baseUrl) && !req.url.includes(loginUrlPart) && !req.url.includes(forgetUrlPart)) {
      if (!req.url.includes(loginUrlPart) && !req.url.includes(forgetUrlPart) && !req.url.includes(webhookEndpoint) &&
        !req.url.includes(getAllTenantPart) && !req.url.includes(refreshLoginPart) && !req.url.includes(regionsPart) && !req.url.includes('analytics-rul-test-bucket.s3.amazonaws.com')) {

        const accessToken = this.authService.authTokens.accessToken;
        return next.handle(request.clone(
          { headers: request.headers.set('Authorization', `Bearer ${accessToken}`) }
        )).pipe(catchError(this.handleError(next, request)));
      } else {
        /*  allow other api-calls without appending jwt token */
        return next.handle(request);
      }
    }
  }

  handleError(next: HttpHandler, request: HttpRequest<any>) {
    return (error) => {
      if (error instanceof HttpErrorResponse) {
        if (error.status === 403) {
          this.errorHandlingService.errorHandling(error.status, '', null, ErrorType.ACCESS_DENIED);
        } else if (error.status === 401) {
          this.error401Count++;
          return this.error401Handler(this.error401Count, next, request, error);
        }
      }
      return throwError(error);
    };
  }

  error401Handler(Error401Count: number, next: HttpHandler, request: HttpRequest<any>, error: HttpErrorResponse):
    Observable<HttpEvent<any>> {
    if (Error401Count <= 5) {
      return this.authService.getAccessTokenByRefreshToken(this.authService.authTokens.refreshToken).pipe(catchError((err) => {
        this.error401Count = 0;
        this.router.navigate(['auth/login'], { state: { errorMessage: 'Session Expired' } });
        this.authService.currentAuthState = {
          isLoggedIn: false, userId: null, email: null, lastname: null,
          firstname: null, role: null, fleetOperatorId: null
        };
        this.authService.authTokens = {};
        this.localStorageService.removeItem('authTokens');
        this.localStorageService.removeItem('userData');
        this.localStorageService.removeItem('vehicleStatesCount');
        this.localStorageService.removeItem('historyStateData');
        this.localStorageService.removeItem('regionsData');
        return throwError(err);
      }),
        mergeMap(authTokens => {
          this.authService.authTokens = authTokens;
          this.localStorageService.setItem('authTokens', JSON.stringify(authTokens));
          const accessToken = authTokens.accessToken;
          return next.handle(request.clone(
            { headers: request.headers.set('Authorization', `Bearer ${accessToken}`) }
          )).pipe(catchError(this.handleError(next, request)));
        }));
    } else {
      this.error401Count = 0;
      this.router.navigate(['auth/login'], { state: { errorMessage: 'Session Expired' } });
      this.authService.currentAuthState = {
        isLoggedIn: false, userId: null, email: null, lastname: null,
        firstname: null, role: null, fleetOperatorId: null
      };
      this.authService.authTokens = {};
      this.localStorageService.removeItem('authTokens');
      this.localStorageService.removeItem('userData');
      this.localStorageService.removeItem('vehicleStatesCount');
      this.localStorageService.removeItem('historyStateData');
      this.localStorageService.removeItem('regionsData');
      return throwError(error);
    }
  }
}