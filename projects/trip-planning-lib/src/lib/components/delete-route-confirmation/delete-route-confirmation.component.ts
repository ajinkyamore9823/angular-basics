import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'lib-delete-route-confirmation',
  templateUrl: './delete-route-confirmation.component.html',
  styleUrls: ['./delete-route-confirmation.component.scss']
})
export class DeleteRouteConfirmationComponent implements OnInit {

  constructor(public dialogRef: MatDialogRef<DeleteRouteConfirmationComponent>,
    public dialog: MatDialog, @Inject(MAT_DIALOG_DATA) public data: any) { }

  ngOnInit(): void {
  }
  onClose(): void {
    this.dialogRef.close();
  }
}
