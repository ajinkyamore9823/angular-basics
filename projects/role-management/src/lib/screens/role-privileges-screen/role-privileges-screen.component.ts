import { Component, OnInit } from '@angular/core';


@Component({
  selector: 'lib-role-privileges-screen',
  templateUrl: './role-privileges-screen.component.html',
  styleUrls: ['./role-privileges-screen.component.css']
})
export class RolePrivilegesScreenComponent implements OnInit {
  listOptions = {
    sortKeys: ['name', 'role'],
    sortLabels: ['name', 'role'],
    list: [
      {name: 'zjay', role: 'zdmin' },
      {name: 'ajay', role: 'admin' },
      {name: 'sakshi', role: 'good' },
      {name: 'nidhi', role: 'best' },
      {name: 'swarnima', role: 'great' },
    ]
  };

  mainContentOptions = {
    createBtn: 'Create New',
    cancleBtn: 'Cancle',
    tabs: ["AD"]
  };

  constructor() { }

  ngOnInit(): void {

  }

}
