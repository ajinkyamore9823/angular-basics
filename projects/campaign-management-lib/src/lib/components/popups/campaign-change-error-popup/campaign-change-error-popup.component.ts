import { Component, OnInit ,Inject} from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'lib-campaign-change-error-popup',
  templateUrl: './campaign-change-error-popup.component.html',
  styleUrls: ['./campaign-change-error-popup.component.scss']
})
export class CampaignChangeErrorPopupComponent implements OnInit {

  constructor(
    @Inject(MAT_DIALOG_DATA) public data,
    public dialogRef: MatDialogRef<CampaignChangeErrorPopupComponent>,
    public dialog: MatDialog,
  ) { }

  ngOnInit(): void {
  }

}
