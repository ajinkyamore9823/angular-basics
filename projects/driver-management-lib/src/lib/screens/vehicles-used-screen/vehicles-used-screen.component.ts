import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { DriverScoreControllerService } from 'api-lib';
import { PaginationComponent } from 'common-lib';

@Component({
  selector: 'lib-vehicles-used-screen',
  templateUrl: './vehicles-used-screen.component.html',
  styleUrls: ['./vehicles-used-screen.component.scss']
})
export class VehiclesUsedScreenComponent implements OnInit,OnChanges {

  @Input() driverId : number;

  CURR_PAGE = 1;
  PAGES = 0;
  selectedPageSize = 10;
  pageSizeOptions = [
    { value: "5"  },
    { value: "10" },
    { value: "15" },
    { value: "20" },
    { value: "25" },
  ];

  vehiclesDisplayedColumns: string[] = [
    'DRIVER_MANAGEMENT.DASHBOARD.VEHICLE_REGISTRATION', 
    'DRIVER_MANAGEMENT.DASHBOARD.TRIPS', 
    'DRIVER_MANAGEMENT.DASHBOARD.TOTAL_DISTANCE_KM', 
    'DRIVER_MANAGEMENT.DASHBOARD.FAULTS', 
    'DRIVER_MANAGEMENT.DASHBOARD.ALERTS',
    ' '];

  vehicleDataSource = [];
  paginatedRows = [[]];
  userPreDistance = '';

  constructor(private driverScoreControllerService:DriverScoreControllerService) { }
 
  ngOnChanges(changes: SimpleChanges): void {
    this.getVehicleList();
  }

  getVehicleList(){
    this.driverScoreControllerService.getAllVehiclesByDriverIdUsingGET(this.driverId).subscribe(res => {
      this.userPreDistance = res.userPrefUnitDistance || res.systemDefaultUnitDistance;
      this.vehiclesDisplayedColumns[2] = this.userPreDistance === 'miles' ? 
      'DRIVER_MANAGEMENT.DASHBOARD.TOTAL_DISTANCE_MILES' : 
      'DRIVER_MANAGEMENT.DASHBOARD.TOTAL_DISTANCE_KM';
      this.createTableArray(res);
    })
  }

  ngOnInit(): void {
  }

  createTableArray(res){
    if(this.userPreDistance === 'miles') {
    this.vehicleDataSource = res.vehicleDetails.map(ele => {
      return {
        'DRIVER_MANAGEMENT.DASHBOARD.VEHICLE_REGISTRATION' : ele.regNumber,
        'DRIVER_MANAGEMENT.DASHBOARD.TRIPS':ele.tripCount,
        'DRIVER_MANAGEMENT.DASHBOARD.TOTAL_DISTANCE_MILES':ele.totalDistance,
        'DRIVER_MANAGEMENT.DASHBOARD.FAULTS':ele.faultCount,
        'DRIVER_MANAGEMENT.DASHBOARD.ALERTS':ele.alertCount
      };
    })
  }else {
    this.vehicleDataSource = res.vehicleDetails.map(ele => {
      return {
        'DRIVER_MANAGEMENT.DASHBOARD.VEHICLE_REGISTRATION' : ele.regNumber,
        'DRIVER_MANAGEMENT.DASHBOARD.TRIPS':ele.tripCount,
        'DRIVER_MANAGEMENT.DASHBOARD.TOTAL_DISTANCE_KM':ele.totalDistance,
        'DRIVER_MANAGEMENT.DASHBOARD.FAULTS':ele.faultCount,
        'DRIVER_MANAGEMENT.DASHBOARD.ALERTS':ele.alertCount
      };
    })
  }
    this.createPagination();
  }

  /*
    // jscpd:ignore-start
  */
  createPagination() {
    if(this.vehicleDataSource.length){
      this.paginatedRows = PaginationComponent.processPages(this.vehicleDataSource, this.PAGES, this.selectedPageSize)
      this.PAGES = this.paginatedRows.length;
      this.CURR_PAGE = 1;
    }else{
      this.paginatedRows = [[]];
      this.PAGES = this.paginatedRows.length;
      this.CURR_PAGE = 1;
    }
    
  }

  afterSelectingPageSize(event) {
    this.selectedPageSize = event.value;
    this.createPagination();
  }

  afterPageSelected(page: any) {
    this.CURR_PAGE = page;
  }

   /*
    // jscpd:ignore-end
  */
}
