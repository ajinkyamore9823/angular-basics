import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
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
  constructor(private intercom: IntercomService, private router: Router) { }

  ngOnInit(): void {
    this.intercom.getIntercomSubscriptionOnModelKey('selectedUser').subscribe(user => {
      this.userModel = user;
      if (!user) {
        this.router.navigateByUrl('/screens/user-mgmt/user-details/')
      }
    })
  }

  onRolesClicked() {
    this.showRoles = !this.showRoles
  }

  onCustomerClicked() {
    this.showCustomers = !this.showCustomers
  }

}
