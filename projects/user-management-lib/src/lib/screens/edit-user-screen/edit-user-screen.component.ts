import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { RoleGroupAuthoritiesDTO, UserDetailDTO, UserResourceService } from 'api-lib';
import { emailValidator, ErrorHandlingService, UserAuthority } from 'common-lib';
import { Subscription } from "rxjs";
import { CustomerSelectionPopupComponent } from '../../popups/customer-selection-popup/customer-selection-popup.component';
import { RolesSelectionPopupComponent } from '../../popups/roles-selection-popup/roles-selection-popup.component';
import { TOASTER_TYPES, IntercomService, COMPONENT_STATE } from 'common-lib';

@Component({
  selector: 'lib-edit-user-screen',
  templateUrl: './edit-user-screen.component.html',
  styleUrls: ['./edit-user-screen.component.scss']
})
export class EditUserScreenComponent implements OnInit, OnDestroy {
  selectedCustomerSubscription: Subscription;
  selectedCustomerId;
  showRoles = false;
  showCustomers = false;
  userModel: any;
  updateUserForm: FormGroup;
  // newUserForm: FormGroup;
  roles: any;
  customers: any;
  selectedRoles: any;
  selectedUser;
  missedFields = [];
  allRoles: any;

  contentOptions = {
    createBtn: 'USER_MANAGEMENT.EDIT_USER.SAVE',
    cancleBtn: 'USER_MANAGEMENT.EDIT_USER.CANCEL',
    tab: ['USER_MANAGEMENT.EDIT_USER.EDIT_USER'],
    onCreateClicked: this.updateUser.bind(this),
    onCancleClicked: this.goBack.bind(this),
    permissions:[UserAuthority.USER.UPDATE_USER,UserAuthority.USER.UPDATE_USER],
  };
  constructor(
    private intercom: IntercomService,
    private dialog: MatDialog,
    private router: Router,
    private userResourceService: UserResourceService,
    public errorHandlingService: ErrorHandlingService, private activatedRoute: ActivatedRoute) { }

  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }

  ngOnInit(): void {
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data.customerId
      this.userResourceService.rolesWithAuthorityGroupsUsingGET(this.selectedCustomerId).subscribe(roles => {
        this.allRoles = [...roles];
        });
    });
    this.selectedUser = this.intercom.getPersist('selectedUser');
    this.intercom.setComponentState('lib-customer-selection-dropdown', COMPONENT_STATE.DISABLED);
    // this.intercom.selectedUser.subscribe(d => { this.selectedUser = d; });
    this.intercom.setSelectedModule('user-mgmt');
    this.updateUserForm = new FormGroup({
      firstName: new FormControl(null, [Validators.required, Validators.pattern(new RegExp(/^(?=[a-zA-Z])([- a-zA-Z]+[a-zA-Z])?$/)),
                                        Validators.required, Validators.pattern(new RegExp(/^[a-zA-Z ]+$/)), Validators.maxLength(255), Validators.minLength(3)]),
      lastName: new FormControl(null, [Validators.required, Validators.pattern(new RegExp(/^(?=[a-zA-Z])([- a-zA-Z]+[a-zA-Z])?$/)),
                                       Validators.required, Validators.pattern(new RegExp(/^[a-zA-Z ]+$/)), Validators.maxLength(255), Validators.minLength(3)]),
      email: new FormControl(null,
        [Validators.email, Validators.required, emailValidator, Validators.maxLength(50), Validators.minLength(3)]),
      phoneNo: new FormControl(null, [Validators.maxLength(13), Validators.pattern(new RegExp(/^[+]?[0-9 ]+$/)), Validators.minLength(10)]),
      // imageUrl: new FormControl('https://cdn-icons-png.flaticon.com/512/147/147144.png',
      //   [Validators.required, Validators.maxLength(10), Validators.minLength(3)]),
      // userDetails: new FormControl(null, [Validators.required, Validators.maxLength(100), Validators.minLength(3)]),
      roles: new FormControl(null, [Validators.required]),
      customers: new FormControl(null, [Validators.required]),
      tenantId: new FormControl(2)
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

    
  }

  checkMultipleSpace(ele) {
    ele.value = ele.value.replace(/ {2,}/g, ' ').trim();
  }

  onRolesClicked() {
    const dialogRef = this.dialog.open(RolesSelectionPopupComponent, {
      data: {
        roles: this.roles || this.selectedUser.roles, allRoles: this.allRoles
      }
    });
    dialogRef.afterClosed().subscribe(result => {
      this.roles = result;
      console.log('The dialog was closed', result);
                this.updateUserForm.patchValue({
              roles: result.map((r: {
                name: any;
              }) => r.name).join(', ')
            });
            console.log('editroles--',this.roles);     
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
      console.log('editCustomer--',this.customers);
    });
  }

  validate() {
    this.missedFields = [];
    this.updateUserForm.markAllAsTouched();
    if (this.getVal('firstName').length === 0 ||
        this.getVal('lastName').length === 0 ||
        this.getVal('email').length === 0 ||
        this.getVal('customers').length === 0 ||
        this.getVal('roles').length === 0) {
      return false;
    }
    return true;
  }

  getVal(key) {
    const v = this.updateUserForm.get(key).value || '';
    console.log(key, v);
    if (v.length === 0) { this.missedFields.push(key); }
    return v;
  }

  updateUser() {
    if (!this.validate()) {

      console.log(this.updateUserForm.hasError);
      this.intercom.showToaster('Please fill missing details', `Please fill information for ${this.missedFields.join(', ')} `, TOASTER_TYPES.ERROR);
      return;
    }
    this.updateUserForm.markAllAsTouched();
    console.log(this.updateUserForm);
    if (this.updateUserForm.invalid) {
      this.intercom.showToaster('Form validation failed', 'Please enter valid data for input fields', TOASTER_TYPES.ERROR);
      return;
    }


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
            localStorage.removeItem('backupCustomers');
            localStorage.removeItem('backupRoles');
            this.intercom.showToaster('Success', 'User updated successfully !', TOASTER_TYPES.SUCCESS);
            console.log('next', userDetails);
          });
        }
        if (this.intercom.model.selectedModule === 'user-mgmt') {
          this.goBack();
        }

      }, 1000);
    }, e => {
      let title = "Failed to update user.";
let desc = "There is an error while updating user, please try again later.";
if(e.status === 403){
  title = "Access Denied"
  desc = "Your current role doesn’t have permission to perform the respective action please contact the administrator"
}
      this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
    });
  }
  goBack() {
    localStorage.removeItem('backupCustomers');
    localStorage.removeItem('backupRoles');
    window.history.back();
  }

  patchCustomers(userId: number) {
    let customers = this.updateUserForm.get('customers').value;
    if (customers instanceof Array) { } else {
      customers = customers.split(', ');
    }
    console.log('customers from patch--',customers);
    this.userResourceService.updateUserCustomerUsingPUT({
      customers
    }, userId).subscribe((d) => {
      console.log(d);
    });
  }

  patchRoles(userId: number) {
    let roles = this.updateUserForm.get('roles').value;
    if (roles instanceof Array) { } else {
      roles = roles.split(',').map(s => s.trim());
      // roles = [...roles.trim()];
    }
    console.log('roles from patch--',roles);
    this.userResourceService.updateUserRoleUsingPUT(userId, {
      roles
    }).subscribe((d) => {
      console.log('d from edit role',d);
    });
  }
}
