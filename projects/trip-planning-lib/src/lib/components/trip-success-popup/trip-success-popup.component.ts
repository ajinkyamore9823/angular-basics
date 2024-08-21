import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'lib-trip-success-popup',
  templateUrl: './trip-success-popup.component.html',
  styleUrls: ['./trip-success-popup.component.scss']
})
export class TripSuccessPopupComponent implements OnInit {

  constructor(
    public dialogRef: MatDialogRef<TripSuccessPopupComponent>,
    public dialog: MatDialog,
    @Inject(MAT_DIALOG_DATA) public data: any
    ) { }

  ngOnInit(): void {
  }
  onClose(): void {
    this.dialogRef.close();
  }

}
