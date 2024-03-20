import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { PlanTripControllerService } from 'api-lib';


interface Option {
  name: string;
  description: string;
}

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
  public rows = [
    {
      'makeModel': "K.Car",
      'registrationNo': 'M ZS7299',
      'vin': '1N4AL1D96C260042',
      'driverScore': 8.1,
      'driver': "James"
    },
    {
      'makeModel': "K.Car",
      'registrationNo': 'M ZS7299',
      'vin': '1N4AL1D96C260042',
      'driverScore': 8.1,
      'driver': "James"
    },
    {
      'makeModel': "K.Car",
      'registrationNo': 'M ZS7299',
      'vin': '1N4AL1D96C260042',
      'driverScore': 8.1,
      'driver': "James"
    },
    {
      'makeModel': "K.Car",
      'registrationNo': 'M ZS7299',
      'vin': '1N4AL1D96C260042',
      'driverScore': 8.1,
      'driver': "James"
    },
    {
      'makeModel': "K.Car",
      'registrationNo': 'M ZS7299',
      'vin': '1N4AL1D96C260042',
      'driverScore': 8.1,
      'driver': "James"
    },
    {
      'makeModel': "K.Car",
      'registrationNo': 'M ZS7299',
      'vin': '1N4AL1D96C260042',
      'driverScore': 8.1,
      'driver': "James"
    }];
  public rows1 = [];
  public options: Option[] = [
    { name: 'Option 1', description: 'Description 1' },
    { name: 'Option 2', description: 'Description 2' },
    // Add more options as needed
  ];
  public filteredOptions: Option[] = [];
  public searchText = '';
  public data: any;
  public tripDetails:any = [];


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
    private planTripService: PlanTripControllerService) {

    this.route.queryParams.subscribe(params => {
      if (params) {
        this.data = { ...params };
      }
    });
  }

  public ngOnInit(): void {
    this.getTripDetailsByTripId(this.data.tripId);
    this.filteredOptions = this.options;
  }


  // get trip details by trip id
  public getTripDetailsByTripId(tripId) {
    this.planTripService.getTripByTripIdUsingGET(tripId).subscribe(res => {
      this.tripDetails = res;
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

}
