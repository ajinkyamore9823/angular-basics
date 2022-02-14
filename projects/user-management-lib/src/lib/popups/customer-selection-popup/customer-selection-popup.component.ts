import { Component, Input, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { UserResourceService } from 'api-lib';
import { AuthenticationService } from 'authentication-lib';
import { Utility } from '../../utility';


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
    this.userResourceService.getCustomersUsingGET().subscribe((customers: any) => {

      const userId = Utility.getWindowQueryParams().userId;
      if (userId) {

        this.userResourceService.getSpecificDetailsForCustomerUsingGET(userId).subscribe((c: any) => {
          console.log(c)
          this.selectedCustomers = c.content.map(x => { x.selected = true; return x });
          customers.forEach((ac) => {
            ac.selected = c.content.find((a) => a.customerId === ac.customerId) ? true : false

          })
        });
      }
      this.selectionList = customers;

    })

  }
  onDone() {
    this.dialogRef.close(this.selectedCustomers)
  }
  onSelection(item, fromLeftToRight) {
    const ind = this.selectedCustomers.findIndex(c => c.customerId === item.customerId)
    console.log(item, ind)

    if (ind === -1) {
      this.selectedCustomers.push(item)
    }
    else {
      this.selectedCustomers.splice(ind, 1)
    }
    item.selected = (ind === -1 ? false : true);
    this.selectionList.map((ac) => {
      const c = this.selectedCustomers.find(s => s.customerId === ac.customerId);
      ac.selected = this.selectedCustomers.find(s => c ? c.selected : false);
      console.log(item, ac)

    })
  }
  onClose() {
    this.dialogRef.close([])
  }


}
