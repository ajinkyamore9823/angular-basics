import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { UserResourceService } from 'api-lib';
import { COMPONENT_STATE } from '../../kpit-component/models/all.enum';
import { IntercomService } from '../../services/intercom.service';
import { LocalStorageService } from '../../services/local-storage.service';
@Component({
  selector: 'lib-dashbord-dropdwon',
  templateUrl: './dashbord-dropdwon.component.html',
  styleUrls: ['./dashbord-dropdwon.component.scss']
})
export class DashbordDropdwonComponent implements OnInit {
  @ViewChild('menu') menuElement: ElementRef;
  allCustomers = [];
  filteredCustomers = [];
  selectedCustomerId = null;
  dropdownToggle = false;
  searchModel: string;
  filteredContents;
  selectedContent;
  componentState: COMPONENT_STATE = COMPONENT_STATE.SHOW;
  loggedUser;

  constructor(
    private userResourceService: UserResourceService,
    private intercom: IntercomService,
    private localStorageService: LocalStorageService
  ) { }


  ngOnInit(): void {
    document.addEventListener('click', (e) => {
      if (this.menuElement && !this.menuElement.nativeElement.contains(e.target)) {
        this.dropdownToggle = false;
      }
    });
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
        this.selectedContent = this.intercom.getPersist('selectedCustomer');
        if (this.selectedContent !== undefined && this.selectedContent !== null) {
          this.selectedCustomerId = this.selectedContent.customerId;
          this.selectCustomer(this.selectedContent);
        }
        if (this.selectedContent !== undefined && this.selectedContent !== null) {
          let selectedCusotmer = this.allCustomers.find(c => c.customerId === this.selectedContent.customerId)
          if (selectedCusotmer !== undefined && selectedCusotmer === this.changeCustomer) {
            this.selectCustomer(this.allCustomers[0])
          } else if (selectedCusotmer === undefined) {
            this.selectCustomer(this.allCustomers[0])
          }
          else {
            this.selectCustomer(selectedCusotmer)
          }
        }
        if (this.selectedContent === undefined || this.selectedContent === null) {
          this.selectCustomer(this.allCustomers[0]);
        }
        //this.selectCustomer(this.allCustomers[0])
      })
    }
    // this.intercom.getISub('selectedCustomer').subscribe((customer) => {
    //   if (customer) {
    //     this.selectedCustomerId = customer.customerId;
    //     this.selectCustomer(customer);
    //   }
    // });
    this.intercom.subscribeComponentState('lib-customer-selection-dropdown').subscribe((newState) => {
      this.componentState = newState;
    });
  }

   /*
    // jscpd:ignore-start
 */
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
    this.changeCustomer(customer);
    this.filteredContents = undefined
  }
  /*
    // jscpd:ignore-end
 */

  changeCustomer(item) {
    this.userResourceService.getCustomersByIdUsingGET(item.customerId).subscribe((d) => {
      this.intercom.setPersist('selectedCustomer', d);
      this.intercom.publish('customerChangeEvent', item);
      this.localStorageService.setItem('selectedCustomer', JSON.stringify(d));
    });
  }

  /*
    // jscpd:ignore-start
  */
  getCustomerProfileLetters(name = ' ') {
    if (name === undefined || name === null) {
      name = " ";
    }
    const result = name.split(' ');
    if (result.length === 1) {
      return this.getProfileLetters(name, name);
    }
    return this.getProfileLetters(result[0], result[result.length - 1]);
  }

  getProfileLetters(firstName = " ", lastName = " ") {
    if (firstName[0] === undefined && lastName[0] === undefined) {
      return "";
    }
    return (firstName[0] + lastName[0]).trim().toUpperCase();
  }
  /*
    // jscpd:ignore-end
  */

}
