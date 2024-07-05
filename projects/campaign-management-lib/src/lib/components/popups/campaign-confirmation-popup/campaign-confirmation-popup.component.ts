import { Component, OnInit ,Inject} from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'lib-campaign-confirmation-popup',
  templateUrl: './campaign-confirmation-popup.component.html',
  styleUrls: ['./campaign-confirmation-popup.component.scss']
})
export class CampaignConfirmationPopupComponent implements OnInit {

  constructor(
    @Inject(MAT_DIALOG_DATA) public data,
    public dialogRef: MatDialogRef<CampaignConfirmationPopupComponent>,
    public dialog: MatDialog,
  ) { }

  ngOnInit(): void {
  }

}
