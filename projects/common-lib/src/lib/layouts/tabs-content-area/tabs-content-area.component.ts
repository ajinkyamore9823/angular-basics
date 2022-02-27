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
    tabs: []
  };

  @Output() onCreate = new EventEmitter();
  @Output() onCancle = new EventEmitter();

  tabs = [];

  constructor() { }

  ngOnInit(): void {

  }

  afterTabSelected() {

  }

  onCancleClicked() {
    this.onCancle.emit();
  }

  onCreateClicked() {
    this.onCreate.emit();
  }

}
