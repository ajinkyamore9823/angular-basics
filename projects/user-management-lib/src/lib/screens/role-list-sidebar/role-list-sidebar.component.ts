import { Component, OnInit } from '@angular/core';
import { RoleDTO, UserResourceService } from 'api-lib';
import { IntercomService } from '../../services/intercom.service';

const Role=[
  {
    "name": "dms-admin",
    "displayName": "DMS Admin",
    "description": "DMS Admin with all authorities"
  },
  {
    "name": "dms-admin1",
    "displayName": "DMS Admin1",
    "description": "DMS Admin with all authorities1"
  }
]
@Component({
  selector: 'lib-role-list-sidebar',
  templateUrl: './role-list-sidebar.component.html',
  styleUrls: ['./role-list-sidebar.component.scss']
})
export class RoleListSidebarComponent implements OnInit {

  constructor(private intercom : IntercomService,private userService: UserResourceService) { }
  roleContents:Array<RoleDTO> | any;
  selectedSessionIndex:number=0;

  ngOnInit(): void {
    // this.roleContents=Role
    this.userService.getAllRolesUsingGET().subscribe((userRoles) => {
      this.roleContents=userRoles;
      this.intercom.setSelectedRole(this.roleContents[0]);
    });
    console.log(this.roleContents,'sidebarcom')
   
  }

  selectRole(role:any,i:any) {
    this.selectedSessionIndex=i
    this.intercom.setSelectedRole(role)
    console.log('next',role)
  }
}
