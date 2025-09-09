import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';
import { MatRadioModule } from '@angular/material/radio';
import { SlotBookedPopupComponent } from '../slot-booked-popup/slot-booked-popup.component';

@Component({
  selector: 'lib-slot-booking-popup',
  templateUrl: './slot-booking-popup.component.html',
  styleUrls: ['./slot-booking-popup.component.scss']
})
export class SlotBookingPopupComponent implements OnInit {
  dataPop: MatDialogRef<SlotBookedPopupComponent>
  selectedValuee: number;
  selectedWorkshopData: any;
  //selectedValue2: number;


  constructor(@Inject(MAT_DIALOG_DATA) public data: any,public dialogRef: MatDialogRef<SlotBookingPopupComponent>,
    private dialog: MatDialog,
  ) { }

  ngOnInit(): void {
    console.log("check5", this.data)
    console.log("check", this.selectedValuee)

  }

  onRadioChange(event: any, workshopNumber: number) {
    const selectedValue = event.value;
    this.selectedValuee = selectedValue;

    // Assuming you have an array of workshop data
    const workshops = [
      {
        name: "Milan Fleet Services, Via Carlo Ravizza, 5, 20149 Milano",
        schedule: "Thursday 18th September - Parts to be delivered",
        number: 1, // Add a property to uniquely identify the workshop
        chasis_no : this.data
      },
      {
        name: "Joe’s Garage Via Philips, 12, 20900 Monza MB",
        schedule: "Wednesday 17th September - Parts available",
        number: 2, // Add a property to uniquely identify the workshop
        chasis_no : this.data
      }
    ];

    // selected workshop data
    this.selectedWorkshopData = workshops.find(workshop => workshop.number === workshopNumber);
  }


  onBtnClicked() {
    this.dialogRef.close(null);
    this.openpopup();
  }

  openpopup() {
    // Pass the selected workshop data to the SlotBookedPopupComponent
    console.log("check", this.selectedWorkshopData)
    const dialogRef = this.dialog.open(SlotBookedPopupComponent, {
      data: { selectedWorkshopData: this.selectedWorkshopData }
    });
  }

  onCancleClicked() {
    this.dialogRef.close(null);
  }
}
