import { Component, OnDestroy, OnInit, Renderer2 } from '@angular/core';
import { DeviceTypeControllerService, ContentDataMappingResourceService, PackageVersionResourceService, DeviceControllerService, ReferenceDataFilesControllerService, } from 'api-lib';
import { IntercomService, MenuService, TOASTER_TYPES, UserAuthority } from 'common-lib';
import { Router } from '@angular/router';
import { COMPONENT_STATE } from 'common-lib';
import { Subject, Subscription } from 'rxjs';
import { MatDialog } from "@angular/material/dialog";
import { PopupComponent } from 'common-lib';
import { DatePipe } from '@angular/common';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'lib-device-type-screen',
  templateUrl: './device-type-screen.component.html',
  styleUrls: ['./device-type-screen.component.scss'],
  // providers:[ReferenceDataFilesControllerService]
})
export class DeviceTypeScreenComponent implements OnInit, OnDestroy {

  filteredContents: any;
  activeSlide: string;
  isLatestView: boolean = false;
  selectionCustomer: any;
  selectedFilesView: string;
  selectedDevicesView: any = [];
  searchDevice: any;
  dataview = ['operationalStatus', 'activeFaults'];
  deviceCount = 0;
  CURR_PAGE: any;
  PAGES = 1;
  PER_PAGE = 20;
  totalItems: any;
  totalFiles = 0;
  searchFile: "";
  filteredFileData: any[];
  fitleredRefData: any[];
  devicesForfilter: any;
  breadHeight = 0;
  constructor(
    public intercom: IntercomService,
    public deviceTypeController: DeviceTypeControllerService,
    public router: Router,
    private dialog: MatDialog,
    private contentDataMappingResourceService: ContentDataMappingResourceService,
    private packageVersionResourceService: PackageVersionResourceService,
    public deviceControllerService: DeviceControllerService,
    public referencedatatypecontrollerservice: ReferenceDataFilesControllerService,
    private renderer: Renderer2,
    public menuService: MenuService,
    private ngxSpinnerService: NgxSpinnerService

  ) { }

