import { Component, OnInit } from '@angular/core';
import { UserResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { Utility } from '../../utility';

@Component({
  selector: 'lib-customer-details-screen',
  templateUrl: './customer-details-screen.component.html',
  styleUrls: ['./customer-details-screen.component.scss']
})
export class CustomerDetailsScreenComponent implements OnInit {

  constructor(private profileService: UserResourceService, private ics: IntercomService) { }
  selectedCustomer;

  ngOnInit(): void {
    this.ics.setSelectedModule('customer-details');
    this.ics.getISub('selectedCustomer').subscribe((customer) => {
      console.log('Customer ID is ', customer.customerId);
      this.profileService.getSummaryByIdUsingGET(customer.customerId).subscribe((customerSummary)=> {
        this.selectedCustomer = customerSummary;
        if (!this.selectedCustomer.imageUrl) {
          this.selectedCustomer.imageUrl = Utility.getCustomerProfileLetters(this.selectedCustomer.name);
        }
      });
      this.selectedCustomer = customer;
    });
    this.ics.publish('breadcrumb', 'Customer Management > Customer Details');
  }

  changeBreadcrumb(breadcrumb) {
    console.log(breadcrumb.tab)
    this.ics.publish('breadcrumb', 'Customer Management > ' + breadcrumb.tab.textLabel);
  }
}
