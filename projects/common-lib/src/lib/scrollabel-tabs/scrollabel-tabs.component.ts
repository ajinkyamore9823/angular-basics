import { Component, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges } from '@angular/core';
import { Observable, Subscription } from 'rxjs';
//import { IntercomService } from 'common-lib';

@Component({
  selector: 'app-scrollabel-tabs',
  templateUrl: './scrollabel-tabs.component.html',
  styleUrls: ['./scrollabel-tabs.component.scss']
})
export class ScrollabelTabsComponent implements OnInit,OnDestroy {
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
  private eventsSubscription: Subscription;
  @Output() tabValue: EventEmitter<any> = new EventEmitter();
  @Input() events: Observable<number>;
  @Input() contentOptions : any = {};
  constructor() { } 

  ngOnInit() {
    this.emitSelectedTab.emit(this.tabs[0]);
    this.selectedIndex = this.activeTabIndex;
    if(this.events !== undefined){
      this.eventsSubscription = this.events.subscribe((d) => {
        if(d !== null){
           this.selectTab(d);
        }
        } 
      );
    }    
    this.abc = `translateX(0px)`;
    this.changeTab();
  }

  selectTab(index) {
    this.selectedIndex = index;
    this.activeTabIndex = index;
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

   changeTab(){
    console.log('tabs from scroll',this.selectedIndex);
    if(this.selectedIndex == 0){
      this.contentOptions.createBtn = 'Next'
      this.contentOptions.isDisabled = false;
      this.tabValue.emit({createBtn : this.contentOptions.createBtn, isDisabled: this.contentOptions.isDisabled});
     
    }
    else{
      this.contentOptions.createBtn = 'Create New Group'
      this.contentOptions.isDisabled = true;
      this.tabValue.emit({createBtn : this.contentOptions.createBtn, isDisabled: this.contentOptions.isDisabled});
      
    }
  }


ngOnDestroy(): void {
  if(this.eventsSubscription !== undefined){
    this.eventsSubscription.unsubscribe();
  }  
}

}
