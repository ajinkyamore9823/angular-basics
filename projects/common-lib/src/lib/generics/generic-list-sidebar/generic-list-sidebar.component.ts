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
  filterDataKeys = ['displayText', 'userRoles'];
  selectedSessionIndex = 0;

  sortKey = null;
  sortIndex = 0;
  sortOrder = true; // false = 'desc' & true = 'asc'
  searchModel: string;
  filteredContents = null;

  constructor() { }

  ngOnInit(): void { }

  updateSearchModel($event: string) {
    const text = $event.toLowerCase();
    if (text) {
      this.filteredContents = this.allContents.filter(user => {
        console.log('filter>>>>>>>>>>>>>>', user);
        let isMatched = false;
        this.filterDataKeys.forEach(fdk => {
                  console.log('filter111111>>>>>>>>>>>>>>', user[fdk], fdk);

                  if ((user[fdk] || '').toString().toLowerCase().includes(text)) {
            isMatched = true;
          }
        });
        return isMatched;
      });
    } else {
      this.filteredContents = null;
    }
  }

  selectSidebarItem(user: any) { }

  sort(i) {
    if (this.sortIndex === i) {
      this.sortOrder = !this.sortOrder;
    }
    this.sortIndex = i;
    this.sortAlphabateically(this.allContents, Object.keys(this.allContents[0])[this.sortIndex], this.sortOrder);
  }

  /*
    // jscpd:ignore-start
  */
  sortAlphabateically(data, key, sortOrder = true) {
    this.sortKey = key;
    if (sortOrder) {
      return data.sort((a, b) => {
        if (a[key] && b[key]) {
          if (a[key].toLowerCase() < b[key].toLowerCase()) { return -1; }
          if (a[key].toLowerCase() > b[key].toLowerCase()) { return 1; }
        } else { return 0; }
      });
    } else {
      return data.sort((a, b) => {
        if (a[key] && b[key]) {
          if (a[key].toLowerCase() > b[key].toLowerCase()) { return -1; }
          if (a[key].toLowerCase() < b[key].toLowerCase()) { return 1; }
        } else { return 0; }
      });
    }
  }
  /*
    // jscpd:ignore-end
  */

}
