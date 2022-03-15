import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { PaginationComponent } from '../pagination/pagination.component';

@Component({
  selector: 'listing-sidebar',
  templateUrl: './listing-sidebar.component.html',
  styleUrls: ['./listing-sidebar.component.scss']
})
export class ListingSidebarComponent implements OnInit, OnChanges {
  @Input() listOptions = {
    sortKeys: [],
    sortLabels: [],
    list: [],
    onSelectItem: (item) => { }
  }; // default settings

  // Sorting Variables
  sortKey = null;
  sortIndex = 0;
  sortOrder = false; // false = 'desc' & true = 'asc'

  searchModel: string; // Search Value
  selectedItem = {};   // Selected Item
  content = []; // Rendred Content
  paginatedContent = [];

  // Pagination VARIABLES
  CURR_PAGE = 1;
  PER_PAGE = 20;
  PAGES = 1;

  constructor() { }

  ngOnChanges(changes: SimpleChanges) {
    this.content = changes.listOptions.currentValue.list;
    this.sort(0);
    console.log('Changed: ', this.content[0] == {});
    if (Object.keys(this.content[0]).length !== 0) {
      this.selectSidebarItem(this.content[0]);
    }
    this.paginatedContent = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
    this.PAGES = this.paginatedContent.length;
  }

  ngOnInit(): void {
    this.content = this.listOptions.list;
    this.sort(0);
    this.selectSidebarItem(this.content[0]);
    this.paginatedContent = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
    this.PAGES = this.paginatedContent.length;
  }

  sort(i) {
    if (this.sortIndex === i) {
      this.sortOrder = !this.sortOrder;
    }
    this.sortIndex = i;
    this.sortAlphabateically(this.content, this.listOptions.sortKeys[this.sortIndex], this.sortOrder);
  }

  sortAlphabateically(data, key, sortOrder = true) {
    try {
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
    } catch (error) {

    }
  }

  afterPageSelected(page) {
    this.CURR_PAGE = page;
    this.paginatedContent = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
    this.PAGES = this.paginatedContent.length;
  }

  selectSidebarItem(item) {
    this.selectedItem = item;
    this.listOptions.onSelectItem(item);
  }

  afterSearch({ search, value }) {
    this.searchModel = search;
    if (this.searchModel === '') {
      this.paginatedContent[this.CURR_PAGE - 1] = PaginationComponent.processPages(this.listOptions.list, this.PAGES, this.PER_PAGE)[this.CURR_PAGE - 1];
      this.sortOrder = true;
      this.sortAlphabateically(this.content, Object.keys(this.content[0])[this.sortIndex]);
    } else {
      this.paginatedContent[this.CURR_PAGE - 1] = value;
    }
  }
}
