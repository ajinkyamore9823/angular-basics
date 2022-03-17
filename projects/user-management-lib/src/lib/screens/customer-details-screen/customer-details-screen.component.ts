import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CustomerDetailsDTO, CustomerDTO, CustomerInfoDTO, CustomerSummaryDTO, UserResourceService } from 'api-lib';
import { COMPONENT_STATE, IntercomService } from 'common-lib';
import { Utility } from '../../utility';

@Component({
  selector: 'lib-customer-details-screen',
  templateUrl: './customer-details-screen.component.html',
  styleUrls: ['./customer-details-screen.component.scss']
})
export class CustomerDetailsScreenComponent implements OnInit {

  constructor(private profileService: UserResourceService, private intercom: IntercomService, private router: Router) { }
  selectionCustomer;
  listOptions = {
    sortKeys: ['name'],
    sortLabels: ['Customer Name'],
    list: [{}],
    onSelectItem: this.onSelectItem.bind(this),
    paginationEnabled: true
  };

  mainContentOptions = {
    createBtn: 'Create Customer',
    cancleBtn: false,
    tabs: ['Customer Details'],
    onCreateClicked: this.onCreateClicked.bind(this),
    onEditClicked: this.onEditClicked.bind(this),
    afterTabSelected: this.afterTabSelected.bind(this),
  };

  onCreateClicked() {
    this.router.navigateByUrl('/screens/user-mgmt/new-customer');
  }

  onEditClicked() {
  }

  afterTabSelected(label) {

  }

  onSelectItem(customer) {
    if (customer.customerId) {
      this.profileService.getCustomersByIdUsingGET(customer.customerId).subscribe((customerDetails: any) => {
        this.intercom.setPersist('selectionCustomer', customerDetails);
        this.updateCustomerContent(customer);
      });
    } else {
      this.intercom.setPersist('selectionCustomer', customer);
      this.updateCustomerContent(customer);
    }
  }


  ngOnInit(): void {
    this.selectionCustomer = this.intercom.getPersist('selectionCustomer');
    this.intercom.setComponentState('lib-customer-selection-dropdown', COMPONENT_STATE.SHOW);
    this.intercom.setSelectedModule('customer-mgmt');
    if (this.selectionCustomer && Object.keys(this.selectionCustomer).length > 0) {
      this.updateCustomerContent(this.selectionCustomer);
    }
    this.profileService.getCustomersUsingGET().subscribe((customers: CustomerInfoDTO[]) => {
      const customerList = customers;
      customerList.map((cust: any) => {
        if (!cust.imageUrl) {
          cust.imageUrl = Utility.getCustomerProfileLetters(cust.name);
        }
      });
      this.listOptions = { ...this.listOptions, list: customerList };
      if (!this.selectionCustomer || Object.keys(this.selectionCustomer).length == 0) {
        this.intercom.setPersist('selectionCustomer', customerList[0]);
        // this.intercom.selectionCustomer = customerList[0];
        this.selectionCustomer = customerList[0];
        this.updateCustomerContent(customerList[0]);
      }
      console.log('all customers', customers);
    });
  }

  updateCustomerContent(customer) {
    this.profileService.getSummaryByIdUsingGET(customer.customerId).subscribe((customerSummary) => {
      this.selectionCustomer = customerSummary;
      if (!this.selectionCustomer.imageUrl) {
        this.selectionCustomer.imageUrl = Utility.getCustomerProfileLetters(this.selectionCustomer.name);
      }
    });
  }

}
