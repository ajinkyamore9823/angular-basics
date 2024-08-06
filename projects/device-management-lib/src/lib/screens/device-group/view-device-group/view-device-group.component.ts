import { Component, OnDestroy, OnInit } from '@angular/core';
import * as Atlas from 'azure-maps-control';
import * as AtlasDrawingTools from 'azure-maps-drawing-tools';
import { MenuService, Page, PaginationComponent, TOASTER_TYPES, UserAuthority } from 'common-lib';
import { IMapEvent, SearchService, WeatherService } from 'ng-azure-maps';
import { CommandExecutionResourceService, DeviceGroupControllerService, DeviceGroupResponseDTO, DeviceTypeControllerService, CommandResourceService } from 'api-lib';
import { SelectionModel } from '@angular/cdk/collections';
import { MatTableDataSource } from '@angular/material/table';
import { IntercomService, PopupComponent } from 'common-lib';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { ExecuteCommandPopupComponent } from '../../../components/execute-command-popup/execute-command-popup.component';
import { COMPONENT_STATE } from 'common-lib';
import { Subscription } from 'rxjs';
import { TranslateService } from '@ngx-translate/core';


declare let FullscreenControl;

@Component({
  selector: 'lib-view-device-group',
  templateUrl: './view-device-group.component.html',
  styleUrls: ['./view-device-group.component.scss']
})
export class ViewDeviceGroupComponent implements OnInit, OnDestroy {
  breadHeight: 0;

  GROUP_DETAILS = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.DASHBOARD.GROUP_DETAILS';
  GROUP_COMMANDS = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.DASHBOARD.GROUP_COMMANDS';
  DEVICE_GROUP_NAME_LABEL = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.DASHBOARD.DEVICE_GROUP_NAME_LABEL';
  DEVICE_COUNT = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.DASHBOARD.DEVICE_COUNT';
  COMMAND_SENT_SUCCESSFULL = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.DASHBOARD.COMMAND_SENT_SUCCESSFULL';
  COMMAND_SENT_MESSAGE = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.DASHBOARD.COMMAND_SENT_MESSAGE';
  COMMAND_FAILED = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.DASHBOARD.COMMAND_FAILED';
  COMMAND_FAILED_MESSAGE = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.DASHBOARD.COMMAND_FAILED_MESSAGE';
  CONNECTED_LABEL ='DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.DASHBOARD.CONNECTED_LABEL';
  OFFLINE_LABEL = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.DASHBOARD.OFFLINE_LABEL';
  IN_OPERATION = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.DASHBOARD.IN_OPERATION';
  NOT_IN_OPERATION = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.DASHBOARD.NOT_IN_OPERATION';
  NONE = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.DASHBOARD.NONE';
  OUT_OF_SERVICE = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.DASHBOARD.OUT_OF_SERVICE';
  DEGRADED = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.DASHBOARD.DEGRADED'


  constructor(
    private dialog: MatDialog,
    private deviceTypeController: DeviceTypeControllerService,
    private intercom: IntercomService,
    private searchService: SearchService,
    private weatherService: WeatherService,
    private commandExceService: CommandExecutionResourceService,
    private deviceGroupControllerService: DeviceGroupControllerService,
    private router: Router,
    private cmdResourceService: CommandResourceService,
    public menuService: MenuService,
    public translateService: TranslateService

  ) {
    Object.assign(this, {
      ...this.single
    });
    this.view = [120, 120];
    this.activeSlide = this.tabs[0];

  }
  activeSlide: string;
  tabs: string[] = [this.GROUP_DETAILS, this.GROUP_COMMANDS];

  listOptions = {
    sortKeys: ['groupName', 'deviceCount'],
    sortLabels: [this.DEVICE_GROUP_NAME_LABEL, this.DEVICE_COUNT],
    list: [{}],
    onSelectItem: this.onSelectItem.bind(this),
    paginationEnabled: true
  };

  mainContentOptions = {
    tabs: [this.GROUP_DETAILS, this.GROUP_COMMANDS],
    onCreateClicked: this.onCreateClicked.bind(this),
    onEditClicked: this.onEditClicked.bind(this),
    afterTabSelected: this.afterTabSelected.bind(this),
    permissions: [UserAuthority.USER.CREATE_USER, UserAuthority.USER.UPDATE_USER],
  };

  private deviceTypeListData: Array<DeviceGroupResponseDTO> | any;
  private deviceTypeList: Array<DeviceGroupResponseDTO> | any = [];
  selectedCustomerSubscription: Subscription;
  searchModel: string;
  filteredDeviceGroupList: any = [];
  deviceGroupList: any = [];
  selectedDeviceGroupId: any;
  selectedDeviceGroup: any;
  graphSummary: any = {};
  devicesList: any = [];
  paginatedDeviceList: any = [];
  selectedDevice: any;
  searchCommand: any;
  selectedCustomer = {};
  content = [];
  filteredDevices: any = [];
  map: Atlas.Map;
  mapKey: string;
  mapCenter: any;
  theme: any;
  isLoading = false;
  page = new Page();
  rows = [];

