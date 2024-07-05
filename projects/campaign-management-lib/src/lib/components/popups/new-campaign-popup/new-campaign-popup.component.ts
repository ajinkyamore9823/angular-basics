import { Component, OnInit ,Inject} from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'lib-new-campaign-popup',
  templateUrl: './new-campaign-popup.component.html',
  styleUrls: ['./new-campaign-popup.component.scss']
})
export class NewCampaignPopupComponent implements OnInit {

  constructor(
    @Inject(MAT_DIALOG_DATA) public data,
    public dialogRef: MatDialogRef<NewCampaignPopupComponent>,
    public dialog: MatDialog,
  ) { }

  ngOnInit(): void {
  }

}
