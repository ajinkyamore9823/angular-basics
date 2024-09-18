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
import { SelectionModel } from '@angular/cdk/collections';
import { RemoveConfirmPopupComponent } from './remove-confirm-popup/remove-confirm-popup.component';
import { AddPopupComponent } from './add-popup/add-popup.component'
export class FileNode {
  children: FileNode[];
  filename: string;
  type2: any;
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
  type2: any;
  filename: string;
  isObject: boolean;
  dataType: string;
  isMainNode: boolean;
  rootKey?: string;
  constructor(
  ) { }
}


@Injectable()
export class FileDatabase {
  dataChange = new BehaviorSubject<FileNode[]>([]);
  originalJson: any;
  get data(): FileNode[] { return this.dataChange.value; }

  constructor() { }


  initialize(jsonObject) {
    // Parse the string to json object.
    const dataObject = jsonObject;

    // Build the tree nodes from Json object. The result is a list of `FileNode` with nested
    //     file node as children.
    if (jsonObject) {
      const data = this.buildFileTree(dataObject, 0);

      // Notify the change.
      this.dataChange.next(data);
    }
  }

  /**
   * Build the file structure tree. The `value` is the Json object, or a sub-tree of a Json object.
   * The return value is the list of `FileNode`.
   */
  buildFileTree(obj: object, level: number): FileNode[] {
    if (obj) {
      return Object.keys(obj).reduce<FileNode[]>((accumulator, key) => {
        const value = obj[key];
        const node = new FileNode();
        node.filename = key;
        node.isMainNode = Number.isInteger(parseInt(key)) ? true : false

        if (value != null) {
          if (typeof value === 'object') {
            node.children = this.buildFileTree(value, level + 1);
            node.isObject = true;
            node.dataType = Array.isArray(value) ? 'array' : 'object'
          } else {
            node.type = value;
            node.type2 = 1;
            node.isObject = false;
            node.dataType = 'string';
          }
        }

        return accumulator.concat(node);
      }, []);
    }
  }

  insertItem(node: any, parent?: FileNode) {
    if (!node.isTop) {
      if (!parent.children) parent.children = [];
      if (node.isObject) {
        parent.children.push({ filename: node.Name, children: [], isObject: node.isObject, dataType: node.dataType } as FileNode);
      } else {
        parent.children.push({ filename: node.Name, type: node.Description, children: [], isObject: node.isObject, dataType: node.dataType } as FileNode);
      }
      this.dataChange.next(this.data);
    } else {
      parent.children.push({ filename: node.Name, type: node.Description, children: [], isObject: node.isObject, dataType: node.dataType } as FileNode);
      this.data.push(parent)
      this.dataChange.next(this.data);
    }
  }

