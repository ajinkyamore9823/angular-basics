import { Component, OnInit } from '@angular/core';
import { UserResourceService } from 'api-lib';
import { IntercomService } from '../../../services/intercom.service';

@Component({
  selector: 'user-mgmt-lib-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  allCustomers = []
  filteredCustomers = []
  constructor(private userResourceService: UserResourceService, private intercom: IntercomService) { }

  ngOnInit(): void {
    this.userResourceService.getCustomersUsingGET().subscribe((d) => {
      this.allCustomers = d
    })
  }
  changeCustomer($event) {
    const id = $event.target.value
    this.userResourceService.getCustomersByIdUsingGET(id).subscribe((d) => {
      console.log(d)
      this.intercom.setSelectedCustomer(d)
    })

  }
}
