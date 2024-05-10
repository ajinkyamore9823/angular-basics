import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { AccountResourceService } from 'api-lib';
import { AuthenticationService } from 'authentication-lib';
import {  emailValidator, ErrorHandlingService, UserAuthority } from 'common-lib';
import { UserResourceService } from 'api-lib';
import { CustomerSelectionPopupComponent } from '../../popups/customer-selection-popup/customer-selection-popup.component';
import { RolesSelectionPopupComponent } from '../../popups/roles-selection-popup/roles-selection-popup.component';
import { IntercomService, COMPONENT_STATE } from 'common-lib';
import { Router } from '@angular/router';
import { TOASTER_TYPES } from 'common-lib';
import { Subscription } from "rxjs";
@Component({
  selector: 'lib-new-user-screen',
  templateUrl: './new-user-screen.component.html',
  styleUrls: ['./new-user-screen.component.scss']
})
export class NewUserScreenComponent implements OnInit, OnDestroy {
  selectedCustomerSubscription: Subscription;
  selectedCustomerId;
  showRoles = false;
  showCustomers = false;
  newUserForm: FormGroup;
  selectedCustomers;
  selectedRoles: any = [];
  roles; missedFields = [];
  isBusy = false;
  allRoles: any;
  contentOptions = {
    createBtn: 'USER_MANAGEMENT.NEW_USER.CREATE_USER',
    cancleBtn: 'USER_MANAGEMENT.NEW_USER.CANCEL',
    tab: ['USER_MANAGEMENT.NEW_USER.NEW_USER'],
    onCreateClicked: this.saveUser.bind(this),
    onCancleClicked: this.goBack.bind(this),
    permissions:[UserAuthority.USER.CREATE_USER,UserAuthority.USER.CREATE_USER],
  };

  constructor(private intercom: IntercomService,
              private authenticationService: AuthenticationService,
              private accountService: AccountResourceService,
              private userResourceService: UserResourceService,
              private dialog: MatDialog,
              public errorHandlingService: ErrorHandlingService, private router: Router) { }

  validate() {
    this.missedFields = [];
    this.newUserForm.markAllAsTouched();
    if (this.getVal('firstName').length === 0 ||
        this.getVal('lastName').length === 0 ||
        this.getVal('email').length === 0 ||
        this.getVal('selectedCustomers').length === 0 ||
        this.getVal('userRoles').length === 0) {
      return false;
    }
    return true;
  }

  getVal(key) {
    const v = this.newUserForm.get(key).value || '';
    console.log(key, v);
    if (v.length === 0) { this.missedFields.push(key); }
    return v;
  }

