import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';


@Component({
  selector: 'lib-assign-vehicles-confirmation',
  templateUrl: './assign-vehicles-confirmation.component.html',
  styleUrls: ['./assign-vehicles-confirmation.component.scss']
})
export class AssignVehiclesConfirmationComponent implements OnInit {

  constructor(
    public dialogRef: MatDialogRef<AssignVehiclesConfirmationComponent>,
    public dialog: MatDialog,
  ) { }
  ngOnInit(): void {
  }
  onClose(): void {
    this.dialogRef.close();
  }
}
