import { Component, ElementRef, OnInit, ViewChild } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ColumnMode, SelectionType } from "@swimlane/ngx-datatable";
import { ErrorHandlingService, IntercomService, PaginationComponent, TOASTER_TYPES } from "common-lib";
import * as AtlasRest from "azure-maps-rest";
import * as Atlas from "azure-maps-control";
import { PlanTripControllerService } from "api-lib";
import * as moment_ from "moment";
import { FilterVehiclesResourceService } from "api-lib";

const moment = moment_;
declare let FullscreenControl;

@Component({
  selector: "lib-trip-planning",
  templateUrl: "./trip-planning.component.html",
  styleUrls: ["./trip-planning.component.scss"],
})
export class TripPlanningComponent implements OnInit {
  vehicleForm: FormGroup;
  @ViewChild("fromDateTime") fromDateTimeEl: any;
  showCal = false;


  allGeofenceMap: Atlas.Map;


  @ViewChild("fromDateTimeReturn") fromDateTimeReturn: any;
  showCalReturn = false;

  fromDate: any = new Date(new Date().getTime() + 5 * 60000).toLocaleString(
    "en-US",
    { hour12: true }
  );
  fromDateReturn: any = new Date(
    new Date().getTime() + 5 * 60000
  ).toLocaleString("en-US", { hour12: true });

  isCompValid: boolean = false;
  isCompValidReturn = false;
  filterCarType = false;
  isListView: boolean = false;
  mainContentOptions = {
    tabs: ["Trip Planning"],
  };

  mapSearchResultsPickUp = [];
  mapSearchResultsDrop = [];

  @ViewChild("mapSearchInputPickUp") public mapSearchInputPickUp: ElementRef;
  @ViewChild("mapSearchInputDrop") public mapSearchInputDrop: ElementRef;

  mapSearchURL: any;
  selectedPickupData;
  selectedDropData;

  rows = [];
  CURR_PAGE = 1;
  PAGES = 0;
  selectedPageSize = 5;
  ColumnMode = ColumnMode;
  @ViewChild("ndgFPg") elPagination: any;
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

  filterApiRes = [];

  filterApiResponseOriginal = this.filterApiRes;

  selectedVins = [];

  constructor(
    private intercom: IntercomService,
    private formBuilder: FormBuilder,
    public errorHandlingService: ErrorHandlingService,
    private filterVehiclesResourceService: FilterVehiclesResourceService
  ) { }

  ngOnInit(): void {
    this.intercom.setSelectedModule("trip-mgmt");
    this.createForm();

  }

  createForm() {
    this.vehicleForm = this.formBuilder.group({
      vehicleType: ["car", Validators.required],
      journeyType: ["oneWay", Validators.required],
      tripName: ["", Validators.required],
      pickUpName: ["", Validators.required],
      dropName: ["", Validators.required],
      returnPickUpName: [{ value: "", disabled: true }],
      returnDropName: [{ value: "", disabled: true }],
    });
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
  }

  showFromCalendarForReturn() {
    this.showCalReturn = !this.showCalReturn;
  }

  afterTabSelected(e) {
    console.log(e);
  }

