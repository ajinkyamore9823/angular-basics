import { Component, EventEmitter, Input, OnChanges, OnInit, Output } from '@angular/core';

@Component({
  selector: 'lib-shared-json-editor',
  templateUrl: './shared-json-editor.component.html',
  styleUrls: ['./shared-json-editor.component.css']
})
export class SharedJsonEditorComponent implements OnInit, OnChanges {
  @Input() jsonObject: any;
  @Output() onSaved: EventEmitter<any> = new EventEmitter()
  treeObject = []
  constructor() { }

  ngOnInit(): void {
  }
  ngOnChanges(): void {
    this.produceJSONEditorFormat()
  }
  produceJSONEditorFormat() {
    this.buildTreeObject(this.jsonObject)

    console.log('treeObject', this.treeObject)
  }
  buildTreeObject(object) {
    return Object.keys(object).forEach((j) => {
      if (typeof object[j] === 'object') {
        const o = { key: j, children: this.getObject(object[j]) }
        this.treeObject.push(o)
      } else {
        return { key: j, value: object[j], newValue: object[j] }
      }

    })
  }
  getObject(object) {
    return Object.keys(object).map((j) => {
      if (typeof object[j] === 'object') {
        const o = { key: j, children: this.getObject(object[j]) }
        return o;
      } else {
        return { key: j, value: object[j], newValue: object[j] }
      }
    })
  }
  save() {
    console.log(this.treeObject, this.jsonObject)
    this.restoreInObject(this.treeObject, this.jsonObject)
    console.log('>>>>', this.treeObject, this.jsonObject)
    this.onSaved.emit(this.jsonObject)
  }
  restoreInObject(rowObject, obj) {
    rowObject.forEach(o => {
      if (o.children) {
        this.restoreInObject(o.children, obj[o.key])
      } else {
        obj[o.key] = o.newValue
      }
    });
  }
}
