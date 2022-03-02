import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CustomerDetailsDTO, CustomerDTO, CustomerInfoDTO, CustomerSummaryDTO, UserResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { Utility } from '../../utility';

@Component({
  selector: 'lib-customer-details-screen',
  templateUrl: './customer-details-screen.component.html',
  styleUrls: ['./customer-details-screen.component.scss']
})
export class CustomerDetailsScreenComponent implements OnInit {

  constructor(private profileService: UserResourceService, private intercom: IntercomService, private router: Router) { }
  selectedCustomer;
  listOptions = {
    sortKeys: ['name'],
    sortLabels: ['Customer Name'],
    list: [{}],
    onSelectItem: this.onSelecttTem.bind(this)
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

  onSelecttTem(customer) {
    if (customer.customerId) {
      this.profileService.getCustomersByIdUsingGET(customer.customerId).subscribe((customerDetails: any) => {
        this.intercom.selectedCustomer = customerDetails;
      });
    } else {
      this.intercom.selectedCustomer = customer;
    }
  }


  ngOnInit(): void {
    this.intercom.getISub('selectedCustomer').subscribe(d => {
      this.selectedCustomer = d;
    });

    this.intercom.setSelectedModule('customer-mgmt');
    this.profileService.getCustomersUsingGET().subscribe((customers: CustomerInfoDTO[]) => {
      const customerList = customers;
      customerList.map((cust: any) => {
        if (!cust.imageUrl) {
          cust.imageUrl = Utility.getCustomerProfileLetters(cust.name);
        }
      });
      this.listOptions = { ...this.listOptions, list: customerList };
      if (!this.selectedCustomer) {
        this.intercom.selectedCustomer = customerList[0];
        this.selectedCustomer = customerList[0];
      }
      console.log('all customers', customers);
    });

    this.profileService.getSummaryByIdUsingGET(this.selectedCustomer.customerId).subscribe((customerSummary) => {
      this.selectedCustomer = customerSummary;
      if (!this.selectedCustomer.imageUrl) {
        this.selectedCustomer.imageUrl = Utility.getCustomerProfileLetters(this.selectedCustomer.name);
      }
    });


  }



}
