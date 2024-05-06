import { Component, OnDestroy, OnInit } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Router } from "@angular/router";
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
    sortLabels: ["Role"],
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
  };

  constructor(
    public router: Router,
    private intercom: IntercomService,
    private userService: UserResourceService,
    private dialog: MatDialog,
    private accountResourceService: AccountResourceService,
    public menuService: MenuService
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
              title: "No Roles Available",
              description: "There are no roles associated with the selected customer.",
              type: "WARNING",
            },
          });
        }
      },
      (err) => {
        // Existing error handling code
        if (err) {
          let title = "Failed to get all roles";
          let desc =
            "It was not possible to upload this file at moment please try again later.";
          if (err.status === 403) {
            title = "Access Denied";
            desc =
              "Your current role doesn't have permission to perform the respective role please contact the administrator";
          }
          const failPopup = this.dialog.open(PopupComponent, {
            data: {
              title: title,
              description: desc,
              type: "ERROR",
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
    if (this.selectedRole?.id) {
      this.router.navigateByUrl("/screens/role-mgmt/edit-role");
    } else {
      this.intercom.showToaster(
        "Error",
        "No role available to edit",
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
    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "Confirm Role Deletion",
        description:
          "Do you want to proceed with deletion of role: " + item.name + " ?",
        progressTitle: "",
        showLoading: false,
        showCompleted: false,
        showConfirm: true,
      },
      disableClose: true,
    });
    successPopup.afterClosed().subscribe((d) => {
      if (d?.data === "success") {
        this.accountResourceService.deleteRoleUsingDELETE(item.id).subscribe(
          (data) => {
            const deletePopup = this.dialog.open(PopupComponent, {
              data: {
                title: "Role Deletion",
                description: "Role successfully deleted",
                progressTitle: "",
                showLoading: false,
                showCompleted: false,
                showConfirm: false,
              },
              disableClose: true,
            });
            deletePopup.afterClosed().subscribe((d) => {
              this.getRoles();
            });
          },
          (error) => {
            let message = "Failed to delete role: " + item.name;

            let count = error.error.detail.match(/\d+/);

            if (count != null) {
              message =
                message +
                " as its is asscociated with " +
                count[0] +
                "".concat(count[0] > 1 ? " users" : " user");
            }

            const deletePopup = this.dialog.open(PopupComponent, {
              data: {
                title: "Role Deletion",
                description: message,
                progressTitle: "",
                showLoading: false,
                showCompleted: false,
                showConfirm: false,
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
