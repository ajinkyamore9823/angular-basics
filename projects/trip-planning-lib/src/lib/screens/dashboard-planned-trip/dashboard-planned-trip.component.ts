import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { PlanTripControllerService } from 'api-lib';

@Component({
  selector: 'lib-dashboard-planned-trip',
  templateUrl: './dashboard-planned-trip.component.html',
  styleUrls: ['./dashboard-planned-trip.component.scss']
})
export class DashboardPlannedTripComponent implements OnInit {
  @ViewChild('myTable') table: any;
  searchText;
  ColumnMode = ColumnMode;
  mainContentOptions = {
    tabs: ['Trip Overview']
  };
  activeSlide = 'Trip Overview'

  rows = [{
    tripName: 'TV Delivery', noOfVehicles: 3, tripStatus: 'in-progress', tripStartTime: 'Aug 06,2022 ,14:30', srcPlace: { location: 'Pune' }, destPlaces: { location: 'Nashik' },
    vins:
      [{ make: 'Honda', registration: 'MH26', vin: '12121212', driver: 'Tom' },
      { make: 'Honda', registration: 'MH26', vin: '12121212', driver: 'Tom1' },
      { make: 'Honda', registration: 'MH26', vin: '12121212', driver: 'Tom2' }]
  },
  {
    tripName: 'Box Delivery', noOfVehicles: 3, tripStatus: 'pending', tripStartTime: 'Aug 06,2022 ,14:30', srcPlace: { location: 'Pune' }, destPlaces: { location: 'Nashik' },
    vins:
      [{ make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' }]
  },
  {
    tripName: 'Cement Delivery', noOfVehicles: 3, tripStatus: 'completed', tripStartTime: 'Aug 06,2022 ,14:30', srcPlace: { location: 'Pune' }, destPlaces: { location: 'Nashik' },
    vins:
      [{ make: 'Honda2', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda2', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda2', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' }]
  },
  {
    tripName: 'ABC Delivery', noOfVehicles: 3, tripStatus: 'canceled', tripStartTime: 'Aug 06,2022 ,14:30', srcPlace: { location: 'Pune' }, destPlaces: { location: 'Nashik' },
    vins:
      [{ make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' }]
  },];



  CURR_PAGE = 1;
  PAGES = 10;
  selectedPageSize = 10;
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

  constructor(private planTripControllerService: PlanTripControllerService, private route: Router) { }

  ngOnInit(): void {
    this.getAllTrips();
  }

  getAllTrips() {
    this.planTripControllerService.getAllPlannedTripsUsingGET().subscribe(res => {
      console.log(res);
      // this.rows = res;
    })
  }

  afterSelectingPageSize(event) {
    this.selectedPageSize = event.value;
    this.CURR_PAGE = 1;
  }

  afterPageSelected(page: any) {
    this.CURR_PAGE = page;
  }


  toggleExpandRow(row) {
    console.log('Toggled Expand Row!', row);
    this.table.rowDetail.toggleExpandRow(row);
  }

  onDetailToggle(event) {
    console.log('Detail Toggled', event);
  }

  onCreateTripClick(){
    this.route.navigateByUrl('/screens/trip-planning/assign-trip');
  }

  onDriverChange(row) {
    this.route.navigateByUrl('/screens/trip-planning/assign-driver');
  }

  getColorClass(value) {
    switch (value) {
      case 'completed': {
        return 'color-green';
      }
      case 'in-progress': {
        return 'color-blue'
      }
      case 'pending': {
        return 'color-yellow'
      }
      case 'canceled': {
        return 'color-red'
      }
    }
  }

  onEditClick(row) {
    console.log(row);
  }

  onDeleteClick(row) {
    console.log(row);

  }

}
