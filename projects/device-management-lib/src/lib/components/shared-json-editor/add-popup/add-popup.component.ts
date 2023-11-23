import { TreeData, DialogData } from './../tree-data.model';
import { Component, OnInit, Inject, Output, EventEmitter, Input, OnChanges, SimpleChanges } from '@angular/core';
import {MatDialog, MatDialogRef, MAT_DIALOG_DATA} from '@angular/material/dialog';
@Component({
  selector: 'lib-add-popup',
  templateUrl: './add-popup.component.html',
  styleUrls: ['./add-popup.component.scss']
})
export class AddPopupComponent implements OnInit {
  @Input() isTop: boolean;
  @Input() currentNode: TreeData;
  @Output() addedNode = new EventEmitter<any>();
  @Output() toggleShowMenu = new EventEmitter();
  @Input() hidden: boolean;
  name: string;
  description: string;
  Name: string;
  Description: string;
  @Input() showDropdown: boolean;
  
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
  keyvalue='keyvalue';
  objectKey='object';
  constructor(
    public dialog: MatDialog,
    public dialogRef: MatDialogRef<AddPopupComponent>) { }

  ngOnInit(): void {
  }
  
  packageSelected(e){
    this.selectedType = e.value
    this.nodeType = e.value
  }
  onNoClick() {
    this.dialogRef.close();
  }
}
