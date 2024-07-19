import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { DriverScoreControllerService } from 'api-lib';
import { PaginationComponent } from 'common-lib';

@Component({
  selector: 'lib-faults-details',
  templateUrl: './faults-details.component.html',
  styleUrls: ['./faults-details.component.scss']
})
export class FaultsDetailsComponent implements OnInit, OnChanges {

  /*
    // jscpd:ignore-start
*/
  dataSourceForSort = [];
  isDesc: boolean = false;
  showFaults = false;
  @Input() driverId;

  CURR_PAGE = 1;
  PAGES = 0;
  selectedPageSize = 10;
  pageSizeOptions = [
    { value: "5" },
    { value: "10" },
    { value: "15" },
    { value: "20" },
    { value: "25" },
  ];
  paginatedRows = [[]];
  /*
    // jscpd:ignore-end
*/

  faultDisplayedColumns: string[] = ['DRIVER_MANAGEMENT.DASHBOARD.FAULTS', 'DRIVER_MANAGEMENT.DASHBOARD.VEHICLE_REGISTRATION', 'DRIVER_MANAGEMENT.DASHBOARD.DATE_TIME', 'DRIVER_MANAGEMENT.DASHBOARD.INFORMATION'];

  faultDataSource = [];


  constructor(private driverScoreControllerService: DriverScoreControllerService) { }

  ngOnChanges(changes: SimpleChanges): void {
    this.getFaultsData();
  }





  ngOnInit(): void {
  }

  toggleShowFaults() {
    this.showFaults = !this.showFaults;
  }


  getFaultsData() {
    this.driverScoreControllerService.getAllFaultsByDriverUsingGET(this.driverId).subscribe(res => {
      this.createTableArr(res);
    })
  }


  createTableArr(res){
    this.faultDataSource = res.faultDetails.map(ele => {
      return {
        'DRIVER_MANAGEMENT.DASHBOARD.FAULTS': ele.reasonCode,
        'DRIVER_MANAGEMENT.DASHBOARD.VEHICLE_REGISTRATION': ele.registrationNumber,
        'DRIVER_MANAGEMENT.DASHBOARD.DATE_TIME': ele.dateTime,
        'DRIVER_MANAGEMENT.DASHBOARD.INFORMATION': ele.description,
      }
    })
    this.createPagination();
  }


  mouseEnter(e) {

  }
  mouseLeave(e) {

  }

  /*
    // jscpd:ignore-start
  */
  createPagination() {
    if (this.faultDataSource.length) {
      this.paginatedRows = PaginationComponent.processPages(this.faultDataSource, this.PAGES, this.selectedPageSize)
      this.PAGES = this.paginatedRows.length;
      this.CURR_PAGE = 1;
    } else {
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
