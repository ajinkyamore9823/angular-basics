import { Component, OnDestroy, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { RoleGroupAuthoritiesDTO, UserDetailDTO, UserResourceService } from 'api-lib';
import { emailValidator, ErrorHandlingService, PopupComponent, UserAuthority } from 'common-lib';
import { Subscription } from "rxjs";
import { CustomerSelectionPopupComponent } from '../../popups/customer-selection-popup/customer-selection-popup.component';
import { RolesSelectionPopupComponent } from '../../popups/roles-selection-popup/roles-selection-popup.component';
import { TOASTER_TYPES, IntercomService, COMPONENT_STATE } from 'common-lib';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'lib-edit-user-screen',
  templateUrl: './edit-user-screen.component.html',
  styleUrls: ['./edit-user-screen.component.scss']
})
export class EditUserScreenComponent implements OnInit, OnDestroy {
 /*
    // jscpd:ignore-start
  */
  PLEASE_FILL_DETAILS = 'USER_MANAGEMENT.EDIT_USER.PLEASE_FILL_DETAILS';
  PLEASE_FILL_INFO_FOR = 'USER_MANAGEMENT.EDIT_USER.PLEASE_FILL_INFO_FOR';
  FORM_VALIDATION_FAILED = 'USER_MANAGEMENT.EDIT_USER.FORM_VALIDATION_FAILED';
  ENTER_VALID_DATA = 'USER_MANAGEMENT.EDIT_USER.ENTER_VALID_DATA';
  USER_UPDATED = 'USER_MANAGEMENT.EDIT_USER.USER_UPDATED';
  HAS_BEEN_UPDATED = 'USER_MANAGEMENT.EDIT_USER.HAS_BEEN_UPDATED';
  SUCCESS = 'USER_MANAGEMENT.EDIT_USER.SUCCESS';
  UPDATE_SUCCESS = 'USER_MANAGEMENT.EDIT_USER.UPDATE_SUCCESS';
  FAILED_UPDATE_USER = 'USER_MANAGEMENT.EDIT_USER.FAILED_UPDATE_USER';
  THERE_IS_ERROR = 'USER_MANAGEMENT.EDIT_USER.THERE_IS_ERROR';
  ACCESS_DENIED = 'USER_MANAGEMENT.EDIT_USER.ACCESS_DENIED';
  DOSENT_HAVE_PERMISSION = 'USER_MANAGEMENT.EDIT_USER.DOSENT_HAVE_PERMISSION';
  PLEASE_WAIT = 'USER_MANAGEMENT.EDIT_USER.PLEASE_WAIT';
  UPDATING_USER = 'USER_MANAGEMENT.EDIT_USER.UPDATING_USER';
  FILL_REQUIRED = 'ROLE_MANAGEMENT.EDIT_ROLE.FILL_REQUIRED';

