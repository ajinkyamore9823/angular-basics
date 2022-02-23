import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'tabs',
  templateUrl: './tabs.component.html',
  styleUrls: ['./tabs.component.scss']
})
export class TabsComponent implements OnInit {
  active: string;
  @Input() tabs: string[];
  @Output() afterTabSelected: EventEmitter<string> = new EventEmitter();

  constructor() { }

  ngOnInit(): void {
    this.active = this.tabs[0];
  }

  onClick(tab: string) {
    this.active = tab;
    this.afterTabSelected.emit(tab);
  }

}
