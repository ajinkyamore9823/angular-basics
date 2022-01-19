import { Component, OnInit } from '@angular/core';
import { CustomerDTO, UserResourceService } from 'api-lib';
import { GenericListSidebarComponent } from '../components/generics/generic-list-sidebar/generic-list-sidebar.component';
import { IntercomService } from '../services/intercom.service';
import { Utility } from '../utility';

@Component({
  selector: 'lib-customer-list-sidebar',
  templateUrl: '../components/generics/generic-list-sidebar/generic-list-sidebar.component.html',
  styleUrls: ['../components/generics/generic-list-sidebar/generic-list-sidebar.component.scss',
              '../user-list-sidebar/user-list-sidebar.component.scss'
              ]
})
export class CustomerListSidebarComponent extends GenericListSidebarComponent implements OnInit {

  constructor(private profileService: UserResourceService, private interCom: IntercomService) {
    super();
    this.genListHeaders = ['Customer Name'];
    this.dataDisplayKeys = ['name']
    this.filterDataKeys = ['name']
    this.createNewBtnRouterLink = '/screens/user-mgmt/new-customer';
    this.createNewBtnText = 'New Customer';
    this.imageUrlKey = 'imageUrl';
   }


  ngOnInit(): void {
    this.profileService.getCustomersUsingGET().subscribe((customerDTO) => {
      let responseData = customerDTO;
      this.allContents = responseData.sort((a, b) => {
        if (a.name.toLowerCase() < b.name.toLowerCase()) { return -1; }
        if (a.name.toLowerCase() > b.name.toLowerCase()) { return 1; }
        return 0;
      });

      this.interCom.setSelectedCustomer(this.allContents[0]);
      this.allContents.map((cust) => {
        if (!cust.imageUrl) {
          cust.imageUrl = Utility.getCustomerProfileLetters(cust.name);
        }
      });
    });
  }

  sortByKey(array, key) {
    return array.filter((x) => {
      if (x.name.charAt(0).toLowerCase() === key) {
        return x;
      }
    });
  }

    //method overridding
    selectSidebarItem(customer) {
      if (customer.customerId) {
        this.profileService.getCustomersByIdUsingGET(customer.customerId).subscribe((customerDetails: any) => {
          this.interCom.setSelectedCustomer(customerDetails);
        });
      } else {
        this.interCom.setSelectedCustomer(customer);
      }
    }
}
