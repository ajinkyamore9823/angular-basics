import { Component, Inject, Input, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { UserResourceService } from 'api-lib';
import { AuthenticationService } from 'authentication-lib';
import { IntercomService } from 'common-lib';
import { Utility } from '../../utility';


const item = {
  selected: false,
  label: "Ajay Patil",
};

@Component({
  selector: 'lib-customer-selection-popup',
  templateUrl: './customer-selection-popup.component.html',
  styleUrls: ['./customer-selection-popup.component.scss']
})
export class CustomerSelectionPopupComponent implements OnInit {
  currentUserId = null;
  selectedCustomers: Array < any > = [];
  selectionList = [];

  constructor(private intercom : IntercomService,private userResourceService: UserResourceService, @Inject(MAT_DIALOG_DATA) public data: any, public dialogRef: MatDialogRef < CustomerSelectionPopupComponent > ) {}

  ngOnInit(): void {
    console.log("selected cust1",this.data,this.intercom.getPersist('customersVal'))

    this.selectedCustomers = [];
//     if(this.intercom.getPersist('selectedCustomersVal') != undefined){
//     this.data = this.intercom.getPersist('selectedCustomersVal')
// console.log("selected cust",this.data,this.intercom.getPersist('selectedCustomersVal'))
//     }
    this.userResourceService.getCustomersUsingGET().subscribe((customers: any) => {
      customers.forEach((ac) => {
        if (this.data && this.data.customers.length) {
                console.log("cust 11",customers,this.data)

          const c = (this.data || {}).customers.find((a) => (a.name || a) == ac.name);
          ac.selected = c ? true : false;
          if (c) {
            this.selectedCustomers.push(ac);
          }
        } else {
          ac.selected = false;
        }
      });
      this.selectionList = customers;
    });

  }
  onDone() {
    this.dialogRef.close(this.selectedCustomers);
  }
  onSelection(item, fromLeftToRight) {
    const ind = this.selectedCustomers.findIndex(c => c.customerId === item.customerId);
    console.log("on item select",item, ind,this.selectedCustomers);

    if (ind === -1) {
      this.selectedCustomers.push(item);
    } else {
      this.selectedCustomers.splice(ind, 1);
    }
    item.selected = (ind === -1 ? false : true);
    this.selectionList.map((ac) => {
      ac["isChecked"] = true;
      return ac;
      const c = this.selectedCustomers.find(s => s.customerId === ac.customerId);
      ac.selected = this.selectedCustomers.find(s => c ? c.selected : false);
      console.log(item, ac);

    });
  }
  onClose() {
    this.dialogRef.close([]);
  }


}
