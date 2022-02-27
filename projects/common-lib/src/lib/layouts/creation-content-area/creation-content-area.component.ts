import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'creation-content-area',
  templateUrl: './creation-content-area.component.html',
  styleUrls: ['./creation-content-area.component.scss']
})
export class CreationContentAreaComponent implements OnInit {

  @Input() createBtn = 'Create New';
  @Input() cancleBtn = 'Cancle';
  @Input() tab = 'New Something';

  @Output() onCreate = new EventEmitter();
  @Output() onCancle = new EventEmitter();

  tabs = [];

  constructor() { }

  ngOnInit(): void {
    this.tabs = [this.tab];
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
