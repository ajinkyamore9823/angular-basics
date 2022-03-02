import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { AccountResourceService, CustomerDTO } from 'api-lib';
import { AuthenticationService } from 'authentication-lib';
import { IntercomService, emailValidator, ErrorHandlingService } from 'common-lib';
import { UserResourceService } from 'api-lib';
import { CustomerSelectionPopupComponent } from '../../popups/customer-selection-popup/customer-selection-popup.component';
import { RolesSelectionPopupComponent } from '../../popups/roles-selection-popup/roles-selection-popup.component';
import { Router } from '@angular/router';


@Component({
  selector: 'lib-new-customer-screen',
  templateUrl: './new-customer-screen.component.html',
  styleUrls: ['./new-customer-screen.component.scss']
})
export class NewCustomerScreenComponent implements OnInit {

  showCustomers = false;
  newCustomerForm: FormGroup;

  contentOptions = {
    createBtn: 'Create Customer',
    cancleBtn: 'Cancel',
    tab: ['New Customer'],
    onCreateClicked: this.saveCustomer.bind(this),
    onCancleClicked: this.goBack.bind(this)
  };

  constructor(
    private intercom: IntercomService,
    private userResourceService: UserResourceService,
    private dialog: MatDialog,
    public errorHandlingService: ErrorHandlingService, private router: Router) { }

  ngOnInit(): void {
    this.intercom.setBreadcrumb('New Customer');
    this.newCustomerForm = new FormGroup({
      customerName: new FormControl(null, [Validators.required, Validators.pattern(new RegExp(/^[a-zA-Z ]+$/)), Validators.maxLength(50), Validators.minLength(3)]),
      email: new FormControl(null, [Validators.email, Validators.required, emailValidator]),
      phoneNumber: new FormControl(null, [Validators.maxLength(13), Validators.pattern(new RegExp(/^[+]?[0-9 ]+$/)), Validators.minLength(10)]),
      location: new FormControl(null, [Validators.pattern(new RegExp(/^[a-zA-Z ]+$/)), Validators.maxLength(100)])
    });
    this.intercom.setBreadcrumb('Customer Management > New Customer');

  }

  get formControls() {
    return this.newCustomerForm.controls;
  }

  saveCustomer() {
    this.newCustomerForm.markAllAsTouched();
    if (this.newCustomerForm.invalid) {

      return;
    }
    let requestObj: CustomerDTO | any;
    requestObj = {
      name: this.formControls.customerName.value,
      contactNo: this.formControls.phoneNumber.value,
      email: this.formControls.email.value,
      isActive: true,
      location: this.formControls.location.value
    };
    this.userResourceService.createCustomerUsingPOST(requestObj).subscribe((resp) => {
      console.log('Customer Created Successfully.', resp);
      let newCustomer;
      newCustomer = {
        contactNo: resp.contactNo,
        customerId: resp.id,
        email: resp.email,
        isActive: resp.isActive,
        location: resp.location,
        name: resp.name
      };

      this.intercom.setSelectedCustomer(newCustomer);
      this.router.navigate(['screens/user-mgmt/customer-details']);
    });
    console.log('Final object to be sent to backend.', requestObj);
  }


  onCustomersSelection($event) {
    console.log($event);
  }

  goBack(){
    window.history.back();
  }

}
