import { TreeData, DialogData } from './../tree-data.model';
import { Component, Inject, Output, EventEmitter, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';



@Component({
  selector: 'lib-add-node',
  templateUrl: './add-node.component.html',
  styleUrls: ['./add-node.component.scss']
})
export class AddNodeComponent implements OnInit {
  @Input() isTop: boolean;
  @Input() currentNode: TreeData;
  // @Output() addedNode = new EventEmitter;
  name: string;
  description: string;
  @Output() selectedItem = new EventEmitter;
  @Output() editItem = new EventEmitter;

  constructor(public dialog: MatDialog) { }
  ngOnInit(): void {

  }
  dos() {
    this.selectedItem.emit(this.currentNode);
  }
  edit() {
    console.log(3423234234, this.currentNode);
    this.name = this.currentNode.filename;
    this.description = this.currentNode.type;
    this.editItem.emit(this.currentNode);
  }
  openDialog(): void {
    const dialogRef = this.dialog.open(NewNodeDialog, {
      width: '250px',
      data: { nodeName: this.name, nodeDescription: this.description, Component: 'Add' }
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const node: TreeData = {
          Id: null,
          Name: result.nodeName,
          Description: result.nodeDescription,
          Children: []
        };
        if (this.isTop) {
          // this.addedNode.emit(node);
        } else {
          console.log('*********', this.currentNode)
          // this.addedNode.emit({currentNode: this.currentNode, node: node});
        }
      }
    });
  }
}

@Component({
  selector: 'app-new-node',
  templateUrl: './node-dialog.html',
  styleUrls: ['./add-node.component.scss']
})
export class NewNodeDialog {

  constructor(
    public dialogRef: MatDialogRef<NewNodeDialog>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData) { }

  onNoClick(): void {
    this.dialogRef.close();
  }

}
