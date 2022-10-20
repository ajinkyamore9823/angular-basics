import { Component, OnInit } from '@angular/core';
import { DeviceTypeControllerService, ContentDataMappingResourceService, PackageVersionResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { Router } from '@angular/router';
import { COMPONENT_STATE } from 'common-lib';
import { Subject } from 'rxjs';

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
    private contentDataMappingResourceService: ContentDataMappingResourceService,
    private packageVersionResourceService: PackageVersionResourceService
  ) { }

  listOptions = {
    sortKeys: ['deviceTypeName', 'deviceType'],
    sortLabels: ['Device Type Name', 'Device Type'],
    list: [{}],
    onSelectItem: this.onSelectItem.bind(this),
    paginationEnabled: false
  };

  //'Hardware Components'
  tabs = ['Software Components', 'Writeback Commands'];
  curActiveTabIndex:number;
  eventsSubject: Subject<number> = new Subject<number>();

  mainContentOptions = {
    createBtn: 'New Device Type',
    cancleBtn: 'Edit Device Type',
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
  data: any = [];
  displayedColumns: string[] = null;
  WBColumns = ['Target Type', 'Command', 'Description', 'Parameter Count'];
  HWColumns = ['Hardware Id', 'Description', 'Hardware Position', 'Version'];
  SWColumns = ['Component File Name', 'Version'];
  deviceTypeListData = [];
  selectedDevice;

  activeTab: string;

  selectedTab(tab) {
    this.activeTab = tab;
    this.updateComponents(tab);
  }

  // method overridding
  selectSidebarItem(device) {
    this.intercom.publish('selectedDevice', device);
    if (device.deviceTypeId) {
      this.deviceTypeController.getDeviceTypeByIdUsingGET(device.deviceTypeId)
        .subscribe((resp) => {
          this.intercom.setPersist('selectedDevice', resp);
          this.selectedDevice = resp;
          this.data = [];        
          this.eventsSubject.next(0);
          this.updateComponents('software-component');
        });
    } else {
      this.intercom.setPersist('selectedDevice', device);
    }
  }


  onSelectItem(device) {
    this.selectSidebarItem(device);
  }

  afterTabSelected() {}

  onEditClicked() {
    this.router.navigateByUrl('/screens/device-mgmt/edit-device-type');
  }

  onCreateClicked() {
    this.router.navigateByUrl('/screens/device-mgmt/new-device');
  }

  onFileDropped(e) {
    e.preventDefault();
    console.log('File: ', e);
    this.router.navigateByUrl(this.fileUploadLink);
  }

  onUploadClicked() {
    this.router.navigateByUrl(this.fileUploadLink);
  }

  ngOnInit(): void {
    this.data = [];
    this.intercom.setComponentState('lib-customer-selection-dropdown', COMPONENT_STATE.SHOW);
    this.componentSelected = 'software-component';
    this.componentFileUploadMessage = 'Upload Software Components list';
    this.fileUploadMessage = 'Software components are not selected please upload Software components files';
    this.selectedDevice = this.intercom.getPersist('selectedDevice');
    this.intercom.getISub('selectedDevice').subscribe(d => {
      this.data = [];
      //this.updateComponents('software-component');
    });
    this.setUpSoftwareComponents();
    this.deviceTypeController.getDeviceTypesUsingGET(1, 1000).subscribe((resp: any) => {
      console.log('RESP: ', resp.content);
      const content = resp.content.map(d => {
        return {
          ...d,
          showPending: d.status != null && d.status["initHwCompStatus"] === "AVAILABLE" && d.status["initSwCompStatus"] === "AVAILABLE"  ? false : true
        };
      });
      this.listOptions = { ...this.listOptions, list: content };
      this.deviceTypeListData = content;
      this.intercom.setPersist('selectedDevice', content[0]);
      // this.intercom.selectedDevice.next(resp.content[0]);
    });
    this.intercom.setSelectedModule('device-mgmt');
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

  public SWprocess(data) {
    const l = [];
    data.forEach(d => {
      const x = {
        'Component File Name': d.fileName,
        Version: d.version
      };
      l.push(x);
    });
    return l;
  }

  setUpHWComponents() {
    this.displayedColumns = this.HWColumns;
    this.componentFileUploadMessage = 'Upload Hardware Components list';
    this.fileUploadMessage = 'Hardware components are not selected please upload Hardware components files';
    this.fileUploadLink = '/screens/device-mgmt/hardware-component-list';
    this.deviceTypeController
      .getHardwareComponentsForDeviceTypeUsingGET(this.selectedDevice.deviceTypeId)
      .subscribe(d => {
        d = d.filter(d => d.deviceId === null);
        this.data = this.HWprocess(d);
      });
  }

  setUpWBCommands() {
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
  }

  setUpSoftwareComponents() {
    this.componentSelected = 'software-component';
    this.componentFileUploadMessage = 'Upload Software Components list';
    this.fileUploadMessage = 'Software Components are not selected please upload Software component files';
    this.fileUploadLink = '/screens/device-mgmt/software-component-list';
    if(this.selectedDevice != null && this.selectedDevice.packageVersionId != null){     
      let packageData = {};
    this.packageVersionResourceService.getPackageVersionByIdUsingGET(this.selectedDevice.packageVersionId).subscribe(data => {
      packageData = {
        'COLLECTION NAME': data?.title,
        'DEVICE TYPE': this.selectedDevice.deviceTypeId,
        'VERSION NUMBER': data.version,
        'SOFTWARE MANIFEST FILE': data.filename
      }
      this.contentDataMappingResourceService.getAllContentVersionByPackageVersionIdUsingGET(this.selectedDevice.packageVersionId).subscribe(d=>{        
        packageData["children"] = this.SWprocess(d?.content);
        this.data = [packageData];
          console.log(this.data, d);
      })
    })
    }
  }

  public updateComponents(name) {
    this.data = [];
    this.componentSelected = name;
    if (name === 'Hardware Components') {
      this.setUpHWComponents();
    } else if (name === 'Writeback Commands') {
      this.setUpWBCommands();
    } else {
      this.setUpSoftwareComponents();
    }
  }

  getActiveComp(){
    if(this.componentSelected === 'software-component'){
      console.log('comp--',this.componentSelected);
      return 'my-comp'
    }
    else if(this.componentSelected === 'Writeback Commands'){
      console.log('comp--',this.componentSelected);
      return 'my-component'
    }
  }

  getActive(){
    if(this.componentSelected === 'software-component'){
      console.log('comp--',this.componentSelected);
      return 'forSoftComp'
    }
    else if(this.componentSelected === 'Writeback Commands'){
      console.log('comp--',this.componentSelected);
      return 'forWriteComp'
    }
  }

  // getInnerActive(){
  //   if(this.componentSelected === 'software-component'){
  //     if(this.displayedColumns === )
  // }
}
