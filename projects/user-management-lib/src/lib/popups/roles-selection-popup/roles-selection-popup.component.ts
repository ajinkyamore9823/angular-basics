import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { UserResourceService } from 'api-lib';

@Component({
  selector: 'lib-roles-selection-popup',
  templateUrl: './roles-selection-popup.component.html',
  styleUrls: ['./roles-selection-popup.component.scss']
})
export class RolesSelectionPopupComponent implements OnInit {
  roles
  @Input() show: boolean;

  selectedRoles = []
  radioOptions: any;
  constructor(private userResourceService: UserResourceService, public dialogRef: MatDialogRef<RolesSelectionPopupComponent>) { }

  ngOnInit(): void {
    this.selectedRoles = []
    this.userResourceService.rolesWithAuthorityGroupsUsingGET().subscribe(roles => {
      this.roles = roles;
    })
  }

  onCancleClicked() {
    this.show = false
  }
  onDone() {
    console.log(this.radioOptions)
    this.dialogRef.close(this.radioOptions)
  }
}
