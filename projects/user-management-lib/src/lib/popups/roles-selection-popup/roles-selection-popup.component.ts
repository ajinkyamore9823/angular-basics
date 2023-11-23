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
  selectedRoles: Array<any> = [];
  radioOptions: any;
  backupRoles = [];
  constructor(
    public dialogRef: MatDialogRef<RolesSelectionPopupComponent>,
    private intercom: IntercomService, private userResourceService: UserResourceService,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {

  }

  ngOnInit(): void {
    console.log("selected role", this.data)

    this.selectedRoles = [];
    let roles = this.data.allRoles;
    roles.forEach((roleSet) => {
      if (this.data && this.data.roles.length) {
        console.log("roles inside", roles, this.data)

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
    if(this.selectedRoles.length == 0){
      this.backupRoles = JSON.parse(localStorage.getItem('backupRoles'))
    }else{
      this.backupRoles = [...this.selectedRoles]
    }
    console.log('roles form roles', this.selectionList);
    //});  
  }

  onCancleClicked() {
    // this.show = false;
    this.dialogRef.close(null);
  }

  onSelectionRight(item, fromLeftToRight) {
    
      const ind = this.selectedRoles.findIndex(c => c.roleId === item.roleId);
      if (ind === -1) {
           this.selectedRoles.push({...item, selected:true});
         } else {
          //item.selected = false;
          this.selectedRoles.splice(ind, 1);
        }
  }


  onSelectionLeft(item,ex){
    const ind = this.selectionList.findIndex(c => c.roleId === item.roleId);
    if (ind > -1) {
      this.selectionList[ind]['selected'] = false;
    }
    this.selectedRoles.splice(this.selectedRoles.findIndex(c => c.roleId === item.roleId), 1)
  }
  onDone() {
    this.backupRoles = this.selectedRoles 
    localStorage.setItem('backupRoles',JSON.stringify(this.backupRoles));
    this.dialogRef.close(this.selectedRoles);
  }
  onClose() {
    this.dialogRef.close(this.backupRoles)
  }
}
