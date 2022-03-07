import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'creation-content-area',
  templateUrl: './creation-content-area.component.html',
  styleUrls: ['./creation-content-area.component.scss']
})
export class CreationContentAreaComponent implements OnInit {
  @Input() contentOptions : any = {
    createBtn: 'Create New',
    cancleBtn: 'Cancel',
    tab: ['New Something'],
  };

  tabs = [];

  constructor() { }

  ngOnInit(): void {

  }

  onCancleClicked() {
    if (this.contentOptions && this.contentOptions.onCancleClicked){
      this.contentOptions.onCancleClicked();
    }
  }

  onCreateClicked() {
    this.contentOptions.onCreateClicked();
  }

}
