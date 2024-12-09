import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { AssignCustomerDTO, CustomerDTO } from 'api-lib';
import { IntercomService, emailValidator, ErrorHandlingService, TOASTER_TYPES, MenuService, UserAuthority, LocalStorageService } from 'common-lib';
import { UserResourceService } from 'api-lib';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';


@Component({
  selector: 'lib-new-customer-screen',
  templateUrl: './new-customer-screen.component.html',
  styleUrls: ['./new-customer-screen.component.scss']
})
export class NewCustomerScreenComponent implements OnInit {

  PLEASE_FILL_DETAILS = 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER.PLEASE_FILL_DETAILS';
  FILL_INFO_FOR = 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER.FILL_INFO_FOR';
  FORM_VALIDATION_FAILED = 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER.FORM_VALIDATION_FAILED';
  ENTER_VALID_DATA = 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER.ENTER_VALID_DATA';
  PLEASE_WAIT = 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER.PLEASE_WAIT';
  CREATING_NEW_CUSTOMER = 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER.CREATING_NEW_CUSTOMER';
  SUCCESS = 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER.SUCCESS';
  CUSTOMER_CREATED_SUCCESS = 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER.CUSTOMER_CREATED_SUCCESS';
  CUSTOMER_CREATION_FAILED = 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER.CUSTOMER_CREATION_FAILED';
  CUSTOMER_CREATION_FAILED_DUE = 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER.CUSTOMER_CREATION_FAILED_DUE';
  ACCESS_DENIED = 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER.ACCESS_DENIED';
  NOT_HAVE_PERMISSION = 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER.NOT_HAVE_PERMISSION';


  showCustomers = false;
  newCustomerForm: UntypedFormGroup;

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
    private localStorageService: LocalStorageService,
    private translateService: TranslateService

    ) { }

  ngOnInit(): void {
    this.newCustomerForm = new UntypedFormGroup({
      customerName: new UntypedFormControl(null, [Validators.required, Validators.pattern(new RegExp(/^(?=[a-zA-Z0-9])([-. &a-zA-Z0-9]+[a-zA-Z0-9])?$/)), Validators.maxLength(30), Validators.minLength(3)]),
      email: new UntypedFormControl(null, [Validators.email, Validators.required, emailValidator]),
      phoneNumber: new UntypedFormControl(null, [Validators.maxLength(13), Validators.pattern(new RegExp(/^[+]?[0-9 ]+$/)), Validators.minLength(10)]),
      location: new UntypedFormControl(null, [Validators.required,Validators.pattern(new RegExp(/^[a-zA-Z ]+$/)), Validators.maxLength(100)])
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
    const updated_please_fill_details =  this.translateService.instant(this.PLEASE_FILL_DETAILS);
    const updated_fill_info_for =  this.translateService.instant(this.FILL_INFO_FOR);
    const updated_form_validation_failed =  this.translateService.instant(this.FORM_VALIDATION_FAILED);
    const updated_enter_valid_data =  this.translateService.instant(this.ENTER_VALID_DATA);
    const updated_please_wait =  this.translateService.instant(this.PLEASE_WAIT);
    const updated_creating_new_customer =  this.translateService.instant(this.CREATING_NEW_CUSTOMER);
    const updated_success =  this.translateService.instant(this.SUCCESS);
    const updated_customer_created_success =  this.translateService.instant(this.CUSTOMER_CREATED_SUCCESS);

    if (!this.validate()) {
      console.log(this.newCustomerForm.hasError);
      this.intercom.showToaster(updated_please_fill_details, `${updated_fill_info_for} ${this.missedFields.join(', ')} `, TOASTER_TYPES.ERROR);
      return;
    }
    if (this.newCustomerForm.invalid) {
      this.intercom.showToaster(updated_form_validation_failed, updated_enter_valid_data, TOASTER_TYPES.ERROR);
      return;
    }
  
    this.intercom.showToaster(updated_please_wait, updated_creating_new_customer, TOASTER_TYPES.LOADING, 20);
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
            this.intercom.showToaster(updated_success, updated_customer_created_success, TOASTER_TYPES.SUCCESS);
            this.router.navigate(['screens/identity-and-governance/customer-details']);
          },
          (err) => {
            console.error('Failed to map customer to user', err);
            // Handle error scenario here
          }
        );
      });
  
    }, (err) => {
      let errorDetail = err?.error?.detail||'undefined';
        let title = this.translateService.instant(this.CUSTOMER_CREATION_FAILED);
        let desc = this.translateService.instant(this.CUSTOMER_CREATION_FAILED_DUE, { errorDetail });
      if (err.status === 403) {
        title = this.translateService.instant(this.ACCESS_DENIED);
          desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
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
