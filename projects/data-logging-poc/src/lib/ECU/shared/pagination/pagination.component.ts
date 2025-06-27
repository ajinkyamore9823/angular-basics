import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { KpitSelectComponent } from '../../common/kpit-select/kpit-select.component';
import { SelectOption } from '../../interfaces/common-enum';
import { AssetUrlPipeStandalone } from '../../Pipe/asset-url.pipe';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [CommonModule, KpitSelectComponent, AssetUrlPipeStandalone],
  templateUrl: './pagination.component.html',
  styleUrls: ['./pagination.component.scss'],
})
export class PaginationComponent implements OnInit, OnChanges {
  @Input() totalItems!: number;
  @Input() currentPage: number = 1;
  @Input() disableClass: boolean = false;
  @Output() pageChanged: EventEmitter<{
    pageNumber: number;
    pageSize: number;
  }> = new EventEmitter<{ pageNumber: number; pageSize: number }>();
  pageSizes: Array<SelectOption>;
  numberArray = [50, 100, 200, 300, 400];
  selectedPageSize: SelectOption = { label: '50', value: 50 };
  pages: Array<any>;
  visibleRangeStart: any = 1;
  totalPages!: number;

  /**
   *
   * onChangePageSize
   *  */
  onChangePageSize = (pageSize: SelectOption) => {
    this.selectedPageSize = pageSize;
    this.pageChanged.emit({
      pageNumber: 1,
      pageSize: pageSize.value,
    });
    this.currentPage = 1;
    this.getTotalPages();
  };
  /**
   *
   * ngOnInit
   *  */
  ngOnInit(): void {
    this.createDropdownData();
  }
  /**
   *
   * ngOnChanges
   *  */
  ngOnChanges(changes: SimpleChanges): void {
    if (changes?.['totalItems']) {
      this.getTotalPages();
    }
  }
  /**
   *
   * getTotalPages
   *  */
  getTotalPages = () => {
    this.totalPages = Math.ceil(this.totalItems / this.selectedPageSize.value);
    this.getPages();
  };
  /**
   *
   * getPages
   *  */
  getPages = () => {
    const totalPages = this.totalPages;
    const pagesToShow = 5;
    let pages: any[] = [];

    if (totalPages <= pagesToShow) {
      pages = Array.from({ length: totalPages }, (_, i) => i + 1);
    } else {
      const currentPage = this.currentPage;
      let visibleRangeStart = Math.max(
        1,
        currentPage - Math.floor(pagesToShow / 2),
      );
      const visibleRangeEnd = Math.min(
        totalPages,
        visibleRangeStart + pagesToShow - 1,
      );

      if (visibleRangeEnd - visibleRangeStart + 1 < pagesToShow) {
        visibleRangeStart = Math.max(1, visibleRangeEnd - pagesToShow + 1);
      }

      pages = Array.from(
        { length: visibleRangeEnd - visibleRangeStart + 1 },
        (_, i) => visibleRangeStart + i,
      );

      if (visibleRangeStart > 1) {
        pages = [1, '...'].concat(pages);
      }
      if (visibleRangeEnd < totalPages) {
        pages = pages.concat(['...', totalPages]);
      }
    }
    this.pages = pages;
  };
  /**
   *
   * goToPage
   *  */
  goToPage = (page: any) => {
    if (page === '...') {
      const pageIndex = this.pages.indexOf('...');
      if (pageIndex === 1) {
        const nextPage = this.pages[pageIndex + 1];
        this.currentPage = Math.max(1, nextPage - 2);
      } else if (pageIndex === this.pages.length - 2) {
        const prevPage = this.pages[pageIndex - 1];
        this.currentPage = Math.min(this.totalPages, prevPage + 2);
      }
    } else if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }

    this.pageChanged.emit({
      pageNumber: this.currentPage,
      pageSize: this.selectedPageSize?.value,
    });
    this.getPages();
  };
  /**
   *
   * goToPreviousPage
   *  */
  goToPreviousPage = () => {
    if (this.currentPage > 1) {
      this.goToPage(this.currentPage - 1);
    }
  };
  /**
   *
   * goToNextPage
   *  */
  goToNextPage = () => {
    if (this.currentPage < this.totalPages) {
      this.goToPage(this.currentPage + 1);
    }
  };
  /**
   *
   * createDropdownData
   *  */
  createDropdownData() {
    this.pageSizes = this.numberArray?.map((item) => ({
      label: item.toString(),
      value: item,
    }));
  }
}
