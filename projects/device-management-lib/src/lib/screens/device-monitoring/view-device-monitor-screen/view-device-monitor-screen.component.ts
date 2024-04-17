import { Component, OnInit, Output, EventEmitter, OnDestroy, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DeviceControllerService, DeviceGroupControllerService, DeviceResourceService, FilterCriteriaReqDTO, ManifestContentDTO, ManifestVersionResourceService, TblActionStatusHistoryResourceService, PackageVersionResourceService, ContentDataMappingResourceService } from 'api-lib';
import { IntercomService, PaginationComponent, UserAuthority } from 'common-lib';
import * as JSONEditor from 'jsoneditor';
import { SelectCommandPopupComponent } from '../../../components/select-command-popup/select-command-popup.component';
import * as Atlas from 'azure-maps-control';
import { UpdateResourceService } from 'api-lib';
import { COMPONENT_STATE } from 'common-lib';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { timer, Subscription } from 'rxjs';

declare let FullscreenControl;

@Component({
  selector: 'lib-view-device-monitor-screen',
  templateUrl: './view-device-monitor-screen.component.html',
  styleUrls: ['./view-device-monitor-screen.component.scss']
})
export class ViewDeviceMonitorScreenComponent implements OnInit, OnDestroy {

  subscription: Subscription;
  timer: any;
  desiredData: any = [];
  showProperties = true;
  devicesForfilter: any;
  deviceCount: any;
  selectedDevicesView: any[];
  dataview = ['operationalStatus', 'activeFaults'];

  constructor(
    private dialog: MatDialog,
    private intercom: IntercomService,
    private manifestResourceService: ManifestVersionResourceService,
    private deviceController: DeviceControllerService,
    private route: ActivatedRoute,
    private router: Router,
    private updatemgmtService: UpdateResourceService,
    private deviceResourceService: DeviceResourceService,
    private deviceGroupControllerService: DeviceGroupControllerService,
    private packageVersionResourceService: PackageVersionResourceService,
    private contentDataMappingResourceService: ContentDataMappingResourceService
  ) {

  }

  @ViewChild('dh') deviceHierarchyComp: any;
  @ViewChild('devActFaults') deviceActiveFaultEl: any;
  showDeviceMessage: boolean = false;
  showDeviceGroupsList: boolean = false;
  showDefaultView: boolean = true;
  map: Atlas.Map;
  mapKey: string;
  mapCenter: any;
  theme: any;
  isLoading = false;
  showFilter: boolean = false;
  showMap: boolean = false;
  showMap1: boolean = false;
  rows = [];
  lng: any = [];
  lat: any = [];
  currentActiveTabIndex: number = 0;
  searchDevice: any; a

  listOptions = {
    sortKeys: ['title', 'faultStatus', 'connectionState'],
    sortLabels: ['Device Name', 'Fault Status', 'Connection State'],
    list: [{}],
    onSelectItem: this.selectSidebarItem.bind(this),
    paginationEnabled: true
  };
  sortOptionChanged: any;
  deviceGroupDevice = false;
  selectedViewDevicesOption: any;

  mainContentOptions = {
    createBtn: false,
    cancleBtn: false,
    refreshBtn: true,
    tabs: ['Status', 'Device Properties', 'Device Manifest'],
    // tabs: ['Status', 'Device Properties', 'Device Manifest', 'Configuration Files', 'Device Hierarchy'],
    onCreateClicked: this.onCreateClicked.bind(this),
    onEditClicked: this.onEditClicked.bind(this),
    afterTabSelected: this.afterTabSelected.bind(this),
    onRefreshBtn: this.refreshContent.bind(this)
  };

  mainContentOptionsForFilter = {
    createBtn: false,
    cancleBtn: false,
    refreshBtn: true,
    tabs: ['Device Filtering'],

  };

  mainContentOptionsForMap = {
    createBtn: false,
    cancleBtn: false,
    refreshBtn: true,
    tabs: ['Location'],

  };


  activeSlide: string;
  tabs: string[] = ['Status', 'Device Properties', 'Device Manifest', 'Configuration Files', 'Device Hierarchy'];

  deviceConfigurationTabs = ['Software Manifest', 'Hardware Components'];
  activeDeviceConfSlide: string;

  keyStatusTabs = ['Application Keys', 'p2PEKeys', 'Closed Loop Keys'];
  activeKeyStatusSlide: string;
  applicationKeysDataSource = [];
  p2PEKeysDataSource = [];
  closedLoopKeysDataSource = [];

  configTablesDataSource = [];

  statusTabs = ['Command History', 'Event History', 'Software Update History', 'Configuration Files Update History', 'Active Fault Codes'];
  activeStatusSlide = '';

  commandSelected: boolean = false;
  searchModel: string;
  filteredContents: any = false;

  selectedDevice;
  selectedDeviceDetails;
  propertiesContainer: any;
  propertiesEditor: any;
  commandList: any = [];
  nonUpdatedJson: any;
  deviceMonitoringListData;

  Breadcrumb;

  // Pagination VARIABLES
  CURR_PAGE = 1;
  PER_PAGE = 5;
  PAGES = 1;

  wbCommands;

  dataSource = [];

  displayedColumns = ['CAMPAIGN NAME AND ID', 'UPDATE STATUS', 'TIMESTAMP', '#'];
  updateItems = [{
    stepName: 'Download accepted',
    status: 'COMMPLETED'
  },
  {
    stepName: 'Package Updated',
    status: 'COMMPLETED'
  },
  {
    stepName: 'Manifest updated',
    status: 'COMMPLETED'
  }
  ];

  public expandedElement: any;

  dtabs = ['Update', 'Configuration Files'];
  activeTab = 'Update';

  dataSoftwareSource = [];
  softwareManifestDataSource = new MatTableDataSource<any>();
  hardwareManifestDataSource = [];

  selectedCustomerSubscription: Subscription;

  softwareColumns = ['CAMPAIGN NAME AND ID', 'UPDATE STATUS', 'TIMESTAMP', '#'];
  updateSoftwareItems = [{
    stepName: 'Download accepted',
    status: 'COMMPLETED'
  },
  {
    stepName: 'Package Updated',
    status: 'COMMPLETED'
  },
  {
    stepName: 'Manifest updated',
    status: 'COMMPLETED'
  }
  ];

