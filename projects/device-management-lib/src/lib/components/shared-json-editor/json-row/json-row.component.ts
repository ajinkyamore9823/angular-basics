import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'lib-json-row',
  templateUrl: './json-row.component.html',
  styleUrls: ['./json-row.component.css']
})
export class JsonRowComponent implements OnInit {
  @Input() jsonRow: any;
  @Input() jsonObject: any;
  @Output() keyUpdate: EventEmitter<any> = new EventEmitter();
  constructor() { }

  ngOnInit(): void {
  }
  add() {
    this.jsonRow.push({ key: null, value: null, newValue: null })
  }
  remove() {

  }

}
