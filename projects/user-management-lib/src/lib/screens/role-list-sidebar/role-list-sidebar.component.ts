import { Component, OnInit } from '@angular/core';
import { IntercomService } from '../../services/intercom.service';

const Role=[
  {
    "name": "dms-admin",
    "displayName": "DMS Admin",
    "description": "DMS Admin with all authorities"
  }
]
@Component({
  selector: 'lib-role-list-sidebar',
  templateUrl: './role-list-sidebar.component.html',
  styleUrls: ['./role-list-sidebar.component.scss']
})
export class RoleListSidebarComponent implements OnInit {

  constructor(private intercom : IntercomService) { }
  roleContents:any;
  selectedSessionIndex:number=0;

  ngOnInit(): void {
    this.roleContents=Role
    this.intercom.setSelectedRole(this.roleContents[0])
    console.log(this.roleContents,'sidebarcom')
   
  }

  selectRole(role:any,i:any) {
    this.selectedSessionIndex=i
    this.intercom.setSelectedRole(role)
    console.log('next',role)
  }
}
