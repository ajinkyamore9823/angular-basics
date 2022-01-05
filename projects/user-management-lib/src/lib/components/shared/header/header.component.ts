import { Component, OnInit } from '@angular/core';
import { UserResourceService } from 'api-lib';
import { AuthenticationService } from 'authentication-lib';
import { IntercomService } from '../../../services/intercom.service';

@Component({
  selector: 'user-mgmt-lib-header',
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
  selectedContent;

  constructor(
    private userResourceService: UserResourceService,
    private intercom: IntercomService,
    private authService: AuthenticationService
  ) { }

  public customerList = [
    { name: "NY Bus Transport", users: 1000, devices: 1000, selected: true},
    { name: "AZ Technology Inc.", users: 1000, devices: 1000},
    { name: "NY Bus Transport", users: 1000, devices: 1000},
    { name: "NY Bus Transport", users: 1000, devices: 1000},
    { name: "NY Bus Transport", users: 1000, devices: 1000},
    { name: "NY Bus Transport", users: 1000, devices: 1000},
    { name: "NY Bus Transport", users: 1000, devices: 1000},
    { name: "NY Bus Transport", users: 1000, devices: 1000},
    { name: "NY Bus Transport", users: 1000, devices: 1000},
    { name: "NY Bus Transport", users: 1000, devices: 1000},
  ]

  ngOnInit(): void {
    this.userResourceService.customersByUserUsingGET(this.authService.userDTO.id).subscribe((c: any) => {
      console.log(c);
      this.allCustomers = c.content;
      this.selectedContent = this.allCustomers[0];
      this.intercom.setSelectedCustomer(c.content[0]);
    });
    this.intercom.getIntercomSubscriptionOnModelKey('selectedCustomer').subscribe((customer) => {
      if (customer) {
        this.selectedCustomerId = customer.customerId;
      }
    });
  }

  toggle(){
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

  selectCustomer(customer){
    this.selectedContent = customer;
    this.dropdownToggle = false;
  }
 
  changeCustomer($event) {
    const id = $event.target.value;
    this.userResourceService.getCustomersByIdUsingGET(id).subscribe((d) => {
      console.log(d);
      this.intercom.setSelectedCustomer(d);
    });

  }

 logout() {
    this.authService.signOut().then((r) => {
      console.log(r)
    })
  }

}
