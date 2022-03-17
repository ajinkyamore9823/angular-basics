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
 
    if(this.intercom.getPersist('selectedUser') != undefined){
      console.log("on edit user",this.intercom.getPersist('selectedUser'))
       let user = this.intercom.getPersist('selectedUser')
       this.radioOptions = this.roles.find((r) => r.name === user.roles[0])

    }
     if(this.intercom.getPersist('selectedRoleId') != undefined){
      this.radioOptions = this.roles.find((r) => r.roleId === this.intercom.getPersist('selectedRoleId'))
             console.log("selected user", this.radioOptions,this.intercom.getPersist('selectedRoleId'))

    }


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
