import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { UserManagementModel } from '../../models/uml.model';
import { COMPONENT_STATE, IntercomService, TOASTER_TYPES } from 'common-lib';
import { Utility } from '../../utility';
import { UserResourceService } from 'api-lib';


@Component({
  selector: 'lib-user-details-screen',
  templateUrl: './user-details-screen.component.html',
  styleUrls: ['./user-details-screen.component.scss']
})
export class UserDetailsScreenComponent implements OnInit {
  searchModel = '';
  selectedUser: any;
  activeSlide;

  constructor(
    private intercom: IntercomService,
    private activatedRoute: ActivatedRoute,
    private userService: UserResourceService,
    private router: Router
  ) { }

  selectedCustomer;
  listOptions = {
    sortKeys: ['displayText', 'userRoles'],
    sortLabels: ['Name', 'Role'],
    list: [{}],
    onSelectItem: this.onSelectedItem.bind(this)
  };

  mainContentOptions = {
    createBtn: 'New User',
    cancleBtn: 'Edit User',
    tabs: ['User Details', 'Organization', 'Customer Account'],
    onCreateClicked: this.onNewUserClicked.bind(this),
    onEditClicked: this.onEditClicked.bind(this),
    afterTabSelected: this.afterTabSelected.bind(this),
  };

  onNewUserClicked() {
    this.router.navigateByUrl('/screens/user-mgmt/new-user');
  }

  onEditClicked() {
    if (this.selectedUser) {
      this.router.navigateByUrl(`/screens/user-mgmt/edit-user?userId=${this.selectedUser.userId}`);
    }
  }

  afterTabSelected(label) {
    this.activeSlide = label;
  }

  onSelectedItem(customer) {
    this.selectSidebarItem(customer);
  }

  updateList(customer: any) {
    if (!customer || !customer.customerId) {
      return;
    }
    this.userService.usersWithCustomerIdUsingGET(customer.customerId, 0, 1000).subscribe((c: any) => {
      if (c.size > 0) {
        const usersList = [];
        c.content.forEach((z: any) => {
          usersList.push({
            ...z,
            displayText: `${z.firstName} ${z.lastName}`,
            userRoles: z.roleName,
            imageUrl: !z.imageUrl ? Utility.getProfileLetters(z.firstName, z.lastName) : z.imageUrl,
            userId: z.userId,
          });
        });
        this.listOptions = { ...this.listOptions, list: usersList };
        const userId = Utility.getWindowQueryParams().userId;
        let selectedUser = usersList[0];
        if (userId) {
          selectedUser = usersList.find(x => x.userId == +userId);
          console.log('found', userId, selectedUser);
          if (!selectedUser) {
            selectedUser = usersList[0];
            if (userId) {
              this.intercom.showToaster('User not found with userId ' + userId, `Please check if its created and mapped to selected customer ${customer.customerId}`, TOASTER_TYPES.ERROR);
            }
          }
        }
        this.selectSidebarItem(selectedUser);
      } else {
        this.selectSidebarItem({});
      }
    });
  }

  selectSidebarItem(user) {
    console.log(user);
    if (user.userId) {
      this.userService.getUserDetailsByIdUsingGET(user.userId).subscribe((userDetails: any) => {
        this.intercom.selectedUser.next(userDetails);
        this.selectedUser = userDetails;
        this.intercom.publish('selectedUser', userDetails);
        this.router.navigateByUrl(`/screens/user-mgmt/user-details/${this.selectedCustomer.customerId}?userId=${this.selectedUser.userId}`);
      });
    } else {
      this.intercom.publish('selectedUser', user);
      this.intercom.selectedUser.next(user);
    }
  }


  ngOnInit(): void {
    this.activeSlide = this.mainContentOptions.tabs[0];
    this.intercom.getISub('selectedCustomer').subscribe((d) => {
      console.log('selectedCustomer requesting new d.customerId', d);
      if (d) {
        this.selectedCustomer = d;
        this.updateList(d);
      }
    });
    this.intercom.selectedUser.subscribe(u => {
      this.selectedUser = u;
    });
    this.intercom.setSelectedModule('user-mgmt');
    this.activatedRoute.paramMap.subscribe((params: ParamMap) => {
      const customerId = +params.get('customerId');
      this.intercom.publish('routeParams', params);
      this.userService.getCustomersByIdUsingGET(customerId).subscribe(d => {
        this.intercom.getISub('allCustomers').subscribe((user) => {
          const c = (user || []).find(((c: { customerId: number; }) => c.customerId === customerId));
          this.intercom.setSelectedCustomer(c);
        });
        this.updateList(d);
      });
    });
    this.intercom.getISub('updateUserList').subscribe((d) => { this.updateList(d); });
    this.intercom.setComponentState('lib-customer-selection-dropdown', COMPONENT_STATE.SHOW);
  }

  changeBreadcrumb(breadcrumb: any) {
    // this.intercom.setBreadcrumb( 'User > ' + breadcrumb.tab.textLabel);
  }

}
