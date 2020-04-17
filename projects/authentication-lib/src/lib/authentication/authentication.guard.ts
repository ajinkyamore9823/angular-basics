import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { Observable, of, from } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { AccountResourceService } from 'api-lib';
import { ErrorHandlingService, ErrorType } from 'common-lib';

@Injectable()
export class AuthenticationGuard implements CanActivate {

  constructor(public router: Router, private accountResourceService: AccountResourceService, 
              public errorHandlingService: ErrorHandlingService) { }

  /**
   * Authentications guard
   * This route guard is used to check whether user is logged in
   * before opening the screens with this route guard.
   *
   * @returns guard
   */
  authenticationGuard(): Observable<boolean> {
    // TODO: write a autentication guard active session. previous Auth of aws is used

    /*return from(Auth.currentSession().catch((error) => {
      console.log(error);
      if (error.message === 'Refresh Token has expired') {
        this.router.navigate(['auth/login'], { state: { errorMessage: 'Session Expired'}});
      } else if (error === 'No current user' || error.message === 'Malformed UTF-8 data'
                             || error.message === 'Cannot read property \'salt\' of null') {
        this.router.navigate(['auth/login']);
      }
    })).pipe(
          catchError(() => of(undefined)),
          map((user) => !!user));
  */
    return this.accountResourceService.getAccountUsingGET().pipe(map(user => true), catchError(err => {
      if (err.status === 401) {
        this.router.navigate(['auth/login'], { state: { errorMessage: 'Session Expired'}});
      } else if (err.status === 403) {
        this.errorHandlingService.errorHandling(err.status, '', null, ErrorType.ACCESS_DENIED);
      } else {
        this.router.navigate(['auth/login']);
      }
      console.log(err);
      return of(false);
    }));
  }

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | Promise<boolean> | boolean | UrlTree {
    return this.authenticationGuard();
  }

}
