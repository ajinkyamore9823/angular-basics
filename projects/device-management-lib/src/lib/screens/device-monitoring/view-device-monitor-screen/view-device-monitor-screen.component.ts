import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DeviceGroupControllerService, DeviceTypeControllerService } from 'api-lib';
import * as Atlas from 'azure-maps-control';
import * as AtlasDrawingTools from 'azure-maps-drawing-tools';
import { IntercomService, Page, PopupComponent } from 'common-lib';
import { SearchService, WeatherService } from 'ng-azure-maps';


@Component({
  selector: 'lib-view-device-monitor-screen',
  templateUrl: './view-device-monitor-screen.component.html',
  styleUrls: ['./view-device-monitor-screen.component.scss']
})
export class ViewDeviceMonitorScreenComponent implements OnInit {
  activeSlide: string;
  tabs: string[] = ['Status', 'Device Properties', 'Device Configuration', 'Configuration Tables'];

  deviceConfigurationTabs = ['Software Manifest', 'Hardware Components'];
  activeDeviceConfSlide: string;

  statusTabs = ['Command History', 'Event History', 'Software Update History', 'Configuration Table Update History'];
  activeStatusSlide: string;

  commandSelected = false;
  searchModel: string;
  filteredContents: any = [];
  commandList: any = [
    {
      subTitle: 'Opreational State',
      title: 'NOT IN OPREATION',
      createdOn: new Date().toDateString()
    },
    {
      subTitle: 'Opreational State',
      title: 'NOT IN OPREATION',
      createdOn: new Date().toDateString()
    },
    {
      subTitle: 'Opreational State',
      title: 'NOT IN OPREATION',
      createdOn: new Date().toDateString()
    },
    {
      subTitle: 'Opreational State',
      title: 'NOT IN OPREATION',
      createdOn: new Date().toDateString()
    },
    {
      subTitle: 'Opreational State',
      title: 'NOT IN OPREATION',
      createdOn: new Date().toDateString()
    },
    {
      subTitle: 'Opreational State',
      title: 'NOT IN OPREATION',
      createdOn: new Date().toDateString()
    },
    {
      subTitle: 'Opreational State',
      title: 'NOT IN OPREATION',
      createdOn: new Date().toDateString()
    }
  ];

  constructor(
    private dialog: MatDialog,
    private deviceTypeController: DeviceTypeControllerService,
    private intercom: IntercomService,
    private searchService: SearchService,
    private weatherService: WeatherService,
    private deviceGroupControllerService: DeviceGroupControllerService
  ) {
    this.updateDeviceList('');
  }

  ngOnInit(): void {
    this.activeSlide = this.tabs[0];
  }

  afterTabSelected(tab: string) {
    this.activeSlide = tab;
  }

  selectedTab(tab: string) {
    this.activeStatusSlide = tab;
  }

  afterPageSelected(page: any) {
    console.log('page no', page);
  }

  updateDeviceList(text: string) {
    text = text.toLowerCase();
    if (text) {
      this.filteredContents = this.commandList.filter(user => {
        let isMatched = false;
        Object.keys(this.commandList[0]).forEach(fdk => {
          if ((user[fdk] || '').toString().toLowerCase().includes(text)) {
            isMatched = true;
          }
        });
        return isMatched;
      });
    } else {
      this.filteredContents = null;
    }
  }

  sendCommand(element: any) {
    this.commandSelected = element;
    // const dialogRef = this.dialog.open(PopupComponent, {
    //   data: {
    //     title: 'Send command to selected device',
    //     showLExecuteCommand: true,
    //     type: 'EXECUTE_COMMAND',
    //     executeCommandData: element
    //   }
    // });
  }

  selectDeviceConfigurationTab(text: string) {
    this.activeDeviceConfSlide = text;
  }

}
