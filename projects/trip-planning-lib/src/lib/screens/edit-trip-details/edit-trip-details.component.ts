import { ChangeDetectorRef,Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import * as AtlasRest from "azure-maps-rest";
import * as Atlas from "azure-maps-control";
import { ErrorHandlingService, IntercomService, PaginationComponent, PopupComponent, TOASTER_TYPES } from "common-lib";
import { FilterVehiclesResourceService, PlanTripControllerService } from 'api-lib';
import { ActivatedRoute, Router } from '@angular/router';
import { MatStepper } from '@angular/material/stepper';
import { TripSuccessPopupComponent } from '../../components/trip-success-popup/trip-success-popup.component';
import { MatDialog } from '@angular/material/dialog';
import * as moment_ from "moment";
import { TranslateService } from '@ngx-translate/core';
declare let FullscreenControl;
const moment = moment_;
/*
    // jscpd:ignore-start
  */
@Component({
  selector: 'lib-edit-trip-details',
  templateUrl: './edit-trip-details.component.html',
  styleUrls: ['./edit-trip-details.component.scss']
})
export class EditTripDetailsComponent implements OnInit {

  TRIP_BREADCRUMB = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.TRIP_BREADCRUMB';
  TRIP_DETAILS_BREADCRUMB = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.TRIP_DETAILS_BREADCRUMB';
  ROUTE_DETAILS_EDIT = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.ROUTE_DETAILS_EDIT';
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
  VALID_START_DESTINATION = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.CREATE_ROUTE.VALID_START_DESTINATION'
  INVALID_DATE = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.INVALID_DATE';
  PAST_DATE_SELECTED = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.PAST_DATE_SELECTED';
  ERROR = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.ERROR';

  public mainContentOptions = {
    tabs: [this.ROUTE_DETAILS_EDIT]
  };
  public activeSlide = this.ROUTE_DETAILS_EDIT;
  public vehicleForm: FormGroup;
  public showCal = false;
  public allGeofenceMap: Atlas.Map;
  public isFindBtnClick = false;
  public showCalForEndDate = false;
  public isCompValid: boolean = true;
  public isCompValidReturn = true;
  public filterCarType = false;
  public isListView: boolean = true;
  public totalDataSize;
  public mapSearchResultsPickUp = [];
  public mapSearchResultsDrop = [];
  public mapSearchURL: any;
  public selectedPickupData;
  public selectedDropData;
  public showErrorForSameLocation = false;
  public data: any;
  public tripDetails: any = [];
  public fromDate: any;
  public tripEndDate: any;
  public breadcrumb = 'Route Management > Route Dashboard > Route Name > Edit Route: Route details';
  public typeOneWay = 'oneway';
  public typeReturn = 'return';
  public typeCar = 'Car';
  public typeTruck = 'Truck';

  public stopsArr = [];
  public stopsArrAssign = [];
  public isMapView = false;
  public tripDistance;

  @ViewChild("mapSearchInputPickUp") public mapSearchInputPickUp: ElementRef;
  @ViewChild("mapSearchInputDrop") public mapSearchInputDrop: ElementRef;
  @ViewChild("fromDateTime") fromDateTimeEl: any;
  @ViewChild("tripEndDateTime") tripEndDateTime: any;
  @ViewChild("ndgFPg") elPagination: any;
  @ViewChild('stepper') private myStepper: MatStepper;

  constructor(
    private intercom: IntercomService,
    private formBuilder: FormBuilder,
    public errorHandlingService: ErrorHandlingService,
    private planTripControllerService: PlanTripControllerService,
    private dialog: MatDialog,
    private route: Router,
    private router: ActivatedRoute,
    private changeDetectorRef: ChangeDetectorRef,
    private translateService: TranslateService) {

    this.router.queryParams.subscribe(params => {
      if (params) {
        this.data = { ...params };
      }
    });
  }

  public ngOnInit(): void {
    this.getTripDetailsByTripId(this.data.tripId);
    this.createForm();
  }

  // get trip details by trip id
  public getTripDetailsByTripId(tripId) {
    this.planTripControllerService.getTripByTripIdUsingGET(tripId).subscribe(res => {
      this.tripDetails = res;
      this.setFormValues();
      let str1 = this.translateService.instant(this.TRIP_BREADCRUMB);
      let str2 = this.translateService.instant(this.TRIP_DETAILS_BREADCRUMB);

      this.breadcrumb = `${str1} ${this.tripDetails.tripName} ${str2}`;

    })
  }

  public createForm() {
    this.vehicleForm = this.formBuilder.group({
      tripName: [{ value: "", disabled: true }, Validators.required],
      pickUpName: ["", Validators.required],
      dropName: ["", Validators.required],
      returnPickUpName: [{ value: "", disabled: true }],
      returnDropName: [{ value: "", disabled: true }],
    });
  }

  // when user come to this page => it will set form values
  public setFormValues() {
    if (this.tripDetails) {
      this.vehicleForm.controls['tripName'].setValue(this.tripDetails?.tripName);
      this.vehicleForm.controls['pickUpName'].setValue(this.tripDetails?.srcPlace?.location);
      this.vehicleForm.controls['dropName'].setValue(this.tripDetails?.destPlaces[this.tripDetails.destPlaces.length - 1]?.location);
      this.fromDate = new Date(this.tripDetails?.tripStartTime);
      this.tripEndDate = this.tripDetails?.tripEndTime === null ? new Date() : new Date(this.tripDetails?.tripEndTime);
      this.stopsArr  = this.tripDetails.destPlaces.map(ele => {
        return {
          position:{
            lat:ele.lat,
            lon:ele.lng
          },
          name:ele.location,
          options:[],
        }
      });
      this.stopsArr.pop();
      const tempDestPlaces = {
        position: {
          lat: this.tripDetails.destPlaces[this.tripDetails.destPlaces.length-1].lat,
          lon: this.tripDetails.destPlaces[this.tripDetails.destPlaces.length-1].lng,
        },
        name: this.tripDetails.destPlaces[this.tripDetails.destPlaces.length-1].location
      }
      this.selectedDropData = tempDestPlaces;

      const tempSelectPlaces = {
        position: {
          lat: this.tripDetails.srcPlace.lat,
          lon: this.tripDetails.srcPlace.lng,
        },

        name: this.tripDetails.srcPlace.location
      }
      this.selectedPickupData = tempSelectPlaces;

    }
  }

  public showFromCalendar() {
    this.showCal = !this.showCal;
    this.showCalForEndDate = false;
  }

  public showFromCalendarForReturn() {
    this.showCalForEndDate = !this.showCalForEndDate;
    this.showCal = false;
  }

  public afterDateSelected(date) {
    const updated_invalid_date = this.translateService.instant(this.INVALID_DATE);
    const updated_past_date_selected = this.translateService.instant(this.PAST_DATE_SELECTED);

    this.fromDate = date;

    if (this.fromDate < new Date()) {
      this.intercom.showToaster(updated_invalid_date,updated_past_date_selected, TOASTER_TYPES.ERROR);
      this.fromDate = null;
      this.fromDateTimeEl.clearDateTime();
      return;
    }
  }

  public afterDateSelectedForEnd(date) {
    const updated_invalid_date = this.translateService.instant(this.INVALID_DATE);
    const updated_past_date_selected = this.translateService.instant(this.PAST_DATE_SELECTED);
    this.tripEndDate = date;

    if (this.tripEndDate < new Date()) {
      this.intercom.showToaster(updated_invalid_date,updated_past_date_selected,TOASTER_TYPES.ERROR);
      this.tripEndDate = null;
      this.tripEndDateTime.clearDateTime();
      return;
    }
  }

  checkValidation() {
    const updated_error =  this.translateService.instant(this.ERROR_TITLE);
    const updated_valid_start_destination = this.translateService.instant(this.VALID_START_DESTINATION);
    const updated_route_start_error= this.translateService.instant(this.ROUTE_START_ERROR);
    const updated_select_valid_stop = this.translateService.instant(this.SELECT_VALID_STOP);
    const updated_start_end_cannot_same = this.translateService.instant(this.START_END_CANNOT_SAME);
    // return true for breaking the API call
    const tripDate = moment(this.fromDate).format("YYYY-MM-DD HH:mm:ss");
    const tripEndDate = moment(this.tripEndDate).format("YYYY-MM-DD HH:mm:ss");
    if (!this.isDatesValid()) {
      return; 
  }
    
  
    // location validation
    if (!(this.selectedDropData?.position?.lat && this.selectedDropData?.position?.lon &&
      this.selectedPickupData?.position?.lat && this.selectedPickupData?.position?.lon)) {
      this.intercom.showToaster(updated_error, updated_valid_start_destination, TOASTER_TYPES.ERROR);
      return true;
    }
  

    // date validation
    if (moment(this.fromDate).isAfter(this.tripEndDate)) {
      this.intercom.showToaster(updated_error, updated_route_start_error, TOASTER_TYPES.ERROR);
      return true;
    }

    if(!this.isStopsValid()){
      this.intercom.showToaster(updated_error, updated_select_valid_stop, TOASTER_TYPES.ERROR);
      return true;
    }

    // if user selected same location for start location and Drop location - show error message
    if (this.showErrorForSameLocation) {
      this.showErrorDialogOnSameLocation();
      return true;
    }

    if (tripDate === tripEndDate) {
      this.intercom.showToaster(updated_error, updated_start_end_cannot_same, TOASTER_TYPES.ERROR);
      return; 
  }

    return false;
  }

  isDatesValid() {

    const updated_error =  this.translateService.instant(this.ERROR_TITLE);
    const updated_select_valid_start_end = this.translateService.instant(this.SELECT_VALID_START_END);
   
    if (!this.fromDate || !this.tripEndDate || moment(this.fromDate).isBefore(moment(), 'day') || moment(this.tripEndDate).isBefore(moment(), 'day')) {
        
        this.intercom.showToaster(updated_error, updated_select_valid_start_end, TOASTER_TYPES.ERROR);
        return false; 
    }
    return true; 
}

  public mapSearchPickUp() {
    var pipeline = AtlasRest.MapsURL.newPipeline(
      new AtlasRest.SubscriptionKeyCredential(Atlas.getSubscriptionKey())
    );
    this.mapSearchURL = new AtlasRest.SearchURL(pipeline);

    let query;
    query = this.mapSearchInputPickUp.nativeElement.value;

    if (!query) {
      return;
    }

    //Search for locations
    this.mapSearchURL
      .searchAddress(AtlasRest.Aborter.timeout(10000), query, {
        view: "Auto",
      })
      .then((results) => {
        this.mapSearchResultsPickUp = [];
        let r = results.rawResponse.parsedBody.results;
        var geomIds = [];
        r.forEach((data) => {
          if (
            data.dataSources &&
            data.dataSources.geometry &&
            data.dataSources.geometry.id
          ) {
            //Store the bounady id.
            geomIds.push(data.dataSources.geometry.id);
            //Create a link to select and zoom into the boundary.
            this.mapSearchResultsPickUp.push({
              name: data.address.freeformAddress,
              id: data.dataSources.geometry.id,
              position: data.position,
            });
          }
        });
      });
  }

  public mapSearchDrop() {
    var pipeline = AtlasRest.MapsURL.newPipeline(
      new AtlasRest.SubscriptionKeyCredential(Atlas.getSubscriptionKey())
    );
    this.mapSearchURL = new AtlasRest.SearchURL(pipeline);

    let query;
    query = this.mapSearchInputDrop.nativeElement.value;

    if (!query) {
      return;
    }

    //Search for locations
    this.mapSearchURL
      .searchAddress(AtlasRest.Aborter.timeout(10000), query, {
        view: "Auto",
      })
      .then((results) => {
        this.mapSearchResultsDrop = [];
        let r = results.rawResponse.parsedBody.results;
        var geomIds = [];
        r.forEach((data) => {
          if (
            data.dataSources &&
            data.dataSources.geometry &&
            data.dataSources.geometry.id
          ) {
            //Store the bounady id.
            geomIds.push(data.dataSources.geometry.id);
            //Create a link to select and zoom into the boundary.
            this.mapSearchResultsDrop.push({
              name: data.address.freeformAddress,
              id: data.dataSources.geometry.id,
              position: data.position,
            });
          }
        });
      });
  }

  public onPickUpSelect(item) {
    this.selectedPickupData = item;
    this.vehicleForm.controls.pickUpName.setValue(item.name);
    this.vehicleForm.controls.returnDropName.setValue(item.name);
    this.mapSearchResultsPickUp = [];
    if(this.isMapView){
      this.loadAllGeofenceMap();
    }
    // check if start location and drop location is same or not
    const locationValidate = this.validateStartLocationDropLocation(item.name, this.vehicleForm.controls.dropName.value);
    if (locationValidate) {
      this.showErrorDialogOnSameLocation();
    }
  }

  public onDropSelect(item) {
    this.selectedDropData = item;
    this.vehicleForm.controls.dropName.setValue(item.name);
    this.vehicleForm.controls.returnPickUpName.setValue(item.name);
    this.mapSearchResultsDrop = [];
    if(this.isMapView){
      this.loadAllGeofenceMap();
    }
    // check if start location and drop location is same or not
    const locationValidate = this.validateStartLocationDropLocation(this.vehicleForm.controls.pickUpName.value, item.name);
    if (locationValidate) {
      this.showErrorDialogOnSameLocation();
    }
  }

  // validate start location and drop location is different or not
  public validateStartLocationDropLocation(startLocation = '', dropLocation = '') {
    if (startLocation === dropLocation) {
      this.showErrorForSameLocation = true;
      return true;
    }
    this.showErrorForSameLocation = false;
    return false;
  }

  // show error message when start location and drop location is same
  public showErrorDialogOnSameLocation() {
    const updated_error =  this.translateService.instant(this.ERROR_TITLE);
    const updated_start_destination_cannot_same = this.translateService.instant(this.START_DESTINATION_CANNOT_SAME);
    this.intercom.showToaster(updated_error, updated_start_destination_cannot_same, TOASTER_TYPES.ERROR);
  }

  isStopsValid(){
    const updated_error =  this.translateService.instant(this.ERROR_TITLE);
    const updated_select_valid_start_destination = this.translateService.instant(this.SELECT_VALID_START_DESTINATION);

    let isValidStops = true;
    if (this.stopsArr.length) {
      for (let i = 0; i < this.stopsArr.length; i++) {
        if (!this.stopsArr[i].position?.lat || !this.stopsArr[i].position?.lon) {
          isValidStops = false;
          break;
        }
      }
    }

    if (!(this.selectedDropData?.position?.lat && this.selectedDropData?.position?.lon &&
      this.selectedPickupData?.position?.lat && this.selectedPickupData?.position?.lon)) {
      this.intercom.showToaster(updated_error, updated_select_valid_start_destination, TOASTER_TYPES.ERROR);
      isValidStops = false;
    }

    return isValidStops;
  }
  
  // Map for all geofence
  public loadAllGeofenceMap() {
    this.allGeofenceMap?.dispose();
    this.allGeofenceMap = new Atlas.Map('allgeofenceMap1', {
      center: [parseFloat(this.selectedPickupData.position.lon), parseFloat(this.selectedPickupData.position.lat)],
      language: 'en-US',
      view: 'Auto',
      keyboardInteraction: true,
      showFeedbackLink: false,
      autoResize: true,
      zoom: 5,
      authOptions: {
        authType: Atlas.AuthenticationType.subscriptionKey,
        subscriptionKey: 'c_qbw-6pnKIOqGoFKhRFeZcLXVRa0j9Ka-ocrxeMz2M'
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

    let markerColor = 'Blue';
    let markerClass='active-marker';
    if (locationType === 'Stop') {
      markerColor = 'Red';
      markerClass='red-marker';
    }
    let markers = new Atlas.HtmlMarker({
      position: [element.position.lon, element.position.lat],
      htmlContent: `<div><div class='pin ${markerClass}'></div><div class='pulse'></div></div>`,
      pixelOffset: [5, -18],
      draggable: false,
      popup: new Atlas.Popup({
        content: `<div class="atlas-popup">${locationType} : ${element.name} </div>`,
        pixelOffset: [0, -30]
      }),
    });

    this.allGeofenceMap.events.add('click', markers, () => {
      this.onClickMarker();
    });
    this.allGeofenceMap.events.add('mouseover', markers, () => {
      markers.togglePopup();
    });
    this.allGeofenceMap.events.add('mouseleave', markers, () => {
      markers.togglePopup();
    });
    this.allGeofenceMap.markers.add(markers);
  }

  public createRoute() {
    //Use MapControlCredential to share authentication between a map control and the service module.
    let pipeline = AtlasRest.MapsURL.newPipeline(new AtlasRest.MapControlCredential(this.allGeofenceMap));

    //Construct the RouteURL object
    let routeURL = new AtlasRest.RouteURL(pipeline);

    //Wait until the map resources are ready.

    let dataSource = new Atlas.source.DataSource();
    this.allGeofenceMap.sources.add(dataSource);

    // Create the GeoJSON objects which represent the start, stops, and end points of the route.
    let startPoint = new Atlas.data.Feature(new Atlas.data.Point([this.selectedPickupData.position.lon, this.selectedPickupData.position.lat]), {
      title: 'Start Location'
    });
    let endPoint = new Atlas.data.Feature(new Atlas.data.Point([this.selectedDropData.position.lon, this.selectedDropData.position.lat]), {
      title: 'Destination'
    });

    // Add stops with labels
    let stops = [];
    this.stopsArr.forEach((stop, index) => {
      stops.push(new Atlas.data.Feature(new Atlas.data.Point([stop.position.lon, stop.position.lat]), {
        title: `Stop${index + 1}`,
        // icon: "pin-red"
      }));

      // Add markers with popups for stops
      this.AddMarkers(stop, 'Stop');
    });

    // Add the data to the data source.
    dataSource.add([startPoint, ...stops, endPoint]);

    //Create a layer for rendering the route line under the road labels.
    this.allGeofenceMap.layers.add(new Atlas.layer.LineLayer(dataSource, null, {
      strokeColor: '#2272B9',
      strokeWidth: 5,
      lineJoin: 'round',
      lineCap: 'round'
    }), 'labels');

    //Create a layer for rendering the start, stops, and end points of the route as symbols.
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

    // Get the coordinates of the start, stops, and end points.

    let coordinates = [startPoint.geometry.coordinates, ...stops.map(stop => stop.geometry.coordinates), endPoint.geometry.coordinates];

    //Calculate a route.
    routeURL.calculateRouteDirections(AtlasRest.Aborter.timeout(10000), coordinates).then((directions) => {
      //Get the route data as GeoJSON and add it to the data source.
      let data = directions.geojson.getFeatures();
      dataSource.add(data);
      const distanceInMeter = directions.routes[0].summary.lengthInMeters;
      this.tripDistance = distanceInMeter / 1000;
    });

  }

  public onClickMarker() {
  }


  public closeMap() {
    this.allGeofenceMap.clear();
  }

  public goToEditTripPlanning() {
    const reqData = {
      tripId: this.data.tripId,
    };

    this.route.navigate(
      ['/screens/trip-planning/edit-trip-vehicle-details'],
      { queryParams: reqData }
    );
  }

  public saveEditTripDetails() {

    if (this.checkValidation()) {
      // this will return and API call code will not execute.
      return;
    }

    const confirmEditPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "Confirm Trip Edit",
        description: `Are you sure you want to edit the trip "${this.vehicleForm.controls.tripName.value}"?`,
        showLoading: false,
        showCompleted: false,
        showConfirm: true,
        type: TOASTER_TYPES.CONFIRMATION
      },
      disableClose: true,
    });
  
    confirmEditPopup.afterClosed().subscribe(result => {
      if (result?.data === "success") {
    const tripDate = moment(this.fromDate).format("YYYY-MM-DD HH:mm:ss");
    const tripEndDate = moment(this.tripEndDate).format("YYYY-MM-DD HH:mm:ss");
    const selectedCustomer = this.intercom.getPersist('selectedCustomer');

    let destArray = this.stopsArr.map(stop => ({
      lat: stop.position.lat,
      lng: stop.position.lon,
      location: stop.name
    }));

    destArray.push(
      {
        lat: this.selectedDropData.position.lat,
        lng: this.selectedDropData.position.lon,
        location: this.selectedDropData.name
      }
    );

    const obj = {
      customerId: selectedCustomer?.customerId,
      destPlaces: destArray,
      srcPlace: {
        lat: this.selectedPickupData.position.lat,
        lng: this.selectedPickupData.position.lon,
        location: this.selectedPickupData.name,
      },
      tripEndTime: tripEndDate,
      tripStartTime: tripDate
    };

    this.planTripControllerService.updatePlannedTripUsingPUT(this.data.tripId, obj).subscribe((res) => {
      const dialogRef = this.dialog.open(TripSuccessPopupComponent, {
        data: {
          name: this.vehicleForm.controls.tripName.value,
          selectedPickupData: this.selectedPickupData,
          selectedDropData: this.selectedDropData,
          action: 'edit'
        }
      });
      this.route.navigateByUrl('/screens/trip-planning/dashboard-planned-trip')

    }, (error) => {
      if (error.error.title === 'PLAN_TRIP_ALREADY_EXIST') {
        this.translateService.get('ERROR').subscribe((translatedError: string) => {
          const errorMessage = translatedError;
          const desc = error.error.detail;
          this.intercom.showToaster(errorMessage, desc, TOASTER_TYPES.ERROR);
        });
      }
    });
  } else {
    console.log("Trip edit action was canceled by the user.");
  }
});
}

  onAddStopsBtnClick(){
    if (this.stopsArr.length === 4) {
      return false;
    }
    let obj = {
      position:{},
      name:'',
      options:[],
    }
    this.stopsArr.push(obj);
  }

  public deleteStop(index) {
    this.stopsArr.splice(index, 1);
    if(this.isMapView){
      this.loadAllGeofenceMap();;
    }
  }

  openMapView(){
    const updated_error =  this.translateService.instant(this.ERROR_TITLE);
    const updated_select_valid_stop = this.translateService.instant(this.SELECT_VALID_STOP);
    if(!this.isStopsValid()){
      this.intercom.showToaster(updated_error, updated_select_valid_stop, TOASTER_TYPES.ERROR);
      return;
    }
    this.stopsArrAssign = [...this.stopsArr]; 
    this.isMapView = true;
    this.changeDetectorRef.detectChanges();
    this.loadAllGeofenceMap();
  }

  
  mapSearchForStop(ind) {
    var pipeline = AtlasRest.MapsURL.newPipeline(
      new AtlasRest.SubscriptionKeyCredential(Atlas.getSubscriptionKey())
    );
    this.mapSearchURL = new AtlasRest.SearchURL(pipeline);
    let query;
    let ele:any = document.getElementById(`mapSearchInput-${ind}`)
    console.log(ele.value);
    query = ele.value;

    if (!query) {
      return;
    }

    //Search for locations
    this.mapSearchURL
      .searchAddress(AtlasRest.Aborter.timeout(10000), query, {
        view: "Auto",
      })
      .then((results) => {
        this.stopsArr[ind].options = [];
        let r = results.rawResponse.parsedBody.results;
        var geomIds = [];
        r.forEach((data) => {
          if (
            data.dataSources &&
            data.dataSources.geometry &&
            data.dataSources.geometry.id
          ) {
            //Store the bounady id.
            geomIds.push(data.dataSources.geometry.id);
            //Create a link to select and zoom into the boundary.
            this.stopsArr[ind].options.push({
              name: data.address.freeformAddress,
              id: data.dataSources.geometry.id,
              position: data.position,
            });
          }
        });
      });
  }

  onStopSelect(item,ind) {
    const updated_error =  this.translateService.instant(this.ERROR_TITLE);
    const updated_stop_name_exist = this.translateService.instant(this.STOP_NAME_EXIST);

    const existingStop = this.stopsArr.find(stop => stop.name === item.name);
    if (existingStop) {
        this.intercom.showToaster(updated_error,  updated_stop_name_exist, TOASTER_TYPES.ERROR);
        return; 
    }
    this.stopsArr[ind]=item;
    if(this.isMapView){
      this.loadAllGeofenceMap();
    }
  }
  assignRouteClick(){
    this.stopsArrAssign = [...this.stopsArr]; 
    this.loadAllGeofenceMap();
  }
  closeMapView(){
    this.stopsArr = [...this.stopsArrAssign]; 
    this.isMapView = false;
  }

  public swapLocation() {
    
    const tempPickData = { ...this.selectedPickupData };
    const tempDropData = { ...this.selectedDropData };
    if (tempPickData && tempDropData) {
      this.vehicleForm.controls.dropName.setValue(tempPickData.name);
      this.vehicleForm.controls.pickUpName.setValue(tempDropData.name);
      this.selectedPickupData = tempDropData;
      this.selectedDropData = tempPickData;
    }
    if(this.isMapView){
      this.loadAllGeofenceMap();
    }
  }

  clearInputField(field) {
    this.vehicleForm.get(field).reset();
    if (field == 'pickUpName') this.selectedPickupData = null;
    else if (field == 'dropName') this.selectedDropData = null;
  }
}
/*
    // jscpd:ignore-end
  */
