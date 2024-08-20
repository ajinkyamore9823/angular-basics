import { Component, EventEmitter, Inject, OnInit, Output } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'lib-setting-confirmation-popup',
  templateUrl: './setting-confirmation-popup.component.html',
  styleUrls: ['./setting-confirmation-popup.component.scss']
})
export class SettingConfirmationPopupComponent implements OnInit {

  constructor(
    public dialogRef: MatDialogRef<SettingConfirmationPopupComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,

  ) { }

  ngOnInit(): void {
  }

  onClose() {
    this.dialogRef.close({});
  }

  onCancleClicked() {
    // this.show = false;
    this.dialogRef.close(null);
  }

  onconfirmClicked() {
    this.dialogRef.close({ data: "success" });
  }

}

