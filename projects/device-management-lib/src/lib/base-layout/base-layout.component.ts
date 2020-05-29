import { Component, OnInit } from '@angular/core';
import { TabLink } from 'common-lib';

@Component({
  selector: 'app-base-layout',
  templateUrl: './base-layout.component.html',
  styleUrls: ['./base-layout.component.scss']
})
export class BaseLayoutComponent implements OnInit {
  /**
   * Tab Links for Device Management Screen
   */
  links: TabLink[] = [
    { label: 'Vehicle Details', path: 'vehicle-list', permission: 'viewVehicleList', disabled: false },
    { label: 'Device Details', path: 'device-list', permission: 'viewDeviceList', disabled: true }
  ];

  constructor() { }

  ngOnInit() {
  }

}
