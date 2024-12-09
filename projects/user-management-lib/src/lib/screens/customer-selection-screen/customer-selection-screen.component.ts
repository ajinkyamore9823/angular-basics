import { AfterViewInit, Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { UserResourceService } from 'api-lib';
import { AuthenticationService } from 'authentication-lib';
import { LocalStorageService, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { COMPONENT_STATE, IntercomService } from 'common-lib';
import { Utility } from '../../utility';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'lib-customer-selection-screen',
  templateUrl: './customer-selection-screen.component.html',
  styleUrls: ['./customer-selection-screen.component.scss']
})
export class CustomerSelectionScreenComponent implements OnInit, AfterViewInit {

  WELCOME = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.WELCOME';
  WELCOME_TEXT = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.WELCOME_TEXT';

  alphabets = [
    'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k',
    'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v',
    'w', 'x', 'y', 'z'
  ];
  customerList: any;
  searchModel: string;
  filteredContents: any;
  checked = false;
  aplhabeticallySortedCustomerList = [];
  filteredAplhabeticallySortedCustomerList: any;

  sortAscending = false;
  private loggedUser;

  constructor(
    private userResourceService: UserResourceService,
    // private authService: AuthenticationService,
    private interCom: IntercomService,
    private router: Router,
    private route: ActivatedRoute,
    private localStorageService: LocalStorageService,
    private translateService: TranslateService
  ) { }

  ngOnInit(): void {
    this.interCom.setSelectedModule('user-mgmt');
    this.interCom.setComponentState('user-mgmt-lib-sidebar', COMPONENT_STATE.HIDE);
    this.interCom.setComponentState('lib-customer-selection-dropdown', COMPONENT_STATE.HIDE);
    if (this.localStorageService.getItem('authTokens') !== null && this.localStorageService.getItem('userData') !== null) {
      this.loggedUser = JSON.parse(this.localStorageService.getItem('userData'));
    }

    if (this.loggedUser && this.loggedUser.id) {
      this.userResourceService.getSpecificDetailsForCustomerUsingGET(this.loggedUser.id).subscribe((customerDTO) => {
        this.customerList = customerDTO.content;

        this.customerList.map((cust) => {
          if (!cust.imageUrl) {
            cust.imageUrl = Utility.getCustomerProfileLetters(cust.name);
          }
        });

        this.alphabets.forEach(el => {
          if (this.sortByKey(this.customerList, el).length) {
            this.aplhabeticallySortedCustomerList.push(this.sortByKey(this.customerList, el));
          }
        });

      });
    }
  }

  ngAfterViewInit() {
    const updated_welcome =  this.translateService.instant(this.WELCOME);
    const updated_welcome_text =  this.translateService.instant(this.WELCOME_TEXT);

    const yes = this.route.snapshot.paramMap.get('initialWelcom')
    if (yes) {
      this.interCom.showToaster(updated_welcome, updated_welcome_text, TOASTER_TYPES.SUCCESS);
    }

  }

  updateSearchModel($event) {
    const text = $event.toLowerCase();
    if (text) {
      this.filteredContents = this.customerList.filter(user => {
        return user?.name.toLowerCase().includes(text);
      });
      this.filteredAplhabeticallySortedCustomerList = [];
      this.alphabets.forEach(el => {
        if (this.sortByKey(this.filteredContents, el).length) {
          this.filteredAplhabeticallySortedCustomerList.push(this.sortByKey(this.filteredContents, el));
        }
      });


    } else {
      this.filteredContents = null;
      this.filteredAplhabeticallySortedCustomerList = null;
    }
  }


  selectCustomer(customer: any) {
    this.userResourceService.getCustomersByIdUsingGET(customer.customerId).subscribe((d) => {
      this.interCom.setPersist('selectedCustomer', customer);
      this.router.navigateByUrl(`/screens/identity-and-governance/user-details`);
      this.interCom.setComponentState('user-mgmt-lib-sidebar', COMPONENT_STATE.SHOW);
    });


  }


  sortByKey(array, key) {
    return array.filter((x) => {
      if (x.name.charAt(0).toLowerCase() === key) {
        return x;
      }
    });
  }

}
