import { Component, OnInit } from '@angular/core';
import { TabLink } from 'common-lib';
import { Router } from '@angular/router';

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
    { label: 'Overview', path: 'vehicle-overview', permission: '', disabled: true },
    { label: 'Activities', path: 'vehicle-activity', permission: '', disabled: false }
  ];

  constructor(public router: Router) { }

  ngOnInit() {
  }

  breadcrumbRouting(path) {
    if (path === 'device-management') {
      this.router.navigate(['/screens/device-management/vehicle-list']);
    } else if (path === 'remote-diagnostic') {
      this.router.navigate(['/screens/remote-diagnostic/vehicle-dtc-list']);
    } else if (path === 'ota-updates') {
      this.router.navigate(['/screens/ota-updates/vehicle-ota-list']);
    } else if (path === 'dashboard') {
      this.router.navigate(['/screens/dashboard']);
    }
  }

}
