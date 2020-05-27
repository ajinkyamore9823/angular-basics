import { Component, OnInit, Input } from '@angular/core';
import { TabLink } from '../models/layout-model';

@Component({
  selector: 'lib-tabs-layout',
  templateUrl: './tabs-layout.component.html',
  styleUrls: ['./tabs-layout.component.scss']
})
export class TabsLayoutComponent implements OnInit {

  @Input() links: TabLink[];

  constructor() { }

  ngOnInit() {
  }

}
