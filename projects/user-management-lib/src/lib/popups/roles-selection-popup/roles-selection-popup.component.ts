import { Component, EventEmitter, Inject, Input, OnInit, Output } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { IntercomService } from 'common-lib';

@Component({
  selector: 'lib-roles-selection-popup',
  templateUrl: './roles-selection-popup.component.html',
  styleUrls: ['./roles-selection-popup.component.scss']
})
export class RolesSelectionPopupComponent implements OnInit {
  @Input() roles;
  @Input() show: boolean;
  @Output() OnSelectionDone: EventEmitter<any> = new EventEmitter();

  selectedRoles = [];
  radioOptions: any;

  constructor(
    public dialogRef: MatDialogRef<RolesSelectionPopupComponent>,
    private intercom: IntercomService,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {

    this.roles = data.roles;
    this.show = data.show || false;
    this.intercom.getISub('selectedUser').subscribe(user => {
      console.log("selected user", user)
      this.radioOptions = this.roles.find((r) => r.name === user.roles[0])
    })
  }

  ngOnInit(): void {
    this.selectedRoles = [];
  }

  onCancleClicked() {
    this.show = false;
    this.dialogRef.close(null);
  }

  onDone() {
    console.log(this.radioOptions);
    this.dialogRef.close(this.radioOptions);
    this.OnSelectionDone.emit();
  }
  onClose() {
    this.dialogRef.close({})
  }
}
