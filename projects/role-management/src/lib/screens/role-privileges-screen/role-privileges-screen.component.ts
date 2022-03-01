import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { RoleGroupAuthoritiesDTO, UserResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';


@Component({
  selector: 'lib-role-privileges-screen',
  templateUrl: './role-privileges-screen.component.html',
  styleUrls: ['./role-privileges-screen.component.scss']
})
export class RolePrivilegesScreenComponent implements OnInit {
  tabs = [];
  roleInfo: any;
  roleName: string;
  selectedRole: any;
  privileges: any;
  rolesList;

  activeTab;

  listOptions = {
    sortKeys: ['name'],
    sortLabels: ['Role'],
    list: [{}],
    onSelectItem: this.onSelecttTem.bind(this)
  };

  mainContentOptions = {
    createBtn: 'Create Role',
    cancleBtn: 'Edit Role',
    tabs: ['Privileges'],
    onCreateClicked: this.onCreateClicked.bind(this),
    onEditClicked: this.onEditClicked.bind(this),
    afterTabSelected: this.afterTabSelected.bind(this),
  };

  constructor(public router: Router, private intercom: IntercomService, private userService: UserResourceService) { }


  ngOnInit(): void {
    this.activeTab = this.mainContentOptions.tabs[0];
    this.intercom.setSelectedModule('role-mgmt');
    this.userService.getAllRolesUsingGET().subscribe((roles) => { // Fetching All Rows for Sidebar
      this.listOptions = { ...this.listOptions, list: roles };
      this.rolesList = roles;
      this.intercom.selectedRole.subscribe(d => { this.selectedRole = d });
      // Checking for Previously Selected Role
      console.log('Was in; ', this.selectedRole);
      if (!this.selectedRole.roleId) { // If no value found then assign new one
        console.log('No Rp;e', this.selectedRole);
        this.selectedRole = this.rolesList[0];
      }
    });

    this.intercom.selectedRole.subscribe(selected => {
      this.selectedRole = selected;
      this.roleName = this.selectedRole.name;
      console.log('Role: ', this.roleName);
      this.userService.authorityGroupsByRoleUsingGET(this.roleName).subscribe((userAuthorityGroups) => {
        this.roleInfo = userAuthorityGroups;
        this.privileges = this.roleInfo.authorities[0]?.authorities;
        this.processOnTabs(this.roleInfo.authorities);
      });
    });

  }

  onCreateClicked() {
    this.router.navigateByUrl('/screens/role-mgmt/new-role');
  }

  onEditClicked() {
    this.router.navigateByUrl('/screens/role-mgmt/edit-role');
  }

  afterTabSelected(label) {
    this.activeTab = label;
  }

  onSelecttTem(item) {
    this.intercom.selectedRole.next(item);
  }

  processOnTabs(authoritiesList: any) {
    this.tabs = [];
    authoritiesList.forEach(roleGroup => {
      this.tabs.push(roleGroup.name);
    });
  }

  selectedTab(e) {
    try {
      this.roleInfo.authorities.map(x => {
        if (x.name === e) {
          this.privileges = x.authorities;
        }
      });
    } catch (error) {

    }
  }

}
