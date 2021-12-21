import { Component, OnInit } from '@angular/core';
import { UserResourceService } from 'api-lib';
import { IntercomService } from '../../../services/intercom.service';

@Component({
  selector: 'lib-customer-account',
  templateUrl: './customer-account.component.html',
  styleUrls: ['./customer-account.component.css']
})
export class CustomerAccountComponent implements OnInit {
  customers :any;
  constructor(private userResourceService: UserResourceService, private intercom: IntercomService) { }

  ngOnInit(): void {
    this.intercom.getIntercomSubscriptionOnModelKey('selectedUser').subscribe((user) => {
      if (user)
        this.userResourceService.customersByUserUsingGET(user.userId).subscribe(d => {
          this.customers = d
          console.log("customers",d)
        })
    })

  }

}
