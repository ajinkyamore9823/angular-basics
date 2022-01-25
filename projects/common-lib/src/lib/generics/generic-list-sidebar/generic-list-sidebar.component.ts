import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'lib-generic-list-sidebar',
  templateUrl: './generic-list-sidebar.component.html',
  styleUrls: ['./generic-list-sidebar.component.scss']
})
export class GenericListSidebarComponent implements OnInit {
  createNewBtnText = 'Create New';
  createNewBtnRouterLink: any;

  allContents = [];
  genListHeaders = ['Name', 'Role'];
  imageUrlKey = 'imageUrl';
  dataDisplayKeys = ['displayText', 'userRoles'];
  filterDataKeys = ['displayText', 'userRoles', 'login'];
  selectedSessionIndex = 0;

  searchModel: string;
  filteredContents = null;

  constructor() { }

  ngOnInit(): void {

  }

  updateSearchModel($event: string) {
    const text = $event.toLowerCase();
    if (text) {
      this.filteredContents = this.allContents.filter(user => {
        let isMatched = false;
        this.filterDataKeys.forEach(fdk => {
          if ((user[fdk] || '').toLowerCase().includes(text)) {
            isMatched = true;
          }
        });
        return isMatched;
      });
    } else {
      this.filteredContents = null;
    }
  }

  selectSidebarItem(user: any) {
  }

}
