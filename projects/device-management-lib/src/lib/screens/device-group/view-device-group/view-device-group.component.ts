import { Component, OnInit } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import * as Atlas from 'azure-maps-control';
import * as AtlasDrawingTools from 'azure-maps-drawing-tools';
import { Page } from 'common-lib';
import { IMapEvent, SearchService, WeatherService } from 'ng-azure-maps';
import { DeviceGroupControllerService,DeviceTypeControllerService } from 'api-lib';
import { SelectionModel } from '@angular/cdk/collections';
import { MatTableDataSource } from '@angular/material/table';
import { IntercomService,PopupComponent } from 'common-lib';
import { MatDialog } from '@angular/material/dialog';
declare let FullscreenControl;

const ELEMENT_DATA: any[] = [
  { command: 1, description: 'Hydrogen', action: 1.0079},
  { command: 2, description: 'Helium', action: 4.0026},
  { command: 3, description: 'Lithium', action: 6.941},
];

@Component({
  selector: 'lib-view-device-group',
  templateUrl: './view-device-group.component.html',
  styleUrls: ['./view-device-group.component.scss']
})
export class ViewDeviceGroupComponent implements OnInit {
    

  searchModel: String;
  filteredDeviceGroupList:any = [];
  deviceGroupList:any = [];
  selectedDeviceGroupId:any;
  selectedDeviceGroup:any = {};
  graphSummary:any = {};
  devicesList:any = [];
  selectedDevice:any;

  searchCommand: any;

  selectedCustomer = {};

  map: Atlas.Map;
  mapKey: string;
  mapCenter: any;
  theme: any;
  isLoading = false;
  page = new Page();
  rows = [];
  //ColumnMode = ColumnMode;
  //vehicleListSubscription: Subscription;
  //@ViewChild(DatatableComponent, { static: false }) table: DatatableComponent;
  //@ViewChild('wrapper', { static: true }) wrapper: ElementRef;
  lastWrapperWidth = 0;
  pageSizeOptions: number[] = [5, 10, 25, 50];
  extraHeight = true;
  // filterCriteria = {
  //   $and: {
  //     vehicle_make: {
  //       $in: ['Ducati']
  //     },
  //     location: {
  //       long: 0,
  //       lat: 0,
  //       radius: 0
  //     }
  //   }
  // };

