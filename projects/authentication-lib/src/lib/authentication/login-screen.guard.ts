import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthenticationService } from '../authentication/authentication.service';

@Injectable({
  providedIn: 'root'
})
export class LoginScreenGuard implements CanActivate {

  constructor(private router: Router, private authService: AuthenticationService) { }

  /**
   * Login Screen Guard
   * This route guard is used to check whether user is already logged in
   * before opening the login screen
   *
   */
  loginGuard(): boolean {
    // After SSO login redirect: Set access and refresh token details for SSO login
    if(this.authService.isSSOLoggedIn()) {
      this.authService.setSSOTokens();
    }
    // TODO: use current backend to check whether session is active or not and do the same
    // return new Promise<boolean>((resolve, reject) => {
    //   Auth.currentSession().then(user => {
    //     if (user) {
    //       this.router.navigate(['']);
    //     }
    //     reject(false);
    //   }).catch(() => {
    //     resolve(true);
    //   });
    // });
    return !this.authService.currentAuthState.isLoggedIn || !this.authService.isSSOLoggedIn();
  }

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    return this.loginGuard();
  }

}
