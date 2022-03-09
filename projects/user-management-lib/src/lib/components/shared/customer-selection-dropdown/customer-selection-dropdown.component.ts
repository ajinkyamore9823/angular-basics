import { Component, OnInit } from '@angular/core';
import { UserResourceService } from 'api-lib';
import { AuthenticationService } from 'authentication-lib';
import { IntercomService, COMPONENT_STATE } from 'common-lib';


@Component({
  selector: 'lib-customer-selection-dropdown',
  templateUrl: './customer-selection-dropdown.component.html',
  styleUrls: ['./customer-selection-dropdown.component.scss']
})
export class CustomerSelectionDropdownComponent implements OnInit {
  allCustomers = [];
  filteredCustomers = [];
  selectedCustomerId = null;
  dropdownToggle = false;
  searchModel: string;
  filteredContents;
  selectedContent;
  componentState: COMPONENT_STATE = COMPONENT_STATE.SHOW;

  constructor(
    private userResourceService: UserResourceService,
    private intercom: IntercomService,
    private authService: AuthenticationService
  ) { }

  public customerList = [
    { name: 'NY Bus Transport', users: 1000, devices: 1000, selected: true },
    { name: 'AZ Technology Inc.', users: 1000, devices: 1000 },
    { name: 'NY Bus Transport', users: 1000, devices: 1000 },
    { name: 'NY Bus Transport', users: 1000, devices: 1000 },
    { name: 'NY Bus Transport', users: 1000, devices: 1000 },
    { name: 'NY Bus Transport', users: 1000, devices: 1000 },
    { name: 'NY Bus Transport', users: 1000, devices: 1000 },
    { name: 'NY Bus Transport', users: 1000, devices: 1000 },
    { name: 'NY Bus Transport', users: 1000, devices: 1000 },
    { name: 'NY Bus Transport', users: 1000, devices: 1000 },
  ];

  ngOnInit(): void {
    this.userResourceService.getSpecificDetailsForCustomerUsingGET(this.authService.userDTO.id).subscribe((c: any) => {
      console.log('all', c);
      this.allCustomers = c.content;
    });
    this.selectedContent = this.intercom.getPersist('selectedCustomer');
    this.selectedCustomerId = this.selectedContent.customerId;
    this.selectCustomer(this.selectedContent);
    // this.intercom.getISub('selectedCustomer').subscribe((customer) => {
    //   if (customer) {
    //     this.selectedCustomerId = customer.customerId;
    //     this.selectCustomer(customer)
    //   }
    // });
    this.intercom.subscribeComponentState('lib-customer-selection-dropdown').subscribe((newState) => {
      this.componentState = newState;
      console.log('componentState11', this.componentState);
    });
  }

  toggle() {
    this.dropdownToggle = !this.dropdownToggle;
  }

  updateSearchModel($event) {
    const text = $event.toLowerCase();
    if (text) {
      this.filteredContents = this.allCustomers.filter(customer => customer.name.toLowerCase().includes(text));
    } else {
      this.filteredContents = null;
    }
  }

  selectCustomer(customer) {
    this.selectedContent = customer;
    this.dropdownToggle = false;
    this.intercom.setPersist('selectedCustomer', customer);
    this.intercom.publish('selectedCustomer', customer);
  }

  changeCustomer(item) {
    this.userResourceService.getCustomersByIdUsingGET(item.customerId).subscribe((d) => {
      console.log(d);
      this.intercom.setPersist('selectedCustomer', d);
      // this.intercom.setSelectedCustomer(d);
    });
  }

}
