import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CustomerInfoDTO, UserResourceService } from 'api-lib';
import { AuthenticationService } from 'authentication-lib';
import { COMPONENT_STATE } from '../../models/all.enum';
import { IntercomService } from '../../services/intercom.service';

@Component({
  selector: 'lib-customer-selection-screen',
  templateUrl: './customer-selection-screen.component.html',
  styleUrls: ['./customer-selection-screen.component.scss']
})
export class CustomerSelectionScreenComponent implements OnInit {
  alphabets = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'];
  customerList: CustomerInfoDTO[];
  searchModel: string;
  filteredContents: any;
  checked = false;
  aplhabeticallySortedCustomerList = [];
  filteredAplhabeticallySortedCustomerList: any;

  sortAscending: boolean = false;

  constructor(
    private profileService: UserResourceService,
    private userResourceService: UserResourceService,
    private authService: AuthenticationService, private interCom: IntercomService, private router: Router) { }

  ngOnInit(): void {
    this.interCom.setSelectedModule('user-mgmt');
    this.interCom.setComponentState('user-mgmt-lib-sidebar', COMPONENT_STATE.HIDE)
    this.interCom.setComponentState('lib-customer-selection-dropdown', COMPONENT_STATE.HIDE)
    
    this.profileService.getCustomersUsingGET().subscribe((customerDTO) => {
      this.customerList = customerDTO;
      this.alphabets.forEach(el => {
        if (this.sortByKey(this.customerList, el).length) {
          this.aplhabeticallySortedCustomerList.push(this.sortByKey(this.customerList, el));
        }
      });
      console.log('aplhabeticallySortedCustomerList', this.aplhabeticallySortedCustomerList);

    });
  }

  updateSearchModel($event) {
    console.log('search text', $event);
    const text = $event.toLowerCase();
    if (text) {
      this.filteredContents = this.customerList.filter(user => {
        return user.name.toLowerCase().includes(text);
      });
      this.filteredAplhabeticallySortedCustomerList = [];
      this.alphabets.forEach(el => {
        if (this.sortByKey(this.filteredContents, el).length) {
          this.filteredAplhabeticallySortedCustomerList.push(this.sortByKey(this.filteredContents, el));
        }
      });
      console.log('filteredAplhabeticallySortedCustomerList', this.filteredAplhabeticallySortedCustomerList);


    } else {
      this.filteredContents = null;
      this.filteredAplhabeticallySortedCustomerList = null;
    }
  }


  selectCustomer(customer: any) {
    this.profileService.getCustomersByIdUsingGET(customer.customerId).subscribe((d) => {
      console.log(d);
      this.interCom.setSelectedCustomer(d);
      this.interCom.setSelectedCustomer(customer);
      this.router.navigateByUrl('/screens/user-mgmt/user-details');
      this.interCom.setComponentState('user-mgmt-lib-sidebar', COMPONENT_STATE.SHOW)
    });


    console.log('selected customer', customer);
  }


  sortByKey(array, key) {
    return array.filter((x) => {
      if (x.name.charAt(0).toLowerCase() === key) {
        return x;
      }
    });
  }

}
