import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { AccountResourceService, CustomerDTO } from 'api-lib';
import { AuthenticationService } from 'authentication-lib';
import { emailValidator, ErrorHandlingService } from 'common-lib';
import { UserResourceService } from 'api-lib';
import { CustomerSelectionPopupComponent } from '../../popups/customer-selection-popup/customer-selection-popup.component';
import { RolesSelectionPopupComponent } from '../../popups/roles-selection-popup/roles-selection-popup.component';
import { IntercomService } from '../../services/intercom.service';
import { Router } from '@angular/router';


@Component({
  selector: 'lib-new-customer-screen',
  templateUrl: './new-customer-screen.component.html',
  styleUrls: ['./new-customer-screen.component.scss']
})
export class NewCustomerScreenComponent implements OnInit {

  showCustomers = false;
  newCustomerForm: FormGroup;


  constructor(
    private intercom: IntercomService,
    private userResourceService: UserResourceService,
    private dialog: MatDialog,
    public errorHandlingService: ErrorHandlingService, private router: Router ) { }

  ngOnInit(): void {
    this.intercom.publish('breadcrumb', 'New Customer');
    this.newCustomerForm = new FormGroup({
      customerName: new FormControl(null, [Validators.required, Validators.maxLength(50), Validators.minLength(3)]),
      email: new FormControl(null, [Validators.email, Validators.required, emailValidator]),
      phoneNumber: new FormControl(null, [Validators.required, Validators.maxLength(13), Validators.pattern(new RegExp(/^[+]?[0-9 ]+$/)), Validators.minLength(10)]),
      location: new FormControl(null, [Validators.required, Validators.maxLength(100)])
    });

  }

  get formControls() {
    return this.newCustomerForm.controls;
  }

  saveCustomer() {
    if (this.newCustomerForm.invalid) {
      this.newCustomerForm.markAllAsTouched();
      return;
    }
    let requestObj: CustomerDTO | any;
    requestObj = {
      "name": this.formControls.customerName.value,
      "contactNo": this.formControls.phoneNumber.value,
      "email": this.formControls.email.value,
      "isActive": true,
      "location": this.formControls.location.value
    }
    this.userResourceService.createCustomerUsingPOST(requestObj).subscribe((resp)=>{
      console.log("Customer Created Successfully.", resp);
      this.router.navigate(['customer-details']);
      // this.intercom.setSelectedCustomer(requestObj);
    });
    console.log("Final object to be sent to backend.", requestObj);
  }

  
  onCustomersSelection($event) {
    console.log($event);
  }

}
