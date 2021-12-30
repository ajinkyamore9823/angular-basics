import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'lib-generic-list-sidebar',
  templateUrl: './generic-list-sidebar.component.html',
  styleUrls: ['./generic-list-sidebar.component.scss']
})
export class GenericListSidebarComponent implements OnInit {
  createNewBtnText = 'Create New'
  createNewBtnRouterLink;

  searchModel: string;
  allContents = []
  filteredContents = null;
  genListHeaders = ['Name', 'Role']
  imageUrlKey = 'imageUrl'
  dataDisplayKeys = ['displayText', 'userRoles']
  constructor() { }

  ngOnInit(): void {
  }

  updateSearchModel($event) {
    const text = $event.toLowerCase();
    if (text) {

      this.filteredContents = this.allContents.filter(user => {
        return user.firstName.toLowerCase().includes(text) || user.lastName.toLowerCase().includes(text) || (user.login || '').toLowerCase().includes(text) || user.email.toLowerCase().includes(text);
      });
    } else {
      this.filteredContents = null;
    }
  }
  selectSidebarItem(user) { }

}
