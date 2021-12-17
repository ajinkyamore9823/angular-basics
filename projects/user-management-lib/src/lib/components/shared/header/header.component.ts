import { Component, OnInit } from '@angular/core';
import { UserResourceService } from 'api-lib';
import { AuthenticationService } from 'authentication-lib';
import { IntercomService } from '../../../services/intercom.service';

@Component({
  selector: 'user-mgmt-lib-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  allCustomers = []
  filteredCustomers = []
  constructor(private userResourceService: UserResourceService, private intercom: IntercomService, private authService: AuthenticationService) { }

  ngOnInit(): void {
    this.userResourceService.customersByUserUsingGET(this.authService.userDTO.id).subscribe((c: any) => {
      console.log(c)
      this.allCustomers = c.content;
      this.intercom.setSelectedCustomer(c.content[0])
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
