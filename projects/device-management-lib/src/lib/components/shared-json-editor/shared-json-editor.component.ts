import { Component, EventEmitter, Input, OnChanges, OnInit, Output, } from '@angular/core';
import { isArray, isObject } from 'util';
import { MatTreeNestedDataSource, MatTreeFlattener } from '@angular/material/tree';
import { NestedTreeControl } from '@angular/cdk/tree';
import { TreeData, DialogData } from './tree-data.model'
import { of } from 'rxjs';
import { FlatTreeControl } from '@angular/cdk/tree';
import { Injectable } from '@angular/core';
import { MatTreeFlatDataSource } from '@angular/material/tree';
import { BehaviorSubject, Observable, of as observableOf } from 'rxjs';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import {SelectionModel} from '@angular/cdk/collections';
import { RemoveConfirmPopupComponent } from './remove-confirm-popup/remove-confirm-popup.component';

export class FileNode {
  children: FileNode[];
  filename: string;
  type: any;
  isObject: boolean;
  dataType: string;
  isMainNode?: boolean;
}
export class FileFlatNode {
  item: string;
  level: number;
  expandable: boolean;
  hasChild: boolean; // new property
  type: any;
  filename: string;
  isObject: boolean;
  dataType: string;
  isMainNode: boolean;
  constructor(
  ) { }
}


@Injectable()
export class FileDatabase {
  dataChange = new BehaviorSubject<FileNode[]>([]);
originalJson:any;
  get data(): FileNode[] { return this.dataChange.value; }

  constructor() {
    console.log(11111111111111111111, this)
    // this.initialize();
  }

  
  initialize(jsonObject) {
    // Parse the string to json object.
    // const dataObject = JSON.parse(TREE_DATA);
    const dataObject = jsonObject;

    // Build the tree nodes from Json object. The result is a list of `FileNode` with nested
    //     file node as children.
    const data = this.buildFileTree(dataObject, 0);

    // Notify the change.
    this.dataChange.next(data);
  }

  /**
   * Build the file structure tree. The `value` is the Json object, or a sub-tree of a Json object.
   * The return value is the list of `FileNode`.
   */
  buildFileTree(obj: object, level: number): FileNode[] {
    return Object.keys(obj).reduce<FileNode[]>((accumulator, key) => {
      // console.log('$$$$$$$$$$', accumulator, key, obj[key])
      const value = obj[key];
      const node = new FileNode();
      node.filename = key;
      node.isMainNode = Number.isInteger(parseInt(key))?true: false
      // node.type = value

      if (value != null) {
        if (typeof value === 'object') {
          node.children = this.buildFileTree(value, level + 1);
          node.isObject = true;
          node.dataType = Array.isArray(value)? 'array': 'object'
        } else {
          node.type = value;
          node.isObject = false;
          node.dataType = 'string';
        }
      }

      return accumulator.concat(node);
    }, []);
  }

  insertItem(node: any, parent?: FileNode) {
    if(!node.isTop){
    if (!parent.children) parent.children = [];
    if(node.isObject){
    parent.children.push({ filename: node.Name, children: [], isObject: node.isObject, dataType:node.dataType } as FileNode);
    }else{
    parent.children.push({ filename: node.Name, type: node.Description, children: [], isObject: node.isObject, dataType:node.dataType } as FileNode);
  }
    this.dataChange.next(this.data);
}else{
  parent.children.push({ filename: node.Name, type: node.Description, children: [], isObject: node.isObject, dataType:node.dataType } as FileNode);
  this.data.push(parent)
  this.dataChange.next(this.data);
}
  }

  deleteItem(parent: FileNode, name: string, isTop?:boolean): void {
if(!isTop){
    if (parent.children) {
      parent.children = parent.children.filter(c => c.filename !== name);
      this.dataChange.next(this.data);
    }
  }else{
    let d = this.data.filter((item)=> {return item.filename !== name})
    this.dataChange.next(d);
  }
  }
  updateItem(node: FileNode, name: string, type?: string) {
    node.filename = name;
    if(type){
      node.type = type;
    }
    this.dataChange.next(this.data);
  }

}

