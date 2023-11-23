import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'tabs',
  templateUrl: './tabs.component.html',
  styleUrls: ['./tabs.component.scss']
})
export class TabsComponent implements OnInit {
  active: string;
  @Input() tabs: string[]; 
  @Output() afterTabSelected: EventEmitter<string> = new EventEmitter();
  @Input() mainContentOptions = {
    onRefreshBtn: () => {}
  };
  showRefreshBtn = false;
  constructor(private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.active = this.tabs[0];
    // this.showRefreshBtn = this.route.snapshot.routeConfig.path === 'view-device-monitoring' ? true: false;
  }

  onClick(tab: string) {
    this.active = tab;
    this.afterTabSelected.emit(tab);
  }
  onRefreshBtn(){
    this.mainContentOptions.onRefreshBtn();
  }
  
}
