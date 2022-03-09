import { Component, EventEmitter, Input, OnChanges, OnInit, Output, ViewChild, ViewChildren, QueryList, ChangeDetectorRef } from '@angular/core';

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




  constructor(private cd: ChangeDetectorRef) { }

  ngOnInit(): void {

  }
  ngOnChanges(): void {
    this.produceJSONEditorFormat()
  }
  produceJSONEditorFormat() {
    this.buildTreeObject(this.jsonObject, '')

    console.log('treeObject', this.treeObject)
  }
  buildTreeObject(object, parentKey) {
    return Object.keys(object).forEach((j) => {
      if (typeof object[j] === 'object') {
        const o = { key: j, value: object[j], parentKey, children: this.getObject(object[j], j) }
        this.treeObject.push(o)
      } else {
        this.treeObject.push({ key: j, value: object[j], parentKey, newValue: object[j] })
      }

    })
  }
  getObject(object, parentKey) {
    return Object.keys(object).map((j) => {
      if (typeof object[j] === 'object') {
        const o = { key: j, parentKey, children: this.getObject(object[j], j) }
        return o;
      } else {
        return { key: j, parentKey, value: object[j], newValue: object[j] }
      }
    })
  }
  save() {
    console.log(this.treeObject, this.jsonObject)
    const obj = this.restoreInObject(this.treeObject, {})
    console.log('>>>> restored object >>> ', this.treeObject, obj)
    this.onSaved.emit(this.jsonObject)
  }
  restoreInObject(rowObject, obj) {
    rowObject.forEach(o => {
      if (!obj) {
        if (typeof o.key == 'string') { obj = {} } else { obj = [] }
      }
      console.log(o.key, o.newValue)
      if (o.editable) {
        obj[o.key] = o.newValue || ''
      } else {
        if (o.children) {
          if (typeof o.key != 'string') {
            obj.push(this.restoreInObject(o.children, obj[o]))
          } else {
            obj[o.key] = this.restoreInObject(o.children, obj[o])
          }


        } else {
          if (typeof o.key != 'string') {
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
updateDeviceList(event){

}

deleteRow(key){
  const index = this.treeObject.findIndex(item => item.key === key);
  if(index != -1){
      this.treeObject.splice (index,1);
    //   this.restoreInObject(this.treeObject, {})
    // this.onSaved.emit(this.jsonObject)
  console.log("delete key event ",key,index,this.treeObject);
  }else{
      const childIndex = this.treeObject[0].children.findIndex(item => item.key === key);

   this.treeObject[0].children.splice (childIndex,1);
  //   //   this.restoreInObject(this.treeObject, {})
  //   // this.onSaved.emit(this.jsonObject)
  console.log("delete key event else",key,childIndex,this.treeObject);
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
