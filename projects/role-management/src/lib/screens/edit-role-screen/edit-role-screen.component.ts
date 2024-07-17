import { Component, OnDestroy, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AccountResourceService, AuthorityGroupDTO, CreateRoleDTO, RoleDTO, UpdateRoleRequestDTO, UserResourceService } from 'api-lib';
import { ErrorHandlingService, IntercomService, TOASTER_TYPES, UserAuthority } from 'common-lib';
import { Subscription } from 'rxjs';
import * as _ from 'lodash';
import { RolesSelectionPopupComponent } from '../../components/roles-selection-popup/roles-selection-popup.component';

@Component({
  selector: 'lib-edit-role-screen',
  templateUrl: './edit-role-screen.component.html',
  styleUrls: ['./edit-role-screen.component.scss']
})
export class EditRoleScreenComponent implements OnInit, OnDestroy {
  public tabs = [];
  public tab = null;
  public newRoleForm: UntypedFormGroup;
  public newRoleError = false;
  public roleAlreadyExistError = false;
  public selectedRole: any = {};
  public roleSubscription: Subscription;
  public roleAuthorities: any = {};
  public roleValue;
  dashboardListScreens = [];
  selectedDashboard;

  roles: RoleDTO | any;

  public privilegesOptions: any = {};

  public rolesPrivilages: any = {};

  allRolesPrivilages: AuthorityGroupDTO | any;

  selectedCustomerSubscription: Subscription;
  selectedCustomerId;

  contentOptions = {
    createBtn: 'Save',
    cancleBtn: 'Cancel',
    tab: ['Edit Role'],
    onCreateClicked: this.createRole.bind(this),
    onCancleClicked: this.cancleClicked.bind(this),
    permissions: [UserAuthority.ROLE.UPDATE_ROLE, UserAuthority.ROLE.UPDATE_ROLE],
    cancelBtnMinWidth:'150px',
    createBtnMinWidth:'150px'
  };

  cancleClicked() {
    this.router.navigateByUrl('/screens/role-mgmt/role-privileges');
  }


  constructor(
    private intercom: IntercomService,
    private dialog: MatDialog,
    public errorHandlingService: ErrorHandlingService,
    private userService: UserResourceService,
    private accountService: AccountResourceService,
    private router: Router) {

    this.newRoleForm = new UntypedFormGroup({
      roleInput: new UntypedFormControl(null, [Validators.required, Validators.pattern(new RegExp(/^\S(.*\S)?$/)), Validators.maxLength(50), Validators.minLength(3)]),
      selectedDashboardForm: new UntypedFormControl(null, Validators.required),
      selectedRoleInput: new UntypedFormControl(null)
    });

  }

  selectedTab(e) {
    this.tab = e;
  }

  validate() {
    if (!this.newRoleForm.valid) {
      this.newRoleForm.markAllAsTouched();
      return false
    }
    return true;
  }

