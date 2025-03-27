import { ChangeDetectorRef, Component, ViewChild } from '@angular/core';
import { IntercomService, UserAuthority } from 'common-lib';
import { PackageVersionResourceService, VehicleResourceService, TrackVehicleControllerService, DigitalTwinResourceService, FleetResourceService } from 'api-lib';
import { ColumnMode, SelectionType } from '@swimlane/ngx-datatable';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { Subscription } from 'rxjs';


import { MatSelect } from '@angular/material/select';
import { NgxSpinnerService } from 'ngx-spinner';

interface selectedComponentObjectForImage {
  frontRightTyre: string,
  frontLeftTyre: string,
  rearRightTyre: string,
  rearLeftTyre: string,
  batteryStatus: string,
  AbsStatus: string
}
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
  vehicleComponentResponseOriginal: any;

  // DT variables
  dtComponentList = [];
  batteryPercentage;
  isCharging = false;
  range;

  batteryEnum = 'BATTERY';
  tireEnum = 'TIRE';
  ABSEnum = 'BRAKE';
  faultArray = [];
  vehicleRULResponse: any = [];
  batteryChargingImgName = '';
  chargingGreenBool = true;
  selectedComponentsObj = [];


  selectedComponentsObject: selectedComponentObjectForImage = {
    frontRightTyre: 'NA',
    frontLeftTyre: 'NA',
    rearRightTyre: 'NA',
    rearLeftTyre: 'NA',
    batteryStatus: 'NA',
    AbsStatus: 'NA'
  }
  toggledComponentNames = [];
  tireRulData;

  constructor(private intercom: IntercomService,
    public packageService: PackageVersionResourceService,
    public vehicleResourceService: VehicleResourceService,
    public digitalTwinResourceService: DigitalTwinResourceService,
    public trackVehicleControllerService: TrackVehicleControllerService,
    private ngxSpinnerService: NgxSpinnerService,
    private activatedRoute: ActivatedRoute,
    private fleetResourceService: FleetResourceService,
    private changeDetectorRef: ChangeDetectorRef) {
  }

  ngOnInit(): void {
      this.activeSlide = this.DIGITAL_TWIN;
      this.intercom.setSelectedModule('trip-mgmt');

      this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
        if (data && data?.customerId) {
          this.selectedCustomerId = data.customerId;
          this.getFilterVehicles();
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
    this.dtComponentList = [];
    this.batteryPercentage;
    this.isCharging = false;
    this.faultArray = [];
    this.vehicleRULResponse = [];
    this.vehicleComponentResponse = [];
    this.selectedComponentsObj = [];
    this.selectedComponentsObject = {
      frontRightTyre: 'NA',
      frontLeftTyre: 'NA',
      rearRightTyre: 'NA',
      rearLeftTyre: 'NA',
      batteryStatus: 'NA',
      AbsStatus: 'NA'
    }
    this.toggledComponentNames = [];
  }

  afterTabSelected(tab) {
    this.activeSlide = tab;
  }

  ngOnDestroy(): void {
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
        this.vehicleComponentResponseOriginal = { ...res };

        let arr = [res.components.tyreDto, res.components.batteryDTO, res.components.brakeDTO]
        manipulatedResponse.components = arr;

        this.vehicleComponentResponse = manipulatedResponse;

        this.batteryPercentage = this.vehicleComponentResponse.components.find(ele => ele.componentValue === this.batteryEnum)?.batteryPercentage;
        this.range = this.vehicleComponentResponse.components.find(ele => ele.componentValue === this.batteryEnum)?.range;
        let distance = this.extractNumber(this.range); 
        this.range = this.convertMeters(distance);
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

  extractNumber(input) {
    return parseInt(input.replace(/[^0-9]/g, ''));
  }

  convertMeters(inputMeters) {
    // 1 kilometer = 1000 meters
    let kilometers = inputMeters / 1000;

    // 1 mile = 1609.34 meters
    let miles = inputMeters / 1609.34;

    if (this.userPreDistance === 'miles') {
      return miles +  'miles';
    } else {
      return kilometers + ' km';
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

    this.dtComponentList = [];

    if (this.vehicleComponentResponse !== undefined && this.vehicleComponentResponse?.components !== undefined) {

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
          clickable: true
        }
        this.dtComponentList.push(obj);
      });
    }

    if (this.vehicleRULResponse?.length) {
      this.vehicleRULResponse?.forEach(rul => {
        if (rul.componentName !== 'Tire' && rul.componentName !== 'Brake Pad' && rul.componentName !== 'Lithium Ion Battery') {
          let obj = {
            name: rul.componentName,
            value: rul.componentName,
            health: rul.status,
            clickable: false
          }

          this.dtComponentList.push(obj);
        }

      });
    }

    console.log('component list -------------------------');
    console.log(this.dtComponentList);
    
    

  }

  // getTireImageName() {
  //   const states = {
  //     Critical: 'RED',
  //     Good: 'GREEN',
  //   };
  //   const tirePositions = ['frontLeft', 'frontRight', 'rearRight', 'rearLeft'];
  //   return tirePositions
  //     .map(position => states[this.selectedComponentData[position].state])
  //     .join('_');
  // }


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
          this.userPreDistance = res.userPrefUnitDistance || res.systemDefaultUnitDistance;
          this.vehicleRULResponse = res.componentDetailsDTO;
          this.createComponentArray();
          this.tireRulData = this.vehicleRULResponse.find(ele => ele.componentName=== 'Tire');

        });
    }
  }


  onComponentToggle(event, item) {

    let ind = this.toggledComponentNames.findIndex(ele => ele === item.value);
    if (event.target.checked) {
      if (ind === -1) {
        this.toggledComponentNames.push(item.value);
      }
    } else {
      if (ind !== -1) {
        this.toggledComponentNames.splice(ind, 1);
      }
    }
    
    switch (item.value) {
      case this.tireEnum:
        if (event.target.checked) {
          this.selectedComponentsObject['frontRightTyre'] = this.vehicleComponentResponseOriginal.components.tyreDto.frontRight.state;
          this.selectedComponentsObject['frontLeftTyre'] = this.vehicleComponentResponseOriginal.components.tyreDto.frontLeft.state;
          this.selectedComponentsObject['rearRightTyre'] = this.vehicleComponentResponseOriginal.components.tyreDto.rearRight.state;
          this.selectedComponentsObject['rearLeftTyre'] = this.vehicleComponentResponseOriginal.components.tyreDto.rearLeft.state;
        } else {
          this.selectedComponentsObject['frontRightTyre'] = 'NA';
          this.selectedComponentsObject['frontLeftTyre'] = 'NA';
          this.selectedComponentsObject['rearRightTyre'] = 'NA';
          this.selectedComponentsObject['rearLeftTyre'] = 'NA';
        }
        break;

      case this.batteryEnum:
        if (event.target.checked) {
          this.selectedComponentsObject['batteryStatus'] = item.health;
        } else {
          this.selectedComponentsObject['batteryStatus'] = 'NA';
        }
        break;

      case this.ABSEnum:
        if (event.target.checked) {
          this.selectedComponentsObject['AbsStatus'] = item.health;
        } else {
          this.selectedComponentsObject['AbsStatus'] = 'NA';
        }
    }

    this.selectedComponentsObject = {...this.selectedComponentsObject};

  }

  onClearButtonClick(){
    this.toggledComponentNames = [];
    this.selectedComponentsObject = {
      frontRightTyre: 'NA',
      frontLeftTyre: 'NA',
      rearRightTyre: 'NA',
      rearLeftTyre: 'NA',
      batteryStatus: 'NA',
      AbsStatus: 'NA'
    }
  }


}
