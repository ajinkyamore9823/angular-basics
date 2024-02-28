import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { PlanTripControllerService } from 'api-lib';
import { take } from 'rxjs';
import { IntercomService, PaginationComponent, PopupComponent, TOASTER_TYPES } from 'common-lib';

@Component({
  selector: 'lib-trip-assign-driver',
  templateUrl: './trip-assign-driver.component.html',
  styleUrls: ['./trip-assign-driver.component.scss']
})
export class TripAssignDriverComponent implements OnInit, AfterViewInit {
  searchSelectedModel: any;
  public ColumnMode = ColumnMode;
  public mainContentOptions = {
    tabs: ['Assign Driver']
  };
  public activeSlide = 'Assign Driver';
  public rows = [];
  rows1 = [];
  public data;
  public selectedDriver: any = {};
  @ViewChild('ndgFPg') elPagination: any

  // table config
  // To-Do need to import from Const file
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
    private route: ActivatedRoute,
    private planTripControllerService: PlanTripControllerService,
    private router: Router,
    private dialog: MatDialog,
    private intercom: IntercomService) { }

  public ngOnInit(): void {
    // get vin and trip id from current activated route
    this.route.queryParams
      .subscribe(params => {
        if (params) {
          this.data = { ...params };
        }
      });
  }

  ngAfterViewInit() {
    this.getAllDriverList(this.data);
  }



  // get all driver list
  public getAllDriverList(data) {
    this.rows = [];
    this.paginatedRows = [];
    this.rows1 = [];

    this.planTripControllerService.getAllAvailableDriversUsingGET(data.tripId, data.vin).pipe(take(1))
      .subscribe(res => {
        res.availableDrivers.map(item => item['timeWindow'] = `${item.dutyStartTime} - ${item.dutyEndTime}`);
        this.rows = res.availableDrivers;
        this.rows1 = res.availableDrivers;

        this.createPagination();

      });
  }

  // when user clicks on driver change button / assign button
  public onAssignDriver() {

    const reqPayload = {
      driverId: this.selectedDriver.driverId,
      tripId: this.data.tripId,
      vin: this.data.vin
    };

    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "Change Driver",
        description: 'Do you really want to change the driver?',
        progressTitle: '',
        showLoading: false,
        showCompleted: false,
        showConfirm: true
      },
      disableClose: true
    });
    successPopup.afterClosed().subscribe((d) => {
      if (d?.data === "success") {
        this.intercom.showToaster('Please wait', `Driver change in progress !`, TOASTER_TYPES.LOADING, 20);
        this.planTripControllerService.updateDriverToVehicleUsingPOST(reqPayload).subscribe((resp: any) => {
          let successMessage = 'Driver changed successfully !';
          this.intercom.showToaster('Success', successMessage, TOASTER_TYPES.SUCCESS);
          this.router.navigateByUrl('/screens/trip-planning/dashboard-planned-trip');
        }, (err) => {
          let title = 'Change driver Failed';
          let desc = `Change driver failed due to "${err?.error?.detail}"`;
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

  public onCancelDriver() {
    this.router.navigateByUrl('/screens/trip-planning/dashboard-planned-trip');
  }

  public onDriverChange(data) {
    this.selectedDriver = data;
  }

  public createPagination() {
    this.paginatedRows = PaginationComponent.processPages(this.rows, this.PAGES, this.selectedPageSize)
    this.PAGES = this.paginatedRows.length;
    this.CURR_PAGE = 1;
  }

  public afterSelectingPageSize(event) {
    this.selectedPageSize = event.value;
    this.createPagination();
  }

  public afterPageSelected(page: any) {
    this.CURR_PAGE = page;
  }

  updateSearchModel($event: string) {
    const text = $event.toLowerCase();

    if (text) {
      this.rows1 = this.rows.filter((x: any) => x.driverName.toLowerCase().includes(text));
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