  softwareTabs = ['Update', 'Software Details'];
  activeSoftwareTab = 'Update';
  dataSoftwareContent = [];
  disableUpdateBtn = false;
  sortOptions = [
    {
      key: 'Sort by Operational Status',
      value: 'operationalStatus'
    },
    {
      key: 'Sort by Fault Status',
      value: 'faultStatus'
    },
    {
      key: 'Sort by Agency Name',
      value: 'agencyName'
    },
    {
      key: 'Sort by Operator Name',
      value: 'operatorName'
    },
    {
      key: 'Sort by Facility Name',
      value: 'facilityName'
    },
    {
      key: 'Sort by Bus ID',
      value: 'vehicleId'
    },
    {
      key: 'Sort by Device Position',
      value: 'position'
    },
    {
      key: 'Sort by Ascending',
      value: 'title'
    },
    {
      key: 'Sort by Descending',
      value: 'title'
    }
  ];
  viewPermission:string = UserAuthority.DEVICE.VIEW_ALL_DEVICES;
  
  onEditClicked() {

  }

  afterPageSelected(page: any) {
    this.CURR_PAGE = page;
  }

  onCreateClicked() {

  }

  refreshContent() {
    if (!this.activeSlide || this.activeSlide === '' || this.activeSlide === 'Status') {
      console.log("on refresh", this.activeSlide);
      this.selectSidebarItem(this.selectedDevice);
      this.activeSlide = this.tabs[0];
      this.Breadcrumb = this.tabs[0];
      this.activeStatusSlide = '';
    } else if (this.activeSlide === 'Device Properties') {
      console.log("on refresh", this.activeSlide);
      this.selectSidebarItem(this.selectedDevice);
      setTimeout(() => {
        this.initJSONEditor();
      }, 1000);

    } else if (this.activeSlide === 'Device Manifest') {
      console.log("on refresh", this.activeSlide);
      if (this.activeDeviceConfSlide === "Software Manifest") {
        this.selectDeviceConfigurationTab('Software Manifest');
      } else {
        this.selectDeviceConfigurationTab('Hardware Components');
      }


    } else if (this.activeSlide === 'Configuration Files') {
      console.log("on refresh", this.activeSlide);
      this.afterTabSelected(this.activeSlide);

    }
    else (this.activeSlide === 'Device Hirerachy')
    console.log("on refresh", this.activeSlide);
  }

  ngOnInit(): void {
    this.showDeviceMessage = false;
    this.showDeviceGroupsList = false;
    this.commandSelected = false;
    this.showDefaultView = true;
    this.deviceGroupDevice = false;

    this.selectedDevice = this.intercom.getPersist('selectedDevice');
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(customer => {
      let sc: FilterCriteriaReqDTO = { filterCriteria: "{\"customer_id\":" + customer.customerId + "}" };
      this.deviceController.getDeviceDetailsBySearchUsingPOST(sc, 0, 2000).subscribe(resp => {
        console.log('response for device based on status', resp);
        let devices = resp.content;
        var ordering = {}, // map for efficient lookup of sortIndex
          sortOrder = ['Out of Service', 'Degraded', 'None'];
        for (var i = 0; i < sortOrder.length; i++)
          ordering[sortOrder[i]] = i;
        devices.sort(function (a: any, b: any) {
          return (ordering[a.faultStatus] - ordering[b.faultStatus]) || a.connectionState.localeCompare(b.connectionState);
        });
        this.deviceMonitoringListData = PaginationComponent.processPages(devices, this.PAGES, this.PER_PAGE);
        this.listOptions = {
          ...this.listOptions,
          list: resp.content
        };

        if (this.deviceMonitoringListData !== undefined && this.deviceMonitoringListData.length > 0) {
          console.log("fail in loading", this.selectedDevice);
          if (this.intercom.getPersist('selectedDevice')) {
            this.intercom.setPersist('selectedDevice', this.intercom.getPersist('selectedDevice'));
          }
          // if (this.deviceGroupDevice === false) {
          //   this.selectSidebarItem(this.deviceMonitoringListData[0][0]);
          // }
          // this.intercom.setPersist('selectedDevice', this.deviceMonitoringListData[0][0]);
          // this.selectedDevice = this.deviceMonitoringListData[0][0];
          //this.fetchInfo(this.selectedDevice);
        }
      });
    })
    this.activeSlide = this.tabs[0];
    this.Breadcrumb = this.tabs[0];
    this.intercom.setSelectedModule('device-mgmt');
    this.intercom.setComponentState('lib-customer-selection-dropdown', COMPONENT_STATE.SHOW);

    this.route.queryParams.subscribe(queryParams => {

      if (queryParams && queryParams.deviceId !== undefined && queryParams.deviceId !== null) {
        this.deviceGroupDevice = true;
        this.selectSidebarItem(queryParams);
      }

      if (queryParams && queryParams.deviceStatus && queryParams.custId && queryParams.deviceTypeId && queryParams.type) {
        let deviceStatus = queryParams.deviceStatus;
        let type = queryParams.type;
        let customerId = queryParams.custId;
        let deviceTypeId = queryParams.deviceTypeId;
        console.log('parsed params', deviceStatus, customerId, deviceTypeId);
        let searchCriteria: FilterCriteriaReqDTO;
        if (type === 'fault_status') {
          searchCriteria = {
            filterCriteria: "{\"$and\":[{\"customer_id\":" + customerId + "},{\"device_type_id\":" + deviceTypeId + "},{\"is_deleted\":\"false\"},{\"$not\":[{\"" + type + "\":\"" + deviceStatus + "\"}]}]}"
          }
        } else {
          searchCriteria = {
            filterCriteria: "{\"$and\":[{\"customer_id\":" + customerId + "},{\"device_type_id\":" + deviceTypeId + "},{\"is_deleted\":\"false\"},{\"" + type + "\":\"" + deviceStatus + "\"}]}"
          }
        }
        console.log('search criteria ', searchCriteria);
        this.deviceController.getDeviceDetailsBySearchUsingPOST(searchCriteria, 0, 1000).subscribe(resp => {
          console.log('response for device based on status', resp);
          this.deviceMonitoringListData = PaginationComponent.processPages(resp.content, this.PAGES, this.PER_PAGE);
          this.listOptions = {
            ...this.listOptions,
            list: resp.content
          };

          if (this.deviceMonitoringListData !== undefined && this.deviceMonitoringListData.length > 0) {
            console.log("fail in loading", this.selectedDevice)

            this.selectSidebarItem(this.deviceMonitoringListData[0]);
            this.intercom.setPersist('selectedDevice', this.deviceMonitoringListData[0]);
            this.selectedDevice = this.deviceMonitoringListData[0];
            //this.fetchInfo(this.selectedDevice);
          }
        });
      } else {
        // this.deviceController.getDeviceListUsingGET(0, 5000).subscribe((resp: any) => {
        //   console.log('get all devices response', resp);
        //   this.devices = resp;
        //   this.deviceMonitoringListData = PaginationComponent.processPages(resp, this.PAGES, this.PER_PAGE);
        //   this.listOptions = {
        //     ...this.listOptions,
        //     list: resp
        //   };

        //   if (this.deviceMonitoringListData !== undefined && this.deviceMonitoringListData.length>0) {
        //                   console.log("fail in loading",this.selectedDevice)

        //     this.selectSidebarItem(this.deviceMonitoringListData[0]);
        //     this.intercom.setPersist('selectedDevice', this.deviceMonitoringListData[0]);
        //     this.selectedDevice = this.deviceMonitoringListData[0];
        //     //this.fetchInfo(this.selectedDevice);
        //   }
        // });
      }
    });
    if (this.selectedDevice.deviceId) {
      console.log("success in loading", this.selectedDevice, Object.keys(this.selectedDevice))

      // this.fetchInfo(this.selectedDevice);
    }
    //Starting timer for 30 secs
    this.timer = timer(1, 30000);
    this.subscription = this.timer.subscribe(() => {
      if (this.selectedDevice != undefined && this.selectedDevice.deviceId) {
        //this.map.sources.clear();
        this.deviceController.getDeviceByIdUsingGET(this.selectedDevice.deviceId)
          .subscribe((resp) => {
            this.intercom.setPersist('selectedDevice', resp)
            this.selectedDeviceDetails = resp;
            // let  locs = [
            // {
            //   latitude:-1.17583,
            //   longitude:131.66860
            // },
            // {
            //   latitude:37.02966,
            //   longitude:65.86078

            // }
            // ,{
            //   latitude:21.61310,
            //   longitude:39.21475
            // }
            // ]
            // let index = Math.floor(Math.random() * (3 - 1 + 1) + 1)
            // this.selectedDeviceDetails.latitude = locs[index-1].latitude;
            // this.selectedDeviceDetails.longitude = locs[index-1].longitude;
            //this.fetchInfo(this.selectedDevice);
            this.showMap1 = true;
            this.loadMap();
            // setTimeout(()=>{
            //   this.showMap1 = true;
            //   setTimeout(() => {
            //     this.loadMap();
            //   }, 20);
            // },10)

          });
      }
    });
  }

