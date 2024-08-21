import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
@Component({
  selector: 'lib-edit-confirmation-popup',
  templateUrl: './edit-confirmation-popup.component.html',
  styleUrls: ['./edit-confirmation-popup.component.scss']
})
export class EditConfirmationPopupComponent implements OnInit {

  constructor(
    public dialogRef: MatDialogRef<EditConfirmationPopupComponent>,
    public dialog: MatDialog,
  ) { }

  ngOnInit(): void {
  }
  onClose(): void {
    this.dialogRef.close();
  }
}
