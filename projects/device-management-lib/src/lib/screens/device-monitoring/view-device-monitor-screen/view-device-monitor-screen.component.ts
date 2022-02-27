import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DeviceControllerService, DeviceGroupControllerService, DeviceTypeControllerService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { SearchService, WeatherService } from 'ng-azure-maps';
import * as JSONEditor from 'jsoneditor';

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
  propertiesContainer: any;
  propertiesEditor: any;
  commandList: any = [];
  nonUpdatedJson: any;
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
      this.fetchInfo()
    });
  }
  fetchInfo() {
    const device = this.selectedDevice
    if (!device) { return; }
    this.deviceController.getDeviceByIdUsingGET(device.deviceId).subscribe(resp => {
      console.log('Response from API is ', resp);
      this.selectedDeviceDetails = resp;
      console.log('data source ', this.selectedDeviceDetails);
      this.commandList = [
        {
          subTitle: 'Opreational State',
          title: 'NOT IN OPREATION',
          createdOn: this.selectedDeviceDetails.operationalStatusAt
        },
        {
          subTitle: 'Connection State:',
          title: 'CONNECTED',
          createdOn: this.selectedDeviceDetails.connectionStateAt
        },
        {
          subTitle: 'Fault Status:',
          title: 'FAULTY',
          createdOn: this.selectedDeviceDetails.faultStatusAt
        },
        {
          subTitle: 'Latest Event:',
          title: 'Event Code Hardware ID',
          createdOn: new Date().toDateString()
        },
        {
          subTitle: 'Software Update Status:',
          title: 'SUCCESS',
          createdOn: new Date().toDateString()
        }
      ];
    });

    this.deviceController.getAllDeviceTwinReportedPropertiesUsingGET(device.deviceId).subscribe(reportedData => {
      this.nonUpdatedJson = reportedData[0].value;
      console.log("this.nonUpdatedJson", this.nonUpdatedJson)
      setTimeout(() => {
        this.initJSONEditor();
      }, 1500);
    }, e => {
      this.nonUpdatedJson = { error: 'Missing properties' }
      console.warn('Not able to get reported properties')
    })
  }
  afterTabSelected(tab: string) {
    this.activeSlide = tab;
    if ('Device Properties' === this.activeSlide) {
      setTimeout(() => {
        this.initJSONEditor()
      }, 1000);
    }
  }

  selectedTab(tab: string) {
    this.activeStatusSlide = tab;
  }

  generateDataforJsonEditor(data: any) {
    if (Array.isArray(data) && data.length > 0) {
      let resultingJson = {};
      data.forEach(element => {
        resultingJson[element.propertyName] = {}
        resultingJson[element.propertyName]['reported'] = element.value;
        resultingJson[element.propertyName]['desired'] = element.value;
      });

      return resultingJson;

    }
    return {};
  }

  updateDesiredProperties() {
    let updatedPropsJson = this.propertiesEditor.get();
    if (updatedPropsJson != null) {
      let keys = Object.keys(updatedPropsJson);
      keys.forEach(key => {
        if (updatedPropsJson[key]['desired'] != null) {
          const d = updatedPropsJson[key]['desired'];
          this.deviceController.updateDeviceTwinPropertiesUsingPOST(d as any, this.selectedDevice.deviceId, key).subscribe((x) => {
            alert("Updatd Device Twin Desired Properties.")
          })
          // this.httpClient.post<any>("https://dms-dev-api.azurefd.net/services/device-management/api/v1/device/" + this.selectedDeviceId + "/desired/" + key, { propertyName: key, value: updatedPropsJson[key]['desired'] }).subscribe(data => {
          //   alert("Updatd Device Twin Desired Properties.")
          // });
        }
      })
    }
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

  initJSONEditor() {
    this.propertiesContainer = document.getElementById('reported-properties');
    //const desiredContainer = document.getElementById('desired-properties');
    if (!this.propertiesContainer) {
      return;
    }
    const initialJson = {
      Array: [1, 2, 3],
      Boolean: true,
      Null: null,
      Number: 123,
      Object: {
        a: 'b',
        c: 'd'
      },
      String: 'Hello World'
    };
    const options = {};
    if (this.propertiesEditor == null) {
      this.propertiesEditor = new JSONEditor(this.propertiesContainer, options);

      this.propertiesEditor.set(this.nonUpdatedJson || initialJson);
    } else {

      this.propertiesEditor.set(this.nonUpdatedJson || initialJson);
    }
    //const desiredEditor = new JSONEditor(desiredContainer, options);
    // set json
    //desiredEditor.set(initialJson)
    // get json
    //const latestdesired = desiredEditor.get();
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
