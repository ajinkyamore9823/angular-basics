import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'main-content-area',
  templateUrl: './main-content-area.component.html',
  styleUrls: ['./main-content-area.component.css']
})
export class MainContentAreaComponent implements OnInit {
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
