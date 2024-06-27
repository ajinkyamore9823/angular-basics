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

  vehiclesDisplayedColumns: string[] = ['VEHICLE REGISTRATION', 'TRIPS', 'TOTAL DISTANCE', 'FAULTS', 'ALERTS',' '];

  vehicleDataSource = [];
  paginatedRows = [[]];

  constructor(private driverScoreControllerService:DriverScoreControllerService) { }
 
  ngOnChanges(changes: SimpleChanges): void {
    this.getVehicleList();
  }

  getVehicleList(){
    this.driverScoreControllerService.getAllVehiclesByDriverIdUsingGET(this.driverId).subscribe(res => {
      this.createTableArray(res);
    })
  }

  ngOnInit(): void {
  }

  createTableArray(res){
    this.vehicleDataSource = res.vehicleDetails.map(ele => {
      return {
        'VEHICLE REGISTRATION' : ele.regNumber,
        TRIPS:ele.tripCount,
        'TOTAL DISTANCE':ele.totalDistance,
        FAULTS:ele.faultCount,
        ALERTS:ele.alertCount
      };
    })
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
