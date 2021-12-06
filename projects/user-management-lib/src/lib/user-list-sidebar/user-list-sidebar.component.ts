import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { PageOfUserDTO, UserResourceService } from 'api-lib';

@Component({
  selector: 'lib-user-list-sidebar',
  templateUrl: './user-list-sidebar.component.html',
  styleUrls: ['./user-list-sidebar.component.scss']
})
export class UserListSidebarComponent implements OnInit {
  searchModel: string;
  userListPage: PageOfUserDTO;
  filteredContents;

  @Output() onUserSelected: EventEmitter<any> = new EventEmitter();
  constructor(private r: UserResourceService) { }

  ngOnInit(): void {
    this.r.getAllUsersUsingGET().subscribe((d: PageOfUserDTO) => {
      console.log(d)
      this.userListPage = d;
      this.selectUser(this.userListPage.content[0])
    })
  }
  selectUser(user) {
    this.onUserSelected.next(user);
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
