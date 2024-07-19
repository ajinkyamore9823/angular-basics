import { Component, OnInit ,Inject} from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'lib-campaign-change-confirmation-popup',
  templateUrl: './campaign-change-confirmation-popup.component.html',
  styleUrls: ['./campaign-change-confirmation-popup.component.scss']
})
export class CampaignChangeConfirmationPopupComponent implements OnInit {

  constructor(
    @Inject(MAT_DIALOG_DATA) public data,
    public dialogRef: MatDialogRef<CampaignChangeConfirmationPopupComponent>,
    public dialog: MatDialog,
  ) { }

  ngOnInit(): void {
  }

}
