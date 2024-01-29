import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'lib-t-c-popup',
  templateUrl: './t-c-popup.component.html',
  styleUrls: ['./t-c-popup.component.scss']
})
export class TCPopupComponent implements OnInit {

  @Output() accept = new EventEmitter<void>();
  @Output() decline = new EventEmitter<void>();

  constructor(private dialogRef: MatDialogRef<TCPopupComponent>) {}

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
