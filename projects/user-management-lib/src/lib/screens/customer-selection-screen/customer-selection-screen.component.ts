import { AfterViewInit, Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { UserResourceService } from 'api-lib';
import { AuthenticationService } from 'authentication-lib';
import { LocalStorageService, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { COMPONENT_STATE, IntercomService } from 'common-lib';
import { Utility } from '../../utility';

@Component({
  selector: 'lib-customer-selection-screen',
  templateUrl: './customer-selection-screen.component.html',
  styleUrls: ['./customer-selection-screen.component.scss']
})
export class CustomerSelectionScreenComponent implements OnInit, AfterViewInit {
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
    private authService: AuthenticationService,
    private interCom: IntercomService,
    private router: Router,
    private route: ActivatedRoute,
    private localStorageService: LocalStorageService
  ) { }

  ngOnInit(): void {
    this.interCom.setSelectedModule('user-mgmt');
    this.interCom.setComponentState('user-mgmt-lib-sidebar', COMPONENT_STATE.HIDE);
    this.interCom.setComponentState('lib-customer-selection-dropdown', COMPONENT_STATE.HIDE);
    this.interCom.publish('breadcrumb', '');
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
    const yes = this.route.snapshot.paramMap.get('initialWelcom')
    if (yes) {
      this.interCom.publish("toaster", {
        title: 'Welcome!',
        description: `Welcome to the DMS Portal. Your account has been verified and
                      the authentication process has been completed. A world of
                      Device Management experience awaits. So, let’s begin!`
      });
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
      this.interCom.setSelectedCustomer(d);
      this.router.navigateByUrl(`/screens/user-mgmt/user-details/${customer.customerId}`);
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