   /*
    // jscpd:ignore-start
  */
  createRole() {

    if (!this.validate()) {
      this.intercom.showToaster('Please fill missing details', `Please fill all required information `, TOASTER_TYPES.ERROR);
      return;
    }

    let acceptedAuthorities = [];
    Object.values(this.privilegesOptions).forEach((privilegeGroup: any) => {
      const l = [];
      privilegeGroup.filter((privilege: any) => privilege.enabled).forEach(privilege => {
        l.push(privilege.authorityName);
      });
      acceptedAuthorities = acceptedAuthorities.concat(l);
    });

    if (acceptedAuthorities.length == 0) {
      this.intercom.showToaster("Error in role update", "No permission selected for updating a role.", TOASTER_TYPES.ERROR);
      return false;
    }
    // Api Request Object (~ do not know what to pass inside desceiption)
    let newRole: UpdateRoleRequestDTO | any;
    newRole = {
      authorities: acceptedAuthorities,
      description: this.newRoleForm.controls['roleInput'].value,
      name: this.newRoleForm.controls['roleInput'].value,
      roleId: this.selectedRole.id,
      dashboardId: this.newRoleForm.controls['selectedDashboardForm'].value.id
    };
    if (this.newRoleForm.value.roleInput !== null && this.newRoleForm.errors == null) {
      this.accountService.updateRoleUsingPUT(newRole).subscribe(
        (resp) => {
          this.intercom.showToaster('Role updated', 'Role has been updated', TOASTER_TYPES.SUCCESS);
          this.intercom.setPersist('selectedRole', resp);
          this.intercom.showToaster('Success', 'Role updated successfully !', TOASTER_TYPES.SUCCESS);
          this.router.navigateByUrl('/screens/role-mgmt/role-privileges');
          console.log('Edited: ', resp);

          return resp;
        },
        (err) => {
          let title = 'Failed to update role.';
          let desc = 'There is an error while updating role, please try again later.';
          if (err.status === 403) {
            title = "Access Denied"
            desc = "Your current role doesn’t have permission to perform the respective action please contact the administrator"
          }
          else if (err.status === 409) {
            title = "Role Name Already Exists"
            desc = "Current Role Name Already Exists"
          }
          this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
          this.newRoleError = true;
          this.roleAlreadyExistError = true;
        }
      );
    }
  }
   /*
    // jscpd:ignore-end
  */

  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }

  ngOnInit(): void {
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data?.customerId

      if (this.selectedCustomerId) {

        this.selectedRole = this.intercom.getPersist('selectedRole');
        this.newRoleForm.controls['roleInput'].setValue(this.selectedRole.name)
        if (!this.selectedRole.name) {
          this.router.navigateByUrl('/screens/role-mgmt/role-privileges');
        }


        this.userService.getAllRolesUsingGET(this.selectedCustomerId).subscribe((userRoles) => {
          this.roles = userRoles;
        });

        this.userService.getDashboardNameUsingGET().subscribe(res => {
          this.dashboardListScreens = res;
          this.setRolesDashboardData();
          console.log('--------------------->', res);
        });
      }

    });


    this.accountService.getAuthorityGroupsUsingGET().subscribe((masterRoles) => {
      this.allRolesPrivilages = masterRoles;
      this.rolesPrivilages = this.allRolesPrivilages;

      this.intercom.setSelectedModule('role-mgmt');
      this.processOnData(this.allRolesPrivilages.authorityGroups);

      this.userService.authorityGroupsByRoleUsingGET(this.selectedRole.name).subscribe((userAuthorityGroups) => {
        userAuthorityGroups.authorities.forEach(roleGroup => {
          if (roleGroup.authorities) {
            this.roleAuthorities[roleGroup.name] = roleGroup.authorities;
          }
        });
        this.privilegesOptions = this.merge(this.privilegesOptions, this.roleAuthorities);
        if (this.rolesPrivilages.authorities) {
          this.processOnData(this.rolesPrivilages.authorities);
        }
      });
    });
  }

  setRolesDashboardData() {
    if (this.selectedRole?.dashbaordId) {
      this.selectedDashboard = this.dashboardListScreens.filter(ele => ele.id === this.selectedRole.dashbaordId)[0];
      this.newRoleForm.controls['selectedDashboardForm'].setValue(this.selectedDashboard);
    }
  }

  merge(privilegesOptions, roleAuthorities) {
    this.allRolesPrivilages.authorityGroups?.forEach(roleGroup => {
      roleAuthorities[roleGroup.name]?.forEach((eachAuthority) => {
        privilegesOptions[roleGroup.name]?.forEach(data => {
          if (eachAuthority?.authorityId == data?.authorityId) {
            data.enabled = eachAuthority.enabled;
          }
        })
      })
    })
    return this.privilegesOptions;
  }

  /*
    // jscpd:ignore-start
  */
  processOnData(authoritiesList: any) {
    this.tabs = [];
    authoritiesList.forEach(roleGroup => {
      this.tabs.push(roleGroup.name);
      if (roleGroup.authorities) {
        this.privilegesOptions[roleGroup.name] = roleGroup.authorities;
      }
    });
    this.tab = this.tabs[0];
  }

  onRolesClicked() {
    const dialogRef = this.dialog.open(RolesSelectionPopupComponent, {
      data: {
        roles: this.roles,
        selectedRole: this.selectedRole
      }
    });
    dialogRef.afterClosed().subscribe(selectedRole => {
      if (selectedRole) {
        // this.selectedRole = selectedRole;
        this.newRoleForm.get('selectedRoleInput').setValue(selectedRole.name);
        // this.setRolesDashboardData();
        this.userService.authorityGroupsByRoleUsingGET(selectedRole.name).subscribe((userAuthorityGroups) => {
          const l = {};
          userAuthorityGroups.authorities.forEach(roleGroup => {
            if (roleGroup.authorities) { l[roleGroup.name] = roleGroup.authorities; }
          });
          this.privilegesOptions = _.merge(this.privilegesOptions, l);
        });
      }
    });
  }
/*
    // jscpd:ignore-end
  */
  onDashboardSelect(e) {
    console.log(e);
    this.selectedDashboard = e.value;
  }
}
