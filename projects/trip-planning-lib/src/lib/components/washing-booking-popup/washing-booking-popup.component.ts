import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'lib-washing-booking-popup',
  templateUrl: './washing-booking-popup.component.html',
  styleUrls: ['./washing-booking-popup.component.scss']
})
export class WashingBookingPopupComponent implements OnInit {
  constructor(public dialogRef: MatDialogRef<WashingBookingPopupComponent>,
    public dialog: MatDialog, @Inject(MAT_DIALOG_DATA) public data: any) { }

  ngOnInit(): void {
    console.log('popup data',this.data);
    
  }
  onClose(): void {
    this.dialogRef.close();
  }
}
