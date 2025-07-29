import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { DriverScoreControllerService, PlanTripControllerService } from "api-lib";
import { IntercomService, PaginationComponent, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { Subscription } from 'rxjs';
import { ChangeDriverConfirmationComponent } from '../../../components/change-driver-confirmation/change-driver-confirmation.component';
import * as AtlasRest from "azure-maps-rest";
import * as Atlas from "azure-maps-control";
import { WashingBookingPopupComponent } from '../../../components/washing-booking-popup/washing-booking-popup.component';

@Component({
  selector: 'lib-scb-view-trip-details',
  templateUrl: './scb-view-trip-details.component.html',
  styleUrls: ['./scb-view-trip-details.component.scss']
})

export class ScbViewTripDetailsComponent implements OnInit, OnDestroy {
  /*
      // jscpd:ignore-start
    */
  ROUTE_NAME = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.ROUTE_NAME';
  MAKE_MODEL = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.MAKE_MODEL';
  REGISTRATION_NO = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.REGISTRATION_NO';
  VIN = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.VIN';
  DRIVER_SCORE = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.DRIVER_SCORE';
  DRIVER = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.DRIVER';
  PLEASE_WAIT = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.PLEASE_WAIT';
  UNMAP_IN_PROGRESS = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.UNMAP_IN_PROGRESS';
  SUCCESS = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.SUCCESS';
  VEHICLE_UNMAP_SUCCESS = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.VEHICLE_UNMAP_SUCCESS';
  DRIVER_CHANGE_PROGRESS = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.DRIVER_CHANGE_PROGRESS';
  CHANGED_SUCCESS = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.CHANGED_SUCCESS';
  VEHICLE_UNMAP_FAILED = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.VEHICLE_UNMAP_FAILED';
  VEHICLE_UNMAP_FAILED_DUE = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.VEHICLE_UNMAP_FAILED_DUE';
  ACCESS_DENIED = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.ACCESS_DENIED';
  NOT_HAVE_PERMISSION = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.NOT_HAVE_PERMISSION';
  CHANGE_DRIVER_FAILED = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.CHANGE_DRIVER_FAILED';
  CHANGE_DRIVER_FAILED_DUE = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.CHANGE_DRIVER_FAILED_DUE';


  public mainContentOptions = {
    tabs: [this.ROUTE_NAME]
  };
  public activeSlide = this.ROUTE_NAME;
  breadcrumb = this.translateService.instant('ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.ROUTE_NAME_BREADCRUMB');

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

  isFullScreen = false;

  scbMap: Atlas.Map;
  poiList = [
    {
      poiName: 'ABC Auto Washing Center',
      poiAddress: '23 Elm St, Downtown',
      poiTime: 'Mon-Sat, 9 AM - 6 PM',
      poiTariff: '$50/hr',
      poiAvailableSlots: '10:30 AM, 1:00 PM, 4:00 PM'
    }, {
      poiName: 'DriveLine Washing Center',
      poiAddress: '23 Elm St, Downtown',
      poiTime: 'Mon-Sat, 9 AM - 6 PM',
      poiTariff: '$50/hr',
      poiAvailableSlots: '10:30 AM, 1:00 PM, 4:00 PM'
    }, {
      poiName: 'GearHead Washing Center',
      poiAddress: '23 Elm St, Downtown',
      poiTime: 'Mon-Sat, 9 AM - 6 PM',
      poiTariff: '$50/hr',
      poiAvailableSlots: '10:30 AM, 1:00 PM, 4:00 PM'
    }, {
      poiName: 'ABC Auto Washing Center',
      poiAddress: '23 Elm St, Downtown',
      poiTime: 'Mon-Sat, 9 AM - 6 PM',
      poiTariff: '$50/hr',
      poiAvailableSlots: '10:30 AM, 1:00 PM, 4:00 PM'
    }, {
      poiName: 'ABC Auto Washing Center',
      poiAddress: '23 Elm St, Downtown',
      poiTime: 'Mon-Sat, 9 AM - 6 PM',
      poiTariff: '$50/hr',
      poiAvailableSlots: '10:30 AM, 1:00 PM, 4:00 PM'
    }, {
      poiName: 'ABC Auto Washing Center',
      poiAddress: '23 Elm St, Downtown',
      poiTime: 'Mon-Sat, 9 AM - 6 PM',
      poiTariff: '$50/hr',
      poiAvailableSlots: '10:30 AM, 1:00 PM, 4:00 PM'
    }, {
      poiName: 'ABC Auto Washing Center',
      poiAddress: '23 Elm St, Downtown',
      poiTime: 'Mon-Sat, 9 AM - 6 PM',
      poiTariff: '$50/hr',
      poiAvailableSlots: '10:30 AM, 1:00 PM, 4:00 PM'
    }, {
      poiName: 'ABC Auto Washing Center',
      poiAddress: '23 Elm St, Downtown',
      poiTime: 'Mon-Sat, 9 AM - 6 PM',
      poiTariff: '$50/hr',
      poiAvailableSlots: '10:30 AM, 1:00 PM, 4:00 PM'
    }
  ]

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private dialog: MatDialog,
    private intercom: IntercomService,
    private planTripService: PlanTripControllerService,
    private driverScoreControllerService: DriverScoreControllerService,
    public changeDetectorRef: ChangeDetectorRef,
    private translateService: TranslateService) {


  }

  public ngOnDestroy(): void {
    this.selectedCustomerSubscription?.unsubscribe();
  }

  public ngOnInit(): void {


    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      if (data && data?.customerId) {
        this.selectedCustomerId = data.customerId;

        this.route.params.subscribe(params => {
          if (params) {
            this.data = { ...params };
            this.getTripDetailsByTripId(this.data.tripId);
            this.getDriverList();
            this.initiateMap();
          }
        });
      }
    });
  }

  triggerFull() {
    setTimeout(() => {
      this.scbMap.resize();
    }, 400);
  }

  initiateMap() {
    this.changeDetectorRef.detectChanges();
    this.scbMap?.dispose();
    this.scbMap = new Atlas.Map('scbMapContainer', {
      center: [73.6847579085983, 18.59338605954691],
      language: 'en-US',
      view: 'Auto',
      keyboardInteraction: true,
      showFeedbackLink: false,
      autoResize: true,
      zoom: 8,
      authOptions: {
        authType: Atlas.AuthenticationType.subscriptionKey,
        subscriptionKey: '3FWH_Lw3lndw8Pe2af_3lOydNCwgN5Mp7oJjCGw94cA'
      }
    });

    this.scbMap.events.add('ready', () => {
      this.scbMap.markers.clear();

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
        let breadStr = this.translateService.instant('ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.ROUTE_NAME_BREADCRUMB');
        this.breadcrumb = breadStr + this.tripDetails.tripName;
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
      ['/screens/driver-mgmt/edit-trip-details'],
      { queryParams: reqData }
    );
  }

  public goToDashboardPlanningTrip() {
    this.router.navigate(
      ['/screens/driver-mgmt/tms-dashboard/' + this.data.vin]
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

  public deleteVinFromTrip(row) {
    const updated_please_wait = this.translateService.instant(this.PLEASE_WAIT);
    const updated_unmap_in_progress = this.translateService.instant(this.UNMAP_IN_PROGRESS);
    const updated_success = this.translateService.instant(this.SUCCESS);
    const updated_vehicle_unmap_success = this.translateService.instant(this.VEHICLE_UNMAP_SUCCESS);

    const tripId = this.data?.tripId;
    const vin = row.vin;

    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.UNMAP_VEHICLE",
        description: 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.UNMAP_DESC',
        showLoading: false,
        showCompleted: false,
        showConfirm: true,
        type: TOASTER_TYPES.CONFIRMATION
      },
      disableClose: false
    });
    successPopup.afterClosed().subscribe((d) => {
      if (d?.data === "success") {
        this.intercom.showToaster(updated_please_wait, updated_unmap_in_progress, TOASTER_TYPES.LOADING, 20);
        this.planTripService.deleteTripVehicleMappingUsingDELETE(tripId, vin).subscribe((resp: any) => {
          this.intercom.showToaster(updated_success, updated_vehicle_unmap_success, TOASTER_TYPES.SUCCESS);
          this.ngOnInit();
        }, (err) => {
          let errorDetail = err?.error?.detail || 'undefined';
          let title = this.translateService.instant(this.VEHICLE_UNMAP_FAILED);
          let desc = this.translateService.instant(this.VEHICLE_UNMAP_FAILED_DUE, { errorDetail });
          if (err.status === 403) {
            title = this.translateService.instant(this.ACCESS_DENIED);
            desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
          }
          this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
        });
      } else {
      }
    });
  }

  public updateVehicleDriverForTrip() {
    const updated_please_wait = this.translateService.instant(this.PLEASE_WAIT);
    const updated_driver_change_progress = this.translateService.instant(this.DRIVER_CHANGE_PROGRESS);
    const updated_changed_success = this.translateService.instant(this.CHANGED_SUCCESS);
    const updated_success = this.translateService.instant(this.SUCCESS);
    const tripId = this.data?.tripId;
    const driverDetailsReqObj = {
      'mappingStatus': 'M',
      'vehicleDriverMappings': this.selectedVinsAndDriver
    };

    const confirmationPopup = this.dialog.open(ChangeDriverConfirmationComponent, {
      data: {},
      disableClose: false
    });

    confirmationPopup.afterClosed().subscribe((result) => {
      if (result === true) {
        const loadingToast = this.intercom.showToaster(updated_please_wait, updated_driver_change_progress, TOASTER_TYPES.LOADING, 20);

        this.planTripService.updateVehicleDriverDetailsUsingPUT(driverDetailsReqObj, tripId).subscribe((res) => {
          // this.intercom.showToaster(updated_success, updated_changed_success, TOASTER_TYPES.SUCCESS);
          this.ngOnInit();
          this.enableUpdateButton = false;

          setTimeout(() => {
            this.dialog.closeAll();
            const successPopup = this.dialog.open(PopupComponent, {
              data: {
                title: updated_changed_success
              },
              disableClose: false
            });

            setTimeout(() => {
              successPopup.close();
            }, 3000);
          }, 2000);
        }, (err) => {
          let errorDetail = err?.error?.detail || 'undefined';
          let title = this.translateService.instant(this.CHANGE_DRIVER_FAILED);
          let desc = this.translateService.instant(this.CHANGE_DRIVER_FAILED_DUE, { errorDetail });
          if (err.status === 403) {
            title = this.translateService.instant(this.ACCESS_DENIED);
            desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
          }
          this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
        });
      } else {
      }
    });
  }





  public goToEditVehiclesAndDrivers() {
    const reqData = {
      tripId: this.data.tripId,
    };
    this.router.navigate(
      ['/screens/driver-mgmt/edit-vehicles-driver'],
      { queryParams: reqData }
    );
  }


  openWashingConfirmationPopup() {
    const confirmWashingPopup = this.dialog.open(WashingBookingPopupComponent, {
      data: {
        routeName: 'ABC auto washing center',
        address: '23 Main street, Street 10',
        timeSlot: '2.00 PM - 2.30 PM, July 26',
        service: 'Washing',
        teriff: '$50/hr'
      },
      disableClose: false
    });

    confirmWashingPopup.afterClosed().subscribe((res) => {
      if (res) {
        this.washingBookingSuccessPopup();
      }
    })
  }

  washingBookingSuccessPopup() {
    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "Booking Successful",
        description: 'Your booking at ABC Washing Center is Confirmed. Manage it from your dashboard.',
        showLoading: false,
        showCompleted: false,
        showConfirm: false,
        type: TOASTER_TYPES.SUCCESS
      },
      disableClose: false
    });
  }

  getHeightOfPoiItem() {
    let height = document.getElementById('poiListItem')?.offsetHeight
    return height * 2;
  }

}


/*
   // jscpd:ignore-end
 */