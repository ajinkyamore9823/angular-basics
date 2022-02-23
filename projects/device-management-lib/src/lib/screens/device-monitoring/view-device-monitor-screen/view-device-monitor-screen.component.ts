import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'lib-view-device-monitor-screen',
  templateUrl: './view-device-monitor-screen.component.html',
  styleUrls: ['./view-device-monitor-screen.component.scss']
})
export class ViewDeviceMonitorScreenComponent implements OnInit {
  activeSlide: string;
  tabs: string[] = ['Status', 'Device Properties', 'Device Configuration', 'Configuration Tables'];

  deviceConfigurationTabs = ['Software Manifest', 'Hardware Components'];

  constructor() { }

  ngOnInit(): void {
    this.activeSlide = this.tabs[0];
  }

  afterTabSelected(tab: string) {
    this.activeSlide = tab;
    console.log(tab);
  }

  selectedTab(tab: string) {

  }

}
