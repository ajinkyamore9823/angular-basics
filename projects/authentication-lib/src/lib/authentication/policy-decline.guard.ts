import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { LocalStorageService } from 'common-lib';

@Injectable({
  providedIn: 'root'
})
export class PolicyDeclineGuard  {
  constructor(private localStorageService: LocalStorageService) { }
  /**
   * Route guard to open policy-decline component
   * only if policies are not accepted.
   */
  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {


    if (this.localStorageService.getItem('policySet') && this.localStorageService.getItem('policySet') === 'true') {
      return false;
    } else {
      return true;

    }
  }

}
