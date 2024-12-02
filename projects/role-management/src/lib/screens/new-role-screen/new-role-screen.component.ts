import { Component, OnDestroy, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AccountResourceService, AuthorityGroupDTO, CreateRoleDTO, RoleDTO, UserResourceService } from 'api-lib';
import { ErrorHandlingService, IntercomService, MenuService, TOASTER_TYPES, UserAuthority } from 'common-lib';
import * as _ from 'lodash';
import { RolesSelectionPopupComponent } from '../../components/roles-selection-popup/roles-selection-popup.component';
import { Subscription } from "rxjs";
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'lib-new-role-screen',
  templateUrl: './new-role-screen.component.html',
  styleUrls: ['./new-role-screen.component.scss']
})
export class NewRoleScreenComponent implements OnInit, OnDestroy {

  PLEASE_FILL_DETAILS = 'ROLE_MANAGEMENT.CREATE_ROLE.PLEASE_FILL_DETAILS';
  PLEASE_FILL_INFO_FOR = 'ROLE_MANAGEMENT.CREATE_ROLE.PLEASE_FILL_INFO_FOR';
  PLEASE_WAIT = 'ROLE_MANAGEMENT.CREATE_ROLE.PLEASE_WAIT';
  CREATING_NEW_ROLE = 'ROLE_MANAGEMENT.CREATE_ROLE.CREATING_NEW_ROLE';
  ERROR_IN_ROLE_CREATION = 'ROLE_MANAGEMENT.CREATE_ROLE.ERROR_IN_ROLE_CREATION';
  NO_PERMISSION = 'ROLE_MANAGEMENT.CREATE_ROLE.NO_PERMISSION';
  SUCCESS = 'ROLE_MANAGEMENT.CREATE_ROLE.SUCCESS';
  ROLE_CREATED = 'ROLE_MANAGEMENT.CREATE_ROLE.ROLE_CREATED';
  FAILED = 'ROLE_MANAGEMENT.CREATE_ROLE.FAILED';
  FAILED_MESSAGE = 'ROLE_MANAGEMENT.CREATE_ROLE.FAILED_MESSAGE';
  ACCESS_DENIED = 'ROLE_MANAGEMENT.CREATE_ROLE.ACCESS_DENIED';
  DOSENT_HAVE_PERMISSION = 'ROLE_MANAGEMENT.CREATE_ROLE.DOSENT_HAVE_PERMISSION';
  ROLE_EXIST = 'ROLE_MANAGEMENT.CREATE_ROLE.ROLE_EXIST';
  ROLE_EXIST_DESC = 'ROLE_MANAGEMENT.CREATE_ROLE.ROLE_EXIST_DESC';
  FAILED_TO_CREATE_ROLE= 'ROLE_MANAGEMENT.CREATE_ROLE.FAILED_TO_CREATE_ROLE'
  THERE_IS_AN_ERROR_WHILE_CREATING="ROLE_MANAGEMENT.CREATE_ROLE.THERE_IS_AN_ERROR_WHILE_CREATING"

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
    createBtn: 'ROLE_MANAGEMENT.CREATE_ROLE.CREATE_ROLE',
    cancleBtn: 'ROLE_MANAGEMENT.CREATE_ROLE.CANCEL',
    tab: ['ROLE_MANAGEMENT.CREATE_ROLE.NEW_ROLE'],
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
    public menuService: MenuService,
    private translateService: TranslateService
  ) { }

  selectedTab(e) {
    this.tab = e;
  }

  cancleClicked() {
    this.router.navigateByUrl('/screens/identity-and-governance/role-privileges');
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
    const updated_please_fill_details =  this.translateService.instant(this.PLEASE_FILL_DETAILS);
    const updated_please_fill_info_for =  this.translateService.instant(this.PLEASE_FILL_INFO_FOR);
    const updated_please_wait =  this.translateService.instant(this.PLEASE_WAIT);
    const updated_creating_new_role = this.translateService.instant(this.CREATING_NEW_ROLE);
    const updated_error_in_role_creation =  this.translateService.instant(this.ERROR_IN_ROLE_CREATION);
    const updated_no_permission =  this.translateService.instant(this.NO_PERMISSION);
    const updated_success =  this.translateService.instant(this.SUCCESS);
    const updated_role_created =  this.translateService.instant(this.ROLE_CREATED);

    if (!this.validate()) {
      this.intercom.showToaster(updated_please_fill_details, updated_please_fill_info_for, TOASTER_TYPES.ERROR);return;
    }

    this.intercom.showToaster(updated_please_wait, updated_creating_new_role, TOASTER_TYPES.LOADING, 20);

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
    if (newRole.authorities.length == 0) {
      this.intercom.showToaster(updated_error_in_role_creation, updated_no_permission, TOASTER_TYPES.ERROR);
      return false;
    }
    if (this.newRoleForm.value.roleInput !== null && this.newRoleForm.errors == null) {
      this.accountService.createNewRoleUsingPOST(newRole).subscribe(
        (resp) => {
          this.intercom.setPersist('selectedRole', resp);
          this.intercom.showToaster(updated_success, updated_role_created, TOASTER_TYPES.SUCCESS);
          this.router.navigateByUrl('/screens/identity-and-governance/role-privileges');
          return resp;
        },
        (err) => {
          if (err.status === 201) {
            this.intercom.setPersist('selectedRole', err);
            this.intercom.showToaster(updated_success, updated_role_created, TOASTER_TYPES.SUCCESS);
            this.router.navigateByUrl('/screens/identity-and-governance/role-privileges');
            return;
          }
          let title = this.translateService.instant(this.FAILED_TO_CREATE_ROLE);
          let desc = this.translateService.instant(this.THERE_IS_AN_ERROR_WHILE_CREATING);
          if (err.status === 403) {
            title = this.translateService.instant(this.ACCESS_DENIED);
            desc = this.translateService.instant(this.DOSENT_HAVE_PERMISSION);
          }
          else if (err.status === 409) {
            title = this.translateService.instant(this.ROLE_EXIST);
            desc = this.translateService.instant(this.ROLE_EXIST_DESC);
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
