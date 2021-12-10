import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'lib-new-user-screen',
  templateUrl: './new-user-screen.component.html',
  styleUrls: ['./new-user-screen.component.scss']
})
export class NewUserScreenComponent implements OnInit {

  showRoles: boolean = false;
  showCustomers: boolean = false;

  constructor() { }

  ngOnInit(): void {
  }

  onRolesClicked(){
    this.showRoles = !this.showRoles
  }

  onCustomerClicked(){
    this.showCustomers = !this.showCustomers
  }

}