  listOptions = {
    sortKeys: ['deviceTypeName', 'deviceType'],
    sortLabels: ['DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.DEVICE_TYPE_NAME', 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.DEVICE_TYPE'],
    list: [{}],
    onSelectItem: this.onSelectItem.bind(this),
    paginationEnabled: true
  };

  //'Hardware Components'
  tabs = ['DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.SOFTWARE_COMPONENTS', 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.WRITEBACK_COMMANDS', 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.HARDWARE_COMPONENTS', 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.DEVICE_STATUS_CODES', 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.DEVICE_CONFIGURATION_PARAMETER_HELP'];
  curActiveTabIndex: number;
  eventsSubject: Subject<number> = new Subject<number>();

  mainContentOptions = {
    createBtn: 'New Device Type',
    cancleBtn: 'Edit Device Type',
    tabs: ['DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.DEVICE_TYPE_DETAILS'],
    onCreateClicked: this.onCreateClicked.bind(this),
    onEditClicked: this.onEditClicked.bind(this),
    afterTabSelected: this.afterTabSelected.bind(this),
    permissions:[UserAuthority.DEVICE.CREATE_DEVICE_TYPE,UserAuthority.DEVICE.UPDATE_DEVICE_TYPE],
  };

  componentSelected = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.SOFTWARE_COMPONENTS';
  device: any;
  fileUploadMessage: string;
  fileUploadLink = '/screens/device-mgmt/software-component-list';
  componentFileUploadMessage: string;
  data: any = [];
  displayedColumns: string[] = null;
  WBColumns = ['Target Type', 'Command', 'Description', 'Parameter Count'];
  HWColumns = ['COMPONENT ID', 'DESCRIPTION'] //['Hardware Id', 'Description', 'Hardware Position', 'Version'];
  SWColumns = ['Component File Name', 'Version'];
  DSCColumns = ['Status Code', 'Description', 'type'];
  EPColumns = ['Device type', 'Configuration label', 'Description'];
  ViewPreviousColumns = ['file name', 'date & time', 'uploaded by', 'download']
  selectColsForFile = [{
    name: "File Id",
    value: "File Id",
    selected: false
  },
  {
    name: "File Name",
    value: "File name",
    selected: true
  },
  {
    name: "Date and Time",
    value: "Date and Time",
    selected: true
  },
  {
    name: "Uplodadedby",
    value: "Uplodadedby",
    selected: true
  }
  ]
  deviceTypeListData = [];
  selectedDevice;
  searchModel: string;
  activeTab: string;
  statusCode: number;
  devicetype: string;
  referenceDataFileType: string;
  description: string;
  twinLabel: string;
  type: string;
  filename: string;
  additionalinforamation: string;
  isdownload: any;
  showNewDeviceButton=false;
  showEditDeviceButton= false;
  authorities: any;
  viewPermission:string = UserAuthority.DEVICE.VIEW_ALL_DEVICES;
  selectedCustomerSubscription: Subscription;
  selectedCustomerId;
  
  

  selectedTab(tab) {
    this.activeTab = tab;
    this.CURR_PAGE = 1;
    localStorage.setItem('currentPage', this.CURR_PAGE)
    this.isdownload = false;
    this.updateComponents(tab);
  }

  // method overridding
  selectSidebarItem(device) {
    this.isdownload = false;
    this.CURR_PAGE = 1;
    localStorage.setItem('currentPage', this.CURR_PAGE)
    this.intercom.publish('selectedDevice', device);
    if (device.deviceTypeId) {
      this.deviceTypeController.getDeviceTypeByIdUsingGET(device.deviceTypeId)
        .subscribe((resp) => {
          this.intercom.setPersist('selectedDevice', resp);
          this.selectedDevice = resp;
          this.data = [];
          this.fitleredRefData = [];
          this.eventsSubject.next(0);
          this.updateComponents('DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.SOFTWARE_COMPONENTS');
        });
    } else {
      this.intercom.setPersist('selectedDevice', device);
    }
  }


  onSelectItem(device) {
    this.CURR_PAGE = 1
    this.selectSidebarItem(device);
  }

  afterTabSelected(tab: string) {
    this.activeSlide = tab;
    if (tab === 'Device type Details') {
      console.log('selected tab ', tab);
      setTimeout(() => {
      }, 500);
    }
  }

  onEditClicked() {
    if (this.deviceTypeListData.length === 0) {
      // Display a message or popup when no devices are available
      const nodevicesPopup = this.dialog.open(PopupComponent, {
        data: {
          title: "DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.NO_DEVICES_AVAILABLE",
          description: "DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.NO_DEVICES_ASSOCIATED",
          type:TOASTER_TYPES.WARNING
        },
      });
  
      // Hide the "Edit Device Type" button
      this.showEditDeviceButton = false;
    } else {
      this.router.navigateByUrl('/screens/device-mgmt/edit-device-type');
    }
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
  IslatestView(componentSelected) {
    this.isLatestView = !this.isLatestView;
    this.isdownload = false;
    this.activeTab = this.componentSelected;
    this.updateComponents(componentSelected);

  }
  IspreviousView() {
    this.isdownload = true;
    this.isLatestView = true;
    this.selectedFilesView = "";
    this.displayedColumns = this.ViewPreviousColumns;
    if (this.componentSelected === 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.HARDWARE_COMPONENTS') {
      this.selectedFilesView = "device-logical-component"
      this.referencedatatypecontrollerservice
        .getAllDeviceFileDetailsUsingGET(this.selectedDevice.deviceType, 'device-logical-component')
        .subscribe(d => {
          this.data = this.Viewprevious(d);
          this.filteredFileData = [...this.data]
        });

    } else if (this.componentSelected === 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.DEVICE_STATUS_CODES') {
      this.selectedFilesView = "device-status-code"
      this.referencedatatypecontrollerservice
        .getAllDeviceFileDetailsUsingGET(this.selectedDevice.deviceType, 'device-status-code')
        .subscribe(d => {
          this.data = this.Viewprevious(d);
          this.filteredFileData = [...this.data]
          console.log(this.data, d);
        });
    } else if (this.componentSelected === 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.DEVICE_CONFIGURATION_PARAMETER_HELP') {
      this.selectedFilesView = "device-config-property"
      this.referencedatatypecontrollerservice
        .getAllDeviceFileDetailsUsingGET(this.selectedDevice.deviceType, 'device-config-property')
        .subscribe(d => {
          this.data = this.Viewprevious(d);
          this.filteredFileData = [...this.data]
          console.log(this.data, d);
        });
    }
    this.searchFile = ''
  }

  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }

  ngOnInit(): void {
    this.breadHeight = this.intercom.getPersist('breadHeight');
  
    this.data = [];
    this.intercom.setComponentState('lib-customer-selection-dropdown', COMPONENT_STATE.SHOW);
    this.componentSelected = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.SOFTWARE_COMPONENTS';
    this.componentFileUploadMessage = 'Upload Software Components list';
    this.fileUploadMessage = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.SOFT_COMPONENTS_NOT_SELECTED';
    this.selectedDevice = this.intercom.getPersist('selectedDevice');
    this.selectedDevice = null; // Reset selectedDevice to null
  
    // Add this check to clear the selectedDevice if there are no devices for the selected customer
    this.intercom.getISub('selectedDevice').subscribe(d => {
      this.data = [];
      if (!d || !d.deviceTypeId) {
        this.selectedDevice = null; // Clear the selectedDevice
        this.selectedDevicesView = []; // Clear the selectedDevicesView array
      }
      //this.updateComponents('software-component');
    });
  
    this.intercom.getISub('selectionCustomer').subscribe(d => {
      this.selectionCustomer = d;
      //this.updateComponents('software-component');
    });
    this.setUpSoftwareComponents();
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data?.customerId;
      if (this.selectedCustomerId) {
        this.deviceTypeController.getDeviceTypesUsingGET(this.selectedCustomerId, 1, 1000).subscribe((resp: any) => {
          console.log('RESP: ', resp.content);
          const content = resp.content.map(d => {
            return {
              ...d,
              showPending: d.status != null && d.status["initHwCompStatus"] === "AVAILABLE" && d.status["initSwCompStatus"] === "AVAILABLE" ? false : true
            };
          });
          this.listOptions = { ...this.listOptions, list: content };
          this.deviceTypeListData = content;
  
          // Update button visibility based on the presence of devices
          this.showEditDeviceButton = true;
          this.showNewDeviceButton = true;
  
          // Clear selectedDevice and selectedDevicesView if there are no devices for the selected customer
          if (content.length === 0) {
            this.selectedDevice = null;
            this.selectedDevicesView = [];
            this.data = [];
            this.fitleredRefData = [];
          } else {
            // Set the first device from the customer's device list as the selectedDevice
            this.selectedDevice = content[0];
            this.intercom.setPersist('selectedDevice', this.selectedDevice);
            this.selectSidebarItem(this.selectedDevice);
          }
        });
      }
    });
    this.intercom.setSelectedModule('device-mgmt');
  }
  resetData() {
    this.data = [];
    this.fitleredRefData = [];
    this.setUpSoftwareComponents();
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
    data.content.forEach(d => {
      const x = {
        'COMPONENT ID': d.logicalComponentId,
        'DESCRIPTION': d.description,
        // 'deviceType': d.deviceType,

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

  public DSCprocess(data) {
    const l = [];
    console.log(data)
    data.content.forEach(d => {
      const x = {
        'STATUS CODE': d.statusCode,
        'TYPE': d.deviceType,
        'DESCRIPTION': d.description,
      };
      l.push(x);
    });
    return l;
  }
  public EPprocess(data) {
    const l = [];
    data.content.forEach(d => {
      const x = {
        'DEVICE TYPE': d.deviceType,
        'CONFIGURATION LABEL': d.twinLabel,
        'DESCRIPTION': d.toolTip,
        
      };
      l.push(x);
    });
    return l;
  }
  public Viewprevious(data) {
    const l = [];
    data.content = [...data.content.sort((a, b) => (new Date(b.uploadedOn).getTime()) - (new Date(a.uploadedOn).getTime()))]
    const dt = new DatePipe('en-US');
    data.content.forEach(d => {
      const x = {
        'file name': d.filename,
        'uploaded by': d.uploadedBy,
        'date & time': dt.transform(d.uploadedOn, 'MMM d, y, h:mm:ss a'),
        ' ': d

      };
      l.push(x);
    });
    this.totalFiles = l.length;
    return l;
  }
  /*
    // jscpd:ignore-start
  */
  setUpHWComponents() {
    this.displayedColumns = this.HWColumns;
    this.componentFileUploadMessage = 'Upload Hardware Components list';
    this.fileUploadMessage = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.HARDWARE_COMPONENTS.FILE_UPLOAD_MESSAGE';    
    this.fileUploadLink = '/screens/device-mgmt/hardware-component-list';
    this.deviceControllerService
      .getDeviceLogicalComponentByDeviceTypeUsingGET(this.selectedDevice.deviceType, this.CURR_PAGE - 1, this.PER_PAGE)
      .subscribe(d => {
        this.PAGES = d.totalPages;
        this.CURR_PAGE = parseInt(localStorage.getItem('currentPage'))
        this.totalItems = d?.totalElements;
        this.data = this.HWprocess(d);
        this.fitleredRefData = [...this.data];
        this.ngxSpinnerService.hide();
      },(error) => {
        this.ngxSpinnerService.hide();
      });
  }

  setUpWBCommands() {
    this.displayedColumns = this.WBColumns;
    this.componentFileUploadMessage = 'Upload Writeback Commands list';
    this.fileUploadMessage = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.WRITEBACK_COMMAND_LIST.FILE_UPLOAD_MESSAGE';
    this.fileUploadLink = '/screens/device-mgmt/writeback-commands-list';
    this.deviceTypeController
      .getWbCommandsForDeviceTypeUsingGET(this.selectedDevice.deviceTypeId)
      .subscribe(d => {
        this.data = this.process(d);
        this.fitleredRefData = [...this.data]
        console.log(this.data, d);
        this.ngxSpinnerService.hide()
      },(error) => {
        this.ngxSpinnerService.hide();
      });
  }

  setUpDevicestatusCodes() {

    this.displayedColumns = this.DSCColumns;
    this.componentFileUploadMessage = 'Upload Device status code Commands list';
    this.fileUploadMessage = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DEVICE_STATUS_CODES.FILE_UPLOAD_MESSAGE';
    this.fileUploadLink = '/screens/device-mgmt/device-status-codes';
    this.deviceControllerService
      .getDeviceStatusCodesByDeviceTypeUsingGET(this.selectedDevice.deviceType, this.CURR_PAGE - 1, this.PER_PAGE)
      .subscribe(d => {
        this.PAGES = d.totalPages;
        this.CURR_PAGE = parseInt(localStorage.getItem('currentPage'))
        this.totalItems = d?.totalElements;
        this.data = this.DSCprocess(d);
        this.fitleredRefData = [...this.data]
        console.log(this.data, d,);
        this.ngxSpinnerService.hide();
      },(error) => {
        this.ngxSpinnerService.hide();
      });
  }

  setUpEPCommands() {
    this.displayedColumns = this.EPColumns;
    this.componentFileUploadMessage = 'Upload Device Configuration Parameter Help list';
    this.fileUploadMessage = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DEVICE_CONFIGURATION_PARAMETER.FILE_UPLOAD_MESSAGE';
    this.fileUploadLink = '/screens/device-mgmt/editable-parameter';
    this.deviceControllerService
      .getAllToolTipByDeviceTypeUsingGET(this.selectedDevice.deviceType, this.CURR_PAGE - 1, this.PER_PAGE)
      .subscribe(d => {
        this.PAGES = d.totalPages;
        this.CURR_PAGE = parseInt(localStorage.getItem('currentPage'))
        this.totalItems = d?.totalElements;
        this.data = this.EPprocess(d);
        this.fitleredRefData = [...this.data]
        console.log(this.data, d);
        this.ngxSpinnerService.hide();
      },(error) => {
        this.ngxSpinnerService.hide();
      });
  }
  setUpSoftwareComponents() {
    this.componentSelected = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.SOFTWARE_COMPONENTS';
    this.componentFileUploadMessage = 'Upload Software Components list';
    this.fileUploadMessage = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.SOFTWARE_COMPONENTS.FILE_UPLOAD_MESSAGE';
    this.fileUploadLink = '/screens/device-mgmt/software-component-list';
    if (this.selectedDevice != null && this.selectedDevice.packageVersionId != null) {
      let packageData = {};
      this.packageVersionResourceService.getPackageVersionByIdUsingGET(this.selectedDevice.packageVersionId).subscribe(data => {
        packageData = {
          'COLLECTION NAME': data?.title,
          'DEVICE TYPE': this.selectedDevice.deviceTypeId,
          'VERSION NUMBER': data.version,
          'SOFTWARE MANIFEST FILE': data.filename
        }
        this.contentDataMappingResourceService.getAllContentVersionByPackageVersionIdUsingGET(this.selectedDevice.packageVersionId).subscribe(d => {
          packageData["children"] = this.SWprocess(d?.content);
          this.data = [packageData];
          this.fitleredRefData = [...this.data]
          console.log(this.data, d);
          this.ngxSpinnerService.hide();
        },(error) => {
          this.ngxSpinnerService.hide();
        });
      },(error) => {
        this.ngxSpinnerService.hide();
      })
    }
  }
  /*
    // jscpd:ignore-end
  */

  public updateComponents(name) {
    this.ngxSpinnerService.show();
    this.data = [];
    this.fitleredRefData = [];
    this.componentSelected = name;
    switch(name){
      case 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.HARDWARE_COMPONENTS':this.setUpHWComponents();break;
      case 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.WRITEBACK_COMMANDS':this.setUpWBCommands();break;
      case 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.DEVICE_STATUS_CODES':this.setUpDevicestatusCodes();break;
      case 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.DEVICE_CONFIGURATION_PARAMETER_HELP':this.setUpEPCommands();break;
      default : this.setUpSoftwareComponents();break;
    }
  }

  getActiveComp() {
    if (this.componentSelected === 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.SOFTWARE_COMPONENTS') {
      console.log('comp--', this.componentSelected);
      return 'my-comp'
    }
    else if (this.componentSelected === 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.WRITEBACK_COMMANDS') {
      console.log('comp--', this.componentSelected);
      return 'my-component'
    }
    else if (this.componentSelected === 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.HARDWARE_COMPONENTS') {
      console.log('comp--', this.componentSelected);
      return 'my-Hwcomponent'
    }
    else if (this.componentSelected === 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.DEVICE_STATUS_CODES') {
      console.log('comp--', this.componentSelected);
      return 'my-DSCcomp'
    }
    else if (this.componentSelected === 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.DEVICE_CONFIGURATION_PARAMETER_HELP') {
      console.log('comp--', this.componentSelected);
      return 'my-EPcomp'
    }
  }

  getActive() {
    if (this.componentSelected === 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.SOFTWARE_COMPONENTS') {
      console.log('comp--', this.componentSelected);
      return 'forSoftComp'
    }
    else if (this.componentSelected === 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.WRITEBACK_COMMANDS') {
      console.log('comp--', this.componentSelected);
      return 'forWriteComp'
    }
    else if (this.componentSelected === 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.HARDWARE_COMPONENTS') {
      console.log('comp--', this.componentSelected);
      return 'forHwcomponent'
    }
    else if (this.componentSelected === 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.DEVICE_STATUS_CODES') {
      console.log('comp--', this.componentSelected);
      return 'for-DSCcomp'
    }
    else if (this.componentSelected === 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.DEVICE_CONFIGURATION_PARAMETER_HELP') {
      console.log('comp--', this.componentSelected);
      return 'for-EPcomp'
    }
  }

  // getInnerActive(){
  //   if(this.componentSelected === 'software-component'){
  //     if(this.displayedColumns === )
  // }
  updateSearchModel($event: string) {
    const text = $event;
    if (text == "") {
      this.fitleredRefData = [...this.data]
    } else {
      let key = Object.keys(this.data[0])[0]
      this.fitleredRefData = this.data.filter(file => file[key].toString().toLowerCase().indexOf(text.toLowerCase()) >= 0);
    }
  }

  snakeToHypen = str => str.toLowerCase().replace(/([-_ ][a-z])/g, group =>
    group
      .toUpperCase()
      .replace(' ', '-')
  )

  downloadFile(event: any) {
    console.log(event);
    if (event?.[" "]?.fileId) {
      this.selectionCustomer = JSON.parse(localStorage.getItem('selectedCustomer'))
      this.deviceControllerService.downloadFileUsingGET(this.selectionCustomer?.customerId, event?.[' ']?.fileId, this.selectedFilesView, 'DEVICE_TYPE').subscribe(data => {
        const link = this.renderer.createElement('a');
        link.setAttribute('target', '_blank');
        link.setAttribute('href', data['downloadUrl']);
        window.open(data['downloadUrl'], "_blank");
        console.log('File download completed');
      }, error => {
        if (error?.url) {
          const link = this.renderer.createElement('a');
          link.setAttribute('target', '_blank');
          link.setAttribute('href', error['error']['text']);
          window.open(error['error']['text'], "_blank");
          console.log('File download completed');
        }
      })
    }

  }

  getDevicesForDeviceType() {
    let filter: any;
    let selectedCustomer = JSON.parse(localStorage.getItem('selectedCustomer'));
    if (!selectedCustomer || !this.selectedDevice) {
      this.devicesForfilter = [];
      this.selectedDevicesView = [];
      this.deviceCount = 0;
      return;
    }
  
    filter = {
      "filterCriteria": `{\"$and\":[{\"customer_id\":${selectedCustomer?.customerId}},{\"device_type_id\":${parseInt(this.selectedDevice.deviceTypeId)}}]}`
    };
  
    this.deviceControllerService.getDeviceDetailsBySearchUsingPOST(filter, 0, 100).subscribe((x: any) => {
      if (x.content.length === 0) {
        this.devicesForfilter = [];
        this.selectedDevicesView = [];
        this.deviceCount = 0;
      } else {
        this.devicesForfilter = x.content.map((y: any) => {
          return { ...y, isChecked: false };
        });
        this.deviceCount = x?.numberOfElements;
        this.selectedDevicesView = [...this.devicesForfilter];
      }
    });
  }
      // if (isSortViewClicked) {
      //   const arr = [];
      //   devicesForfilter.forEach(item => {
      //     const isExist = this.objectExists('deviceId', item.deviceId, this.selectedDevicesForFilter);
      //     if (isExist) {
      //       item.isChecked = true;
      //       arr.push(item);
      //     }
      //   });
      //   arr.forEach(item => {
      //     item.isChecked = true;
      //     this.onSelectDevice(item);
      //   });
      // }
      // this.selectedDevicesView = [...this.devicesForfilter];
      // this.devicesForFilter = devicesForfilter;
      // this.devicesFound = this.devicesForFilter.length;
      // this.devices = PaginationComponent.processPages(this.devices, this.PAGES, this.PER_PAGE)
      // this.PAGES = this.devices.length;
      // this.CURR_PAGE = 1;
      // this.CURRENT_PAGE = 1;
      //this.selectedDevices = this.devices;
      //console.log("search devices", this.devices);

  afterPageSelected(page) {
    console.log(page);
    this.CURR_PAGE = page;
    localStorage.setItem('currentPage', this.CURR_PAGE)
    //let sortOrder = this.currentSortKey + this.currentSortOrder
    this.updateComponents(this.activeTab)
  }

  updateSelectedSearchModel(fdata: any) {
    if (fdata == "") {
      this.filteredFileData = [...this.data]
    } else {
      this.filteredFileData = this.data.filter(file => file?.["file name"].toLowerCase().indexOf(fdata.toLowerCase()) >= 0);
    }

  }

  updateSelectedSearchModelForDevice(deviceName: any) {
    if (deviceName == "") {
      this.selectedDevicesView = [...this.devicesForfilter];
      this.deviceCount = this.devicesForfilter.length;
    } else {
      this.selectedDevicesView = this.devicesForfilter.filter(file => file["serialNo"].toLowerCase().indexOf(deviceName.toLowerCase()) >= 0);
      this.deviceCount = this.selectedDevicesView.length;
    }
  }
  clearSearchText() {
        this.searchDevice = '';
    
  }

  ngAfterViewInit(): void {
    this.checkAuthorities();
  }
  
  checkAuthorities() {
    this.authorities = this.menuService.getClickedMenuItemAuthorities();
    this.showNewDeviceButton = this.authorities.includes('device-types:create-device-type');
    this.showEditDeviceButton = this.authorities.includes('device-types:update-device-type');
  
  }

}
