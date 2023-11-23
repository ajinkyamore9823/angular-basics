import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { IntercomService } from 'common-lib';




@Component({
  selector: 'lib-json-row',
  templateUrl: './json-row.component.html',
  styleUrls: ['./json-row.component.scss'],

})
export class JsonRowComponent implements OnInit {
  @Input() jsonRow: any;
  @Input() isChild: any;
  @Input() jsonObject: any;
  @Output() deleteRow: EventEmitter<any> = new EventEmitter();
  @Output() deleteChildRow: EventEmitter<any> = new EventEmitter();
  @Input() cbFun;
  constructor(private intercom: IntercomService) { }

  ngOnInit(): void {
  }

  add() {
    this.intercom.publish('JSON_EDITOR', this.jsonObject);
    if (!this.jsonRow.children) { this.jsonRow.children = []; }
    this.jsonRow.children.push({ key: null, value: null, newValue: null, editable: true, parentKey: this.jsonRow.parentKey });
    this.cbFun(this.jsonRow, null, "ADD")
  }
  remove(key) {
    // this.deleteRow.emit(key);
    // this.deleteChildRow.emit(key);
    this.cbFun(this.jsonRow, key, "DELETE")
  }

  deleteChildRowEvent(key) {
    //this.deleteRow.emit(key);
    this.cbFun(this.jsonRow, key, "DELETE")
  }

}
