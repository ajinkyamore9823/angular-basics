import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { DriverScoreControllerService, PlanTripControllerService } from "api-lib";
import { IntercomService, PaginationComponent, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { Subscription } from 'rxjs';
import { ChangeDriverConfirmationComponent } from '../../components/change-driver-confirmation/change-driver-confirmation.component';
import { ChangeDriverSuccessComponent } from '../../components/change-driver-success/change-driver-success.component';

@Component({
  selector: 'lib-edit-trip-planning',
  templateUrl: './edit-trip-planning.component.html',
  styleUrls: ['./edit-trip-planning.component.scss']
})

export class EditTripPlanningComponent implements OnInit, OnDestroy {

  public mainContentOptions = {
    tabs: ['Route Name']
  };
  public activeSlide = 'Route Name';
  breadcrumb = 'Route Management > Route Dashboard > Route Name'

  public ColumnMode = ColumnMode;
  public rows = [];
  public rows1 = [];
  public searchText = '';
  public data: any;
  public tripDetails: any = [];
  public selectedVins = [];
  public selectedDrivers = [];
  public selectedVinsAndDriver: any = [];
  public driverList = [];
  public driverListOriginal = [];
  public driverSearchText;
  public enableUpdateButton = false;
  public selectedCustomerId;
  public selectedCustomerSubscription: Subscription;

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
    private dialog: MatDialog,
    private intercom: IntercomService,
    private planTripService: PlanTripControllerService,
    private driverScoreControllerService: DriverScoreControllerService,) {

    this.route.queryParams.subscribe(params => {
      if (params) {
        this.data = { ...params };
      }
    });
  }

  public ngOnInit(): void {
    this.getTripDetailsByTripId(this.data.tripId);
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      if (data && data?.customerId) {
        this.selectedCustomerId = data.customerId;
        this.getDriverList();
      }
    });
  }


  // get trip details by trip id
  public getTripDetailsByTripId(tripId) {
    this.planTripService.getTripByTripIdUsingGET(tripId).subscribe((res: any) => {
      this.tripDetails = res;
      //take last destPlace as destination.
      this.tripDetails['destination'] = this.tripDetails.destPlaces[this.tripDetails.destPlaces.length - 1];

      this.selectedVinsAndDriver = res.vehicleDriverMappings.map(ele => {
        return { vin: ele.vin, driverId: ele.driverId }
      });

      if (this.tripDetails.tripName) {
        this.breadcrumb = 'Route Management > Route Dashboard > ' + this.tripDetails.tripName;
        this.mainContentOptions = {
          tabs: [this.tripDetails.tripName]
        };
        this.activeSlide = this.tripDetails.tripName;
      }
    });
  }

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

  public getDriverList() {
    this.driverScoreControllerService.getDriverDetailsUsingGET(this.selectedCustomerId).subscribe(res => {
      this.driverList = res;
      this.driverListOriginal = res;
    })
  }

  public onDriverSelect(event, row) {
    this.enableUpdateButton = true;
    let index = this.selectedVinsAndDriver.findIndex(ele => ele.vin === row.vin);
    this.selectedVinsAndDriver[index].driverId = event.value.driverId;


    this.selectedVins = this.selectedVinsAndDriver.map(ele => ele.vin);
    this.selectedDrivers = this.selectedVinsAndDriver.map(ele => ele.driverId);
  }

  public filterDriver(event) {
    this.driverList = this.driverListOriginal.filter((ele: any) => ele.driverName.toLowerCase().includes(event.toLowerCase()));
  }

  public onCloseDriver() {
    this.driverList = this.driverListOriginal;
    this.driverSearchText = '';
  }

 /*
    // jscpd:ignore-start
  */
  public getValue(row) {
    let selectedInd = this.selectedVinsAndDriver.findIndex(ele => ele.vin === row.vin)
    if (selectedInd !== -1) {
      let driver = this.selectedVinsAndDriver[selectedInd].driverId;
      return this.driverListOriginal.filter(ele => ele.driverId === driver)[0];
    } else {
      return this.driverListOriginal.filter(ele => ele.driverId === row.driverId)[0];
    }
  }

  public getLabelForDriver(row) {
    let selectedInd = this.selectedVinsAndDriver.findIndex(ele => ele.vin === row.vin)
    if (selectedInd !== -1) {
      let driver = this.selectedVinsAndDriver[selectedInd]?.driverId;
      return this.driverListOriginal.filter(ele => ele?.driverId === driver)[0]?.driverName;
    } else {
      return this.driverListOriginal.filter(ele => ele?.driverId === row?.driverId)[0]?.driverName;
    }
  }
  /*
    // jscpd:ignore-end
  */

  /*
    // jscpd:ignore-start
  */
  public deleteVinFromTrip(row) {

    const tripId = this.data?.tripId;
    const vin = row.vin;

    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "Unmap vehicle",
        description: 'Do you really want to unmap this vehicle?',
        progressTitle: '',
        showLoading: false,
        showCompleted: false,
        showConfirm: true
      },
      disableClose: true
    });
    successPopup.afterClosed().subscribe((d) => {
      if (d?.data === "success") {
        this.intercom.showToaster('Please wait', `Vehicle unmap in progress !`, TOASTER_TYPES.LOADING, 20);
        this.planTripService.deleteTripVehicleMappingUsingDELETE(tripId, vin).subscribe((resp: any) => {
          let successMessage = 'Vehicle unmap successfully !';
          this.intercom.showToaster('Success', successMessage, TOASTER_TYPES.SUCCESS);
          this.ngOnInit();
        }, (err) => {
          let title = 'Vehicle unmap Failed';
          let desc = `vehicle unmap failed due to "${err?.error?.detail}"`;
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
   /*
    // jscpd:ignore-end
  */

  public updateVehicleDriverForTrip() {
    const tripId = this.data?.tripId;
    const driverDetailsReqObj = {
      'mappingStatus': 'M',
      'vehicleDriverMappings': this.selectedVinsAndDriver
    };
  
    const confirmationPopup = this.dialog.open(ChangeDriverConfirmationComponent, {
      data: {},
      disableClose: true
    });
  
    confirmationPopup.afterClosed().subscribe((result) => {
      if (result === true) {  
        const loadingToast = this.intercom.showToaster('Please wait', `Driver change in progress!`, TOASTER_TYPES.LOADING, 10);
  
        this.planTripService.updateVehicleDriverDetailsUsingPUT(driverDetailsReqObj, tripId).subscribe((res) => {
          this.ngOnInit();
          this.enableUpdateButton = false;
  
          setTimeout(() => {
            this.dialog.closeAll();
            const successPopup = this.dialog.open(ChangeDriverSuccessComponent, {
              data: {},
              disableClose: true
            });
  
            setTimeout(() => {
              successPopup.close();
            }, 3000);
          }, 2000);
        }, (err) => {
          let title = 'Change driver Failed';
          let desc = `Change driver failed due to "${err?.error?.detail}"`;
          if (err.status === 403) {
            title = "Access Denied";
            desc = "Your current role doesn't have permission to perform the respective action, please contact the administrator";
          }
          this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
        });
      } else {
      }
    });
  }
  
  
  
  

  public goToEditVehiclesAndDrivers(){
    const reqData = {
      tripId: this.data.tripId,
    };
    this.router.navigate(
      ['/screens/trip-planning/edit-vehicles-driver'],
      { queryParams: reqData }
    );
  }

  public ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }
}
