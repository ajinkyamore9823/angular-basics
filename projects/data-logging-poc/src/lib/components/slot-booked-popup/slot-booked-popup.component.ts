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
  template: `<div
    style="position: relative;padding: 1em 2em;width: 931px;height: 201px;gap: 19px;border-radius: 10px;border: 1px solid var(--Theme-Secondary---FFAD09, #C1D82F);
  background: var(--Card-202E38, #202E38);
  box-shadow: 0px 0px 32px 8px rgba(0, 151, 255, 0.32)"
  >
    <div
      style="color: var(--Theme-Text-color---FFFFFF, #FFF);
             font-family: var(--application-primary-font-regular);
             
             font-style: normal;
             font-weight: 600;
             line-height: 40px;"
    >
      Vehicle {{ data.chasis_no.chasis_no }}
      <hr
        style="position: absolute;
             width: 90%;
             left: 25px;
             color: rgba(109, 110, 112, 0.40);
             border: 1px solid rgba(109, 110, 112, 0.4);
             margin-top: 18px;
             margin-bottom: 18px;"
      />
      <div
        style="color: var(--Theme-Text-color---FFFFFF, #FFF);
             font-family: var(--application-primary-font-regular);
            
             font-style: normal;
             font-weight: 600;
             line-height: 24px;
             margin-top: 30px;
             margin-bottom: 17px;"
      >
        Vehicle repaired and returned to service
      </div>
    </div>
    <div style="text-align: right;margin-top: 20px;">
      <div style="display: inline-block;">
        <button
          style="color: #FFFFFF;
                font-family: var(--application-primary-font-medium) !important;
              
                letter-spacing: 0;
                line-height: 19px;
                border-radius: 4px;
                min-width: 140px !important;
                background-color: #2695DF;
                padding: 10px 30px;
                text-transform: uppercase;"
          (click)="onOkayClicked()"
        >
          Okay
        </button>
      </div>
    </div>
  </div>`,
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
