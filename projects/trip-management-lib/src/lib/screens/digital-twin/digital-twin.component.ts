import { Component, ViewChild } from '@angular/core';
import { IntercomService, UserAuthority } from 'common-lib';
import { PackageVersionResourceService, VehicleResourceService, TrackVehicleControllerService } from 'api-lib';
import { ColumnMode, SelectionType } from '@swimlane/ngx-datatable';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { Subscription } from 'rxjs';

declare let FullscreenControl;

import { MatSelect } from '@angular/material/select';

@Component({
  selector: 'lib-digital-twin',
  templateUrl: './digital-twin.component.html',
  styleUrls: ['./digital-twin.component.scss']
})
export class DigitalTwinComponent {

  ColumnMode = ColumnMode;
  DIGITAL_TWIN = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DIGITAL_TWIN.DIGITAL_TWIN'
  showFilter: boolean = false;
  vehicleTypes = [];
  fuelTypes = [];
  vehicleBrands = [];
  appliedFilterValues = {
    vehicleType: '',
    fuelType: '',
    vehicleBrands: []
  };
  selectedVehicleType: any;
  selectedFuelType: any;
  selectedVehicleBrands: string[] = [];
  @ViewChild("vehicleTypeDrop") public vehicleTypeDrop: MatSelect;
  @ViewChild("fuelTypeDrop") public fuelTypeDrop: MatSelect;
  @ViewChild("vehicleBrandDrop") public vehicleBrandDrop: MatSelect;
  chasis_no: any
  selectedComponent: string | null = null;
  topicSubscription: Subscription;
  vehicleList = [];
  allVehicles = [];
  totalVehicles;
  activeSlide: string;
  mainContentOptions = {
    createBtn: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DASHBOARD.ENABLE_TRACKING',
    tabs: [this.DIGITAL_TWIN],
    permissions: [UserAuthority.USER.CREATE_USER],
  };
  VEHICLE_CURR_PAGE = 1;
  VEHICLE_PAGES = 1;
  selectedVehicle: any = {};
  friendlyName: string;
  licenceNo: string;
  timer: any;
  recentLat = 0
  recentLong = 0
  searchModel: string;
  SelectionType = SelectionType;
  SearchTextVin;
  selectedCustomerSubscription: Subscription;
  selectedCustomerId;
  fleetId;
  userPreDistance = '';


  tireInfo = {
    frontLeft: {
      pressure: 'Pressure L 39.2',
      rul: '7%',
      miles: '9K Miles'
    },
    frontRight: {
      pressure: 'Pressure L 39.0',
      rul: '8%',
      miles: '10K Miles'
    },
    rearLeft: {
      pressure: 'Pressure R 39.3',
      rul: '8%',
      miles: '10K Miles'
    },
    rearRight: {
      pressure: 'Pressure R 38.7',
      rul: '8%',
      miles: '10K Miles'
    }
  };

  // DT variables
  dtComponentList = [
    { name: 'Tyre (+4)', health: 'Critical', isSelected: false },
    { name: 'Inverter', health: 'Critical', isSelected: false },
    { name: 'Air Filter', health: 'Bad', isSelected: false },
    { name: 'Lithium Ion Battery', health: 'Bad', isSelected: false },
    { name: 'Onboard Charger', health: 'Bad', isSelected: false },
    { name: 'Power Inverter', health: 'Bad', isSelected: false },
    { name: 'Electric Motor', health: 'Ok', isSelected: false },
    { name: 'Thermal System', health: 'Ok', isSelected: false },
    { name: 'Traction (EV) Batteries', health: 'Ok', isSelected: false },
    { name: 'On Board Charger', health: 'Ok', isSelected: false },
    { name: 'Clutch', health: 'Ok', isSelected: false },
    { name: 'High Voltage Battery', health: 'Good', isSelected: false },
    { name: 'Electric Power Steering', health: 'Good', isSelected: false },
    { name: 'Window Lifter', health: 'Good', isSelected: false },

    { name: 'Tyre (+4)', health: 'Critical', isSelected: false },
    { name: 'Inverter', health: 'Critical', isSelected: false },
    { name: 'Air Filter', health: 'Bad', isSelected: false },
    { name: 'Lithium Ion Battery', health: 'Bad', isSelected: false },
    { name: 'Onboard Charger', health: 'Bad', isSelected: false },
    { name: 'Power Inverter', health: 'Bad', isSelected: false },
    { name: 'Electric Motor', health: 'Ok', isSelected: false },
    { name: 'Thermal System', health: 'Ok', isSelected: false },
    { name: 'Traction (EV) Batteries', health: 'Ok', isSelected: false },
    { name: 'On Board Charger', health: 'Ok', isSelected: false },
    { name: 'Clutch', health: 'Ok', isSelected: false },
    { name: 'High Voltage Battery', health: 'Good', isSelected: false },
    { name: 'Electric Power Steering', health: 'Good', isSelected: false },
    { name: 'Window Lifter', health: 'Good', isSelected: false },
  ]

