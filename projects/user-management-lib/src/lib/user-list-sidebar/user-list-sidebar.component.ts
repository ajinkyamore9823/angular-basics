import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { PageOfUserDTO, UserResourceService } from 'api-lib';
import { IntercomService } from '../services/intercom.service';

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
      if (d)
        this.r.usersWithCustomerIdUsingGET(d.customerId).subscribe((c) => {
          console.log(c)
          this.userListPage = d;
          if (this.userListPage.totalElements > 0) { this.selectUser(this.userListPage.content[0]) } else {
            this.selectUser({})
          }
        })
    })
    this.r.getAllUsersUsingGET().subscribe((d: PageOfUserDTO) => {
      console.log(d)
      this.userListPage = d;
      if (this.userListPage.totalElements > 0)
        this.selectUser(this.userListPage.content[0])
    })
  }
  selectUser(user) {
    this.intercom.setSelectedUser(user)
    console.log('next', user)
  }
  updateSearchModel($event) {
    const text = $event.toLowerCase();
    if (text) {

      this.filteredContents = this.userListPage.content.filter(user => {
        return user.firstName.toLowerCase().includes(text) || user.lastName.toLowerCase().includes(text) || user.login.toLowerCase().includes(text)
      });
    } else {
      this.filteredContents = null;
    }
  }
}
