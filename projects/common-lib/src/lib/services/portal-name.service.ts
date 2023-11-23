import { Injectable } from '@angular/core';
import {PioneerUser} from '../kpit-component/enums/pioneer-user.enum';

export const enum PortalName {
  PioneerPortal = 'Pioneer',
  FleetPortal = 'Fleet'
}

export enum Roles {
  ACCOUNT_MANAGER = 'ACCOUNT_MANAGER',
  AFTER_SALES_MANAGER = 'AFTER_SALES_MANAGER',
  DATA_SCIENTIST = 'DATA_SCIENTIST',
  SYSTEM_ADMIN = 'SYSTEM_ADMIN',
  FLEET_MANAGER = 'FLEET_MANAGER',
  FLEET_ADMIN = 'FLEET_ADMIN',
  DRIVER = 'DRIVER',
  PRIVACY_OFFICER = 'PRIVACY_OFFICER',
}

@Injectable({
  providedIn: 'root'
})
export class PortalNameService {

  constructor() { }

  /**
   * Gets portal name
   * @returns  Current Portal Name
   */
  static getPortalName() {
    const portalName = localStorage.getItem('portalName');
    if (portalName === 'Pioneer') {
      return PortalName.PioneerPortal;
    } else if (portalName === 'Fleet') {
      return PortalName.FleetPortal;
    } else {
      return null;
    }
  }

  /**
   * Determines whether current portal is Pioneer or not
   * @returns  true if Pioneer Portal
   */
  isPioneerPortal() {
    return localStorage.getItem('portalName') === PortalName.PioneerPortal;
  }

  /**
   * Determines whether fleet portal is Fleet Portal
   * @returns  true if Fleet Portal
   */
  isFleetPortal() {
    return localStorage.getItem('portalName') === PortalName.FleetPortal;
  }

  /**
   * Gets user role name from corresponding roles
   * @param roleValue role used in Pioneer APIS
   * @returns  the role name which is visible to users
   */
  getUserRoleMappedName(roleValue: string, removeUnderScores?) {
    let roleName = '';
    if (roleValue === PioneerUser.SYSTEM_ADMIN) {
      if (this.isPioneerPortal()) {
      roleName = Roles.SYSTEM_ADMIN;
    } else if (this.isFleetPortal()) {
      roleName = Roles.FLEET_ADMIN;
    }
    } else if (roleValue === PioneerUser.ACCOUNT_MANAGER) {
      if (this.isPioneerPortal()) {
        roleName = Roles.ACCOUNT_MANAGER;
      } else if (this.isFleetPortal()) {
        roleName = Roles.FLEET_MANAGER;
      }
    } else if (roleValue === PioneerUser.DATA_SCIENTIST) {
      roleName = Roles.DATA_SCIENTIST;
    } else {
      roleName = roleValue;
    }
    return removeUnderScores ? this.removeUnderscores(roleName) : roleName;
  }

  /**
   * Removes underscores
   * @param str input string
   * @returns string with _ replaced by ' ' space
   */
  removeUnderscores(str: string) {
    if (str !== undefined && str !== null) {
      return str.replace(/_/g, ' ');
    }
    return '';
  }

}
