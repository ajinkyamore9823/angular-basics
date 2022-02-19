import { Component, OnInit } from '@angular/core';
import { RoleDTO, UserResourceService } from 'api-lib';
import { GenericListSidebarComponent, IntercomService } from 'common-lib';


@Component({
  selector: 'lib-role-list-sidebar',
  templateUrl: '../../../../../common-lib/src/lib/generics/generic-list-sidebar/generic-list-sidebar.component.html',
  styleUrls: ['../../../../../common-lib/src/lib/generics/generic-list-sidebar/generic-list-sidebar.component.scss', ]
})
export class RoleListSidebarComponent extends GenericListSidebarComponent implements OnInit {

  constructor(private intercom: IntercomService, private userService: UserResourceService) {
    super();
    this.createNewBtnRouterLink = '/screens/user-mgmt/new-role';
    this.createNewBtnText = 'New Role';
    this.imageUrlKey = 'imageUrl';
    this.genListHeaders = ['Role'];
    this.dataDisplayKeys = ['displayName'];
    this.filterDataKeys = ['displayName'];
  }

  roleContents: RoleDTO[];

  ngOnInit(): void {
    this.userService.getAllRolesUsingGET().subscribe((userRoles) => {
      console.log("Roles: ", userRoles);
      this.roleContents = userRoles;
      const usersList = [];
      userRoles.forEach((z: any) => {
        usersList.push({
          displayName: z.name,
          data : z
        });
      });
      this.allContents = this.sortAlphabateically(usersList, 'displayName');
      this.selectSidebarItem(this.allContents[0]);
      this.selectedSessionIndex = this.allContents[0];
      this.intercom.selectedRole.next(this.allContents[0]);
    });
  }


  selectSidebarItem(role) {
    if (this.filteredContents) {
      this.selectedSessionIndex = this.filteredContents[this.filteredContents.indexOf(role)];
    } else {
      this.selectedSessionIndex = this.allContents[this.allContents.indexOf(role)];
    }
    const { data } = this.selectedSessionIndex as any;
    this.intercom.selectedRole.next(data);
  }

}
