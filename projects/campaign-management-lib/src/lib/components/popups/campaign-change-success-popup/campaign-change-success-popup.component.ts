import { Component, OnInit ,Inject} from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'lib-campaign-change-success-popup',
  templateUrl: './campaign-change-success-popup.component.html',
  styleUrls: ['./campaign-change-success-popup.component.scss']
})
export class CampaignChangeSuccessPopupComponent implements OnInit {

  constructor(
    @Inject(MAT_DIALOG_DATA) public data,
    public dialogRef: MatDialogRef<CampaignChangeSuccessPopupComponent>,
    public dialog: MatDialog,
  ) { }

  ngOnInit(): void {
  }

}
