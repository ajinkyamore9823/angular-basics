import { Component, Inject, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef,MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'lib-fault-resolution-popup',
  templateUrl: './fault-resolution-popup.component.html',
  styleUrls: ['./fault-resolution-popup.component.scss']
})
export class FaultResolutionPopupComponent implements OnInit {

  constructor(
    public dialogRef: MatDialogRef<FaultResolutionPopupComponent>,
    public dialog: MatDialog,
    @Inject(MAT_DIALOG_DATA) public data: any
    ) { }

  ngOnInit(): void {
    console.log(this.data);
    
  }

}
