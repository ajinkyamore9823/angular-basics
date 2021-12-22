import { Component, OnInit } from '@angular/core';
import { UserResourceService } from 'api-lib';
import { IntercomService } from '../../../services/intercom.service';

@Component({
  selector: 'lib-organization',
  templateUrl: './organization.component.html',
  styleUrls: ['./organization.component.css']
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
    this.intercom.getIntercomSubscriptionOnModelKey('selectedUser').subscribe((user) => {
      console.log(user)
      if (user) {
        this.nodes = [{
          name: `${user.firstName} ${user.lastName}`,
          cssClass: 'ngx-org-ceo',
          image: '',
          childs: []
        }]
        if (user.userId)
          this.userResourceService.getOrganizationUsingGET(user.userId).subscribe((d) => {
            console.log(d)
            this.nodes[0].childs = d.roleUserCountDTOs.map(u => { return { name: u.roleName, cssClass: '', title: u.usercount + ' users' } })
          })
      }
    })

  }
  test($event) { }
}
