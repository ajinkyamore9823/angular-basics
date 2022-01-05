import { Component, OnInit, Input, ViewEncapsulation } from '@angular/core';
import { RoleGroupAuthoritiesDTO, UserResourceService } from 'api-lib';
import { IntercomService } from '../../services/intercom.service';

let roleData =
  [
    {
      'roleId': 5001,
      'name': 'dms-admin',
      'description': 'DMS Admin with all authorities',
      'authorities': [
        {
          'authorityGroupId': 1,
          'name': 'role-management',
          'description': 'Role management priviledges',
          'totalAuthorityCount': 3,
          'totalEnabledAuthorityCount': 3,
          'authorities': [
            {
              'authorityId': 5001,
              'authorityName': 'roles:create-role',
              'description': 'Create new role with priviledges mapping',
              'enabled': true
            },
            {
              'authorityId': 5002,
              'authorityName': 'roles:update-role',
              'description': 'Change priviledges of existing role',
              'enabled': true
            },
            {
              'authorityId': 5003,
              'authorityName': 'roles:view-all-roles',
              'description': 'View all roles and their previledges',
              'enabled': true
            }
          ]
        },
        {
          'authorityGroupId': 2,
          'name': 'user-management',
          'description': 'User account management priviledges',
          'totalAuthorityCount': 7,
          'totalEnabledAuthorityCount': 7,
          'authorities': [
            {
              'authorityId': 5004,
              'authorityName': 'users:create-user',
              'description': 'Create new user with basic details',
              'enabled': true
            },
            {
              'authorityId': 5005,
              'authorityName': 'users:update-user',
              'description': 'Change existing user details',
              'enabled': true
            },
            {
              'authorityId': 5006,
              'authorityName': 'users:view-all-users',
              'description': 'View all users present in the system',
              'enabled': true
            },
            {
              'authorityId': 5007,
              'authorityName': 'users:view-user-profile',
              'description': 'View user profile in the system',
              'enabled': true
            },
            {
              'authorityId': 5008,
              'authorityName': 'users:role-mapping',
              'description': 'Change existing user role mapping',
              'enabled': true
            },
            {
              'authorityId': 5009,
              'authorityName': 'roles:view-my-roles',
              'description': 'View my role and priviledges',
              'enabled': true
            },
            {
              'authorityId': 5010,
              'authorityName': 'users:user-activation',
              'description': 'Activate/deactivate user in the system',
              'enabled': true
            }
          ]
        }]
    }
  ];
@Component({
  selector: 'lib-role-privileges-screen',
  templateUrl: './role-privileges-screen.component.html',
  styleUrls: ['./role-privileges-screen.component.scss'],
})
export class RolePrivilegesScreenComponent implements OnInit {

  constructor(private intercom: IntercomService, private userService: UserResourceService) { }
  public tabs = [];
  selectedIndex = 0;
  abc: string;
  leftTabIdx = 0;
  atStart = true;
  atEnd = false;
  roleInfo: RoleGroupAuthoritiesDTO | any;
  roleName: string;
  selectedRole: any;
  privileges: any;
  ngOnInit(): void {
    this.abc = `translateX(0px)`;
    this.intercom.setSelectedModule('roles');
    this.intercom.getISub('selectedRole').subscribe((role) => {
      this.roleName = role.displayName || role.name;
      this.selectedRole = role.name;
      if (this.selectedRole) {
        this.userService.authorityGroupsByRoleUsingGET(this.selectedRole).subscribe((userAuthorityGroups) => {
          this.roleInfo = userAuthorityGroups;
          this.tabs = [];
          userAuthorityGroups.authorities?.forEach(roleGroup => {
            this.tabs.push(roleGroup.name);
          });
          this.privileges = this.roleInfo.authorities[0]?.authorities;
        });
      }
    });
    this.intercom.publish('breadcrumb', 'Roles Management > Privileges');
  }


  selectTab(index, tabData: any) {
    this.privileges = tabData.authorities;
    this.selectedIndex = index;
    this.scrollTab(index - this.leftTabIdx - 1);
  }

  onEditClicked() {

  }

  scrollTab(x) {
    if ((this.atStart && x < 0) || (this.atEnd && x > 0)) {
      return;
    }
    this.leftTabIdx = this.leftTabIdx + x;
    this.abc = `translateX(${this.leftTabIdx * -160}px)`;
    this.atStart = this.leftTabIdx === 0;
    this.atEnd = this.leftTabIdx === this.tabs.length - 2;
  }


}
