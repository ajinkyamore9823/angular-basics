import { Component, OnInit } from '@angular/core';
import { IntercomService } from '../../services/intercom.service';
import { COMPONENT_STATE } from '../../models/all.enum';

@Component({
  selector: 'lib-user-details-screen',
  templateUrl: './user-details-screen.component.html',
  styleUrls: ['./user-details-screen.component.scss']
})
export class UserDetailsScreenComponent implements OnInit {
  searchModel: string = "";
  selectedUser;
  constructor(private intercom: IntercomService) { }

  ngOnInit(): void {
    this.intercom.getIntercomSubscriptionOnModelKey('selectedUser').subscribe((user) => {
      this.selectedUser = user;
    })
    this.intercom.publish('breadcrumb', 'User > Details');
    this.intercom.setComponentState('lib-customer-selection-dropdown', COMPONENT_STATE.SHOW)
      this.intercom.publish('breadcrumb', 'User Management > User Details');

  }
  changeBreadcrumb(breadcrumb) {
    console.log(breadcrumb.tab)
    //this.intercom.publish('breadcrumb', 'User > ' + breadcrumb.tab.textLabel);
  }

}