  filterCriteria = {
    $and: [
        {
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

  dummyData: any[] = [{
    "vehicle_id":25004,
    "vin":"ZDMGAHRWXKB000004",
    "vehicle_type":"1262 cc",
    "vehicle_make":" ",
    "vehicle_model":"DIAVEL",
    "vehicle_year":2019,
    "vehicle_mfr_name":"Ducati",
    "latitude":45.536745,
    "longitude":9.244964,
    "lst_pkg_id":null,
    "lst_pkg_data_id":null,
    "last_update_status":null,
    "status_on":null,
    "registration_no":"GY 188 NL"
 },
 {
    "vehicle_id":25012,
    "vin":"ZDMGAHRWXKB000012",
    "vehicle_type":"1262 cc",
    "vehicle_make":"S",
    "vehicle_model":"DIAVEL",
    "vehicle_year":2020,
    "vehicle_mfr_name":"Ducati",
    "latitude":45.584745,
    "longitude":9.292964,
    "lst_pkg_id":null,
    "lst_pkg_data_id":null,
    "last_update_status":null,
    "status_on":null,
    "registration_no":"QN 660 WN"
 },
 {
    "vehicle_id":25020,
    "vin":"ZDMGAHRWXKB000020",
    "vehicle_type":"1262 cc",
    "vehicle_make":" ",
    "vehicle_model":"XDIAVEL",
    "vehicle_year":2020,
    "vehicle_mfr_name":"Ducati",
    "latitude":45.529745,
    "longitude":9.292964,
    "lst_pkg_id":null,
    "lst_pkg_data_id":null,
    "last_update_status":null,
    "status_on":null,
    "registration_no":"NQ 405 QQ"
 },
 {
    "vehicle_id":25028,
    "vin":"ZDMGAHRWXKB000028",
    "vehicle_type":"1262 cc",
    "vehicle_make":"S",
    "vehicle_model":"XDIAVEL",
    "vehicle_year":2020,
    "vehicle_mfr_name":"Ducati",
    "latitude":45.529745,
    "longitude":9.349964,
    "lst_pkg_id":null,
    "lst_pkg_data_id":null,
    "last_update_status":null,
    "status_on":null,
    "registration_no":"BC 687 DW"
 },
 {
    "vehicle_id":25036,
    "vin":"ZDMGAHRWXKB000036",
    "vehicle_type":"821 cc",
    "vehicle_make":"821",
    "vehicle_model":"MONSTER",
    "vehicle_year":2018,
    "vehicle_mfr_name":"Ducati",
    "latitude":45.4718878571429,
    "longitude":9.29210685714286,
    "lst_pkg_id":null,
    "lst_pkg_data_id":null,
    "last_update_status":null,
    "status_on":null,
    "registration_no":"FW 326 CB"
 },
 {
    "vehicle_id":25044,
    "vin":"ZDMGAHRWXKB000044",
    "vehicle_type":"1198 cc",
    "vehicle_make":"1200",
    "vehicle_model":"MONSTER",
    "vehicle_year":2018,
    "vehicle_mfr_name":"Ducati",
    "latitude":45.5302211904762,
    "longitude":9.29210685714286,
    "lst_pkg_id":null,
    "lst_pkg_data_id":null,
    "last_update_status":null,
    "status_on":null,
    "registration_no":"BK 950 GW"
 },
 {
    "vehicle_id":25052,
    "vin":"ZDMGAHRWXKB000052",
    "vehicle_type":"1198 cc",
    "vehicle_make":"1200 S",
    "vehicle_model":"MONSTER",
    "vehicle_year":2019,
    "vehicle_mfr_name":"Ducati",
    "latitude":45.5302211904762,
    "longitude":9.23347049350649,
    "lst_pkg_id":null,
    "lst_pkg_data_id":null,
    "last_update_status":null,
    "status_on":null,
    "registration_no":"EU 133 IR"
 },
 {
    "vehicle_id":25060,
    "vin":"ZDMGAHRWXKB000060",
    "vehicle_type":"1262 cc",
    "vehicle_make":"1260",
    "vehicle_model":"MULTISTRADA",
    "vehicle_year":2019,
    "vehicle_mfr_name":"Ducati",
    "latitude":45.5890673443223,
    "longitude":9.29231664735265,
    "lst_pkg_id":null,
    "lst_pkg_data_id":null,
    "last_update_status":null,
    "status_on":null,
    "registration_no":"LL 575 SN"
 },
 {
    "vehicle_id":25068,
    "vin":"ZDMGAHRWXKB000068",
    "vehicle_type":"1262 cc",
    "vehicle_make":"1260 S",
    "vehicle_model":"MULTISTRADA",
    "vehicle_year":2020,
    "vehicle_mfr_name":"Ducati",
    "latitude":45.5300673443224,
    "longitude":9.29231664735265,
    "lst_pkg_id":null,
    "lst_pkg_data_id":null,
    "last_update_status":null,
    "status_on":null,
    "registration_no":"CH 833 PD"
 },
 {
    "vehicle_id":25076,
    "vin":"ZDMGAHRWXKB000076",
    "vehicle_type":"1262 cc",
    "vehicle_make":"1260 PIKES PEAK",
    "vehicle_model":"MULTISTRADA",
    "vehicle_year":2020,
    "vehicle_mfr_name":"Ducati",
    "latitude":45.5300673443224,
    "longitude":9.35143429441147,
    "lst_pkg_id":null,
    "lst_pkg_data_id":null,
    "last_update_status":null,
    "status_on":null,
    "registration_no":"YG 704 UR"
 },
 {
    "vehicle_id":25084,
    "vin":"ZDMGAHRWXKB000084",
    "vehicle_type":"1262 cc",
    "vehicle_make":"1260 ENDURO",
    "vehicle_model":"MULTISTRADA",
    "vehicle_year":2020,
    "vehicle_mfr_name":"Ducati",
    "latitude":45.4708568180066,
    "longitude":9.29222376809568,
    "lst_pkg_id":null,
    "lst_pkg_data_id":null,
    "last_update_status":null,
    "status_on":null,
    "registration_no":"VQ 229 ZM"
 },
 {
    "vehicle_id":25092,
    "vin":"ZDMGAHRWXKB000092",
    "vehicle_type":"937 cc",
    "vehicle_make":"950 S",
    "vehicle_model":"MULTISTRADA",
    "vehicle_year":2018,
    "vehicle_mfr_name":"Ducati",
    "latitude":45.5301425322923,
    "longitude":9.29222376809568,
    "lst_pkg_id":null,
    "lst_pkg_data_id":null,
    "last_update_status":null,
    "status_on":null,
    "registration_no":"VX 554 AG"
 }];

  drawingManager: AtlasDrawingTools.drawing.DrawingManager;
  lng: any = [];
  lat: any = [];

  view: any[] = [700, 400];

  // options
  gradient: boolean = false;
  showLegend: boolean = false;
  showLabels: boolean = false;
  isDoughnut: boolean = false;
  legendPosition: string = 'below';
  searchDevice:any;

  colorScheme1 = {
    domain: ['#5AAA54', '#555']
  };

  colorScheme2 = {
    domain: ['#5AAA54', '#F77C00']
  }

  colorScheme3 = {
    domain: ['#5AAA54', '#A10A28']
  }


  connectedDeviceData:any = [];
  faultyDeviceData:any = [];
  operationalDeviceData:any = [];

  single:any = [
    {
      "name": "Germany",
      "value": 8940000
    },
    {
      "name": "USA",
      "value": 5000000
    },
    {
      "name": "France",
      "value": 7200000
    },
      {
      "name": "UK",
      "value": 6200000
    }
  ];

  device : any;
  displayedColumns: string[] = [ 'command', 'description', 'action'];
  dataSource = new MatTableDataSource<any>(ELEMENT_DATA);
  filteredContents: any;

  constructor( private dialog: MatDialog,private deviceTypeController: DeviceTypeControllerService
,private intercom : IntercomService,private searchService: SearchService,
    private weatherService: WeatherService, private deviceGroupControllerService: DeviceGroupControllerService) {
    Object.assign(this, { ...this.single });
    this.view = [200,200];
    this.deviceGroupControllerService.getDeviceGroupsUsingGET().subscribe((resp:any)=>{
      this.deviceGroupList = [...resp["content"]]
      if(this.deviceGroupList.length>0){
        this.selectDeviceGroup(this.deviceGroupList[0],0);
      }
    })
    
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
    setTimeout(()=>{
      this.loadMap();
    }, 500)
        this.intercom.publish('breadcrumb', 'Device Group Management > Group Details');
        
        this.intercom.setSelectedModule('device-mgmt');
        this.intercom.getISub('selectedCustomer').subscribe(customer => {
          this.selectedCustomer = customer;
        });
    this.intercom.getISub('selectedDeviceGroup').subscribe((resp) => {
       this.selectedDeviceGroup = resp;
       
      console.log("selected device group",this.selectedDeviceGroup);
      this.selectDeviceGroup(this.selectedDeviceGroup,0);
      // let chartData:any = [];
      // if(this.selectedDeviceGroup.countByStatus != null){
      //   if(this.selectedDeviceGroup.countByStatus[0].deviceStatus == "Disconnected"){
      //     this.graphSummary.connected = this.selectedDeviceGroup.totalDeviceCount - this.selectedDeviceGroup.countByStatus[0].deviceCount;
      //     this.graphSummary.notConnected = this.selectedDeviceGroup.countByStatus[0].deviceCount;
      //     chartData.push({name: 'Connected',value: this.graphSummary.connected},{name: 'Not Connected',value: this.graphSummary.notConnected});
      //   }else{
      //     this.graphSummary.connected = this.selectedDeviceGroup.countByStatus[0].deviceCount;
      //     this.graphSummary.notConnected  = this.selectedDeviceGroup.totalDeviceCount - this.selectedDeviceGroup.countByStatus[0].deviceCount;
      //     chartData.push({name: 'Connected',value: this.graphSummary.connected},{name: 'Not Connected',value: this.graphSummary.notConnected});
      //   }
      //   this.connectedDeviceData = [...chartData];
      // }
      // if(this.selectedDeviceGroup.countByOpearationalStatus != null){
      //   chartData.length = 0;
      //   if(this.selectedDeviceGroup.countByOpearationalStatus[0].operationalStatus == "In Operation"){
      //     this.graphSummary.operational = this.selectedDeviceGroup.countByOpearationalStatus[0].deviceCount;
      //     this.graphSummary.notOperational = this.selectedDeviceGroup.totalDeviceCount - this.selectedDeviceGroup.countByOpearationalStatus[0].deviceCount;          
      //     chartData.push({name: 'Operational',value: this.graphSummary.operational},{name: 'Not In Operation',value: this.graphSummary.notOperational});
      //   }else{
      //     this.graphSummary.operational = this.selectedDeviceGroup.totalDeviceCount - this.selectedDeviceGroup.countByOpearationalStatus[0].deviceCount;
      //     this.graphSummary.notOperational = this.selectedDeviceGroup.countByOpearationalStatus[0].deviceCount;
      //     chartData.push({name: 'Operational',value: this.graphSummary.operational},{name: 'Not In Operation',value: this.graphSummary.notOperational});
      //   }
      //   this.operationalDeviceData = [...chartData];
      // }
      // if(this.selectedDeviceGroup.countByFaultStatus != null){
      //   chartData.length = 0;
      //   if(this.selectedDeviceGroup.countByFaultStatus[0].faultStatus == "No Fault"){
      //     this.graphSummary.notFaulty = this.selectedDeviceGroup.countByFaultStatus[0].deviceCount;
      //     this.graphSummary.faulty = this.selectedDeviceGroup.totalDeviceCount - this.selectedDeviceGroup.countByFaultStatus[0].deviceCount;          
      //     chartData.push({name: 'Not Faulty',value: this.graphSummary.notFaulty},{name: 'Faulty',value: this.graphSummary.faulty});
      //   }else{
      //     this.graphSummary.notFaulty = this.selectedDeviceGroup.totalDeviceCount - this.selectedDeviceGroup.countByFaultStatus[0].deviceCount;
      //     this.graphSummary.faulty = this.selectedDeviceGroup.countByFaultStatus[0].deviceCount;
      //     chartData.push({name: 'Not Faulty',value: this.graphSummary.notFaulty},{name: 'Faulty',value: this.graphSummary.faulty});
      //   }
      //   this.faultyDeviceData = [...chartData];
      //   console.log(this.faultyDeviceData);
      // }

    
  this.deviceTypeController.getWbCommandsForDeviceTypeUsingGET(this.selectedDeviceGroup.deviceTypeId).subscribe((data:any)=>{
      console.log("writeback commands",data);
      this.dataSource.data = data;
    })

      this.deviceGroupControllerService.getDeviceGroupSummaryUsingGET(this.selectedDeviceGroup.id).subscribe((resp:any)=>{
        if(resp["content"] != null){
          this.devicesList = [...resp["content"]];
        }else{
          this.devicesList = [...resp];
        }
        this.getDevicessByGeofence();
      })
  console.log("device group details in details page",this.selectedDeviceGroup)
    }); 
  }

  updateList(event:any){

  }

  selectDeviceGroup(deviceGroup:any,index:number){
    this.clearData();
    
    this.deviceGroupControllerService.getDeviceGroupByIdUsingGET(deviceGroup.id).subscribe((resp:any)=>{
      this.selectedDeviceGroup = resp;
      console.log("selected device group",this.selectedDeviceGroup);
      let chartData:any = [];
      if(this.selectedDeviceGroup.countByStatus != null){
        if(this.selectedDeviceGroup.countByStatus[0].deviceStatus == "Disconnected"){
          this.graphSummary.connected = this.selectedDeviceGroup.totalDeviceCount - this.selectedDeviceGroup.countByStatus[0].deviceCount;
          this.graphSummary.notConnected = this.selectedDeviceGroup.countByStatus[0].deviceCount;
          chartData.push({name: 'Connected',value: this.graphSummary.connected},{name: 'Not Connected',value: this.graphSummary.notConnected});
        }else{
          this.graphSummary.connected = this.selectedDeviceGroup.countByStatus[0].deviceCount;
          this.graphSummary.notConnected  = this.selectedDeviceGroup.totalDeviceCount - this.selectedDeviceGroup.countByStatus[0].deviceCount;
          chartData.push({name: 'Connected',value: this.graphSummary.connected},{name: 'Not Connected',value: this.graphSummary.notConnected});
        }
        this.connectedDeviceData = [...chartData];
      }
      if(this.selectedDeviceGroup.countByOpearationalStatus != null){
        chartData.length = 0;
        if(this.selectedDeviceGroup.countByOpearationalStatus[0].operationalStatus == "In Operation"){
          this.graphSummary.operational = this.selectedDeviceGroup.countByOpearationalStatus[0].deviceCount;
          this.graphSummary.notOperational = this.selectedDeviceGroup.totalDeviceCount - this.selectedDeviceGroup.countByOpearationalStatus[0].deviceCount;          
          chartData.push({name: 'Operational',value: this.graphSummary.operational},{name: 'Not In Operation',value: this.graphSummary.notOperational});
        }else{
          this.graphSummary.operational = this.selectedDeviceGroup.totalDeviceCount - this.selectedDeviceGroup.countByOpearationalStatus[0].deviceCount;
          this.graphSummary.notOperational = this.selectedDeviceGroup.countByOpearationalStatus[0].deviceCount;
          chartData.push({name: 'Operational',value: this.graphSummary.operational},{name: 'Not In Operation',value: this.graphSummary.notOperational});
        }
        this.operationalDeviceData = [...chartData];
      }
      if(this.selectedDeviceGroup.countByFaultStatus != null){
        chartData.length = 0;
        if(this.selectedDeviceGroup.countByFaultStatus[0].faultStatus == "No Fault"){
          this.graphSummary.notFaulty = this.selectedDeviceGroup.countByFaultStatus[0].deviceCount;
          this.graphSummary.faulty = this.selectedDeviceGroup.totalDeviceCount - this.selectedDeviceGroup.countByFaultStatus[0].deviceCount;          
          chartData.push({name: 'Not Faulty',value: this.graphSummary.notFaulty},{name: 'Faulty',value: this.graphSummary.faulty});
        }else{
          this.graphSummary.notFaulty = this.selectedDeviceGroup.totalDeviceCount - this.selectedDeviceGroup.countByFaultStatus[0].deviceCount;
          this.graphSummary.faulty = this.selectedDeviceGroup.countByFaultStatus[0].deviceCount;
          chartData.push({name: 'Not Faulty',value: this.graphSummary.notFaulty},{name: 'Faulty',value: this.graphSummary.faulty});
        }
        this.faultyDeviceData = [...chartData];
        console.log(this.faultyDeviceData);
      }
      this.deviceGroupControllerService.getDeviceGroupSummaryUsingGET(deviceGroup.id).subscribe((resp:any)=>{
        if(resp["content"] != null){
          this.devicesList = [...resp["content"]];
        }else{
          this.devicesList = [...resp];
        }
        this.getDevicessByGeofence();
        this.getWriteBackCommands(deviceGroup.deviceTypeId);
      })
    })
  }

  updateDeviceList($event: string) {
    const text = $event.toLowerCase();
    if (text) {
      this.filteredContents = this.devicesList.filter(user => {
        let isMatched = false;
        Object.keys(this.devicesList[0]).forEach(fdk => {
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
  
  // mapClick(event: atlas.MapMouseEvent) {
  //   console.log(event.position)

  //   this.weatherService.getCurrentConditions(event.position[0], event.position[1]).subscribe(result => {
  //     console.log(JSON.stringify(result.results[0]));
  //   });
  // }

  // mapReady(event: IMapEvent) {

  //   this.searchService
  //     .searchAddress("berlin", { countrySet: ['de', 'us'] })
  //     .subscribe(response => {
  //       const features = [];
  //       for (const result of response.results) {
  //         event.map.markers.add(new atlas.HtmlMarker({
  //           position: [result.position.lon, result.position.lat]
  //         }));
  //         features.push(new atlas.data.Point([result.position.lon, result.position.lat]));
  //       }

  //       event.map.setCamera({
  //         bounds: atlas.data.BoundingBox.fromData(features)
  //       });
  //     });;
  // }

  changeBreadcrumb(event:any){
    
  }

  loadMap() {
    this.map = new Atlas.Map('geoFenceMap', {
      center: [11.267991, 44.514372],
      zoom: 8,
      language: 'en-US',
      view: 'Auto',
      keyboardInteraction: true,
      showFeedbackLink: false,
      autoResize: true,
      // style: 'grayscale_light',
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

      // Construct a zoom control and add it to the map.
      this.map.controls.add(new Atlas.control.ZoomControl(), {
        position: Atlas.ControlPosition.BottomLeft
      });

      this.map.controls.add(new FullscreenControl({
        style: 'auto'
      }), {
        position: Atlas.ControlPosition.BottomLeft
      });

      // Create an instance of the drawing manager and set drawing mode.
      this.drawingManager = new AtlasDrawingTools.drawing.DrawingManager(this.map, {
        toolbar: new AtlasDrawingTools.control.DrawingToolbar({
          position: 'top-right',
          style: 'light',
          // buttons: ['draw-circle']
          buttons: ['draw-circle', 'edit-geometry']
        })
      });

      this.getDevicessByGeofence();      
      // this.map.events.add('drawingcomplete', this.drawingManager, (e: any) => {
      //   if (e.data.geometry.coordinates) {
      //     this.filterCriteria.location.lat = e.data.geometry.coordinates[1];
      //     this.filterCriteria.location.long = e.data.geometry.coordinates[0];
      //   }
      //   if (e.data.properties.radius) {
      //     this.filterCriteria.location.radius = e.data.properties.radius;
      //   }
      // });
    });
  }

  /**
   * Pages event captured from lib-custom-paginater from common library
   * @param event
   */
  pageEvent(event) {
    this.page.page = event.pageIndex;
    this.page.size = event.pageSize;
    this.setPage({ offset: this.page.page });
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
    console.log(this.filterCriteria);
    // this.vehicleListSubscription = this.vehicleCampaignResourceService.
    //   viewApplicableVehiclesUsingPOST({ filter_criteria: JSON.stringify(this.filterCriteria) },
    //     this.page.page, this.page.size, null, 'response')
    //   .subscribe((response) => {
    //     const responseData = response.body;
    //     if (responseData && (responseData.length > 0)) {
    //       // fetch the X-Total-Count header from response headers since we don't get this total record count in response body
    //       if (response.headers.get('X-Total-Count')) {
    //         this.page.totalElements = +response.headers.get('X-Total-Count');
    //       } else {
    //         this.page.totalElements = 50; // fallback count
    //       }
    //       this.rows = responseData;
    //       this.addMarker();
    //     } else {
    //       this.rows = [];
    //     }
    //     this.isLoading = false;
    //   }, (error) => {
    //     this.rows = [];
    //     //this.errorHandlingService.errorHandling(error.status, '', 'No vehicles found');
    //     this.isLoading = false;
    //   });

    const responseData = [...this.devicesList];
    let response = {};
    if (responseData && (responseData.length > 0)) {
      // fetch the X-Total-Count header from response headers since we don't get this total record count in response body
      // if (response != null && response.headers.get('X-Total-Count')) {
      //   this.page.totalElements = +response.headers.get('X-Total-Count');
      // } else {
        this.page.totalElements = 50; // fallback count
      // }
      this.rows = responseData;
      this.addMarker();
    } else {
      this.rows = [];
    }
  }

  addMarker() {
    this.lng = [];
    this.lat = [];

    var popupTemplate = '<div class="customInfobox" style="padding: 10px"><div class="name">Device ID: {id}</div> Status: {description}</div>';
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
        //if(f>no>nc>healty)
        if(device.faultStatus != "No Fault"){
          iconName = "orange-vehicle-icon"
          status = "Faulty"
        }else if(device.operationalStatus != "In Operation"){
          iconName = "red-vehicle-icon"
          status = "Not In Operation"
        }else if(device.connectionState == "Disconnected"){
          iconName = "grey-vehicle-icon"
          status = "Disconnected"
        }else{
          iconName = "green-vehicle-icon"
          status = "Healthy"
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
      }, textOptions: {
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

    let popup = new Atlas.Popup({
      pixelOffset: [0, -18],
      fillColor: '#172A3F',
      closeButton: false
    });

    let map2 = this.map;

    //Add a hover event to the symbol layer.
  this.map.events.add('mouseover', symbolLayer, function (e:any) {
    //Make sure that the point exists.
    if (e.shapes && e.shapes.length > 0) {
      var content, coordinate;
      var properties = e.shapes[0].getProperties();
      content = popupTemplate.replace(/{id}/g, properties.id).replace(/{description}/g, properties.description);
      coordinate = e.shapes[0].getCoordinates();

      popup.setOptions({
        //Update the content of the popup.
        content: content,

        //Update the popup's position with the symbol's coordinate.
        position: coordinate

      });
      //Open the popup.
      popup.open(map2);
    }
  });

  this.map.events.add('mouseleave', symbolLayer, function (){
    popup.close();
  });
    this.updateMapCenter();
  }

  removeMapLayers() {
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
    if (this.drawingManager) {
      // if (isIdle) {
      //   this.drawingManager.setOptions({ mode: AtlasDrawingTools.drawing.DrawingMode.idle });
      // } else {
      //   this.drawingManager.setOptions({ mode: AtlasDrawingTools.drawing.DrawingMode.drawCircle });
      // }
      this.drawingManager.setOptions({ mode: AtlasDrawingTools.drawing.DrawingMode.idle });
      this.drawingManager.getSource().clear();
    }
  }

  onResized(event) {
    this.map.resize();
  }

  ngOnDestroy() {
    // if (this.vehicleListSubscription) {
    //   this.vehicleListSubscription.unsubscribe();
    // }
  }

  updateCommandList(event:any){

  }


  selection = new SelectionModel <any> (true, []);

  allComplete = false;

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

  getWriteBackCommands(deviceTypeId){
    this.deviceTypeController.getWbCommandsForDeviceTypeUsingGET(deviceTypeId).subscribe((data:any)=>{
      this.dataSource = new MatTableDataSource<any>(data);
      console.log("writeback commands",data)
    })
  }

executeCommand(element:any){
  console.log("execute command",element);

   const dialogRef = this.dialog.open(PopupComponent, {
            data: {
              title: 'Send command to selected device',
              showLExecuteCommand: true,
              type : "EXECUTE_COMMAND",
              executeCommandData : element
            }
          });
}
afterPageSelected(page:any){
console.log("page no",page)
}

clearData(){
  let blankData = [];
  this.selectedDeviceGroup = {};
  this.devicesList = [...blankData];
  this.faultyDeviceData = [...blankData];
  this.connectedDeviceData = [...blankData];
  this.operationalDeviceData = [...blankData];
  this.graphSummary = {};
  this.selectedDevice = {};
}

getStatusColor(device:any){
  if(device.faultStatus != "No Fault"){
    return "orange";
  }else if(device.operationalStatus != "In Operation"){
    return "red";
  }else if(device.connectionState == "Disconnected"){
    return "grey";
  }else{
    return "green";
  }
}

zoomCamera(device:any){
  this.selectedDevice = {...device};
  this.map.setCamera({
    center: [device.longitude,device.latitude],
    zoom: 15,
    duration: 200,
    type: 'fly'
  });
}

}
