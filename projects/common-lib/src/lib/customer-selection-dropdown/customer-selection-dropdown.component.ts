import { Component, OnInit } from '@angular/core';
import { UserResourceService } from 'api-lib';
// import { AuthenticationService } from 'authentication-lib';
import { COMPONENT_STATE } from '../kpit-component/models/all.enum';
import { IntercomService } from '../services/intercom.service';


@Component({
  selector: 'app-customer-selection-dropdown',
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
  componentState: COMPONENT_STATE = COMPONENT_STATE.SHOW

  constructor(
    private userResourceService: UserResourceService,
    private intercom: IntercomService,
    // private authService: AuthenticationService
  ) { }


  ngOnInit(): void {

    this.intercom.getISub('selectedCustomer').subscribe((customer) => {
      if (customer) {
        this.selectedCustomerId = customer.customerId;
        this.selectCustomer(customer)
      }
    });
    this.intercom.subscribeComponentState('lib-customer-selection-dropdown').subscribe((newState) => {
      this.componentState = newState;
    })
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
  }

  changeCustomer(item) {
    this.userResourceService.getCustomersByIdUsingGET(item.customerId).subscribe((d) => {
      console.log(d);
      this.intercom.setSelectedCustomer(d);
    });

  }
}
