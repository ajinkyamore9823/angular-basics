import { Component, OnInit } from '@angular/core';
import { IntercomService } from '../services/intercom.service';

@Component({
  selector: 'app-nav-sidebar',
  templateUrl: './nav-sidebar.component.html',
  styleUrls: ['./nav-sidebar.component.scss']
})
export class NavSidebarComponent implements OnInit {
 public mode;

 constructor(private intercom: IntercomService) {}

 ngOnInit(): void {
   this.intercom.getISub('selectedModule').subscribe(module => {
     this.mode = module;
   })
 }

}