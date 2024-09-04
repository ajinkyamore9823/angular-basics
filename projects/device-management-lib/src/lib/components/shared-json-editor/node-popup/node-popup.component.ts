import { TreeData, DialogData } from './../tree-data.model';
import { Component, OnInit, Inject, Output, EventEmitter, Input, OnChanges, SimpleChanges } from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
@Component({
  selector: 'lib-node-popup',
  templateUrl: './node-popup.component.html',
  styleUrls: ['./node-popup.component.scss']
})

/*
     // jscpd:ignore-start
   */
export class NodePopupComponent implements OnInit, OnChanges {
  @Input() isTop: boolean;
  @Input() currentNode: TreeData;
  @Output() addedNode = new EventEmitter<any>();
  @Output() toggleShowMenu = new EventEmitter();
  @Input() hidden: boolean;
  name: string;
  description: string;
  // showDropdown = true;
  @Input() showDropdown: boolean;
  /*
    // jscpd:ignore-end
  */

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
  nodeType = '';
  selectedPackageVersion = 'keyvalue';
  keyvalue = 'keyvalue';
  objectkey = 'object';
  constructor(public dialog: MatDialog) { }

  ngOnInit(): void {
    // console.log(this)

  }

  ngOnChanges(changes: SimpleChanges): void {
    // if(this.hidden){
    //   this.showMenu = this.hidden
    // }
    // if(changes.showDropdown&&changes.showDropdown.currentValue === false){
    //   const nodeType = this.currentNode&&this.currentNode.type ? 'Add Key Value' : 'Add Object';
    //   this.name =  this.currentNode.filename;
    //   this.description = this.currentNode&&this.currentNode.type?this.currentNode.type: ''
    //   this.openDialog(nodeType);
    // }
    this.openDialog('Add Key Value')
  }

  /*
    // jscpd:ignore-start
  */
  openDialog(nodeType): void {
    const dialogRef = this.dialog.open(AddNodeDialog, {
      width: '250px',
      data: { Name: this.name, Description: this.description, Component: 'Add', nodeType: nodeType, isTop: this.isTop, keyvalue: this.keyvalue, objectkey: this.objectkey, selectedPackageVersion: this.selectedPackageVersion }
      // data: {Name: this.isTop ? 'propertyName':this.name, Description: this.description, Component: 'Add', nodeType: nodeType, isTop: this.isTop}
    });

    dialogRef.afterClosed().subscribe(response => {
      if (response && response.nodeName) {
        const node: TreeData = {
          Id: null,
          Name: response.nodeName,
          Description: response.nodeDescription,
          Children: [],
          isObject: nodeType === 'Add Key Value' ? false : true,
          nodeType: nodeType,
          dataType: nodeType === 'Add Key Value' ? 'string' : 'object',
          isTop: this.isTop
        };
        if (this.isTop) {
          this.addedNode.emit({ node: node });
        } else {
          this.addedNode.emit({ currentNode: this.currentNode, node: node });
        }
      }
      this.toggleShowMenu.emit();
    })
  }
  /*
    // jscpd:ignore-end
  */


  onClick(t, n) {
    // this.showDropdown = false;
    // this.onNodeTypeClicked(t.key, n);
    // const node: TreeData = {
    //   Id: null,
    //   Name: 'dfgdgdfgd',
    //   Description: '',
    //   Children: []
    // };
    this.nodeType = t.key;
    // let childrenNodeData = {currentNode: parent, node: node};
    // if(t.key === 'Add Key Value'){
    //   childrenNodeData.node.isObject = false;
    //   // this.addChildNode(childrenNodeData);
    // }else if(t.key === 'Add Object'){
    //   childrenNodeData.node.isObject = true;
    //   // this.addChildNode(childrenNodeData);
    // }else if(t.key === 'Add Array'){
    //   childrenNodeData.node.isObject = true;
    //   // this.addChildNode(childrenNodeData);
    // }
    this.openDialog(this.nodeType);

  }
  onClose() {
    // this.dialog.close();
  }
}

@Component({
  selector: 'lib-new-node',
  templateUrl: './node-dialog.html',
  styleUrls: ['./node-popup.component.scss']
})

/*
     // jscpd:ignore-start
   */
export class AddNodeDialog implements OnInit {
  @Input() isTop: boolean;
  @Input() currentNode: TreeData;
  @Output() addedNode = new EventEmitter<any>();
  @Output() toggleShowMenu = new EventEmitter();
  @Input() hidden: boolean;
  name: string;
  description: string;
  @Input() showDropdown: boolean;
   /*
    // jscpd:ignore-end
  */

  nodeTypOptions = [
    {
      key: 'Add Key Value'
    },
    {
      key: 'Add Object'
    }
  ];
  showMenu = false;
  nodeType = '';
  selectedType = 'keyvalue';
  keyvalue = 'keyvalue';
  objectkey = 'object';
  constructor(@Inject(MAT_DIALOG_DATA) public data: DialogData,
    public dialog: MatDialog,
    public dialogRef: MatDialogRef<AddNodeDialog>) { }

  ngOnInit(): void {
    this.open('Add Key Value')
  }
  open(nodeType): void {
    const dialogRef = this.dialog.open(AddNodeDialog, {
      width: '250px',
      data: { Name: this.name, Description: this.description, Component: 'Add', nodeType: nodeType, isTop: this.isTop, keyvalue: this.keyvalue, objectkey: this.objectkey, selectedType: this.selectedType }
      // data: {Name: this.isTop ? 'propertyName':this.name, Description: this.description, Component: 'Add', nodeType: nodeType, isTop: this.isTop}
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result && result.nodeName) {
        const node: TreeData = {
          Id: null,
          Name: result.nodeName,
          Description: result.nodeDescription,
          Children: [],
          isObject: nodeType === 'Add Key Value' ? false : true,
          nodeType: nodeType,
          dataType: nodeType === 'Add Key Value' ? 'string' : 'object',
          isTop: this.isTop
        };
        if (this.isTop) {
          this.addedNode.emit({ node: node });
        } else {
          this.addedNode.emit({ currentNode: this.currentNode, node: node });
        }
      }
      this.toggleShowMenu.emit();
    })
  }
  packageSelected(e) {
    console.log(e);
    this.selectedType = e.value
    this.nodeType = e.value
  }
  onNoClick() {
    this.dialogRef.close();
  }

}
