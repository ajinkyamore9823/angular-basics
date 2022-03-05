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

  constructor(private userResourceService: UserResourceService, private intercom: IntercomService) { }

  ngOnInit(): void {
    this.intercom.getISub('selectedUser').subscribe((user) => {
      console.log("user data in org",user)
      if (user) {
        this.nodes = [{
          name: `${user.firstName} ${user.lastName}`,
          cssClass: 'ngx-org-ceo',
          image: `${user.firstName.charAt(0).toUpperCase() + user.lastName.charAt(0).toUpperCase()}`,
          childs: []
        }]
        if (user.userId)
          this.userResourceService.getOrganizationUsingGET(user.userId).subscribe((d) => {
            this.nodes[0].childs = d.roleUserCountDTOs.map(u => { return { name: u.roleName, cssClass: '', title: u.usercount + ' users' } })
                      console.log("org data>>>>>>>>>>>>>>>>>",d,this.nodes)

          })
      }
    })

  }
  test($event) { }
}
