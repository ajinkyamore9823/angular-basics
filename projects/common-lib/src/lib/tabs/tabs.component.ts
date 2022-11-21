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
  @Output() onHumbergClick : EventEmitter<any> = new EventEmitter();
  @Input() mainContentOptions = {
    onRefreshBtn: () => {}
  };
  showRefreshBtn = false;
  showHambergBtn = false;
  constructor(private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.active = this.tabs[0];
    this.showRefreshBtn = this.route.snapshot.routeConfig.path === 'view-device-monitoring' ? true: false;
    this.showHambergBtn = this.route.snapshot.routeConfig.path === 'customer-details' ? true: false;
  }

  onClick(tab: string) {
    this.active = tab;
    this.afterTabSelected.emit(tab);
  }
  onHamClick(){
    this.onHumbergClick.emit();
  }
  onRefreshBtn(){
    this.mainContentOptions.onRefreshBtn();
  }
  
}
