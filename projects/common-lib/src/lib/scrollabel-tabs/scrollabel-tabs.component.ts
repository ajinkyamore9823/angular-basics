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
  @Input() activeTabIndex = 0;
  constructor() { }

  ngOnInit() {
    this.emitSelectedTab.emit(this.tabs[0]);
    this.selectedIndex = this.activeTabIndex;
    this.abc = `translateX(0px)`;
  }

  selectTab(index) {
    this.selectedIndex = index;
    this.emitSelectedTab.emit(this.tabs[index]);
    if (this.scrollable && index < this.tabs.length - 1 ){
      this.scrollTab(index - this.leftTabIdx - 1);
    }
  }

  scrollTab(x) {
    if ((this.atStart && x < 0) || (this.atEnd && x > 0)) {
      return;
    } else {
      this.leftTabIdx = this.leftTabIdx + x;
      this.abc = `translateX(${(this.leftTabIdx) * - 270}px)`;
      this.atStart = this.leftTabIdx === 0;
      this.atEnd = this.leftTabIdx >= this.tabs.length - 3;
    }
  }

}
