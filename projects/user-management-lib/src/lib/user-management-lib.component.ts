import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'lib-user-management-lib',
  template: `
    <ng-content></ng-content>
  `,
  styles: [
  ]
})
export class UserManagementLibComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
