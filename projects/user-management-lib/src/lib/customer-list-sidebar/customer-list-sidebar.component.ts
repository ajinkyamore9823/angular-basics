import { Component, OnInit } from '@angular/core';
import { CustomerDTO, UserResourceService } from 'api-lib';
import { IntercomService, GenericListSidebarComponent } from 'common-lib';
import { Utility } from '../utility';


@Component({
  selector: 'lib-customer-list-sidebar',
  templateUrl: '../../../../common-lib/src/lib/generics/generic-list-sidebar/generic-list-sidebar.component.html',
  styleUrls: ['../user-list-sidebar/user-list-sidebar.component.scss',
              './customer-list-sidebar.component.scss',
              '../../../../common-lib/src/lib/generics/generic-list-sidebar/generic-list-sidebar.component.scss']
})
export class CustomerListSidebarComponent extends GenericListSidebarComponent implements OnInit {

  constructor(private profileService: UserResourceService, private interCom: IntercomService) {
    super();
    this.genListHeaders = ['Customer Name'];
    this.dataDisplayKeys = ['name'];
    this.filterDataKeys = ['name'];
    this.createNewBtnRouterLink = '/screens/user-mgmt/new-customer';
    this.createNewBtnText = 'New Customer';
    this.imageUrlKey = 'imageUrl';
   }


  ngOnInit(): void {
    this.profileService.getCustomersUsingGET().subscribe((customerDTO) => {
      const responseData = customerDTO;
      const customerList = [];
      responseData.forEach((d) => {
        customerList.push({
          name: d.name,
          customerId: d.customerId,
          data: d
        })
      });
      this.allContents = this.sortAlphabateically(customerList, 'name');
      if (!this.interCom.getISub('selectedCustomer')) {
        this.interCom.setSelectedCustomer(this.allContents[0]);
      }
      this.allContents.map((cust) => {
        if (!cust.imageUrl) {
          cust.imageUrl = Utility.getCustomerProfileLetters(cust.name);
        }
      });
      this.selectedSessionIndex = this.allContents[0];
    });
  }

  sortByKey(array, key) {
    return array.filter((x) => {
      if (x.name.charAt(0).toLowerCase() === key) {
        return x;
      }
    });
  }


  selectSidebarItem(customer) {
    if (customer.customerId) {
      this.profileService.getCustomersByIdUsingGET(customer.customerId).subscribe((customerDetails: any) => {
        this.interCom.setSelectedCustomer(customerDetails);
      });
    } else {
      this.interCom.setSelectedCustomer(customer);
    }

    if (this.filteredContents) {
      this.selectedSessionIndex = this.filteredContents[this.filteredContents.indexOf(customer)];
    } else {
      this.selectedSessionIndex = this.allContents[this.allContents.indexOf(customer)];
    }
  }

}