  saveUser() {
    if (!this.validate()) {

      console.log(this.newUserForm.hasError);
      this.intercom.showToaster('Please fill missing details', `Please fill information for ${this.missedFields.join(', ')} `, TOASTER_TYPES.ERROR);
      return;
    }
    if (this.newUserForm.invalid) {
      this.intercom.showToaster('Form validation failed', 'Please enter valid data for input fields', TOASTER_TYPES.ERROR);
      return;
    }

    this.intercom.showToaster('Please wait', `Creating new user !`, TOASTER_TYPES.LOADING, 30);

    if (this.isBusy) {
      return;
    }
    this.isBusy = true;
    this.accountService.registerAccountUsingPOST({
      ...{
        activated: true,
        createdBy: this.authenticationService.userDTO.login,
        login: this.newUserForm.get('email').value,
        langKey: this.authenticationService.userDTO.langKey,
        lastModifiedBy: this.authenticationService.userDTO.login,
        tenantId: 4,
        userDetails: 'test user details'
      },
      ...this.newUserForm.value
    }).subscribe((r) => {
      console.log('new user data', r);
      this.patchCustomers(r.id);
      this.patchRoles(r.id);
      this.intercom.showToaster('Success', `User created successfully !`, TOASTER_TYPES.SUCCESS);
      this.isBusy = false;
      setTimeout(() => {
        localStorage.removeItem('backupCustomers');
        localStorage.removeItem('backupRoles');
        this.intercom.publish('updateUserList', null);
        if (this.intercom.model.selectedModule === 'user-mgmt') {
          this.router.navigateByUrl('/screens/user-mgmt/user-details');
        }
      }, 1000);
    }, (err) => {
      this.isBusy = false;
            let title = "User creation failed";
let desc = `${err?.error?.detail}`;
if(err.status === 403){
  title = "Access Denied"
  desc = "Your current role doesn’t have permission to perform the respective action please contact the administrator"
}
      this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
      // console.log("err in creating customer",err)
    });
  }

  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }

  ngOnInit(): void {
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data.customerId;
      this.userResourceService.rolesWithAuthorityGroupsUsingGET(this.selectedCustomerId).subscribe(roles => {
        this.allRoles = [...roles];
      });
    });
    this.intercom.setSelectedModule('user-mgmt');
    this.intercom.setComponentState('lib-customer-selection-dropdown', COMPONENT_STATE.DISABLED);
    this.newUserForm = new FormGroup({
      firstName: new FormControl(null, [Validators.required, Validators.pattern(new RegExp(/^(?=[a-zA-Z])([- a-zA-Z]+[a-zA-Z])?$/)),
                                        Validators.required, Validators.pattern(new RegExp(/^[a-zA-Z ]+$/)), Validators.maxLength(255), Validators.minLength(3)]),
      lastName: new FormControl(null, [Validators.required, Validators.pattern(new RegExp(/^(?=[a-zA-Z])([- a-zA-Z]+[a-zA-Z])?$/)),
                                       Validators.required, Validators.pattern(new RegExp(/^[a-zA-Z ]+$/)), Validators.maxLength(255), Validators.minLength(3)]),
      email: new FormControl(null, [Validators.email, Validators.required, emailValidator, Validators.maxLength(50), Validators.minLength(3)]),
      phoneNumber: new FormControl(null, [Validators.maxLength(13), Validators.pattern(new RegExp(/^[+]?[0-9 ]+$/)), Validators.minLength(10)]),
      // imageUrl: new FormControl('https://cdn-icons-png.flaticon.com/512/147/147144.png', [Validators.maxLength(10), Validators.minLength(3)]),
      // userDetails: new FormControl('userDetails', [Validators.maxLength(100)]),
      userRoles: new FormControl(null, [Validators.required]),
      selectedCustomers: new FormControl(null, [Validators.required]),
      tenantId: new FormControl(2)
    });
    if (!this.intercom.getPersist('selectedCustomer')) {
      // this.router.navigateByUrl('/screens/user-mgmt/customer-selection');
    }
    
  }

  checkMultipleSpace(ele) {
    ele.value = ele.value.replace(/ {2,}/g, ' ').trim();
  }
  
  get formControls() {
    return this.newUserForm.controls;
  }
  goBack() {
    localStorage.removeItem('backupCustomers');
    localStorage.removeItem('backupRoles');
    window.history.back();
    // this.router.navigateByUrl('/screens/user-mgmt/user-details')
  }

 
  onRolesClicked(){
    const dialogRef = this.dialog.open(RolesSelectionPopupComponent, { data: { roles: this.selectedRoles || [] , allRoles: this.allRoles } });
    dialogRef.afterClosed().subscribe(result => {

      console.log('The dialog was closed', result);
      // this.intercom.setPersist('customersVal',result);
      this.selectedRoles = result;
      this.newUserForm.patchValue({ userRoles: result.map(r => r.name).join(', ') });
    });
  }

  onCustomerClicked() {
    const dialogRef = this.dialog.open(CustomerSelectionPopupComponent, {
        data: {
        customers: this.selectedCustomers || []
      }
    });
    dialogRef.afterClosed().subscribe(result => {

      console.log('The dialog was closed', result);
      // this.intercom.setPersist('customersVal',result);
      this.selectedCustomers = result;
      this.newUserForm.patchValue({ selectedCustomers: result.map(r => r.name).join(', ') });

    });
  }

  onRolesSelection($event) {
    console.log($event);
  }

  onCustomersSelection($event) {
    console.log($event);
  }

  patchCustomers(userId) {
    this.intercom.showToaster('Please wait', `Attaching customers...`, TOASTER_TYPES.LOADING, 60);
    this.userResourceService.updateUserCustomerUsingPUT({
      customers: this.selectedCustomers.map(c => c.name)
    }, userId).subscribe((d) => {
      console.log(d);
    });
  }

  patchRoles(userId) {
    this.intercom.showToaster('Please wait', `Attaching customers...`, TOASTER_TYPES.LOADING, 90);
    this.userResourceService.updateUserRoleUsingPUT(userId, { roles: this.selectedRoles.map(r => r.name) }).subscribe((d) => {
      console.log('d from role',d);
    });
  }
}
