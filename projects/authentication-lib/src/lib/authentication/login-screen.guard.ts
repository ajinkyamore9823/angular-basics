import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { Observable } from 'rxjs';
import Auth from '@aws-amplify/auth';

@Injectable({
  providedIn: 'root'
})
export class LoginScreenGuard implements CanActivate {

  constructor(private router: Router) { }

  /**
   * Login Screen Guard
   * This route guard is used to check whether user is already logged in
   * before opening the login screen
   *
   */
  loginGuard(): Promise<boolean> {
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
    return Promise.resolve(true);
  }

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    return this.loginGuard();
  }

}
