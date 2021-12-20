import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { AccountResourceService } from 'api-lib';
import { AuthenticationService } from 'authentication-lib';
import { ErrorHandlingService } from 'common-lib';
import { UserResourceService } from 'api-lib';
import { CustomerSelectionPopupComponent } from '../../popups/customer-selection-popup/customer-selection-popup.component';
import { RolesSelectionPopupComponent } from '../../popups/roles-selection-popup/roles-selection-popup.component';
import { IntercomService } from '../../services/intercom.service';

@Component({
  selector: 'lib-new-user-screen',
  templateUrl: './new-user-screen.component.html',
  styleUrls: ['./new-user-screen.component.scss']
})
export class NewUserScreenComponent implements OnInit {

  showRoles: boolean = false;
  showCustomers: boolean = false;
  newUserForm: FormGroup;
  selectedCustomers;
  selectedRoles;
  constructor(private intercom: IntercomService,
    private authenticationService: AuthenticationService,
    private accountService: AccountResourceService,
    private userResourceService: UserResourceService,
    private dialog: MatDialog,
    public errorHandlingService: ErrorHandlingService) { }


  saveUser() {

    this.accountService.registerAccountUsingPOST({
      ... {
        "activated": true,
        "createdBy": this.authenticationService.userDTO.login,
        "login": this.newUserForm.get('email').value,
        "langKey": this.authenticationService.userDTO.langKey,
        "lastModifiedBy": this.authenticationService.userDTO.login,
        "tenantId": 4,
        "userDetails": "test user details"
      }, ...this.newUserForm.value
    }).subscribe((r) => {
      console.log(r)
      this.patchCustomers(r['id'])
      this.patchRoles(r['id'])
      this.intercom.publish('toaster', { title: 'New user is created' })
    })
  }
  ngOnInit(): void {
    this.intercom.publish('breadcrumb', 'New User')
    this.newUserForm = new FormGroup({
      firstName: new FormControl(null, [Validators.required, Validators.pattern(new RegExp(/^[a-zA-Z]+$/)), Validators.maxLength(50), Validators.minLength(3)]),
      lastName: new FormControl(null, [Validators.required, Validators.pattern(/^[a-zA-Z]+$/), Validators.maxLength(50), Validators.minLength(3)]),
      email: new FormControl(null, [Validators.email, Validators.required, Validators.pattern(/^(?:(?:[\w`~!#$%^&*\-=+;:{}'|,?\/]+(?:(?:\.(?:"(?:\\?[\w`~!#$%^&*\-=+;:{}'|,?\/\.()<>\[\] @]|\\"|\\\\)*"|[\w`~!#$%^&*\-=+;:{}'|,?\/]+))*\.[\w`~!#$%^&*\-=+;:{}'|,?\/]+)?)|(?:"(?:\\?[\w`~!#$%^&*\-=+;:{}'|,?\/\.()<>\[\] @]|\\"|\\\\)+"))@(?:[a-zA-Z\d\-]+(?:\.\w[a-zA-Z\d\-]+)*|\[\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\])$/gm), Validators.maxLength(50), Validators.minLength(3)]),
      phoneNumber: new FormControl(null, [Validators.required, Validators.maxLength(10), Validators.minLength(3)]),
      imageUrl: new FormControl('https://cdn-icons-png.flaticon.com/512/147/147144.png', [Validators.required, Validators.maxLength(10), Validators.minLength(3)]),
      userDetails: new FormControl('userDetails', [Validators.maxLength(100)]),
      userRoles: new FormControl(''),
      selectedCustomers: new FormControl(null, [Validators.required]),
      tenantId: new FormControl(4)
    });
    setInterval(() => {
      console.log(this.errorHandlingService.getErrorMsgsForFields(this.newUserForm.get('firstName')))
    }, 5000)

  }
  get formControls() { return this.newUserForm.controls; }
  onRolesClicked() {
    let dialogRef = this.dialog.open(RolesSelectionPopupComponent, {});
    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed', result);
      this.newUserForm.patchValue({ userRoles: result.name })
      this.selectedRoles = result;
    });
  }

  onCustomerClicked() {
    let dialogRef = this.dialog.open(CustomerSelectionPopupComponent, {});
    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed', result);
      this.selectedCustomers = result
      this.newUserForm.patchValue({ selectedCustomers: result.map(r => r.name).join(', ') })
    });
  }
  onRolesSelection($event) {
    console.log($event)
  }

  onCustomersSelection($event) {
    console.log($event)
  }

  patchCustomers(userId = 3207) {

    this.userResourceService.updateUserCustomerUsingPUT({ customers: this.selectedCustomers.map(c => c.name) }, userId).subscribe((d) => {
      console.log(d)
    })
  }
  patchRoles(userId = 3207) {
    this.userResourceService.updateUserRoleUsingPUT(userId, { roles: [this.selectedRoles].map(r => r.name) }).subscribe((d) => {
      console.log(d)
    })
  }
}
