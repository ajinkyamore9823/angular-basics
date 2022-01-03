import { Component, OnInit } from '@angular/core';
import { COMPONENT_STATE } from '../../../models/all.enum';
import { IntercomService } from '../../../services/intercom.service';

@Component({
  selector: 'user-mgmt-lib-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {

  public mode;
  componentState: COMPONENT_STATE = COMPONENT_STATE.SHOW
  constructor(
    private intercom: IntercomService
  ) { }

  ngOnInit(): void {
    this.intercom.getIntercomSubscriptionOnModelKey('selectedModule').subscribe(module => {
      this.mode = module;
    })
    this.intercom.subscribeComponentState('user-mgmt-lib-sidebar').subscribe((newState) => {
      this.componentState = newState;
    })
  }

}
