import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'lib-json-row',
  templateUrl: './json-row.component.html',
  styleUrls: ['./json-row.component.css']
})
export class JsonRowComponent implements OnInit {
  @Input() jsonRow: any;
  @Input() jsonObject: any;
  constructor() { }

  ngOnInit(): void {
  }

}
