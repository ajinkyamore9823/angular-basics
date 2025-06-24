import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'tabs-poc',
  templateUrl: './tabs.component.html',
  styleUrls: ['./tabs.component.scss']
})
export class TabsComponentPoc implements OnInit,OnChanges{
  @Input() active: string;
  @Input() tabs: string[]; 
  @Output() afterTabSelected: EventEmitter<string> = new EventEmitter();
  @Input() mainContentOptions = {
    onRefreshBtn: () => {}
  };
  @Input() activeSlide:any;
  @Input() withoutBorderBottom:boolean;

  showRefreshBtn = false;
  constructor(private route: ActivatedRoute) { }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes?.activeSlide?.currentValue){
      console.log(changes);
      this.active = changes?.activeSlide?.currentValue;
    }
  }

  ngOnInit(): void {
    this.active = (this.active)?this.active:this.tabs[0];
    // this.showRefreshBtn = this.route.snapshot.routeConfig.path === 'view-device-monitoring' ? true: false;
  }

  onClick(tab: string) {
    if(JSON.parse(localStorage.getItem('selectedModule')) == 'vehicle-mapping-component'){  
       this.afterTabSelected.emit(tab);
       return;
    }
    this.active = tab;
    this.afterTabSelected.emit(tab);
  }
  onRefreshBtn(){
    this.mainContentOptions.onRefreshBtn();
  }
  
}