  deleteItem(parent: FileNode, name: string, isTop?: boolean): void {
    if (!isTop) {
      if (parent.children) {
        parent.children = parent.children.filter(c => c.filename !== name);
        this.dataChange.next(this.data);
      }
    } else {
      let d = this.data.filter((item) => { return item.filename !== name })
      this.dataChange.next(d);
    }
  }
  updateItem(node: FileNode, name: string, type?: string) {
    node.filename = name;
    if (type) {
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
  dataChange(dataChange: any, arg1: string) {
    throw new Error("Method not implemented.");
  }

  disableUpdate = false;
  showMenu = false;
  showMenu2 = false;
  showDropdown = false;
  selectedNode: any
  @Input() jsonObject: any;
  @Input() desiredData: any;
  @Output() onSaved: EventEmitter<any> = new EventEmitter();
  isTop: boolean;


  treeObject = []
  searchModel: string;

  jr = (window as any).jR;
  nestedTreeControl: NestedTreeControl<TreeData>;
  nestedDataSource: MatTreeNestedDataSource<TreeData>;
  firstProps = [];

  treeControl: FlatTreeControl<FileFlatNode>;
  treeFlattener: MatTreeFlattener<FileNode, FileFlatNode>;
  dataSource: MatTreeFlatDataSource<FileNode, FileFlatNode>;
  @Input() disableUpdateBtn: boolean;
  updatedDesiredData: any;
  reportedData: any;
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

    const existingNode = this.nestedNodeMap.get(node);
    const flatNode = existingNode && existingNode.filename === node.filename
      ? existingNode
      : new FileFlatNode();
    flatNode.filename = node.filename;
    flatNode.type = node.type;
    let val;
    if(node.filename == "propertyName"){
      flatNode.type2 = node.type
    }else{
      if(node.type != undefined){
        if(node.filename === 'value' && node.dataType === 'string' && level === 1){
          let Obj = this.findNestedObj(this.jsonObject,'value', node.type)
          if(Obj != undefined){
           val = Obj[node.filename]
          }
        }else{
        let Obj = this.findNestedObj(this.jsonObject,node.filename)
       if(Obj != undefined){
        val = Obj[node.filename]
       }
      }
      }
      flatNode.type2 = val;
    }
    flatNode.level = level;
    flatNode.expandable = !!node.children?.length;                   // edit this to true to make it always expandable
    flatNode.hasChild = !!node.children?.length;  // add this line. this property will help 
    flatNode.isObject = node.isObject;     // us to hide the expand button in a node
    flatNode.dataType = node.dataType;
    flatNode.isMainNode = node.isMainNode;
    if(!isNaN(parseInt(node.filename)) && node.children&&node.children.length && node.children[0].filename=== 'propertyName'){

      flatNode.rootKey = node.children[0].type;
    }
    this.flatNodeMap.set(flatNode, node);
  
    this.nestedNodeMap.set(node, flatNode);
    return flatNode;
  }

  private _getLevel = (node: FileFlatNode) => node.level;

  private _isExpandable = (node: FileFlatNode) => node.expandable;

  private _getChildren = (node: FileNode): Observable<FileNode[]> => observableOf(node.children);

  ngOnInit(): void {

    //this.database.originalJson = this.jsonObject;
    //this.database.initialize(this.jsonObject);
    this.database.originalJson = this.desiredData;
    this.database.initialize(this.desiredData);
    this.updatedDesiredData = this.desiredData;
    this.reportedData = this.jsonObject;
  }

  ngOnChanges(): void {
    this.database.initialize(this.desiredData);
  }

  save() {
    let data = this.buildTreeObjectFun(this.applyRelationships(this.treeControl.dataNodes))
    this.onSaved.emit(data)
  }
  getNodeWidth(node) {
    return node.isObject ? '86%' : '78%';
  }

  // =========================================

  refreshTreeData() {
    const data = this.dataSource.data;
    this.dataSource.data = null;
    this.dataSource.data = data;
  }


  onSelect(event) {
    this.selectedNode = event
  }

  /*
    // jscpd:ignore-start
  */
  addClick(isTop?: boolean, currentNode?: any) {
    this.showMenu2 = !this.showMenu2;
    this.showDropdown = true;
    this.isTop = isTop ? isTop : false;
    const dialogRef = this.dialog.open(AddPopupComponent);
    dialogRef.afterClosed().subscribe(data => {
      if (data && data.nodeName) {
        const node: TreeData = {
          Id: null,
          Name: data.nodeName,
          Description: data.nodeDescription,
          Children: [],
          isObject: data.selectedType === 'keyvalue' ? false : true,
          dataType: data.selectedType === 'keyvalue' ? 'string' : 'object',
          isTop: this.isTop
        };
        if (this.isTop) {
          this.addChildNode({ node: node })
        } else {
          this.addChildNode({ currentNode: currentNode, node: node })
        }
      }
    });
  }
  /*
      // jscpd:ignore-end
  */
 
  toggleShowMenuFunc() {
    this.showMenu2 = !this.showMenu2;
  }
  addChildNode(childrenNodeData) {
    if (childrenNodeData.currentNode) {
      const parentNode = this.flatNodeMap.get(childrenNodeData.currentNode);
      parentNode.filename = childrenNodeData.currentNode.filename
      this.database.insertItem(childrenNodeData.node, parentNode!);
    } else {
      let obj: FileNode = {
        filename: `${this.dataSource.data.length}`,
        isObject: true,
        children: [],
        type: undefined,
        type2: undefined,
        dataType: 'object',
        isMainNode: true
      };
      this.database.insertItem(childrenNodeData.node, obj!);
    }
    this.treeControl.expand(childrenNodeData.currentNode);
    this.refreshTreeData()
  }

  deleteNode(nodeToBeDeleted: any) {
    const parentNode = this.getParentNode(nodeToBeDeleted);

    // Map from flat node to nested node.
    if (parentNode) {
      const parentFlat = this.flatNodeMap.get(parentNode);

      this.database.deleteItem(parentFlat!, nodeToBeDeleted.filename);
      this.treeControl.expand(nodeToBeDeleted);
    } else {
      const parentFlat = this.flatNodeMap.get(nodeToBeDeleted);
      let isParent = this.flatNodeMap.get(parentNode) ? false : true
      this.database.deleteItem(parentFlat!, nodeToBeDeleted.filename, isParent);
      this.treeControl.expand(nodeToBeDeleted);
    }
  }

  onchange(event, node) {
    this.saveNode(node, node.filename)
  }
  onchangeKeyVal(event, node) {
    this.saveNode(node, node.filename, event.currentTarget.value)
  }

  saveNode(node: FileFlatNode, updatedKeyValue: string, updatedValue?: string) {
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


  buildTreeObjectFun = (arr = []) => this.treeToObject(this.listToTree(this.applyRelationships(arr)), []);

  // treeToObject(tree = [], result = []) {
  //   tree.forEach(child => {
  //     if (!child.expandable && Array.isArray(result)) {
  //       if (Array.isArray(result)) {

  //         if (child.type) {
  //           result[child.filename] = child.type;
  //         } else {
  //           result.push(child.filename);
  //         }
  //       } else if (child.filename && child.type) {
  //         // result[child.filename] = child.type;
  //       }
  //     } else {
  //       const childrenAllEmpty = child.children
  //         .every(({ children }) => children.length === 0);
  //       if (child.type) {
  //         result[child.filename] = child.type;
  //       } else {
  //         // result[child.filename] = childrenAllEmpty ? [] : (child.dataType === 'array' ? []: {});
  //         result[child.filename] = child.dataType === 'array' ? [] : {};
  //       }
  //       this.treeToObject(child.children, result[child.filename]);
  //     }
  //   });
  //   return result;
  // };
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
          // Handle cases where `result` is not an array, e.g., when `result` is an object
        }
      } else {
        const childrenAllEmpty = (child.children || []).every(({ children }) => (children || []).length === 0);
        if (child.type) {
          result[child.filename] = child.type;
        } else {
          result[child.filename] = child.dataType === 'array' ? [] : {};
        }
        this.treeToObject(child.children || [], result[child.filename]);
      }
    });
    return result;
  }
  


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

  findNestedObj(entireObj, keyToFind, findVal?) {
    let foundObj;
    JSON.stringify(entireObj, (_, nestedValue) => {

      if(nestedValue&&findVal&& nestedValue[keyToFind]&&typeof nestedValue[keyToFind] === 'string' &&keyToFind === 'value'){
        foundObj = nestedValue;
      }
      else if (nestedValue && !findVal && nestedValue[keyToFind]) {
        foundObj = nestedValue;
      }
      return nestedValue;
    });
    return foundObj;
  }

  getColor(a,b){
    return 'solid green !important';
  }

}
