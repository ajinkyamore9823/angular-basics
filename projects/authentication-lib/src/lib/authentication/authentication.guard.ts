import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { ErrorHandlingService } from 'common-lib';
import { AuthenticationService } from '../authentication/authentication.service';

@Injectable({ providedIn: 'root' })
export class AuthenticationGuard implements CanActivate {

  constructor(public router: Router, private authService: AuthenticationService) { }

  /**
   * Authentications guard
   * This route guard is used to check whether user is logged in
   * before opening the screens with this route guard.
   *
   * @returns guard
   */
  authenticationGuard(): boolean {
    if (!this.authService.currentAuthState.isLoggedIn) {
      this.router.navigate(['auth/login']).then(() => {
        window.location.reload();
      });
    }
    return this.authService.currentAuthState.isLoggedIn;
  }

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | Promise<boolean> | boolean | UrlTree {
    return this.authenticationGuard();
  }

}
