import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'pagination',
  templateUrl: './pagination.component.html',
  styleUrls: ['./pagination.component.scss']
})
export class PaginationComponent implements OnInit {
  @Input() pageCount: number;
  @Input() visiblePages: number;

  currentPage = 1;

  @Output() afterPageSelected: EventEmitter<any> = new EventEmitter()

  constructor() { }

  ngOnInit(): void {
  }

  renderVisiblePages(){
    const arr = Array.from(Array(this.pageCount).keys()).map(d => d + 1);
    const startCount = this.currentPage - 2 <= 2 ? 0 : this.currentPage - 2;
    const endCount = this.currentPage + 1 >= this.pageCount ? this.pageCount : this.currentPage + 1;
    return arr.splice(startCount, endCount);
  }

  onNextClick(){
    if (this.currentPage < this.pageCount){
      this.currentPage++;
      this.afterPageSelected.emit(this.currentPage);
    }
  }

  onPrevClick(){
    if (this.currentPage > 1){
      this.currentPage--;
      this.afterPageSelected.emit(this.currentPage);
    }
  }

  onClick(page){
    this.currentPage = page;
    this.afterPageSelected.emit(page);
  }

}
