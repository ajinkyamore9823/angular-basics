import { Component, OnInit, Input, ViewEncapsulation } from '@angular/core';
import { RoleGroupAuthoritiesDTO, UserResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';


@Component({
  selector: 'lib-role-privileges-screen',
  templateUrl: './role-privileges-screen.component.html',
  styleUrls: ['./role-privileges-screen.component.scss'],
})
export class RolePrivilegesScreenComponent implements OnInit {

  constructor(private intercom: IntercomService, private userService: UserResourceService) {}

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
    this.intercom.selectedRole.subscribe((role) => {
      this.roleName = role['data'].displayName || role['data'].name;
      this.selectedRole = role['data'].name
      if (this.selectedRole) {
        this.userService.authorityGroupsByRoleUsingGET(this.selectedRole).subscribe((userAuthorityGroups) => {
          this.roleInfo = userAuthorityGroups;
          this.privileges = this.roleInfo.authorities[0]?.authorities
          this.processOnTabs(this.roleInfo.authorities);
        });
      }
    });
    this.intercom.publish('breadcrumb', 'Roles Management > Privileges');
  }

  processOnTabs(authoritiesList: any) {
    this.tabs = [];
    authoritiesList.forEach(roleGroup => {
      this.tabs.push(roleGroup.name);
    });
  }

  selectedTab(e) {
    this.roleInfo.authorities.map(x => {
      if (x.name == e) {
        this.privileges = x.authorities
      }
    })
  }



}
