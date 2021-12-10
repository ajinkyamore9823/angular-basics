import { Component, OnInit } from '@angular/core';
import { CustomerInfoDTO, UserResourceService } from 'api-lib';

@Component({
  selector: 'lib-customer-selection-screen',
  templateUrl: './customer-selection-screen.component.html',
  styleUrls: ['./customer-selection-screen.component.css']
})
export class CustomerSelectionScreenComponent implements OnInit {
  customerList: CustomerInfoDTO[];

  constructor(private profileService: UserResourceService) { }

  ngOnInit(): void {
    this.profileService.getCustomersUsingGET().subscribe((customerDTO) => {
      console.log(customerDTO);
      this.customerList = customerDTO;
    })
  }

}