  constructor(private intercom: IntercomService,
    public packageService: PackageVersionResourceService,
    public vehicleResourceService: VehicleResourceService,
    public trackVehicleControllerService: TrackVehicleControllerService,
    private activatedRoute: ActivatedRoute,) {
  }

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((params: ParamMap) => {
      const vin = params.get('vin');
      if (vin?.length) {
        this.SearchTextVin = vin;
      }
      this.activeSlide = this.DIGITAL_TWIN;
      this.intercom.setSelectedModule('trip-mgmt');
      const fleetId = params.get('fleetId');
      if (fleetId?.length) {
        this.fleetId = fleetId;
      }
      this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
        if (data && data?.customerId) {
          this.selectedCustomerId = data.customerId;
          this.getFilterVehicles();
          // this.getFiltersForSort();
        }
      });
    });
  }

  onComponentClick(componentName: string) {
    // If clicking the same component, deselect it
    if (this.selectedComponent === componentName) {
      this.selectedComponent = null;
    } else {
      this.selectedComponent = componentName;
    }
    // Update selection state in the list
    this.dtComponentList = this.dtComponentList.map(item => {
      if (item.name === componentName) {
        return { ...item, isSelected: this.selectedComponent !== null }
      } else {
        return { ...item, isSelected: false };
      }
    });
  }

  getFilterVehicles() {
    this.vehicleResourceService.getAllVehicleDetailsUsingGET(
      this.selectedCustomerId,
      this.selectedVehicleBrands.length ? this.selectedVehicleBrands : undefined,
      this.fleetId?.length ? parseInt(this.fleetId) : undefined,
      this.selectedFuelType ? this.selectedFuelType : undefined,
      this.VEHICLE_CURR_PAGE - 1,
      this.SearchTextVin?.length ? this.SearchTextVin : undefined,
      undefined, //size
      undefined, //sort
      this.selectedVehicleType ? this.selectedVehicleType : undefined).subscribe((resp: any) => {
        this.allVehicles = resp.content;
        this.VEHICLE_PAGES = resp.totalPages;
        this.totalVehicles = resp.totalElements;
        this.selectedVehicle = this.allVehicles[0];
        this.intercom.setPersist('selectedVehicle', this.selectedVehicle)
        this.onSelectItem(this.selectedVehicle);
        // this.subscribeToVehicleLocation()
      });
  }

  afterVehicleSearch(searchText: string) {
    this.SearchTextVin = searchText;
    this.VEHICLE_CURR_PAGE = 1;
    this.getFilterVehicles();
  }

  afterPageSelectedSidebar(page: any) {
    this.VEHICLE_CURR_PAGE = page;
    this.getFilterVehicles();
  }

  onSelectItem(event) {
    this.chasis_no = event?.chassisNo;
    if (event && event.vehicleId) {
      this.vehicleResourceService.getVehicleUsingGET(event.vehicleId).subscribe(response => {
        this.userPreDistance = this.selectedVehicle.userPrefUnitDistance || this.selectedVehicle.systemDefaultUnitDistance;
        // if (this.topicSubscription != undefined) {
        //   this.unSubscribeLiveLocation();
        // }
        this.selectedVehicle = response[0];
        // this.subscribeToVehicleLocation();
        this.trackVehicleControllerService.getVehicleAdtnlDetailsUsingGET(this.selectedVehicle.vin).subscribe(respd => {
          this.selectedVehicle.friendlyName = respd.friendlyName;
          this.selectedVehicle.licenceNo = respd.licenceNo

        });
      });
      this.intercom.setPersist('selectedVehicle', event);
    }
  }

  afterTabSelected(tab) {
    this.activeSlide = tab;
  }

  ngOnDestroy(): void {
    // this.unSubscribeLiveLocation();
    this.selectedCustomerSubscription.unsubscribe();
  }

  getConnectionColor(item) {
    if (this.selectedVehicle && item?.vehicleId === this.selectedVehicle['vehicleId']) {
      return 'selected-card';
    } else {
      return '';
    }
  }

  getBorderColor(item) {
    if (item?.faultStatus?.toLowerCase() === 'Out of Service'.toLocaleLowerCase()) {
      return '5px solid #df1e16'
    } else if (item?.faultStatus?.toLowerCase() === 'Degraded'.toLocaleLowerCase()) {
      return '5px solid #ffa400'
    } else {
      return '5px solid #239237'
    }
  }

  //filter &  download in sidebar 

  // getFiltersForSort() {
  //   const brands = this.selectedVehicleBrands.length ? this.selectedVehicleBrands.join(',') : undefined;
  //   const fuelType = this.selectedFuelType ? this.selectedFuelType : undefined;
  //   const vehicleType = this.selectedVehicleType ? this.selectedVehicleType : undefined;
  //   this.vehicleResourceService.getFilteredDropdownDataUsingGET(this.selectedCustomerId, brands,fuelType,vehicleType).subscribe((resp: any) => {
  //     this.vehicleTypes = resp.vehicleTypes;
  //     this.vehicleBrands = resp.brands;
  //     this.fuelTypes = resp.fuelTypes;
  //   });
  // }

  // toggleFilter() {
  //   this.showFilter = !this.showFilter;
  // }

  // closeFilter() {
  //   this.showFilter = !this.showFilter;
  //   this.resetLatestFilter();
  //   this.getFiltersForSort();
  // }

  // afterSelectingVehicleType(e) {
  //   this.selectedVehicleType = e.value;
  //   this.fuelTypes = [];
  //   this.vehicleBrands = [];
  //   this.selectedFuelType = '';
  //   this.selectedVehicleBrands = [];
  //   this.getFiltersForSort();
  // }

  // afterSelectingFuelType(e) {
  //   this.selectedFuelType = e.value
  //   this.vehicleBrands = [];
  //   this.selectedVehicleBrands = [];
  //   this.getFiltersForSort();
  // }

  // afterSelectingVehicleBrand(e) {
  //   this.selectedVehicleBrands = e.value
  // }

  // resetLatestFilter() {
  //   if (this.appliedFilterValues.vehicleType !== this.selectedVehicleType ||
  //     this.appliedFilterValues.fuelType !== this.selectedFuelType ||
  //     this.appliedFilterValues.vehicleBrands.toString() !== this.selectedVehicleBrands.toString()) {
  //     this.selectedVehicleType = this.appliedFilterValues.vehicleType;
  //     this.selectedFuelType = this.appliedFilterValues.fuelType;
  //     this.selectedVehicleBrands = this.appliedFilterValues.vehicleBrands;
  //     this.vehicleTypeDrop.value = this.appliedFilterValues.vehicleType;
  //     this.fuelTypeDrop.value = this.appliedFilterValues.fuelType;
  //     this.vehicleBrandDrop.value = this.appliedFilterValues.vehicleBrands;
  //   } else {
  //     this.selectedVehicleType = '';
  //     this.selectedFuelType = '';
  //     this.selectedVehicleBrands = [];
  //     this.vehicleTypeDrop.value = null;
  //     this.fuelTypeDrop.value = null;
  //     this.vehicleBrandDrop.value = [];
  //   }
  // }

  // onCloseVehicleBrand(){
  //   this.getFiltersForSort();
  // }

  // resetFilters() {
  //   this.appliedFilterValues = {
  //     vehicleType: '',
  //     fuelType: '',
  //     vehicleBrands: []
  //   };
  //   this.selectedVehicleType = '';
  //   this.selectedFuelType = '';
  //   this.selectedVehicleBrands = [];
  //   this.vehicleTypeDrop.value = null;
  //   this.fuelTypeDrop.value = null;
  //   this.vehicleBrandDrop.value = []; 
  //   this.getFilterVehicles();
  //   this.getFiltersForSort();
  // }

  // onApplyClick() {
  //   this.appliedFilterValues.vehicleType = this.selectedVehicleType;
  //   this.appliedFilterValues.fuelType = this.selectedFuelType;
  //   this.appliedFilterValues.vehicleBrands = this.selectedVehicleBrands;
  //   this.getFilterVehicles();
  //   this.showFilter = !this.showFilter;
  // }

  // onDownloadClick(format: string,event:any) {
  //   const vehicleCount = this.totalVehicles;
  //   const fileFormat = format;
  //   const translatedDescription = this.translateService.instant(
  //     'ROUTE_MANAGEMENT.VEHICLE_MONITORING.STATUS.VEHICLES_DOWNLOAD_MSG',
  //     { vehicleCount, fileFormat }, 
  //   );
  //   event.target.blur();
  //   const dialogRef = this.dialog.open(DownloadPopupComponent, {
  //     data: {
  //       msg: translatedDescription,
  //       vehicleCount: this.totalVehicles,
  //       format: format  
  //     },
  //     backdropClass: "blur-background"
  //   });
  //   dialogRef.afterClosed().subscribe(result => {
  //     if (result) {
  //       this.vehicleResourceService.downloadVehicleComponentsUsingGET(
  //         this.selectedCustomerId,
  //         this.selectedVehicleBrands.length ? this.selectedVehicleBrands : undefined,
  //         this.fleetId?.length ? parseInt(this.fleetId) : undefined,
  //         format, 
  //         this.selectedFuelType ? this.selectedFuelType : undefined,
  //         this.SearchTextVin?.length ? this.SearchTextVin : undefined,
  //         undefined,  //sort
  //         undefined,  //Status Filter
  //         undefined,  // passing vehicleId as undefined for main screen as we need to download data for all vehicles 
  //         this.selectedVehicleType ? this.selectedVehicleType : undefined
  //       ).subscribe((resp: any) => {
  //         if (resp) {
  //           let fileformat = this.getExtension(format)
  //           const downloadLink = document.createElement('a');
  //           downloadLink.href = URL.createObjectURL(resp);
  //           downloadLink.download = `Total-Vehicle-${this.totalVehicles}.${fileformat}`;
  //           downloadLink.click();
  //           this.intercom.showToaster(
  //             this.translateService.instant('COMMON.SUCCESS'),
  //             this.translateService.instant('ROUTE_MANAGEMENT.VEHICLE_MONITORING.STATUS.VEHICLE_SUCCESS_MSG',{ vehicleCount, fileFormat: fileFormat.toLowerCase() }),
  //             TOASTER_TYPES.SUCCESS
  //           );
  //         }
  //       }, (err: any) => {
  //         if (err.status === 404 && err.error instanceof Blob) {
  //           // Convert the Blob to text and then parse it as JSON
  //           err.error.text().then((text: string) => {
  //             const errorJson = JSON.parse(text);
  //             const errorDetail = errorJson?.detail || 'undefined';
  //             const title = this.translateService.instant('COMMON.ERROR_TITLE');
  //             const desc = this.translateService.instant(errorDetail);
  //             this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
  //           });
  //         }
  //       });
  //     }
  //   });
  // }

  // getExtension(format) {
  //   if (format === 'XLS') {
  //     return 'xlsx'
  //   }
  //   else if (format === 'CSV') {
  //     return 'csv'
  //   }
  //   else {
  //     return 'pdf'
  //   }
  // }

  getClassForDtComp(color) {
    switch (color) {
      case 'Critical':
        return 'red-card';
      case 'Bad':
        return 'orange-card';
      case 'Ok':
        return 'yellow-card';
      case 'Good':
        return 'green-card';
      default:
        return 'red-card';
    }
  }

}
