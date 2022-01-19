import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, ActivatedRouteSnapshot, Router } from '@angular/router';
import { COMPONENT_STATE } from '../models/all.enum';
import { IntercomService } from '../services/intercom.service';

@Component({
  selector: 'app-base-layout',
  templateUrl: './base-layout.component.html',
  styleUrls: ['./base-layout.component.scss']
})
export class BaseLayoutComponent implements OnInit {
  /**
   * Tab Links for Device Management Screen
   */
  // links: TabLink[] = [
  //   { label: 'Vehicle Details', path: 'vehicle-list', permission: 'viewVehicleList', disabled: false },
  //   { label: 'Device Details', path: 'device-list', permission: 'viewDeviceList', disabled: true }
  // ];

  breadcrumb = ''

  componentState: COMPONENT_STATE = COMPONENT_STATE.SHOW
  constructor(private route: ActivatedRoute, private intercom: IntercomService, private router: Router) { }

  ngOnInit(): void {
    this.route
      .data
      .subscribe(v => { this.intercom.publish('breadcrumb', v.breadcrumb); console.log(v) });
    this.intercom.getISub('breadcrumb').subscribe((v) => {
      console.log(v)
      this.breadcrumb = v;
    })
    this.intercom.subscribeComponentState('device-mgmt-lib-sidebar').subscribe((newState) => {
      this.componentState = newState;
    })
  }
}
