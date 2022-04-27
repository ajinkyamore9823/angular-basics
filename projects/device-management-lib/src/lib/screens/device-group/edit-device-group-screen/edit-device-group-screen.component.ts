import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ErrorHandlingService, IntercomService, Page, PaginationComponent, TOASTER_TYPES } from 'common-lib';
import { Router } from '@angular/router';
import { DeviceControllerService, DeviceTypeControllerService,
         DeviceGroupControllerService, DeviceGroupDTO } from 'api-lib';
import { SelectionModel } from '@angular/cdk/collections';
import { MatTableDataSource } from '@angular/material/table';
import * as Atlas from 'azure-maps-control';
import * as AtlasDrawingTools from 'azure-maps-drawing-tools';
import * as _ from 'lodash';

declare let FullscreenControl;

@Component({
  selector: 'lib-edit-device-group-screen',
  templateUrl: './edit-device-group-screen.component.html',
  styleUrls: ['./edit-device-group-screen.component.scss']
})
export class EditDeviceGroupScreenComponent implements OnInit {

  constructor(
    private intercom: IntercomService,
    public errorHandlingService: ErrorHandlingService,
    private router: Router,
    private deviceTypeController: DeviceTypeControllerService,
    private deviceController: DeviceControllerService,
    private deviceGroupController: DeviceGroupControllerService,
  ) { }

  contentOptions = {
    createBtn: 'Save',
    cancleBtn: 'Cancel',
    tab: ['Edit Group'],
    onCreateClicked: this.saveDevice.bind(this),
    onCancleClicked: this.cancleClicked.bind(this)
  };

  editDeviceForm: FormGroup;
  selectedDeviceGroup;
  selectedDeviceGroupId: any;
  searchModel: string;
  content = []; // Rendred Content
  missedFields = [];
  filteredContents = null;

  deviceTypeOptions: object[] = [];
  deviceType: any = {};

  hardwareComponentsOptions: object[] = [];
  harwareComponent: any = false;
  harwarePosition: any = false;

  mapEnabled = false;
  showTable = false;

  displayedColumns: string[] = ['deviceId', 'logicalDeviceId', 'serialNo', 'connectionState', 'faultStatus', 'operationalStatus'];
  dataSource = new MatTableDataSource<any>();
  selection = new SelectionModel<any>(true, []);
  selectedCustomer;
  allComplete = false;
  remainingText = 250;
  value = '';

  map: Atlas.Map;
  mapKey: string;
  mapCenter: any;
  drawingManager: AtlasDrawingTools.drawing.DrawingManager;
  lng: any = [];
  lat: any = [];
  deviceTypeId;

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

  theme: any;
  isLoading = false;
  page = new Page();
  rows = [];

  groupCount: number;
  selectedDevicesId = [];
  preExitendDevices = [];

  // Pagination VARIABLES
  CURR_PAGE = 1;
  PER_PAGE = 5;
  PAGES = 1;

  cancleClicked() {
    this.onCancel();
  }

