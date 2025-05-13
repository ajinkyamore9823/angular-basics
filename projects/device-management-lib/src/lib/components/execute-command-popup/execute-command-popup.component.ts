import { Component, Inject, OnChanges, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'lib-execute-command-popup',
  templateUrl: './execute-command-popup.component.html',
  styleUrls: ['./execute-command-popup.component.scss']
})
export class ExecuteCommandPopupComponent implements OnInit, OnChanges {


  commandOptions: object[] = [];
  command: any = false;

  constructor(
    public dialogRef: MatDialogRef<ExecuteCommandPopupComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) { }

  ngOnInit(): void {
      console.log('popup data on init', this.data);
      //this.commandOptions = this.data.options;
  }

  ngOnChanges() {
    // if(this.data){
    // console.log("popup data",this.data)

    // }
  }

  onCancleClicked() {
    this.dialogRef.close(null);
  }

  onExecuteClicked() {
    console.log('execute clicked', this.data);
    this.dialogRef.close(this.data);
  }

  afterSelectingDeviceType(value) {
    this.command = value;
  }

}
