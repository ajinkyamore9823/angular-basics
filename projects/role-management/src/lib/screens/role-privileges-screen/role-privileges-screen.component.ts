import { Component, OnDestroy, OnInit } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Router } from "@angular/router";
import { TranslateService } from "@ngx-translate/core";
import { UserResourceService, AccountResourceService} from "api-lib";
import {
  IntercomService,
  COMPONENT_STATE,
  PopupComponent,
  MenuService,
  UserAuthority,
  TOASTER_TYPES,
} from "common-lib";
import { Subscription } from "rxjs";

@Component({
  selector: "lib-role-privileges-screen",
  templateUrl: "./role-privileges-screen.component.html",
  styleUrls: ["./role-privileges-screen.component.scss"],
})
export class RolePrivilegesScreenComponent implements OnInit, OnDestroy{
/*
    // jscpd:ignore-start
  */
  ERROR = 'ROLE_MANAGEMENT.DASHBOARD.ERROR';
  NO_ROLE_AVAILABLE = 'ROLE_MANAGEMENT.DASHBOARD.NO_ROLE_AVAILABLE';
  FAILED_TO_GET_ROLES = 'ROLE_MANAGEMENT.DASHBOARD.FAILED_TO_GET_ROLES';
  NOT_POSSIBLE = 'ROLE_MANAGEMENT.DASHBOARD.NOT_POSSIBLE';
  ACCESS_DENIED = 'ROLE_MANAGEMENT.DASHBOARD.ACCESS_DENIED';
  NOT_HAVE_PERMISSION = 'ROLE_MANAGEMENT.DASHBOARD.NOT_HAVE_PERMISSION';

  tabs = [];
  roleInfo: any;
  selectedRole: any;
  privileges: any;
  rolesList;
  activeTab;
  showPermissions = false;

  selectedCustomerSubscription: Subscription;
  selectedCustomerId;
  
  listOptions = {
    sortKeys: ["name"],
    sortLabels: ["ROLE_MANAGEMENT.DASHBOARD.ROLE"],
    list: [{}],
    onSelectItem: this.onSelectItem.bind(this),
    paginationEnabled: false,
    onDeleteItem: this.onRoleDelete.bind(this),
    showDelete: true,
  };

  mainContentOptions = {
    createBtn: 'ROLE_MANAGEMENT.DASHBOARD.CREATE_ROLE',
    cancleBtn: 'ROLE_MANAGEMENT.DASHBOARD.EDIT_ROLE',
    tabs: ['ROLE_MANAGEMENT.PRIVILAGES'],
    onCreateClicked: this.onCreateClicked.bind(this),
    onEditClicked: this.onEditClicked.bind(this),
    afterTabSelected: this.afterTabSelected.bind(this),
    permissions: [
      UserAuthority.ROLE.CREATE_ROLE,
      UserAuthority.ROLE.UPDATE_ROLE,
    ],
    cancelBtnMinWidth:'150px',
    createBtnMinWidth:'150px'

  };

