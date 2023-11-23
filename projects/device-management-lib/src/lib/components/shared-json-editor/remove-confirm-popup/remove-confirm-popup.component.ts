import { Component, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'lib-remove-confirm-popup',
  templateUrl: './remove-confirm-popup.component.html',
  styleUrls: ['./remove-confirm-popup.component.scss']
})
export class RemoveConfirmPopupComponent implements OnInit {

  constructor(public dialogRef: MatDialogRef < RemoveConfirmPopupComponent>) { }

  ngOnInit(): void {
  }

  onConfirm() {
    this.dialogRef.close(true);
  }
  onClose(){
    this.dialogRef.close(false);
  }


}
