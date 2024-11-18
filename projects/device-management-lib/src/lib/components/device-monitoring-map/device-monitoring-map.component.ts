import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import * as Atlas from 'azure-maps-control';
import * as AtlasDrawingTools from 'azure-maps-drawing-tools';
import { Page, IntercomService } from 'common-lib';
import { DeviceControllerService } from 'api-lib';
declare let FullscreenControl;

@Component({
  selector: 'lib-device-monitoring-map',
  templateUrl: './device-monitoring-map.component.html',
  styleUrls: ['./device-monitoring-map.component.scss']
})
export class DeviceMonitoringMapComponent implements OnInit {
  map: Atlas.Map;
  mapKey: string;
  mapCenter: any;
  drawingManager: AtlasDrawingTools.drawing.DrawingManager;
  lng: any = [];
  lat: any = [];
  isLoading: any
  remainingText = 500;
  filterCriteriaForDevices = {
    deviceTypeId: "",
    selectedConnectionStatus: "",
    selectedFaultsStatus: "",
    selectedOperationalStatus: "",
    location: {}
  };
  page = new Page();
  rows = [];
  theme: any;
  selectedCustomer: any;
  @Input() devices: any;
  @Output() updatedDevicesFromMap = new EventEmitter<any>();
  constructor(private deviceController: DeviceControllerService, private intercom: IntercomService) { }

