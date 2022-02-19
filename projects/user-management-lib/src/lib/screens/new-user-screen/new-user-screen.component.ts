import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { AccountResourceService } from 'api-lib';
import { AuthenticationService } from 'authentication-lib';
import { emailValidator, ErrorHandlingService } from 'common-lib';
import { UserResourceService } from 'api-lib';
import { CustomerSelectionPopupComponent } from '../../popups/customer-selection-popup/customer-selection-popup.component';
import { RolesSelectionPopupComponent } from '../../popups/roles-selection-popup/roles-selection-popup.component';
import { IntercomService, COMPONENT_STATE } from 'common-lib';
import { Router } from '@angular/router';
import { TOASTER_TYPES } from 'common-lib';

@Component({
  selector: 'lib-new-user-screen',
  templateUrl: './new-user-screen.component.html',
  styleUrls: ['./new-user-screen.component.scss']
})
export class NewUserScreenComponent implements OnInit {

  showRoles = false;
  showCustomers = false;
  newUserForm: FormGroup;
  selectedCustomers;
  selectedRoles: any = [];
  roles; missedFields = []
  isBusy = false;
  constructor(private intercom: IntercomService,
    private authenticationService: AuthenticationService,
    private accountService: AccountResourceService,
    private userResourceService: UserResourceService,
    private dialog: MatDialog,
    public errorHandlingService: ErrorHandlingService, private router: Router) { }

  validate() {
    this.missedFields = []
    this.newUserForm.markAllAsTouched()
    if (this.getVal("firstName").length === 0 || this.getVal("lastName").length === 0 || this.getVal("email").length === 0 || this.getVal("selectedCustomers").length === 0 || this.getVal("userRoles").length === 0) {
      return false;
    }
    return true;
  }
  getVal(key) {

    const v = this.newUserForm.get(key).value || ""
    console.log(key, v)
    if (v.length === 0) { this.missedFields.push(key) }
    return v;
  }
  saveUser() {

    if (!this.validate()) {
      console.log(this.newUserForm.hasError)
      this.intercom.publish('toaster', {
        title: 'Please fill missing details',
        description: `Please fill information for ${this.missedFields.join(", ")} `,
        type: TOASTER_TYPES.ERROR

      })
      return;
    }

    this.intercom.publish('toaster', {
      title: 'Please wait',
      description: `Creating new user !`,
      type: TOASTER_TYPES.LOADING,
      progressPercent: 30
    })

    if (this.isBusy) {
      return;
    }
    this.isBusy = true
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
      console.log("new user data", r)
      this.patchCustomers(r['id'])
      this.patchRoles(r['id'])
      this.intercom.publish('toaster', {
        title: 'Success',
        description: `User created successfully !`,
        type: TOASTER_TYPES.SUCCESS
      })
      this.isBusy = false
      setTimeout(() => {
        this.intercom.publish('updateUserList', null)
        if (this.intercom.model["selectedModule"] === "user-mgmt")
          this.router.navigateByUrl('/screens/user-mgmt/user-details/' + this.intercom.model["selectedCustomer"].customerId + "?userId=" + r["id"])
      }, 1000);
    }, (err) => {
      this.isBusy = false;
      this.intercom.publish('toaster', {
        title: err?.error?.status,
        description: `User creation failed due to "${err?.error?.message}"`,
        type: TOASTER_TYPES.ERROR
      })
      // console.log("err in creating customer",err)
    })
  }

  ngOnInit(): void {
    this.intercom.publish('breadcrumb', 'New User');
    this.intercom.setSelectedModule('user-mgmt');
    this.intercom.setComponentState('lib-customer-selection-dropdown', COMPONENT_STATE.DISABLED);
    this.newUserForm = new FormGroup({
      firstName: new FormControl(null, [Validators.required, Validators.pattern(new RegExp(/^[a-zA-Z]+$/)), Validators.maxLength(50), Validators.minLength(3)]),
      lastName: new FormControl(null, [Validators.required, Validators.pattern(new RegExp(/^[a-zA-Z]+$/)), Validators.maxLength(50), Validators.minLength(3)]),
      email: new FormControl(null, [Validators.email, Validators.required, emailValidator, Validators.maxLength(50), Validators.minLength(3)]),
      phoneNumber: new FormControl(null, [Validators.maxLength(13), Validators.pattern(new RegExp(/^[+]?[0-9 ]+$/)), Validators.minLength(10)]),
      imageUrl: new FormControl('https://cdn-icons-png.flaticon.com/512/147/147144.png', [Validators.maxLength(10), Validators.minLength(3)]),
      userDetails: new FormControl('userDetails', [Validators.maxLength(100)]),
      userRoles: new FormControl(''),
      selectedCustomers: new FormControl(null, [Validators.required]),
      tenantId: new FormControl(4)
    });
    if (!this.intercom.model["selectedCustomer"]) {
      this.router.navigateByUrl("/screens/user-mgmt/customer-selection")
    }
    this.userResourceService.rolesWithAuthorityGroupsUsingGET().subscribe(roles => {
      this.roles = roles;
    });
  }

  get formControls() {
    return this.newUserForm.controls;
  }
  goBack() {
    window.history.back()
  }

  onRolesClicked() {
    const dialogRef = this.dialog.open(RolesSelectionPopupComponent, { data: { roles: this.roles } });
    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed', result);
      this.newUserForm.patchValue({
        userRoles: result.name
      });
      this.selectedRoles = result;
    });
  }

  onCustomerClicked() {
    const dialogRef = this.dialog.open(CustomerSelectionPopupComponent, {});
    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed', result);
      this.selectedCustomers = result
      this.newUserForm.patchValue({ selectedCustomers: result.map(r => r.name).join(', ') })
    });
  }

  onRolesSelection($event) {
    console.log($event);
  }

  onCustomersSelection($event) {
    console.log($event);
  }

  patchCustomers(userId) {
    this.intercom.publish('toaster', {
      title: 'Please wait',
      description: `Attaching customers...`,
      type: TOASTER_TYPES.LOADING,
      progressPercent: 60
    })
    this.userResourceService.updateUserCustomerUsingPUT({
      customers: this.selectedCustomers.map(c => c.name)
    }, userId).subscribe((d) => {
      console.log(d);
    });
  }

  patchRoles(userId) {
    this.intercom.publish('toaster', {
      title: 'Please wait',
      description: `Attaching customers...`,
      type: TOASTER_TYPES.LOADING,
      progressPercent: 90
    })
    this.userResourceService.updateUserRoleUsingPUT(userId, { roles: [this.selectedRoles].map(r => r.name) }).subscribe((d) => {
      console.log(d)
    })
  }
}
