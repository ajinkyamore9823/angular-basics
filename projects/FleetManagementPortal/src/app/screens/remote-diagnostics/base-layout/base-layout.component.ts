import { Component, OnInit } from '@angular/core';
import { TabLink } from 'common-lib';

@Component({
  selector: 'app-base-layout',
  templateUrl: './base-layout.component.html',
  styleUrls: ['./base-layout.component.scss']
})
export class BaseLayoutComponent implements OnInit {
  /**
   * Tab Links for Remote Diagnostics Screen
   */
  links: TabLink[] = [
    { label: 'Vehicles', path: 'vehicle-dtc-list', permission: '', disabled: false },
    { label: 'Faults', path: 'dtc-list', permission: '', disabled: true }
  ];

  constructor() { }

  ngOnInit() {
  }

}
