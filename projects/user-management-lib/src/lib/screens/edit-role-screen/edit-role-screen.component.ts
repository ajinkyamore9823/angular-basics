import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AccountResourceService, AuthorityGroupDTO, RoleDTO, UpdateRoleRequestDTO, UserResourceService } from 'api-lib';
import { ErrorHandlingService, IntercomService } from 'common-lib';
import { RolesSelectionPopupComponent } from '../../popups/roles-selection-popup/roles-selection-popup.component';
import * as _ from 'lodash';
import { Subscription } from 'rxjs';


@Component({
  selector: 'lib-edit-role-screen',
  templateUrl: './edit-role-screen.component.html',
  styleUrls: ['./edit-role-screen.component.scss']
})
export class EditRoleScreenComponent implements OnInit, OnDestroy {

  public tabs = [];
  public tab = null;
  public newRoleForm: FormGroup;
  public newRoleError = false;
  public selectedRole;

  public roles: RoleDTO | any;
  public privilegesOptions: any = {};
  public rolesPrivilages: any = {};
  public roleAuthorities: any = {};

  public allRolesPrivilages: AuthorityGroupDTO | any;
  public roleSubscription: Subscription;

  constructor(
    private intercom: IntercomService,
    private dialog: MatDialog,
    public errorHandlingService: ErrorHandlingService,
    private userService: UserResourceService,
    private accountService: AccountResourceService,
    private router: Router
  ) { }

  selectedTab(e) {
    this.tab = e;
    console.log(this.privilegesOptions[this.tab], this.tab)
  }

  createRole() {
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
      roleId: this.selectedRole.id
    };
    console.log("Selected ID: ", this.selectedRole);
    console.log("Edit Role: ", newRole);
    if (this.newRoleForm.value.roleInput !== null && this.newRoleForm.errors == null) {
      this.accountService.updateRoleUsingPUT(newRole).subscribe(
        (resp) => {
          this.intercom.selectedRole.next({ ...this.selectedRole, refresh: true });
          this.router.navigateByUrl('/screens/user-mgmt/role-privileges');
          return resp;
        },
        (err) => {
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
      this.allRolesPrivilages = masterRoles;
      this.rolesPrivilages = this.allRolesPrivilages;
      this.newRoleForm = new FormGroup({
        selectedRoleInput: new FormControl(null)
      });
      this.intercom.setBreadcrumb('Roles Management > Edit Privileges');
      this.intercom.setSelectedModule('roles');
      this.processOnData(this.allRolesPrivilages.authorityGroups);
      this.roleSubscription = this.intercom.selectedRole.subscribe(
        (role) => {
          console.log("role ", role['data'].name, role['data']);
          if (!role['data'].name) {
            this.router.navigateByUrl('/screens/user-mgmt/role-privileges?somethin-not-working');
          }
          this.selectedRole = role['data'];
          this.userService.authorityGroupsByRoleUsingGET(role['data'].name).subscribe((userAuthorityGroups) => {
            userAuthorityGroups.authorities.forEach(roleGroup => {
              if (roleGroup.authorities) { this.roleAuthorities[roleGroup.name] = roleGroup.authorities; }
            });
            this.privilegesOptions = _.merge(this.privilegesOptions, this.roleAuthorities)
            if (this.rolesPrivilages.authorities) { this.processOnData(this.rolesPrivilages.authorities); }
          });
        },
        (error) => {
          this.router.navigateByUrl('/screens/user-mgmt/role-privileges');
        }
      );
    });
  }

  ngOnDestroy() {
    this.roleSubscription.unsubscribe();
  }

  processOnData(authoritiesList: any) {
    this.tabs = [];
    authoritiesList.forEach(roleGroup => {
      this.tabs.push(roleGroup.name);
      if (roleGroup.authorities) { this.privilegesOptions[roleGroup.name] = roleGroup.authorities; }
    });
  }

  onRolesClicked() {
    const dialogRef = this.dialog.open(RolesSelectionPopupComponent, {
      data: { roles: this.roles }
    });
    dialogRef.afterClosed().subscribe(selected => {
      console.log("Slected: ", selected);
      if (selected) {
        this.newRoleForm.get('selectedRoleInput').setValue(selected.name);
        // call an api here according to role selected (selected.name e.g : dms-admin)
        this.userService.authorityGroupsByRoleUsingGET(selected.name).subscribe((userAuthorityGroups) => {
          const l = {};
          userAuthorityGroups.authorities.forEach(roleGroup => {
            if (roleGroup.authorities) { l[roleGroup.name] = roleGroup.authorities; }
          });
          this.privilegesOptions = _.merge(this.privilegesOptions, l)
        });
        // this.rolesPrivilages = this.privilegesByDMSRole;
        // call an api here according to role selected
      }
    });
  }

}
