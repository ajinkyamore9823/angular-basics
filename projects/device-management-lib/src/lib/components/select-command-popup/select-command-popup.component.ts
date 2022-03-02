import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'lib-select-command-popup',
  templateUrl: './select-command-popup.component.html',
  styleUrls: ['./select-command-popup.component.scss']
})
export class SelectCommandPopupComponent implements OnInit {

  commandOptions: object[] = [];
  command: any = false;

  constructor(
    public dialogRef: MatDialogRef<SelectCommandPopupComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) { }

  ngOnInit(): void {
  }

  onCancleClicked(){
    this.dialogRef.close(null);
  }

  onCreateClicked(){
    this.dialogRef.close(this.command)
  }

  afterSelectingDeviceType(value){
    this.command = value
  }

}
