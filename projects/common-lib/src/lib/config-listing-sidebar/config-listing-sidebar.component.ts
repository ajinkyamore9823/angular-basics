import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
// import { IntercomService, PaginationComponent } from 'common-lib';
import { PaginationComponent } from '../pagination/pagination.component';
import { IntercomService } from '../services/intercom.service';

@Component({
  selector: 'lib-config-listing-sidebar',
  templateUrl: './config-listing-sidebar.component.html',
  styleUrls: ['../config-listing.scss']
})

export class ConfigListingSidebarComponent implements OnInit, OnChanges {

  constructor(private intercom: IntercomService) { }
  @Input() listOptions = {
    sortKeys: [],
    sortLabels: [],
    list: [],
    onSelectItem: (item) => { },
    paginationEnabled: true,
  }; // default settings

  // Sorting Variables
  sortKey = null;
  sortIndex = 0;
  sortOrder = true; // false = 'desc' & true = 'asc'

  searchModel: string;  // Search Value
  selectedItem = {};    // Selected Item
  content = [];         // Rendred Content
  paginatedContent = [];

  // Pagination VARIABLES
  CURR_PAGE = 1;
  PER_PAGE = 20;
  PAGES = 1;
  selectedModule;

  sItem = {
    'user-mgmt': 'selectedUser',
    'role-mgmt': 'selectedRole',
    'customer-mgmt': 'selectedCustomer',
    // 'role-mgmt': 'selectedRole',
    // 'role-mgmt': 'selectedRole'
  };

  ngOnChanges(changes: SimpleChanges) {
    this.content = changes.listOptions.currentValue.list;
    // const sel = this.intercom.getPersist(this.sItem[this.selectedModule]);
    // console.log("Sel: ", sel);
    if (this.listOptions.paginationEnabled) {
      this.sort(0, false);
      this.paginatedContent = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
      this.PAGES = this.paginatedContent.length;
      if (Object.keys(this.paginatedContent[0][0]).length > 0) {
        this.selectSidebarItem(this.paginatedContent[0][0]);
      }
    } else {
      this.sort(0, false);
      if (Object.keys(this.content[0]).length > 0) {
        this.selectSidebarItem(this.content[0]);
      }
    }
  }

  ngOnInit(): void {
    this.content = this.listOptions.list;
    this.sortIndex = 0;
    this.sortOrder = true;
    this.intercom.getISub('selectedModule').subscribe(data => {
      this.selectedModule = data; ;
    });
    // this.sort(0);
    // console.log("First: ", this.content[0]);
    // this.selectSidebarItem(this.content[0]);
    // if (this.listOptions.paginationEnabled) {
    //   this.paginatedContent = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
    //   this.PAGES = this.paginatedContent.length;
    //   this.selectSidebarItem(this.paginatedContent[0][0]);
    // }
  }

  sort(i , stric = true) {
    this.CURR_PAGE = 1;
    if (this.sortIndex === i && stric) {
      this.sortOrder = !this.sortOrder;
    }
    this.sortIndex = i;
    if (this.listOptions.paginationEnabled) {
      this.sortAlphabateically(this.content, this.listOptions.sortKeys[this.sortIndex], this.sortOrder);
      this.paginatedContent = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
    } else {
      this.sortAlphabateically(this.content, this.listOptions.sortKeys[this.sortIndex], this.sortOrder);
    }
  }

  /*
    // jscpd:ignore-start
 */
  sortAlphabateically(data, key, sortOrder = true) {
    this.CURR_PAGE = 1;
    try {
      this.sortKey = key;
      if (sortOrder) {
        return data.sort((a, b) => {
          if (parseInt(a[key], 0)) {
            if (a[key] && b[key]) {
              if (parseInt(a[key], 0) < parseInt(b[key], 0)) { return -1; }
              if (parseInt(a[key], 0) > parseInt(b[key], 0)) { return 1; }
            } else { return 0; }
          } else {
            if (a[key] && b[key]) {
              if (a[key].toLowerCase() < b[key].toLowerCase()) { return -1; }
              if (a[key].toLowerCase() > b[key].toLowerCase()) { return 1; }
            } else { return 0; }
          }
        });
      } else {
        return data.sort((a, b) => {
          if (parseInt(a[key], 0)) {
            if (a[key] && b[key]) {
              if (parseInt(a[key], 0) > parseInt(b[key], 0)) { return -1; }
              if (parseInt(a[key], 0) < parseInt(b[key], 0)) { return 1; }
            } else { return 0; }
          } else {
            if (a[key] && b[key]) {
              if (a[key].toLowerCase() > b[key].toLowerCase()) { return -1; }
              if (a[key].toLowerCase() < b[key].toLowerCase()) { return 1; }
            } else { return 0; }
          }
        });
      }
    } catch (error) {

    }
  }
  /*
    // jscpd:ignore-end
 */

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
    if (this.listOptions.paginationEnabled) {
      this.sortOrder = true;
      if (this.searchModel === '') {
        this.sortAlphabateically(this.content, Object.keys(this.content[0])[this.sortIndex]);
        this.paginatedContent = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
      } else {
        this.sortAlphabateically(value, Object.keys(value[0])[this.sortIndex]);
        this.paginatedContent = PaginationComponent.processPages(value, this.PAGES, this.PER_PAGE);
      }
      this.PAGES = this.paginatedContent.length;
    } else {
      if (this.searchModel === '') {
        this.content = this.listOptions.list;
      } else {
        this.content = value;
      }
      this.sortOrder = true;
      this.sortAlphabateically(this.content, Object.keys(this.content[0])[this.sortIndex]);
    }

  }
}
