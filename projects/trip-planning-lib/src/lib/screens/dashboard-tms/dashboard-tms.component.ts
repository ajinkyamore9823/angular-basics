import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { PlanTripControllerService } from 'api-lib';
import { IntercomService, PaginationComponent, PopupComponent, TOASTER_TYPES } from 'common-lib';
import * as AtlasRest from "azure-maps-rest";
import * as Atlas from "azure-maps-control";
import { Subscription } from 'rxjs';
import { DeleteRouteConfirmationComponent } from '../../components/delete-route-confirmation/delete-route-confirmation.component';
import { TripDeleteSuccessComponent } from '../../components/trip-delete-success/trip-delete-success.component';
declare let FullscreenControl;
import * as utils from '../../utility'
import { TranslateService } from '@ngx-translate/core';
import * as atlas from 'azure-maps-control';

@Component({
  selector: 'dashboard-tms',
  templateUrl: './dashboard-tms.component.html',
  styleUrls: ['./dashboard-tms.component.scss']
})
export class DashboardTmsComponent implements OnInit, OnDestroy {
/*
    // jscpd:ignore-start
  */
  ROUTE_DASHBOARD = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.ROUTE_DASHBOARD';
  SORT_BY_START_DATE = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.SORT_BY_START_DATE';
  SORT_BY_START_LOCATION = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.SORT_BY_START_LOCATION';
  NONE = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.NONE';
  ROUTE_NAME = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.ROUTE_NAME';
  VEHICLES = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.VEHICLES';
  ROUTE_STATUS = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.ROUTE_STATUS';
  START_LOCATION = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.START_LOCATION';
  DESTINATION = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.DESTINATION';
  START_DATE_TIME = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.START_DATE_TIME';
  ACTION = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.ACTION';
  ROUTE_CANCEL_FAILED = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.ROUTE_CANCEL_FAILED';
  ROUTE_CANCEL_FAILED_DUE = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.ROUTE_CANCEL_FAILED_DUE';
  ACCESS_DENIED = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.ACCESS_DENIED';
  NOT_HAVE_PERMISSION = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.NOT_HAVE_PERMISSION';

  @ViewChild('myTable') table: any;
  searchText;
  ColumnMode = ColumnMode;
  mainContentOptions = {
    tabs: [this.ROUTE_DASHBOARD,"Dashboard"],
  };
  paginatedRows = [];
  rows = [];
  rows1 = [];
  searchSelectedModel: any;
  @ViewChild('ndgFPg') elPagination: any

  // pagination
  CURR_PAGE = 1;
  PAGES = 0;
  selectedPageSize = 10;
  pageSizeOptions = [
    { value: "5" },
    { value: "10" },
    { value: "15" },
    { value: "20" },
    { value: "25" },
  ];
  public allGeofenceMap: Atlas.Map;
  public selectedPickupData;
  public selectedDropData;
  public activeSlide = '';

  vehicleIcon: HTMLImageElement;
  tripDistance: number;
  stopsArr: any[] = []; // If you have stops

  selectedCustomerSubscription: Subscription;
  selectedCustomerId;
  sortFilterArray = [this.SORT_BY_START_DATE, this.SORT_BY_START_LOCATION,this.NONE];
  activeSortBy = '';
  totalTrips: number = 0;

  map!: atlas.Map;
  vehicleMarker!: atlas.HtmlMarker;
  
  dataSource!: atlas.source.DataSource;

