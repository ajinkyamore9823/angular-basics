import { Component, OnInit } from '@angular/core';
import { IntercomService } from '../../services/intercom.service';

@Component({
  selector: 'lib-edit-user-screen',
  templateUrl: './edit-user-screen.component.html',
  styleUrls: ['./edit-user-screen.component.scss']
})
export class EditUserScreenComponent implements OnInit {
  showRoles: boolean = false;
  showCustomers: boolean = false;
  userModel: any;
  constructor(private intercom: IntercomService) { }

  ngOnInit(): void {
    this.intercom.getIntercomSubscriptionOnModelKey('selectedUser').subscribe(user => {
      this.userModel = user;
    })
  }

  onRolesClicked() {
    this.showRoles = !this.showRoles
  }

  onCustomerClicked() {
    this.showCustomers = !this.showCustomers
  }

}
