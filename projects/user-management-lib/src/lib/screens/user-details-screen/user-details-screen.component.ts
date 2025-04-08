import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { COMPONENT_STATE, IntercomService, MenuService } from 'common-lib';
import { Utility } from '../../utility';
import { UserResourceService } from 'api-lib';
import { UserAuthority } from 'common-lib';
import { Subscription } from 'rxjs';
import { TranslateService } from '@ngx-translate/core';


@Component({
  selector: 'lib-user-details-screen',
  templateUrl: './user-details-screen.component.html',
  styleUrls: ['./user-details-screen.component.scss']
})
export class UserDetailsScreenComponent implements OnInit,OnDestroy {
  searchModel = '';
  selectedUser: any;
  activeSlide;
  selectedCustomerSubscription: Subscription;

  constructor(
    private intercom: IntercomService,
    private activatedRoute: ActivatedRoute,
    private userService: UserResourceService,
    private router: Router,
    private translateService: TranslateService,
    public menuService: MenuService
  ) { }

  selectedCustomer;
  // @ViewChild('userSet') userSet : any;
  listOptions = {
    sortKeys: ['firstName', 'userRoles'],
    sortLabels: ['USER_MANAGEMENT.DASHBOARD.NAME', 'USER_MANAGEMENT.DASHBOARD.ROLE'],
    list: [{}],
    onSelectItem: this.onSelectedItem.bind(this),
    paginationEnabled: true
  };

  mainContentOptions = {
    createBtn: 'USER_MANAGEMENT.DASHBOARD.NEW_USER',
    cancleBtn: 'USER_MANAGEMENT.DASHBOARD.EDIT_USER',
    tabs: ['User Details', 'Customer Account'],
    onCreateClicked: this.onNewUserClicked.bind(this),
    onEditClicked: this.onEditClicked.bind(this),
    afterTabSelected: this.afterTabSelected.bind(this),
    permissions:[UserAuthority.USER.CREATE_USER,UserAuthority.USER.UPDATE_USER],
  };

  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }

  /*
  // jscpd:ignore-start
*/
  ngOnInit(): void {
    this.activeSlide = this.mainContentOptions.tabs[0];
    this.selectedUser = this.intercom.getPersist('selectedUser');
    this.selectedCustomer = this.intercom.getPersist('selectedCustomer');
    if (this.selectedCustomer && Object.keys(this.selectedCustomer).length > 0) {
      this.updateList(this.selectedCustomer);
    }
    this.intercom.setSelectedModule('user-mgmt');
    this.intercom.setComponentState('lib-customer-selection-dropdown', COMPONENT_STATE.SHOW);
    
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(customer => {
      this.selectedCustomer = this.intercom.getPersist('selectedCustomer');
      if (this.selectedCustomer && Object.keys(this.selectedCustomer).length > 0) {
        this.updateUserContent(this.selectedCustomer);
      }
    });
    
  }
  /*
    // jscpd:ignore-end
*/
 
  onNewUserClicked() {
    this.router.navigateByUrl('/screens/identity-and-governance/new-user');
  }

  onEditClicked() {
    if (this.selectedUser) {
      this.router.navigateByUrl(`/screens/identity-and-governance/edit-user`);
    }
  }
 
  // hasAuthority(authority: string): boolean {
  //   const authorities = this.menuService.getClickedMenuItemAuthorities();
  //   console.log('Checking Authority:', authority, 'User Authorities:', authorities);
  //   return authorities.includes(authority);
  // }
  

  afterTabSelected(label) {
    this.activeSlide = label;
  }

  onSelectedItem(customer) {
    this.selectSidebarItem(customer);
  }
  // setcheck(){
  //   console.log('called',);
  //   this.userSet.onSelectItem(this.selectedUser);
  // }

  updateList(customer: any) {
    this.listOptions = { ...this.listOptions , list: [{}] };
    if (!customer || !customer.customerId) {
      return;
    }
    this.userService.usersWithCustomerIdUsingGET(customer.customerId, 0, 1000).subscribe((c: any) => {
      if (c.size > 0) {
        //Remove duplicate user Id objects
        const filteredUsers = c.content.filter((obj, pos, arr) => arr.map(mapObj => mapObj['userId']).indexOf(obj['userId']) === pos);
        let usersList = [];
        filteredUsers.forEach((z: any) => {
          //Create list If multiple roles is assigned to user
          let duplicateUsersObj = c.content.filter(user => user.userId == z.userId);
          let userRolesList;
          if(duplicateUsersObj.length > 1) {
            userRolesList = duplicateUsersObj.map(user => user.roleName).join(', ');
          }
          usersList.push({
            ...z,
            firstName: `${z.firstName} ${z.lastName}`,
            displayText: `${z.firstName} ${z.lastName}`,
            userRoles: userRolesList || z.roleName,
            imageUrl: !z.imageUrl ? Utility.getProfileLetters(z.firstName, z.lastName) : z.imageUrl,
            userId: z.userId,
          });
        });
        this.listOptions = { ...this.listOptions, list: usersList };
        if (usersList.length) {
          usersList = this.sortAlphabetically(usersList);
          this.selectedUser = usersList[0];
          this.intercom.setPersist('selectedUser', usersList[0]);
        }
        this.selectSidebarItem(this.selectedUser);
      } else {
        this.selectSidebarItem({});
      }
    });
  }

  getCustomerProfileLetters(name = ' ') {
    const result = name.split(' ');
    if (result.length === 1) {
      return this.getProfileLetters(name, name);
    }
    return this.getProfileLetters(result[0], result[result.length - 1]);
  }

  getProfileLetters(firstName = ' ', lastName = ' ') {
    return (firstName[0] + lastName[0])?.trim()?.toUpperCase();
  }
  selectSidebarItem(user) {
    if (user.userId) {
      this.userService.getUserDetailsByIdUsingGET(user.userId).subscribe((userDetails: any) => {
        this.selectedUser = userDetails;
        this.intercom.setPersist('selectedUser', userDetails);
        //this.router.navigateByUrl(`/screens/identity-and-governance/user-details`);
      });
    } else {
      this.intercom.setPersist('selectedUser', user);
    }
  }



  updateUserContent(customer) {
    this.userService.getCustomersByIdUsingGET(customer.customerId).subscribe(d => {
      this.updateList(d);
    });
  }

  sortAlphabetically(data, sortOrder = true) {
    let key = 'firstName';
    try {
      if (sortOrder) {
        return data.sort((a, b) => {
          if (parseInt(a[key], 0)) {
            if (a[key] && b[key]) {
              if (parseInt(a[key], 0) < parseInt(b[key], 0)) { return -1; }
              if (parseInt(a[key], 0) > parseInt(b[key], 0)) { return 1; }
            } else { return 0; }
          } else {
            if (a[key] && b[key]) {
              if (a[key].toLowerCase() < b[key].toLowerCase()) { return -1; }
              if (a[key].toLowerCase() > b[key].toLowerCase()) { return 1; }
            } else { return 0; }
          }
        });
      } else {
        return data.sort((a, b) => {
          if (parseInt(a[key], 0)) {
            if (a[key] && b[key]) {
              if (parseInt(a[key], 0) > parseInt(b[key], 0)) { return -1; }
              if (parseInt(a[key], 0) < parseInt(b[key], 0)) { return 1; }
            } else { return 0; }
          } else {
            if (a[key] && b[key]) {
              if (a[key].toLowerCase() > b[key].toLowerCase()) { return -1; }
              if (a[key].toLowerCase() < b[key].toLowerCase()) { return 1; }
            } else { return 0; }
          }
        });
      }
    } catch (error) {

    }
  }

}