  onJourneyTypeChange(event) {
    if (event.value === "oneWay") {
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
    this.fromDate = date;

    if (this.fromDate < new Date()) {
      this.intercom.showToaster(
        "Invalid Date",
        "Past Date/Time Selected!\n Please select a valid start date!",
        TOASTER_TYPES.ERROR
      );
      this.fromDate = null;
      this.fromDateTimeEl.clearDateTime();
      return;
    }
  }

  afterDateSelectedForReturn(date) {
    this.fromDateReturn = date;

    if (this.fromDateReturn < new Date()) {
      this.intercom.showToaster(
        "Invalid Date",
        "Past Date/Time Selected!\n Please select a valid start date!",
        TOASTER_TYPES.ERROR
      );
      this.fromDateReturn = null;
      this.fromDateTimeReturn.clearDateTime();
      return;
    }
  }

  onFindCarBtnClick() {
    if (this.vehicleForm.valid) {
      this.getMasterFilter();
      this.findVehicleClick();
    } else {
      this.vehicleForm.markAllAsTouched();
    }
  }

  toggleSelection(event, element, parentObj, ind) {

    let indexOfParam = this.selectedFilters[ind][parentObj.filterName].indexOf(element.paramName)
    if (indexOfParam === -1) {
      this.selectedFilters[ind][parentObj.filterName].push(element.paramName);
    } else {
      this.selectedFilters[ind][parentObj.filterName].splice(indexOfParam, 1);
    }

    console.log(this.selectedFilters);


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

  onPickUpSelect(item) {
    this.selectedPickupData = item;
    this.vehicleForm.controls.pickUpName.setValue(item.name);
    this.vehicleForm.controls.returnDropName.setValue(item.name);
    this.mapSearchResultsPickUp = [];
  }

  onDropSelect(item) {
    this.selectedDropData = item;
    this.vehicleForm.controls.dropName.setValue(item.name);
    this.vehicleForm.controls.returnPickUpName.setValue(item.name);
    this.mapSearchResultsDrop = [];
  }

  findVehicleClick() {
    const tripDate = moment(this.fromDate).format("YYYY-MM-DD HH:mm:ss");

    let obj = {
      customerId: 0,
      destPlaces: [
        {
          lat: this.selectedDropData.position.lat,
          lng: this.selectedDropData.position.lon,
          location: this.selectedDropData.name,
        },
      ],
      returnTripTime: {
        date: 0,
        hours: 0,
        minutes: 0,
        month: 0,
        nanos: 0,
        seconds: 0,
        time: 0,
        year: 0,
      },
      srcPlace: {
        lat: this.selectedPickupData.position.lat,
        lng: this.selectedPickupData.position.lon,
        location: this.selectedPickupData.name,
      },
      tripEndTime: {
        date: 0,
        hours: 0,
        minutes: 0,
        month: 0,
        nanos: 0,
        seconds: 0,
        time: 0,
        year: 0,
      },
      tripName: this.vehicleForm.controls.tripName.value,
      tripStartTime: {
        date: moment(this.fromDate).date(),
        hours: moment(this.fromDate).hour(),
        minutes: moment(this.fromDate).minute(),
        month: moment(this.fromDate).month(),
        nanos: 0,
        seconds: moment(this.fromDate).second(),
        time: 0,
        year: moment(this.fromDate).year(),
      },
      tripType: this.vehicleForm.controls.journeyType.value,
      vehicleType: this.vehicleForm.controls.vehicleType.value,
      vins: ["string"],
    };

    console.log("obj ---->> ", obj);

    // this.planTripControllerService.createTripUsingPOST(obj).subscribe((res) => {
    //   console.log(res);

    // })

    this.getVinList();
  }

  onRowCheckboxClick(item) {
    let ind = this.selectedVins.indexOf(item.vin);
    if (ind !== -1) {
      this.selectedVins.splice(ind, 1);
    } else {
      this.selectedVins.push(item.vin);
    }

  }

  afterSelectingPageSize(event) {
    this.selectedPageSize = event.value;
  }

  onApplyFilterClick() {
    const convertedFilters: string[] = [];
    let multipleFiltersWithItems = 0;

    this.selectedFilters.forEach(filter => {
      const filterKeys = Object.keys(filter).filter(key => key !== "filterName");
      if (filterKeys.length > 0 && (filter[filterKeys[0]] as string[]).length > 0) {
        const filterString = filterKeys.map(key => {
          if (Array.isArray(filter[key])) {
            const values = filter[key].map(value => `"${value}"`).join(",");
            return `{"${key}":{"$in":[${values}]}}`;
          } else {
            const value = filter[key].charAt(0).toUpperCase() + filter[key].slice(1);
            return `{"${key}_name":"${value}"}`;
          }
        }).join(",");
        convertedFilters.push(`{${filterString}}`);
        multipleFiltersWithItems++;
      }
    });

    let finalString: string;
    if (multipleFiltersWithItems > 1) {
      finalString = `{"$and":[${convertedFilters.join(",")}]}`;
    } else {
      finalString = convertedFilters.join(",");
    }
    console.log(finalString);
  }


  

  afterPageSelected(page: any) {
    this.CURR_PAGE = page;
  }

  getVinList() {

    this.rows = [];

    let reqObj = {
      filterCriteria: '',
    }

    this.filterVehiclesResourceService.getFilteredVehiclesListUsingPOST(reqObj, this.CURR_PAGE, undefined, this.selectedPageSize).subscribe(res => {
      console.log(res);
      this.rows = res.content;
      
    });

    // this.rows = [
    //   {
    //     model: "BMW - X1 SZ",
    //     registrationNumber: "40",
    //     vin: 20,
    //     PICKUP: "12PM",
    //     driverName: "Tom",
    //   },
    //   {
    //     model: "Audi SZ",
    //     registrationNumber: "41",
    //     vin: 21,
    //     PICKUP: "12PM",
    //     driverName: "Jack",
    //   },
    //   {
    //     model: "Mercedes",
    //     registrationNumber: "42",
    //     vin: 33,
    //     PICKUP: "12PM",
    //     driverName: "Tin",
    //   },
    //   {
    //     model: "Honda",
    //     registrationNumber: "43",
    //     vin: 22,
    //     PICKUP: "12PM",
    //     driverName: "Dan",
    //   },
    //   {
    //     model: "Suzuki",
    //     registrationNumber: "44",
    //     vin: 24,
    //     PICKUP: "12PM",
    //     driverName: "Ran",
    //   },
    //   {
    //     model: "Hyundai",
    //     registrationNumber: "45",
    //     vin: 25,
    //     PICKUP: "12PM",
    //     driverName: "Sazi",
    //   },
    //   {
    //     model: "Tata",
    //     registrationNumber: "46",
    //     vin: 26,
    //     PICKUP: "12PM",
    //     driverName: "Porter",
    //   },
    //   {
    //     model: "Kia",
    //     registrationNumber: "47",
    //     vin: 27,
    //     PICKUP: "12PM",
    //     driverName: "Harry",
    //   },
    //   {
    //     model: "Honda",
    //     registrationNumber: "48",
    //     vin: 28,
    //     PICKUP: "12PM",
    //     driverName: "Sam",
    //   },
    //   {
    //     model: "VW Polo",
    //     registrationNumber: "49",
    //     vin: 29,
    //     PICKUP: "12PM",
    //     driverName: "Jack",
    //   },
    //   {
    //     model: "Creta",
    //     registrationNumber: "50",
    //     vin: 80,
    //     PICKUP: "12PM",
    //     driverName: "Tiger",
    //   },
    //   {
    //     model: "Toyota",
    //     registrationNumber: "51",
    //     vin: 812,
    //     PICKUP: "12PM",
    //     driverName: "Mical",
    //   },
    //   {
    //     model: "Maruti",
    //     registrationNumber: "52",
    //     vin: 811,
    //     PICKUP: "12PM",
    //     driverName: "Jack",
    //   },
    // ];

    // this.rows = [...this.rows];
    // this.rows1 = [...this.rows];

    // this.paginatedRows = PaginationComponent.processPages(
    //   this.rows,
    //   this.PAGES,
    //   this.selectedPageSize
    // );
    // this.PAGES = this.paginatedRows.length;
    // this.CURR_PAGE = 1;

    // });
  }

  updateSearchModel(text) {
    console.log(text);
  }

  onAssignClick() {
    let successMessage = "Trip planned and Vehicles assigned successfully";
    let desc = `From: ${this.selectedPickupData.name} To: ${this.selectedDropData.name}`;
    this.intercom.showToaster(successMessage, desc, TOASTER_TYPES.SUCCESS);
  }

  onRestClick() {
    this.createFilterArr();
  }

  closeMap() {
    // this.allGeofenceMap.popups.clear();
    // this.allGeofenceMap.markers.clear();
    // this.allGeofenceMap.sources.clear();
    this.allGeofenceMap.clear();
    console.log('sdsdsd');

  }


  // Map for all geofence
  loadAllGeofenceMap() {
    this.allGeofenceMap = new Atlas.Map('allgeofenceMap', {
      center: [this.selectedPickupData.position.lon, this.selectedPickupData.position.lat],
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

  AddMarkers(element, locationType) {
    console.log('into add markers');

    const markerColor = 'Blue';
    let markers = new Atlas.HtmlMarker({
      position: [element.position.lon, element.position.lat],
      htmlContent: `<div><div class='pin' style="background:${markerColor}"></div><div class='pulse'></div></div>`,
      pixelOffset: [5, -18],
      draggable: false,
      popup: new Atlas.Popup({
        content: `<div style="font-family:Work Sans;padding:10px;background:black;color:white;border-radius:5px;font-size: 16px;">${locationType} : ${element.name} </div>`,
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

  createRoute() {
    //Use MapControlCredential to share authentication between a map control and the service module.
    let pipeline = AtlasRest.MapsURL.newPipeline(new AtlasRest.MapControlCredential(this.allGeofenceMap));

    //Construct the RouteURL object
    let routeURL = new AtlasRest.RouteURL(pipeline);

    //Wait until the map resources are ready.

    let dataSource = new Atlas.source.DataSource();
    this.allGeofenceMap.sources.add(dataSource);

    //Create the GeoJSON objects which represent the start and end points of the route.
    let startPoint = new Atlas.data.Feature(new Atlas.data.Point([this.selectedPickupData.position.lon, this.selectedPickupData.position.lat]),
      {
        // title: "Pune",
        // icon: "pin-blue"
      });

    let endPoint = new Atlas.data.Feature(new Atlas.data.Point([this.selectedDropData.position.lon, this.selectedDropData.position.lat]),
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
    });

  }


  onClickMarker() {
    console.log('marker click');

  }

  getMasterFilter() {


    this.filterVehiclesResourceService.getAllAvailableVehicleFiltersUsingGET().subscribe((res:any) => {
      console.log(res);
      this.filterApiRes = res.vehicleFilterDetails;
      this.createFilterArr();
    });

    // this.filterApiRes = [
    //   {
    //     filterName: "vehicle_types",
    //     filterDisplayName: "Vehicle Type",
    //     filterOrder: "1",
    //     filterParameters: [
    //       {
    //         paramId: 1,
    //         paramName: "car",
    //         paramDisplayName: "car",
    //         isActive: true,
    //       },
    //       {
    //         paramId: 5,
    //         paramName: "truck",
    //         paramDisplayName: "truck",
    //         isActive: true,
    //       },
    //     ],
    //   },

    //   {
    //     filterName: "vehicle_model_types",
    //     filterDisplayName: "Car Type",
    //     filterOrder: "2",
    //     filterParameters: [
    //       {
    //         paramId: 1,
    //         paramName: "Hatchback",
    //         paramDisplayName: "Hatchback",
    //         isActive: true,
    //       },
    //       {
    //         paramId: 2,
    //         paramName: "Sedan",
    //         paramDisplayName: "Sedan",
    //         isActive: true,
    //       },
    //       {
    //         paramId: 3,
    //         paramName: "SUV",
    //         paramDisplayName: "SUV",
    //         isActive: false,
    //       },
    //     ],
    //   },

    //   {
    //     filterName: "vehicle_fuel_types",
    //     filterDisplayName: "Fuel Type",
    //     filterOrder: "3",
    //     filterParameters: [
    //       {
    //         paramId: 1,
    //         paramName: "electric",
    //         paramDisplayName: "electric",
    //         isActive: true,
    //       },
    //       {
    //         paramId: 2,
    //         paramName: "petrol",
    //         paramDisplayName: "petrol",
    //         isActive: true,
    //       },
    //       {
    //         paramId: 3,
    //         paramName: "diesel",
    //         paramDisplayName: "diesel",
    //         isActive: false,
    //       },
    //     ],
    //   },
    // ];

    // this.createFilterArr();


  }
}
