import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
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
  public newRoleForm: FormGroup;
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
    this.newRoleForm.markAllAsTouched();
    if (this.getVal('roleInput').length === 0) {
      return false;
    }
    if (this.getVal('selectedDashboardForm').length === 0) {
      return false;
    }
    return true;
  }

  getVal(key) {
    const v = this.newRoleForm.get(key).value || '';
    console.log('key from role', key, v);
    if (v.length === 0) { this.missedFields.push(key); }
    return v;
  }




  createRole() {
    if (!this.validate()) {
      this.intercom.showToaster('Please fill missing details', `Please fill information for Role Name `, TOASTER_TYPES.ERROR);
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
          // this.selectedDashboard = this.dashboardListScreens[0];
          console.log('--------------------->', res);

        });

      }
    });

    this.newRoleForm = new FormGroup({
      roleInput: new FormControl(null, [Validators.required, Validators.maxLength(50), Validators.minLength(3)]),
      selectedDashboardForm: new FormControl(null, Validators.required),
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

}
