import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, ActivatedRouteSnapshot, ParamMap, Router, RouterStateSnapshot, RoutesRecognized } from '@angular/router';
import { UserResourceService } from 'api-lib';
import { AuthenticationService } from 'authentication-lib';
import { UserManagementModel } from '../../../models/uml.model';
import { IntercomService } from 'common-lib';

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
  selectedCustomer;

  constructor(
    private userResourceService: UserResourceService,
    private intercom: IntercomService,
    private authService: AuthenticationService, private router: Router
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
      console.log(c);
      this.allCustomers = c.content;
      // this.selectedCustomer = this.allCustomers.find((c => c.customerId === '')) || this.allCustomers[0]
      // console.log('selected customer', this.selectedCustomer)
      // this.intercom.setSelectedCustomer(this.selectedCustomer);
      // this.router.navigateByUrl(`/screens/user-mgmt/user-details/${this.selectedCustomer.customerId}`);
      this.intercom.publish('allCustomers', this.allCustomers);
    });

    this.selectedCustomer = this.intercom.getPersist('selectedCustomer');
    this.selectedCustomerId = this.selectedCustomer.customerId;

    // this.intercom.getISub('selectedCustomer').subscribe((customer) => {
    //   if (customer) {
    //     this.selectedCustomerId = customer.customerId;
    //     this.selectedCustomer = customer;
    //   }
    // });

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
  logout() {
    this.authService.signOut();
  }
  changeCustomer(customerId) {
    this.userResourceService.getCustomersByIdUsingGET(customerId).subscribe((d) => {
      console.log(d);
      this.intercom.setPersist('selectedCustomer', d)
      this.router.navigateByUrl(`/screens/user-mgmt/user-details/${d.customerId}`);
    });

  }

}
