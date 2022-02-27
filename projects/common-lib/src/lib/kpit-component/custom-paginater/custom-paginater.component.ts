import { Component, OnInit, Input, Output, EventEmitter, OnChanges } from '@angular/core';

@Component({
  selector: 'lib-custom-paginater',
  templateUrl: './custom-paginater.component.html',
  styleUrls: ['./custom-paginater.component.scss']
})
export class CustomPaginaterComponent implements OnInit, OnChanges {


  totalPages: number = 1;
  currentPage: any = 1;
  previousPageIndex: number;

  previousPageDisabled = true;
  nextPageDisabled = true;
  firstPageDisabled = true;
  lastPageDisabled = true;


  @Input() length: number = 0;
  @Input() pageIndex: number = 0;
  @Input() pageSize: number = 4;
  @Input() pageSizeOptions: number[] = [4, 8, 12];

  @Output() page: EventEmitter<any> = new EventEmitter<any>();

  constructor() { }

  ngOnChanges() {
    this.totalPages = this.getNumberOfPages();
  }

  ngOnInit() {
    this.totalPages = this.getNumberOfPages();
    this.currentPage = this.pageIndex + 1;
    this.previousPageIndex = this.pageIndex;

    this.checkButtonDisable();
  }

  checkButtonDisable() {
    if (this.hasNextPage()) {
      this.nextPageDisabled = false;
    } else {
      this.nextPageDisabled = true;
    }

    if (this.hasPreviousPage()) {
      this.previousPageDisabled = false;
    } else {
      this.previousPageDisabled = true;
    }

    if (this.pageIndex === 0) {
      this.firstPageDisabled = true;
    } else {
      this.firstPageDisabled = false;
    }

    if (this.pageIndex === (this.getNumberOfPages() - 1)) {
      this.lastPageDisabled = true;
    } else {
      this.lastPageDisabled = false;
    }
  }

  firstPage() {
    this.previousPageIndex = this.pageIndex;
    this.pageIndex = 0;
    this.onPageOptionsChange();
  }

  getNumberOfPages() {
    const noOfPages = Math.ceil(this.length / this.pageSize);
    return noOfPages;
  }

  hasNextPage() {
    return this.getNumberOfPages() > this.pageIndex + 1;
  }

  hasPreviousPage() {
    return this.pageIndex > 0;
  }

  lastPage() {
    this.previousPageIndex = this.pageIndex;
    this.pageIndex = this.getNumberOfPages() - 1;
    this.onPageOptionsChange();
  }

  nextPage() {
    if (this.hasNextPage()) {
      this.previousPageIndex = this.pageIndex;
      this.pageIndex++;
      this.onPageOptionsChange();
    }
  }

  previousPage() {
    if (this.hasPreviousPage()) {
      this.previousPageIndex = this.pageIndex;
      this.pageIndex--;
      this.onPageOptionsChange();
    }
  }

  onPageSizeChange() {
    console.log('page size', this.pageSize);
    this.pageSize = Number(this.pageSize);
    this.pageIndex = 0;
    this.onPageOptionsChange();
  }
  onPageOptionsChange() {
    this.totalPages = this.getNumberOfPages();
    this.checkButtonDisable();
    this.currentPage = this.pageIndex + 1;
    this.page.emit(
      {
        length: this.length,
        pageIndex: this.pageIndex,
        pageSize: this.pageSize,
        previousPageIndex: this.previousPageIndex
      }
    );
  }

}
