import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserResourceService } from 'api-lib';
import { IntercomService } from '../services/intercom.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  allCustomers = [];
  filteredCustomers = [];
  selectedCustomerId = null;
  dropdownToggle = false;
  searchModel: string;
  filteredContents;
  selectedCustomer;

  constructor(
    private userResourceService: UserResourceService,
    private intercom: IntercomService,
    private router: Router,
  ) { }

  public customerList = [{
    name: 'NY Bus Transport',
    users: 1000,
    devices: 1000,
    selected: true
  },
  {
    name: 'AZ Technology Inc.',
    users: 1000,
    devices: 1000
  },
  {
    name: 'NY Bus Transport',
    users: 1000,
    devices: 1000
  },
  {
    name: 'NY Bus Transport',
    users: 1000,
    devices: 1000
  },
  {
    name: 'NY Bus Transport',
    users: 1000,
    devices: 1000
  },
  {
    name: 'NY Bus Transport',
    users: 1000,
    devices: 1000
  },
  {
    name: 'NY Bus Transport',
    users: 1000,
    devices: 1000
  },
  {
    name: 'NY Bus Transport',
    users: 1000,
    devices: 1000
  },
  {
    name: 'NY Bus Transport',
    users: 1000,
    devices: 1000
  },
  {
    name: 'NY Bus Transport',
    users: 1000,
    devices: 1000
  },
  ];



  logout() {
    // this.intercom.doLogout();
    this.intercom.doLogout = true;
  }

  ngOnInit(): void {
    this.selectedCustomer = this.intercom.getPersist('selectedCustomer')
    this.selectedCustomerId = this.selectedCustomer.customerId;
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
    this.selectedCustomer = customer;
    this.dropdownToggle = false;
    this.changeCustomer(customer.customerId);
  }

  changeCustomer(customerId) {
    this.userResourceService.getCustomersByIdUsingGET(customerId).subscribe((d) => {
      this.intercom.setPersist('selectedCustomer', d);
      this.router.navigateByUrl(`/screens/user-mgmt/user-details`);
    });
  }

}
