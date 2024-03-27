import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { DriverScoreControllerService, PlanTripControllerService } from "api-lib";

@Component({
  selector: 'lib-edit-trip-planning',
  templateUrl: './edit-trip-planning.component.html',
  styleUrls: ['./edit-trip-planning.component.scss']
})

export class EditTripPlanningComponent implements OnInit {

  public mainContentOptions = {
    tabs: ['Trip Name']
  };
  public activeSlide = 'Trip Name';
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

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private planTripService: PlanTripControllerService,
    private driverScoreControllerService: DriverScoreControllerService,) {

    this.route.queryParams.subscribe(params => {
      if (params) {
        this.data = { ...params };
      }
    });
  }

  public ngOnInit(): void {
    this.getTripDetailsByTripId(this.data.tripId);
    this.getDriverList();
  }


  // get trip details by trip id
  public getTripDetailsByTripId(tripId) {
    this.planTripService.getTripByTripIdUsingGET(tripId).subscribe((res: any) => {
      this.tripDetails = res;
      //take last destPlace as destination.
      this.tripDetails['destination'] = this.tripDetails.destPlaces[this.tripDetails.destPlaces.length-1];

      this.selectedVinsAndDriver = res.vehicleDriverMappings.map(ele => {
        return { vin: ele.vin, driverId: ele.driverId }
      });
    })
  }

  public onCreateTripClick() { }

  public goToEditTripDetails() {
    const reqData = {
      tripId: this.data.tripId,
    };
    this.router.navigate(
      ['/screens/trip-planning/edit-trip-details'],
      { queryParams: reqData }
    );
  }

  public goToDashboardPlanningTrip() {
    const reqData = {};
    this.router.navigate(
      ['/screens/trip-planning/dashboard-planned-trip'],
      { queryParams: reqData }
    );
  }

  public getDriverList() {
    this.driverScoreControllerService.getDriverDetailsUsingGET().subscribe(res => {
      this.driverList = res;
      this.driverListOriginal = res;
    })
  }

  public onDriverSelect(event, row) {
    let index = this.selectedVinsAndDriver.findIndex(ele => ele.vin === row.vin);
    this.selectedVinsAndDriver[index].driverId = event.value.driverId;


    this.selectedVins = this.selectedVinsAndDriver.map(ele => ele.vin);
    this.selectedDrivers = this.selectedVinsAndDriver.map(ele => ele.driverId);
  }

  public filterDriver(event) {
    this.driverList = this.driverListOriginal.filter((ele: any) => ele.driverName.toLowerCase().includes(event.toLowerCase()));
  }

  public onCloseDriver() {
    this.driverList = this.driverListOriginal;
    this.driverSearchText = '';
  }


  public getValue(row) {
    let selectedInd = this.selectedVinsAndDriver.findIndex(ele => ele.vin === row.vin)
    if (selectedInd !== -1) {
      let driver = this.selectedVinsAndDriver[selectedInd].driverId;
      return this.driverListOriginal.filter(ele => ele.driverId === driver)[0];
    } else {
      return this.driverListOriginal.filter(ele => ele.driverId === row.driverId)[0];
    }
  }

  public getLabelForDriver(row) {
    let selectedInd = this.selectedVinsAndDriver.findIndex(ele => ele.vin === row.vin)
    if (selectedInd !== -1) {
      let driver = this.selectedVinsAndDriver[selectedInd]?.driverId;
      return this.driverListOriginal.filter(ele => ele?.driverId === driver)[0]?.driverName;
    } else {
      return this.driverListOriginal.filter(ele => ele?.driverId === row?.driverId)[0]?.driverName;
    }
  }

}
