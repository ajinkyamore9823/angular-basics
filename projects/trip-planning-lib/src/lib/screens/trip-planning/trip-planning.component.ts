import { ChangeDetectorRef, Component, ElementRef, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UntypedFormBuilder, UntypedFormGroup, Validators } from "@angular/forms";
import { ColumnMode } from "@swimlane/ngx-datatable";
import { ErrorHandlingService, IntercomService, TOASTER_TYPES } from "common-lib";
import * as AtlasRest from "azure-maps-rest";
import * as Atlas from "azure-maps-control";
import { DriverScoreControllerService, PlanTripControllerService } from "api-lib";
import  moment from "moment";
import { FilterVehiclesResourceService } from "api-lib";
import { Router } from "@angular/router";
import { MatDialog } from "@angular/material/dialog";
import { STEPPER_GLOBAL_OPTIONS } from "@angular/cdk/stepper";
import { MatStepper } from "@angular/material/stepper";
import { TripSuccessPopupComponent } from "../../components/trip-success-popup/trip-success-popup.component";
import { Subscription } from "rxjs";
import { AssignVehiclesConfirmationComponent } from "../../components/assign-vehicles-confirmation/assign-vehicles-confirmation.component";
import { TranslateService } from "@ngx-translate/core";

// const moment = moment_;
declare let FullscreenControl;

@Component({
  selector: "lib-trip-planning",
  templateUrl: "./trip-planning.component.html",
  styleUrls: ["./trip-planning.component.scss"],
  providers: [
    {
      provide: STEPPER_GLOBAL_OPTIONS,
      useValue: { displayDefaultIndicatorType: false },
    },
  ],
})
export class TripPlanningComponent implements OnInit, OnDestroy {

  CREATE_ROUTE = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.CREATE_ROUTE.CREATE_ROUTE';
  MAKE_MODEL = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.CREATE_ROUTE.MAKE_MODEL';
  MAKE_AND_MODEL = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.MAKE_AND_MODEL';
  REGISTRATION_NO = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.CREATE_ROUTE.REGISTRATION_NO';
  VIN = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.CREATE_ROUTE.VIN';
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
  STOP = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.STOP'

  @ViewChild("mapSearchInputPickUp") public mapSearchInputPickUp: ElementRef;
  @ViewChild("mapSearchInputDrop") public mapSearchInputDrop: ElementRef;
  @ViewChild("fromDateTime") fromDateTimeEl: any;
  @ViewChild("tripEndDateTime") tripEndDateTime: any;
  @ViewChild("ndgFPg") elPagination: any;
  @ViewChild('stepper') private myStepper: MatStepper;

  selectedStep = 0;
  vehicleForm: UntypedFormGroup;
  secondForm: UntypedFormGroup;
  showCal = false;
  allGeofenceMap: Atlas.Map;
  isFindBtnClick = false;
  showCalForEndDate = false;
  fromDate: any = new Date(new Date().getTime() + 5 * 60000).toLocaleString(
    "en-US",
    { hour12: true }
  );
  tripEndDate: any = new Date(new Date().getTime() + 5 * 60000).toLocaleString("en-US", { hour12: true });
  isCompValid: boolean = true;
  isCompValidReturn = true;
  filterCarType = false;
  isListView: boolean = true;
  mainContentOptions = {
    tabs: [this.CREATE_ROUTE],
  };
  breadcrumb = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.CREATE_ROUTE.BREADCRUMB';
  totalDataSize;
  mapSearchResultsPickUp = [];
  mapSearchResultsDrop = [];
  mapSearchURL: any;
  selectedPickupData;
  selectedDropData;

  rows = [];
  CURR_PAGE = 1;
  PAGES = 0;
  selectedPageSize = 10;
  ColumnMode = ColumnMode;
  searchText;
  pageSizeOptions = [
    { value: "5" },
    {
      value: "10",
    },
    {
      value: "15",
    },
    {
      value: "20",
    },
    {
      value: "25",
    },
  ];

  selectedFilters = [];
  allFilterNameArray = [];
  filterApiRes = [];

