import { Component, OnInit, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
@Component({
  selector: 'lib-change-driver-confirmation',
  templateUrl: './change-driver-confirmation.component.html',
  styleUrls: ['./change-driver-confirmation.component.scss']
})
export class ChangeDriverConfirmationComponent implements OnInit {

  constructor(public dialogRef: MatDialogRef<ChangeDriverConfirmationComponent>,
    public dialog: MatDialog, @Inject(MAT_DIALOG_DATA) public data: any) { }

  ngOnInit(): void {
  }
  onClose(): void {
    this.dialogRef.close();
  }
}
