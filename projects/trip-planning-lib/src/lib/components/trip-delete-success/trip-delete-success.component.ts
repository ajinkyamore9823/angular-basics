import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'lib-trip-delete-success',
  templateUrl: './trip-delete-success.component.html',
  styleUrls: ['./trip-delete-success.component.scss']
})
export class TripDeleteSuccessComponent implements OnInit {

  constructor(public dialogRef: MatDialogRef<TripDeleteSuccessComponent>,
    public dialog: MatDialog,
    @Inject(MAT_DIALOG_DATA) public data: any) { }

  ngOnInit(): void {
  }
  onClose(): void {
    this.dialogRef.close();
  }
}
