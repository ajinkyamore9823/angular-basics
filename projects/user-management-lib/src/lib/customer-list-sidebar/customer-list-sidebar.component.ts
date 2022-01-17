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

  alphabets = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'];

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

      this.alphabets.forEach(el => {
        if (this.sortByKey(responseData, el).length) {
          this.allContents.push(this.sortByKey(responseData, el)[0]);
        }
      });
      console.log('aplhabeticallySortedCustomerList', this.allContents);
      this.interCom.setSelectedCustomer(this.allContents[0]);
      this.allContents.map((u) => {
        console.log('Customer obj ', u);
        if (!u.imageUrl) {
          u.imageUrl = Utility.getCustomerProfileLetters(u.name);
        }
        console.log('Image URL : ', u.imageUrl)
      })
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
      console.log('this is invoked on selected customer from left navigation')
      if (customer.customerId) {
        this.profileService.getCustomersByIdUsingGET(customer.customerId).subscribe((customerDetails: any) => {
          this.interCom.setSelectedCustomer(customerDetails);
          console.log('next', customerDetails);
        });
      } else {
        this.interCom.setSelectedCustomer(customer);
      }
    }
}