  valueChange(value) {
    this.remainingText = 250 - value.length;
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

  saveDevice() {
    if (!this.validate()) {
      console.log(this.editDeviceForm.hasError);
      this.intercom.showToaster('Please fill missing details', `Please fill information for ${this.missedFields.join(', ')} `, TOASTER_TYPES.ERROR);
      return;
    }
    if (this.editDeviceForm.invalid) {
      this.intercom.showToaster('Form validation failed', 'Please enter valid data for input fields', TOASTER_TYPES.ERROR);
      return;
    }

    if (this.getformControls()) {
      let params: DeviceGroupDTO | any;
      const logicalDeviceIds = (this.dataSource.data.filter(device => device.completed === true)).map(device => device.logicalDeviceId);
      console.log('Selected: ', logicalDeviceIds);
      params = {
        description: this.getformControls().deviceGroupDescription.value,
        logicalDeviceId: logicalDeviceIds,
        groupName: this.getformControls().deviceTypeName.value,
        groupId: this.selectedDeviceGroupId
      }
      console.log("Pyshed: ", params);
      // updateDeviceGroupUsingPost
      this.deviceGroupController.updateDeviceGroupUsingPOST(params).subscribe((resp) => {
        this.intercom.publish('selectedDeviceGroup', resp);
          let title = "Device Updated";
let desc = `Device updated successfully`;
      this.intercom.showToaster(title, desc, TOASTER_TYPES.SUCCESS);
        this.onCancel();
      },(err)=>{
                    let title = err?.error?.status;
let desc = `Update device failed due to "${err?.error?.message}"`;
if(err.status === 403){
  title = "Access Denied"
  desc = "Your current role doesn’t have permission to perform the respective action please contact the administrator"
}
      this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
      });
    }
  }

  ngOnInit(): void {
    this.intercom.setSelectedModule('device-mgmt');
    this.intercom.getISub('selectedCustomer').subscribe(customer => {
      this.selectedCustomer = customer;
    });
    this.selectedDeviceGroup = this.intercom.getPersist('selectedDeviceGroup');
    if (!this.selectedDeviceGroup && Object.keys(this.selectedDeviceGroup).length === 0){
      this.router.navigateByUrl('/screens/device-mgmt/view-device-group');
    }
    console.log('DDD:: ', this.selectedDeviceGroup);
    this.deviceTypeController.getDeviceTypesUsingGET(1, 100).subscribe((resp: any) => {
      this.deviceTypeOptions = resp.content;
    });
    this.editDeviceForm = new FormGroup({
      deviceTypeName: new FormControl(null,
        [Validators.required, Validators.pattern(new RegExp(/^(?=[a-zA-Z])([-. &_a-zA-Z]+[a-zA-Z])?$/)), Validators.maxLength(255), Validators.minLength(3)]),
      deviceGroupDescription: new FormControl(null,
        [Validators.required, Validators.pattern(new RegExp(/^(?=[a-zA-Z])([-. &_a-zA-Z]+[a-zA-Z])?$/)), Validators.maxLength(500), Validators.minLength(3)]),
    });
    this.editDeviceForm.patchValue({
      deviceTypeName: this.selectedDeviceGroup.groupName,
      deviceGroupDescription: this.selectedDeviceGroup.description
    });
    this.value = this.selectedDeviceGroup.description;
    this.valueChange(this.selectedDeviceGroup.description);
    this.groupCount = this.selectedDeviceGroup.totalDeviceCount;
    this.selectedDeviceGroupId = this.selectedDeviceGroup.deviceGroupId;
    if (this.selectedDeviceGroupId != null) {
      this.deviceGroupController.getDeviceGroupSummaryUsingGET(this.selectedDeviceGroup.deviceGroupId).subscribe((respd: any) => {
        console.log('DADSXC: ', respd, respd.content[0].deviceTypeId);
        this.deviceType = respd.content[0];
        this.deviceTypeId = respd.content[0].deviceTypeId;
        this.preExitendDevices = respd.content;
        this.selectedDevicesId = respd.content.map(d => d.logicalDeviceId);
        this.onGoClicked(true);
      });
    }
  }

  getformControls() {
    return this.editDeviceForm.controls;
  }

  validate() {
    this.missedFields = [];
    this.editDeviceForm.markAllAsTouched();
    if (this.getVal('deviceTypeName').length === 0 || this.getVal('deviceGroupDescription').length === 0) {
      return false;
    }
    return true;
  }
  getVal(key) {

    const v = this.editDeviceForm.get(key).value || '';
    console.log(key, v);
    if (v.length === 0) { this.missedFields.push(key); }
    return v;
  }

  onMapClicked() {
    console.log(this.mapEnabled);
    this.mapEnabled = !this.mapEnabled;
    setTimeout(() => { this.loadMap(); }, 500);
  }

  updateSearchModel(searched) {
    console.log(searched);
    if (searched.search === '' && searched.value.length === 0) {
      this.dataSource.data = this.content;
    } else {
      this.dataSource.data = searched.value;
    }
  }

  selectHandler(row: any) {
    this.selection.toggle(row);
  }

  afterSelectingDeviceType(label) {
    this.deviceType = label;
    this.deviceTypeController
      .getHardwareComponentsForDeviceTypeUsingGET(label.deviceTypeId)
      .subscribe(d => {
        this.hardwareComponentsOptions = d;
      });
  }


  afterSelectingHardwareComponent(label) {
    this.harwareComponent = label;
  }

  afterSelectingHardwarePosition(label) {
    this.harwarePosition = label;
  }

  onGoClicked(auto: boolean) {
    this.showTable = true;
    if (this.mapEnabled == true) {
      this.onFilter();
      let filter_criteria = {
        $and: [
          { device_type_id: this.deviceType.deviceTypeId },
          { location: { ...this.filterCriteria.$and[1].location } }
        ]
      };
      this.deviceGroupController.searchDevicesByFiterCriteriaUsingPOST({
        filterCriteria: JSON.stringify(filter_criteria)
      }).subscribe(resp => {
        this.dataSource = new MatTableDataSource<any>(resp);
        this.getDevicessByGeofence();
      });
    } else {
      const hardwareId = this.harwareComponent.hardwareId;
      const hardwarePosition = this.harwarePosition.hardwarePosition;
      console.log('DAWD: ', {
        customerId: this.selectedCustomer.customerId,
        deviceTypeId: this.deviceType.deviceTypeId,
        ...{
          hardwareId
        },
        ...{
          hardwarePosition
        }
      });
      this.deviceController.getDeviceDetailsBySearchCriteriaUsingPOST({
        // customerId: 2,
        customerId: this.selectedCustomer.customerId,
        deviceTypeId: this.deviceType.deviceTypeId,
        ...{
          hardwareId
        },
        ...{
          hardwarePosition
        }
      }).subscribe(d => {
        this.content = d.content;
        console.log('DataSource: ', d);
        this.PAGES = d.totalPages,
        this.PER_PAGE = d.size,
        this.dataSource = new MatTableDataSource<any>(d.content);
        if (auto === true) {
          this.preExitendDevices = this.preExitendDevices.map(d => Object({ ...d, completed: true}));
          console.log("PRE: ", this.preExitendDevices);
          this.dataSource.data = _.merge(this.dataSource.data, this.preExitendDevices);
          console.log('After: ', this.dataSource.data);
          // this.dataSource.data.forEach(t => {
          //   if (this.selectedDevicesId.includes(t.logicalDeviceId)) {
          //     t.completed = true;
          //   } else {
          //     t.completed = false;
          //   }
          //   return t;
          //   });
        }
      });
    }

  }

  afterPageSelected(page) {
    this.CURR_PAGE = page;
    const paginatedContent = PaginationComponent.processPages(this.dataSource.data, this.PAGES, this.PER_PAGE);
    this.dataSource.data = paginatedContent;
  }

  onCancel() {
    this.router.navigateByUrl('/screens/device-mgmt/view-device-group');
  }

  loadMap() {
    this.map = new Atlas.Map('geoFenceMap', {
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
          buttons: ['draw-circle', 'edit-geometry']
        })
      });

