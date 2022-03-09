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
      this.router.navigateByUrl(`/screens/user-mgmt/edit-user`);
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
        if (!this.selectedUser){
          this.selectedUser = usersList[0];
          this.intercom.setPersist('selectedUser', usersList[0]);
        }
        // const userId = Utility.getWindowQueryParams().userId;
        // let selectedUser = usersList[0];
        // if (userId) {
        //   selectedUser = usersList.find(x => x.userId == +userId);
        //   console.log('found', userId, selectedUser);
        //   if (!selectedUser) {
        //     selectedUser = usersList[0];
        //     if (userId) {
        //       this.intercom.showToaster('User not found with userId ' + userId, `Please check if its created and mapped to selected customer ${customer.customerId}`, TOASTER_TYPES.ERROR);
        //     }
        //   }
        // }
        this.selectSidebarItem(this.selectedUser);
      } else {
        this.selectSidebarItem({});
      }
    });
  }

  selectSidebarItem(user) {
    if (user.userId) {
      this.userService.getUserDetailsByIdUsingGET(user.userId).subscribe((userDetails: any) => {
        this.selectedUser = userDetails;
        this.intercom.setPersist('selectedUser', userDetails);
        this.router.navigateByUrl(`/screens/user-mgmt/user-details`);
      });
    } else {
      this.intercom.setPersist('selectedUser', user);
    }
  }


  ngOnInit(): void {
    this.activeSlide = this.mainContentOptions.tabs[0];
    this.selectedUser = this.intercom.getPersist('selectedUser');
    this.selectedCustomer = this.intercom.getPersist('selectedCustomer');
    if (this.selectedCustomer && Object.keys(this.selectedCustomer).length > 0) {
      this.updateList(this.selectedCustomer);
    }
    this.intercom.setSelectedModule('user-mgmt');
    this.intercom.setComponentState('lib-customer-selection-dropdown', COMPONENT_STATE.SHOW);
    this.intercom.getISub('selectedCustomer').subscribe(customer => {
      this.selectedCustomer = this.intercom.getPersist('selectedCustomer');
      if (this.selectedCustomer && Object.keys(this.selectedCustomer).length > 0) {
        this.updateUserContent(this.selectedCustomer);
      }
    })
  }

  updateUserContent(customer) {
    this.userService.getCustomersByIdUsingGET(customer.customerId).subscribe(d => {
      this.updateList(d);
    });
  }

}
