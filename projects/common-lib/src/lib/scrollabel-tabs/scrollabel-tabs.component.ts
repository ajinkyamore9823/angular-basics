import { Component, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, Subscription } from 'rxjs';
//import { IntercomService } from 'common-lib';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-scrollabel-tabs',
  templateUrl: './scrollabel-tabs.component.html',
  styleUrls: ['./scrollabel-tabs.component.scss']
})
export class ScrollabelTabsComponent implements OnInit, OnDestroy {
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
  @Output() tabsftCampValue: EventEmitter<any> = new EventEmitter();
  @Output() tabSaveValue: EventEmitter<any> = new EventEmitter();
  @Input() events: Observable<number>;
  @Input() contentOptions: any = {};
  
  constructor(private router: Router) { }

  ngOnInit() {
    this.emitSelectedTab.emit(this.tabs[0]);
    this.selectedIndex = this.activeTabIndex;
    if (this.events !== undefined) {
      this.eventsSubscription = this.events.subscribe((d) => {
        if (d !== null) {
          this.selectTab(d);
        }
      }
      );
    }
    this.abc = `translateX(0px)`;
    this.changeTab();
    this.changeSftCampBtn();
    this.changeSaveTab();
  }

  selectTab(index) {
    this.selectedIndex = index;
    this.activeTabIndex = index;
    this.emitSelectedTab.emit(this.tabs[index]);
  
    if (this.scrollable && index < this.tabs.length - 1) {
      this.scrollTab(index - this.leftTabIdx - 1);
    }
    // this.changingValue.next(true);
  }


  scrollTab(x) {
    if ((this.atStart && x < 0) || (this.atEnd && x > 0)) {
      return;
    } else if (this.tabs.length <= 3) {
      return;
    } else {
      this.leftTabIdx = this.leftTabIdx + x;
      this.leftTabIdx = this.leftTabIdx < 0 ? 0 : this.leftTabIdx
      this.abc = `translateX(${(this.leftTabIdx) * - 270}px)`;
      this.atStart = this.leftTabIdx === 0;
      this.atEnd = (this.leftTabIdx >= (this.tabs.length - 3));
    }

  }

  changeTab() {
    // console.log('tabs from scroll', this.selectedIndex);
    if (this.selectedIndex == 0) {
      this.contentOptions.createBtn = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.EDIT_GROUP.NEXT'
      this.contentOptions.isDisabled = false;
      this.tabValue.emit({ createBtn: this.contentOptions.createBtn, isDisabled: this.contentOptions.isDisabled });

    }
    else if (this.selectedIndex == 1) {
      this.contentOptions.createBtn = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.CREATE_NEW_GROUP'
      this.contentOptions.isDisabled = true;
      this.tabValue.emit({ createBtn: this.contentOptions.createBtn, isDisabled: this.contentOptions.isDisabled });

    }
  }

  changeSaveTab() {
    // console.log('tabs from scroll', this.selectedIndex);
    if (this.selectedIndex == 0) {
      this.contentOptions.createBtn = 'Next'
      this.contentOptions.isDisabled = false;
      this.tabSaveValue.emit({ createBtn: this.contentOptions.createBtn, isDisabled: this.contentOptions.isDisabled });

    }
    else if (this.selectedIndex == 1) {
      this.contentOptions.createBtn = 'Save'
      this.contentOptions.isDisabled = true;
      this.tabSaveValue.emit({ createBtn: this.contentOptions.createBtn, isDisabled: this.contentOptions.isDisabled });

    }
  }
  changeSftCampBtn() {
    // console.log('tabs from scroll', this.selectedIndex);
    if (this.selectedIndex == 0) {
      this.contentOptions.createBtn = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.NEXT'
      this.contentOptions.isDisabled = false;
      this.tabsftCampValue.emit({ createBtn: this.contentOptions.createBtn, isDisabled: this.contentOptions.isDisabled });

    }
    else if (this.selectedIndex == 1) {
      this.contentOptions.createBtn = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.NEXT'
      this.contentOptions.isDisabled = true;
      this.tabsftCampValue.emit({ createBtn: this.contentOptions.createBtn, isDisabled: this.contentOptions.isDisabled });

    }
    else if (this.selectedIndex == 2) {
      this.contentOptions.createBtn = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.CREATE_CAMPAIGN'
      this.contentOptions.isDisabled = false;
      this.tabsftCampValue.emit({ createBtn: this.contentOptions.createBtn, isDisabled: this.contentOptions.isDisabled });
      
    }
  }


  ngOnDestroy(): void {
    if (this.eventsSubscription !== undefined) {
      this.eventsSubscription.unsubscribe();
    }
  }

}
