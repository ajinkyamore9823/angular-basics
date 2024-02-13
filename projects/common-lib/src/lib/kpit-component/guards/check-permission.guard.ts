import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { UserPermissionService } from '../../services/user-permission.service';

@Injectable({
  providedIn: 'root'
})
export class CheckPermissionGuard implements CanActivate {
  constructor(private userPermissionSerive:UserPermissionService){}
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
      let checkMenuGroup = this.userPermissionSerive.checkMenuGroup(state.url.split('/')[2]);
      let userAuthority = this.userPermissionSerive.checkAuthority(route.data?.requiredPermission);
    return checkMenuGroup && route.data?.requiredPermission?userAuthority:true;
  }
  
}
