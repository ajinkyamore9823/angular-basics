import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { UserResourceService } from 'api-lib';
import { COMPONENT_STATE } from '../kpit-component/models/all.enum';
import { IntercomService } from '../services/intercom.service';
import { LocalStorageService } from '../services/local-storage.service';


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
  componentState: COMPONENT_STATE = COMPONENT_STATE.SHOW;
  loggedUser;
  selectedCustomer;
  @ViewChild('menu') menuElement: ElementRef;
  constructor(
    private userResourceService: UserResourceService,
    private intercom: IntercomService,
    private localStorageService: LocalStorageService
  ) { }

/*
    // jscpd:ignore-start
 */
  ngOnInit(): void {
    document.addEventListener('click', (e) => {
      if (this.menuElement && !this.menuElement.nativeElement.contains(e.target)) {
        this.dropdownToggle = false;
      }
    });
    this.selectedCustomer = this.intercom.getPersist('selectedCustomer');
    if (this.selectedCustomer) {
      this.selectedCustomerId = this.selectedCustomer.customerId;
      this.selectCustomer(this.selectedCustomer);
    }
  
    if (this.localStorageService.getItem('authTokens') !== null && this.localStorageService.getItem('userData') !== null) {
      this.loggedUser = JSON.parse(this.localStorageService.getItem('userData'));
    }

    if (this.loggedUser) {
      this.userResourceService.getSpecificDetailsForCustomerUsingGET(this.loggedUser.id).subscribe((customerDTO) => {
        this.allCustomers = customerDTO.content;
        this.allCustomers.map((cust) => {
          if (!cust.imageUrl) {
            cust.imageUrl = this.getCustomerProfileLetters(cust.name);
          }
        });
        if (!this.selectedCustomer) {
          this.selectCustomer(this.allCustomers[0]);
        } else {
          this.selectCustomer(this.selectedCustomer);
        }
      });
    }

    this.intercom.subscribeComponentState('lib-customer-selection-dropdown').subscribe((newState) => {
      this.componentState = newState;
    });
  }
  /*
    // jscpd:ignore-end
 */


  toggle() {
    console.log('toggle');
    this.dropdownToggle = !this.dropdownToggle;
    this.filteredContents = null;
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
    this.dropdownToggle = false;
    this.intercom.setPersist('selectedCustomer', customer);
    this.selectedContent = this.intercom.getPersist('selectedCustomer');
    this.intercom.publish('selectedCustomer', customer);
  }

  /*
    // jscpd:ignore-start
*/
  changeCustomer(item) {
    this.userResourceService.getCustomersByIdUsingGET(item.customerId).subscribe((d) => {
      this.intercom.setPersist('selectedCustomer', d);
    });
  }

  getCustomerProfileLetters(name = ' ') {
    if (name !== undefined) {
      const result = name?.split(' ');
      if (result?.length === 1) {
        return this.getProfileLetters(name, name);
      }
      if (result !== undefined) {
        return this.getProfileLetters(result[0], result[result?.length - 1]);
      }
    }
  }

  getProfileLetters(firstName = ' ', lastName = ' ') {
    return (firstName[0] + lastName[0]).trim().toUpperCase();
  }
/*
    // jscpd:ignore-end
  */
}
