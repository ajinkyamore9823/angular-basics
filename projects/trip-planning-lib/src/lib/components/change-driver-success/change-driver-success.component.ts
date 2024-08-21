import { Component, OnInit, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
@Component({
  selector: 'lib-change-driver-success',
  templateUrl: './change-driver-success.component.html',
  styleUrls: ['./change-driver-success.component.scss']
})
export class ChangeDriverSuccessComponent implements OnInit {

  constructor(public dialogRef: MatDialogRef<ChangeDriverSuccessComponent>,
    public dialog: MatDialog, @Inject(MAT_DIALOG_DATA) public data: any) { }

  ngOnInit(): void {
  }
  onClose(): void {
    this.dialogRef.close();
  }
}
