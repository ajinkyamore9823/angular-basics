import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { UserResourceService } from 'api-lib';
import { GenericListSidebarComponent, IntercomService } from 'common-lib';
import { Utility } from '../utility';

@Component({
  selector: 'lib-user-list-sidebar',
  templateUrl: '../../../../common-lib/src/lib/generics/generic-list-sidebar/generic-list-sidebar.component.html',
  styleUrls: ['../../../../common-lib/src/lib/generics/generic-list-sidebar/generic-list-sidebar.component.scss', ]
})
export class UserListSidebarComponent extends GenericListSidebarComponent implements OnInit {

  constructor(private r: UserResourceService, private intercom: IntercomService) {
    super();
    this.createNewBtnRouterLink = '/screens/user-mgmt/new-user';
    this.createNewBtnText = 'New User';
    this.imageUrlKey = 'imageUrl';
  }

  ngOnInit(): void {

    this.intercom.getISub('selectedCustomer').subscribe((d) => {
      if (d) {
        this.r.usersWithCustomerIdUsingGET(d.customerId).subscribe((c: any) => {
          if (c.length > 0) {
            const usersList = [];
            c.forEach((z: any) => {
              usersList.push({
                displayText: `${z.firstName} ${z.lastName}`,
                imageUrl: !z.imageUrl ? Utility.getProfileLetters(z.firstName, z.lastName) : null,
                userId: z.userId,
                data : z
              });
            });
            this.allContents = this.sortAlphabateically(usersList, 'displayText');
            this.selectSidebarItem(this.allContents[0]);
            this.selectedSessionIndex = this.allContents[0];
          } else {
            this.selectSidebarItem({});
          }
        });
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

    if (this.filteredContents) {
      this.selectedSessionIndex = this.filteredContents[this.filteredContents.indexOf(user)];
    } else {
      this.selectedSessionIndex = this.allContents[this.allContents.indexOf(user)];
    }
  }

}
