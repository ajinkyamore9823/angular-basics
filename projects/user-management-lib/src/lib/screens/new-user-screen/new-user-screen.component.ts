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
import { TranslateService } from '@ngx-translate/core';
@Component({
  selector: 'lib-new-user-screen',
  templateUrl: './new-user-screen.component.html',
  styleUrls: ['./new-user-screen.component.scss']
})
export class NewUserScreenComponent implements OnInit, OnDestroy {

  PLEASE_FILL_DETAILS = 'USER_MANAGEMENT.EDIT_USER.PLEASE_FILL_DETAILS';
  PLEASE_FILL_INFO_FOR = 'USER_MANAGEMENT.EDIT_USER.PLEASE_FILL_INFO_FOR';
  FORM_VALIDATION_FAILED = 'USER_MANAGEMENT.EDIT_USER.FORM_VALIDATION_FAILED';
  ENTER_VALID_DATA = 'USER_MANAGEMENT.EDIT_USER.ENTER_VALID_DATA';
  SUCCESS = 'USER_MANAGEMENT.EDIT_USER.SUCCESS';
  ACCESS_DENIED = 'USER_MANAGEMENT.EDIT_USER.ACCESS_DENIED';
  DOSENT_HAVE_PERMISSION = 'USER_MANAGEMENT.EDIT_USER.DOSENT_HAVE_PERMISSION';
  PLEASE_WAIT = 'USER_MANAGEMENT.NEW_USER.PLEASE_WAIT';
  CREATING_NEW_USER = 'USER_MANAGEMENT.NEW_USER.CREATING_NEW_USER';
  USER_CREATED_SUCCESS = 'USER_MANAGEMENT.NEW_USER.USER_CREATED_SUCCESS';
  USER_CREATION_FAILED = 'USER_MANAGEMENT.NEW_USER.USER_CREATION_FAILED';
  ATTACHING_CUSTOMERS = 'USER_MANAGEMENT.NEW_USER.ATTACHING_CUSTOMERS';
  FILL_REQUIRED = 'ROLE_MANAGEMENT.EDIT_ROLE.FILL_REQUIRED';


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
  savedUserMobileCode;
  selectedCountry;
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
              public errorHandlingService: ErrorHandlingService, private router: Router, private translateService: TranslateService) { }

  validate() {
    this.missedFields = [];
    if (this.newUserForm.invalid) {
      this.newUserForm.markAllAsTouched();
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
    const updated_please_fill_details =  this.translateService.instant(this.PLEASE_FILL_DETAILS);
    const updated_please_fill_info_for =  this.translateService.instant(this.PLEASE_FILL_INFO_FOR);
    const updated_form_validation_failed =  this.translateService.instant(this.FORM_VALIDATION_FAILED);
    const updated_enter_valid_data =  this.translateService.instant(this.ENTER_VALID_DATA);
    const updated_please_wait =  this.translateService.instant(this.PLEASE_WAIT);
    const updated_creating_new_user =  this.translateService.instant(this.CREATING_NEW_USER);
    const updated_success =  this.translateService.instant(this.SUCCESS);
    const updated_user_created_success =  this.translateService.instant(this.USER_CREATED_SUCCESS);
    const updated_fill_required =  this.translateService.instant(this.FILL_REQUIRED);

    if (!this.validate()) {
      this.intercom.showToaster(updated_please_fill_details, updated_fill_required, TOASTER_TYPES.ERROR);
      return;
    }

    this.intercom.showToaster(updated_please_wait, updated_creating_new_user, TOASTER_TYPES.LOADING, 30);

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
        userDetails: 'test user details',
        countryCode: this.selectedCountry?.countryCode || '+1',
        dialCode: this.selectedCountry?.dialCode || 'US',
      },
      ...this.newUserForm.value
    }).subscribe((r) => {
      console.log('new user data', r);
      this.patchCustomers(r.id);
      this.patchRoles(r.id);
      this.intercom.showToaster(updated_success, updated_user_created_success, TOASTER_TYPES.SUCCESS);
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

      let title = this.translateService.instant(this.USER_CREATION_FAILED);
      let desc = `${err?.error?.detail}`;
      if (err.status === 403) {
        title = this.translateService.instant(this.ACCESS_DENIED);
        desc = this.translateService.instant(this.DOSENT_HAVE_PERMISSION);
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
      this.selectedCustomerId = data?.customerId;
      if(this.selectedCustomerId){
      this.userResourceService.rolesWithAuthorityGroupsUsingGET(this.selectedCustomerId).subscribe(roles => {
        this.allRoles = [...roles];
      });
    }
    });
    this.intercom.setSelectedModule('user-mgmt');
    this.intercom.setComponentState('lib-customer-selection-dropdown', COMPONENT_STATE.DISABLED);
    this.newUserForm = new FormGroup({
      firstName: new FormControl(null, [Validators.required, Validators.pattern(new RegExp(/^(?=[a-zA-Z])([- a-zA-Z]+[a-zA-Z])?$/)),
                                        Validators.required, Validators.pattern(new RegExp(/^[a-zA-Z ]+$/)), Validators.maxLength(50), Validators.minLength(3)]),
      lastName: new FormControl(null, [Validators.required, Validators.pattern(new RegExp(/^(?=[a-zA-Z])([- a-zA-Z]+[a-zA-Z])?$/)),
                                       Validators.required, Validators.pattern(new RegExp(/^[a-zA-Z ]+$/)), Validators.maxLength(50), Validators.minLength(3)]),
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
    
    this.savedUserMobileCode = {
      dialCode: '+1',
      countryCode: 'US'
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
    const updated_please_wait =  this.translateService.instant(this.PLEASE_WAIT);
    const updated_attaching_customers =  this.translateService.instant(this.ATTACHING_CUSTOMERS);
    this.intercom.showToaster(updated_please_wait, updated_attaching_customers, TOASTER_TYPES.LOADING, 60);
    this.userResourceService.updateUserCustomerUsingPUT({
      customers: this.selectedCustomers.map(c => c.name)
    }, userId).subscribe((d) => {
      console.log(d);
    });
  }

  patchRoles(userId) {
    const updated_please_wait =  this.translateService.instant(this.PLEASE_WAIT);
    const updated_attaching_customers =  this.translateService.instant(this.ATTACHING_CUSTOMERS);
    this.intercom.showToaster(updated_please_wait, updated_attaching_customers, TOASTER_TYPES.LOADING, 90);
    this.userResourceService.updateUserRoleUsingPUT(userId, { roles: this.selectedRoles.map(r => r.name) }).subscribe((d) => {
      console.log('d from role',d);
    });
  }

  changeCountryCode(event) {
    this.selectedCountry = event;
    this.newUserForm.get('phoneNumber').setValidators([Validators.minLength(event.minMobileNumber), Validators.maxLength(event.maxMobileNumber)]);
    this.newUserForm.get('phoneNumber').updateValueAndValidity();
  }
}
