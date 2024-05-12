import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { AssignCustomerDTO, CustomerDTO } from 'api-lib';
import { IntercomService, emailValidator, ErrorHandlingService, TOASTER_TYPES, MenuService, UserAuthority, LocalStorageService } from 'common-lib';
import { UserResourceService } from 'api-lib';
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
    createBtn: 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER.NEW_CUSTOMER',
    cancleBtn: 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER.CANCEL',
    tab: ["CUSTOMER_MANAGEMENT.NEW_CUSTOMER.NEW_CUSTOMER"],
    onCreateClicked: this.saveCustomer.bind(this),
    onCancleClicked: this.goBack.bind(this),
    permissions:[UserAuthority.CUSTOMER.CREATE_CUSTOMER,UserAuthority.CUSTOMER.CREATE_CUSTOMER],
  };
  missedFields = [];
  loggedUser;

  constructor(
    private intercom: IntercomService,
    private userResourceService: UserResourceService,
    private dialog: MatDialog,
    public errorHandlingService: ErrorHandlingService, private router: Router,
    public menuService: MenuService,
    private localStorageService: LocalStorageService

    ) { }

  ngOnInit(): void {
    this.newCustomerForm = new FormGroup({
      customerName: new FormControl(null, [Validators.required, Validators.pattern(new RegExp(/^(?=[a-zA-Z0-9])([-. &a-zA-Z0-9]+[a-zA-Z0-9])?$/)), Validators.maxLength(30), Validators.minLength(3)]),
      email: new FormControl(null, [Validators.email, Validators.required, emailValidator]),
      phoneNumber: new FormControl(null, [Validators.maxLength(13), Validators.pattern(new RegExp(/^[+]?[0-9 ]+$/)), Validators.minLength(10)]),
      location: new FormControl(null, [Validators.required,Validators.pattern(new RegExp(/^[a-zA-Z ]+$/)), Validators.maxLength(100)])
    });
    if (this.localStorageService.getItem('authTokens') !== null && this.localStorageService.getItem('userData') !== null) {
      this.loggedUser = JSON.parse(this.localStorageService.getItem('userData'));
  }
  }

  // hasAuthority(authority: string): boolean {
  //   const authorities = this.menuService.getClickedMenuItemAuthorities();
  //   console.log('Checking Authority:', authority, 'User Authorities:', authorities);
  //   return authorities.includes(authority);
  // }

  get formControls() {
    return this.newCustomerForm.controls;
  }

  validate() {
    this.missedFields = [];
    this.newCustomerForm.markAllAsTouched();
    if (this.getVal('customerName').length === 0 || this.getVal('email').length === 0 ) {
      return false;
    }
    // this.formControls.customerName.value = this.formControls.customerName.value.replace(/ {2,}/g, ' ').trim();
    return true;
  }

  checkMultipleSpace(ele) {
    ele.value = ele.value.replace(/ {2,}/g, ' ').trim();
  }

  getVal(key) {
    const v = this.newCustomerForm.get(key).value || '';
    console.log(key, v);
    if (v.length === 0) { this.missedFields.push(key); }
    return v;
  }


  saveCustomer() {
    if (!this.validate()) {
      console.log(this.newCustomerForm.hasError);
      this.intercom.showToaster('Please fill missing details', `Please fill information for ${this.missedFields.join(', ')} `, TOASTER_TYPES.ERROR);
      return;
    }
    if (this.newCustomerForm.invalid) {
      this.intercom.showToaster('Form validation failed', 'Please enter valid data for input fields', TOASTER_TYPES.ERROR);
      return;
    }
  
    this.intercom.showToaster('Please wait', `Creating new Customer !`, TOASTER_TYPES.LOADING, 20);
    this.newCustomerForm.markAllAsTouched();
  
    let requestObj: CustomerDTO | any;
    requestObj = {
      name: this.formControls.customerName.value,
      contactNo: this.formControls.phoneNumber.value,
      email: this.formControls.email.value,
      isActive: true,
      location: this.formControls.location.value
    };
  
    // Create the customer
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
     
  
      // Get the logged user ID
      const userId = this.loggedUser.id;
  
      // Fetch the existing list of mapped customers for the user
      this.userResourceService.getSpecificDetailsForCustomerUsingGET(userId).subscribe(customerDTO => {
        const existingCustomers = customerDTO.content.map(cust => cust.name); // Assuming 'name' is used to identify customers
  
        // Add the newly created customer to the list
        existingCustomers.push(resp.name);
  
        // Map the updated list of customers to the user
        const assignCustomerDTO: AssignCustomerDTO = {
          customers: existingCustomers
        };
        this.userResourceService.updateUserCustomerUsingPUT(assignCustomerDTO, userId).subscribe(
          () => {
            console.log('Customer mapped to user successfully');
            // Handle success scenario here
            this.intercom.setPersist('selectionCustomer', newCustomer);
            this.intercom.showToaster('Success', `Customer created successfully !`, TOASTER_TYPES.SUCCESS);
            this.router.navigate(['screens/user-mgmt/customer-details']);
          },
          (err) => {
            console.error('Failed to map customer to user', err);
            // Handle error scenario here
          }
        );
      });
  
    }, (err) => {
      let title = 'Customer Creation Failed';
      let desc = `Customer creation failed due to "${err?.error?.detail}"`;
      if (err.status === 403) {
        title = "Access Denied";
        desc = "Your current role doesn’t have permission to perform the respective action please contact the administrator";
      }
      this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
      // console.log("err in creating customer",err)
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
