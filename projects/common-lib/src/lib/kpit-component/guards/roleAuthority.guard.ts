import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot } from '@angular/router';

@Injectable({
  providedIn: "root",
})

export class roleAuthorityGuard implements CanActivate {

  constructor(private router: Router) { }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {

    const allowedDashboardUrl = localStorage.getItem('dashboardUrl');

    if (!allowedDashboardUrl) {
      this.router.navigate(['auth/login']).then(() => {
        localStorage.clear();
        window.location.reload();
      });
    }

    if (allowedDashboardUrl === state.url) {
      return true;
    } else {
      return false;
    }
  }


}