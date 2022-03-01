import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { UserResourceService } from 'api-lib';
import { GenericListSidebarComponent, IntercomService, TOASTER_TYPES } from 'common-lib';
import { Utility } from '../utility';

@Component({
  selector: 'lib-user-list-sidebar',
  templateUrl: '../../../../common-lib/src/lib/generics/generic-list-sidebar/generic-list-sidebar.component.html',
  styleUrls: ['../../../../common-lib/src/lib/generics/generic-list-sidebar/generic-list-sidebar.component.scss',]
})
export class UserListSidebarComponent extends GenericListSidebarComponent implements OnInit {

  constructor(private r: UserResourceService, private intercom: IntercomService, private router: Router) {
    super();
    this.createNewBtnRouterLink = '/screens/user-mgmt/new-user';
    this.createNewBtnText = 'New User';
    this.imageUrlKey = 'imageUrl';
  }

  ngOnInit(): void {

    this.intercom.getISub('selectedCustomer').subscribe((d) => {
      console.log("selectedCustomer requesting new d.customerId", d)
      if (d) {
        this.updateList(d)
      }
    });
    this.intercom.getISub('updateUserList').subscribe((d) => { this.updateList(d) })
    setInterval((d) => { console.log('this.intercom.model', this.intercom.model) }, 1000)
  }
  updateList(customer: any) {
    if (!customer) { customer = this.intercom.model["selectedCustomer"]; }
    if (!customer || !customer.customerId) { return; }
    this.r.usersWithCustomerIdUsingGET(customer.customerId, 0, 1000).subscribe((c: any) => {
      if (c.size > 0) {
        const usersList = [];
        c.content.forEach((z: any) => {
          usersList.push({
            displayText: `${z.firstName} ${z.lastName}`,
            userRoles: z.roleName,
            imageUrl: !z.imageUrl ? Utility.getProfileLetters(z.firstName, z.lastName) : z.imageUrl,
            userId: z.userId,
            data: z
          });
        });
        this.allContents = this.sortAlphabateically(usersList, 'displayText');

        const userId = Utility.getWindowQueryParams().userId;
        let selectedUser = this.allContents[0];
        if (userId) {
          selectedUser = this.allContents.find(x => x.userId == +userId)
          console.log("found", userId, selectedUser)
          if (!selectedUser) {
            selectedUser = this.allContents[0];
            if (userId)
              this.intercom.showToaster('User not found with userId ' + userId, `Please check if its created and mapped to selected customer ${customer.customerId}`, TOASTER_TYPES.ERROR)
          }
        }
        this.selectSidebarItem(selectedUser);
        this.selectedSessionIndex = selectedUser;
        // if (this.intercom.model["selectedModule"] === "user-mgmt")
        // this.router.navigateByUrl('/screens/user-mgmt/user-details/' + customer.customerId + "?userId=" + selectedUser.userId)

      } else {
        this.selectSidebarItem({});
      }
    });
  }

  selectSidebarItem(user) {
    if (user.userId) {
      this.r.getUserDetailsByIdUsingGET(user.userId).subscribe((userDetails: any) => {
        this.intercom.setSelectedUser(userDetails);
      });
    } else {
      this.intercom.setSelectedUser(user);
    }
    // if (this.intercom.model["selectedModule"] === "user-mgmt")
    //   this.router.navigateByUrl('/screens/user-mgmt/user-details/' + this.intercom.model["selectedCustomer"].customerId + "?userId=" + user["userId"])


    if (this.filteredContents) {
      this.selectedSessionIndex = this.filteredContents[this.filteredContents.indexOf(user)];
    } else {
      this.selectedSessionIndex = this.allContents[this.allContents.indexOf(user)];
    }
  }

}
