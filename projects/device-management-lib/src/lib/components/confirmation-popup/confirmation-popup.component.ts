/*
    // jscpd:ignore-start
 */
import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'lib-confirmation-popup',
  templateUrl: './confirmation-popup.component.html',
  styleUrls: ['./confirmation-popup.component.scss']
})
export class ConfirmationPopupComponent implements OnInit {

  constructor(@Inject(MAT_DIALOG_DATA) public data: any,public dialogRef: MatDialogRef<ConfirmationPopupComponent>) { }
btnText = "DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.CREATE_NEW_GROUP";
cardTitle = ""
  ngOnInit(): void {
              console.log('device popup data on init', this.data);
              if(this.data.create){
                this.btnText = "COMMON.YES";
                this.cardTitle = "DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.NEW_DEVICE_GROUP"
              }else{
                this.btnText = "COMMON.SAVE"
                this.cardTitle = "DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.EDIT_GROUP.EDIT_DEVICE_GROUP"
              }

  }

  onBtnClicked(){
 this.dialogRef.close(true);
  }

  onCancleClicked(){
 this.dialogRef.close(null);
  }
  /*
    // jscpd:ignore-end
 */

}
