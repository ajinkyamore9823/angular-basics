import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'tabs-content-area',
  templateUrl: './tabs-content-area.component.html',
  styleUrls: ['./tabs-content-area.component.css']
})
export class TabsContentAreaComponent implements OnInit {
  @Input() mainContentOptions = {
    createBtn: 'Create New',
    cancleBtn: 'Cancle',
    tabs: ['Tab Title'],
    onCreateClicked: () => {},
    onEditClicked: () => {},
    afterTabSelected: (label) => {},
  };
  tabs = [];

  constructor() { }

  ngOnInit(): void {

  }

  afterTabSelected(label: string) {
    this.mainContentOptions.afterTabSelected(label);
  }

  onEditClicked() {
    this.mainContentOptions.onEditClicked();
  }

  onCreateClicked() {
    this.mainContentOptions.onCreateClicked();
  }

}
