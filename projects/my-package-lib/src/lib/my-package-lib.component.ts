import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'lib-my-package-lib',
  template: `
    <p>
      my-package-lib works!
    </p>
  `,
  styles: [
  ]
})
export class MyPackageLibComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
