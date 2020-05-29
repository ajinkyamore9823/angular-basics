import { Component, OnInit } from '@angular/core';
import { TabLink } from 'common-lib';

@Component({
  selector: 'app-base-layout',
  templateUrl: './base-layout.component.html',
  styleUrls: ['./base-layout.component.scss']
})
export class BaseLayoutComponent implements OnInit {

  links: TabLink[] = [
    { label: 'Vehicles', path: 'vehicle-ota-list', permission: 'viewVehicleOtaList' }
  ];

  constructor() { }

  ngOnInit() {
  }

}
