import { Component, OnInit } from '@angular/core';
import { COMPONENT_STATE } from '../../../models/all.enum';
import { IntercomService } from '../../../services/intercom.service';

@Component({
  selector: 'device-mgmt-lib-sidebar',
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
      console.log("Mode at sidebar",this.mode)
    })
  }
}
