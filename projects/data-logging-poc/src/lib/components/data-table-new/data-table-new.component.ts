import { Component, Input, EventEmitter, Output, SimpleChanges, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { PaginationComponent } from 'common-lib';

@Component({
  selector: 'lib-data-table-new',
  templateUrl: './data-table-new.component.html',
  styleUrls: ['./data-table-new.component.scss']
})
export class DataTableNewComponent {
  @Input() public cols = [];
  @Input() public dataSource = [];
  @Input() public currentPage = 1;
  @Input() public totalPages = 1;
  @Input() public showLoading: boolean = true;
  @Input() public loaderMessage: string = '';
  @Input() public allDataSource = [];
  @Input() public paginationDisable: boolean = false;
  @Input() public showOTAHistoryFilter: boolean = false;
  @Input() public filterDisable: boolean = false;
  @Output() rowClicked = new EventEmitter<any>();
  @Output() componentFilterSelected = new EventEmitter<any>();
  @Output() pageSizeSelected = new EventEmitter<any>();
  @ViewChild('paginationRef') elPagination: any;
  isDesc: boolean = true;
  tableDataSource = new MatTableDataSource<any>();
  selectedPageSize: number = 10;
  defaultPageSize: number = 10;
  pageSizeOptions = [
    {
      value: "5"
    },
    {
      value: "10"
    },
    {
      value: "15"
    },
    {
      value: "20"
    },
    {
      value: "25"
    }
  ];
  //OTA History filter
  componentFilterOptions = [
    {name:'SCM', value:'SCM', checked:true},
    {name:'BMS', value:'BMS', checked:true},
    {name:'TCU', value:'TCU', checked:true}
  ]

  ngOnChanges(changes: SimpleChanges) {
    if(changes.currentPage) {
      this.currentPage = changes.currentPage.currentValue;
    }
    if(changes.totalPages) {
      this.totalPages = changes.totalPages.currentValue;
    }
    if(changes.dataSource) {
      this.dataSource = changes.dataSource.currentValue;
      this.tableDataSource.data = this.dataSource;
    }
    if(changes.allDataSource) {
      this.allDataSource = changes.allDataSource.currentValue;
    }
    if(changes.showLoading) {
      this.showLoading = changes.showLoading.currentValue;
    }
  }

  onRowClick(value) {
    this.rowClicked.emit(value);
  }

  onPageSizeSelected(event) {
    this.selectedPageSize = event.value;
    this.pageSizeSelected.emit(this.selectedPageSize);
    this.resetPagination();
  }

  onPageSelected(page) {
    this.currentPage = page;
  }

  resetPagination() {
    this.dataSource = PaginationComponent.processPages(this.allDataSource, this.totalPages, this.selectedPageSize);
    this.tableDataSource.data = this.dataSource;
    this.currentPage = 1;
    this.totalPages = this.dataSource.length;
    if (this.elPagination) {
      this.elPagination.resetPage();
    }
  }

  resetPaginationPages() {
    this.currentPage = 1;
    if (this.elPagination) {
      this.elPagination.resetPage();
    }
  }

  scrollToElement() {
    var elmntToView = document.getElementById("rowPerPageRef");
    elmntToView.scrollIntoView();
  }

  sortColumn(event) {
    this.isDesc = !this.isDesc;
    const property = event;
    const sortOrder = this.isDesc ? -1 : 1;
    let dataSourceForSort = this.allDataSource;
    if(property == 'Start Date' || property === 'End Date') {
      dataSourceForSort.sort((a, b) => {
        let aDate = new Date(a[property]).toISOString();
        let bDate = new Date(b[property]).toISOString();
        if (sortOrder === -1) {
          return bDate.localeCompare(aDate);
        } else {
          return aDate.localeCompare(bDate);
        }
      });
    } else {
      dataSourceForSort.sort(function (a, b) {
        if (a[property] < b[property]) {
          return -1 * sortOrder;
        }
        else if (a[property] > b[property]) {
          return 1 * sortOrder;
        }
        else {
          return 0;
        }
      });
    }

    this.dataSource = PaginationComponent.processPages(dataSourceForSort, this.totalPages, this.selectedPageSize);
    this.tableDataSource.data = this.dataSource;
    this.currentPage = 1;
    this.totalPages = this.dataSource.length;
    if (this.elPagination) {
      this.elPagination.resetPage();
    }
  }

  onComponentFilterChange(event) {
    event.stopPropagation();
    const getFilterOptions = [...this.componentFilterOptions];
    this.componentFilterSelected.emit(getFilterOptions);
    this.currentPage = 1;
    if (this.elPagination) {
      this.elPagination.resetPage();
    }
  }
}
