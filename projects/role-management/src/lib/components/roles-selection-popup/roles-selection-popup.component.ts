import { Component, EventEmitter, Inject, Input, OnInit, Output } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { IntercomService } from 'common-lib';
import { RoleDTO } from 'api-lib';

@Component({
  selector: 'lib-roles-selection-popup',
  templateUrl: './roles-selection-popup.component.html',
  styleUrls: ['./roles-selection-popup.component.scss']
})
export class RolesSelectionPopupComponent implements OnInit {
  @Input() roles: RoleDTO[];
  @Input() initialSelectedRole: RoleDTO;
  @Output() roleSelected = new EventEmitter<RoleDTO>();

  selectedRole: RoleDTO;
  closed = false;

  constructor(
    public dialogRef: MatDialogRef<RolesSelectionPopupComponent>,
    private intercom: IntercomService,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {
    this.roles = data.roles;
    this.initialSelectedRole = data.selectedRole;
  }

  ngOnInit(): void {
    this.closed = false;
    if (this.initialSelectedRole) {
      this.selectedRole = this.initialSelectedRole;
    } else {
      this.selectedRole = null;
    }
  }

  onCancleClicked() {
    this.dialogRef.close(null);
  }

  onDone() {
    this.dialogRef.close(this.selectedRole || null);
  }
  
  onClose() {
    this.closed = true; 
    this.dialogRef.close(null);
  }
}