  constructor(
    private planTripControllerService: PlanTripControllerService,
    private route: Router,
    private dialog: MatDialog,
    private intercom: IntercomService,
    private translateService: TranslateService
  ) { }
  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }


  mockPickupDropData() {
    // 🚕 Pune → Bangalore mock
    this.selectedPickupData = {
      position: { lon: 73.8567, lat: 18.5204 },
      name: 'Pune'
    };
    this.selectedDropData = {
      position: { lon: 77.5946, lat: 12.9716 },
      name: 'Bangalore'
    };
  }

  loadAllGeofenceMap1(isFromInitialScreen: boolean = true) {
    this.allGeofenceMap?.dispose();
    this.allGeofenceMap = new Atlas.Map('allgeofenceMap', {
      center: [this.selectedPickupData.position.lon, this.selectedPickupData.position.lat],
      language: 'en-US',
      view: 'Auto',
      keyboardInteraction: true,
      showFeedbackLink: false,
      autoResize: true,
      zoom: 6,
      authOptions: {
        authType: Atlas.AuthenticationType.subscriptionKey,
        subscriptionKey: '3FWH_Lw3lndw8Pe2af_3lOydNCwgN5Mp7oJjCGw94cA'
      }
    });
    this.allGeofenceMap.events.add('load', () => {
      this.allGeofenceMap.controls.add(new Atlas.control.ZoomControl(), {
        position: Atlas.ControlPosition.BottomRight
      });
      this.allGeofenceMap.controls.add(new FullscreenControl({
        style: 'auto'
      }), {
        position: Atlas.ControlPosition.BottomRight
      });
    });
    this.allGeofenceMap.events.add('ready', () => {
      this.allGeofenceMap.markers.clear();
      this.AddMarkers1(this.selectedPickupData, this.translateService.instant(this.START_LOCATION));
      this.AddMarkers1(this.selectedDropData, this.translateService.instant(this.DESTINATION));
      this.createRoute1();

    });

  }


  loadAllGeofenceMap2(isFromInitialScreen: boolean = true) {
    this.allGeofenceMap?.dispose();
    this.allGeofenceMap = new atlas.Map('allgeofenceMap', {
      center: [this.selectedPickupData.position.lon, this.selectedPickupData.position.lat],
      language: 'en-US',
      view: 'Auto',
      zoom: 5,
      authOptions: {
        authType: atlas.AuthenticationType.subscriptionKey,
        subscriptionKey: 'YOUR_SUBSCRIPTION_KEY'
      }
    });

    this.allGeofenceMap.events.add('load', () => {
      this.allGeofenceMap.controls.add(new atlas.control.ZoomControl(), {
        position: atlas.ControlPosition.BottomRight
      });

      this.allGeofenceMap.controls.add(new FullscreenControl({
        style: 'auto'
      }), {
        position: Atlas.ControlPosition.BottomRight
      });
    });

    this.allGeofenceMap.events.add('ready', () => {
      this.allGeofenceMap.markers.clear();
      this.AddMarkers1(this.selectedPickupData, 'Start');
      this.AddMarkers1(this.selectedDropData, 'Destination');
      this.createRoute1();
    });
  }

  AddMarkers1(element, locationType) {
    let markerColor = 'Blue';
    let markerClass = 'active-marker';
    if (locationType === 'Stop') {
      markerColor = 'Red';
      markerClass = 'red-marker';
    }

    let marker = new atlas.HtmlMarker({
      position: [element.position.lon, element.position.lat],
      htmlContent: `<div><div class='pin ${markerClass}'></div><div class='pulse'></div></div>`,
      pixelOffset: [5, -18],
      draggable: false,
      popup: new atlas.Popup({
        content: `<div class="atlas-popup">${locationType} : ${element.name}</div>`,
        pixelOffset: [0, -30]
      }),
    });

    this.allGeofenceMap.events.add('click', marker, () => {
      marker.togglePopup();
    });
    this.allGeofenceMap.events.add('mouseover', marker, () => {
      marker.togglePopup();
    });
    this.allGeofenceMap.events.add('mouseleave', marker, () => {
      marker.togglePopup();
    });
    this.allGeofenceMap.markers.add(marker);
  }

  createRoute1() {
    let pipeline = AtlasRest.MapsURL.newPipeline(new AtlasRest.MapControlCredential(this.allGeofenceMap));
    let routeURL = new AtlasRest.RouteURL(pipeline);

    let dataSource = new atlas.source.DataSource();
    this.allGeofenceMap.sources.add(dataSource);

    let startPoint = new atlas.data.Feature(new atlas.data.Point([this.selectedPickupData.position.lon, this.selectedPickupData.position.lat]), {
      title: 'Start'
    });
    let endPoint = new atlas.data.Feature(new atlas.data.Point([this.selectedDropData.position.lon, this.selectedDropData.position.lat]), {
      title: 'Destination'
    });

    let stops = [];
    this.stopsArr.forEach((stop, index) => {
      stops.push(new atlas.data.Feature(new atlas.data.Point([stop.position.lon, stop.position.lat]), {
        title: `Stop ${index + 1}`
      }));
      this.AddMarkers(stop, 'Stop');
    });

    dataSource.add([startPoint, ...stops, endPoint]);

    this.allGeofenceMap.layers.add(new atlas.layer.LineLayer(dataSource, null, {
      strokeColor: '#2272B9',
      strokeWidth: 5,
      lineJoin: 'round',
      lineCap: 'round'
    }), 'labels');

    this.allGeofenceMap.layers.add(new atlas.layer.SymbolLayer(dataSource, null, {
      textOptions: {
        textField: ['get', 'title'],
        offset: [0, 1.2]
      }
    }));

    let coordinates = [startPoint.geometry.coordinates, ...stops.map(stop => stop.geometry.coordinates), endPoint.geometry.coordinates];

    routeURL.calculateRouteDirections(AtlasRest.Aborter.timeout(10000), coordinates).then((directions) => {
      const geoJson = directions.geojson.getFeatures();
      const data = Array.isArray(geoJson) ? geoJson : geoJson.features;

      dataSource.add(data);

      const distanceInMeter = directions.routes[0].summary.lengthInMeters;
      this.tripDistance = distanceInMeter / 1000;

      const routeFeature = data.find(f => f.geometry.type === 'MultiLineString');
      if (!routeFeature) {
        console.error('No MultiLineString found in route directions.');
        return;
      }

      const routeLine = routeFeature.geometry.coordinates[0]; // ✅ take first line

      console.log('Route Line:', routeLine);

      this.addVehicleMarker(routeLine[0]);
      this.animateVehicle(routeLine);
    });
  }

  addVehicleMarker(position) {
    this.vehicleIcon = document.createElement('img');
    

    this.vehicleMarker = new atlas.HtmlMarker({
      position: position,
      text:'🚗'
    });

    this.allGeofenceMap.markers.add(this.vehicleMarker);
  }

  animateVehicle(routeLine) {
    let index = 0;

    const move = () => {
      if (index < routeLine.length) {
        const coord = routeLine[index];
        this.vehicleMarker.setOptions({ position: coord });

        if (index < routeLine.length - 1) {
          const next = routeLine[index + 1];
          const bearing = this.calculateBearing(coord, next);
          this.vehicleIcon.style.transform = `rotate(${bearing}deg)`;
        }

        index++;
        requestAnimationFrame(move);
      }
    };

    move();
  }

  calculateBearing(start, end) {
    const startLat = this.toRad(start[1]);
    const startLon = this.toRad(start[0]);
    const endLat = this.toRad(end[1]);
    const endLon = this.toRad(end[0]);

    const dLon = endLon - startLon;

    const y = Math.sin(dLon) * Math.cos(endLat);
    const x = Math.cos(startLat) * Math.sin(endLat) - Math.sin(startLat) * Math.cos(endLat) * Math.cos(dLon);
    const bearing = Math.atan2(y, x);
    return (this.toDeg(bearing) + 360) % 360;
  }

  toRad(deg) {
    return deg * Math.PI / 180;
  }

  toDeg(rad) {
    return rad * 180 / Math.PI;
  }

  ngOnInit(): void {
    this.activeSlide = this.ROUTE_DASHBOARD;
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data?.customerId
      if (this.selectedCustomerId) {
        this.getAllTrips();
      }
    });
    this.mockPickupDropData();
    this.loadAllGeofenceMap1();
  }

  

  createArrayForTable() {
    this.rows.forEach(ele => {
      ele['destination'] = ele.destPlaces[ele.destPlaces.length - 1];
      ele['location'] = ele.srcPlace.location;
    })


  }

  
  createPagination() {
    if (this.rows.length) {
      this.paginatedRows = PaginationComponent.processPages(this.rows, this.PAGES, this.selectedPageSize)
      this.PAGES = this.paginatedRows.length;
      this.CURR_PAGE = 1;
    } else {
      this.paginatedRows = [[]];
      this.PAGES = this.paginatedRows.length;
      this.CURR_PAGE = 1;
    }

  }

  refreshData() {
    this.rows = [];
    this.createPagination();
  }

  getAllTrips() {
    this.refreshData()
    this.planTripControllerService.getAllPlanTripsBycustomerIdUsingGET(this.selectedCustomerId).subscribe((res) => {
      this.rows = res[0].tripDetails;
      this.createArrayForTable();
      this.createPagination();
      this.updateTotalTripsCount();
    })


  }

  afterSelectingPageSize(event) {
    this.selectedPageSize = event.value;
    this.resetSelection(); 
    this.createPagination();
  }

  resetSelection() {
    const currentPageRows = this.paginatedRows[this.CURR_PAGE - 1];
    currentPageRows.forEach(row => {
      row.isSelected = false; 
    });
  }

  afterPageSelected(page: any) {
    this.CURR_PAGE = page;
  }


  toggleExpandRow(row) {
    this.table.rowDetail.toggleExpandRow(row);
  }

  onDetailToggle(event) {
  }

  onCreateTripClick() {
    this.route.navigateByUrl('/screens/driver-mgmt/assign-trip');
  }

  // when user clicks on change driver link in perticular row
  onDriverChange(row, innerRow) {
    const reqData = {
      vin: innerRow.vin,
      makeAndModel: innerRow.make + ' ' + innerRow.model,
      tripId: row.tripId
    };
    this.route.navigate(
      ['/screens/driver-mgmt/assign-driver'],
      { queryParams: reqData }
    );
  }

  getColorClass(value) {
    switch (value) {
      case 'Completed': {
        return 'color-green';
      }
      case 'In-Progress': {
        return 'color-blue'
      }
      case 'Planned': {
        return 'color-yellow'
      }
      case 'Cancelled': {
        return 'color-red'
      }
    }
  }

  onEditClick(row) {
    // if status is "In-Progress" or "Completed" then do not redirect user to edit page
    // if (row?.tripStatus === 'In-Progress' || row?.tripStatus === 'Completed') {
    //   return false;
    // }
    
    const reqData = {
      tripId: row?.tripId,

    };
    this.route.navigate(
      ['/screens/driver-mgmt/edit-trip-vehicle-details'],
      { queryParams: reqData }
    );
  }

  public onDeleteClick(row) {

    if (row.tripStatus === 'In-Progress') {
      return false;
    }
    const dialogRef = this.dialog.open(DeleteRouteConfirmationComponent, {
      data: {
        selectedNoOfVehicle: 1,
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.planTripControllerService.deletePlannedTripByTripIdUsingDELETE(row.tripId).subscribe((resp: any) => {
          const msg = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.CREATE_ROUTE.ROUTES_DELETED_SUCCESSFULLY';
          this.intercom.showToaster(msg, '', TOASTER_TYPES.SUCCESS);
          this.getAllTrips();
        }, (err) => {
          let errorDetail = err?.error?.detail||'undefined';
          let title = this.translateService.instant(this.ROUTE_CANCEL_FAILED);
          let desc = this.translateService.instant(this.ROUTE_CANCEL_FAILED_DUE, { errorDetail });
          if (err.status === 403) {
            title = this.translateService.instant(this.ACCESS_DENIED);
            desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
          }
          this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
        });
      }
    })

  }
  
  public createRoute() {
    //Use MapControlCredential to share authentication between a map control and the service module.
    let pipeline = AtlasRest.MapsURL.newPipeline(new AtlasRest.MapControlCredential(this.allGeofenceMap));

    //Construct the RouteURL object
    let routeURL = new AtlasRest.RouteURL(pipeline);

    //Wait until the map resources are ready.

    let dataSource = new Atlas.source.DataSource();
    this.allGeofenceMap.sources.add(dataSource);

    //Create the GeoJSON objects which represent the start and end points of the route.
    let startPoint = new Atlas.data.Feature(new Atlas.data.Point([this.selectedPickupData.lng, this.selectedPickupData.lat]),
      {
        // title: "Pune",
        // icon: "pin-blue"
      });

    let endPoint = new Atlas.data.Feature(new Atlas.data.Point([this.selectedDropData.lng, this.selectedDropData.lat]),
      {
        // title: "Pune",
        // icon: "pin-round-blue"
      });

    //Add the data to the data source.
    dataSource.add([startPoint, endPoint]);

    //Create a layer for rendering the route line under the road labels.
    this.allGeofenceMap.layers.add(new Atlas.layer.LineLayer(dataSource, null, {
      strokeColor: '#2272B9',
      strokeWidth: 5,
      lineJoin: 'round',
      lineCap: 'round'
    }), 'labels');

    //Create a layer for rendering the start and end points of the route as symbols.
    this.allGeofenceMap.layers.add(new Atlas.layer.SymbolLayer(dataSource, null, {
      iconOptions: {
        image: ['get', 'icon'],
        allowOverlap: true,
        ignorePlacement: true
      },
      textOptions: {
        textField: ['get', 'title'],
        offset: [0, 1.2]
      },
      filter: ['any', ['==', ['geometry-type'], 'Point'], ['==', ['geometry-type'], 'MultiPoint']] //Only render Point or MultiPoints in this layer.
    }));

    //Get the coordnates of the start and end points.
    let coordinates = [
      startPoint.geometry.coordinates,
      endPoint.geometry.coordinates
    ];

    //Calculate a route.
    routeURL.calculateRouteDirections(AtlasRest.Aborter.timeout(10000), coordinates).then((directions) => {
      //Get the route data as GeoJSON and add it to the data source.
      let data = directions.geojson.getFeatures();
      dataSource.add(data);
      const distanceInMeter = directions.routes[0].summary.lengthInMeters;
      this.tripDistance = distanceInMeter / 1000;
    });

  }

  // Load map 
  
  public loadAllGeofenceMap(row) {

    this.selectedPickupData = row.srcPlace;
    this.selectedDropData = row.destination;

    this.allGeofenceMap = new Atlas.Map('allgeofenceMap', {
      center: [parseFloat(this.selectedPickupData.lng), parseFloat(this.selectedPickupData.lat)],
      language: 'en-US',
      view: 'Auto',
      keyboardInteraction: true,
      showFeedbackLink: false,
      autoResize: true,
      zoom: 5,
      authOptions: {
        authType: Atlas.AuthenticationType.subscriptionKey,
        subscriptionKey: '3FWH_Lw3lndw8Pe2af_3lOydNCwgN5Mp7oJjCGw94cA'
      }
    });
    this.allGeofenceMap.events.add('load', () => {
      this.allGeofenceMap.controls.add(new Atlas.control.ZoomControl(), {
        position: Atlas.ControlPosition.BottomRight
      });
      this.allGeofenceMap.controls.add(new FullscreenControl({
        style: 'auto'
      }), {
        position: Atlas.ControlPosition.BottomRight
      });
    });
    this.allGeofenceMap.events.add('ready', () => {
      this.allGeofenceMap.markers.clear();
      this.AddMarkers(this.selectedPickupData, 'Start Location');
      this.AddMarkers(this.selectedDropData, 'Destination');
      this.createRoute();
    });
  }

  public AddMarkers(element, locationType) {
    const markerColor = 'Blue';
    let markers = new Atlas.HtmlMarker({
      position: [element.lng, element.lat],
      htmlContent: `<div><div class='pin active-marker'></div><div class='pulse'></div></div>`,
      pixelOffset: [5, -18],
      draggable: false,
      popup: new Atlas.Popup({
        content: `<div class="atlas-popup2">${locationType} : ${element.location} </div>`,
        pixelOffset: [0, -30]
      }),
    });

    this.allGeofenceMap.events.add('click', markers, () => {
      this.onClickMarker();
    });
    this.allGeofenceMap.events.add('mouseover', markers, () => {
      markers.togglePopup();
    });
    this.allGeofenceMap.markers.add(markers);
  }


  public onClickMarker() {
    console.log('marker click');
  }

  public closeMap() {
    // this.allGeofenceMap.popups.clear();
    // this.allGeofenceMap.markers.clear();
    // this.allGeofenceMap.sources.clear();
    this.allGeofenceMap.clear();
  }


  // when user search trip by trip name
  updateTotalTripsCount() {
    this.totalTrips = this.rows.length;
  }

  updateSearchModel($event: string) {
    const text = $event.toLowerCase();
    if (text) {
      this.rows1 = this.rows.filter((x: any) => x.tripName.toLowerCase().includes(text));
      this.paginatedRows = PaginationComponent.processPages(this.rows1, 0, this.selectedPageSize);
      this.PAGES = this.paginatedRows.length;
      this.CURR_PAGE = 1;
      
      this.totalTrips = this.rows1.length; // Update total trips based on filtered results

      if (this.rows1.length === 0) {
        this.paginatedRows = [[]];
      }
    } else {
      this.rows1 = this.rows;
      this.createPagination();
      
      this.totalTrips = this.rows.length; // Reset to total number of trips
    }

    this.activeSortBy = '';

    if (this.elPagination) {
      this.elPagination.resetPage();
    }
  }

  selectAll(event) {
    const currentPageRows = this.paginatedRows[this.CURR_PAGE - 1];
    const visibleRows = Math.min(currentPageRows.length, this.selectedPageSize); 
  
   
    if (event.checked && this.selectedPageSize < currentPageRows.length) {
      event.checked = false; 
    }
  
    currentPageRows.forEach(row => {
      if (row.tripStatus !== 'In-Progress') {
        row.isSelected = event.checked;
      }
    });
  }


  isAllSelected() {
    const currentPageRows = this.paginatedRows[this.CURR_PAGE - 1];
    if(currentPageRows?.length){
      return currentPageRows?.filter(row => row.tripStatus !== 'In-Progress')?.every(row => row.isSelected);
    }else{
      return false;
    }
  }



  public deleteSelectedTrips() {
    let selectedTripArr = [];
    let selectedTripIds = [];

    selectedTripArr = this.rows.filter(item => item.isSelected);
    if (selectedTripArr.length > 0) {
      selectedTripIds = selectedTripArr.map(item => item.tripId);
    }

    // convert array to string
    const reqPayload = selectedTripIds.toString();

    if (selectedTripArr.length > 0) {
      const dialogRef = this.dialog.open(DeleteRouteConfirmationComponent, {
        data: {
          selectedNoOfVehicle: selectedTripArr.length,
        }
      });

      dialogRef.afterClosed().subscribe(result => {
        if (result) {
          this.planTripControllerService.deletePlannedTripsByTripIdsUsingDELETE(reqPayload).subscribe((resp: any) => {
            const msg = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.CREATE_ROUTE.ROUTES_DELETED_SUCCESSFULLY';
            this.intercom.showToaster(msg, '', TOASTER_TYPES.SUCCESS);
              this.getAllTrips();
          }, (err) => {
            let errorDetail = err?.error?.detail||'undefined';
            let title = this.translateService.instant(this.ROUTE_CANCEL_FAILED);
            let desc = this.translateService.instant(this.ROUTE_CANCEL_FAILED_DUE, { errorDetail });
            if (err.status === 403) {
              title = this.translateService.instant(this.ACCESS_DENIED);
              desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
            }
            this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
          });
        }
      });
    }

  }

  afterTabSelected(tab) {
    this.activeSlide = tab;
  }

  filterClickHandle(e){
    this.activeSortBy = e;
    // 'Sort by vehicle type', 'Sort by Start Date', 'Sort by Start Location', 'None'
    let key = '';
    if (this.activeSortBy === 'Sort by vehicle type') {
      key = 'vehicleType';
    } else if (this.activeSortBy === this.SORT_BY_START_DATE) {
      key = "tripStartTime";
    } else if (this.activeSortBy === this.SORT_BY_START_LOCATION) {
      key = "location";
    } else if (this.activeSortBy === this.NONE) {
      // this.getAllTrips();
      this.paginatedRows = PaginationComponent.processPages(this.rows, this.PAGES, this.selectedPageSize);
      this.rows1 = [this.rows];
      this.PAGES = this.paginatedRows.length;
      this.CURR_PAGE = 1;
      this.searchSelectedModel = '';
      return false;
    }

    let sortArr = [];
    sortArr = [...this.rows];

      utils.sortAscTable(sortArr, key);
      
      this.paginatedRows = PaginationComponent.processPages(sortArr, this.PAGES, this.selectedPageSize);
      this.rows1 = [...sortArr];
      this.PAGES = this.paginatedRows.length;
      this.CURR_PAGE = 1;
      // this.updateSearchModel(this.searchSelectedModel)
      this.searchSelectedModel = '';
    
  }

}
/*
    // jscpd:ignore-end
  */