@Component({
  selector: 'lib-shared-json-editor',
  templateUrl: './shared-json-editor.component.html',
  styleUrls: ['./shared-json-editor.component.scss'],
  providers: [FileDatabase]
})
export class SharedJsonEditorComponent implements OnInit, OnChanges {
  nodeTypOptions = [
    {
      key: 'Add Key Value'
    },
    {
      key: 'Add Object'
    },
    // {
    //   key: 'Add Array'
    // }
  ];
  showMenu = false;
  showMenu2= false;
  showDropdown = false;
  selectedNode:any
  @Input() jsonObject: any;
  @Output() onSaved: EventEmitter<any> = new EventEmitter();
  isTop: boolean;


  treeObject = []
  searchModel: string;

  jr = (window as any).jR;
  nestedTreeControl: NestedTreeControl<TreeData>;
  nestedDataSource: MatTreeNestedDataSource<TreeData>;
  firstProps = [];
  deviceOptions = [{
    key: 'test 1',
    value: 'test 1'
  },
  {
    key: 'test 2',
    value: 'test 2'
  },
  {
    key: 'test 3',
    value: 'test 3'
  }];
  selectedDeviceOption = 'test 1';

  treeControl: FlatTreeControl<FileFlatNode>;
  treeFlattener: MatTreeFlattener<FileNode, FileFlatNode>;
  dataSource: MatTreeFlatDataSource<FileNode, FileFlatNode>;

  constructor(
    public database: FileDatabase,
    private dialog: MatDialog,
    public dialogRef: MatDialogRef<SharedJsonEditorComponent>) {
      
    this.treeFlattener = new MatTreeFlattener(this.transformer, this._getLevel,
      this._isExpandable, this._getChildren);
    this.treeControl = new FlatTreeControl<FileFlatNode>(this._getLevel, this._isExpandable);
    this.dataSource = new MatTreeFlatDataSource(this.treeControl, this.treeFlattener);

    database.dataChange.subscribe(data => {
      this.dataSource.data = data;
      console.log('FFFFFFFFFFFFFFFFFFFFFFF', this.dataSource.data, this.applyRelationships(data), this.buildTreeObject2(this.applyRelationships(this.treeControl.dataNodes)))
    });
  }

  hasChild = (_: number, _nodeData: FileFlatNode) => _nodeData.expandable;
  flatNodeMap = new Map<FileFlatNode, FileNode>();

  /** Map from nested node to flattened node. This helps us to keep the same object for selection */
  nestedNodeMap = new Map<FileNode, FileFlatNode>();
  checkIfObj(node) {
    return node.children || !!node.children?.length
  }
  transformer = (node: FileNode, level: number) => {
    // return new FileFlatNode(!!node.children, node.filename, level, node.type);

    const existingNode = this.nestedNodeMap.get(node);
    const flatNode = existingNode && existingNode.filename === node.filename
      ? existingNode
      : new FileFlatNode();
    flatNode.filename = node.filename;
    flatNode.type = node.type;
    flatNode.level = level;
    flatNode.expandable = !!node.children?.length;                   // edit this to true to make it always expandable
    flatNode.hasChild = !!node.children?.length;  // add this line. this property will help 
    flatNode.isObject = node.isObject;     // us to hide the expand button in a node
    flatNode.dataType = node.dataType;
    flatNode.isMainNode = node.isMainNode;
    this.flatNodeMap.set(flatNode, node);
    this.nestedNodeMap.set(node, flatNode);
    return flatNode;
  }

  private _getLevel = (node: FileFlatNode) => node.level;

  private _isExpandable = (node: FileFlatNode) => node.expandable;

