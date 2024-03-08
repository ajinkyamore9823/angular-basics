import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { PlanTripControllerService } from 'api-lib';
import { IntercomService, PaginationComponent, PopupComponent, TOASTER_TYPES } from 'common-lib';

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
  rows = [];
  rows1 = [];
  searchSelectedModel: any;
  @ViewChild('ndgFPg') elPagination: any

  // pagination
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

  constructor(
    private planTripControllerService: PlanTripControllerService,
    private route: Router,
    private dialog: MatDialog,
    private intercom: IntercomService
  ) { }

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
    this.planTripControllerService.getAllPlannedTripsUsingGET().subscribe(res => {
      this.rows = res;
      this.createArrayForTable();
      this.createPagination();
    })


  }

  afterSelectingPageSize(event) {
    this.selectedPageSize = event.value;
    this.createPagination();
  }

  afterPageSelected(page: any) {
    this.CURR_PAGE = page;
  }


  toggleExpandRow(row) {
    this.table.rowDetail.toggleExpandRow(row);
  }

  onDetailToggle(event) {
  }

  onCreateTripClick() {
    this.route.navigateByUrl('/screens/trip-planning/assign-trip');
  }

  // when user clicks on change driver link in perticular row
  onDriverChange(row, innerRow) {
    const reqData = {
      vin: innerRow.vin,
      makeAndModel: innerRow.make + ' ' + innerRow.model,
      tripId: row.tripId
    };
    this.route.navigate(
      ['/screens/trip-planning/assign-driver'],
      { queryParams: reqData }
    );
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
  }

  onDeleteClick(row) {
    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "Cancel Trip",
        description: 'Do you really want to cancel this trip?',
        progressTitle: '',
        showLoading: false,
        showCompleted: false,
        showConfirm: true
      },
      disableClose: true
    });
    successPopup.afterClosed().subscribe((d) => {
      if (d?.data === "success") {
        this.intercom.showToaster('Please wait', `Trip cancellation in progress !`, TOASTER_TYPES.LOADING, 20);
        this.planTripControllerService.deletePlannedTripByTripIdUsingDELETE(row.tripId).subscribe((resp: any) => {
          let successMessage = 'Trip cancelled successfully !';
          this.intercom.showToaster('Success', successMessage, TOASTER_TYPES.SUCCESS);
          this.getAllTrips();
        }, (err) => {
          let title = 'Trip cancellation Failed';
          let desc = `Trip cancellation failed due to "${err?.error?.detail}"`;
          if (err.status === 403) {
            title = "Access Denied"
            desc = "Your current role doesn't have permission to perform the respective action please contact the administrator"
          }
          this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
        });
      } else {
      }
    });
  }

  // when user search trip by trip name
  updateSearchModel($event: string) {
    const text = $event.toLowerCase();
    if (text) {
      this.rows1 = this.rows.filter((x: any) => x.tripName.toLowerCase().includes(text));
      this.paginatedRows = PaginationComponent.processPages(this.rows1, 0, this.selectedPageSize)
      this.PAGES = this.paginatedRows.length;
      this.CURR_PAGE = 1;

    } else {
      this.rows1 = this.rows
      this.createPagination();
    }

    if (this.elPagination) {
      this.elPagination.resetPage();
    }
  }

}