  // method overridding
  selectSidebarItem(device) {
    window.scroll({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
    if (device.deviceId) {
      this.deviceController.getDeviceByIdUsingGET(device.deviceId)
        .subscribe((resp) => {
          this.intercom.setPersist('selectedDevice', resp)
          this.selectedDevice = resp;
          this.fetchInfo(this.selectedDevice);
          this.showMap1 = false;
          setTimeout(() => {
            this.showMap1 = true;
            setTimeout(() => {
              this.loadMap();
            }, 300);
          }, 100)
          if (this.deviceActiveFaultEl != undefined) {
            this.deviceActiveFaultEl.getActiveFaults(this.selectedDevice.deviceId);
          }
          if (this.deviceHierarchyComp != undefined) {
            this.deviceHierarchyComp.fetchInfo(this.selectedDevice);
          }
        });
    } else {
      console.log("1>>>>>>>>>>>>>>", this.selectedDevice, device)
      this.selectedDevice = device[0];
      this.intercom.setPersist('selectedDevice', this.selectedDevice);
      this.fetchInfo(this.selectedDevice);
    }
  }

  fetchInfo(device) {
    console.log("Device: ", device);
    this.deviceController.getDeviceByIdUsingGET(device.deviceId).subscribe(resp => {
      this.selectedDeviceDetails = resp;
      console.log('selectedDeviceDetails', this.selectedDeviceDetails);
      this.commandList = [
        {
          subTitle: 'Fault Status:',
          title: this.selectedDeviceDetails.faultStatus,
          createdOn: this.selectedDeviceDetails.faultStatusAt,
          link: 'assets/img/Password_check_Icon.svg',
          eventname: 'ActiveFaultHistory'
        },
        {
          subTitle: 'Latest Event:',
          title: 'Event Code Hardware ID',
          createdOn: new Date().toDateString(),
          link: 'assets/img/Password_check_Icon.svg',
          eventname: 'EventHistory'
        },
        {
          subTitle: 'Device Groups:',
          title: 'View Groups',
          createdOn: new Date().toDateString(),
          link: 'assets/img/Password_check_Icon.svg',
          eventname: 'DeviceGroupList'
        },
        {
          subTitle: 'Latest Command:',
          title: 'Command Code',
          createdOn: new Date().toDateString(),
          link: 'assets/img/Password_check_Icon.svg',
          eventname: 'CommandHistory'
        },
        {
          subTitle: 'Software Update Status:',
          title: 'View Updates',
          createdOn: new Date().toDateString(),
          link: 'assets/img/Password_check_Icon.svg',
          eventname: 'SoftwareUpdateHistory'
        },
        {
          subTitle: 'Configuration Files Update Status:',
          title: 'View Updates',
          createdOn: new Date().toDateString(),
          link: 'assets/img/Password_check_Icon.svg',
          eventname: 'ConfigurationTableUpdateHistory'
        }
      ];
    });

    this.updateDevicePropertiesJson();
  }
  updateDevicePropertiesJson() {
    this.desiredData = [];
    this.deviceController.getAllDeviceTwinReportedPropertiesUsingGET(this.selectedDevice.deviceId).subscribe((reportedData: any) => {
      this.nonUpdatedJson = reportedData.content.filter((item) => {
        return item.propertyName.toLowerCase() !== 'keystatus'
      });
      this.desiredData = [];
      this.nonUpdatedJson.forEach(element => {
        this.showProperties = false;
        this.deviceController.getDeviceByIdAndPropertyNameUsingGET(this.selectedDevice.deviceId, element?.propertyName).subscribe(data => {
          this.desiredData.push({ propertyName: data['propertyName'], value: data['value'] });
        }, error=>{
          this.desiredData.push(element)
        })
        setTimeout(() => {
          this.showProperties = true;
        }, 1500);
      });
      console.log('Not able to get reported properties');
    });
  }
  deviceCardClick(item) {
    console.log('device card clicked', item);
    this.activeStatusSlide = null;
    if (item && item.eventname === 'DeviceGroupList') {
      this.deviceGroupList();
    }
    if (item && item.eventname === 'ShowDeviceMessages') {
      this.showDeviceMessage = true;
      this.showDeviceGroupsList = false;
      this.commandSelected = false;
      this.showDefaultView = false;
    }
    if (item && item.eventname === 'CommandHistory') {
      this.activeStatusSlide = 'Command History';
      this.showDeviceMessage = false;
      this.showDeviceGroupsList = false;
      this.commandSelected = true;
      this.showDefaultView = false;
      this.currentActiveTabIndex = 0;
    }
    if (item && item.eventname === 'EventHistory') {
      this.activeStatusSlide = 'Event History';
      this.showDeviceMessage = false;
      this.showDeviceGroupsList = false;
      this.commandSelected = true;
      this.showDefaultView = false;
      this.currentActiveTabIndex = 1;
      setTimeout(() => {
        this.selectedTab("Event History");
      }, 200);

    }
    if (item && item.eventname === 'ActiveFaultHistory') {
      this.activeStatusSlide = 'Active Fault Codes';
      this.showDeviceMessage = false;
      this.showDeviceGroupsList = false;
      this.commandSelected = true;
      this.showDefaultView = false;
      this.currentActiveTabIndex = 4;
      setTimeout(() => {
        this.selectedTab("Active Fault Codes");
      }, 200);
    }
    if (item && item.eventname === 'SoftwareUpdateHistory') {
      this.activeStatusSlide = 'Software Update History';
      console.log('active slide', this.activeStatusSlide);
      this.showDeviceMessage = false;
      this.showDeviceGroupsList = false;
      this.showDefaultView = false;
      this.commandSelected = true;
      this.currentActiveTabIndex = 2;
      setTimeout(() => {
        this.selectedTab("Software Update History");
      }, 200);
    }
    if (item && item.eventname === 'ConfigurationTableUpdateHistory') {
      this.activeStatusSlide = 'Configuration Files Update History';
      this.showDeviceMessage = false;
      this.showDeviceGroupsList = false;
      this.commandSelected = true;
      this.showDefaultView = false;
      this.currentActiveTabIndex = 3;
      setTimeout(() => {
        this.selectedTab("Configuration Files Update History");
      }, 200);
    }
  }

  deviceMessages() {
    console.log('device messages clicked');
    this.showDeviceMessage = true;
    this.commandSelected = false;
    this.showDeviceGroupsList = false;
    this.showDefaultView = false;
  }

  deviceGroupList() {
    console.log('devicegroup list clicked');
    this.showDeviceGroupsList = true;
    this.showDeviceMessage = false;
    this.commandSelected = false;
    this.showDefaultView = false;
  }

  onJSONSaved(newJson) {
    this.updateDesiredProperties(newJson);
  }

  createBreadcrumb(Breadcrumb, activeStatusSlide) {
    if (activeStatusSlide) {
      return `Device Monitoring > ${Breadcrumb} > ${activeStatusSlide}`;
    }
    return `Device Monitoring > ${Breadcrumb}`;
  }

  afterTabSelected(tab: string) {
    console.log("tab selected", tab)
    this.activeStatusSlide = null;
    this.activeSlide = tab;
    this.Breadcrumb = tab;
    if (tab === "Status") {
      this.showDeviceGroupsList = false;
      this.showDeviceMessage = false;
      this.commandSelected = false;
      this.showDefaultView = true;

      setTimeout(() => {
        this.loadMap();
      }, 200);
    }
    if ('Device Properties' === this.activeSlide) {
      this.activeStatusSlide = null;
      setTimeout(() => {
        this.initJSONEditor();
      }, 1000);
    }
    if ('Configuration Files' === this.activeSlide) {
      this.configTablesDataSource = [];
      const l = [];
      this.deviceResourceService.getAllCurrentDeviceConfigUsingGET(this.selectedDevice.deviceId, 'CONFIG', 0, 1000).subscribe(resp => {
        console.log('device config tables', resp);
        if (resp.content && resp.content.length > 0) {
          let data = resp.content;
          data.forEach(el => {
            const x = {
              'CONFIGURATION FILE NAME': el.title,
              'VERSION NUMBER': el.version
            };
            l.push(x);
          });
        } else {
          const x = {
            'CONFIGURATION FILE NAME': '',
            'VERSION NUMBER': ''
          };
          l.push(x);
        }
        this.configTablesDataSource = l;
      }, error => {
        const x = {
          'CONFIGURATION FILE NAME': '',
          'VERSION NUMBER': ''
        };
        l.push(x);
        this.configTablesDataSource = l;
      });
    }
  }

  softwareRowClicked(row) {
    const rowData = row.element.data[row.index];
    console.log(rowData);
    //filter_criteria: JSON.stringify({$and:[{content_type:"SOFTWARE"},{title:"TestSWPackageCE"},{version:"3.13.22-b41_master_ny"}]})
    let filterCriteria = {
      filter_criteria: JSON.stringify({ $and: [{ content_type: "SOFTWARE" },{ version: rowData.version }] })
    }
    this.packageVersionResourceService.getPackageVersionBySearchCriteriaUsingPOST(filterCriteria as any).subscribe(packageVersionData => {
      if (packageVersionData.content.length > 0) {
        this.contentDataMappingResourceService.getAllContentVersionByPackageVersionIdUsingGET(packageVersionData.content[0].packageVersionId).subscribe(data => {
          let dataContent = []
          if (data.content.length === 0) {
            dataContent = [{ "COMPONENT FILE NAME": "DATA UNAVAILABLE", "VERSION NUMBER": "DATA UNAVAILABLE" }]
          } else {
            dataContent = data.content.map(d => { return { "COMPONENT FILE NAME": d.fileName, "VERSION NUMBER": d.version, } })
          }
          this.softwareManifestDataSource.data[row.index] = { ...this.softwareManifestDataSource.data[row.index], children: dataContent };
          this.softwareManifestDataSource.data = [...this.softwareManifestDataSource.data]; // did intentonally to update the view
          console.log("Changed: ", this.softwareManifestDataSource.data);
        })
      } else {
        const dataContent = [{ "COMPONENT FILE NAME": "DATA UNAVAILABLE", "VERSION NUMBER": "DATA UNAVAILABLE" }]
        this.softwareManifestDataSource.data[row.index] = { ...this.softwareManifestDataSource.data[row.index], children: dataContent };
        this.softwareManifestDataSource.data = [...this.softwareManifestDataSource.data];
      }
    });

  }

  selectKeyStatusTab(text: string) {
    this.activeKeyStatusSlide = text;
    let keyStatusElement;
    console.log('Tab selected ', this.activeKeyStatusSlide);
    console.log(this.nonUpdatedJson);
    if (this.nonUpdatedJson && !this.nonUpdatedJson.error) {
      this.nonUpdatedJson.forEach(element => {
        if (element['propertyName'] === 'keyStatus') {
          keyStatusElement = element;
          console.log('Key Status Values 1', element.value['applicationKeys']);
          console.log('Key Status Values 2', element.value['p2PEKeys']);
          console.log('Key Status Values 3', element.value['closedLoopKeys']);
        }
      });
    } else {
      // Initialize default values in case of not defined for the device
      let obj = { propertyName: 'keyStatus', value: { applicationKeys: [], p2PEKeys: [], closedLoopKeys: [] } }
      const val = [{ 'KEY ID': '', 'KEY VERSION': '', 'KEY STATE': '', 'KEY CHECK VALUE': '', 'ERROR MESSAGE': '' }];
      obj.value['applicationKeys'] = val;
      obj.value['p2PEKeys'] = val;
      obj.value['closedLoopKeys'] = val;
      keyStatusElement = obj;
    }
    if (text === this.keyStatusTabs[0]) {
      console.log('application tab');
      this.applicationKeysDataSource = [];
      let data = keyStatusElement.value['applicationKeys']
      this.applicationKeysDataSource = [];
      const arrValues = [];
      data.forEach(ele => {
        const x = {
          'KEY ID': ele['keyID'],
          'KEY VERSION': ele['keyVersion'],
          'KEY STATE': ele['keyState'],
          'KEY CHECK VALUE': ele['keyCheckValue'],
          'ERROR MESSAGE': ele['errorMessage'],
        };
        arrValues.push(x);
      });
      this.applicationKeysDataSource = arrValues;
      console.log('Processed data ', this.applicationKeysDataSource);
    }
    if (text === this.keyStatusTabs[1]) {
      console.log('p2PEKeys tab');
      let data = keyStatusElement.value['p2PEKeys']
      this.p2PEKeysDataSource = [];
      const arrValues = [];
      data.forEach(ele => {
        const x = {
          'KEY ID': ele['keyID'],
          'KEY VERSION': ele['keyVersion'],
          'KEY STATE': ele['keyState'],
          'KEY CHECK VALUE': ele['keyCheckValue'],
          'ERROR MESSAGE': ele['errorMessage'],
        };
        arrValues.push(x);
      });
      this.p2PEKeysDataSource = arrValues;
      console.log('Processed data ', this.p2PEKeysDataSource);
    }
    if (text === this.keyStatusTabs[2]) {
      console.log('third tab');
      let data = keyStatusElement.value['closedLoopKeys']
      this.closedLoopKeysDataSource = [];
      const arrValues = [];
      data.forEach(ele => {
        const x = {
          'KEY ID': ele['keyID'],
          'KEY VERSION': ele['keyVersion'],
          'KEY STATE': ele['keyState'],
          'KEY CHECK VALUE': ele['keyCheckValue'],
          'ERROR MESSAGE': ele['errorMessage'],
        };
        arrValues.push(x);
      });
      this.closedLoopKeysDataSource = arrValues;
      console.log('Processed data ', this.closedLoopKeysDataSource);
    }
  }

  selectDeviceConfigurationTab(text: string) {
    this.activeDeviceConfSlide = text;
    if (text === this.deviceConfigurationTabs[0]) {
      // this.manifestResourceService.getContentVersionBySearchCriteriaUsingGET1('Bus_Validator', 'SOFTWARE')
      //   .subscribe((data: any) => {
      console.log('invoking software current configurations');
      const l = [];
      this.deviceResourceService.getAllCurrentDeviceConfigUsingGET(this.selectedDevice.deviceId, 'SOFTWARE', 0, 1000).subscribe(resp => {
        console.log("DA: ", resp);
        this.softwareManifestDataSource.data = resp.content;

        if (resp.content && resp.content.length > 0) {
          resp.content.forEach(d => {
            const x = {
              'SOFTWARE MANIFEST FILENAME': d.title,
              'VERSION NUMBER': d.version,
              'DEVICE TYPE': d.type,
              'REVISION NUMBER': d.version,
              children: [
                { "COMPONENT FILE NAME": "", "VERSION NUMBER": "", }
              ],
              data: resp.content,
            };
            l.push(x);
          });
        } else {
          const x = {
            'SOFTWARE MANIFEST FILENAME': '',
            'VERSION NUMBER': '',
            'DEVICE TYPE': '',
            'REVISION NUMBER': '',
            children: [
              { "COMPONENT FILE NAME": "", "VERSION NUMBER": "", }
            ],
            data: resp.content,
          };
          l.push(x);
        }
        this.softwareManifestDataSource.data = l;
        console.log('Processed data ', this.softwareManifestDataSource.data);
      }, error => {
        const x = {
          'SOFTWARE MANIFEST FILENAME': '',
          'VERSION NUMBER': '',
          'DEVICE TYPE': '',
          'REVISION NUMBER': '',
          children: [
            { "COMPONENT FILE NAME": "", "VERSION NUMBER": "", }
          ],
          data: undefined,
        };
        l.push(x);
        this.softwareManifestDataSource.data = l;
      });
    }
    if (text === this.deviceConfigurationTabs[1]) {
      this.deviceController.getAllHardwareComponentsByDeviceIdUsingGET(this.selectedDevice.deviceId)
        .subscribe((data: any) => {
          this.hardwareManifestDataSource = data.content.map(d => {
            return {
              'HARDWARE MANIFEST FILENAME': d.description,
              'Hardware Id': d.hardwareId,
              Version: d.version,
              Serial: d.serial,
              'Hardware Position': d.hardwarePosition,
            }
          })
          console.log(this.hardwareManifestDataSource);
        });
    }
  }

  updateRowClicked(row) {
    const rowData = row.element.data.content[row.index];
    console.log(rowData, row);
    this.manifestResourceService.getAllContentVersionByManifestVersionIdUsingGET(rowData.manifestId).subscribe(data => {
      const z = data.content;
      const dataContent = {
        Update: rowData.statusHistory.map((z: any) => {
          return { stepName: z['update_status'], status: 'COMPLETED', statusOn: z['status_on'] };
        }),
        'Software Details': z.map((d: any) => ({ stepName: d.fileName, status: 'COMPLETED', statusOn: d.fileName }))
      };
      this.dataSoftwareSource[row.index] = { ...this.dataSoftwareSource[row.index], children: dataContent };
      this.dataSoftwareSource = [...this.dataSoftwareSource]; // did intentonally to update the view
      console.log("Changed: ", this.dataSoftwareSource);
    })
  }

  selectedTab(tab: string) {
    this.activeStatusSlide = tab;
    if (tab === this.statusTabs[2]) {
      this.currentActiveTabIndex = 2;
      this.updatemgmtService.getAllCampaignUsingGET(this.selectedDevice.deviceId, 'SOFTWARE').subscribe(
        (data) => {
          const da = data.content.map(d => {
            return {
              'CAMPAIGN NAME AND ID': `${d.campaignTitle} ${d.campaignId}`,
              'UPDATE STATUS': `${d.status}`,
              TIMESTAMP: d.statusHistory.filter(a => a['update_status'] === d.status).map(a => a['status_on'])[0],
              children: {
                Update: [],
                'Software Details': [],
              },
              data
            };
          });
          this.currentActiveTabIndex = 2;
          this.dataSoftwareContent = da;
          this.dataSoftwareSource = da;
          this.PER_PAGE = data.size;
          this.PAGES = data.totalPages;
        },
        (err) => {
          this.dataSoftwareContent = [];
          this.dataSoftwareSource = [];
          console.log('ERRL ', err);
        }
      );
    }
    if (tab === this.statusTabs[3]) {
      this.currentActiveTabIndex = 3;
      this.updatemgmtService.getAllCampaignUsingGET(this.selectedDevice.deviceId, 'CONFIG').subscribe(
        (data) => {
          const da = data.content.map(d => {
            return {
              'CAMPAIGN NAME AND ID': `${d.campaignTitle} ${d.campaignId}`,
              'UPDATE STATUS': `${d.status}`,
              TIMESTAMP: d.statusHistory.filter(a => a['update_status'] === d.status).map(a => a['status_on'])[0],
              children: {
                Update: [],
                'Software Details': [],
              },
              data
            };
          });
          this.currentActiveTabIndex = 2;
          this.dataSoftwareContent = da;
          this.dataSoftwareSource = da;
          this.PER_PAGE = data.size;
          this.PAGES = data.totalPages;
        },
        (err) => {
          this.dataSoftwareContent = [];
          this.dataSoftwareSource = [];
          console.log('ERRL ', err);
        }
      );
    }
  }

  generateDataforJsonEditor(data: any) {
    if (Array.isArray(data) && data.length > 0) {
      const resultingJson = {};
      data.forEach(element => {
        resultingJson[element.propertyName] = {};
        resultingJson[element.propertyName].reported = element.value;
        resultingJson[element.propertyName].desired = element.value;
      });
      return resultingJson;
    }
    return {};
  }

  updateDesiredProperties(updatedPropsJson = null) {
    if (updatedPropsJson != null) {
      const updatedProps = []
      this.disableUpdateBtn = true;
      updatedPropsJson.forEach(o => {
        this.deviceController.updateDeviceTwinPropertiesUsingPOST({ propertyName: o.propertyName, value: o.value }, this.selectedDevice.deviceId, o.propertyName)
          .subscribe((x) => {
            updatedProps.push(o.propertyName);
            // this.deviceController.updateDeviceByDeviceIdAndPropertyNameUsingPUT({ value: o.value }, this.selectedDevice.deviceId, o.propertyName)
            //   .subscribe((x) => {
            //     if (o.propertyName === updatedPropsJson[updatedPropsJson.length - 1].propertyName) {
            //       this.intercom.showToaster('Updated properties', updatedProps.join(', '), 'INFO');
            //       this.updateDevicePropertiesJson();
            //     }
            //     this.disableUpdateBtn = false;
            //   })
            if (o.propertyName === updatedPropsJson[updatedPropsJson.length - 1].propertyName) {
              this.intercom.showToaster('Updated properties', updatedProps.join(', '), 'INFO');
              this.updateDevicePropertiesJson();
            }

            this.disableUpdateBtn = false;
          });
      });
      setTimeout(() => {
        this.updateDevicePropertiesJson();
      }, 5000);
    }
  }

  onPrevClick() {
    console.log('prev clicked');
    this.showDeviceGroupsList = false;
    this.showDeviceMessage = false;
    this.showDefaultView = true;
    this.commandSelected = false;
    setTimeout(() => {
      this.loadMap();
    }, 500);
  }

  updateDeviceList({ search, value }) {
    this.searchModel = search;
    if (this.searchModel === '') {
      this.filteredContents = this.commandList;
    } else {
      this.filteredContents = value;
    }
  }

  initJSONEditor() {
    this.propertiesContainer = document.getElementById('reported-properties');
    // const desiredContainer = document.getElementById('desired-properties');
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
    // const desiredEditor = new JSONEditor(desiredContainer, options);
    // set json
    // desiredEditor.set(initialJson)
    // get json
    // const latestdesired = desiredEditor.get();
  }

  viewHistory(element: any) {
    this.commandSelected = element;
    this.showDeviceGroupsList = false;
    this.showDeviceMessage = false;
    // this.commandSelected = true;
    this.showDefaultView = false;
  }

  sendCommand() {
    const dialogRef = this.dialog.open(SelectCommandPopupComponent);
    dialogRef.afterClosed().subscribe(d => {
      console.log('S: ', d);
      if (d !== null) {
        // const params = {
        //   deviceTypeId: 'number',
        //   filterCriteria: Array<'FilterCriteria'>,
        //   param: Array<'ParamValues'>,
        //   version: 'string',
        // };
        // this.commandExecutionService.executeCommandUsingPOST({}).subscribe(s => {
        //     console.log('AS: ', s);
        //   });
      }
    });
  }

  onResized(event) {
    this.map.resize();
  }

  loadMap() {
    this.map = new Atlas.Map('geoFenceMap', {
      center: [11.267991, 44.514372],
      zoom: 15,
      language: 'en-US',
      view: 'Auto',
      keyboardInteraction: true,
      showFeedbackLink: false,
      autoResize: true,
      authOptions: {
        authType: Atlas.AuthenticationType.subscriptionKey,
        subscriptionKey: 'c_qbw-6pnKIOqGoFKhRFeZcLXVRa0j9Ka-ocrxeMz2M'
      }
    });

    this.map.events.add('load', () => {
      this.map.imageSprite.add('green-vehicle-icon', 'assets/img/icon/connectedvehicle.svg');
      this.map.imageSprite.add('red-vehicle-icon', 'assets/img/icon/notinoperationvehicle.svg');
      this.map.imageSprite.add('orange-vehicle-icon', 'assets/img/icon/faultyvehicle.svg');
      this.map.imageSprite.add('grey-vehicle-icon', 'assets/img/icon/disconnectedvehicle.svg');

      setTimeout(() => {
        let vaControls = this.map.controls.getControls();
        this.map.controls.remove(vaControls);
        setTimeout(() => {
          this.map.controls.add(new Atlas.control.ZoomControl(), {
            position: Atlas.ControlPosition.BottomLeft
          });
          this.map.controls.add(new FullscreenControl({
            style: 'auto'
          }), {
            position: Atlas.ControlPosition.BottomLeft
          });
        }, 50)
      }, 50);
      // Construct a zoom control and add it to the map.
      // this.map.controls.add(new Atlas.control.ZoomControl(), {
      //   position: Atlas.ControlPosition.BottomLeft
      // });

      // this.map.controls.add(new FullscreenControl({
      //   style: 'auto'
      // }), {
      //   position: Atlas.ControlPosition.BottomLeft
      // });
      this.rows = [{
        ...this.selectedDeviceDetails
      }];
      this.removeMapLayers();
      this.addMarker();
    });
  }

  addMarker() {
    this.lng = [];
    this.lat = [];
    const popupTemplate = '<div class="customInfobox" style="padding: 10px"><div class="name">Device ID: {id}</div> Status: {description}</div>';
    /*Create a data source and add it to the map*/
    const dataSource = new Atlas.source.DataSource(null, {
      cluster: true,
      // The radius in pixels to cluster points together.
      clusterRadius: 50,
    });
    this.map.sources.add(dataSource);
    this.rows.forEach(device => {
      if (device.latitude !== null && device.longitude !== null) {
        const longitude = device.longitude;
        const latitude = device.latitude;

        this.lng.push(longitude);
        this.lat.push(latitude);

        let iconName = '';
        let status = '';
        // if(f>no>nc>healty)
        if (device.faultStatus != 'None') {
          iconName = 'orange-vehicle-icon';
          status = 'Faulty';
        } else if (device.operationalStatus != 'In Operation') {
          iconName = 'red-vehicle-icon';
          status = 'Not In Operation';
        } else if (device.connectionState != 'Connected') {
          iconName = 'grey-vehicle-icon';
          status = 'Disconnected';
        } else {
          iconName = 'green-vehicle-icon';
          status = 'Healthy';
        }
        const point = new Atlas.Shape(new Atlas.data.Feature(new Atlas.data.Point([longitude, latitude]), {
          id: device.deviceId,
          icon: iconName,
          description: status
        }));

        // Add the symbol to the dataSource
        dataSource.add([point]);
      }
    });

    let clusterColor = '#23036A';
    if (this.theme === 'old') {
      clusterColor = '#3F51B5';
    }

    const symbolLayer = new Atlas.layer.SymbolLayer(dataSource, 'icon-marker', {
      iconOptions: {
        image: ['get', 'icon'],
        // rotation: vehicle.heading,
        anchor: 'center',
        ignorePlacement: true,
        // For smoother animation, allow symbol to overlap all other symbols on the map.
        allowOverlap: true,
        size: 1
      },
      textOptions: {
        // For smoother animation, ignore the placement of the text. This skips the label collision calculations.
        ignorePlacement: true,

        // For smoother animation, allow text to overlap all other symbols on the map.
        allowOverlap: true
      },
      fadeDuration: 0,
      filter: ['!', ['has', 'point_count']] // Filter out clustered points from this layer.
    });

    // Add a layer for rendering point data as symbols.
    this.map.layers.add([
      // Create a symbol layer to render the count of locations in a cluster.
      new Atlas.layer.SymbolLayer(dataSource, 'symbol-layer', {
        iconOptions: {
          image: 'none' // Hide the icon image.
        },
        textOptions: {
          textField: ['get', 'point_count_abbreviated'],
          offset: [0, 0.4],
          color: 'white'
        }
      }),
      symbolLayer
    ]);

    const popup = new Atlas.Popup({
      pixelOffset: [0, -18],
      fillColor: '#172A3F',
      closeButton: false
    });

    const map2 = this.map;

    // Add a hover event to the symbol layer.
    this.map.events.add('mouseover', symbolLayer, function (e: any) {
      // Make sure that the point exists.
      if (e.shapes && e.shapes.length > 0) {
        let content, coordinate;
        const properties = e.shapes[0].getProperties();
        content = popupTemplate.replace(/{id}/g, properties.id).replace(/{description}/g, properties.description);
        coordinate = e.shapes[0].getCoordinates();

        popup.setOptions({
          // Update the content of the popup.
          content,

          // Update the popup's position with the symbol's coordinate.
          position: coordinate

        });
        // Open the popup.
        popup.open(map2);
      }
    });

    this.map.events.add('mouseleave', symbolLayer, function () {
      popup.close();
    });
    if (this.lng[0] !== undefined && this.lat[0] !== undefined) {
      this.map.setCamera({
        center: [this.lng[0], this.lat[0]],
        zoom: 10,
        duration: 200,
        type: 'fly'
      });
    }
  }

  removeMapLayers() {
    if (this.map.layers.getLayerById('icon-marker')) {
      this.map.layers.remove('icon-marker');
    }
    if (this.map.layers.getLayerById('symbol-layer')) {
      this.map.layers.remove('symbol-layer');
    }
  }

  mapClickedEvent(event) {
    console.log("map clicked event in dm", event);
    this.showMap = event;
    if (this.showMap === true) {
      if (this.subscription) {
        this.subscription.unsubscribe()
      }
    } else {
      if (this.subscription) {
        this.subscription = this.timer.subscribe(() => {
          if (this.selectedDevice != undefined && this.selectedDevice.deviceId) {
            //this.map.sources.clear();
            this.deviceController.getDeviceByIdUsingGET(this.selectedDevice.deviceId)
              .subscribe((resp) => {
                this.intercom.setPersist('selectedDevice', resp)
                this.selectedDeviceDetails = resp;
                // let  locs = [
                // {
                //   latitude:-1.17583,
                //   longitude:131.66860
                // },
                // {
                //   latitude:37.02966,
                //   longitude:65.86078

                // }
                // ,{
                //   latitude:21.61310,
                //   longitude:39.21475
                // }
                // ]
                // let index = Math.floor(Math.random() * (3 - 1 + 1) + 1)
                // this.selectedDeviceDetails.latitude = locs[index-1].latitude;
                // this.selectedDeviceDetails.longitude = locs[index-1].longitude;
                //this.fetchInfo(this.selectedDevice);
                this.showMap1 = true;
                this.loadMap();
                // setTimeout(()=>{
                //   this.showMap1 = true;
                //   setTimeout(() => {
                //     this.loadMap();
                //   }, 20);
                // },10)

              });
          }
        });
      }
    }
    setTimeout(() => {
      this.loadMap();
    }, 200);
    if (event) {
      this.showFilter = false;
    }
    else {
      if (document.getElementsByClassName('active-filter-btn').length) {
        this.showFilter = true;
      }
    }
  }

  filterClickedEvent(event) {
    this.showFilter = event;
    setTimeout(() => {
      this.loadMap();
    }, 200);
    console.log("filter clicked event in dm", event)
    if (event) {
      this.showMap = false;
    }
  }
  devices: any = [];
  updatedDevicesEvent(event) {
    this.devices = event.map(d => {
      let device = d;
      device.title = d.serialNo
      return device
    });
    this.listOptions = {
      ...this.listOptions,
      list: this.devices
    };

    console.log("devices event in dm", event)
  }
  viewDevicesSelected(event) {
    this.selectedViewDevicesOption = event;
  }
  updatedDevicesFromMap(event) {
    this.devices = event;
    this.listOptions = {
      ...this.listOptions,
      list: this.devices
    };

    console.log("devices event in dm from map", event)
  }
  afterSortClickedFun($event) {
    this.sortOptionChanged = $event
  }

  ngOnDestroy() {
    // Close interval on destroy life cycle event
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
    this.selectedCustomerSubscription.unsubscribe();
  }

  getNeighbouringDevices() {
    let filter: any
    let selectedCustomer = JSON.parse(localStorage.getItem('selectedCustomer'))
    this.deviceController.getDeviceHierarchyByDeviceIdUsingGET(this.selectedDevice.deviceId).subscribe(data => {
      let hierarchyDetails:any = data;
      if(this.selectedDevice.deviceType === "30" && hierarchyDetails.hostDeviceId !== null){
        filter = {
          "filterCriteria": `{\"$and\":[{\"customer_id\":${selectedCustomer?.customerId}},{\"device_type_id\":${parseInt(this.selectedDevice.deviceTypeId)}},{\"host_device_id\":\"${hierarchyDetails.hostDeviceId}\"}]}`
        }
      }else if(this.selectedDevice.deviceType === "27" && hierarchyDetails.arrayName !== null){
        filter = {
          "filterCriteria": `{\"$and\":[{\"customer_id\":${selectedCustomer?.customerId}},{\"device_type_id\":${parseInt(this.selectedDevice.deviceTypeId)}},{\"array_name\":\"${hierarchyDetails.arrayName}\"}]}`
        }
      }else if(this.selectedDevice.deviceType === "47" && hierarchyDetails.vehicleId !== null){
        filter = {
          "filterCriteria": `{\"$and\":[{\"customer_id\":${selectedCustomer?.customerId}},{\"device_type_id\":${parseInt(this.selectedDevice.deviceTypeId)}},{\"vehicle_id\":${hierarchyDetails.vehicleId}}]}`
        }
      }else{
        filter = {
          "filterCriteria": `{\"$and\":[{\"customer_id\":${selectedCustomer?.customerId}},{\"device_type_id\":${parseInt(this.selectedDevice.deviceTypeId)}}]}`
        }
      }
      
      this.deviceController.getDeviceDetailsBySearchUsingPOST(filter, 0, 100).subscribe((x: any) => {
        this.devicesForfilter = x.content.map((y: any) => {
          return { ...y, isChecked: false }
        });
        this.deviceCount = x?.numberOfElements;
        this.selectedDevicesView = [...this.devicesForfilter];
      })
  });
  }

  updateSelectedSearchModelForDevice(deviceName: any) {
    if (deviceName == "") {
      this.selectedDevicesView = [...this.devicesForfilter];
    } else[
      this.selectedDevicesView = this.devicesForfilter.filter(file => file["serialNo"].toLowerCase().indexOf(deviceName.toLowerCase()) >= 0)
    ]
  }
  
  
  afterSortTypeSelected(event) {
    if (event.key === 'Sort by Descending') {
      this.selectedDevicesView = this.selectedDevicesView.sort((a, b) => (a[event.value] < b[event.value]) ? 1 : -1);
    } else if (['operationalStatus', 'faultStatus', 'title'].includes(event.value)) {
      this.selectedDevicesView = this.selectedDevicesView.sort((a, b) => (a[event.value] > b[event.value]) ? 1 : -1);
    } else {
      this.selectedDevicesView = this.selectedDevicesView.sort((a, b) => (a.hierarchy[event.value] > b.hierarchy[event.value]) ? 1 : -1);
    }
  }

  clearSearchText() {  
        this.searchDevice = '';
    
  }


}
