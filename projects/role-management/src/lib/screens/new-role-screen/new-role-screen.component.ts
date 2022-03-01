import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AccountResourceService, AuthorityGroupDTO, CreateRoleDTO, RoleDTO, UserResourceService } from 'api-lib';
import { ErrorHandlingService, IntercomService } from 'common-lib';
import * as _ from 'lodash';
import { RolesSelectionPopupComponent } from '../../components/roles-selection-popup/roles-selection-popup.component';

@Component({
  selector: 'lib-new-role-screen',
  templateUrl: './new-role-screen.component.html',
  styleUrls: ['./new-role-screen.component.scss']
})
export class NewRoleScreenComponent implements OnInit {
  public tabs = [];
  public tab = null;
  public newRoleForm: FormGroup;
  public newRoleError = false;

  roles: RoleDTO[] | any;

  public privilegesOptions: any = {};
  public rolesPrivilages: any = {};
  // AccountResourceService.getAuthorityGroupsUsingGET
  allRolesPrivilages: AuthorityGroupDTO | any;

  contentOptions = {
    createBtn: 'Create Role',
    cancleBtn: 'Cancle',
    tab: ['New Role'],
    onCreateClicked: this.createRole.bind(this),
    onCancleClicked: this.cancleClicked.bind(this)
  };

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

  cancleClicked() {
    this.router.navigateByUrl('/screens/role-mgmt/role-privileges');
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
    let newRole: CreateRoleDTO | any;
    newRole = {
      authorities: acceptedAuthorities,
      description: this.newRoleForm.value.roleInput,
      name: this.newRoleForm.value.roleInput
    };
    if (this.newRoleForm.value.roleInput !== null && this.newRoleForm.errors == null) {
      console.log('New role being saved', newRole);
      this.accountService.createNewRoleUsingPOST(newRole).subscribe(
        (resp) => {
          console.log('New Role Created successfully', resp);
          this.intercom.selectedRole.next(resp);
          this.router.navigateByUrl('/screens/role-mgmt/role-privileges');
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

    this.newRoleForm = new FormGroup({
      roleInput: new FormControl(null, [Validators.required, Validators.maxLength(50), Validators.minLength(3)]),
      selectedRoleInput: new FormControl(null)
    });

    // assigning default all master role privileages
    this.intercom.setSelectedModule('role-mgmt');
    this.accountService.getAuthorityGroupsUsingGET().subscribe((masterRoles) => {
      this.allRolesPrivilages = masterRoles;
      this.rolesPrivilages = this.allRolesPrivilages;
      this.intercom.publish('breadcrumb', 'Roles Management > New Role');
      this.processOnData(this.allRolesPrivilages.authorityGroups);
    });

  }

  processOnData(authoritiesList: any) {
    this.tabs = [];
    authoritiesList.forEach(roleGroup => {
      this.tabs.push(roleGroup.name);
      this.privilegesOptions[roleGroup.name] = roleGroup.authorities;
    });
    this.tab = this.tabs[0];
  }

  onRolesClicked() {
    const dialogRef = this.dialog.open(RolesSelectionPopupComponent, {
      data: {
        roles: this.roles
      }
    });
    dialogRef.afterClosed().subscribe(selected => {
      if (selected) {
        this.newRoleForm.get('selectedRoleInput').setValue(selected.name);
        this.userService.authorityGroupsByRoleUsingGET(selected.name).subscribe((userAuthorityGroups) => {
          const l = {};
          userAuthorityGroups.authorities.forEach(roleGroup => {
            if (roleGroup.authorities) { l[roleGroup.name] = roleGroup.authorities; }
          });
          this.privilegesOptions = _.merge(this.privilegesOptions, l);
        });
      }
    });
  }

}
