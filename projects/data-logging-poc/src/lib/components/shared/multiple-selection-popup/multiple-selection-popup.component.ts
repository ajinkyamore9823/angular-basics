import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'lib-multiple-selection-popup',
  templateUrl: './multiple-selection-popup.component.html',
  styleUrls: ['./multiple-selection-popup.component.scss']
})
export class MultipleSelectionPopupComponent implements OnInit {

  constructor(public dialogRef: MatDialogRef < MultipleSelectionPopupComponent > ,) { }

  ngOnInit(): void {
  }

    onClose() {
    this.dialogRef.close({});
  }

}
