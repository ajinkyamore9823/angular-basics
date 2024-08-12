import { Component, Inject, OnInit, Output, EventEmitter } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'lib-confirmation-popup',
  templateUrl: './confirmation-popup.component.html',
  styleUrls: ['./confirmation-popup.component.scss']
})
export class ConfirmationPopupComponent implements OnInit {

  constructor(@Inject(MAT_DIALOG_DATA) public data: any, public dialogRef: MatDialogRef<ConfirmationPopupComponent>) { }
  btnText = "Create New Group ";
  cardTitle = ""
  @Output() onClickYes: EventEmitter<any> = new EventEmitter();
  ngOnInit(): void {
    console.log('device popup data on init', this.data);
    if (this.data.create) {
      this.btnText = "Yes";
      this.cardTitle = "New Device Group"
    } else {
      this.btnText = "Save"
      this.cardTitle = "Edit Device Group"
    }

  }

  onBtnClicked() {
    this.dialogRef.close({ popupType: this.data.popupType, action: 'ok' });
    this.onClickYes.emit();
  }

  onCancleClicked() {
    this.dialogRef.close({ popupType: this.data.popupType, action: 'cancel '});
  }
  onClose(): void {
    this.dialogRef.close();
  }

}