  filterApiResponseOriginal = this.filterApiRes;

  selectedVins = [];
  selectedDrivers = [];
  selectedVinsAndDriver = [];
  assignedVehicles = [];
  assignedVins = [];

  typeOneWay = 'oneway';
  typeReturn = 'return';
  typeCar = 'Car';
  typeTruck = 'Truck';
  public showErrorForSameLocation = false;
  driverList = [];
  driverListOriginal = [];
  driverSearchText;
  tripDistance;
  isMapView = false;
  stopsArr = [];
  stopsArrAssign = [];
  filterOptions=['ROUTE_MANAGEMENT.ROUTE_PLANNING.CREATE_ROUTE.CAR'];
  selectedFilterOption=this.filterOptions[0];
  public selectedCustomerId;
  public selectedCustomerSubscription: Subscription;
  
  constructor(
    private intercom: IntercomService,
    private formBuilder: UntypedFormBuilder,
    public errorHandlingService: ErrorHandlingService,
    private filterVehiclesResourceService: FilterVehiclesResourceService,
    private planTripControllerService: PlanTripControllerService,
    private route: Router,
    private dialog: MatDialog,
    private driverScoreControllerService: DriverScoreControllerService,
    private changeDetectorRef: ChangeDetectorRef,
    private translateService: TranslateService
  ) { }

