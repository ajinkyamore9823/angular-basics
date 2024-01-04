import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'pagination',
  templateUrl: './pagination.component.html',
  styleUrls: ['./pagination.component.scss']
})
export class PaginationComponent implements OnInit {

  constructor() { }
  @Input() pageCount: number;
  @Input() visiblePages: number;
  showPage : boolean = false;
  @Input() currentPage = 1;

  @Output() afterPageSelected: EventEmitter<any> = new EventEmitter();

  // PAGINATION PROCESS
  static processPages(list: any, pages: number, perPage: number) {
    const newList = [];
    pages = Math.ceil(list.length / perPage);
    Array.from(Array(pages).keys()).forEach((d, i) => {
      newList.push(list.slice(perPage * i, perPage * (i + 1)));
    });
    return newList;
  }

  ngOnInit(): void {
    // if(this.pageCount > 1)
    // {
    //   this.showPage = true;
    // }
    // console.log('pge',this.pageCount);
  }

  renderVisiblePages() {
    const arr = Array.from(Array(this.pageCount).keys()).map(d => d + 1);
    // const startCount = this.currentPage - this.visiblePages <= this.visiblePages ? 0 : this.currentPage - this.visiblePages;
    // const endCount = this.currentPage + 1 >= this.pageCount ? this.pageCount : this.currentPage + 1;
    const startCount = (this.currentPage - 3) <= 0 ? 0:this.currentPage - 3
    let endCount = (this.currentPage + 2) < this.pageCount ? this.currentPage + 2:arr.length
    // console.log(arr.slice(startCount, endCount))
    if (endCount - startCount < 5) {
      endCount = Math.min(startCount + 5, arr.length);
    }
    return arr.slice(startCount, endCount);
  }

  onNextClick() {
    if (this.currentPage < this.pageCount) {
      this.currentPage++;
      this.afterPageSelected.emit(this.currentPage);
    }
  }

  onPrevClick() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.afterPageSelected.emit(this.currentPage);
    }
  }

  onClick(page: number) {
    this.currentPage = page;
    this.afterPageSelected.emit(this.currentPage);
  }

  resetPage(){
    this.currentPage = 1;
    this.renderVisiblePages()
  }
}
