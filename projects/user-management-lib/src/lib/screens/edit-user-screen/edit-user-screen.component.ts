import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { RoleGroupAuthoritiesDTO, UserDetailDTO, UserResourceService } from 'api-lib';
import { emailValidator, ErrorHandlingService } from 'common-lib';

import { CustomerSelectionPopupComponent } from '../../popups/customer-selection-popup/customer-selection-popup.component';
import { RolesSelectionPopupComponent } from '../../popups/roles-selection-popup/roles-selection-popup.component';
import { TOASTER_TYPES, IntercomService, COMPONENT_STATE } from 'common-lib';

@Component({
  selector: 'lib-edit-user-screen',
  templateUrl: './edit-user-screen.component.html',
  styleUrls: ['./edit-user-screen.component.scss']
})
export class EditUserScreenComponent implements OnInit {
  showRoles = false;
  showCustomers = false;
  userModel: any;
  updateUserForm: FormGroup;
  newUserForm: FormGroup;
  roles: RoleGroupAuthoritiesDTO[];
  customers: any;
  selectedRoles: any;
  selectedUser;

  contentOptions = {
    createBtn: 'Save',
    cancleBtn: 'Cancel',
    tab: ['Edit User'],
    onCreateClicked: this.updateUser.bind(this),
    onCancleClicked: this.goBack.bind(this)
  };
  constructor(
    private intercom: IntercomService,
    private dialog: MatDialog,
    private router: Router,
    private userResourceService: UserResourceService,
    public errorHandlingService: ErrorHandlingService, private activatedRoute: ActivatedRoute) { }

  ngOnInit(): void {
    this.selectedUser = this.intercom.getPersist('selectedUser');
    this.intercom.setComponentState('lib-customer-selection-dropdown', COMPONENT_STATE.DISABLED);
    // this.intercom.selectedUser.subscribe(d => { this.selectedUser = d; });
    this.intercom.setSelectedModule('user-mgmt');
    this.updateUserForm = new FormGroup({
      firstName: new FormControl(null, [Validators.required, Validators.maxLength(50), Validators.minLength(3)]),
      lastName: new FormControl(null, [Validators.required, Validators.maxLength(50), Validators.minLength(3)]),
      email: new FormControl(null,
        [Validators.email, Validators.required, emailValidator, Validators.maxLength(50), Validators.minLength(3)]),
      phoneNo: new FormControl(null, [Validators.maxLength(10), Validators.minLength(3)]),
      imageUrl: new FormControl('https://cdn-icons-png.flaticon.com/512/147/147144.png',
        [Validators.required, Validators.maxLength(10), Validators.minLength(3)]),
      userDetails: new FormControl(null, [Validators.required, Validators.maxLength(100), Validators.minLength(3)]),
      roles: new FormControl(''),
      customers: new FormControl(null, [Validators.required]),
      tenantId: new FormControl(4)
    });
    this.userModel = this.selectedUser;
    console.log('user to edit', this.selectedUser);
    this.updateUserForm.patchValue(this.selectedUser);
    if (!this.selectedUser) {
      this.activatedRoute.paramMap.subscribe((params: ParamMap) => {
        const userId = +params.get('userId');
        if (userId === 0) {
          // this.router.navigateByUrl('/screens/user-mgmt/customer-selection');
        } else {

          this.userResourceService.getUserDetailsByIdUsingGET(userId).subscribe((userDetails: any) => {
            this.intercom.setPersist('selectedUser', userDetails);
            console.log('next', userDetails);
            this.customers = userDetails.customers;
          });

        }
      });
      //
    } else {
      this.customers = this.selectedUser.customers;
    }
    this.userResourceService.rolesWithAuthorityGroupsUsingGET().subscribe(roles => {
      this.roles = roles;
    });
  }

  onRolesClicked() {
    const dialogRef = this.dialog.open(RolesSelectionPopupComponent, {
      data: {
        roles: this.roles
      }
    });
    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed', result);
            this.intercom.setPersist('selectedRoleId',result.roleId)

      this.updateUserForm.patchValue({
        roles: [result.name]
      });
      this.selectedRoles = result;
    });
  }

  onCustomerClicked() {
    const dialogRef = this.dialog.open(CustomerSelectionPopupComponent, {
      data: {
        customers: this.customers || this.selectedUser.customers
      }
    });
    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed', result);
      this.customers = result;
      this.updateUserForm.patchValue({
        customers: result.map((r: {
          name: any;
        }) => r.name).join(', ')
      });
    });
  }

  updateUser() {
    this.userResourceService.updateUserUsingPUT(this.userModel.userId, {
      ...this.userModel,
      ...this.updateUserForm.value
    }).subscribe((d) => {
      console.log(d);

      this.patchCustomers(this.userModel.userId);
      this.patchRoles(this.userModel.userId);
      this.intercom.showToaster('User updated', 'User has been updated', TOASTER_TYPES.SUCCESS);
      setTimeout(() => {
        if (this.userModel) {
          this.userResourceService.getUserDetailsByIdUsingGET(this.userModel.userId).subscribe((userDetails: any) => {
            this.intercom.setPersist('selectedUser', userDetails);
            this.intercom.showToaster('Success', 'User updated successfully !', TOASTER_TYPES.SUCCESS);
            console.log('next', userDetails);
          });
        }
        if (this.intercom.model.selectedModule === 'user-mgmt') {
          this.goBack();
        }

      }, 1000);
    }, e => {
      this.intercom.showToaster('Failed to update user.', 'There is an error while updating user, please try again later.', TOASTER_TYPES.ERROR);
    });
  }
  goBack() {
    window.history.back();
  }

  patchCustomers(userId: number) {
    let customers = this.updateUserForm.get('customers').value;
    if (customers instanceof Array) { } else {
      customers = customers.split(',');
    }
    this.userResourceService.updateUserCustomerUsingPUT({
      customers
    }, userId).subscribe((d) => {
      console.log(d);
    });
  }

  patchRoles(userId: number) {
    this.userResourceService.updateUserRoleUsingPUT(userId, {
      roles: this.updateUserForm.get('roles').value
    }).subscribe((d) => {
      console.log(d);
    });
  }
}
