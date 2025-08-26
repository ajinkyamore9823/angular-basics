import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';

@Component({
  selector: 'lib-T2F-popup',
  templateUrl: './T2F-popup.component.html',
  styleUrls: ['./T2F-popup.component.scss']
})
export class T2FPopupComponent implements OnInit {
  resolutionList = [];
  timeRequired:string;
  faultHeading:string;

  constructor(
    private route: Router,
    @Inject(MAT_DIALOG_DATA) public data: any,
    public dialogRef: MatDialogRef<T2FPopupComponent>,
  ) { }

  ngOnInit(): void {
    this.resolutionList = this.data?.resolutionList;
    this.timeRequired = this.data?.timeRequired;
    this.faultHeading = this.data?.faultHeading;
  }

  onCancelClick() {
    this.dialogRef.close();
  }

  onClose() {
    this.dialogRef.close();
  }
}
