import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { PageOfUserDTO, UserResourceService } from 'api-lib';
import { GenericListSidebarComponent } from '../components/generics/generic-list-sidebar/generic-list-sidebar.component';
import { IntercomService } from '../services/intercom.service';
import { Utility } from '../utility';

@Component({
  selector: 'lib-user-list-sidebar',
  templateUrl: '../components/generics/generic-list-sidebar/generic-list-sidebar.component.html',
  styleUrls: ['../components/generics/generic-list-sidebar/generic-list-sidebar.component.scss', './user-list-sidebar.component.scss']
})
export class UserListSidebarComponent extends GenericListSidebarComponent implements OnInit {
  searchModel: string;
  // userListPage: PageOfUserDTO;
  filteredContents;
  constructor(private r: UserResourceService, private intercom: IntercomService) {
    super();
    this.createNewBtnRouterLink = '/screens/user-mgmt/new-user'
    this.createNewBtnText = 'New User'
    this.imageUrlKey = 'imageUrl'
  }

  ngOnInit(): void {

    this.intercom.getIntercomSubscriptionOnModelKey('selectedCustomer').subscribe((d) => {
      if (d) {
        this.r.usersWithCustomerIdUsingGET(d.customerId).subscribe((c: any) => {
          console.log(c)
          const userListPage = { content: c, totalElements: c.length };
          if (userListPage.totalElements > 0) {
            this.allContents = userListPage.content.sort((a, b) => {

              if (a.firstName.toLowerCase() < b.firstName.toLowerCase()) { return -1; }
              if (a.firstName.toLowerCase() > b.firstName.toLowerCase()) { return 1; }
              return 0;
            })
            this.selectSidebarItem(this.allContents[0])
            this.allContents.map((u) => {
              console.log(u.imageUrl)
              if (!u.imageUrl) {
                u.imageUrl = Utility.getProfileLetters(u.firstName, u.lastName)
              }
              u.displayText = `${u.firstName} ${u.lastName}`
            })
          } else {
            this.selectSidebarItem({})
          }
        })
      }
    });
  }
  //method overridding
  selectSidebarItem(user) {
    console.log('this is invoked on select user')
    if (user.userId) {
      this.r.getUserDetailsByIdUsingGET(user.userId).subscribe((userDetails: any) => {
        this.intercom.setSelectedUser(userDetails);
        console.log('next', userDetails);
      });
    } else {
      this.intercom.setSelectedUser(user);
    }
  }

}
