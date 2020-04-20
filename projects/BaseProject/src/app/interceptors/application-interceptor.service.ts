import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable, from, of, throwError } from 'rxjs';
import { map, mergeMap, catchError, timeout } from 'rxjs/operators';
import { CognitoUserSession } from 'amazon-cognito-identity-js';
import Auth from '@aws-amplify/auth';
import { environment } from '../../environments/environment';
import { ErrorHandlingService, ErrorType } from 'common-lib';
import { AuthenticationService } from 'authentication-lib';
import { Router } from '@angular/router';

@Injectable()
export class ApplicationInterceptor implements HttpInterceptor {

  constructor(private errorHandlingService: ErrorHandlingService, private authService: AuthenticationService, private router: Router) { }
  error401Count = 0;
  /*
  Application interceptor to add jwt token in aws APIs and handle error scenarios
  */
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // TODO: add meaningful intercept  to add authorisation token
    const loginUrlPart = 'profile/account/user/login';
    const forgetUrlPart = 'profile/resetpassword';
    const logoutUrlPart = 'profile/users/logoutCurrent';

    // check to see if there's internet
    if (!window.navigator.onLine) {
      // if there is no internet, throw a HttpErrorResponse error
      // since an error is thrown, the function will terminate here
      this.errorHandlingService.goToErrorPage(ErrorType.UNABLE_TO_CONNECT);
      return throwError(new HttpErrorResponse({ error: 'Internet is required.', status: 523 }));
    } else {
      const request = req.clone({
        headers: req.headers. /*  append('Content-Type', 'application/json').*/
          append('Cache-control', 'no-cache').
          append('Cache-control', 'no-store').
          append('Expires', '0').
          append('Pragma', 'no-cache')
      });
      // set authorization (id-token) in header only for urls pointing to aws domain.
      if (req.url.includes(environment.baseUrl) && !req.url.includes(loginUrlPart) && !req.url.includes(forgetUrlPart)
        && !req.url.includes(logoutUrlPart)) {

        const accessToken = this.authService.authTokens.accessToken;
        next.handle(request.clone(
          { headers: request.headers.set('Authorization', `${accessToken}`) }
        )).pipe(catchError(this.handleError(next, request)));
      } else {
        /*  allow other api-calls without appending jwt token */
        return next.handle(request);
      }
    }
    //add map or tap function and add logic of redirecting to cognito login page when refresh token is expired
    // if (!window.navigator.onLine) {
    //   // if there is no internet, throw a HttpErrorResponse error
    //   // since an error is thrown, the function will terminate here
    //   this.errorHandlingService.goToErrorPage(ErrorType.UNABLE_TO_CONNECT);
    //   return throwError(new HttpErrorResponse({ error: 'Internet is required.', status: 523 }));
    // } else {
    //   const request = req.clone({
    //   headers: req.headers. /*  append('Content-Type', 'application/json').*/
    //       append('Cache-control', 'no-cache').
    //       append('Cache-control', 'no-store').
    //       append('Expires', '0').
    //       append('Pragma', 'no-cache')
    //   });
    //   // set authorization (id-token) in header only for urls pointing to aws domain.
    //   if (req.url.includes(environment.baseUrl)) {
    //     return from(Auth.currentSession())
    //       .pipe(
    //         map((session: CognitoUserSession) => session.getIdToken().getJwtToken()),
    //         catchError(() => of(undefined)),
    //         mergeMap((token: string) =>
    //           next.handle(request.clone(
    //             { headers: request.headers.set('Authorization', `${token}`) }
    //           )).pipe(catchError((error: any) => {
    //             if (error instanceof HttpErrorResponse) {
    //               if (error.status === 403) {
    //                 this.errorHandlingService.errorHandling(error.status, '', null, ErrorType.ACCESS_DENIED);
    //               } else if (error.status === 401 || !token) {
    //                 this.authService.signOut().then(() => {
    //                   this.router.navigate(['auth/login'], { state: { errorMessage: 'Session Expired'}});
    //                   return throwError(error);
    //                 }).catch(() => {
    //                   this.router.navigate(['auth/login'], { state: { errorMessage: 'Session Expired'}});
    //                   return throwError(error);
    //                 });
    //               }
    //             }
    //             return throwError(error);
    //           }))), );
    //   } else {
    //     /*  allow other api-calls without appending jwt token */
    //     return next.handle(request);
    //   }
    // }
    return next.handle(req);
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

  error401Handler(Error401Count: number, next: HttpHandler, request: HttpRequest<any>, error: HttpErrorResponse) {
    if (Error401Count <= 1) {
      return this.authService.getAccessTokenByRefreshToken(this.authService.authTokens.refreshToken).pipe(catchError((err) => {
        this.authService.signOut().then(() => {
          this.error401Count = 0;
          this.router.navigate(['auth/login'], { state: { errorMessage: 'Session Expired'}});
        }, err => {
          console.log(err);
        });
        return throwError(err);
      }),
        mergeMap(authTokens => {
          this.authService.authTokens = authTokens;
          const accessToken = authTokens.accessToken;
          return next.handle(request.clone(
            { headers: request.headers.set('Authorization', `${accessToken}`) }
          )).pipe(catchError(this.handleError(next, request)));
        }));
    } else {
      this.authService.signOut().then(() => {
        this.error401Count = 0;
        this.router.navigate(['auth/login'], { state: { errorMessage: 'Session Expired'}});
      }, err => {
        console.log(err);
      });
      return throwError(error);
    }
  }
}