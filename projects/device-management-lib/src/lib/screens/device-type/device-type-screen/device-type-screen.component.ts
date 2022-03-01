import { Component, OnInit } from '@angular/core';
import { DeviceTypeControllerService } from 'api-lib';
import * as JSONEditor from 'jsoneditor';
import { IntercomService } from 'common-lib';
import { Router } from '@angular/router';

@Component({
  selector: 'lib-device-type-screen',
  templateUrl: './device-type-screen.component.html',
  styleUrls: ['./device-type-screen.component.scss'],
})
export class DeviceTypeScreenComponent implements OnInit {


  constructor(
    private intercom: IntercomService,
    private deviceTypeController: DeviceTypeControllerService,
    private router: Router,
  ) { }

  listOptions = {
    sortKeys: ['deviceTypeName', 'deviceTypeId'],
    sortLabels: ['Device Type Name', 'Device Type Id'],
    list: [{}],
    onSelectItem: this.onSelectItem.bind(this)
  };

  mainContentOptions = {
    createBtn: 'New Device Type',
    cancleBtn: false,
    tabs: ['Device Type Details'],
    onCreateClicked: this.onCreateClicked.bind(this),
    onEditClicked: this.onEditClicked.bind(this),
    afterTabSelected: this.afterTabSelected.bind(this),
  };

  componentSelected = 'software-component';
  device: any;
  fileUploadMessage: string;
  fileUploadLink = '/screens/device-mgmt/software-component-list';
  componentFileUploadMessage: string;
  data = [];
  displayedColumns: string[] = null;
  WBColumns = ['Target Type', 'Command', 'Description', 'Parameter Count'];
  HWColumns = ['Hardware Id', 'Description', 'Hardware Position', 'Version'];
  deviceTypeListData = [];
  selectedDevice;

  // method overridding
  selectSidebarItem(device) {
    if (device.deviceTypeId) {
      this.deviceTypeController.getDeviceTypeByIdUsingGET(device.deviceTypeId)
        .subscribe((resp) => {
          this.intercom.selectedDevice.next(resp);
          this.selectedDevice = resp;
        });
    } else {
      this.intercom.selectedDevice.next(device);
    }
  }

  onSelectItem(device) {
    console.log(device);
    this.selectSidebarItem(device);
  }

  afterTabSelected() {

  }

  onEditClicked() {

  }

  onCreateClicked() {
    this.router.navigateByUrl('/screens/device-mgmt/new-device');
  }


  ngOnInit(): void {
    this.componentFileUploadMessage = 'Upload Software Components list';
    this.fileUploadMessage = 'Software components is not selected please upload Software components files';
    this.intercom.selectedDevice.subscribe(d => {
      this.selectedDevice = d
    })
    this.componentSelected = 'software-component';
    this.data = [];

    this.deviceTypeController.getDeviceTypesUsingGET().subscribe((resp: any) => {
      this.listOptions = { ...this.listOptions, list: resp.content };
      this.deviceTypeListData = resp.content;
      this.intercom.selectedDevice.next(resp.content[0]);
    });

    this.intercom.setSelectedModule('device-mgmt');
    // this.initJSONEditor();
  }

  public process(data) {
    const l = [];
    data.forEach(d => {
      const x = {
        'Target Type': this.selectedDevice.deviceType,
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
    // get json
    const updatedJson = editor.get();
  }

  public updateComponents(name) {
    this.data = [];
    this.componentSelected = name;
    if (name === 'hardware-component') {
      this.displayedColumns = this.HWColumns;
      this.componentFileUploadMessage = 'Upload Hardware Components list';
      this.fileUploadMessage = 'Hardware components is not selected please upload Hardware components files';
      this.fileUploadLink = '/screens/device-mgmt/hardware-component-list';
      this.deviceTypeController
        .getHardwareComponentsForDeviceTypeUsingGET(this.selectedDevice.deviceTypeId)
        .subscribe(d => {
          this.data = this.HWprocess(d);
        });
    } else if (name === 'writeback-component') {
      this.displayedColumns = this.WBColumns;
      this.componentFileUploadMessage = 'Upload Writeback Commands list';
      this.fileUploadMessage = 'Writeback commands are not selected please upload Writeback commands';
      this.fileUploadLink = '/screens/device-mgmt/writeback-commands-list';
      this.deviceTypeController
        .getWbCommandsForDeviceTypeUsingGET(this.selectedDevice.deviceTypeId)
        .subscribe(d => {
          this.data = this.process(d);
          console.log(this.data, d);
        });
    } else {
      this.componentFileUploadMessage = 'Upload Software Components list';
      this.fileUploadMessage = 'Software components is not selected please upload Software components files';
      this.fileUploadLink = '/screens/device-mgmt/software-component-list';
    }
  }

}
