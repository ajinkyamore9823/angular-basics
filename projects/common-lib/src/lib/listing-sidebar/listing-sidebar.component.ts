import { Component, Input, OnInit } from '@angular/core';

interface ListOptions {
  sortKeys: string[];
  sortLabels: string[];
  list: object[];
}

@Component({
  selector: 'listing-sidebar',
  templateUrl: './listing-sidebar.component.html',
  styleUrls: ['./listing-sidebar.component.scss']
})
export class ListingSidebarComponent implements OnInit {
  @Input() listOptions: ListOptions;

  // Sorting Variables
  sortKey = null;
  sortIndex = 0;
  sortOrder = false; // false = 'desc' & true = 'asc'

  // Search Value
  searchModel: string;

  // Selected Item
  selectedItem = {};

  // Rendred Content
  content = [];


  constructor() { }

  ngOnInit(): void {
    this.content = this.listOptions.list;
    this.sort(0);
    this.selectSidebarItem(this.content[0]);
  }

  sort(i) {
    if (this.sortIndex === i) {
      this.sortOrder = !this.sortOrder;
    }
    this.sortIndex = i;
    this.sortAlphabateically(this.content, Object.keys(this.content[0])[this.sortIndex], this.sortOrder);
  }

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

  selectSidebarItem(item) {
    this.selectedItem = item;
  }

  afterSearch({ search, value }) {
    this.searchModel = search;
    if (this.searchModel === '') {
      this.content = this.listOptions.list;
      this.sortOrder = true;
      this.sortAlphabateically(this.content, Object.keys(this.content[0])[this.sortIndex]);
    } else {
      this.content = value;
    }
  }
}
