import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'lib-terms-condition-popup',
  templateUrl: './terms-condition-popup.component.html',
  styleUrls: ['./terms-condition-popup.component.scss']
})
export class TermsConditionPopupComponent implements OnInit {

  @Output() accept = new EventEmitter<void>();
  @Output() decline = new EventEmitter<void>();

  constructor(private dialogRef: MatDialogRef<TermsConditionPopupComponent>) {}

  onDecline(): void {
    this.decline.emit();
    this.dialogRef.close();
  }

  onAccept(): void {
    this.accept.emit();
    this.dialogRef.close();
  }

  ngOnInit(): void {
  }

}
