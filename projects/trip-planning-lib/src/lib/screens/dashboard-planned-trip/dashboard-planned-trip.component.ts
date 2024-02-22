import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { PlanTripControllerService } from 'api-lib';
import { PaginationComponent } from 'common-lib';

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
  paginatedRows = [];
  rows = [{
    tripName: 'TV Delivery', noOfVehicles: 3, tripStatus: 'In-Progress', tripStartTime: 'Aug 06,2022 ,14:30', srcPlace: { location: 'Pune' }, destPlaces: [{ location: 'Nashik' }, { location: 'Mumbai' }],
    vins:
      [{ make: 'Honda', registration: 'MH26', vin: '12121212', driver: 'Tom' },
      { make: 'Honda', registration: 'MH26', vin: '12121212', driver: 'Tom1' },
      { make: 'Honda', registration: 'MH26', vin: '12121212', driver: 'Tom2' }]
  },
  {
    tripName: 'Box Delivery', noOfVehicles: 3, tripStatus: 'Planned', tripStartTime: 'Aug 06,2022 ,14:30', srcPlace: { location: 'Pune' }, destPlaces: [{ location: 'Nashik' }, { location: 'Mumbai' }],
    vins:
      [{ make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' }]
  },
  {
    tripName: 'Cement Delivery', noOfVehicles: 3, tripStatus: 'Completed', tripStartTime: 'Aug 06,2022 ,14:30', srcPlace: { location: 'Pune' }, destPlaces: [{ location: 'Nashik' }, { location: 'Mumbai' }],
    vins:
      [{ make: 'Honda2', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda2', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda2', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' }]
  },
  {
    tripName: 'ABC Delivery', noOfVehicles: 3, tripStatus: 'Cancelled', tripStartTime: 'Aug 06,2022 ,14:30', srcPlace: { location: 'Pune' }, destPlaces: [{ location: 'Nashik' }, { location: 'Mumbai' }],
    vins:
      [{ make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' }]
  },
  {
    tripName: 'TV Delivery', noOfVehicles: 3, tripStatus: 'In-Progress', tripStartTime: 'Aug 06,2022 ,14:30', srcPlace: { location: 'Pune' }, destPlaces: [{ location: 'Nashik' }, { location: 'Mumbai' }],
    vins:
      [{ make: 'Honda', registration: 'MH26', vin: '12121212', driver: 'Tom' },
      { make: 'Honda', registration: 'MH26', vin: '12121212', driver: 'Tom1' },
      { make: 'Honda', registration: 'MH26', vin: '12121212', driver: 'Tom2' }]
  },
  {
    tripName: 'Box Delivery', noOfVehicles: 3, tripStatus: 'Planned', tripStartTime: 'Aug 06,2022 ,14:30', srcPlace: { location: 'Pune' }, destPlaces: [{ location: 'Nashik' }, { location: 'Mumbai' }],
    vins:
      [{ make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' }]
  },
  {
    tripName: 'Cement Delivery', noOfVehicles: 3, tripStatus: 'Completed', tripStartTime: 'Aug 06,2022 ,14:30', srcPlace: { location: 'Pune' }, destPlaces: [{ location: 'Nashik' }, { location: 'Mumbai' }],
    vins:
      [{ make: 'Honda2', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda2', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda2', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' }]
  },
  {
    tripName: 'ABC Delivery', noOfVehicles: 3, tripStatus: 'Cancelled', tripStartTime: 'Aug 06,2022 ,14:30', srcPlace: { location: 'Pune' }, destPlaces: [{ location: 'Nashik' }, { location: 'Mumbai' }],
    vins:
      [{ make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' }]
  },
  {
    tripName: 'TV Delivery', noOfVehicles: 3, tripStatus: 'In-Progress', tripStartTime: 'Aug 06,2022 ,14:30', srcPlace: { location: 'Pune' }, destPlaces: [{ location: 'Nashik' }, { location: 'Mumbai' }],
    vins:
      [{ make: 'Honda', registration: 'MH26', vin: '12121212', driver: 'Tom' },
      { make: 'Honda', registration: 'MH26', vin: '12121212', driver: 'Tom1' },
      { make: 'Honda', registration: 'MH26', vin: '12121212', driver: 'Tom2' }]
  },
  {
    tripName: 'Box Delivery', noOfVehicles: 3, tripStatus: 'Planned', tripStartTime: 'Aug 06,2022 ,14:30', srcPlace: { location: 'Pune' }, destPlaces: [{ location: 'Nashik' }, { location: 'Mumbai' }],
    vins:
      [{ make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' }]
  },
  {
    tripName: 'Cement Delivery', noOfVehicles: 3, tripStatus: 'Completed', tripStartTime: 'Aug 06,2022 ,14:30', srcPlace: { location: 'Pune' }, destPlaces: [{ location: 'Nashik' }, { location: 'Mumbai' }],
    vins:
      [{ make: 'Honda2', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda2', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda2', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' }]
  },
  {
    tripName: 'ABC Delivery', noOfVehicles: 3, tripStatus: 'Cancelled', tripStartTime: 'Aug 06,2022 ,14:30', srcPlace: { location: 'Pune' }, destPlaces: [{ location: 'Nashik' }, { location: 'Mumbai' }],
    vins:
      [{ make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' }]
  },
  {
    tripName: 'TV Delivery', noOfVehicles: 3, tripStatus: 'In-Progress', tripStartTime: 'Aug 06,2022 ,14:30', srcPlace: { location: 'Pune' }, destPlaces: [{ location: 'Nashik' }, { location: 'Mumbai' }],
    vins:
      [{ make: 'Honda', registration: 'MH26', vin: '12121212', driver: 'Tom' },
      { make: 'Honda', registration: 'MH26', vin: '12121212', driver: 'Tom1' },
      { make: 'Honda', registration: 'MH26', vin: '12121212', driver: 'Tom2' }]
  },
  {
    tripName: 'Box Delivery', noOfVehicles: 3, tripStatus: 'Planned', tripStartTime: 'Aug 06,2022 ,14:30', srcPlace: { location: 'Pune' }, destPlaces: [{ location: 'Nashik' }, { location: 'Mumbai' }],
    vins:
      [{ make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' }]
  },
  {
    tripName: 'Cement Delivery', noOfVehicles: 3, tripStatus: 'Completed', tripStartTime: 'Aug 06,2022 ,14:30', srcPlace: { location: 'Pune' }, destPlaces: [{ location: 'Nashik' }, { location: 'Mumbai' }],
    vins:
      [{ make: 'Honda2', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda2', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda2', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' }]
  },
  {
    tripName: 'ABC Delivery', noOfVehicles: 3, tripStatus: 'Cancelled', tripStartTime: 'Aug 06,2022 ,14:30', srcPlace: { location: 'Pune' }, destPlaces: [{ location: 'Nashik' }, { location: 'Mumbai' }],
    vins:
      [{ make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' }]
  },
  {
    tripName: 'TV Delivery', noOfVehicles: 3, tripStatus: 'In-Progress', tripStartTime: 'Aug 06,2022 ,14:30', srcPlace: { location: 'Pune' }, destPlaces: [{ location: 'Nashik' }, { location: 'Mumbai' }],
    vins:
      [{ make: 'Honda', registration: 'MH26', vin: '12121212', driver: 'Tom' },
      { make: 'Honda', registration: 'MH26', vin: '12121212', driver: 'Tom1' },
      { make: 'Honda', registration: 'MH26', vin: '12121212', driver: 'Tom2' }]
  },
  {
    tripName: 'Box Delivery', noOfVehicles: 3, tripStatus: 'Planned', tripStartTime: 'Aug 06,2022 ,14:30', srcPlace: { location: 'Pune' }, destPlaces: [{ location: 'Nashik' }, { location: 'Mumbai' }],
    vins:
      [{ make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' }]
  },
  {
    tripName: 'Cement Delivery', noOfVehicles: 3, tripStatus: 'Completed', tripStartTime: 'Aug 06,2022 ,14:30', srcPlace: { location: 'Pune' }, destPlaces: [{ location: 'Nashik' }, { location: 'Mumbai' }],
    vins:
      [{ make: 'Honda2', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda2', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda2', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' }]
  },
  {
    tripName: 'ABC Delivery', noOfVehicles: 3, tripStatus: 'Cancelled', tripStartTime: 'Aug 06,2022 ,14:30', srcPlace: { location: 'Pune' }, destPlaces: [{ location: 'Nashik' }, { location: 'Mumbai' }],
    vins:
      [{ make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' }]
  },
  {
    tripName: 'TV Delivery', noOfVehicles: 3, tripStatus: 'In-Progress', tripStartTime: 'Aug 06,2022 ,14:30', srcPlace: { location: 'Pune' }, destPlaces: [{ location: 'Nashik' }, { location: 'Mumbai' }],
    vins:
      [{ make: 'Honda', registration: 'MH26', vin: '12121212', driver: 'Tom' },
      { make: 'Honda', registration: 'MH26', vin: '12121212', driver: 'Tom1' },
      { make: 'Honda', registration: 'MH26', vin: '12121212', driver: 'Tom2' }]
  },
  {
    tripName: 'Box Delivery', noOfVehicles: 3, tripStatus: 'Planned', tripStartTime: 'Aug 06,2022 ,14:30', srcPlace: { location: 'Pune' }, destPlaces: [{ location: 'Nashik' }, { location: 'Mumbai' }],
    vins:
      [{ make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' }]
  },
  {
    tripName: 'Cement Delivery', noOfVehicles: 3, tripStatus: 'Completed', tripStartTime: 'Aug 06,2022 ,14:30', srcPlace: { location: 'Pune' }, destPlaces: [{ location: 'Nashik' }, { location: 'Mumbai' }],
    vins:
      [{ make: 'Honda2', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda2', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda2', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' }]
  },
  {
    tripName: 'ABC Delivery', noOfVehicles: 3, tripStatus: 'Cancelled', tripStartTime: 'Aug 06,2022 ,14:30', srcPlace: { location: 'Pune' }, destPlaces: [{ location: 'Nashik' }, { location: 'Mumbai' }],
    vins:
      [{ make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' }]
  },
  {
    tripName: 'TV Delivery', noOfVehicles: 3, tripStatus: 'In-Progress', tripStartTime: 'Aug 06,2022 ,14:30', srcPlace: { location: 'Pune' }, destPlaces: [{ location: 'Nashik' }, { location: 'Mumbai' }],
    vins:
      [{ make: 'Honda', registration: 'MH26', vin: '12121212', driver: 'Tom' },
      { make: 'Honda', registration: 'MH26', vin: '12121212', driver: 'Tom1' },
      { make: 'Honda', registration: 'MH26', vin: '12121212', driver: 'Tom2' }]
  },
  {
    tripName: 'Box Delivery', noOfVehicles: 3, tripStatus: 'Planned', tripStartTime: 'Aug 06,2022 ,14:30', srcPlace: { location: 'Pune' }, destPlaces: [{ location: 'Nashik' }, { location: 'Mumbai' }],
    vins:
      [{ make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' }]
  },
  {
    tripName: 'Cement Delivery', noOfVehicles: 3, tripStatus: 'Completed', tripStartTime: 'Aug 06,2022 ,14:30', srcPlace: { location: 'Pune' }, destPlaces: [{ location: 'Nashik' }, { location: 'Mumbai' }],
    vins:
      [{ make: 'Honda2', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda2', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda2', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' }]
  },
  {
    tripName: 'ABC Delivery', noOfVehicles: 3, tripStatus: 'Cancelled', tripStartTime: 'Aug 06,2022 ,14:30', srcPlace: { location: 'Pune' }, destPlaces: [{ location: 'Nashik' }, { location: 'Mumbai' }],
    vins:
      [{ make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' },
      { make: 'Honda1', registration: 'sdsd', vin: 'sdsd', driver: 'sasd' }]
  },];



  CURR_PAGE = 1;
  PAGES = 0;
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

  createArrayForTable() {
    this.rows.forEach(ele => {
      ele['destination'] = ele.destPlaces[0]
    })
  }

  createPagination() {
    this.paginatedRows = PaginationComponent.processPages(this.rows, this.PAGES, this.selectedPageSize)
    this.PAGES = this.paginatedRows.length;
    this.CURR_PAGE = 1;
  }

  getAllTrips() {
    // this.planTripControllerService.getAllPlannedTripsUsingGET().subscribe(res => {
    //   console.log(res);
    //   // this.rows = res;
    // })
    this.createArrayForTable();
    this.createPagination();

  }

  afterSelectingPageSize(event) {
    this.selectedPageSize = event.value;
    this.createPagination();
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

  onCreateTripClick() {
    this.route.navigateByUrl('/screens/trip-planning/assign-trip');
  }

  onDriverChange(row) {
    this.route.navigateByUrl('/screens/trip-planning/assign-driver');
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
    console.log(row);
  }

  onDeleteClick(row) {
    console.log(row);

  }

}
