import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AccountResourceService, AuthorityGroupDTO, CreateRoleDTO, RoleDTO, UpdateRoleRequestDTO, UserResourceService } from 'api-lib';
import { ErrorHandlingService, ScrollabelTabsComponent } from 'common-lib';
import { RolesSelectionPopupComponent } from '../../popups/roles-selection-popup/roles-selection-popup.component';
import { IntercomService } from '../../services/intercom.service';
import * as _ from 'lodash';


@Component({
  selector: 'lib-edit-role-screen',
  templateUrl: './edit-role-screen.component.html',
  styleUrls: ['./edit-role-screen.component.scss']
})
export class EditRoleScreenComponent implements OnInit {

  public tabs = [];
  public tab = null;
  public newRoleForm: FormGroup;
  public newRoleError = false;
  public selectedRole;

  roles: RoleDTO | any;

  public privilegesOptions: any = {};

  public rolesPrivilages: any = {};
  public roleAuthorities: any = {};

  allRolesPrivilages: AuthorityGroupDTO | any;

  constructor(
    private intercom: IntercomService,
    private dialog: MatDialog,
    public errorHandlingService: ErrorHandlingService,
    private userService: UserResourceService,
    private accountService: AccountResourceService,
    private router: Router) { }

  selectedTab(e) {
    this.tab = e;
  }

  createRole() {
    console.log('object');
    let acceptedAuthorities = [];
    Object.values(this.privilegesOptions).forEach((privilegeGroup: any) => {
      const l = [];
      privilegeGroup.filter((privilege: any) => privilege.enabled).forEach(privilege => {
        l.push(privilege.authorityName);
      });

      acceptedAuthorities = acceptedAuthorities.concat(l);
    });

    // Api Request Object (~ do not know what to pass inside desceiption)
    let newRole: UpdateRoleRequestDTO | any;
    newRole = {
      authorities: acceptedAuthorities,
      description: this.selectedRole.name,
      name: this.selectedRole.name,
      roleId: this.rolesPrivilages.roleId
    };
    console.log(newRole);
    if (this.newRoleForm.value.roleInput !== null && this.newRoleForm.errors == null) {
      // Call you API here only
      console.log('New role being saved', newRole);
      this.accountService.updateRoleUsingPUT(newRole).subscribe(
        (resp) => {
          console.log('New Role Created successfully', resp);
          this.router.navigateByUrl('/screens/user-mgmt/role-privileges');
          return resp;
        },
        (err) => {
          console.log('Error: ', err);
          this.newRoleError = true;
        }
      );
    }
  }

  ngOnInit(): void {
    this.userService.getAllRolesUsingGET().subscribe((userRoles) => {
      this.roles = userRoles;
    });

    // assigning default all master role privileages
    this.accountService.getAuthorityGroupsUsingGET().subscribe((masterRoles) => {
      console.log('master roles fetched..', masterRoles);
      this.allRolesPrivilages = masterRoles;
      this.rolesPrivilages = this.allRolesPrivilages;
      this.newRoleForm = new FormGroup({
        selectedRoleInput: new FormControl(null)
      });
      this.intercom.publish('breadcrumb', 'Roles Management > Edit Privileges');
      this.intercom.setSelectedModule('roles');
      this.processOnData(this.allRolesPrivilages.authorityGroups);
      this.intercom.getISub('selectedRole').subscribe(role => {
        this.selectedRole = role;
        this.userService.authorityGroupsByRoleUsingGET(role.name).subscribe((userAuthorityGroups) => {
          console.log('Values fetched..', userAuthorityGroups);
          // this.rolesPrivilages = userAuthorityGroups;
          userAuthorityGroups.authorities.forEach(roleGroup => {
            if (roleGroup.authorities) { this.roleAuthorities[roleGroup.name] = roleGroup.authorities; }
          });
          this.privilegesOptions = _.merge(this.privilegesOptions, this.roleAuthorities)
          console.log('JSON: ', this.privilegesOptions);
          if (this.rolesPrivilages.authorities) { this.processOnData(this.rolesPrivilages.authorities); }
        });
        if (!role) {
          this.router.navigateByUrl('/screens/user-mgmt/role-privileges');
        }
      });
    });

  }

  processOnData(authoritiesList: any) {
    this.tabs = [];
    authoritiesList.forEach(roleGroup => {
      this.tabs.push(roleGroup.name);
      if (roleGroup.authorities) { this.privilegesOptions[roleGroup.name] = roleGroup.authorities; }
    });
    console.log('PrviliagesOption: ', this.privilegesOptions);
  }

  onRolesClicked() {
    const dialogRef = this.dialog.open(RolesSelectionPopupComponent, {
      data: {
        roles: this.roles
      }
    });
    dialogRef.afterClosed().subscribe(selected => {
      console.log('The dialog was closed', selected);
      if (selected) {
        this.newRoleForm.get('selectedRoleInput').setValue(selected.name);
        // call an api here according to role selected (selected.name e.g : dms-admin)
        this.userService.authorityGroupsByRoleUsingGET(selected.name).subscribe((userAuthorityGroups) => {
          console.log('Values fetched..', userAuthorityGroups);
          // this.rolesPrivilages = userAuthorityGroups;
          const l = {};
          userAuthorityGroups.authorities.forEach(roleGroup => {
            if (roleGroup.authorities) { l[roleGroup.name] = roleGroup.authorities; }
          });
          this.privilegesOptions = _.merge(this.privilegesOptions, l)
          // if (this.rolesPrivilages.authorities) { this.processOnData(this.rolesPrivilages.authorities); }
        });
        // this.rolesPrivilages = this.privilegesByDMSRole;
        // call an api here according to role selected
      }
    });
  }

}
