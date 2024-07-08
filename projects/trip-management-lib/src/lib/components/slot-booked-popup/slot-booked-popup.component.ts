import { Component, Inject, OnInit } from "@angular/core";
import {
  MatDialogRef,
  MAT_DIALOG_DATA,
  MatDialog,
} from "@angular/material/dialog";

@Component({
  selector: "lib-slot-booked-popup",
  templateUrl: "./slot-booked-popup.component.html",
  styleUrls: ["./slot-booked-popup.component.scss"],
})
export class SlotBookedPopupComponent implements OnInit {
  // dataPop: MatDialogRef<SlotBookingPopupComponent>
  showNewDialog: boolean = false;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    public dialogRef: MatDialogRef<SlotBookedPopupComponent>,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    console.log("check6666", this.data.selectedWorkshopData);
  }
  onOkClicked() {
    this.dialogRef.close(null);
    setTimeout(() => {
      const dialogRef = this.dialog.open(SlotBookedPopupComponent1, {
        data: { chasis_no: this.data.selectedWorkshopData.chasis_no },
      });
    }, 10000);
  }
}

@Component({
  selector: "lib-slot-booked-popup1",
  template: `<div class="outer-popup-div"
  >
    <div class="inner-popup-div">
      Vehicle {{ data.chasis_no.chasis_no }}
      <hr class="popup-row"
      />
      <div class="popup-message">
        Vehicle repaired and returned to service
      </div>
    </div>
    <div class="outer-btn-box">
      <div class="inner-btn-box">
        <button class="okay-btn" (click)="onOkayClicked()">
          Okay
        </button>
      </div>
    </div>
  </div>`,
  styleUrls: ["./slot-booked-popup1.scss"]
})
export class SlotBookedPopupComponent1 {
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    public dialogRef: MatDialogRef<SlotBookedPopupComponent1>
  ) {}
  onOkayClicked() {
    this.dialogRef.close(null);
  }
}