  ngOnInit(): void {
    this.filterCriteriaForDevices = JSON.parse(localStorage.getItem("filterCriteria"));
    if(this.filterCriteriaForDevices === null){
      this.filterCriteriaForDevices = {
        deviceTypeId: "",
        selectedConnectionStatus: "",
        selectedFaultsStatus: "",
        selectedOperationalStatus: "",
        location: {}
      }
    }
    this.selectedCustomer = this.intercom.getPersist('selectedCustomer');
    this.loadMap();
  }
  ngOnChanges(){
    if(this.devices !== undefined && this.devices.length > 0){
      console.log("devices changed in map",this.devices)
      setTimeout(() => {
        this.getDevicessByGeofence()
    }, 500);
    }
  }

/*
  // jscpd:ignore-start
*/
  loadMap() {
    this.map = new Atlas.Map('geoFenceMap2', {
      center: [-100.000000, 41.500000],
      zoom: 2,
      language: 'en-US',
      view: 'Auto',
      keyboardInteraction: true,
      showFeedbackLink: false,
      autoResize: true,
      // style: 'grayscale_light',
      authOptions: {
        authType: Atlas.AuthenticationType.subscriptionKey,
        subscriptionKey: '3FWH_Lw3lndw8Pe2af_3lOydNCwgN5Mp7oJjCGw94cA'
      }
    });

    this.map.events.add('load', () => {
      this.map.imageSprite.add('green-vehicle-icon', 'assets/img/icon/connectedvehicle.svg');
      this.map.imageSprite.add('red-vehicle-icon', 'assets/img/icon/notinoperationvehicle.svg');
      this.map.imageSprite.add('orange-vehicle-icon', 'assets/img/icon/faultyvehicle.svg');
      this.map.imageSprite.add('grey-vehicle-icon', 'assets/img/icon/disconnectedvehicle.svg');

    });

    this.map.events.add('ready', () => {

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
          buttons: ['draw-circle', 'edit-geometry','erase-geometry']
        })
      });
      console.log('draw2222----', this.drawingManager);

      this.getDevicessByGeofence();
      this.map.events.add('drawingmodechanged', this.drawingManager, (e: any) => {
        if(e === "draw-circle"){
          this.drawingManager.getSource().clear();
        }
      });
      this.map.events.add('drawingerased', this.drawingManager, (e: any) => {
        if(e === "erase-geometry"){
          this.drawingManager.getSource().clear();
        }
      });
      this.map.events.add('drawingcomplete', this.drawingManager, (e: any) => {
        this.drawingManager.setOptions({ mode: AtlasDrawingTools.drawing.DrawingMode.idle });
      });
    });


    console.log(this.map.controls.getControls());

  }
  /*
    // jscpd:ignore-end
*/


  getDevicessByGeofence() {
    this.onClear();
    // Remove custom map layers if exists
    this.removeMapLayers();
    this.isLoading = true;
    console.log("by geofence");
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

    const responseData = [...this.devices];
    const response = {};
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

  /*
    // jscpd:ignore-start
  */
  addMarker() {
    this.lng = [];
    this.lat = [];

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
        let description = ''
        // if(f>no>nc>healty)
        if (device.faultStatus != 'None') {
          iconName = 'orange-vehicle-icon';
          description = 'Faulty';
        } else if (device.operationalStatus != 'In Operation') {
          iconName = 'red-vehicle-icon';
          description = 'Not In Operation';
        } else if (device.connectionState != 'Connected') {
          iconName = 'grey-vehicle-icon';
          description = 'Disconnected';
        } else {
          iconName = 'green-vehicle-icon';
          description = 'Healthy';
        }
        const point = new Atlas.Shape(new Atlas.data.Feature(new Atlas.data.Point([longitude, latitude]), {
          id: device.deviceId,
          icon: iconName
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

    this.updateMapCenter();
  }
  /*
    // jscpd:ignore-end
  */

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
    const source = this.drawingManager.getSource().toJson();
    console.log("on filter", source.features);
    if (source.features.length > 0) {
      const data = source.features[source.features.length - 1];
      console.log(data);

      if (data.geometry.coordinates) {
        this.filterCriteriaForDevices['location']['lat'] = Number(data.geometry.coordinates[1]);
        this.filterCriteriaForDevices['location']['long'] = Number(data.geometry.coordinates[0]);
      }
      if (data.properties.radius) {
        this.filterCriteriaForDevices['location']['radius'] = data.properties.radius;
      }

      this.searchDevices();
    } else {
      // this.snackBarService.openSnackBar('Please select geo-fence in the map', 'error');
    }
  }

  valueChange(value) {
    this.remainingText = 500 - value.length;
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

  locationQueryGen(loc) {
    let qeuryArr = []
    if (loc.long != null) {
      qeuryArr.push(`\"long\":${loc.long}`)
    }
    if (loc.lat != null) {
      qeuryArr.push(`\"lat\":${loc.lat}`)
    }
    if (loc.radius != null) {
      qeuryArr.push(`\"radius\":${loc.radius}`)
    }
    return `{\"location\":{${qeuryArr.join(',')}}}`

  }
  searchDevices() {
    var filter: any
    let selectedFaultsStatus = `{\"fault_status\":\"${this.filterCriteriaForDevices.selectedFaultsStatus}\"}`;
    let selectedOperationalStatus = `{\"operational_status\":\"${this.filterCriteriaForDevices.selectedOperationalStatus}\"}`;
    let selectedConnectionStatus = `{\"connection_state\":\"${this.filterCriteriaForDevices.selectedConnectionStatus}\"}`;
    let deviceTypeId = `{\"device_type_id\":${parseInt(this.filterCriteriaForDevices.deviceTypeId)}}`;
    let queryArr = []

    for (const property in this.filterCriteriaForDevices) {
      if (typeof (this.filterCriteriaForDevices[property]) !== 'object' && this.filterCriteriaForDevices[property] !== '') {
        if (property === 'selectedFaultsStatus') {
          queryArr.push(selectedFaultsStatus)
        }
        if (property === 'selectedOperationalStatus') {
          queryArr.push(selectedOperationalStatus)
        }
        if (property === 'selectedConnectionStatus') {
          queryArr.push(selectedConnectionStatus)
        }
        if (property === 'deviceTypeId') {
          queryArr.push(deviceTypeId)
        }
      }
      if (typeof (this.filterCriteriaForDevices[property]) === 'object' && Object.keys(this.filterCriteriaForDevices[property]).length) {
        queryArr.push(this.locationQueryGen(this.filterCriteriaForDevices[property]))
      }
    }
   
    if (queryArr.length) {
      filter = {
        "filterCriteria": `{\"$and\":[{\"customer_id\":${this.selectedCustomer.customerId}},${queryArr}]}`
      }
      console.log("query array", filter);
      this.deviceController.getDeviceDetailsBySearchUsingPOST(filter, 0, 2000).subscribe((x: any) => {
        let devicesForfilter = x.content.map((y: any) => {
          return { ...y, isChecked: false }
        });

        this.devices = devicesForfilter;
        this.updatedDevicesFromMap.emit(this.devices)
        console.log("search devices in map", this.devices);

      })

      setTimeout(() => {
        this.loadMap();
      }, 500);

    } else {
      this.devices = []
    }
  }

  onGoClicked() {
    this.onFilter();
  }
}
