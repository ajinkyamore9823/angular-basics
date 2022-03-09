import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-scrollabel-tabs',
  templateUrl: './scrollabel-tabs.component.html',
  styleUrls: ['./scrollabel-tabs.component.scss']
})
export class ScrollabelTabsComponent implements OnInit {
  @Input() tabs;
  selectedIndex = 0;
  abc: string;
  leftTabIdx = 0;
  atStart = true;
  atEnd = false;
  @Input() showBtn = true;
  @Input() scrollable = true;
  @Output() emitSelectedTab = new EventEmitter();
  constructor() { }

  ngOnInit() {
    this.emitSelectedTab.emit(this.tabs[0]);
    this.abc = `translateX(0px)`;
  }

  selectTab(index) {
    this.selectedIndex = index;
    console.log("Index: ", this.selectedIndex);
    this.emitSelectedTab.emit(this.tabs[index]);
    console.log(this.tabs.length, this.leftTabIdx);
    // if (this.tabs.length !== this.leftTabIdx - 1){
    if (this.scrollable){
      this.scrollTab(index - this.leftTabIdx - 1);
    }
    // }
  }

  scrollTab(x) {
    if (this.atStart && x < 0 || this.atEnd && x > 0) {
      return;
    }
    this.leftTabIdx = this.leftTabIdx + x;
    this.abc = `translateX(${(this.leftTabIdx) * -160}px)`;
    this.atStart = this.leftTabIdx === 0;
    this.atEnd = this.leftTabIdx === this.tabs.length - 2;
  }

}
