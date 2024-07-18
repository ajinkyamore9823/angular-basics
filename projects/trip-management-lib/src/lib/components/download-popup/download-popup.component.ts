import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';

@Component({
  selector: 'lib-download-popup',
  templateUrl: './download-popup.component.html',
  styleUrls: ['./download-popup.component.scss']
})
export class DownloadPopupComponent implements OnInit {

  constructor(
    private route: Router, public dialogRef: MatDialogRef<DownloadPopupComponent>
  ) { }

  ngOnInit(): void {
  }

  onCancelClick(){
    this.dialogRef.close();
    }
}
