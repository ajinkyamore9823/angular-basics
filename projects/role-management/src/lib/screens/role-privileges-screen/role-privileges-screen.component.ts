import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { RoleGroupAuthoritiesDTO, UserResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { COMPONENT_STATE } from 'common-lib';


@Component({
  selector: 'lib-role-privileges-screen',
  templateUrl: './role-privileges-screen.component.html',
  styleUrls: ['./role-privileges-screen.component.scss']
})
export class RolePrivilegesScreenComponent implements OnInit, OnDestroy {
  tabs = [];
  roleInfo: any;
  roleName: string;
  selectedRole: any;
  privileges: any;
  rolesList;
  sl;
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
    this.intercom.setComponentState('lib-customer-selection-dropdown', COMPONENT_STATE.SHOW);
    this.activeTab = this.mainContentOptions.tabs[0];
    this.intercom.setSelectedModule('role-mgmt');
    const prevRoleSelected = this.intercom.selectedRole.getValue();
    this.sl = this.intercom.selectedRole.subscribe(selected => {
      this.selectedRole = selected;
      this.roleName = this.selectedRole.name;
      console.log('Role: ', selected);
      if (this.roleName) {
        this.userService.authorityGroupsByRoleUsingGET(this.roleName).subscribe((userAuthorityGroups) => {
          this.roleInfo = userAuthorityGroups;
          this.privileges = this.roleInfo.authorities[0]?.authorities;
          this.processOnTabs(this.roleInfo.authorities);
        });
      }
    });
    this.userService.getAllRolesUsingGET().subscribe((roles) => { // Fetching All Rows for Sidebar
      this.listOptions = { ...this.listOptions, list: roles };
      this.rolesList = roles;
    });
    if (prevRoleSelected.name) {
      console.log("PREV: ",prevRoleSelected);
      this.onSelecttTem(prevRoleSelected);
    }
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

  ngOnDestroy(){
    this.sl.unsubscribe()
  }

}