  // Pagination VARIABLES
  CURR_PAGE = 1;
  PER_PAGE = 5;
  PAGES = 1;

  lastWrapperWidth = 0;
  pageSizeOptions: number[] = [5, 10, 25, 50];
  extraHeight = true;

  filterCriteria = {
    $and: [{
      vehicle_mfr_name: {
        $in: ['Ducati']
      }
    },
    {
      location: {
        long: 0,
        lat: 0,
        radius: 0
      }
    }
    ]
  };


  //drawingManager: AtlasDrawingTools.drawing.DrawingManager;
  lng: any = [];
  lat: any = [];

  view: any[] = [700, 400];

  // options
  gradient = false;
  showLegend = false;
  showLabels = false;
  isDoughnut = false;
  legendPosition = 'below';
  searchDevice: any;

  colorScheme1 = {
    domain: ['#5AAA54', '#555']
  };

  colorScheme2 = {
    domain: ['#5AAA54', '#F77C00', '#DF1E16']
  };

  colorScheme3 = {
    domain: ['#5AAA54', '#A10A28']
  };


  connectedDeviceData: any = [];
  faultyDeviceData: any = [];
  operationalDeviceData: any = [];

  single: any = [{
    name: 'Germany',
    value: 8940000
  },
  {
    name: 'USA',
    value: 5000000
  },
  {
    name: 'France',
    value: 7200000
  },
  {
    name: 'UK',
    value: 6200000
  }
  ];
  dummyDeviceGroup = {
    "id": null,
    "customerId": 0,
    "customerName": "",
    "groupName": "",
    "description": "",
    "createdBy": "",
    "createdOn": "",
    "updatedBy": "",
    "updatedOn": "",
    "totalDeviceCount": 0,
    "countByConnectionState": [
      {
        "connectionState": "Connected",
        "deviceCount": 0
      },
      {
        "connectionState": "Offline",
        "deviceCount": 0
      }
    ],
    "countByOpearationalStatus": [
      {
        "operationalStatus": "In Operation",
        "deviceCount": 0
      }
    ],
    "countByFaultStatus": [
      {
        "faultStatus": "Degraded",
        "deviceCount": 0
      },
      {
        "faultStatus": "Out of Service",
        "deviceCount": 0
      },
      {
        "faultStatus": "None",
        "deviceCount": 0
      }
    ],
    "deviceTypeId": 0,
    "deviceTypeName": "",
    "searchCritera": {
      "customerId": 0,
      "deviceTypeId": 0
    },
    "protocolSupport": 0,
    "otaType": 0
  }

  device: any;
  displayedColumns: string[] = ['command', 'description', 'action', '#'];
  dataSource = new MatTableDataSource<any>([]);
  filteredContents: any = [];


  selection = new SelectionModel<any>(true, []);

  allComplete = false;
  isEdit = true;
  showNewGroup = false;
  showEditGroup = false;
  authorities: any;
  createPermission: string = UserAuthority.DEVICE.CREATE_DEVICE_GROUP;
  editPermission: string = UserAuthority.DEVICE.UPDATE_DEVICE_GROUP;

