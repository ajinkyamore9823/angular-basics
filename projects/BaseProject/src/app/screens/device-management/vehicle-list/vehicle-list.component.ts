import { Component, OnInit, ViewChild, OnDestroy } from '@angular/core';
import { ColumnMode, SelectionType, DatatableComponent } from '@swimlane/ngx-datatable';
import { VehicleResourceService, TblVehicle } from 'api-lib';
import { Subscription } from 'rxjs';
import { ErrorHandlingService, SnackBarService } from 'common-lib';
import { Router } from '@angular/router';
import { Page } from '../models/page';

@Component({
  selector: 'app-vehicle-list',
  templateUrl: './vehicle-list.component.html',
  styleUrls: ['./vehicle-list.component.scss']
})
export class VehicleListComponent implements OnInit, OnDestroy {
  page = new Page();
  temp = [];
  rows: TblVehicle[] = [];
  selected = [];
  ColumnMode = ColumnMode;
  SelectionType = SelectionType;
  isLoading = false;
  vehicleListSubscription: Subscription;
  noVehiclesAvailable = false;
  isMultipleVehicleSelection = false;
  @ViewChild(DatatableComponent, { static: false }) table: DatatableComponent;

  constructor(private vehicleResourceService: VehicleResourceService, public snackBarService: SnackBarService,
              private errorHandlingService: ErrorHandlingService, private router: Router) {
    this.page.page = 0;
    this.page.size = 4;
  }

  ngOnInit() {
    this.setPage({ offset: 0 });
  }

  /**
   * Populate the table with new data based on the page number
   * @param page The page to select
   */
  setPage(pageInfo) {
    this.page.page = pageInfo.offset;
    this.isLoading = true;

    this.vehicleListSubscription = this.vehicleResourceService.getAllVehiclesUsingGET(this.page.page, this.page.size, ['asc'], 'body')
      .subscribe((responseData) => {
        if (responseData && (responseData.length > 0)) {
          // cache our list
          this.temp = [...responseData];
          this.rows = responseData;
          this.page.totalElements = 50; // hardcoded this value for the time being since api doesn't return this value.
        } else {
          this.rows = [];
          this.noVehiclesAvailable = true;
        }
        this.isLoading = false;
      }, (error) => {
        this.rows = [];
        this.errorHandlingService.errorHandling(error.status, '', error.error ? error.error.message : null);
        this.isLoading = false;
      });
  }

  ngOnDestroy() {
    if (this.vehicleListSubscription) {
      this.vehicleListSubscription.unsubscribe();
    }
  }

  onSelect({ selected }) {
    // console.log('Select Event', selected, this.selected);

    this.selected.splice(0, this.selected.length);
    this.selected.push(...selected);
    if (this.selected.length > 0) {
      this.isMultipleVehicleSelection = true;
    } else {
      this.isMultipleVehicleSelection = false;
    }
  }

  navigateToMaps(vehicleId: any) {
    console.log(vehicleId);
    // this.router.navigate(['screens/vehicles/location', vehicleId]);
    // this.router.navigate(['screens/vehicles/location'], { queryParams: { vehicleId } });
  }

  navigateToMapsOnCheckboxClick() {
    if (this.selected.length === 0) {
      this.snackBarService.openSnackBar('Please select vehicles', 'error');
      return;
    }
    const selectedVehicleIds = [];
    this.selected.forEach((element) => {
      selectedVehicleIds.push(element.vehicleId);
    });
    console.log(selectedVehicleIds);
    // this.router.navigate(['screens/vehicles/location', vehicleId]);
    const params = JSON.stringify(selectedVehicleIds);
    this.router.navigate(['screens/device-management/device-list'], { queryParams: { params } });
  }

  updateFilter(event) {
    const val = event.target.value.toLowerCase();

    // filter our data
    const temp = this.temp.filter(function (d) {
      return d.registrationNo.toLowerCase().indexOf(val) !== -1 || !val;
    });

    // update the rows
    this.rows = temp;
    // Whenever the filter changes, always go back to the first page
    this.table.offset = 0;
  }

}
