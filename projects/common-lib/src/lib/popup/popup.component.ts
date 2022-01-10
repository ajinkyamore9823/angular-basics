import { Component, EventEmitter, Inject, Input, OnInit, Output } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-popup',
  templateUrl: './popup.component.html',
  styleUrls: ['./popup.component.scss']
})
export class PopupComponent implements OnInit {
  @Input() show: boolean;
  @Input() title: string;
  @Input() description: string;
  @Output() OnSelectionDone: EventEmitter<any> = new EventEmitter();

  constructor(
    public dialogRef: MatDialogRef<PopupComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {
    this.show = data.show || false;
    this.title = data.title || '';
    this.description = data.description || '';
  }

  ngOnInit(): void {

  }

  onCancleClicked() {
    this.show = false;
    this.dialogRef.close(null);
  }

  onDone() {
    this.dialogRef.close({});
    this.OnSelectionDone.emit();
  }

  onClose() {
    this.dialogRef.close({});
  }

}
