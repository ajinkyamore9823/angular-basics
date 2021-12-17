import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CustomerInfoDTO, UserResourceService } from 'api-lib';
import { AuthenticationService } from 'authentication-lib';
import { IntercomService } from '../../services/intercom.service';

@Component({
  selector: 'lib-customer-selection-screen',
  templateUrl: './customer-selection-screen.component.html',
  styleUrls: ['./customer-selection-screen.component.scss']
})
export class CustomerSelectionScreenComponent implements OnInit {
  customerList: CustomerInfoDTO[];
  searchModel: string;

  constructor(private userResourceService: UserResourceService, private authService: AuthenticationService, private interCom: IntercomService, private router: Router) { }

  ngOnInit(): void {
    this.userResourceService.customersByUserUsingGET(this.authService.userDTO.id).subscribe((customerDTO: any) => {
      console.log(customerDTO);
      this.customerList = customerDTO.content;
    })
  }

  updateSearchModel($event) {
    console.log("search text", $event)
  }


  selectCustomer(customer: any) {
    this.userResourceService.getCustomersByIdUsingGET(customer.customerId).subscribe((d) => {
      console.log(d)
      this.interCom.setSelectedCustomer(d)
      this.interCom.setSelectedCustomer(customer);
      this.router.navigateByUrl("/screens/user-mgmt/user-details")
    })


    console.log("selected customer", customer)
  }

}
