import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AccountResourceService } from 'api-lib';
import { AuthenticationService } from 'authentication-lib';
import { ErrorHandlingService } from 'common-lib';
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

  constructor(private intercom: IntercomService, private authenticationService: AuthenticationService, private accountService: AccountResourceService, public errorHandlingService: ErrorHandlingService) { }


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
    })
  }
  ngOnInit(): void {
    this.intercom.publish('breadcrumb', 'New User')
    this.newUserForm = new FormGroup({
      firstName: new FormControl(null, [Validators.required, Validators.maxLength(50), Validators.minLength(3)]),
      lastName: new FormControl(null, [Validators.required, Validators.maxLength(50), Validators.minLength(3)]),
      email: new FormControl(null, [Validators.email, Validators.required, Validators.maxLength(50), Validators.minLength(3)]),
      phoneNumber: new FormControl(null, [Validators.required, Validators.maxLength(10), Validators.minLength(3)]),
      imageUrl: new FormControl('https://cdn-icons-png.flaticon.com/512/147/147144.png', [Validators.required, Validators.maxLength(10), Validators.minLength(3)]),
      userDetails: new FormControl(null, [Validators.required, Validators.maxLength(100), Validators.minLength(3)]),
      userRoles: new FormControl(''),
      selectedCustomers: new FormControl(null, [Validators.required]),
      tenantId: new FormControl(4)
    });
  }
  get formControls() { return this.newUserForm.controls; }
  onRolesClicked() {
    this.showRoles = !this.showRoles
  }

  onCustomerClicked() {
    this.showCustomers = !this.showCustomers
  }
  onRolesSelection($event) {
    console.log($event)
  }

  onCustomersSelection($event) {
    console.log($event)
  }
}
