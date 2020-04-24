import { Component, OnInit } from '@angular/core';
@Component({
  selector: 'app-tabs-layout',
  templateUrl: './tabs-layout.component.html',
  styleUrls: ['./tabs-layout.component.scss']
})
export class TabsLayoutComponent implements OnInit {
  links = [
    { label: 'Vehicle Details', path: 'vehicle-list', permission: 'viewVehicleList' },
    { label: 'Device Details', path: 'device-list', permission: 'viewDeviceList' }
  ];

  constructor() { }

  ngOnInit() {
  }

}
