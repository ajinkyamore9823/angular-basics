import { ChangeDetectorRef, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { DriverScoreControllerService, PlanTripControllerService, TblVehicleLocationResourceService, TripManagementResourceService } from "api-lib";
import { FileParserService, IntercomService, PaginationComponent, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { Subscription } from 'rxjs';
import { ChangeDriverConfirmationComponent } from '../../../components/change-driver-confirmation/change-driver-confirmation.component';
import * as AtlasRest from "azure-maps-rest";
import * as Atlas from "azure-maps-control";
import { WashingBookingPopupComponent } from '../../../components/washing-booking-popup/washing-booking-popup.component';
declare let FullscreenControl;
import { NgxSpinnerService } from 'ngx-spinner';
// import * as turf from '@turf/turf';

@Component({
  selector: 'lib-scb-create-trip-details',
  templateUrl: './scb-create-trip-details.component.html',
  styleUrls: ['./scb-create-trip-details.component.scss']
})

export class ScbCreateTripDetailsComponent implements OnInit, OnDestroy {
  /*
      // jscpd:ignore-start
    */
  ROUTE_NAME = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.ROUTE_NAME';
  MAKE_MODEL = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.MAKE_MODEL';
  REGISTRATION_NO = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.REGISTRATION_NO';
  VIN = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.VIN';
  DRIVER_SCORE = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.DRIVER_SCORE';
  DRIVER = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.DRIVER';
  PLEASE_WAIT = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.PLEASE_WAIT';
  UNMAP_IN_PROGRESS = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.UNMAP_IN_PROGRESS';
  SUCCESS = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.SUCCESS';
  VEHICLE_UNMAP_SUCCESS = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.VEHICLE_UNMAP_SUCCESS';
  DRIVER_CHANGE_PROGRESS = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.DRIVER_CHANGE_PROGRESS';
  CHANGED_SUCCESS = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.CHANGED_SUCCESS';
  VEHICLE_UNMAP_FAILED = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.VEHICLE_UNMAP_FAILED';
  VEHICLE_UNMAP_FAILED_DUE = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.VEHICLE_UNMAP_FAILED_DUE';
  ACCESS_DENIED = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.ACCESS_DENIED';
  NOT_HAVE_PERMISSION = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.NOT_HAVE_PERMISSION';
  CHANGE_DRIVER_FAILED = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.CHANGE_DRIVER_FAILED';
  CHANGE_DRIVER_FAILED_DUE = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.CHANGE_DRIVER_FAILED_DUE';

  CREATE_ROUTE = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.CREATE_ROUTE.CREATE_ROUTE';
  MAKE_AND_MODEL = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.MAKE_AND_MODEL';
  DRIVER_NAME = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.CREATE_ROUTE.DRIVER_NAME';
  ERROR_TITLE = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.CREATE_ROUTE.ERROR_TITLE';
  ROUTE_START_ERROR = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.CREATE_ROUTE.ROUTE_START_ERROR';
  SELECT_VALID_STOP = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.CREATE_ROUTE.SELECT_VALID_STOP';
  START_END_CANNOT_SAME = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.CREATE_ROUTE.START_END_CANNOT_SAME';
  SELECT_VALID_START_END = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.CREATE_ROUTE.SELECT_VALID_START_END';
  STOP_NAME_EXIST = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.CREATE_ROUTE.STOP_NAME_EXIST';
  START_DESTINATION_CANNOT_SAME = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.CREATE_ROUTE.START_DESTINATION_CANNOT_SAME';
  SELECT_VALID_START_DESTINATION = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.CREATE_ROUTE.SELECT_VALID_START_DESTINATION';
  DRIVER_ALREADY_ASSIGNED = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.CREATE_ROUTE.DRIVER_ALREADY_ASSIGNED';
  SELECT_VALID_STOP_LOCATION = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.CREATE_ROUTE.SELECT_VALID_STOP_LOCATION';
  VALID_START_DESTINATION = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.CREATE_ROUTE.VALID_START_DESTINATION';
  INVALID_DATE = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.INVALID_DATE';
  PAST_DATE_SELECTED = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.PAST_DATE_SELECTED';
  START_LOCATION = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.START_LOCATION';
  DESTINATION = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.DESTINATION';
  STOP = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.STOP';
  INVALID_FILE_TITLE = 'COMMON.INVALID_FILE_TITLE';
  PLEASE_SELECT_PDF_FILE = 'COMMON.PLEASE_SELECT_PDF_FILE';
  NO_FILE_SELECTED = 'COMMON.NO_FILE_SELECTED';
  NO_FILE_SELECTED_MESSAGE = 'COMMON.NO_FILE_SELECTED_MESSAGE';


  public mainContentOptions = {
    tabs: [this.ROUTE_NAME]
  };
  public activeSlide = this.ROUTE_NAME;
  breadcrumb = 'Vehicle Management > Vehicle Monitoring > Summary > Route Dashboard';

  public ColumnMode = ColumnMode;
  public rows = [];
  public rows1 = [];
  public searchText = '';
  public data: any;
  public tripDetails: any = [];
  public selectedVins = [];
  public selectedDrivers = [];
  public selectedVinsAndDriver: any = [];
  public driverList = [];
  public driverListOriginal = [];
  public driverSearchText;
  public enableUpdateButton = false;
  public selectedCustomerId;
  public selectedCustomerSubscription: Subscription;

  // table config
  public CURR_PAGE = 1;
  public PAGES = 10;
  public selectedPageSize = 10;
  public paginatedRows = [];
  public pageSizeOptions = [
    { value: "5" },
    { value: "10" },
    { value: "15" },
    { value: "20" },
    { value: "25" },
  ];

  scbMapData;

  selectedPickupData;
  selectedDropData;

  stopsArr = [];
  tripDistance;
  poiAndVanDataArray = [];

  scbMap: Atlas.Map;
  poiList = [];
  washingCenterList = []
  vanList = [];
  isEditMode = false;
  public file: any;
  public loading = false;
  vehicleId;
  isCetificateAvailable = false;
  availableCertificates;
  washingEnum = 'Washing';
  poiEnum = 'POI';
  serviceVanEnum = 'ServiceVAN';
  vehicleConditions = [];
  vehicleCurrentLocation;
  isBookingAllow = false;

  // ----------------------------------------------

  popupRef: any;
  @ViewChild('popupTemp') popupTempRef: ElementRef;
  showPopup = false;
  scbMapDataRouteSource;
  scbMapDataMarkerSource;
  markerSymbolLayer: any;
  selectedPoint: any;

  // ----------------------------------------------


  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private dialog: MatDialog,
    private intercom: IntercomService,
    private planTripService: PlanTripControllerService,
    private driverScoreControllerService: DriverScoreControllerService,
    public changeDetectorRef: ChangeDetectorRef,
    private translateService: TranslateService,
    public fileParser: FileParserService,
    private tripManagementResourceService: TripManagementResourceService,
    private vehicleLocationResourceService: TblVehicleLocationResourceService,
    private ngxSpinnerService: NgxSpinnerService,
  ) {

  }

  ngOnDestroy(): void {
    this.selectedCustomerSubscription?.unsubscribe();
  }

  ngOnInit(): void {


    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      if (data && data?.customerId) {
        this.selectedCustomerId = data.customerId;

        this.route.queryParams.subscribe(params => {
          this.isEditMode = params['is_edit'];
          this.vehicleId = params['vehicleId'];
        });

        this.route.params.subscribe(params => {
          if (params) {
            this.data = { ...params };
            this.getTripDetailsByTripId(this.data.tripId);
            this.getDriverList();
            this.getCertificates();
            this.getVehicleCondition();
            // this.initiateMap();
          }
        });
      }
    });
  }


  initiateMap() {
    this.changeDetectorRef.detectChanges();
    this.scbMap?.dispose();
    this.scbMap = new Atlas.Map('scbMapContainer', {
      center: [parseFloat(this.selectedPickupData.position.lon), parseFloat(this.selectedPickupData.position.lat)],
      language: 'en-US',
      view: 'Auto',
      keyboardInteraction: true,
      showFeedbackLink: false,
      autoResize: true,
      zoom: 5.5,
      authOptions: {
        authType: Atlas.AuthenticationType.subscriptionKey,
        subscriptionKey: '3FWH_Lw3lndw8Pe2af_3lOydNCwgN5Mp7oJjCGw94cA'
      }
    });

    this.scbMap.events.add('load', () => {
      this.scbMap.imageSprite.add('start-pin', 'assets/img/scb/scb-map-start-pin.svg');
      this.scbMap.imageSprite.add('dest-pin', 'assets/img/scb/scb-map-end-pin.svg');
      this.scbMap.imageSprite.add('poi-pin', 'assets/img/scb/scb-poi-pin.svg');
      this.scbMap.imageSprite.add('selected-poi-pin', 'assets/img/scb/scb-poi-pin.svg');
      this.scbMap.imageSprite.add('service-van', 'assets/img/scb/scb-service-van.svg');
      this.scbMap.imageSprite.add('selected-washing-pin', 'assets/img/scb/scb-blue-round-pin.svg');
      this.scbMap.imageSprite.add('washing-pin', 'assets/img/scb/scb-blue-round-pin.svg');
      this.scbMap.imageSprite.add('current-location', 'assets/img/scb/vehicle_current_loc.png');

    });

    this.scbMap.events.add('ready', () => {


      let vaControls = this.scbMap.controls.getControls();
      this.scbMap.controls.remove(vaControls);
      this.scbMap.controls.add(new Atlas.control.ZoomControl(), {
        position: Atlas.ControlPosition.BottomLeft
      });
      this.scbMap.controls.add(new FullscreenControl({
        style: 'auto'
      }), {
        position: Atlas.ControlPosition.BottomLeft
      });

      this.scbMap.markers.clear();

      this.crateRoute();

      this.AddMarkers(this.selectedPickupData, 'start-pin');
      this.AddMarkers(this.selectedDropData, 'dest-pin');

      if (this.isEditMode) {
        this.AddMarkers(this.vehicleCurrentLocation, 'current-location');
      }

      this.addPoiIntoMap();
      this.addWashingCenterIntoMap();
      this.addServiceVanIntoMap();

      // ✅ Auto-fit to all key markers (pickup, drop, vehicle, etc.)
      const positions: any[] = [];

      if (this.selectedPickupData?.position) {
        positions.push([
          parseFloat(this.selectedPickupData.position.lon),
          parseFloat(this.selectedPickupData.position.lat)
        ]);
      }

      if (this.selectedDropData?.position) {
        positions.push([
          parseFloat(this.selectedDropData.position.lon),
          parseFloat(this.selectedDropData.position.lat)
        ]);
      }

      if (this.isEditMode && this.vehicleCurrentLocation?.position) {
        positions.push([
          parseFloat(this.vehicleCurrentLocation.position.lon),
          parseFloat(this.vehicleCurrentLocation.position.lat)
        ]);
      }

      if (positions.length > 0) {
        const bounds = Atlas.data.BoundingBox.fromPositions(positions);
        this.scbMap.setCamera({
          bounds,
          padding: 80
        });
      }
    });
  }


  crateRoute() {
    // Use MapControlCredential to share authentication between a map control and the service module.
    let pipeline = AtlasRest.MapsURL.newPipeline(new AtlasRest.MapControlCredential(this.scbMap));

    // Construct the RouteURL object
    let routeURL = new AtlasRest.RouteURL(pipeline);

    // Wait until the map resources are ready.
    this.scbMapDataRouteSource = new Atlas.source.DataSource();
    this.scbMap.sources.add(this.scbMapDataRouteSource);

    this.scbMapDataMarkerSource = new Atlas.source.DataSource();
    this.scbMap.sources.add(this.scbMapDataMarkerSource);

    this.markerSymbolLayer = new Atlas.layer.SymbolLayer(this.scbMapDataMarkerSource, 'icon-marker', {
      iconOptions: {
        image: ['get', 'icon'],
        anchor: 'center',
        ignorePlacement: true,
        allowOverlap: true,
        size: 1
      },
      textOptions: {
        ignorePlacement: true,
        allowOverlap: true
      },
      fadeDuration: 0,
      filter: ['!', ['has', 'point_count']] // Filter out clustered points from this layer.
    });

    this.scbMap.layers.add([
      new Atlas.layer.SymbolLayer(this.scbMapDataMarkerSource, 'symbol-layer', {
        iconOptions: {
          image: 'none',
        },
        textOptions: {
          textField: ['get', 'point_count_abbreviated'],
          offset: [0, 0],
          color: 'white'
        }
      }),
      this.markerSymbolLayer
    ]);

    let startPoint = new Atlas.data.Feature(
      new Atlas.data.Point([parseFloat(this.selectedPickupData.position.lon), parseFloat(this.selectedPickupData.position.lat)]),
      { title: this.translateService.instant(this.START_LOCATION) }
    );

    let endPoint = new Atlas.data.Feature(
      new Atlas.data.Point([parseFloat(this.selectedDropData.position.lon), parseFloat(this.selectedDropData.position.lat)]),
      { title: this.translateService.instant(this.DESTINATION) }
    );

    let stops = [];
    this.stopsArr.forEach((stop, index) => {
      stops.push(
        new Atlas.data.Feature(
          new Atlas.data.Point([parseFloat(stop.position.lon), parseFloat(stop.position.lat)]),
          {}
        )
      );

      let obj = {
        'SELECTED-POI': 'selected-poi-pin',
        'SELECTED-Washing': 'selected-washing-pin'
      };
      this.AddMarkers(stop, obj[stop.placeType]);
    });

    // Add the data to the data source.
    this.scbMapDataRouteSource.add([startPoint, ...stops, endPoint]);

    // Create a layer for rendering the route line under the road labels.
    this.scbMap.layers.add(new Atlas.layer.LineLayer(this.scbMapDataRouteSource, null, {
      strokeColor: '#0037FF',
      strokeWidth: 4,
      lineJoin: 'round',
      lineCap: 'round'
    }), 'labels');

    // Create a layer for rendering the start, stops, and end points of the route as symbols.
    this.scbMap.layers.add(new Atlas.layer.SymbolLayer(this.scbMapDataRouteSource, null, {
      iconOptions: {
        image: ['get', 'icon'],
        allowOverlap: true,
        ignorePlacement: true
      },
      textOptions: {
        textField: ['get', 'title'],
        offset: [0, 1.2]
      },
      filter: ['any', ['==', ['geometry-type'], 'Point'], ['==', ['geometry-type'], 'MultiPoint']] // Only render Point or MultiPoints in this layer.
    }));

    // Get the coordinates of the start, stops, and end points.
    let coordinates = [startPoint.geometry.coordinates, ...stops.map(stop => stop.geometry.coordinates), endPoint.geometry.coordinates];

    const routeParams: any = {
      travelMode: 'truck',
    };
    // Calculate a route.
    routeURL.calculateRouteDirections(AtlasRest.Aborter.timeout(10000), coordinates,routeParams).then((directions) => {
      let data = directions.geojson.getFeatures();
      this.scbMapDataRouteSource.add(data);
      const distanceInMeter = directions.routes[0].summary.lengthInMeters;
      this.tripDistance = distanceInMeter / 1000;

      if (coordinates.length > 1) {
        const bounds = Atlas.data.BoundingBox.fromPositions(coordinates);
        this.scbMap.setCamera({
          bounds,
          padding: 80
        });
      }
    });
  }

  AddMarkers(element, markerType) {

    const point = new Atlas.Shape
      (new Atlas.data.Feature
        (new Atlas.data.Point
          ([element.position.lon, element.position.lat]),
          {
            icon: markerType,
            id: markerType,
            pointInformation: element,
          }
        )
      );

    // Add the symbol to the dataSource
    this.scbMapDataMarkerSource.add([point]);



    const popup = new Atlas.Popup({
      pixelOffset: [0, 0],
      fillColor: '#172A3F',
      closeButton: false,
    })
    this.popupRef = popup;
    const map2 = this.scbMap;
    const popupTemp = this.popupTempRef.nativeElement;
    const _this = this;

    this.scbMap.events.add('mouseover', this.markerSymbolLayer, function (e: any) {
      _this.selectedPoint = e.shapes[0].data.properties.pointInformation;
      popup.close();
      _this.changeDetectorRef.detectChanges();

      let closeButtonElement: HTMLDivElement | null = document.getElementById('customPopupClose') as HTMLDivElement;
      const popupContent: HTMLDivElement = _this.popupTempRef.nativeElement;

      let scbBookButtonElement: HTMLDivElement | null = document.getElementById('scb-map-book-btn') as HTMLDivElement;

      scbBookButtonElement?.addEventListener('click', () => {
        popup?.close();
        popupContent.style.visibility = 'hidden';
      });

      closeButtonElement?.addEventListener('click', () => {
        popup?.close();
        popupContent.style.visibility = 'hidden';
      });

      if (e.shapes && e.shapes.length > 0) {
        let coordinate;
        coordinate = e.shapes[0].getCoordinates();

        popup.setOptions({
          content: popupTemp,
          position: coordinate

        })
        // Open the popup.
        popup.open(map2);
        popupTemp.style.visibility = 'visible';

      }
    });

    // this.scbMap.events.add('mouseleave', this.markerSymbolLayer, function () {
    //   popup.close();
    // });





    // this.scbMap.events.add('click', marker, () => {
    //   // this.onClickMarker();
    // });
    // this.scbMap.events.add('mouseover', marker, () => {
    //   marker.togglePopup();
    // });
    // this.scbMap.events.add('mouseleave', marker, () => {
    //   marker.togglePopup();
    // });
    // this.scbMap.markers.add(marker);
  }

  addPoiIntoMap() {
    this.poiList.forEach(ele => {
      this.AddMarkers(ele, 'poi-pin')
    });
  }

  addWashingCenterIntoMap() {
    this.washingCenterList.forEach(ele => {
      this.AddMarkers(ele, 'washing-pin')
    });
  }

  addServiceVanIntoMap() {
    this.vanList.forEach(ele => {
      this.AddMarkers(ele, 'service-van');
    });
  }

  getTripDetailsByTripId(tripId) {

    this.planTripService.getTripByTripIdUsingGET(tripId).subscribe((res: any) => {
      this.tripDetails = res;
      this.manipulateResponseData();
      this.getPoiAndVanData();

    });
  }

  manipulateResponseData() {

    this.stopsArr = [];
    this.poiList = [];
    this.washingCenterList = [];
    this.vanList = [];

    //take last destPlace as destination.
    this.tripDetails['destination'] = this.tripDetails.destPlaces[this.tripDetails.destPlaces.length - 1];

    this.selectedVinsAndDriver = this.tripDetails.vehicleDriverMappings.map(ele => {
      return { vin: ele.vin, driverId: ele.driverId }
    });

    if (this.tripDetails.tripName) {
      let breadStr = 'Vehicle Management > Vehicle Monitoring > Summary > Route Dashboard > ';
      if (this.isEditMode) {
        breadStr = 'Vehicle Management > Vehicle Monitoring > On Going Trips > ';
      }
      this.breadcrumb = breadStr + this.tripDetails.tripName;
      this.mainContentOptions = {
        tabs: [this.tripDetails.tripName]
      };
      this.activeSlide = this.tripDetails.tripName;
    }


    this.selectedPickupData = {
      placeType: 'Start Location',
      name: this.tripDetails.srcPlace.location,
      position: {
        lat: this.tripDetails.srcPlace.lat,
        lon: this.tripDetails.srcPlace.lng,
      },
      ExpectedTime: this.tripDetails?.tripStartTime
    };

    this.selectedDropData = {
      placeType: 'Destination',
      name: this.tripDetails.destination.location,
      position: {
        lat: this.tripDetails.destination.lat,
        lon: this.tripDetails.destination.lng,
      },
      ExpectedTime: this.tripDetails?.tripEndTime
    }

    this.tripDetails.destPlaces.forEach(element => {
      let obj = {
        placeType: 'SELECTED-' + element.placeType,
        name: element.location,
        position: {
          lat: element.lat,
          lon: element.lng,
        },
        ExpectedTime: '10 Aug 2025, 09:35PM'
      }
      this.stopsArr.push(obj);
    });
    this.stopsArr.pop();

  }

  getPoiAndVanData() {

    this.tripManagementResourceService.getWorkshopDetailsUsingGET(this.data.tripId).subscribe(res => {
      this.poiAndVanDataArray = res;
      this.poiAndVanDataArray = this.poiAndVanDataArray.map(obj => ({
        ...obj,
        placeType: obj.type,
        position: {
          lat: obj.address.lat,
          lon: obj.address.lng,
          location: obj.address.location
        }
      }));
      this.createDataForVanAndPoi();

      if (this.isEditMode) {
        this.getVehicleCurrentLocation();
      }

    });

  }

  createDataForVanAndPoi() {
    this.poiAndVanDataArray.forEach(ele => {
      if (ele.placeType === this.poiEnum) {
        this.poiList.push(ele);
      } else if (ele.placeType === this.washingEnum) {
        this.washingCenterList.push(ele);
      } else if (ele.placeType === this.serviceVanEnum) {
        this.vanList.push(ele);
      }
    });

    if (!this.isEditMode) {
      this.initiateMap();
    }

  }

  count = 0.1;
  isCurrentLocationLoading = false;

  onRefreshClick() {
    this.isCurrentLocationLoading = true;
    this.count = this.count + 0.1;

    this.vehicleLocationResourceService.getVehicleLocationsByVinUsingGET(this.data.vin).subscribe(res => {
      const currentLocationMarker = this.scbMapDataMarkerSource.getShapes().find((shape: any) => {
        return shape.getProperties()?.id === 'current-location';
      });

      if (currentLocationMarker) {
        this.scbMapDataMarkerSource.remove(currentLocationMarker);
      }
      this.vehicleCurrentLocation = {
        vin: res[0].vin,
        lastUpdateOn: res[0].locationAt,
        position: {
          lat: res[0].latitude + this.count,
          lon: res[0].longitude + this.count
        },
        placeType: 'CURRENT_LOCATION'
      };
      this.AddMarkers(this.vehicleCurrentLocation, 'current-location');
      this.isCurrentLocationLoading = false;

    });
  }

  getVehicleCurrentLocation() {
    this.vehicleLocationResourceService.getVehicleLocationsByVinUsingGET(this.data.vin).subscribe(res => {
      this.vehicleCurrentLocation = {
        vin: res[0].vin,
        lastUpdateOn: res[0].locationAt,
        position: {
          lat: res[0].latitude + this.count,
          lon: res[0].longitude
        },
        placeType: 'CURRENT_LOCATION'
      };
      this.initiateMap();
    });
  }

  goToEditTripDetails() {
    const reqData = {
      tripId: this.data.tripId,
    };
    this.router.navigate(
      ['/screens/driver-mgmt/edit-trip-details'],
      { queryParams: reqData }
    );
  }

  goToDashboardPlanningTrip() {
    if (this.isEditMode) {
      this.router.navigate(['/screens/vehicle-mgmt/vehicle-monitoring'],
        { queryParams: { vin: this.data.vin } }
      );
    } else {
      this.router.navigate(
        ['/screens/driver-mgmt/tms-dashboard/' + this.data.vin],
        { queryParams: { vehicleId: this.vehicleId } }
      );
    }
  }

  getDriverList() {
    this.driverScoreControllerService.getDriverDetailsUsingGET(this.selectedCustomerId).subscribe(res => {
      this.driverList = res;
      this.driverListOriginal = res;
    })
  }

  onDriverSelect(event, row) {
    this.enableUpdateButton = true;
    let index = this.selectedVinsAndDriver.findIndex(ele => ele.vin === row.vin);
    this.selectedVinsAndDriver[index].driverId = event.value.driverId;


    this.selectedVins = this.selectedVinsAndDriver.map(ele => ele.vin);
    this.selectedDrivers = this.selectedVinsAndDriver.map(ele => ele.driverId);
  }

  filterDriver(event) {
    this.driverList = this.driverListOriginal.filter((ele: any) => ele.driverName.toLowerCase().includes(event.toLowerCase()));
  }

  onCloseDriver() {
    this.driverList = this.driverListOriginal;
    this.driverSearchText = '';
  }

  getValue(row) {
    let selectedInd = this.selectedVinsAndDriver.findIndex(ele => ele.vin === row.vin)
    if (selectedInd !== -1) {
      let driver = this.selectedVinsAndDriver[selectedInd].driverId;
      return this.driverListOriginal.filter(ele => ele.driverId === driver)[0];
    } else {
      return this.driverListOriginal.filter(ele => ele.driverId === row.driverId)[0];
    }
  }

  getLabelForDriver(row) {
    let selectedInd = this.selectedVinsAndDriver.findIndex(ele => ele.vin === row.vin)
    if (selectedInd !== -1) {
      let driver = this.selectedVinsAndDriver[selectedInd]?.driverId;
      return this.driverListOriginal.filter(ele => ele?.driverId === driver)[0]?.driverName;
    } else {
      return this.driverListOriginal.filter(ele => ele?.driverId === row?.driverId)[0]?.driverName;
    }
  }

  deleteVinFromTrip(row) {
    const updated_please_wait = this.translateService.instant(this.PLEASE_WAIT);
    const updated_unmap_in_progress = this.translateService.instant(this.UNMAP_IN_PROGRESS);
    const updated_success = this.translateService.instant(this.SUCCESS);
    const updated_vehicle_unmap_success = this.translateService.instant(this.VEHICLE_UNMAP_SUCCESS);

    const tripId = this.data?.tripId;
    const vin = row.vin;

    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.UNMAP_VEHICLE",
        description: 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.UNMAP_DESC',
        showLoading: false,
        showCompleted: false,
        showConfirm: true,
        type: TOASTER_TYPES.CONFIRMATION
      },
      disableClose: false
    });
    successPopup.afterClosed().subscribe((d) => {
      if (d?.data === "success") {
        this.intercom.showToaster(updated_please_wait, updated_unmap_in_progress, TOASTER_TYPES.LOADING, 20);
        this.planTripService.deleteTripVehicleMappingUsingDELETE(tripId, vin).subscribe((resp: any) => {
          this.intercom.showToaster(updated_success, updated_vehicle_unmap_success, TOASTER_TYPES.SUCCESS);
          this.ngOnInit();
        }, (err) => {
          let errorDetail = err?.error?.detail || 'undefined';
          let title = this.translateService.instant(this.VEHICLE_UNMAP_FAILED);
          let desc = this.translateService.instant(this.VEHICLE_UNMAP_FAILED_DUE, { errorDetail });
          if (err.status === 403) {
            title = this.translateService.instant(this.ACCESS_DENIED);
            desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
          }
          this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
        });
      } else {
      }
    });
  }

  updateVehicleDriverForTrip() {
    const updated_please_wait = this.translateService.instant(this.PLEASE_WAIT);
    const updated_driver_change_progress = this.translateService.instant(this.DRIVER_CHANGE_PROGRESS);
    const updated_changed_success = this.translateService.instant(this.CHANGED_SUCCESS);
    const updated_success = this.translateService.instant(this.SUCCESS);
    const tripId = this.data?.tripId;
    const driverDetailsReqObj = {
      'mappingStatus': 'M',
      'vehicleDriverMappings': this.selectedVinsAndDriver
    };

    const confirmationPopup = this.dialog.open(ChangeDriverConfirmationComponent, {
      data: {},
      disableClose: false
    });

    confirmationPopup.afterClosed().subscribe((result) => {
      if (result === true) {
        const loadingToast = this.intercom.showToaster(updated_please_wait, updated_driver_change_progress, TOASTER_TYPES.LOADING, 20);

        this.planTripService.updateVehicleDriverDetailsUsingPUT(driverDetailsReqObj, tripId).subscribe((res) => {
          // this.intercom.showToaster(updated_success, updated_changed_success, TOASTER_TYPES.SUCCESS);
          this.ngOnInit();
          this.enableUpdateButton = false;

          setTimeout(() => {
            this.dialog.closeAll();
            const successPopup = this.dialog.open(PopupComponent, {
              data: {
                title: updated_changed_success
              },
              disableClose: false
            });

            setTimeout(() => {
              successPopup.close();
            }, 3000);
          }, 2000);
        }, (err) => {
          let errorDetail = err?.error?.detail || 'undefined';
          let title = this.translateService.instant(this.CHANGE_DRIVER_FAILED);
          let desc = this.translateService.instant(this.CHANGE_DRIVER_FAILED_DUE, { errorDetail });
          if (err.status === 403) {
            title = this.translateService.instant(this.ACCESS_DENIED);
            desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
          }
          this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
        });
      } else {
      }
    });
  }





  goToEditVehiclesAndDrivers() {
    const reqData = {
      tripId: this.data.tripId,
    };
    this.router.navigate(
      ['/screens/driver-mgmt/edit-vehicles-driver'],
      { queryParams: reqData }
    );
  }


  openWashingConfirmationPopup(item) {
    const confirmWashingPopup = this.dialog.open(WashingBookingPopupComponent, {
      data: {
        routeName: item.name,
        address: item.address.location,
        timeSlot: item.allocatedSlots[0],
        service: item.type,
        teriff: item.tariff
      },
      disableClose: false
    });

    confirmWashingPopup.afterClosed().subscribe((res) => {
      if (res) {
        this.onBookClick(item);
      }
    })
  }

  washingBookingSuccessPopup() {
    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "Booking Successful",
        description: 'Your booking at Washing Center is Confirmed. Manage it from your dashboard.',
        showLoading: false,
        showCompleted: false,
        showConfirm: false,
        type: TOASTER_TYPES.SUCCESS
      },
      disableClose: false
    });
  }

  // file upload / drag and drop file
  onFileDropped(event) {
    const updated_invalid_file_title = this.translateService.instant(this.INVALID_FILE_TITLE);
    const updated_please_select_PDF_file = this.translateService.instant(this.PLEASE_SELECT_PDF_FILE);

    const fileList = event;
    if (fileList[0] !== undefined && fileList[0].type !== "application/pdf") {
      this.intercom.showToaster(updated_invalid_file_title, updated_please_select_PDF_file, TOASTER_TYPES.ERROR);
      return false;
    }
    this.file = fileList[0];
    if (this.file) {
      // this.uploadInfo.fileName = this.file.name.replace('.zip', '');
      const dialogRef = this.dialog.open(PopupComponent, {
        data: {
          title: 'COMMON.PROCESSING_TITLE',
          description: `COMMON.PROCESSING_DESCRIPTION`,
          fileName: this.file.name,
          showLoading: true,
          type: TOASTER_TYPES.LOADING
        }
      });
      dialogRef.disableClose = true;
      setTimeout(() => {
        dialogRef.close();
        this.uploadCertificate();
      }, 3000);
    }
  }

  onUploadClicked() {

    const inp = document.getElementById('file_input') as any;
    inp.click();
    inp.onchange = (event) => {
      if (inp.files && event.target.value !== '') {
        this.file = null;
        const fileList = inp.files;
        this.file = fileList[0];
        if (this.file) {
          const dialogRef = this.dialog.open(PopupComponent, {
            data: {
              title: this.file.name,
              description: 'COMMON.PROCESSING_TITLE',
              fileName: this.file.name,
              showLoading: true,
              type: TOASTER_TYPES.LOADING
            }
          });
          dialogRef.disableClose = true;
          setTimeout(() => {
            dialogRef.close();
            this.uploadCertificate();
          }, 3000);
        }
      }
    };
  }


  // upload certificate
  uploadCertificate() {
    const file = this.file;
    const documentType = 'cert';
    const tripId = this.data.tripId;
    const uploadedBy = 'admin';
    const vehicleId = this.vehicleId;
    this.ngxSpinnerService.show();

    this.tripManagementResourceService.uploadVehicleDocumentUsingPOST(
      documentType, tripId, uploadedBy, vehicleId, file).subscribe(
        (resp: any) => {
          this.ngxSpinnerService.hide();
          let title = 'Certificate uploaded successfully.';
          let desc = 'The uploaded certificate is now linked to the trip.';
          this.intercom.showToaster(title, desc, TOASTER_TYPES.SUCCESS);
          this.getCertificates();
        }, (err) => {
          this.ngxSpinnerService.hide();
          let errorDetail = err?.error?.detail || 'undefined';
          let title = 'Certificate upload failed.';
          let desc = 'Something went wrong while uploading the certificate. Please try again.';
          if (err.status === 403) {
            title = this.translateService.instant(this.ACCESS_DENIED);
            desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
          }
          this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
        }
      );

  }

  // get uploaded certificates
  getCertificates() {
    const tripId = this.data.tripId;
    this.tripManagementResourceService.getServiceCertificatesByTripIdUsingGET(tripId).subscribe(
      (resp: any) => {
        this.availableCertificates = resp;
        this.isCetificateAvailable = this.availableCertificates ? true : false;
      }, (err) => {
        let errorDetail = err?.error?.detail || 'undefined';
        console.error(err)
      }
    );
  }

  onBookClick(selectedPoint) {
    let requestBody = {
      "bookedBy": this.intercom.getPersist('userData')?.id,
      "bookedOn": this.tripDetails?.tripStartTime.split("T")[0],
      "poiId": selectedPoint.id,
      "service": selectedPoint.type,
      "tariff": selectedPoint.tariff,
      "timeslot": selectedPoint.allocatedSlots[0],
      "tripId": this.data.tripId
    }
    this.ngxSpinnerService.show();

    this.tripManagementResourceService.bookWashingCenterUsingPOST(requestBody).subscribe((resp: any) => {
      this.ngxSpinnerService.hide();
      this.getTripDetailsByTripId(this.data.tripId);
      this.washingBookingSuccessPopup();
    }, (error) => {
      this.ngxSpinnerService.hide();
      const paymentErrorPopup = this.dialog.open(PopupComponent, {
        data: {
          title: error.error.title,
          showLoading: false,
          showCompleted: false,
          showConfirm: false,
          type: TOASTER_TYPES.ERROR
        },
        disableClose: false
      });
    });
  }


  getVehicleCondition() {
    const tripId = this.data.tripId;
    const vehicleId = this.vehicleId;
    this.tripManagementResourceService.fetchVehicleConditionsUsingGET(tripId, vehicleId).subscribe(
      (resp: any) => {
        this.vehicleConditions = resp?.conditions;
        // if washing is there then only allow user for booking option
          this.isBookingAllow = this.vehicleConditions.some(element => element?.condition === 'Washing');
      }, (err) => {
        let errorDetail = err?.error?.detail || 'undefined';
        console.error(err)
      }
    );
  }

  onPaymentClick() {
    this.ngxSpinnerService.show();
    this.tripManagementResourceService.notifyTripPaymentUsingPOST(this.data.tripId, this.vehicleId).subscribe(res => {
      this.ngxSpinnerService.hide();
      const paymentSuccessPopup = this.dialog.open(PopupComponent, {
        data: {
          title: "Payment successful. Confirmation sent to your email.",
          description: 'Your booking is Confirmed. Manage it from your dashboard.',
          showLoading: false,
          showCompleted: false,          
          showConfirm: false,
          type: TOASTER_TYPES.SUCCESS
        },
        disableClose: false
      });

    }, (error) => {
      this.ngxSpinnerService.hide();
      const paymentErrorPopup = this.dialog.open(PopupComponent, {
        data: {
          title: error.error.title,
          showLoading: false,
          showCompleted: false,
          showConfirm: false,
          type: TOASTER_TYPES.ERROR
        },
        disableClose: false
      });
    });
  }




  createAllTripRoute() {
    // Use MapControlCredential to share authentication between a map control and the service module.
    let pipeline = AtlasRest.MapsURL.newPipeline(new AtlasRest.MapControlCredential(this.scbMap));

    // Construct the RouteURL object
    let routeURL = new AtlasRest.RouteURL(pipeline);

    // Wait until the map resources are ready.
    // let dataSource = new Atlas.source.DataSource();
    // this.scbMap.sources.add(dataSource);
    let startPointArr = [
      [52.56320756656716, 12.971485364213715],
      [52.56320104465921, 12.97178577160633],
      [51.540382484862995, 7.137733452516176],
      [51.500842601717466, 4.263560627375024],
      [48.2421546688607, 14.229375086733862],
      [48.579802244642785, 8.895900200800263],
      [46.101207159681294, 4.724622157798036],
      [44.10535403062325, 4.698445880999009],
      [49.7946433999952, 7.109956988742789],
      [52.81194126297914, 8.236681679568344],
      [48.473289761519055, 10.2765930843402],
      [49.69587988963756, 8.450586754272514],
      [49.44818140034475, 8.561881796589521],
      [49.44818140034475, 8.561881796589521],
      [51.06532073115382, 6.307043827353085],
      [51.540382484862995, 7.137658350668023],
      [51.54040250367199, 7.13783001203523],
      [48.89988335896395, 9.099154984917371],
      [48.89988335896395, 9.099154984917371],
      [48.641006786097385, 12.479062461613871]
    ]

    let endPointArr = [
      [52.37866441316811, 16.592834620027055],
      [52.37866441316811, 16.59313502741967],
      [51.57859425730057, 5.126345349629307],
      [48.472509575288335, 10.27638454682054],
      [49.057045431740754, 9.2674157100641],
      [45.6977905148694, 4.90292829696886],
      [43.36509939394796, 5.242557125889853],
      [51.15773258903774, 6.773207383891334],
      [52.412478992272455, 9.469602842763159],
      [52.412505169447826, 9.469441910231401],
      [49.961224206286914, 7.948392794766452],
      [50.9992191317773, 6.96142709966289],
      [50.8760824619773, 6.674839746274946],
      [50.85141238697155, 6.2395057922707995],
      [51.54030908248804, 7.137958758060638],
      [51.57861683374846, 5.1244707506260525],
      [48.7808564164558, 9.231134119848091],
      [49.10999409422403, 12.13102220713365],
      [48.20361168245534, 10.850349492833086],
      [49.05707355447028, 9.267308421709595]
    ];

    const routeColors = [
      '#FF0000', // Red
      '#00ADEF', // Blue
      '#39B54A', // Green
      '#F26522', // Orange
      '#8C1AFF', // Purple
      '#FFD600', // Yellow
      '#FF0099', // Pink
      '#00FFCC', // Aqua
      '#A52A2A', // Brown
      '#FFDEAD', // Navajo White
      '#008000', // Dark Green
      '#FF4500', // Orange Red
      '#1E90FF', // Dodger Blue
      '#FFD700', // Gold
      '#DC143C', // Crimson
      '#00CED1', // Dark Turquoise
      '#FF6347', // Tomato
      '#4B0082', // Indigo
      '#00FF00', // Lime
      '#000000'  // Black
    ];

    startPointArr.forEach((trip, index) => {

      let routeDataSource = new Atlas.source.DataSource();
      this.scbMap.sources.add(routeDataSource);


      // Create the GeoJSON objects which represent the start, stops, and end points of the route.
      let startPoint = new Atlas.data.Feature(new Atlas.data.Point([startPointArr[index][1], startPointArr[index][0]]), {
        title: this.translateService.instant(this.START_LOCATION)
      });
      let endPoint = new Atlas.data.Feature(new Atlas.data.Point([endPointArr[index][1], endPointArr[index][0]]), {
        title: this.translateService.instant(this.DESTINATION)
      });


      // Add the data to the data source.
      routeDataSource.add([startPoint, endPoint]);
      const strokeColor = routeColors[index]
      // Create a layer for rendering the route line under the road labels.
      this.scbMap.layers.add(new Atlas.layer.LineLayer(routeDataSource, null, {
        strokeColor: strokeColor,
        strokeWidth: 4,
        lineJoin: 'round',
        lineCap: 'round'
      }), 'labels');

      // Create a layer for rendering the start, stops, and end points of the route as symbols.
      this.scbMap.layers.add(new Atlas.layer.SymbolLayer(routeDataSource, null, {
        iconOptions: {
          image: ['get', 'icon'],
          allowOverlap: true,
          ignorePlacement: true
        },
        textOptions: {
          textField: ['get', 'title'],
          offset: [0, 1.2]
        },
        filter: ['any', ['==', ['geometry-type'], 'Point'], ['==', ['geometry-type'], 'MultiPoint']] // Only render Point or MultiPoints in this layer.
      }));

      // Get the coordinates of the start, stops, and end points.
      let coordinates = [startPoint.geometry.coordinates, endPoint.geometry.coordinates];

      // Calculate a route.
      routeURL.calculateRouteDirections(AtlasRest.Aborter.timeout(10000), coordinates).then((directions) => {
        // Get the route data as GeoJSON and add it to the data source.
        let data = directions.geojson.getFeatures();
        routeDataSource.add(data);
        const distanceInMeter = directions.routes[0].summary.lengthInMeters;
        this.tripDistance = distanceInMeter / 1000;
      });


    });

    this.vanList = [];
    this.vanList.push({
      name: '1st Van',
      position: {
        lat: 53.058014,
        lon: 14.274598,
        location: ' asas'
      }
    });
    this.vanList.push({
      name: '2st Van',
      position: {
        lat: 51.741228,
        lon: 14.640362,
        location: ' asas'
      }
    });

    this.addServiceVanIntoMap();




    const washingPois = [
      [52.394254, 14.400140],                    // w1
      [52.24711505491784, 15.531017104072042],   // w2
      [49.421337545207045, 11.188011735493667],  // w3
      [49.14270831095585, 9.214322303569476]     // w4
    ];

    this.washingCenterList = [];
    const washingCenters = washingPois.map((coords, idx) => ({
      id: idx + 1,
      name: `Washing Center ${idx + 1}`,
      type: this.washingEnum,
      position: {
        lat: coords[0],
        lon: coords[1],
        location: `Location ${idx + 1}`
      },
      timing: "Mon-Sat, 8 AM - 8 PM",
      tariff: `$${40 + idx * 10}/hr`,
      booked_slots: [`${8 + idx}:30 AM`],
      available_slots: [`${7 + idx}:00 AM`, `${9 + idx}:00 AM`]
    }));

    console.log(washingCenters);
    this.washingCenterList = [...washingCenters];
    this.addWashingCenterIntoMap()



  }

}


/*
   // jscpd:ignore-end
 */