  ngOnInit(): void {
    this.intercom.setSelectedModule("trip-mgmt");
    this.createForm();
    // this.getVinList();
    // this.getDriverList();
    // this.getMasterFilter();

    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      if (data && data?.customerId) {
        this.selectedCustomerId = data.customerId;
        this.getDriverList();
        this.getMasterFilter();
        this.getVinList();
      }
    });
    
  }

  createForm() {
    this.vehicleForm = this.formBuilder.group({
      vehicleType: [{ value: this.typeCar, disabled: true }, Validators.required],
      journeyType: [{ value: this.typeOneWay, disabled: true }, Validators.required],
      tripName: ["", [Validators.required,Validators.pattern(/^(?! )[A-Za-z0-9 ]*$/),
      Validators.minLength(3), Validators.maxLength(20)]],
      pickUpName: ["", Validators.required],
      dropName: ["", Validators.required],
      returnPickUpName: [{ value: "", disabled: true }],
      returnDropName: [{ value: "", disabled: true }],
    });
    this.secondForm = this.formBuilder.group({});
  }

  createFilterArr() {
    this.selectedFilters = [];
    this.filterApiRes.forEach(ele => {
      let obj = {
        filterName: ele.filterName,
        [ele.filterName]: [],
      }
      this.selectedFilters.push(obj);
    })
    // this.manageFilter();

  }

  onInputChange(e) {
    this.searchText = e;
    if (!e.length) {
      this.CURR_PAGE = 1;
      this.getVinList();
    }

  }

  manageFilter() {
    this.filterApiRes.forEach((ele, index) => {
      ele.filterParameters.forEach(element => {
        if (element.isActive) {
          this.selectedFilters[index][ele.filterName].push(element.paramName);
        }
      })
    })
  }

  showFromCalendar() {
    this.showCal = !this.showCal;
    this.showCalForEndDate = false;
  }

  showFromCalendarForReturn() {
    this.showCalForEndDate = !this.showCalForEndDate;
    this.showCal = false;

  }

  afterTabSelected(e) {
  }

  onJourneyTypeChange(event) {
    if (event.value === this.typeOneWay) {
      this.vehicleForm.controls.returnPickUpName.reset();
      this.vehicleForm.controls.returnDropName.reset();
    } else {
      this.vehicleForm.controls.returnPickUpName.setValue(
        this.vehicleForm.controls.dropName.value
      );
      this.vehicleForm.controls.returnDropName.setValue(
        this.vehicleForm.controls.pickUpName.value
      );
    }
  }

  afterDateSelected(date) {
    const updated_invalid_date = this.translateService.instant(this.INVALID_DATE);
    const updated_past_date_selected = this.translateService.instant(this.PAST_DATE_SELECTED);

    this.fromDate = date;

    if (this.fromDate < new Date()) {
      this.intercom.showToaster( updated_invalid_date,updated_past_date_selected,TOASTER_TYPES.ERROR);
      this.fromDate = null;
      this.fromDateTimeEl.clearDateTime();
      return;
    }
  }

  afterDateSelectedForEnd(date) {
    const updated_invalid_date = this.translateService.instant(this.INVALID_DATE);
    const updated_past_date_selected = this.translateService.instant(this.PAST_DATE_SELECTED);

    this.tripEndDate = date;

    if (this.tripEndDate < new Date()) {
      this.intercom.showToaster(updated_invalid_date,updated_past_date_selected,TOASTER_TYPES.ERROR );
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

    // return true for breaking the API call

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

    if (!this.isDatesValid()) {
      return; 
  }

    return false;
  }

  onFindCarBtnClick() {
    const updated_error =  this.translateService.instant(this.ERROR_TITLE);
    const updated_start_end_cannot_same = this.translateService.instant(this.START_END_CANNOT_SAME);

    const tripDate = moment(this.fromDate).format("YYYY-MM-DD HH:mm:ss");
    const tripEndDate = moment(this.tripEndDate).format("YYYY-MM-DD HH:mm:ss");

    if (tripDate === tripEndDate) {
      this.intercom.showToaster(updated_error, updated_start_end_cannot_same, TOASTER_TYPES.ERROR);
      return; 
  }
    
    if (this.checkValidation()) {
      // this will return and API call code will not execute.
      return;
    }

    if (this.vehicleForm.valid) {
      this.breadcrumb = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.CREATE_ROUTE.VEHICLE_BREADCRUMB';
      this.myStepper.next();
      this.selectedStep = this.myStepper.selectedIndex
    } else {
      this.vehicleForm.markAllAsTouched();
    }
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

  onBackClick() {
    this.myStepper.previous();
    this.breadcrumb = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.CREATE_ROUTE.ROUTE_DETAILS_BREADCRUMB';
    this.selectedStep = this.myStepper.selectedIndex

  }

  onCancelClick() {
    this.route.navigateByUrl('/screens/trip-planning/dashboard-planned-trip')
  }

  showSummaryScreen(){
    this.breadcrumb = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.CREATE_ROUTE.SUMMARY_BREADCRUMB';
    this.myStepper.next();
    this.selectedStep = this.myStepper.selectedIndex;
    this.loadAllGeofenceMap(false);
  }

  toggleSelection(event, element, parentObj, ind) {

    //select All case
    if (this.allFilterNameArray.includes(element.paramName)) {

      //add all element in array
      if (event.checked) {
        this.selectedFilters[ind][parentObj.filterName] = [];
        parentObj.filterParameters.forEach(ele => {
          this.selectedFilters[ind][parentObj.filterName].push(ele.paramName);
        });
      } else {
        //blank array on selectAll uncheck
        this.selectedFilters[ind][parentObj.filterName] = [];
      }

    }
    //this is on normal filter click case
    else {

      //remove selectAll on click of normal filter check
      let indexOfSelectAll = this.selectedFilters[ind][parentObj.filterName].indexOf(parentObj.filterName)
      if (indexOfSelectAll !== -1) {
        this.selectedFilters[ind][parentObj.filterName].splice(indexOfSelectAll, 1);
      }

      //Add or remove checkbox from array on click
      let indexOfParam = this.selectedFilters[ind][parentObj.filterName].indexOf(element.paramName)
      if (indexOfParam === -1) {
        this.selectedFilters[ind][parentObj.filterName].push(element.paramName);
      } else {
        this.selectedFilters[ind][parentObj.filterName].splice(indexOfParam, 1);
      }
    }
  }


  onAddStopsBtnClick() {
    if (this.stopsArr.length === 4) {
      return false;
    }
    let obj = {
      position: {},
      name: '',
      options: [],
    }
    this.stopsArr.push(obj);
  }

  preventKeyEvents(event: KeyboardEvent) {
    event.preventDefault();   
  }

  public deleteStop(index) {
    this.stopsArr.splice(index, 1);
    if(this.isMapView){
      this.loadAllGeofenceMap();
    }
  }

  public emptyStop(index) {
    let obj = {
      position: {},
      name: '',
      options: [],
    }
    this.stopsArr[index] = obj;
    // this.loadAllGeofenceMap();
  }


  toggleView() {
    this.isListView = !this.isListView;
    if (!this.isListView) {
      setTimeout(() => { }, 1500);
    } else {
      // this.alertsMap.clear();
    }
  }

  mapSearchPickUp() {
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

  mapSearchDrop() {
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

  mapSearchForStop(ind) {
    var pipeline = AtlasRest.MapsURL.newPipeline(
      new AtlasRest.SubscriptionKeyCredential(Atlas.getSubscriptionKey())
    );
    this.mapSearchURL = new AtlasRest.SearchURL(pipeline);

    let query;
    let ele:any = document.getElementById(`mapSearchInput-${ind}`)
    query = ele.value;

    // if user enter blank spaces instead of characters
    // then we need to remove/empty respective index objec, so validation will get added for add stops
    if (query.trim() === '') {
      this.emptyStop(ind);
    }
    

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
  

  onPickUpSelect(item) {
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

  onDropSelect(item) {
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
  validateStartLocationDropLocation(startLocation = '', dropLocation = '') {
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

  onSubmitClick() {

    const tripDate = moment(this.fromDate).format("YYYY-MM-DD HH:mm:ss");
    const tripEndDate = moment(this.tripEndDate).format("YYYY-MM-DD HH:mm:ss");


    let selectedCustomer = this.intercom.getPersist('selectedCustomer');

    let obj = {
      customerId: selectedCustomer?.customerId,
      destPlaces: [
        ...this.stopsArr.map(stop => ({
          lat: stop.position.lat,
          lng: stop.position.lon,
          location: stop.name
        })),
        {
          lat: this.selectedDropData.position.lat,
          lng: this.selectedDropData.position.lon,
          location: this.selectedDropData.name,
        },
      ],
      returnTripTime: "",
      srcPlace: {
        lat: this.selectedPickupData.position.lat,
        lng: this.selectedPickupData.position.lon,
        location: this.selectedPickupData.name,
      },
      tripEndTime: tripEndDate,
      tripName: this.vehicleForm.controls.tripName.value,
      tripStartTime: tripDate,
      tripType: this.vehicleForm.controls.journeyType.value,
      vehicleType: "",
      vehicleDriverMappings: this.assignedVehicles
    };

    this.planTripControllerService.createTripUsingPOST(obj).subscribe((res) => {
      const dialogRef = this.dialog.open(TripSuccessPopupComponent, {
        data: {
          name: this.vehicleForm.controls.tripName.value,
          selectedPickupData: this.selectedPickupData,
          selectedDropData: this.selectedDropData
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

  }

  onRowCheckboxClick(item) {

    let indexOfDriver = this.selectedVinsAndDriver.findIndex(ele => ele.vin === item.vin);

    if (indexOfDriver !== -1) {
      this.selectedVinsAndDriver.splice(indexOfDriver, 1);
      // when user deselect vehicle / deslect checbox
      // this.deselectVehicle();
    } else {
      this.selectedVinsAndDriver.push({
        vin: item.vin,
        driverId: item.driverId,
        vehicleName: item.make + " " + item.model,
        registrationNumber: item.registrationNumber,
        driverName: item.driverName
      });
    }

    this.selectedVins = this.selectedVinsAndDriver.map(ele => ele.vin);
    this.selectedDrivers = this.selectedVinsAndDriver.map(ele => ele.driverId);
    this.changeDetectorRef.detectChanges();
  }

  afterSelectingPageSize(event) {
    this.selectedPageSize = event.value;
    this.CURR_PAGE = 1;
    this.getVinList();
  }

  getFilterString() {
    const convertedFilters: string[] = [];
    let multipleFiltersWithItems = 0;

    let ind = this.selectedFilters.map(ele => ele.filterName).indexOf('vehicle_type');
    if (ind !== -1) {
      this.selectedFilters[ind].vehicle_type = [this.vehicleForm.controls['vehicleType'].value];
    }

    this.selectedFilters.forEach(filter => {
      const filterKeys = Object.keys(filter).filter(key => key !== "filterName");
      if (filterKeys.length > 0 && (filter[filterKeys[0]] as string[]).length > 0) {
        const filterString = filterKeys.map(key => {
          if (Array.isArray(filter[key])) {
            const values = filter[key].map(value => {
              if (!this.allFilterNameArray.includes(value)) {
                return `"${value}"`
              }
            }).join(",");
            return `{"${key}":{"$in":[${values}]}}`;
          } else {
            const value = filter[key].charAt(0).toUpperCase() + filter[key].slice(1);
            return `{"${key}_name":"${value}"}`;
          }
        }).join(",");
        convertedFilters.push(`${filterString}`);
        multipleFiltersWithItems++;
      }
    });

    let finalString: string;
    if (multipleFiltersWithItems > 1) {
      finalString = `{"$and":[${convertedFilters.join(",")}]}`;
    } else {
      finalString = convertedFilters.join(",");
    }
    // const arr = finalString.split('"');
    // let finalStr = arr.join('\\"');
    return finalString;
  }


  onApplyFilterClick() {
    this.CURR_PAGE = 1
    this.getVinList()
  }


  afterPageSelected(page: any) {
    this.CURR_PAGE = page;
    this.getVinList();
  }

  getVinList() {

    let filterCriteria = this.getFilterString();
    let filterCriteriaFinalStr = `{\"vehicle_type\":{\"$in\":[\"${this.vehicleForm.controls['vehicleType'].value}\"]}}`;
    if (filterCriteria) {
      filterCriteriaFinalStr = filterCriteria;
    }

    let reqObj = {
      filterCriteria: filterCriteriaFinalStr,
    }

    this.filterVehiclesResourceService.getFilteredVehiclesListUsingPOST(this.selectedCustomerId,reqObj, this.CURR_PAGE - 1, this.searchText?.length ? this.searchText : undefined, this.selectedPageSize).subscribe(res => {
      this.rows = res.content;
      this.PAGES = res.totalPages;
      this.totalDataSize = res.totalElements;
      this.isFindBtnClick = true;
    });

  }



  onRestClick() {
    this.createFilterArr();
  }

  closeMap() {
    // this.allGeofenceMap.popups.clear();
    // this.allGeofenceMap.markers.clear();
    // this.allGeofenceMap.sources.clear();
    this.allGeofenceMap.clear();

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
  loadAllGeofenceMap(isFromInitialScreen:boolean = true) {
    this.allGeofenceMap?.dispose();
    this.allGeofenceMap = new Atlas.Map(isFromInitialScreen ? 'allgeofenceMap1' : 'allgeofenceMap' , {
      center: [this.selectedPickupData.position.lon, this.selectedPickupData.position.lat],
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
      this.AddMarkers(this.selectedPickupData, this.translateService.instant(this.START_LOCATION));
      this.AddMarkers(this.selectedDropData, this.translateService.instant(this.DESTINATION));
      this.createRoute();

    });

  }

  AddMarkers(element, locationType) {
    let markerColor = 'Blue';
    let markerClass='active-marker';
    if (locationType === 'Stop') {
        markerColor = 'Red';
        markerClass='red-marker'; 
    }

    let marker = new Atlas.HtmlMarker({
        position: [element.position.lon, element.position.lat],
        htmlContent: `<div><div class='pin ${markerClass}'></div><div class='pulse'></div></div>`,
        pixelOffset: [5, -18],
        draggable: false,
        popup: new Atlas.Popup({
            content: `<div class="atlas-popup">${locationType} : ${element.name} </div>`,
            pixelOffset: [0, -30]
        }),
    });

    this.allGeofenceMap.events.add('click', marker, () => {
        this.onClickMarker();
    });
    this.allGeofenceMap.events.add('mouseover', marker, () => {
        marker.togglePopup();
    });
    this.allGeofenceMap.events.add('mouseleave', marker, () => {
      marker.togglePopup();
    });
    this.allGeofenceMap.markers.add(marker);
}


  createRoute() {
    // Use MapControlCredential to share authentication between a map control and the service module.
    let pipeline = AtlasRest.MapsURL.newPipeline(new AtlasRest.MapControlCredential(this.allGeofenceMap));

    // Construct the RouteURL object
    let routeURL = new AtlasRest.RouteURL(pipeline);

    // Wait until the map resources are ready.
    let dataSource = new Atlas.source.DataSource();
    this.allGeofenceMap.sources.add(dataSource);

    // Create the GeoJSON objects which represent the start, stops, and end points of the route.
    let startPoint = new Atlas.data.Feature(new Atlas.data.Point([this.selectedPickupData.position.lon, this.selectedPickupData.position.lat]), {
      title: this.translateService.instant(this.START_LOCATION)
    });
    let endPoint = new Atlas.data.Feature(new Atlas.data.Point([this.selectedDropData.position.lon, this.selectedDropData.position.lat]), {
      title: this.translateService.instant(this.DESTINATION)
    });

    // Add stops with labels
    let stops = [];
    this.stopsArr.forEach((stop, index) => {
        stops.push(new Atlas.data.Feature(new Atlas.data.Point([stop.position.lon, stop.position.lat]), {
            title: this.translateService.instant(this.STOP) + (index + 1),
            // icon: "pin-red"
        }));

        // Add markers with popups for stops
        this.AddMarkers(stop, this.translateService.instant(this.STOP));
    });

    // Add the data to the data source.
    dataSource.add([startPoint, ...stops, endPoint]);

    // Create a layer for rendering the route line under the road labels.
    this.allGeofenceMap.layers.add(new Atlas.layer.LineLayer(dataSource, null, {
        strokeColor: '#2272B9',
        strokeWidth: 5,
        lineJoin: 'round',
        lineCap: 'round'
    }), 'labels');

    // Create a layer for rendering the start, stops, and end points of the route as symbols.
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
        filter: ['any', ['==', ['geometry-type'], 'Point'], ['==', ['geometry-type'], 'MultiPoint']] // Only render Point or MultiPoints in this layer.
    }));

    // Get the coordinates of the start, stops, and end points.
    let coordinates = [startPoint.geometry.coordinates, ...stops.map(stop => stop.geometry.coordinates), endPoint.geometry.coordinates];

    // Calculate a route.
    routeURL.calculateRouteDirections(AtlasRest.Aborter.timeout(10000), coordinates).then((directions) => {
        // Get the route data as GeoJSON and add it to the data source.
        let data = directions.geojson.getFeatures();
        dataSource.add(data);
        const distanceInMeter = directions.routes[0].summary.lengthInMeters;
        this.tripDistance = distanceInMeter / 1000;
    });
}


  onClickMarker() {
    console.log('marker click');

  }

  getMasterFilter() {

    this.filterVehiclesResourceService.getAllAvailableVehicleFiltersUsingGET(this.selectedCustomerId).subscribe((res: any) => {
      this.allFilterNameArray = [];
      res.vehicleFilterDetails.forEach(ele => {
        let obj = {
          paramId: 0,
          paramName: ele.filterName,
          paramDisplayName: "All " + ele.filterDisplayName,
          vehicleCount: 0,
          isActive: true
        }
        let count = 0;
        ele.filterParameters.forEach(filterObj => {
          count = count + filterObj.vehicleCount;
        });

        obj.vehicleCount = count;
        //add All type filter at 1st position
        ele.filterParameters.unshift(obj)

        //total filter array
        this.allFilterNameArray.push(ele.filterName)
      })

      this.filterApiRes = res.vehicleFilterDetails;
      this.createFilterArr();
      this.isFindBtnClick = true;
    });

  }

  searchBtnClick() {
    this.CURR_PAGE = 1;
    this.getVinList();
  }

  getDriverList() {
    this.driverScoreControllerService.getDriverDetailsUsingGET(this.selectedCustomerId).subscribe(res => {
      this.driverList = res;
      this.driverListOriginal = res;
    })
  }

  onDriverSelect(event, row) {
    const updated_error =  this.translateService.instant(this.ERROR_TITLE);
    const updated_driver_already_assigned = this.translateService.instant(this.DRIVER_ALREADY_ASSIGNED);
    const selectedDriverId = event.value.driverId;
  
    const isDriverAlreadyAssigned = this.selectedVinsAndDriver.some(
      ele => ele.driverId === selectedDriverId && ele.vin !== row.vin
    );
  
    if (isDriverAlreadyAssigned) {
      this.intercom.showToaster(updated_error, updated_driver_already_assigned, TOASTER_TYPES.ERROR);
    } else {
      let index = this.selectedVinsAndDriver.findIndex(ele => ele.vin === row.vin);
      this.selectedVinsAndDriver[index].driverId = selectedDriverId;
      this.selectedVinsAndDriver[index].driverName = event.value.driverName;
  
      this.selectedVins = this.selectedVinsAndDriver.map(ele => ele.vin);
      this.selectedDrivers = this.selectedVinsAndDriver.map(ele => ele.driverId);
    }
  }
  

  onCloseDriver() {
    this.driverList = this.driverListOriginal;
    this.driverSearchText = '';
  }

  filterDriver(event) {
    this.driverList = this.driverListOriginal.filter((ele: any) => ele.driverName.toLowerCase().includes(event.toLowerCase()));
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
      let driver = this.selectedVinsAndDriver[selectedInd].driverId;
      return this.driverListOriginal.filter(ele => ele.driverId === driver)[0]?.driverName;
    } else {
      return this.driverListOriginal.filter(ele => ele.driverId === row.driverId)[0]?.driverName;
    }
  }

  openMapView(){
    const updated_error =  this.translateService.instant(this.ERROR_TITLE);
    const updated_select_valid_stop_location = this.translateService.instant(this.SELECT_VALID_STOP_LOCATION);
    if(!this.isStopsValid()){
      this.intercom.showToaster(updated_error, updated_select_valid_stop_location, TOASTER_TYPES.ERROR);
      return;
    }
    
    this.stopsArrAssign = [...this.stopsArr]; 
    this.isMapView = true;
    this.changeDetectorRef.detectChanges();
    this.loadAllGeofenceMap();

  }

  closeMapView(){
    this.stopsArr = [...this.stopsArrAssign]; 
    this.isMapView = false;

  }

  assignRouteClick(){
    this.stopsArrAssign = [...this.stopsArr]; 
    this.loadAllGeofenceMap();
  }

  onFilterSelection(selectedVal){
    this.selectedFilterOption=selectedVal;
  }

  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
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

  onAssignClick() {
    
      const dialogRef = this.dialog.open(AssignVehiclesConfirmationComponent);
      dialogRef.afterClosed().subscribe(result => {
        if (result) {
          this.assignedVehicles = [];
          this.assignedVins = [];
          this.assignedVehicles = [...this.selectedVinsAndDriver];
          this.assignedVins = this.assignedVehicles.map(ele => ele.vin);
          this.rows = [...this.rows];
          this.changeDetectorRef.detectChanges();
        }
      });
    
  }

  deselectVehicle() {
    this.assignedVehicles = [];
    this.assignedVins = [];
    this.assignedVehicles = [...this.selectedVinsAndDriver];
    this.assignedVins = this.assignedVehicles.map(ele => ele.vin);
    this.rows = [...this.rows];
    this.changeDetectorRef.detectChanges();
  }

  isAssignBtnDisabled() {
    let flag = true;
    if (this.selectedVins.length !== this.assignedVins.length) {
      return false;
    } else {
      this.selectedVins.forEach(ele => {
        if (!this.assignedVins.includes(ele)) {
          flag = false;
        }
      });
    }
    return flag;
  }

  getRowClass = (row: any) => {
    return {
      'assigned-row': this.assignedVins.includes(row.vin)
    };
  }

  clearInputField(field) {
    this.vehicleForm.get(field).reset();
    if (field == 'pickUpName') this.selectedPickupData = null;
    else if (field == 'dropName') this.selectedDropData = null;
  }
}