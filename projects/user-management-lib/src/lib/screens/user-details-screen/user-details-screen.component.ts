import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'lib-user-details-screen',
  templateUrl: './user-details-screen.component.html',
  styleUrls: ['./user-details-screen.component.scss']
})
export class UserDetailsScreenComponent implements OnInit {
  searchModel: string = "";
  selectedUser;
  constructor() { }

  ngOnInit(): void {
  }
  setSelectedUser(user) {
    this.selectedUser = user;
  }

}