  private _getChildren = (node: FileNode): Observable<FileNode[]> => observableOf(node.children);






  changeState(node) {
    node.isExpanded = !node.isExpanded;
  }
  test(node){
    console.log('ZZZZZZZZZZZZZZZZZZZZZZZZ',node)
  }
  ngOnInit(): void {

    this.database.originalJson = this.jsonObject;
    this.database.initialize(this.jsonObject);


    let arr = this.jsonObject.map(a => a.propertyName);
    arr.forEach((item) => {
      this.firstProps.push({
        key: item,
        value: item
      })
    })
    // this.nestedTreeControl = new NestedTreeControl<TreeData>(this._getChildren);
    // this.nestedDataSource = new MatTreeNestedDataSource();
    // this.dataService._dataChange.subscribe(
    //   data => (this.nestedDataSource.data = data)
    // );
    // this.nestedDataSource.data = this.jsonObject;
  }
  afterSelectingDevice(e) {
    console.log(111, e)
  }
  getKeys(node) {
    if (node && node.propertyName) {
      return [node.propertyName]
    } else
      if (node && !node.propertyName) {

        let keys = Object.keys(node);
        return keys
      }
  }
  getpropName(node) {

    // if()
    if (node && node.propertyName) {
      return node.propertyName;
    } else if (node && !node.propertyName) {
      let keys = Object.keys(node);
      return keys[0];
      // Object.keys(node).forEach((j) => {
      //   return j
      // })
    }

  }
  // private _getChildren = (node: TreeData) => observableOf(node.value);
  // hasNestedChild = (_: number, nodeData: TreeData) => true;
  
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
    // const json = this.jr.formToJson(0)

    // this.jr.formToJson_end_hook = function () {

