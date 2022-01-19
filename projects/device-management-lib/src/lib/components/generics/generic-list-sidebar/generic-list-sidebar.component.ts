import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'lib-generic-list-sidebar',
  templateUrl: './generic-list-sidebar.component.html',
  styleUrls: ['./generic-list-sidebar.component.scss']
})
export class GenericListSidebarComponent implements OnInit {
  createNewBtnText = 'New Device Type'
  createNewBtnRouterLink;

  allContents = []
  genListHeaders = ['Device Type Name', 'Device Type']
  dataDisplayKeys = ['deviceTypeName', 'deviceType']
  filterDataKeys = ['deviceTypeName', 'deviceType', 'login']

  searchModel: string;
  filteredContents = null;

  constructor() { }

  ngOnInit(): void {
  }

  updateSearchModel($event) {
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

  selectSidebarItem(user) { }

}
