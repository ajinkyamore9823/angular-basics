import { Component, OnInit } from '@angular/core';
import { DeviceTypeControllerService } from 'api-lib';
import { IntercomService } from '../../services/intercom.service';
import * as JSONEditor from 'jsoneditor';
import { IntercomService as InService } from 'common-lib';

@Component({
  selector: 'lib-device-type-screen',
  templateUrl: './device-type-screen.component.html',
  styleUrls: ['./device-type-screen.component.scss'],
})
export class DeviceTypeScreenComponent implements OnInit {

  constructor(
    private intercom: IntercomService,
    private deviceTypeController: DeviceTypeControllerService,
    private inService: InService,
  ) {}

  componentSelected = 'software-component';
  device: any;
  fileUploadMessage: string;
  fileUploadLink = '/screens/device-mgmt/software-component-list';
  componentFileUploadMessage: string;
  data = null;
  displayedColumns: string[] = null;
  WBColumns = ['Target Type', 'Command', 'Description', 'Parameter Count'];
  HWColumns = ['Hardware Id', 'Description', 'Hardware Position', 'Version'];


  ngOnInit(): void {
    this.componentFileUploadMessage = 'Upload Software Components list';
    this.fileUploadMessage = 'Software components is not selected please upload Software components files';
    this.intercom.getISub('selectedDevice').subscribe((selectedDeviceType) => {
      this.componentSelected = 'software-component';
      this.device = selectedDeviceType;
      this.data = null;
    });
    this.intercom.publish('breadcrumb', 'Device Type Management > DTI > Configuration');
    this.inService.setSelectedModule('device-mgmt');
    // this.initJSONEditor();
  }

  public process(data) {
    const l = [];
    data.forEach(d => {
      const x = {
        'Target Type': '',
        Command: d.command,
        Description: d.description,
        'Parameter Count': d.parameterCount
      };
      l.push(x);
    });
    return l;
  }

  public HWprocess(data) {
    const l = [];
    data.forEach(d => {
      const x = {
        'Hardware Id': d.hardwareId,
        Description: d.description,
        'Hardware Position': d.hardwarePosition,
        Version: d.version
      };
      l.push(x);
    });
    return l;
  }

  initJSONEditor() {
    const container = document.getElementById('jsoneditor');
    const options = {};
    const editor = new JSONEditor(container, options);

    // set json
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
    editor.set(initialJson);
    console.log(initialJson);
    // get json
    const updatedJson = editor.get();
  }

  public updateComponents(name) {
    this.data = null;
    this.componentSelected = name;
    if (name === 'hardware-component') {
      this.displayedColumns = this.HWColumns;
      this.componentFileUploadMessage = 'Upload Hardware Components list';
      this.fileUploadMessage = 'Hardware components is not selected please upload Hardware components files';
      this.fileUploadLink = '/screens/device-mgmt/hardware-component-list';
      this.deviceTypeController
        .getHardwareComponentsForDeviceTypeUsingGET(this.device.deviceTypeId)
        .subscribe(d => {
          console.log('Hard: ', d);
          this.data = this.HWprocess(d);
        });
    } else if (name === 'writeback-component') {
      this.displayedColumns = this.WBColumns;
      this.componentFileUploadMessage = 'Upload Writeback Commands list';
      this.fileUploadMessage = 'Writeback commands are not selected please upload Writeback commands';
      this.fileUploadLink = '/screens/device-mgmt/writeback-commands-list';
      this.deviceTypeController
        .getWbCommandsForDeviceTypeUsingGET(this.device.deviceTypeId)
        .subscribe(d => {
          console.log('Write: ', d);
          this.data = this.process(d);
        });
    } else {
      this.componentFileUploadMessage = 'Upload Software Components list';
      this.fileUploadMessage = 'Software components is not selected please upload Software components files';
      this.fileUploadLink = '/screens/device-mgmt/software-component-list';
    }
  }

}
