import { Component, OnInit } from '@angular/core';
import { UserResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
@Component({
  selector: 'lib-organization',
  templateUrl: './organization.component.html',
  styleUrls: ['./organization.component.scss']
})
export class OrganizationComponent implements OnInit {
  nodes: any = [
    {
      name: 'AB',
      cssClass: 'ngx-org-ceo',
      image: '',

      childs: [
        {
          name: 'Thomas Kurian',
          cssClass: 'ngx-org-ceo',
          image: 'assets/node.svg'

        }

      ]
    }
  ];
  selectedUser;

  constructor(private userResourceService: UserResourceService, private intercom: IntercomService) { }

  ngOnInit(): void {
    this.selectedUser = this.intercom.getPersist('selectedUser');
    if (this.selectedUser) {
      this.nodes = [{
        name: `${this.selectedUser.firstName} ${this.selectedUser.lastName}`,
        cssClass: 'ngx-org-ceo',
        image: `${this.selectedUser.firstName.charAt(0).toUpperCase() + this.selectedUser.lastName.charAt(0).toUpperCase()}`,
        childs: []
      }];
      if (this.selectedUser.userId) {
        this.userResourceService.getOrganizationUsingGET(this.selectedUser.userId).subscribe((d) => {
          this.nodes[0].childs = d.roleUserCountDTOs.map(u => {
            return { name: u.roleName, cssClass: '', title: u.usercount + ' users' }; });
        });
      }
    }
  }
  test($event) { }
}