  filter = {
    connected: false,
    notConnected: false,
    noFaults: false,
    faulty: false,
    inOperation: false,
    notInOperation: false,
    outOfService: false
  }

  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }

  onSelectItem(deviceGroup) {
    this.selectedDeviceGroup = deviceGroup;
    this.intercom.publish('selectedDeviceGroup', deviceGroup);
    // this.intercom.selectedDeviceGroup.next(deviceGroup);
    this.selectDeviceGroup(deviceGroup, 0);
  }

  onCreateClicked() {
    this.router.navigateByUrl('/screens/device-mgmt/new-device-group');
  }

  onEditClicked() {
    if (this.deviceGroupList.length === 0) {
      // Display a message or popup when no roles are available
      this.listOptions.list = [];
      this.selectedDeviceGroup = null;
      const nodevicesPopup = this.dialog.open(PopupComponent, {
        data: {
          title: "DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.NO_GROUPS_TITLE",
          description: "DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.NO_GROUP_DESCRIPTION",
          type:TOASTER_TYPES.WARNING
        },
      });
    } else {
      this.router.navigateByUrl('/screens/device-mgmt/edit-device-group');
    }
  }

  redirectToMonitor(item: any) {
    this.intercom.setPersist('selectedDevice', item);
    this.router.navigateByUrl(`/screens/device-mgmt/view-device-monitoring?deviceId=${item.deviceId}`);
  }

  afterTabSelected(tab: string) {
    this.activeSlide = tab;
    if (tab === this.GROUP_DETAILS) {
      console.log('selected tab and loading map', tab);
      setTimeout(() => {
        this.loadMap();
      }, 500);
    }
  }

  // PAGINATION PROCESS
  processPages(list: any) {
    const newList = [];
    this.PAGES = Math.ceil(list.length / this.PER_PAGE);
    Array.from(Array(this.PAGES).keys()).forEach((d, i) => {
      newList.push(list.slice(this.PER_PAGE * i, this.PER_PAGE * (i + 1)));
    });
    return newList;
  }

  onSelect(data): void {
    console.log('Item clicked', JSON.parse(JSON.stringify(data)));
  }

  onActivate(data): void {
    console.log('Activate', JSON.parse(JSON.stringify(data)));
  }

  onDeactivate(data): void {
    console.log('Deactivate', JSON.parse(JSON.stringify(data)));
  }

  ngOnInit(): void {
    this.breadHeight = this.intercom.getPersist('breadHeight');


    this.intercom.setSelectedModule('device-mgmt');
    this.intercom.setComponentState('lib-customer-selection-dropdown', COMPONENT_STATE.SHOW);
    this.intercom.getISub('selectedDeviceGroup').subscribe(d => {
      this.selectedDeviceGroup = d;
    });
    this.selectedCustomer = this.intercom.getPersist('selectedCustomer');

    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(customer => {
      if (customer?.customerId) {
        this.selectedCustomer = customer;
        this.updateDeviceGroupListing(this.selectedCustomer["customerId"]);
      }
    });

    // this.updateDeviceGroupListing(this.selectedCustomer["customerId"]);


  }

  updateList(event: any) { }

  updateDeviceGroupListing(customerId: number) {
    let dgSearchCriteria = "{\"customer_id\":" + customerId + "}";
    this.deviceGroupControllerService.getDevicesWithFilterUsingPOST({ filterCriteria: dgSearchCriteria } as any, 0, 1000).subscribe((resp) => {
      //this.isEdit = resp.content && resp.content.length > 0 ? true : false
      this.listOptions = { ...this.listOptions, list: resp.content };
      resp.content.sort((a, b) => a.groupName.localeCompare(b.groupName));
      this.deviceGroupList = [...resp.content];
      if (this.deviceGroupList.length > 0) {
        this.intercom.publish('selectedDeviceGroup', this.deviceGroupList[0]);
        // this.intercom.selectedDeviceGroup.next(this.deviceGroupList[0]);
        this.selectDeviceGroup(this.deviceGroupList[0], 0);
      }
      this.deviceGroupControllerService
        .getDeviceGroupSummaryUsingGET(this.deviceGroupList[0].deviceGroupId)
        .subscribe((resp: any): void => {
          if (resp.content != null) {
            this.devicesList = [...resp.content];
          } else {
            this.devicesList = [...resp];
          }
          if (this.devicesList != undefined && this.devicesList.length > 0) {
            this.deviceTypeController.getWbCommandsForDeviceTypeUsingGET(this.devicesList[0].deviceTypeId).subscribe((data: any) => {
              this.dataSource.data = data;
            });
          }
          this.filteredContents = PaginationComponent.processPages(this.devicesList, this.PAGES, this.PER_PAGE);
          this.PAGES = this.filteredContents.length;
          this.CURR_PAGE = 1;
          this.loadMap();
          // console.log("device list on init>>>>>>>",this.filteredContents)
          // this.getDevicessByGeofence();
        });
    });
  }

  selectDeviceGroup(deviceGroup: any, index: number) {
    if (this.deviceGroupList.length == 0) {
      this.selectedDeviceGroup = this.dummyDeviceGroup;
    }
    else {
      this.clearData();
      this.deviceGroupControllerService.getDeviceGroupByIdUsingGET(deviceGroup.deviceGroupId).subscribe((resp: any) => {
        this.selectedDeviceGroup = resp;
        this.intercom.publish('selectedDeviceGroup', this.selectedDeviceGroup);
        const chartData: any = [];
        if (this.selectedDeviceGroup.countByConnectionState != null) {
          if (this.selectedDeviceGroup.countByConnectionState[0].connectionState != undefined && this.selectedDeviceGroup.countByConnectionState[0].connectionState !== "Connected") {
            this.graphSummary.connected = this.selectedDeviceGroup.totalDeviceCount - this.selectedDeviceGroup.countByConnectionState[0].deviceCount;
            this.graphSummary.notConnected = this.selectedDeviceGroup.countByConnectionState[0].deviceCount;
            chartData.push({
              name: 'Connected',
              value: this.graphSummary.connected
            }, {
              name: 'Offline',
              value: this.graphSummary.notConnected
            });
          } else {
            this.graphSummary.connected = this.selectedDeviceGroup.countByConnectionState[0]?.deviceCount ? this.selectedDeviceGroup.countByConnectionState[0]?.deviceCount : 0;
            this.graphSummary.notConnected = this.selectedDeviceGroup.totalDeviceCount - this.selectedDeviceGroup.countByConnectionState[0]?.deviceCount;
            chartData.push({
              name: this.translateService.instant(this.CONNECTED_LABEL),
              value: this.graphSummary.connected
            }, {
              name: this.translateService.instant(this.OFFLINE_LABEL),
              value: this.graphSummary.notConnected
            });
          }
          this.connectedDeviceData = [...chartData];
        }
        if (this.selectedDeviceGroup.countByOpearationalStatus != null) {
          chartData.length = 0;
          if (this.selectedDeviceGroup.countByOpearationalStatus[0].operationalStatus == 'In Operation') {
            this.graphSummary.operational = this.selectedDeviceGroup.countByOpearationalStatus[0]?.deviceCount ? this.selectedDeviceGroup.countByOpearationalStatus[0]?.deviceCount : 0;
            this.graphSummary.notOperational = this.selectedDeviceGroup.totalDeviceCount - this.selectedDeviceGroup.countByOpearationalStatus[0]?.deviceCount;
            chartData.push({
              name: this.translateService.instant(this.IN_OPERATION),
              value: this.graphSummary.operational
            }, {
              name: this.translateService.instant(this.NOT_IN_OPERATION),
              value: this.graphSummary.notOperational
            });
          } else {
            this.graphSummary.operational = this.selectedDeviceGroup.totalDeviceCount - this.selectedDeviceGroup.countByOpearationalStatus[0].deviceCount;
            this.graphSummary.notOperational = this.selectedDeviceGroup.countByOpearationalStatus[0].deviceCount;
            chartData.push({
              name: 'In Operational',
              value: this.graphSummary.operational
            }, {
              name: 'Not In Operation',
              value: this.graphSummary.notOperational
            });
          }
          this.operationalDeviceData = [...chartData];
        }
        if (this.selectedDeviceGroup.countByFaultStatus != null) {
          chartData.length = 0;
          this.graphSummary.notFaulty = this.selectedDeviceGroup.countByFaultStatus.find(ele => ele.faultStatus === 'None')?.deviceCount || 0;
          this.graphSummary.degraded = this.selectedDeviceGroup.countByFaultStatus.find(ele => ele.faultStatus === 'Degraded')?.deviceCount || 0;
          this.graphSummary.faulty = this.selectedDeviceGroup.countByFaultStatus.find(ele => ele.faultStatus === 'Out of Service')?.deviceCount || 0;
          chartData.push(
            {
              name: this.translateService.instant(this.NONE),
              value: this.graphSummary.notFaulty
            },
            {
              name: this.translateService.instant(this.OUT_OF_SERVICE),
              value: this.graphSummary.faulty
            },
            {
              name: this.translateService.instant(this.DEGRADED),
              value: this.graphSummary.degraded
            }
          );
          this.faultyDeviceData = [...chartData];
          this.faultyDeviceData = [...chartData];
          console.log(this.faultyDeviceData);
          this.faultyDeviceData = [...chartData];
          console.log(this.faultyDeviceData);
        }
        this.deviceGroupControllerService.getDeviceGroupSummaryUsingGET(deviceGroup.deviceGroupId).subscribe((resp: any) => {
          if (resp.content != null) {
            this.devicesList = [...resp.content];
          } else {
            this.devicesList = [...resp];
          }
          this.filteredContents = PaginationComponent.processPages(this.devicesList, this.PAGES, this.PER_PAGE);
          this.PAGES = this.filteredContents.length;
          this.CURR_PAGE = 1;
          if (this.devicesList != undefined && this.devicesList.length > 0) {
            this.getWriteBackCommands(deviceGroup.deviceGroupId);
          }

          this.loadMap();
        });
      });
    }
  }

  updateDeviceList(text: string, isInitialized = false) {
    text = text.toLowerCase();
    if (isInitialized) {
      this.filteredContents = PaginationComponent.processPages(this.devicesList, this.PAGES, this.PER_PAGE);
      this.PAGES = this.filteredContents.length;
      this.CURR_PAGE = 1;

    } else {
      const filteredContent = this.devicesList.filter(user => {
        let isMatched = false;
        Object.keys(this.devicesList[0]).forEach(fdk => {
          if ((user[fdk] || '').toString().toLowerCase().includes(text)) { isMatched = true; }
        });
        return isMatched;
      });
      this.filteredContents = PaginationComponent.processPages(filteredContent, this.PAGES, this.PER_PAGE);
      this.PAGES = this.filteredContents.length;
      this.CURR_PAGE = 1;

    }
  }

  changeBreadcrumb(event: any) {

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

    });

    this.map.events.add('ready', () => {

      let vaControls = this.map.controls.getControls();
      this.map.controls.remove(vaControls);
      this.map.controls.add(new Atlas.control.ZoomControl(), {
        position: Atlas.ControlPosition.BottomLeft
      });
      this.map.controls.add(new FullscreenControl({
        style: 'auto'
      }), {
        position: Atlas.ControlPosition.BottomLeft
      });
      this.getDevicessByGeofence();
    });

  }

  /**
   * Pages event captured from lib-custom-paginater from common library
   * @param event
   */
  pageEvent(event) {
    this.page.page = event.pageIndex;
    this.page.size = event.pageSize;
    this.setPage({
      offset: this.page.page
    });
  }

  /**
   * Populate the table with new data based on the page number
   * @param page The page to select
   */
  setPage(pageInfo) {
    this.page.page = pageInfo.offset;
    this.getDevicessByGeofence();
  }

  getDevicessByGeofence() {
    this.onClear();
    // Remove custom map layers if exists
    this.removeMapLayers();
    this.isLoading = true;
    const responseData = [...this.devicesList];
    const response = {};
    if (responseData && (responseData.length > 0)) {
      this.page.totalElements = 50; // fallback count
      this.rows = responseData;
      this.addMarker();
    } else {
      this.rows = [];
    }
  }

  addMarker() {
    this.lng = [];
    this.lat = [];
    let stringDeviceId = this.translateService.instant('COMMON.DEVICE_ID_TITLE');
    let statusString = this.translateService.instant("DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.STATUS")
    const popupTemplate = `<div class="customInfobox pad-10px"><div class="name">${stringDeviceId}: {id}</div> ${statusString}: {description}</div>`;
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

        if (device.faultStatus !== 'None') {
          if (device.faultStatus === 'Degraded') {
            iconName = 'red-vehicle-icon';
            status = 'Degraded';
          } else if (device.faultStatus === 'Out of Service') {
            iconName = 'orange-vehicle-icon';
            status = 'Out of Service';
          }
        } else if (device.operationalStatus === 'Not in Operation') {
          iconName = 'red-vehicle-icon';
          status = 'Not in Operation';
        } else if (device.connectionState === 'Offline') {
          iconName = 'grey-vehicle-icon';
          status = 'Offline';
        } else {
          iconName = 'green-vehicle-icon';
          status = 'Healthy';
        }

        console.log('longitude  ---> ', longitude, ' latitude ---> ', latitude);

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
    // Create a bubble layer for rendering clustered data points.
    const clusterBubbleLayer = new Atlas.layer.BubbleLayer(dataSource, 'cluster-bubble', {
      radius: 20,
      color: clusterColor,
      strokeWidth: 0,
      filter: ['has', 'point_count'] // Only rendered data points which have a point_count property, which clusters do.
    });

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
      clusterBubbleLayer,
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
    this.updateMapCenter();
  }

  removeMapLayers() {
    if (this.map != undefined && this.map.layers != undefined) {
      if (this.map.layers.getLayerById('icon-marker')) {
        this.map.layers.remove('icon-marker');
      }
      if (this.map.layers.getLayerById('symbol-layer')) {
        this.map.layers.remove('symbol-layer');
      }
      if (this.map.layers.getLayerById('cluster-bubble')) {
        this.map.layers.remove('cluster-bubble');
      }
    }
  }

  updateMapCenter() {
    if (this.lng.length > 1) {
      const mapBounds = this.calculateBounds();
      this.map.setCamera({
        bounds: mapBounds,
        padding: 125,
        duration: 200,
        type: 'fly'
      });
    } else if (this.lng.length === 1) {
      this.map.setCamera({
        center: [this.lng[0], this.lat[0]],
        zoom: 10,
        duration: 200,
        type: 'fly'
      });
    }
  }

  calculateBounds() {
    const deviceWithTrackingInfo = this.rows.filter(item => item.latitude !== null);

    let north = deviceWithTrackingInfo[0].latitude;
    let south = deviceWithTrackingInfo[0].latitude;
    let east = deviceWithTrackingInfo[0].longitude;
    let west = deviceWithTrackingInfo[0].longitude;

    deviceWithTrackingInfo.forEach(element => {
      if (element.latitude > north) {
        north = element.latitude;
      }
      if (element.latitude < south) {
        south = element.latitude;
      }
      if (element.longitude > east) {
        east = element.longitude;
      }
      if (element.longitude < west) {
        west = element.longitude;
      }
    });

    return [west, south, east, north];
  }

  onFilter() {
    // const source = this.drawingManager.getSource().toJson();
    // console.log(source.features);
    // if (source.features.length > 0) {
    //   const data = source.features[source.features.length - 1];
    //   console.log(data);

    //   if (data.geometry.coordinates) {
    //     this.filterCriteria.$and[1].location.lat = Number(data.geometry.coordinates[1]);
    //     this.filterCriteria.$and[1].location.long = Number(data.geometry.coordinates[0]);
    //   }
    //   if (data.properties.radius) {
    //     this.filterCriteria.$and[1].location.radius = data.properties.radius;
    //   }

    //   this.getVehiclesByGeofence();
    // } else {
    //   this.snackBarService.openSnackBar('Please select geo-fence in the map', 'error');
    // }
  }


  onClear(isIdle?: boolean) {
    // code to clear drawn shapes
    //if (this.drawingManager) {
    // if (isIdle) {
    //   this.drawingManager.setOptions({ mode: AtlasDrawingTools.drawing.DrawingMode.idle });
    // } else {
    //   this.drawingManager.setOptions({ mode: AtlasDrawingTools.drawing.DrawingMode.drawCircle });
    // }
    // this.drawingManager.setOptions({
    //   mode: AtlasDrawingTools.drawing.DrawingMode.idle
    // });
    // this.drawingManager.getSource().clear();
    // }
  }

  onResized(event) {
    this.map.resize();
  }

  updateCommandList(search: any) {
    if (search.search.length == 0 && search.value.length == 0) {
      this.dataSource.data = this.content;
    } else {
      this.dataSource.data = search.value;
    }
  }

  updateAllComplete() {
    this.allComplete = this.dataSource.data != null && this.dataSource.data.every(t => t.completed);
  }

  someComplete(): boolean {
    if (this.dataSource.data == null) {
      return false;
    }
    return this.dataSource.data.filter(t => t.completed).length > 0 && !this.allComplete;
  }

  setAll(completed: boolean) {
    this.allComplete = completed;
    if (this.dataSource.data == null) {
      return;
    }
    this.dataSource.data.forEach(t => (t.completed = completed));
  }

  selectHandler(row: any) {
    this.selection.toggle(row);
  }

  getWriteBackCommands(deviceTypeId) {
    // this.deviceTypeController.getWbCommandsForDeviceTypeUsingGET(deviceTypeId).subscribe((data: any) => {
    //   this.dataSource = new MatTableDataSource<any>(data);
    //   this.content = this.dataSource.data;
    //   console.log('writeback commands', data);
    // });
    this.content = [];
    this.cmdResourceService.getByDeviceTypeIDUsingGET(deviceTypeId).subscribe((data: any) => {
      this.dataSource = new MatTableDataSource<any>(data);
      this.content = this.dataSource.data;
    });
  }

  executeCommand(element: any) {
    let updated_command_sent_successful;
    let updated_command_sent_message;
    let updated_command_failed;
    let updated_command_failed_message;
    updated_command_sent_successful = this.translateService.instant(this.COMMAND_SENT_SUCCESSFULL);
    updated_command_sent_message = this.translateService.instant(this.COMMAND_SENT_MESSAGE);
    updated_command_failed = this.translateService.instant(this.COMMAND_FAILED);
    updated_command_failed_message = this.translateService.instant(this.COMMAND_FAILED_MESSAGE);

    this.deviceTypeController.getHardwareComponentsForDeviceTypeUsingGET(this.selectedDeviceGroup.deviceTypeId).subscribe(data => {
      if (this.dialog.openDialogs.length == 0) {
        const dialogRef = this.dialog.open(ExecuteCommandPopupComponent, {
          data: {
            options: data,
            title: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SEND_COMMAND',
            showLExecuteCommand: true,
            type: TOASTER_TYPES.EXECUTE_COMMAND,
            executeCommandData: element
          }
        });
        dialogRef.afterClosed().subscribe(d => {
          if (d) {
            d = d.executeCommandData;
            const params = {
              deviceTypeId: d.deviceTypeId,
              customerId: this.selectedDeviceGroup.customerId,
              filterCriteria:
                JSON.stringify({
                  device_group_id: this.selectedDeviceGroup.id
                })
              ,
              commandParam: d.commandParam.map(s => {
                return {
                  paramName: s.paramName,
                  paramType: s.paramType,
                  defaultValue: s.defaultValue
                };
              })
            };
            const dialogRef1 = this.dialog.open(PopupComponent, {
              data: {
                title: "DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.COMMAND_EXECUTION",
                description: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SENDING_COMMAND_DESCRIPTION',
                progressTitle: '',
                showLoading: true,
                type:TOASTER_TYPES.LOADING
              }
            });
            dialogRef1.disableClose = true;
            this.commandExceService.executeCommandOnDevicesUsingPOST(params as any, d.id).subscribe(data => {
              dialogRef1.close();
              this.intercom.showToaster(updated_command_sent_successful, `${updated_command_sent_message} ${this.selectedDeviceGroup.groupName} `, TOASTER_TYPES.SUCCESS);
            },
              error => {
                dialogRef1.close();
                this.intercom.showToaster(updated_command_failed, `${updated_command_failed_message} ${this.selectedDeviceGroup.groupName} `, TOASTER_TYPES.ERROR);
              });
            // this.commandExceService.executeCommandUsingPOST(params).subscribe(a => {
            //   console.log(a);
            // });
          }
        });
      }
    });
  }

  afterPageSelected(page: any) {
    this.CURR_PAGE = page;
  }

  clearData() {
    const blankData = [];
    this.selectedDeviceGroup = {};
    this.devicesList = [...blankData];
    this.faultyDeviceData = [...blankData];
    this.connectedDeviceData = [...blankData];
    this.operationalDeviceData = [...blankData];
    this.graphSummary = {};
    this.selectedDevice = {};
  }

  getStatusColor(device: any) {
    if (device.faultStatus != 'None') {
      return 'orange';
    } else if (device.operationalStatus != 'In Operation') {
      return 'red';
    } else if (device.connectionState != 'Connected') {
      return 'grey';
    } else {
      return 'green';
    }
  }
  selectedItem = {};    // Selected Item

  zoomCamera(device: any) {
    this.selectedItem = device;

    this.selectedDevice = { ...device };
    this.map.setCamera({
      center: [device.longitude, device.latitude],
      zoom: 15,
      duration: 200,
      type: 'fly'
    });
  }

  filterCriteriaForDevices = {
    selectedConnectionStatus: "",
    selectedFaultsStatus: "",
    selectedOperationalStatus: ""
  };

  filterChanged(val, type) {

    const isFilterNotAvailable = Object.values(this.filter).every(
      value => value === false
    );
    if (isFilterNotAvailable) {
      this.filteredContents = PaginationComponent.processPages(this.devicesList, this.PAGES, this.PER_PAGE);
      this.PAGES = this.filteredContents.length;
      this.CURR_PAGE = 1;
      //console.log("no filter available",this.filteredContents,this.devicesList);
    }
  }

  joinArrWithoutDupes = (A, B) => {
    const a = new Set(A.map(x => x.deviceId))
    return [...A, ...B.filter(x => !a.has(x.deviceId))]
  }

  filterToggle(val, type) {
    this.filter = {
      connected: false,
      notConnected: false,
      noFaults: false,
      faulty: false,
      inOperation: false,
      notInOperation: false,
      outOfService: false
    }
    if (type === "connected") {
      this.filter.connected = val
    }
    else if (type === "notConnected") {
      this.filter.notConnected = val
    }
    else if (type === "noFaults") {
      this.filter.noFaults = val
    }
    else if (type === "outOfService") {
      this.filter.outOfService = val
    }
    else if (type === "faulty") {
      this.filter.faulty = val
    }
    else if (type === "inOperation") {
      this.filter.inOperation = val
    }
    else if (type === "notInOperation") {
      this.filter.notInOperation = val
    } else {
      console.log("no filter")
    }

    setTimeout(() => {
      for (const property in this.filter) {
        if (this.filter[property] !== false) {

          let filteredData: any;

          if (property === "connected") {
            if (this.filteredDevices.length) {
              filteredData = this.devicesList.filter((x: any) => {
                if (x.connectionState === "Connected") {
                  return x;
                }
              })
              this.filteredDevices = this.joinArrWithoutDupes(this.filteredDevices.filter((x: any) => {
                if (x.connectionState === "Connected") {
                  return x;
                }
              }), filteredData)
            } else {
              this.filteredDevices = this.devicesList.filter((x: any) => {
                if (x.connectionState === "Connected") {
                  return x;
                }
              })
            }

          }
          if (property === "notConnected") {
            if (this.filteredDevices.length) {
              filteredData = this.devicesList.filter((x: any) => {
                if (x.connectionState === "Offline") {
                  return x;
                }
              })
              this.filteredDevices = this.joinArrWithoutDupes(this.filteredDevices.filter((x: any) => {
                if (x.connectionState === "Offline") {
                  return x;
                }
              }), filteredData)
            } else {
              this.filteredDevices = this.devicesList.filter((x: any) => {
                if (x.connectionState === "Offline") {
                  return x;
                }
              })
            }
          }
          if (property === "noFaults") {
            if (this.filteredDevices.length) {
              filteredData = this.devicesList.filter((x: any) => {
                if (x.faultStatus === "None") {
                  return x;
                }
              })
              this.filteredDevices = this.joinArrWithoutDupes(this.filteredDevices.filter((x: any) => {
                if (x.faultStatus === "None") {
                  return x;
                }
              }), filteredData)
            } else {
              this.filteredDevices = this.devicesList.filter((x: any) => {
                if (x.faultStatus === "None") {
                  return x;
                }
              })
            }
          }
          if (property === "faulty") {
            if (this.filteredDevices.length) {
              filteredData = this.devicesList.filter((x: any) => {
                if (x.faultStatus === "Degraded") {
                  return x;
                }
              })
              this.filteredDevices = this.joinArrWithoutDupes(this.filteredDevices.filter((x: any) => {
                if (x.faultStatus === "Degraded") {
                  return x;
                }
              }), filteredData)
            } else {
              this.filteredDevices = this.devicesList.filter((x: any) => {
                if (x.faultStatus === "Degraded") {
                  return x;
                }
              })
            }
          }

          if (property === "outOfService") {
            if (this.filteredDevices.length) {
              filteredData = this.devicesList.filter((x: any) => {
                if (x.faultStatus === "Out of Service") {
                  return x;
                }
              })
              this.filteredDevices = this.joinArrWithoutDupes(this.filteredDevices.filter((x: any) => {
                if (x.faultStatus === "Out of Service") {
                  return x;
                }
              }), filteredData)
            } else {
              this.filteredDevices = this.devicesList.filter((x: any) => {
                if (x.faultStatus === "Out of Service") {
                  return x;
                }
              })
            }
          }

          if (property === "inOperation") {
            if (this.filteredDevices.length) {
              filteredData = this.devicesList.filter((x: any) => {
                if (x.operationalStatus === "In Operation") {
                  return x;
                }
              })
              this.filteredDevices = this.joinArrWithoutDupes(this.filteredDevices.filter((x: any) => {
                if (x.operationalStatus === "In Operation") {
                  return x;
                }
              }), filteredData)
            } else {
              this.filteredDevices = this.devicesList.filter((x: any) => {
                if (x.operationalStatus === "In Operation") {
                  return x;
                }
              })
            }
          }
          if (property === "notInOperation") {
            if (this.filteredDevices.length) {
              filteredData = this.devicesList.filter((x: any) => {
                if (x.operationalStatus === "Not in Operation") {
                  return x;
                }
              })
              this.filteredDevices = this.joinArrWithoutDupes(this.filteredDevices.filter((x: any) => {
                if (x.operationalStatus === "Not in Operation") {
                  return x;
                }
              }), filteredData)
            } else {
              this.filteredDevices = this.devicesList.filter((x: any) => {
                if (x.operationalStatus === "Not in Operation") {
                  return x;
                }
              })
            }
          }

          this.filteredContents = PaginationComponent.processPages(this.filteredDevices, this.PAGES, this.PER_PAGE);
          this.PAGES = this.filteredContents.length;
          this.CURR_PAGE = 1;
          // console.log("filter toggle >>>>>>>>>>>>>>",this.filteredDevices,this.devicesList);
        }
      }
    }, 50);

  }


  getStyle(one) {
    // if (one && one.operationalStatus && one.faultStatus) {
    //   if (one.operationalStatus.toLowerCase() === 'not in operation' && (one.faultStatus.toLowerCase() === 'none')) {
    //     return 'solid 5px #FFD600';
    //   }
    //   if (one.operationalStatus.toLowerCase() === 'in operation' && (one.faultStatus.toLowerCase() === 'none')) {
    //     return 'solid 5px #00B918';
    //   }
    //   // tslint:disable-next-line: max-line-length
    //   if ((one.operationalStatus.toLowerCase() === 'in operation' || one.operationalStatus.toLowerCase() === 'not in operation') && (one.faultStatus.toLowerCase() === 'degraded')) {
    //     return 'solid 5px #DF1E16';
    //   }
    //   // tslint:disable-next-line: max-line-length
    //   if ((one.operationalStatus.toLowerCase() === 'in operation' || one.operationalStatus.toLowerCase() === 'not in operation') && (one.faultStatus.toLowerCase() === 'out of service')) {
    //     return 'solid 5px orange';
    //   }
    // }

    if (one?.faultStatus !== 'None') {
      if (one?.faultStatus === 'Degraded') {
        return 'solid 5px #df1e16';
      } else if (one?.faultStatus === 'Out of Service') {
        return 'solid 5px #f77c00'
      }
    } else if (one?.operationalStatus === 'Not in Operation') {
      return 'solid 5px #df1e16';
    } else if (one?.connectionState === 'Offline') {
      return 'solid 5px #666666'
    } else {
      return 'solid 5px #5aaa54'
    }

  }

  getConenctionColor(one) {
    return one.connectionState === 'Connected' ? 'connected-card' : 'offline-card';
  }

  ngAfterViewInit(): void {
    this.checkAuthorities();
  }

  checkAuthorities() {
    this.authorities = this.menuService.getClickedMenuItemAuthorities();
    this.showNewGroup = this.authorities.includes('device-groups:create-device-group');
    this.showEditGroup = this.authorities.includes('device-groups:update-device-group');

  }

}