    // };
    // console.log('$$$$$$$$$', json);
    // this.jr.test();
    let d = this.buildTreeObject2(this.applyRelationships(this.treeControl.dataNodes))
    this.onSaved.emit(d)
  }
  checkIfSingle(node) {
    if (node.propertyName) {
      return true;
    } else {
      return false
    }
  }
  checkIfKeyValue(node) {
    if (node.propertyName) {
      return true;
    } else {
      return false
    }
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


  // =========================================

  refreshTreeData() {
    const data = this.nestedDataSource.data;
    this.nestedDataSource.data = null;
    this.nestedDataSource.data = data;
  }

  // addNode(node: TreeData) {
  //   node.Id = this.service.findNodeMaxId(this.nestedDataSource.data) + 1;
  //   this.nestedDataSource.data.push(node);
  //   this.refreshTreeData();
  // }

  onSelect(event){
    this.selectedNode = event
  }
  addClick(isTop?: boolean, node?:any){
    this.showMenu2 = !this.showMenu2;
    this.showDropdown = true;
    this.isTop = isTop?isTop: false;
  }
  toggleShowMenuFunc(){
    this.showMenu2 = !this.showMenu2;
  }
  addChildNode(childrenNodeData) {
    // const parentNode = this.flatNodeMap.get(childrenNodeData.currentNode);
    // parentNode.filename = childrenNodeData.currentNode.filename
    // this.database.insertItem(parentNode!, childrenNodeData.node.Name, childrenNodeData.node.isObject);
    // this.treeControl.expand(childrenNodeData.node);
if(childrenNodeData.currentNode){
    const parentNode = this.flatNodeMap.get(childrenNodeData.currentNode);
    parentNode.filename = childrenNodeData.currentNode.filename
    this.database.insertItem(childrenNodeData.node, parentNode!);
}else{
  // this.database.insertItem(childrenNodeData.node);
  //dataSource._data._value
  let obj: FileNode = {
    filename: `${this.dataSource.data.length}`,
    isObject: true,
    children: [],
    type: undefined,
    dataType: 'object',
    isMainNode: true
};
this.database.insertItem(childrenNodeData.node, obj!);

}
    // this.database.insertItem(parentNode!, childrenNodeData.node);
    this.treeControl.expand(childrenNodeData.node);
  }



  // editNode(nodeToBeEdited) {
  //   const fatherElement: TreeData = this.service.findFatherNode(nodeToBeEdited.currentNode.Id, this.nestedDataSource.data);
  //   let elementPosition: number;
  //   nodeToBeEdited.node.Id = this.service.findNodeMaxId(this.nestedDataSource.data) + 1;
  //   if (fatherElement[0]) {
  //     fatherElement[0].Children[fatherElement[1]] = nodeToBeEdited.node;
  //   } else {
  //     elementPosition = this.service.findPosition(nodeToBeEdited.currentNode.Id, this.nestedDataSource.data);
  //     this.nestedDataSource.data[elementPosition] = nodeToBeEdited.node;
  //   }
  //   this.refreshTreeData();
  // }

  // onEdit(node){
  //   this.showMenu2 = !this.showMenu2;
  //   this.showDropdown = false;
  //   this.selectedNode = node
  // }

  deleteNode(nodeToBeDeleted: any) {
    // const parentNode = this.flatNodeMap.get(nodeToBeDeleted);
    // console.log("DELETE=======", nodeToBeDeleted, parentNode);
    // this.todoItemSelectionToggle(nodeToBeDeleted)
    // const deletedElement: TreeData = this.service.findFatherNode(nodeToBeDeleted.filename, this.dataSource.data);
    // let elementPosition: number;
    // if (window.confirm('Are you sure you want to delete ' + nodeToBeDeleted.Name + '?')) {
    //   if (deletedElement[0]) {
    //     deletedElement[0].Children.splice(deletedElement[1], 1);
    //   } else {
    //     elementPosition = this.service.findPosition(nodeToBeDeleted.filename, this.dataSource.data);
    //     this.dataSource.data.splice(elementPosition, 1);
    //   }
    //   this.refreshTreeData();
    // }
    const parentNode = this.getParentNode(nodeToBeDeleted);

    // Map from flat node to nested node.
    if(parentNode){
    const parentFlat = this.flatNodeMap.get(parentNode);

    this.database.deleteItem(parentFlat!, nodeToBeDeleted.filename);
    this.treeControl.expand(nodeToBeDeleted);
    }else{
      const parentFlat = this.flatNodeMap.get(nodeToBeDeleted);
let isParent = this.flatNodeMap.get(parentNode)?false: true
    this.database.deleteItem(parentFlat!, nodeToBeDeleted.filename, isParent);
    this.treeControl.expand(nodeToBeDeleted);
    }
  }

  onchange(event, node){
    this.saveNode(node, node.filename)
  }
  onchangeKeyVal(event, node){
    this.saveNode(node, node.filename, event.currentTarget.value)
  }

  saveNode(node: FileFlatNode, updatedKeyValue: string, updatedValue?:string) {
    const nestedNode = this.flatNodeMap.get(node);
    this.database.updateItem(nestedNode!, updatedKeyValue, updatedValue);
  }
  checkType(data) {
    if (Array.isArray(data)) {
      return 'array'
    } else {
      return typeof data;
    }
  }

  getObjectKeysArr(data) {

    return Object.keys(data);
  }



  applyRelationships(data) {
    let levelStack = [], lastNode = null;
    return data.map((curr, index) => {
      const node = { ...curr, id: index + 1 };
      if (levelStack.length === 0) {
        levelStack.push({ level: node.level, parent: 0 });
      } else {
        const last = levelStack[levelStack.length - 1];
        if (node.level > last.level) {
          levelStack.push({ level: node.level, parent: lastNode.id });
        } else if (node.level < last.level) {
          const
            levelDiff = last.level - node.level - 1,
            lastIndex = levelStack.length - 1;
          levelStack.splice(lastIndex - levelDiff, lastIndex);
        }
      }
      node.parentId = levelStack[levelStack.length - 1].parent;
      lastNode = node;
      return node;
    });
  };

  listToTree(arr: any) {
    let indexMap = new Map();
    arr.forEach((node, index) => {
      indexMap.set(node.id, index)
      node.children = [];
    });
    return arr.reduce((res, node, index, all) => {
      if (node.parentId === 0) return [...res, node];
      all[indexMap.get(node.parentId)].children.push(node);
      return res;
    }, []);
  };

  //  buildTreeObject2(arr:any) {
  //   return this.treeToObject(this.listToTree(this.applyRelationships(arr)));
  // }

  buildTreeObject2 = (arr = []) => this.treeToObject(this.listToTree(this.applyRelationships(arr)), []);

  treeToObject(tree = [], result = []) {
    tree.forEach(child => {
      if (!child.expandable && Array.isArray(result)) {
        if (Array.isArray(result)) {

          if (child.type) {
            result[child.filename] = child.type;
          } else {
            result.push(child.filename);
          }
        } else if (child.filename && child.type) {
          // result[child.filename] = child.type;
        }
      } else {
        const childrenAllEmpty = child.children
          .every(({ children }) => children.length === 0);
        if (child.type) {
          result[child.filename] = child.type;
        } else {
          // result[child.filename] = childrenAllEmpty ? [] : (child.dataType === 'array' ? []: {});
          result[child.filename] = child.dataType === 'array'  ? []: {};
        }
        this.treeToObject(child.children, result[child.filename]);
      }
    });
    return result;
  };


  /** The selection for checklist */
  checklistSelection = new SelectionModel<FileFlatNode>(true /* multiple */);

  /** Toggle the to-do item selection. Select/deselect all the descendants node */
  todoItemSelectionToggle(node: FileFlatNode): void {
    this.checklistSelection.toggle(node);
    const descendants = this.treeControl.getDescendants(node);
    this.checklistSelection.isSelected(node)
      ? this.checklistSelection.select(...descendants)
      : this.checklistSelection.deselect(...descendants);

    // Force update for the parent
    descendants.forEach(child => this.checklistSelection.isSelected(child));
    this.checkAllParentsSelection(node);
  }

  /* Checks all the parents when a leaf node is selected/unselected */
  checkAllParentsSelection(node: FileFlatNode): void {
    let parent: FileFlatNode | null = this.getParentNode(node);
    while (parent) {
      this.checkRootNodeSelection(parent);
      parent = this.getParentNode(parent);
    }
  }
  /** Check root node checked state and change it accordingly */
  checkRootNodeSelection(node: FileFlatNode): void {
    const nodeSelected = this.checklistSelection.isSelected(node);
    const descendants = this.treeControl.getDescendants(node);
    const descAllSelected = descendants.length > 0 && descendants.every(child => {
      return this.checklistSelection.isSelected(child);
    });
    if (nodeSelected && !descAllSelected) {
      this.checklistSelection.deselect(node);
    } else if (!nodeSelected && descAllSelected) {
      this.checklistSelection.select(node);
    }
  }

  /* Get the parent node of a node */
  getParentNode(node: FileFlatNode): FileFlatNode | null {
    const currentLevel = this._getLevel(node);

    if (currentLevel < 1) {
      return null;
    }

    const startIndex = this.treeControl.dataNodes.indexOf(node) - 1;

    for (let i = startIndex; i >= 0; i--) {
      const currentNode = this.treeControl.dataNodes[i];

      if (this._getLevel(currentNode) < currentLevel) {
        return currentNode;
      }
    }
    return null;
  }

  onDeleteBtnClicked(nodeToBeDeleted) {
    const dialogRef = this.dialog.open(RemoveConfirmPopupComponent, { data: {} });
    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed', result);
      if (result) {
        this.deleteNode(nodeToBeDeleted);
      } else {

      }
    });
  }

}