      this.getDevicessByGeofence();
    });
  }

  getDevicessByGeofence() {
    this.onClear();
    // Remove custom map layers if exists
    this.removeMapLayers();
    this.isLoading = true;
    console.log(this.filterCriteria);
    const responseData = [...this.dataSource.data];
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
        if (device.faultStatus != 'No Fault') {
          iconName = 'orange-vehicle-icon';
        } else if (device.operationalStatus != 'In Operation') {
          iconName = 'red-vehicle-icon';
        } else if (device.connectionState == 'Disconnected') {
          iconName = 'grey-vehicle-icon';
        } else {
          iconName = 'green-vehicle-icon';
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
    const source = this.drawingManager.getSource().toJson();
    console.log(source.features);
    if (source.features.length > 0) {
      const data = source.features[source.features.length - 1];
      console.log(data);

      if (data.geometry.coordinates) {
        this.filterCriteria.$and[1].location.lat = Number(data.geometry.coordinates[1]);
        this.filterCriteria.$and[1].location.long = Number(data.geometry.coordinates[0]);
      }
      if (data.properties.radius) {
        this.filterCriteria.$and[1].location.radius = data.properties.radius;
      }
      console.log(this.filterCriteria);
      // this.getVehiclesByGeofence();
    } else {
      // this.snackBarService.openSnackBar('Please select geo-fence in the map', 'error');
    }
  }

  onClear(isIdle?: boolean) {
    // code to clear drawn shapes
    if (this.drawingManager) {
      // if (isIdle) {
      //   this.drawingManager.setOptions({ mode: AtlasDrawingTools.drawing.DrawingMode.idle });
      // } else {
      //   this.drawingManager.setOptions({ mode: AtlasDrawingTools.drawing.DrawingMode.drawCircle });
      // }
      this.drawingManager.setOptions({
        mode: AtlasDrawingTools.drawing.DrawingMode.idle
      });
      this.drawingManager.getSource().clear();
    }
  }

  onResized(event) {
    this.map.resize();
  }

}
