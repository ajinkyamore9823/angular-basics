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
  backupCustomers = [];
  constructor(private intercom : IntercomService,private userResourceService: UserResourceService, @Inject(MAT_DIALOG_DATA) public data: any, public dialogRef: MatDialogRef < CustomerSelectionPopupComponent > ) {}

  ngOnInit(): void {
    console.log("selected cust1",this.data,this.intercom.getPersist('customersVal'))

    this.selectedCustomers = [];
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
      if(this.selectedCustomers.length == 0){
      this.backupCustomers = JSON.parse(localStorage.getItem('backupCustomers'))
    }else{
      this.backupCustomers = [...this.selectedCustomers]
    }
    });

  }
  onDone() {
    this.backupCustomers = this.selectedCustomers 
    localStorage.setItem('backupCustomers',JSON.stringify(this.backupCustomers));
    this.dialogRef.close(this.selectedCustomers);
  }
  onSelectionRight(item, fromLeftToRight) {
    
    const ind = this.selectedCustomers.findIndex(c => c.customerId === item.customerId);
    if (ind === -1) {
         this.selectedCustomers.push({...item, selected:true});
       } else {
        this.selectedCustomers.splice(ind, 1);
      }
}

  onSelectionLeft(item,ex){
    const ind = this.selectionList.findIndex(c => c.customerId === item.customerId);
    if (ind > -1) {
      this.selectionList[ind]['selected'] = false;
    }
    this.selectedCustomers.splice(this.selectedCustomers.findIndex(c => c.customerId === item.customerId), 1)
  }

  onClose() {
    this.dialogRef.close(this.backupCustomers);
  }


}
