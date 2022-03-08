import { Component, OnInit } from '@angular/core';
import { UserResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { Utility } from '../../../utility';
@Component({
  selector: 'lib-customer-account',
  templateUrl: './customer-account.component.html',
  styleUrls: ['./customer-account.component.css']
})
export class CustomerAccountComponent implements OnInit {
  customers: any;
  selectedUser: any;

  constructor(private userResourceService: UserResourceService, private intercom: IntercomService) { }

  ngOnInit(): void {
    this.selectedUser = this.intercom.getPersist('selectedUser');
    if (this.selectedUser && this.selectedUser.userId) {
      this.userResourceService.getSpecificDetailsForCustomerUsingGET(this.selectedUser.userId).subscribe(d => {
        this.customers = d;
        this.customers.content.map((cust) => {
          if (!cust.imageUrl) {
            cust.imageUrl = Utility.getCustomerProfileLetters(cust.name);
          }
        });
      });
    }
  }

}
