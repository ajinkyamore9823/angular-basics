import { Component, OnDestroy, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AccountResourceService, AuthorityGroupDTO, CreateRoleDTO, RoleDTO, UserResourceService } from 'api-lib';
import { ErrorHandlingService, IntercomService, MenuService, TOASTER_TYPES, UserAuthority } from 'common-lib';
import * as _ from 'lodash';
import { RolesSelectionPopupComponent } from '../../components/roles-selection-popup/roles-selection-popup.component';
import { Subscription } from "rxjs";

@Component({
  selector: 'lib-new-role-screen',
  templateUrl: './new-role-screen.component.html',
  styleUrls: ['./new-role-screen.component.scss']
})
export class NewRoleScreenComponent implements OnInit, OnDestroy {
  public tabs = [];
  public tab = null;
  public newRoleForm: UntypedFormGroup;
  public newRoleError = false;
  public roleExistsError = false;
  roles: RoleDTO[] | any;
  missedFields = [];
  public privilegesOptions: any = {};
  public rolesPrivilages: any = {};
  dashboardListScreens = [];
  selectedDashboard;
  allRolesPrivilages: AuthorityGroupDTO | any;

  contentOptions = {
    createBtn: 'Create Role',
    cancleBtn: 'Cancel',
    tab: ['New Role'],
    onCreateClicked: this.createRole.bind(this),
    onCancleClicked: this.cancleClicked.bind(this),
    permissions: [UserAuthority.ROLE.CREATE_ROLE, UserAuthority.ROLE.CREATE_ROLE],
    cancelBtnMinWidth:'150px',
    createBtnMinWidth:'150px'
  };

  selectedCustomerSubscription: Subscription;
  selectedCustomerId;
  selectedRole: RoleDTO;

  constructor(
    private intercom: IntercomService,
    private dialog: MatDialog,
    public errorHandlingService: ErrorHandlingService,
    private userService: UserResourceService,
    private accountService: AccountResourceService,
    private router: Router,
    public menuService: MenuService
  ) { }

  selectedTab(e) {
    this.tab = e;
  }

  cancleClicked() {
    this.router.navigateByUrl('/screens/role-mgmt/role-privileges');
  }

  validate() {
    this.missedFields = [];
    if (!this.newRoleForm.valid) {
      this.newRoleForm.markAllAsTouched();
      return false
    }
    return true;
  }

  getVal(key) {
    const v = this.newRoleForm.get(key).value || '';
    if (v.length === 0) { this.missedFields.push(key); }
    return v;
  }




  createRole() {
    if (!this.validate()) {
      this.intercom.showToaster('Please fill missing details', `Please fill all required information.`, TOASTER_TYPES.ERROR);
      return;
    }

    this.intercom.showToaster('Please wait', `Creating new role !`, TOASTER_TYPES.LOADING, 20);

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
      customerId: this.selectedCustomerId,
      description: this.newRoleForm.value.roleInput,
      name: this.newRoleForm.value.roleInput,
      dashboardId: this.newRoleForm.value.selectedDashboardForm.id
    };
    if (acceptedAuthorities.length == 0) {
      this.intercom.showToaster("Error in role creation", "No permission selected for creating a role.", TOASTER_TYPES.ERROR);
      return false;
    }
    if (this.newRoleForm.value.roleInput !== null && this.newRoleForm.errors == null) {
      this.accountService.createNewRoleUsingPOST(newRole).subscribe(
        (resp) => {
          this.intercom.setPersist('selectedRole', resp);
          this.intercom.showToaster('Success', `Role created successfully !`, TOASTER_TYPES.SUCCESS);
          this.router.navigateByUrl('/screens/role-mgmt/role-privileges');
          return resp;
        },
        (err) => {
          if (err.status === 201) {
            this.intercom.setPersist('selectedRole', err);
            this.intercom.showToaster('Success', `Role created successfully !`, TOASTER_TYPES.SUCCESS);
            this.router.navigateByUrl('/screens/role-mgmt/role-privileges');
            return;
          }
          let title = "Failed to create role";
          let desc = 'There is an error while creating role, please try again later.';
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
          this.roleExistsError = true;
        }
      );
    }
  }

  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }

  ngOnInit(): void {
    // const createAuthority = 'roles:create-role';
    // this.contentOptions.createBtn = this.hasAuthority(createAuthority) ? 'Create Role' : null;
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data?.customerId
      if (this.selectedCustomerId) {
        this.userService.getAllRolesUsingGET(this.selectedCustomerId).subscribe((userRoles) => {
          this.roles = userRoles;
        });

        this.userService.getDashboardNameUsingGET().subscribe(res => {
          this.dashboardListScreens = res;
        });

      }
    });

    /*
    // jscpd:ignore-start
  */
    this.newRoleForm = new UntypedFormGroup({
      roleInput: new UntypedFormControl(null, [Validators.required,Validators.pattern(new RegExp(/^\S(.*\S)?$/)),Validators.maxLength(50), Validators.minLength(3) ]),
      selectedDashboardForm: new UntypedFormControl(null, Validators.required),
      selectedRoleInput: new UntypedFormControl(null)
    });

    // assigning default all master role privileages
    /*
      // jscpd:ignore-end
  */
    this.intercom.setSelectedModule('role-mgmt');
    this.accountService.getAuthorityGroupsUsingGET().subscribe((masterRoles) => {
      this.allRolesPrivilages = masterRoles;
      this.rolesPrivilages = this.allRolesPrivilages;
      this.intercom.publish('breadcrumb', 'Roles Management > New Role');
      this.processOnData(this.allRolesPrivilages.authorityGroups);
    });

  }

  // hasAuthority(authority: string): boolean {
  //   const authorities = this.menuService.getClickedMenuItemAuthorities();
  //   console.log('Checking Authority:', authority, 'User Authorities:', authorities);
  //   return authorities.includes(authority);
  // }

  processOnData(authoritiesList: any) {
    this.tabs = [];
    authoritiesList.forEach(roleGroup => {
      this.tabs.push(roleGroup.name);
      this.privilegesOptions[roleGroup.name] = roleGroup.authorities;
    });
    this.tab = this.tabs[0];
  }

  /*
    // jscpd:ignore-start
  */
  onRolesClicked() {
    const dialogRef = this.dialog.open(RolesSelectionPopupComponent, {
      data: {
        roles: this.roles,
        selectedRole: this.selectedRole
      }
    });
    dialogRef.afterClosed().subscribe(selectedRole => {
      if (selectedRole) {
        this.selectedRole = selectedRole;
        this.newRoleForm.get('selectedRoleInput').setValue(selectedRole.name);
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

  onDashboardSelect(e) {
    console.log(e);
    this.selectedDashboard = e.value;
  }
  /*
    // jscpd:ignore-end
  */

}
