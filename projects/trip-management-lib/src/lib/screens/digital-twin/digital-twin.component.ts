import { Component, ViewChild } from '@angular/core';
import { IntercomService, UserAuthority } from 'common-lib';
import { PackageVersionResourceService, VehicleResourceService, TrackVehicleControllerService, DigitalTwinResourceService, FleetResourceService } from 'api-lib';
import { ColumnMode, SelectionType } from '@swimlane/ngx-datatable';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { Subscription } from 'rxjs';


import { MatSelect } from '@angular/material/select';
import { NgxSpinnerService } from 'ngx-spinner';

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
  selectedComponent: any = null;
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
  vehicleComponentResponse: any;
  selectedComponentData;

  // DT variables
  dtComponentList = [];
  isAllComponentsGreen = true;
  batteryPercentage;
  isCharging = false;
  range;
  showCritical = true;

  batteryEnum = 'BATTERY';
  tireEnum = 'TIRE';
  ABSEnum = 'BRAKE';
  faultArray = [];
  vehicleRULResponse:any = [];
  batteryChargingImgName = '';
  chargingGreenBool = true;


  constructor(private intercom: IntercomService,
    public packageService: PackageVersionResourceService,
    public vehicleResourceService: VehicleResourceService,
    public digitalTwinResourceService: DigitalTwinResourceService,
    public trackVehicleControllerService: TrackVehicleControllerService,
    private ngxSpinnerService: NgxSpinnerService,
    private activatedRoute: ActivatedRoute,
    private fleetResourceService: FleetResourceService) {
  }

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((params: ParamMap) => {

      this.activeSlide = this.DIGITAL_TWIN;
      this.intercom.setSelectedModule('trip-mgmt');

      this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
        if (data && data?.customerId) {
          this.selectedCustomerId = data.customerId;
          this.getFilterVehicles();
        }
      });
    });
  }

  onComponentClick(componentName) {
    this.selectedComponent = componentName;
    let remainingLifePercentage = this.vehicleRULResponse.find(ele => ele.componentName	 === componentName.name)?.remainingLifePercentage;
    this.selectedComponentData = this.vehicleComponentResponse.components.find(ele => ele.componentValue === this.selectedComponent.value);
    this.selectedComponentData['remainingLifePercentage'] = remainingLifePercentage;
  }

  getCarImageLink() {
    switch (this.selectedComponent?.value) {
      case this.tireEnum:
        let imageName = this.getTireImageName();
        return `assets/img/digital_twin_img/${imageName}.png`;
      case this.batteryEnum:
        if (this.selectedComponent?.health == 'Critical') {
          return 'assets/img/digital_twin_img/dt-li-ion-battery-car-critical.svg';
        } else {
          return 'assets/img/digital_twin_img/dt-li-ion-battery-car-good.svg';
        }
      case this.ABSEnum:
        if (this.selectedComponent?.health == 'Critical') {
          return 'assets/img/digital_twin_img/dt-abs-critical.svg';
        } else {
          return 'assets/img/digital_twin_img/dt-abs-good.svg';
        }
      default:
        return 'assets/img/digital_twin_img/dt-car.png';
    }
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
    this.selectedVehicle = event;
    this.resetAllData();
    this.getComponentDetails();
    // this.getRULDetails();
    this.getFaultDetails();
  }

  resetAllData() {
    this.selectedComponent = undefined;
    this.selectedComponentData = undefined;
    this.dtComponentList = [];
    this.isAllComponentsGreen = true;
    this.batteryPercentage;
    this.isCharging = false;
    this.showCritical = true;
    this.faultArray = [];
    this.vehicleRULResponse = [];
    this.vehicleComponentResponse = [];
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


  getClassForDtText() {
    switch (this.selectedComponent?.health) {
      case 'Critical':
        return 'red-text';
      case 'Bad':
        return 'orange-text';
      case 'Ok':
        return 'yellow-text';
      case 'Good':
        return 'green-text';
      default:
        return 'red-text';
    }
  }

  getClassForDtTyreText(state) {
    switch (state) {
      case 'Critical':
        return 'red-text';
      case 'Bad':
        return 'orange-text';
      case 'Ok':
        return 'yellow-text';
      case 'Good':
        return 'white-text';
      default:
        return 'white-text';
    }
  }

  getComponentDetails() {
    if (this.selectedVehicle && this.selectedVehicle.vin) {
      this.ngxSpinnerService.show();
      this.digitalTwinResourceService.getVehicleDetailsUsingPOST(this.selectedVehicle.vin).subscribe(res => {
        let manipulatedResponse: any = res;
        let arr = [res.components.tyreDto, res.components.batteryDTO, res.components.brakeDTO]
        manipulatedResponse.components = arr;


        // this.isAllComponentsGreen = true;
        this.vehicleComponentResponse = manipulatedResponse;

        this.vehicleComponentResponse.components.forEach(element => {
          if (element.status !== 'Good') {
            this.isAllComponentsGreen = false;
          }
        });

        this.batteryPercentage = this.vehicleComponentResponse.components.find(ele => ele.componentValue === this.batteryEnum)?.batteryPercentage;
        this.range = this.vehicleComponentResponse.components.find(ele => ele.componentValue === this.batteryEnum)?.range;
        this.isCharging = this.vehicleComponentResponse.components.find(ele => ele.componentValue === this.batteryEnum)?.isCharging;

        // this method check battery percentage and return specific bettery image
        this.batteryChargingImgName = this.getChargingImageName(this.batteryPercentage);

        this.getRULDetails();

        this.ngxSpinnerService.hide();

      }, (error) => {
        this.ngxSpinnerService.hide();
      });
    }
  }

  getChargingImageName(batteryPercentage) {
    this.chargingGreenBool = true;
    if (batteryPercentage === 100) {
      return 'battery-full-charged.svg'
    } else if (batteryPercentage < 100 && batteryPercentage > 50) {
      return 'battery-75-per-charging.svg'
    } else if (batteryPercentage <= 50 && batteryPercentage > 25) {
      return 'battery-25-per-charging.svg'
    } else if (batteryPercentage <= 25 && batteryPercentage > 10) {
      return 'battery-less-than-25-per-charging.svg'
    } else {
      this.chargingGreenBool = false;
      return 'battery-less-10-per-charging.svg'
    }
  }

  createComponentArray() {
    this.isAllComponentsGreen = true;

    this.selectedComponent = undefined;
    this.dtComponentList = [];
    this.selectedComponentData = undefined;

    if(this.vehicleComponentResponse !== undefined && this.vehicleComponentResponse?.components !== undefined) {

      this.vehicleComponentResponse?.components.forEach((element: any) => {

        let RULObj = this.vehicleRULResponse.find(rul => rul.componentName == element.componentName);
        let status;
        if (RULObj?.status == 'Critical' || element.status == 'Critical') {
          status = 'Critical';
        } else {
          status = 'Good';
        }
  
        let obj = {
          name: element.componentName,
          value: element.componentValue,
          health: status,
          clickable:true
        }
        this.dtComponentList.push(obj);
      });
    }

    if(this.vehicleRULResponse?.length){
      this.vehicleRULResponse?.forEach(rul => {
        if(rul.componentName !== 'Tire' && rul.componentName !== 'Brake Pad' && rul.componentName !== 'Lithium Ion Battery'){
          let obj = {
            name: rul.componentName,
            value: rul.componentName,
            health: rul.status,
            clickable:false
          }

          this.dtComponentList.push(obj);
        }
        
      });
    }


    this.dtComponentList.forEach(element => {
      if (element.health !== 'Good') {
        this.isAllComponentsGreen = false;
      }
    });

    if (this.isAllComponentsGreen) {
      this.showCritical = false;
    }

    let ind = this.dtComponentList.findIndex(ele => ele.health == 'Critical');
    if (ind === -1) {
      this.onComponentClick(this.dtComponentList[0]);
    } else {
      this.onComponentClick(this.dtComponentList[ind]);
    }

  }

  getTireImageName() {
    const states = {
      Critical: 'RED',
      Good: 'GREEN',
    };
    const tirePositions = ['frontLeft', 'frontRight', 'rearRight', 'rearLeft'];

    return tirePositions
      .map(position => states[this.selectedComponentData[position].state])
      .join('_');
  }


  getFaultDetails() {
    this.faultArray = [];
    if (this.selectedVehicle && this.selectedVehicle.vin) {
      this.fleetResourceService.getActiveFaultsByVINUsingGET(this.selectedVehicle.vin).subscribe(res => {
        this.faultArray = res.activeFaultsDTO;
      });
    }
  }

  getRULDetails() {
    if (this.selectedVehicle && this.selectedVehicle.vehicleId) {
      this.vehicleResourceService.getVehicleComponentsByVehicleIdUsingGET(
        this.selectedCustomerId,
        this.selectedVehicle.vehicleId).subscribe((res: any) => {
          this.vehicleRULResponse = res.componentDetailsDTO;
          this.createComponentArray();

        });
    }
  }

  getBorderColorForFault() {
    if (this.selectedVehicle?.faultStatus?.toLowerCase() === 'Out of Service'.toLocaleLowerCase()) {
      return '2px solid #F67570'
    } else if (this.selectedVehicle?.faultStatus?.toLowerCase() === 'Degraded'.toLocaleLowerCase()) {
      return '2px solid #ffa400'
    } else {
      return '2px solid #00B918'
    }
  }

  onFilterToggleChange() {
    this.showCritical = !this.showCritical;
    // console.log((this.showCritical && 'Good' == 'Critical') || !this.showCritical);


  }
}
