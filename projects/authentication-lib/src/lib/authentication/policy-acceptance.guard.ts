import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { LocalStorageService } from 'common-lib';

@Injectable({
  providedIn: 'root'
})
export class PolicyAcceptanceGuard implements CanActivate {
  constructor(private localStorageService: LocalStorageService, private router: Router) { }


  /**
   * PolicyAcceptanceGuard
   * This route guard is used to check whether user has accepted the EULA and Cookie policies
   * before opening any screen
   */
   /*
    // jscpd:ignore-start
  */
  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {


    if (this.localStorageService.getItem('policySet') && this.localStorageService.getItem('policySet') === 'true') {
      return true;
    } else {
     return this.router.parseUrl('screens/policy-acceptance');

    }
  }
  /*
      // jscpd:ignore-end
  */
  }
