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
  constructor(private userResourceService: UserResourceService, private intercom: IntercomService) { }

  ngOnInit(): void {
    this.intercom.getISub('selectedUser').subscribe((user) => {
      if (user && user.userId)
        this.userResourceService.getSpecificDetailsForCustomerUsingGET(user.userId).subscribe(d => {
          // console.log('Cust Acc obj', d);
          this.customers = d
          this.customers.content.map((cust) => {
            if (!cust.imageUrl) {
              cust.imageUrl = Utility.getCustomerProfileLetters(cust.name);
            }
          });
          console.log("customers", this.customers);
        });
    })

  }

}
