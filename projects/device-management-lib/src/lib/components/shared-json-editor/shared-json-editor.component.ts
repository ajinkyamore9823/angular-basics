import { Component, EventEmitter, Input, OnChanges, OnInit, Output, } from '@angular/core';
import { isArray } from 'util';

@Component({
  selector: 'lib-shared-json-editor',
  templateUrl: './shared-json-editor.component.html',
  styleUrls: ['./shared-json-editor.component.scss'],
})
export class SharedJsonEditorComponent implements OnInit, OnChanges {
  @Input() jsonObject: any;
  @Output() onSaved: EventEmitter<any> = new EventEmitter()
  treeObject = []
  searchModel: string;

  jr = (window as any).jR;


  constructor() { }

  ngOnInit(): void {

  }
  ngOnChanges(): void {

    this.jr.init()
    this.jr.jsonToForm(JSON.stringify(this.jsonObject))

    // this.produceJSONEditorFormat()
  }
  setKeyValue(obj, newValue) {
    console.log(obj, newValue)
  }
  produceJSONEditorFormat() {
    this.buildTreeObject(this.jsonObject, '')

    console.log('treeObject', this.treeObject)
  }
  buildTreeObject(object, parentKey) {

    return Object.keys(object).forEach((j) => {
      const isArr = isArray(object[j])
      if (typeof object[j] === 'object') {
        const o = { key: j, value: object[j], isArr, parentKey, children: this.getObject(object[j], j) }
        this.treeObject.push(o)
      } else {
        this.treeObject.push({ key: j, isArr, value: object[j], parentKey, newValue: object[j] })
      }

    })
  }
  getObject(object, parentKey) {
    return Object.keys(object).map((j) => {
      const isArr = isArray(object[j])
      console.log(isArr, object[j])
      if (typeof object[j] === 'object') {
        const o = { key: j, parentKey, isArr, children: this.getObject(object[j], j) }
        return o;
      } else {
        return { key: j, parentKey, isArr, value: object[j], newValue: object[j] }
      }
    })
  }
  save() {
    // console.log(this.treeObject, this.jsonObject)
    // const obj = this.restoreInObject(this.treeObject, {})
    // console.log('>>>> restored object >>> ', this.treeObject, obj)
    const json = this.jr.formToJson(0)

    this.jr.formToJson_end_hook = function () {

    };
    console.log(json)
    this.onSaved.emit(JSON.parse(json))
  }
  restoreInObject(rowObject, obj) {
    rowObject.forEach(o => {
      if (!obj) {
        if (!o.isArr) { obj = {} } else { obj = [] }
      }
      console.log(o.key, o.newValue)
      if (o.editable) {
        obj[o.key] = o.newValue || ''
      } else {
        if (o.children) {

          if (o.isArr) {
            console.log('>>>', o.isArr, o.key, obj)
            obj[o.key] = []
            const temp = this.restoreInObject(o.children, obj[o])

            obj[o.key] = Object.values(temp)
          } else {
            if (!obj) { obj = {} }
            obj[o.key] = this.restoreInObject(o.children, obj[o])
          }


        } else {
          if (o.isArr) {
            obj.push(o.newValue)
          } else {
            obj[o.key] = o.newValue
          }
          //obj[o.key] = o.newValue
        }
      }

    });

    return obj
  }
  patchValue(key, val, o) {
    if (key) {
      const tKey = key.pop()
      if (this.jsonObject[tKey]) {
        this.patchValue(key, val, this.jsonObject[tKey])
      }
    }
  }
  updateDeviceList(event) {

  }

  deleteRow(key) {
    const index = this.treeObject.findIndex(item => item.key === key);
    if (index != -1) {
      this.treeObject.splice(index, 1);
      //   this.restoreInObject(this.treeObject, {})
      // this.onSaved.emit(this.jsonObject)
      console.log("delete key event ", key, index, this.treeObject);
    } else {
      const childIndex = this.treeObject[0].children.findIndex(item => item.key === key);

      this.treeObject[0].children.splice(childIndex, 1);
      //   //   this.restoreInObject(this.treeObject, {})
      //   // this.onSaved.emit(this.jsonObject)
      console.log("delete key event else", key, childIndex, this.treeObject);
    }


  }

  // deleteChildRowEvent(key){
  //   const index = this.treeObject.findIndex(item => item.key === key);
  //   this.treeObject.splice (index,1);
  //       this.restoreInObject(this.treeObject, {})
  //     this.onSaved.emit(this.jsonObject)
  //   console.log("delete child key event ",key,index,this.treeObject);

  // }



}
