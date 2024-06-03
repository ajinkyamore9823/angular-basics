import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AccountResourceService, AuthorityGroupDTO, CreateRoleDTO, RoleDTO, UpdateRoleRequestDTO, UserResourceService } from 'api-lib';
import { ErrorHandlingService, IntercomService, TOASTER_TYPES, UserAuthority } from 'common-lib';
import { Subscription } from 'rxjs';
import * as _ from 'lodash';
import { RolesSelectionPopupComponent } from '../../components/roles-selection-popup/roles-selection-popup.component';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'lib-edit-role-screen',
  templateUrl: './edit-role-screen.component.html',
  styleUrls: ['./edit-role-screen.component.scss']
})
export class EditRoleScreenComponent implements OnInit,OnDestroy {

  ERROR_IN_ROLE_UPDATE = 'ROLE_MANAGEMENT.EDIT_ROLE.ERROR_IN_ROLE_UPDATE';
  NO_PERMISSION = 'ROLE_MANAGEMENT.EDIT_ROLE.NO_PERMISSION';
  ROLE_UPDATED = 'ROLE_MANAGEMENT.EDIT_ROLE.ROLE_UPDATED';
  ROLE_UPDATED_DESC = 'ROLE_MANAGEMENT.EDIT_ROLE.ROLE_UPDATED_DESC';
  SUCCESS = 'ROLE_MANAGEMENT.EDIT_ROLE.SUCCESS';
  ROLE_UPDATED_SUCCESS = 'ROLE_MANAGEMENT.EDIT_ROLE.ROLE_UPDATED_SUCCESS';
  FAILED_TO_UPDATE = 'ROLE_MANAGEMENT.EDIT_ROLE.FAILED_TO_UPDATE';
  FAILED_TO_UPDATE_DESC = 'ROLE_MANAGEMENT.EDIT_ROLE.FAILED_TO_UPDATE_DESC';
  ACCESS_DENIED = 'ROLE_MANAGEMENT.CREATE_ROLE.ACCESS_DENIED';
  DOSENT_HAVE_PERMISSION = 'ROLE_MANAGEMENT.CREATE_ROLE.DOSENT_HAVE_PERMISSION';
  ROLE_EXIST = 'ROLE_MANAGEMENT.CREATE_ROLE.ROLE_EXIST';
  ROLE_EXIST_DESC = 'ROLE_MANAGEMENT.CREATE_ROLE.ROLE_EXIST_DESC';

  public tabs = [];
  public tab = null;
  public newRoleForm: FormGroup;
  public newRoleError = false;
  public roleAlreadyExistError = false;
  public selectedRole: any = {};
  public roleSubscription: Subscription;
  public roleAuthorities: any = {};
  public roleValue ;

  roles: RoleDTO | any;

  public privilegesOptions: any = {};

  public rolesPrivilages: any = {};

  allRolesPrivilages: AuthorityGroupDTO | any;

  selectedCustomerSubscription: Subscription;
  selectedCustomerId;

  contentOptions = {
    createBtn: 'ROLE_MANAGEMENT.EDIT_ROLE.SAVE',
    cancleBtn: 'ROLE_MANAGEMENT.EDIT_ROLE.CANCEL',
    tab: ['ROLE_MANAGEMENT.EDIT_ROLE.EDIT_ROLE'],
    onCreateClicked: this.createRole.bind(this),
    onCancleClicked: this.cancleClicked.bind(this),
    permissions:[UserAuthority.ROLE.UPDATE_ROLE,UserAuthority.ROLE.UPDATE_ROLE],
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
    private router: Router,
    private translateService: TranslateService) { }

  selectedTab(e) {
    this.tab = e;
  }

