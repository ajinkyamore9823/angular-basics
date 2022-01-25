import { Component, OnInit } from '@angular/core';
import { IntercomService } from 'common-lib';
import * as JSONEditor from 'jsoneditor'
@Component({
  selector: 'lib-device-type-screen',
  templateUrl: './device-type-screen.component.html',
  styleUrls: ['./device-type-screen.component.scss'],
})
export class DeviceTypeScreenComponent implements OnInit {
  constructor(private intercom: IntercomService) { }

  device: any;
  fileUploadMessage: string;
  fileUploadLink = '/screens/device-mgmt/software-component-list';
  componentFileUploadMessage: string;

  ngOnInit(): void {
    this.componentFileUploadMessage = 'Upload Software Components list';
    this.fileUploadMessage = 'Software components is not selected please upload Software components files';
    this.intercom.getISub('selectedDevice').subscribe((selectedDeviceType) => {
      console.log("SELECT", selectedDeviceType);
      this.device = selectedDeviceType;
    });
    this.intercom.publish('breadcrumb', 'Device Type Management > DTI > Configuration');
    this.intercom.setSelectedModule('software-mgmt');
    this.initJSONEditor()
  }
  initJSONEditor() {
    const container = document.getElementById("jsoneditor")
    const options = {}
    const editor = new JSONEditor(container, options)

    // set json
    const initialJson = {
      "Array": [1, 2, 3],
      "Boolean": true,
      "Null": null,
      "Number": 123,
      "Object": { "a": "b", "c": "d" },
      "String": "Hello World"
    }
    editor.set(initialJson)
    console.log(initialJson)
    // get json
    const updatedJson = editor.get()
  }

  public updateComponents(event) {
    console.log('Event name', event);
    if (event === 'hardware-component') {
      this.componentFileUploadMessage = 'Upload Hardware Components list';
      this.fileUploadMessage = 'Hardware components is not selected please upload Hardware components files';
      this.fileUploadLink = '/screens/device-mgmt/hardware-component-list';
    } else if (event === 'writeback-commands') {
      this.componentFileUploadMessage = 'Upload Writeback Commands list';
      this.fileUploadMessage = 'Writeback commands are not selected please upload Writeback commands';
      this.fileUploadLink = '/screens/device-mgmt/writeback-commands-list';
    } else {
      this.componentFileUploadMessage = 'Upload Software Components list';
      this.fileUploadMessage = 'Software components is not selected please upload Software components files';
      this.fileUploadLink = '/screens/device-mgmt/software-component-list';
    }
  }

}
