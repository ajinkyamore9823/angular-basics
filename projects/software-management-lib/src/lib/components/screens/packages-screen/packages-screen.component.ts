import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'lib-packages-screen',
  templateUrl: './packages-screen.component.html',
  styleUrls: ['./packages-screen.component.css']
})
export class PackagesScreenComponent implements OnInit {

  contentOptions = {
    createBtn: 'Edit User',
    cancleBtn: 'Cancle',
    tab: ['Edit User'],
    // onCreateClicked: this.updateUser.bind(this),
    // onCancleClicked: this.goBack.bind(this)
  };

  constructor() { }

  ngOnInit(): void {
  }

}
