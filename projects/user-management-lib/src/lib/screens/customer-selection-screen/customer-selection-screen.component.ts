import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CustomerInfoDTO, UserResourceService } from 'api-lib';
import { IntercomService } from '../../services/intercom.service';

@Component({
  selector: 'lib-customer-selection-screen',
  templateUrl: './customer-selection-screen.component.html',
  styleUrls: ['./customer-selection-screen.component.scss']
})
export class CustomerSelectionScreenComponent implements OnInit {
  customerList: CustomerInfoDTO[];
  searchModel: string;

  constructor(private profileService: UserResourceService, private interCom: IntercomService, private router: Router) { }

  ngOnInit(): void {
    this.profileService.getCustomersUsingGET().subscribe((customerDTO) => {
      console.log(customerDTO);
      this.customerList = customerDTO;
    })
  }

  updateSearchModel($event) {
    console.log("search text", $event)
  }


  selectCustomer(customer: any) {
    this.interCom.setSelectedCustomer(customer);
    this.router.navigateByUrl("/screens/user-mgmt/user-details")
    console.log("selected customer", customer)
  }

}