  constructor(
    public router: Router,
    private intercom: IntercomService,
    private userService: UserResourceService,
    private dialog: MatDialog,
    private accountResourceService: AccountResourceService,
    public menuService: MenuService,
    private translateService: TranslateService
  ) {}

  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }

  ngOnInit(): void {
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data?.customerId;
      if (this.selectedCustomerId) {
        this.getRoles();
      }

    });
    // const createAuthority = 'roles:create-role';
    // const editAuthority = 'roles:update-role';
    // this.mainContentOptions.createBtn = this.hasAuthority(createAuthority) ? 'Create Role' : null;
    // this.mainContentOptions.cancleBtn = this.hasAuthority(editAuthority) ? 'Edit Role' : null;
    this.selectedRole = this.intercom.getPersist("selectedRole");
    // console.log('ROLE: ', this.selectedRole);
    this.intercom.setComponentState(
      "lib-customer-selection-dropdown",
      COMPONENT_STATE.SHOW
    );
    this.activeTab = this.mainContentOptions.tabs[0];
    this.intercom.setSelectedModule("role-mgmt");

    // Roles Sidebar Data
    //this.getRoles();
  }

  // hasAuthority(authority: string): boolean {
  //   const authorities = this.menuService.getClickedMenuItemAuthorities();
  //   console.log('Checking Authority:', authority, 'User Authorities:', authorities);
  //   return authorities.includes(authority);
  // }

  getRoles() {
    this.selectedRole = '';
    this.rolesList = [];
    this.roleInfo = [];
    this.privileges = [];
    this.showPermissions = false;
    this.listOptions = { ...this.listOptions, list: [{}] };
    this.intercom.setPersist("selectedRole", this.rolesList[0]);
    this.userService.getAllRolesUsingGET(this.selectedCustomerId).subscribe(
      (roles) => {
        if (roles.length > 0) {
          // Existing code for when roles are available
          this.rolesList = roles.sort((a, b) => a.name.localeCompare(b.name));
          this.selectedRole = this.rolesList[0];
          this.intercom.setPersist("selectedRole", this.rolesList[0]);
  
          // Will Render the main content
          if (this.selectedRole.name) {
            this.updateContent(this.selectedRole.name);
          }
          const d = { ...this.selectedRole };
          // Selecting Role From Sidebar
          this.onSelectItem(this.selectedRole);
          this.listOptions = { ...this.listOptions, list: roles };
          setTimeout(() => {
            if (Object.keys(d).length > 0) {
              this.onSelectItem(d);
            }
          }, 1000);
        } else {
          // Display a message or popup when no roles are available
          this.listOptions.list = [];
          this.listOptions.showDelete = false;
          this.selectedRole = null;
          const noRolesPopup = this.dialog.open(PopupComponent, {
            data: {
              title: "ROLE_MANAGEMENT.DASHBOARD.NO_ROLES",
              description: "ROLE_MANAGEMENT.DASHBOARD.NO_ROLES_ASSOCIATED",
              type:TOASTER_TYPES.WARNING
            },
          });
        }
      },
      (err) => {
        // Existing error handling code
        if (err) {
          let title = this.translateService.instant(this.FAILED_TO_GET_ROLES);
          let desc = this.translateService.instant(this.NOT_POSSIBLE);
          if (err.status === 403) {
            title = this.translateService.instant(this.ACCESS_DENIED);
            desc =this.translateService.instant(this.NOT_HAVE_PERMISSION);
          }
          const failPopup = this.dialog.open(PopupComponent, {
            data: {
              title: title,
              description: desc,
              type:TOASTER_TYPES.ERROR
            },
          });

          failPopup.afterClosed().subscribe((data) => {
            this.router.navigateByUrl('screens/fleet-mgmt/fleet-overview');
          });
        }
      }
    );
  }

  updateContent(name) {
    this.showPermissions = false;
    this.userService
      .authorityGroupsByRoleUsingGET(name)
      .subscribe((userAuthorityGroups) => {
        this.showPermissions = true;
        this.roleInfo = userAuthorityGroups;
        this.privileges = this.roleInfo.authorities[0]?.authorities;
        this.processOnTabs(this.roleInfo.authorities);
      });
  }

  onCreateClicked() {
    this.router.navigateByUrl("/screens/role-mgmt/new-role");
  }

  onEditClicked() {
    const updated_error =  this.translateService.instant(this.ERROR);
    const updated_no_role_available =  this.translateService.instant(this.NO_ROLE_AVAILABLE);

    if (this.selectedRole?.id) {
      this.router.navigateByUrl("/screens/role-mgmt/edit-role");
    } else {
      this.intercom.showToaster(
        updated_error,
        updated_no_role_available,
        TOASTER_TYPES.ERROR
      );
    }
  }

  afterTabSelected(label) {
    this.activeTab = label;
  }

  onSelectItem(item) {
    this.intercom.setPersist("selectedRole", item);
    this.selectedRole = item;
    // console.log('Item: ', item);
    if (this.selectedRole.name) {
      this.updateContent(this.selectedRole.name);
    }
  }

  processOnTabs(authoritiesList: any) {
    this.tabs = [];
    authoritiesList.forEach((roleGroup) => {
      this.tabs.push(roleGroup.name);
    });
  }

  selectedTab(e) {
    try {
      this.roleInfo.authorities.map((x) => {
        if (x.name === e) {
          this.privileges = x.authorities;
        }
      });
    } catch (error) {}
  }

  onRoleDelete(item: any) {
    const roleName = item.name;
    const translatedDescription = this.translateService.instant(
      'ROLE_MANAGEMENT.DASHBOARD.DO_U_WANT_PROCEED',
      { roleName }
    );
    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "ROLE_MANAGEMENT.DASHBOARD.CONFIRM_ROLE_DELETION",
        description: translatedDescription,
        progressTitle: "",
        showLoading: false,
        showCompleted: false,
        showConfirm: true,
        type:TOASTER_TYPES.CONFIRMATION
      },
      disableClose: true,
    });
    successPopup.afterClosed().subscribe((d) => {
      if (d?.data === "success") {
        this.accountResourceService.deleteRoleUsingDELETE(item.id).subscribe(
          (data) => {
            const deletePopup = this.dialog.open(PopupComponent, {
              data: {
                title: "ROLE_MANAGEMENT.DASHBOARD.ROLE_DELETION",
                description: "ROLE_MANAGEMENT.DASHBOARD.DELETION_SUCCESS",
                progressTitle: "",
                showLoading: false,
                showCompleted: false,
                showConfirm: false,
                type:TOASTER_TYPES.SUCCESS
              },
              disableClose: true,
            });
            deletePopup.afterClosed().subscribe((d) => {
              this.getRoles();
            });
          },
          (error) => {
            let message = this.translateService.instant('ROLE_MANAGEMENT.DASHBOARD.FAILED_TO_DELETE_ROLE', { roleName });
            
            let count = error.error.detail.match(/\d+/);
            if (count != null) {
              const userText = this.translateService.instant('ROLE_MANAGEMENT.DASHBOARD.ASSOCIATED_USERS', {
                count: count[0],
                userText: count[0] > 1 ? "users" : "user"
              });
              message = message + userText;
            }

            const deletePopup = this.dialog.open(PopupComponent, {
              data: {
                title: "ROLE_MANAGEMENT.DASHBOARD.ROLE_DELETION",
                description: message,
                progressTitle: "",
                showLoading: false,
                showCompleted: false,
                showConfirm: false,
                type:TOASTER_TYPES.ERROR
              },
              disableClose: true,
            });
          }
        );
        // console.log("Delete role : "+ item);
      } else {
        // console.log("failure");
      }
    });
  }
}
 /*
    // jscpd:ignore-end
  */