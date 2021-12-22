import { Component, Input, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { UserResourceService } from 'api-lib';
import { AuthenticationService } from 'authentication-lib';


const item = {
  selected: false,
  label: "Ajay Patil",
}

@Component({
  selector: 'lib-customer-selection-popup',
  templateUrl: './customer-selection-popup.component.html',
  styleUrls: ['./customer-selection-popup.component.scss']
})
export class CustomerSelectionPopupComponent implements OnInit {

  selectedCustomers: Array<any> = [];
  selectionList = [];

  constructor(private userResourceService: UserResourceService, private authService: AuthenticationService, public dialogRef: MatDialogRef<CustomerSelectionPopupComponent>) { }

  ngOnInit(): void {

    this.userResourceService.customersByUserUsingGET(this.authService.userDTO.id).subscribe((c: any) => {
      console.log(c)
      this.selectionList = c.content;
    })
  }
  onDone() {
    this.dialogRef.close(this.selectedCustomers)
  }
  onSelection(item) {
    const ind = this.selectedCustomers.findIndex(c => c.name === item.name)
    if (!item.selected) {
      if (ind === -1) {
        this.selectedCustomers.push(item)

      }
    } else {
      this.selectedCustomers.splice(ind, 1)
    }
  }
  onClose() {
    this.dialogRef.close([])
  }


}