  createRole() {
    const updated_error_in_role_update =  this.translateService.instant(this.ERROR_IN_ROLE_UPDATE);
    const updated_no_permission =  this.translateService.instant(this.NO_PERMISSION);
    const updated_role_updated =  this.translateService.instant(this.ROLE_UPDATED);
    const updated_role_updated_desc =  this.translateService.instant(this.ROLE_UPDATED_DESC);
    const updated_success =  this.translateService.instant(this.SUCCESS);
    const updated_role_updated_success =  this.translateService.instant(this.ROLE_UPDATED_SUCCESS);
    const updated_failed_to_update =  this.translateService.instant(this.FAILED_TO_UPDATE);
    const updated_failed_to_update_desc =  this.translateService.instant(this.FAILED_TO_UPDATE_DESC);
    const updated_access_denied =  this.translateService.instant(this.ACCESS_DENIED);
    const updated_dosent_have_permission =  this.translateService.instant(this.DOSENT_HAVE_PERMISSION);
    const updated_role_exist=  this.translateService.instant(this.ROLE_EXIST);
    const updated_role_exist_desc =  this.translateService.instant(this.ROLE_EXIST_DESC);

    let acceptedAuthorities = [];
    Object.values(this.privilegesOptions).forEach((privilegeGroup: any) => {
      const l = [];
      privilegeGroup.filter((privilege: any) => privilege.enabled).forEach(privilege => {
        l.push(privilege.authorityName);
      });
      acceptedAuthorities = acceptedAuthorities.concat(l);
    });

    if(acceptedAuthorities.length == 0){
      this.intercom.showToaster(updated_error_in_role_update, updated_no_permission, TOASTER_TYPES.ERROR);
      return false;
    }
    // Api Request Object (~ do not know what to pass inside desceiption)
    let newRole: UpdateRoleRequestDTO | any;
    newRole = {
      authorities: acceptedAuthorities,
      description: this.selectedRole.name,
      name: this.selectedRole.name,
      roleId: this.selectedRole.id
    };
    if (this.newRoleForm.value.roleInput !== null && this.newRoleForm.errors == null) {
      this.accountService.updateRoleUsingPUT(newRole).subscribe(
        (resp) => {
          this.intercom.showToaster(updated_role_updated, updated_role_updated_desc, TOASTER_TYPES.SUCCESS);
          this.intercom.setPersist('selectedRole', resp);
          this.intercom.showToaster(updated_success, updated_role_updated_success, TOASTER_TYPES.SUCCESS);
          this.router.navigateByUrl('/screens/role-mgmt/role-privileges');
          console.log('Edited: ', resp);

          return resp;
        },
        (err) => {
          let title = this.translateService.instant(this.FAILED_TO_UPDATE);
          let desc = this.translateService.instant(this.FAILED_TO_UPDATE_DESC);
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
          this.roleAlreadyExistError = true;
        }
      );
    }
  }

  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }

  ngOnInit(): void {
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data.customerId
      this.userService.getAllRolesUsingGET(this.selectedCustomerId ).subscribe((userRoles) => {
        this.roles = userRoles;
      });
    });
    this.selectedRole = this.intercom.getPersist('selectedRole');
    if (!this.selectedRole.name) {
      this.router.navigateByUrl('/screens/role-mgmt/role-privileges');
    }

    this.newRoleForm = new FormGroup({
      roleInput: new FormControl(null, [Validators.required, Validators.maxLength(50), Validators.minLength(3)]),
      selectedRoleInput: new FormControl(null)
    });
    this.accountService.getAuthorityGroupsUsingGET().subscribe((masterRoles) => {
      this.allRolesPrivilages = masterRoles;
      this.rolesPrivilages = this.allRolesPrivilages;

      this.intercom.setSelectedModule('role-mgmt');
      this.processOnData(this.allRolesPrivilages.authorityGroups);

      this.userService.authorityGroupsByRoleUsingGET(this.selectedRole.name).subscribe((userAuthorityGroups) => {
        userAuthorityGroups.authorities.forEach(roleGroup => {
          if (roleGroup.authorities) { this.roleAuthorities[roleGroup.name] = roleGroup.authorities; }
        });
        this.privilegesOptions = this.merge(this.privilegesOptions, this.roleAuthorities);
        if (this.rolesPrivilages.authorities) { this.processOnData(this.rolesPrivilages.authorities); }
      });
    });
  }

  merge(privilegesOptions,roleAuthorities){
    this.allRolesPrivilages.authorityGroups?.forEach(roleGroup =>{
      roleAuthorities[roleGroup.name]?.forEach((eachAuthority)=>{
        privilegesOptions[roleGroup.name]?.forEach(data=>{
          if(eachAuthority?.authorityId == data?.authorityId){
            data.enabled = eachAuthority.enabled;
          }
        })
      })
    })
    return this.privilegesOptions;
  }

  processOnData(authoritiesList: any) {
    this.tabs = [];
    authoritiesList.forEach(roleGroup => {
      this.tabs.push(roleGroup.name);
      if (roleGroup.authorities) { this.privilegesOptions[roleGroup.name] = roleGroup.authorities; }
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
}
