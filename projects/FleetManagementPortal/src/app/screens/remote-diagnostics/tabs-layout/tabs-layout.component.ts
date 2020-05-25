import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-tabs-layout',
  templateUrl: './tabs-layout.component.html',
  styleUrls: ['./tabs-layout.component.scss']
})
export class TabsLayoutComponent implements OnInit {
  links = [
    { label: 'Vehicles', path: 'vehicle-dtc-list', permission: 'viewVehicleDtcList' },
    { label: 'DTC', path: 'dtc-list', permission: 'viewDtcList' }
  ];

  constructor() { }

  ngOnInit() {
  }

}
