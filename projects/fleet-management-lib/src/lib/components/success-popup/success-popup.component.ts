/*
    // jscpd:ignore-start
  */
import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'lib-success-popup',
  templateUrl: './success-popup.component.html',
  styleUrls: ['./success-popup.component.scss']
})
export class SuccessPopupComponent implements OnInit {

  constructor(@Inject(MAT_DIALOG_DATA) public data: any, public dialogRef: MatDialogRef<SuccessPopupComponent>) { }
  btnText = "Create New Group ";
  cardTitle = ""
  ngOnInit(): void {
    console.log('device popup data on init', this.data);
  
  }
  /*
    // jscpd:ignore-end
  */

  onBtnClicked() {
    this.dialogRef.close(true);
  }

  onCancleClicked() {
    this.dialogRef.close(null);
  }

}
