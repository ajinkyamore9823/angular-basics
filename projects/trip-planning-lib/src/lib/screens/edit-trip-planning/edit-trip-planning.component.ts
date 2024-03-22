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
  public rows = [];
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
    this.onDriverSelection(this.drivers[0]);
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

  keyword: string = "";
  public drivers = [
    {
      name: "John Doe",
      rating: 8
    },
    {
      name: "Alice Smith",
      rating: 9.5
    },
    {
      name: "Emily Davis",
      rating: 8.9
    },
    {
      name: "Michael Brown",
      rating: 6.8
    },
    {
      name: "Sophia Rodriguez",
      rating: 9.2
    },
    {
      name: "Jane Smith",
      rating: 9.2
    },
    {
      name: "David Johnson",
      rating: 7.5
    },
 
    {
      name: "Emily Davis",
      rating: 8.7
    },
 
    {
      name: "Michael Brown",
      rating: 6.8
    },
 
    {
      name: "Sarah Wilson",
      rating: 8.9
    },
 
    {
      name: "Robert Jones",
      rating: 7.3
    },
 
    {
      name: "Jennifer Martinez",
      rating: 8.6
    },
 
    {
      name: "Daniel Lee",
      rating: 9.1
    }
  ];
  public selectedDriver = this.drivers[0];
  public filteredDrivers = this.drivers;

  showDropdown() {
    let dropDown = document.getElementById('dropDown');
    if (dropDown != null) dropDown.style.display = (dropDown?.style.display == "flex") ? "none" : "flex";
  }

  onDriverSelection(driver: any) {
    console.log(driver);
    this.selectedDriver = driver;
  }
  
  search(keyword: string): void {
    if (keyword.trim() !== '') {
      this.filteredDrivers = this.drivers.filter(driver =>
        driver.name.toLowerCase().startsWith(keyword.toLowerCase())
      );
    } else {
      this.filteredDrivers = this.drivers;
    }
  }
 
}
