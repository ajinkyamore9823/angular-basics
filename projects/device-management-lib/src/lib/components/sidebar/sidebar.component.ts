import { Component, OnInit } from '@angular/core';
import { IntercomService } from 'common-lib';

@Component({
  selector: 'lib-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {

  public mode;
  constructor(
    private intercom: IntercomService
  ) { }

  ngOnInit(): void {
    this.intercom.getISub('selectedModule').subscribe(module => {
      this.mode = module;
    })

  }
}