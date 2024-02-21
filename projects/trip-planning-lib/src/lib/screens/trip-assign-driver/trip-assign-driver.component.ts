import { Component, OnInit } from '@angular/core';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { PlanTripControllerService } from 'api-lib';

@Component({
  selector: 'lib-trip-assign-driver',
  templateUrl: './trip-assign-driver.component.html',
  styleUrls: ['./trip-assign-driver.component.scss']
})
export class TripAssignDriverComponent implements OnInit {

  public ColumnMode = ColumnMode;
  public mainContentOptions = {
    tabs: ['Assign Driver']
  };
  public activeSlide = 'Assign Driver';
  public rows = [
    { driverId: 101, driverName: 'Jon Doe', score: 8.1, timeWindow: '08:00 - 18:00', contactNo: '+1 (555) 123-4567' },
    { driverId: 102, driverName: 'Jane Smith', score: 8.4, timeWindow: '08:00 - 18:00', contactNo: '+1 (555) 123-4567' },
    { driverId: 103, driverName: 'Jane Smith', score: 7, timeWindow: '08:00 - 18:00', contactNo: '+1 (555) 123-4567' },
    { driverId: 104, driverName: 'Jon Dany', score: 8.6, timeWindow: '08:00 - 18:00', contactNo: '+1 (555) 123-4567' }
  ];

  // table config
  // To-Do need to import from Const file
  public CURR_PAGE = 1;
  public PAGES = 10;
  public selectedPageSize = 10;
  public pageSizeOptions = [
    { value: "5" },
    { value: "10" },
    { value: "15" },
    { value: "20" },
    { value: "25" },
  ];

  constructor(private planTripControllerService: PlanTripControllerService) { }

  public ngOnInit(): void {
    this.getAllDriverList();
  }

  // get all driver list
  public getAllDriverList() {
  }

  public onAssignDriver() {

  }

  public onCancelDriver() {

  }

  public onDriverChange(data) {
    console.log(data);
  }

  public afterSelectingPageSize(event) {
    this.selectedPageSize = event.value;
    this.CURR_PAGE = 1;
  }

  public afterPageSelected(page: any) {
    this.CURR_PAGE = page;
  }

}
