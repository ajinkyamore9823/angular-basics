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
    { label: 'Overview', path: 'vehicle-overview', permission: '', disabled: true },
    { label: 'Activities', path: 'vehicle-activity', permission: '', disabled: false }
  ];

  constructor() { }

  ngOnInit() {
  }

}
