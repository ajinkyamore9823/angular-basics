import { Component, EventEmitter, Inject, Input, OnInit, Output } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { UserResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';

@Component({
  selector: 'lib-roles-selection-popup',
  templateUrl: './roles-selection-popup.component.html',
  styleUrls: ['./roles-selection-popup.component.scss']
})
export class RolesSelectionPopupComponent implements OnInit {
  roles = [];
  @Input() show: boolean;
  @Output() OnSelectionDone: EventEmitter<any> = new EventEmitter();
  selectionList = [];
  // selectedCustomers: Array < any > = [];
  selectedRoles : Array < any > = [];
  radioOptions: any;

  constructor(
    public dialogRef: MatDialogRef<RolesSelectionPopupComponent>,
    private intercom: IntercomService,  private userResourceService: UserResourceService,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {

    // this.roles = data.roles;
    // this.show = data.show || false;
 
    // if(this.intercom.getPersist('selectedUser') != undefined){
    //   console.log("on edit user",this.intercom.getPersist('selectedUser'))
    //    let user = this.intercom.getPersist('selectedUser')
    //    this.radioOptions = this.roles.find((r) => r.name === user.roles[0])

    // }
    //  if(this.intercom.getPersist('selectedRoleId') != undefined){
    //   this.radioOptions = this.roles.find((r) => r.roleId === this.intercom.getPersist('selectedRoleId'))
    //          console.log("selected user", this.radioOptions,this.intercom.getPersist('selectedRoleId'))

    // }


  }

  ngOnInit(): void {
    console.log("selected role",this.data)

    this.selectedRoles = [];
    let roles = this.data.allRoles;
    //this.userResourceService.rolesWithAuthorityGroupsUsingGET().subscribe((roles : any) => {
      roles.forEach((roleSet) => {
        if(this.data && this.data.roles.length){
          console.log("roles inside",roles,this.data)

          const c = (this.data || {}).roles.find((a) => (a.name || a) == roleSet.name);
          roleSet.selected = c ? true : false;
          if (c) {
            this.selectedRoles.push(roleSet);
          }
        }
        else {
          roleSet.selected = false;
        }
      })
      this.selectionList = roles;
      console.log('roles form roles',this.selectionList);
    //});  
  }

  onCancleClicked() {
    // this.show = false;
    this.dialogRef.close(null);
  }

  onSelection(item, fromLeftToRight) {
    const ind = this.selectedRoles.findIndex(c => c.roleId === item.roleId);
    console.log("on item select",item, ind,this.selectedRoles);

    if (ind === -1) {
      this.selectedRoles.push(item);
    } else {
      this.selectedRoles.splice(ind, 1);
    }
    item.selected = (ind === -1 ? false : true);
    this.selectionList.map((ar) => {
      ar["isChecked"] = true;
      console.log('ar from role',ar);
      return ar;
      const c = this.selectedRoles.find(s => s.customerId === ar.customerId);
      ar.selected = this.selectedRoles.find(s => c ? c.selected : false);
      console.log(item, ar);

    });
  }

  onDone() {
    // console.log(this.radioOptions);
    this.dialogRef.close(this.selectedRoles);
    // this.OnSelectionDone.emit();
  }
  onClose() {
    this.dialogRef.close(null)
  }
}