  selectedCustomerSubscription: Subscription;
  selectedCustomerId;
  showRoles = false;
  showCustomers = false;
  userModel: any;
  updateUserForm: UntypedFormGroup;
  // newUserForm: FormGroup;
  roles: any;
  customers: any;
  selectedRoles: any;
  selectedUser;
  missedFields = [];
  allRoles: any;
  isBusy = false;
  savedUserMobileCode;
  selectedCountry;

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
    public errorHandlingService: ErrorHandlingService, private activatedRoute: ActivatedRoute, private translateService: TranslateService) { }

  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }

  ngOnInit(): void {

    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data?.customerId
      if (this.selectedCustomerId) {
        this.userResourceService.rolesWithAuthorityGroupsUsingGET(this.selectedCustomerId).subscribe(roles => {
          this.allRoles = [...roles];
        });
      }
    });

    this.selectedUser = this.intercom.getPersist('selectedUser');
    this.intercom.setComponentState('lib-customer-selection-dropdown', COMPONENT_STATE.DISABLED);
    // this.intercom.selectedUser.subscribe(d => { this.selectedUser = d; });
    this.intercom.setSelectedModule('user-mgmt');
    
    this.updateUserForm = new UntypedFormGroup({
      firstName: new UntypedFormControl(null, [Validators.required, Validators.pattern(new RegExp(/^(?=[a-zA-Z])([- a-zA-Z]+[a-zA-Z])?$/)),
      Validators.required, Validators.pattern(new RegExp(/^[a-zA-Z ]+$/)), Validators.maxLength(50), Validators.minLength(3)]),
      lastName: new UntypedFormControl(null, [Validators.required, Validators.pattern(new RegExp(/^(?=[a-zA-Z])([- a-zA-Z]+[a-zA-Z])?$/)),
      Validators.required, Validators.pattern(new RegExp(/^[a-zA-Z ]+$/)), Validators.maxLength(50), Validators.minLength(3)]),
      email: new UntypedFormControl({ value: null, disabled: true },
        [Validators.email, Validators.required, emailValidator, Validators.maxLength(50), Validators.minLength(3)]),
      phoneNo: new UntypedFormControl(null, [Validators.maxLength(13), Validators.pattern(new RegExp(/^[+]?[0-9 ]+$/)), Validators.minLength(10)]),
      // imageUrl: new FormControl('https://cdn-icons-png.flaticon.com/512/147/147144.png',
      //   [Validators.required, Validators.maxLength(10), Validators.minLength(3)]),
      // userDetails: new FormControl(null, [Validators.required, Validators.maxLength(100), Validators.minLength(3)]),
      roles: new UntypedFormControl(null, [Validators.required]),
      customers: new UntypedFormControl(null, [Validators.required]),
      tenantId: new UntypedFormControl(2)
    });
    
    this.userModel = this.selectedUser;

    this.savedUserMobileCode = {
      dialCode: this.selectedUser.dialCode || '+1',
      countryCode: this.selectedUser.countryCode || 'US'
    }
    this.updateUserForm.patchValue(this.selectedUser);
    
    if (!this.selectedUser) {
      this.activatedRoute.paramMap.subscribe((params: ParamMap) => {
        const userId = +params.get('userId');
        // if (userId === 0) {
          // this.router.navigateByUrl('/screens/identity-and-governance/customer-selection');
        // } else {
        if(userId != 0){

          this.userResourceService.getUserDetailsByIdUsingGET(userId).subscribe((userDetails: any) => {
            this.intercom.setPersist('selectedUser', userDetails);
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
      if (result && Array.isArray(result)) {
        this.roles = result;
        this.updateUserForm.patchValue({
          roles: result.map((r: {
            name: any;
          }) => r.name).join(', ')
        });
      }
    });
  }

  onCustomerClicked() {
    const dialogRef = this.dialog.open(CustomerSelectionPopupComponent, {
      data: {
        customers: this.customers || this.selectedUser.customers
      }
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.customers = result;
        this.updateUserForm.patchValue({
          customers: result.map((r: {
            name: any;
          }) => r.name).join(', ')
        });
      }
    });
  }

  validate() {
    this.missedFields = [];
    if (this.updateUserForm.invalid) {
      this.updateUserForm.markAllAsTouched();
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
    const updated_please_fill_details =  this.translateService.instant(this.PLEASE_FILL_DETAILS);
    const updated_please_fill_info_for =  this.translateService.instant(this.PLEASE_FILL_INFO_FOR);
    const updated_form_validation_failed =  this.translateService.instant(this.FORM_VALIDATION_FAILED);
    const updated_enter_valid_data =  this.translateService.instant(this.ENTER_VALID_DATA);
    const updated_user_updated =  this.translateService.instant(this.USER_UPDATED);
    const updated_has_been_updated =  this.translateService.instant(this.HAS_BEEN_UPDATED);
    const updated_success =  this.translateService.instant(this.SUCCESS);
    const updated_update_success =  this.translateService.instant(this.UPDATE_SUCCESS);
    const updated_please_wait =  this.translateService.instant(this.PLEASE_WAIT);
    const updated_updating_user =  this.translateService.instant(this.UPDATING_USER);
    const updated_fill_required =  this.translateService.instant(this.FILL_REQUIRED);

    if (!this.validate()) {
      this.intercom.showToaster(updated_please_fill_details, updated_fill_required, TOASTER_TYPES.ERROR);
      return;
    }
    
    if (this.isBusy) {
      return;
    }
  
    const restoreConfirmPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "USER_MANAGEMENT.EDIT_USER.CONFIRM_EDIT_USER",
        description: `USER_MANAGEMENT.EDIT_USER.CONFIRM_EDIT_DESC`,
        confirmationMsg: 'COMMON.CONFIRM_MSG',
        confirmButtonText: 'COMMON.YES',
        type: TOASTER_TYPES.CONFIRMATION
      }
    });
  
    restoreConfirmPopup.afterClosed().subscribe((result) => {
      if (result?.data === "success") {
        this.intercom.showToaster(updated_please_wait, updated_updating_user, TOASTER_TYPES.LOADING, 30);
        this.isBusy = true;
  
        this.userResourceService.updateUserUsingPUT(this.userModel.userId, {
          ...this.userModel,
          ...this.updateUserForm.value,
          countryCode: this.selectedCountry?.countryCode || '+1',
          dialCode: this.selectedCountry?.dialCode || 'US',
        }).subscribe((d) => {
  
          this.patchCustomers(this.userModel.userId);
          this.patchRoles(this.userModel.userId);
          setTimeout(() => {
            if (this.userModel) {
              this.userResourceService.getUserDetailsByIdUsingGET(this.userModel.userId).subscribe((userDetails: any) => {
                this.intercom.setPersist('selectedUser', userDetails);
                localStorage.removeItem('backupCustomers');
                localStorage.removeItem('backupRoles');
                this.intercom.showToaster(updated_success, updated_update_success, TOASTER_TYPES.SUCCESS);
                this.isBusy = false;
              });
            }
            if (this.intercom.model.selectedModule === 'user-mgmt') {
              this.goBack();
            }
          }, 1000);
        }, e => {
          this.isBusy = false;
          let title = this.translateService.instant(this.FAILED_UPDATE_USER);
          let desc = this.translateService.instant(this.THERE_IS_ERROR);
          if (e.status === 403) {
            title = this.translateService.instant(this.ACCESS_DENIED);
            desc = this.translateService.instant(this.DOSENT_HAVE_PERMISSION);
          }
          this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
        });
      }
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
    this.userResourceService.updateUserCustomerUsingPUT({
      customers
    }, userId).subscribe((d) => {
    });
  }

  patchRoles(userId: number) {
    let roles = this.updateUserForm.get('roles').value;
    if (roles instanceof Array) { } else {
      roles = roles.split(',').map(s => s.trim());
      // roles = [...roles.trim()];
    }
    this.userResourceService.updateUserRoleUsingPUT(userId, {
      roles
    }).subscribe((d) => {
    });
  }

  changeCountryCode(event) {
    this.selectedCountry = event;
    this.updateUserForm.get('phoneNo').setValidators([Validators.minLength(event.minMobileNumber), Validators.maxLength(event.maxMobileNumber)]);
    this.updateUserForm.get('phoneNo').updateValueAndValidity();
  }
}
  /*
    // jscpd:ignore-end
  */
