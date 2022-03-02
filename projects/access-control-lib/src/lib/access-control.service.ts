import { Injectable } from '@angular/core';
import { NgxPermissionsService, NgxRolesService } from 'ngx-permissions';
import { HttpClient } from '@angular/common/http';
import { ScreenAccess } from './access-config';
import { Roles, PortalNameService, PortalName } from 'common-lib';
import { AuthenticationService } from '../authentication/authentication.service';

@Injectable({
  providedIn: 'root'
})
export class AccessControlService {

  constructor(private http: HttpClient,
              private permissionsService: NgxPermissionsService, private roleService: NgxRolesService,
              private portalNameService: PortalNameService, private authenticationService: AuthenticationService) { 
      this.configureAccessControl();
  }

  /**
   * Local variables of Access control service
   */
  static accessData: any = {};
  private userRole = '';
  private userId = null;


  /**
   * Roles access for screen
   * @param screen route path for screens
   * @returns access for screen
   */
  static rolesAccessForScreen(screen: string): string[] {
    if (ScreenAccess[screen]) {
      return ScreenAccess[screen].routesAccess;
    } else {
      return [];
    }
  }

  /**
   * Roles access for feature
   * @param screen route path for screen
   * @param feature route path for feature
   * @returns access for sub screen
   */
  static rolesAccessForFeature(screen: string, feature: string): string[] {
    for (const element of ScreenAccess[screen].featurePermissions) {
      if (Object.keys(element)[0] === feature) {
        return element[Object.keys(element)[0]];
      }
    }
    return [];
  }

  /**
   * Filters features for given role
   * @param role role of logged un user
   * @returns features for given role
   */
  filterFeaturesForGivenRole(role): (string)[] {
    const featureArray = [];
    for (const key in ScreenAccess) {
      if (ScreenAccess.hasOwnProperty(key)) {
        ScreenAccess[key].featurePermissions.forEach(element => {
          const features = Object.keys(element);
          if (features.length > 0) {
            const feature = features[0];
            if (element[feature].some(e => e === role)) {
              // Features allowed to access as per role of logged in user
              featureArray.push(feature);
            }
          }
        });
      }
    }
    return featureArray;
  }

  /**
   * Activates route access as per permission of access control
   */
  activateRouteAccess() {
    this.permissionsService.addPermission(this.filterFeaturesForGivenRole(this.userRole));
    this.roleService.addRole(this.userRole, () => {
      return true;
    });
  }



  /**
   * Configures access control List
   * @param role role of logged un user
   */
  configureAccessControl() {
    this.authenticationService.authState.subscribe((currentAuthState) => {
      if (currentAuthState.role) {
        this.userRole = this.portalNameService.getUserRoleMappedName(currentAuthState.role, false);
        this.userId = currentAuthState.userId;
        this.activateRouteAccess();
      } else {
        this.roleService.flushRoles();
        this.permissionsService.flushPermissions();
      }
    });
  }

  /**
   * Fetches edit user permission
   * @param userRole userRole as per screen
   * @returns edit user permissions
   */
  fetchEditUserPermission(userRole): string[] {
    const role = this.portalNameService.getUserRoleMappedName(userRole, false);
    switch (role) {
      case Roles.SYSTEM_ADMIN:
        return ['editSystemAdmin'];
      case Roles.ACCOUNT_MANAGER:
        return ['editAccountManager'];
      case Roles.DATA_SCIENTIST:
        return ['editDataScientist'];
      case Roles.DRIVER:
        return ['editDriver'];
      case Roles.AFTER_SALES_MANAGER:
        return ['editAfterSalesManager'];
      case Roles.FLEET_ADMIN:
        return ['editFleetAdmin'];
      case Roles.FLEET_MANAGER:
        return ['editFleetManager'];
      default:
        return [];
    }
  }

  /**
   * Fetches delete user permission
   * @param userRole userRole as per screen
   * @returns delete user permissions
   */
  fetchDeleteUserPermission(userRole, userId): string[] {
    if (this.userId === userId) {
      return ['selfDelete'];
    }
    const role = this.portalNameService.getUserRoleMappedName(userRole, false);
    switch (role) {
      case Roles.SYSTEM_ADMIN:
        return ['deleteSystemAdmin'];
      case Roles.ACCOUNT_MANAGER:
        return ['deleteAccountManager'];
      case Roles.DATA_SCIENTIST:
        return ['deleteDataScientist'];
      case Roles.DRIVER:
        return ['deleteDriver'];
      case Roles.AFTER_SALES_MANAGER:
        return ['deleteAfterSalesManager'];
      case Roles.FLEET_ADMIN:
        return ['deleteFleetAdmin'];
      case Roles.FLEET_MANAGER:
        return ['deleteFleetManager'];
      default:
        return [];
    }
  }

  /**
   * Checks permission for component in .ts files
   * @param permission permission in string format
   * @returns  permission is applicable or not
   */
  checkPermissionForComponent(permission: string) {
    const permissionList = Object.keys(this.permissionsService.getPermissions());
    if (permissionList.some(e => e === permission)) {
      // Features allowed to access as per role of logged in user
      return true;
    }
    return false;
  }
}
