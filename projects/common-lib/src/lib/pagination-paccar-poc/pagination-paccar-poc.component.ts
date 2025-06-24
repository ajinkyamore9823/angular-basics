import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';

@Component({
  selector: 'pagination-poc',
  templateUrl: './pagination.component.html',
  styleUrls: ['./pagination.component.scss']
})
export class PaginationComponentPoc implements OnInit,OnChanges {
  @Input() showChildDropDown: boolean = true;
  @Input() pageSizeOptions: number[] = [10, 15, 20, 25]; 
  @Input() selectedPageSize: number = 10;
  @Input() value: number;
  @Output() afterPageSizeSelected = new EventEmitter<number>();
  @Input() pageCount: number;
  @Input() visiblePages: number;
  @Input() currentPage = 1;
  @Output() afterPageSelected: EventEmitter<any> = new EventEmitter();
  showPage : boolean = false;
  pageSizeDropdownOptions = [];
  selectedModule = ''

  constructor() { }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes?.selectedPageSize?.currentValue){
  this.selectedPageSize= changes?.selectedPageSize?.currentValue;
    }
  }
  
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
    this.selectedModule = JSON.parse(localStorage.getItem('selectedModule'))
    this.pageSizeDropdownOptions = this.pageSizeOptions.map(val => ({ value: val }));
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
      if(JSON.parse(localStorage.getItem('selectedModule')) == 'vehicle-mapping-component'){  
        this.afterPageSelected.emit(this.currentPage + 1);
       return;
    }
      this.currentPage++;
      this.afterPageSelected.emit(this.currentPage);
    }
  }

  onPrevClick() {
    if (this.currentPage > 1) {
      if(JSON.parse(localStorage.getItem('selectedModule')) == 'vehicle-mapping-component'){  
        this.afterPageSelected.emit(this.currentPage - 1);
       return;
    }
      this.currentPage--;
      this.afterPageSelected.emit(this.currentPage);
    }
  }

  onClick(page: number) {
     if(JSON.parse(localStorage.getItem('selectedModule')) == 'vehicle-mapping-component'){  
        this.afterPageSelected.emit(page);
       return;
    }
    this.currentPage = page;
    this.afterPageSelected.emit(this.currentPage);
  }

  resetPage(){
    this.currentPage = 1;
    this.renderVisiblePages()
  }

  onPageSizeChange(value: number) {
    this.selectedPageSize = value;
    this.afterPageSizeSelected.emit(value);
  }

  scrollToElement() {
    var elmntToView = document.getElementById("dgnRowPerPage");
    elmntToView?.scrollIntoView();
  }
}
