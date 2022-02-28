import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'lib-device-management-lib',
  template: `
    <ng-content></ng-content>
  `,
  styles: [
  ]
})
export class DeviceManagementLibComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
