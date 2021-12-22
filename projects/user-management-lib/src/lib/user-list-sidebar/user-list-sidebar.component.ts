import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { PageOfUserDTO, UserResourceService } from 'api-lib';
import { IntercomService } from '../services/intercom.service';
import { Utility } from '../utility';

@Component({
  selector: 'lib-user-list-sidebar',
  templateUrl: './user-list-sidebar.component.html',
  styleUrls: ['./user-list-sidebar.component.scss']
})
export class UserListSidebarComponent implements OnInit {
  searchModel: string;
  userListPage: PageOfUserDTO;
  filteredContents;
  constructor(private r: UserResourceService, private intercom: IntercomService) { }

  ngOnInit(): void {
    this.intercom.getIntercomSubscriptionOnModelKey('selectedCustomer').subscribe((d) => {
      if (d) {
        this.r.usersWithCustomerIdUsingGET(d.customerId).subscribe((c: any) => {
          console.log(c)
          this.userListPage = { content: c, totalElements: c.length };
          if (this.userListPage.totalElements > 0) {
            this.userListPage.content = this.userListPage.content.sort((a, b) => {

              if (a.firstName.toLowerCase() < b.firstName.toLowerCase()) { return -1; }
              if (a.firstName.toLowerCase() > b.firstName.toLowerCase()) { return 1; }
              return 0;
            })
            this.selectUser(this.userListPage.content[0])
            this.userListPage.content.map((u) => {
              console.log(u.imageUrl)
              if (!u.imageUrl) {
                u.imageUrl = Utility.getProfileLetters(u.firstName, u.lastName)
              }
            })
          } else {
            this.selectUser({})
          }
        })
      }
    });
  }
  selectUser(user) {
    if (user.userId) {
      this.r.getUserDetailsByIdUsingGET(user.userId).subscribe((userDetails: any) => {
        this.intercom.setSelectedUser(userDetails);
        console.log('next', userDetails);
      });
    } else {
      this.intercom.setSelectedUser(user);
    }
  }
  updateSearchModel($event) {
    const text = $event.toLowerCase();
    if (text) {

      this.filteredContents = this.userListPage.content.filter(user => {
        return user.firstName.toLowerCase().includes(text) || user.lastName.toLowerCase().includes(text) || (user.login || '').toLowerCase().includes(text) || user.email.toLowerCase().includes(text);
      });
    } else {
      this.filteredContents = null;
    }
  }
}
