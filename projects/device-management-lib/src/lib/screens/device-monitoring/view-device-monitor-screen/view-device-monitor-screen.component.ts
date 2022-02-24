import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DeviceControllerService, DeviceGroupControllerService, DeviceTypeControllerService } from 'api-lib';
import { IntercomService } from 'common-lib';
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

  selectedDevice;
  selectedDeviceDetails;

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
    private deviceController: DeviceControllerService,
    private deviceGroupControllerService: DeviceGroupControllerService
  ) {
    this.updateDeviceList('');
  }

  ngOnInit(): void {
    this.activeSlide = this.tabs[0];
    this.intercom.getISub('selectedDevice').subscribe(device => {
      console.log('selected device is ', device);
      this.selectedDevice = device;
      this.deviceController.getDeviceByIdUsingGET(device.deviceId).subscribe (resp => {
        console.log('Response from API is ', resp);
        this.selectedDeviceDetails = resp;
        console.log('data source ', this.selectedDeviceDetails );
      });
    });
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
