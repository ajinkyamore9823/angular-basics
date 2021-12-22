import { Component, EventEmitter, Inject, Input, OnInit, Output } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { UserResourceService } from 'api-lib';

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
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {
    this.roles = data.roles;
    this.show = data.show || false;
  }

  ngOnInit(): void {
    this.selectedRoles = [];
    // this.userResourceService.rolesWithAuthorityGroupsUsingGET().subscribe(roles => {
    //   this.roles = roles;
    // })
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
