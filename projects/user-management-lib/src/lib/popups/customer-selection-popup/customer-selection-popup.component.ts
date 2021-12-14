import { Component, Input, OnInit } from '@angular/core';
import { UserResourceService } from 'api-lib';
import { AuthenticationService } from 'authentication-lib';


const item = {
  selected: false,
  label: "Ajay Patil",
}

@Component({
  selector: 'lib-customer-selection-popup',
  templateUrl: './customer-selection-popup.component.html',
  styleUrls: ['./customer-selection-popup.component.scss']
})
export class CustomerSelectionPopupComponent implements OnInit {

  @Input() show: boolean;

  selectedCustomers: Array<any> = [];

  selectionList = [];

  constructor(private userResourceService: UserResourceService, private authService: AuthenticationService) { }

  ngOnInit(): void {

    this.userResourceService.customersByUserUsingGET(this.authService.userDTO.login).subscribe(c => {
      console.log(c)
      this.selectionList = c.customers;
    })
  }

  onCancleClicked() {
    this.show = false
  }

  onSelection(item) {
    console.log(item)
    this.selectedCustomers.push(item)
  }


}
