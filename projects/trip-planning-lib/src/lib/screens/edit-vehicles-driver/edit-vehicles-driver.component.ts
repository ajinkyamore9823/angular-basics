import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { DriverScoreControllerService, FilterVehiclesResourceService, PlanTripControllerService } from 'api-lib';
import { ColumnMode } from "@swimlane/ngx-datatable";
import { IntercomService, PopupComponent, TOASTER_TYPES } from "common-lib";
import * as moment_ from "moment";
import { TripSuccessPopupComponent } from '../../components/trip-success-popup/trip-success-popup.component';
import { MatDialog } from '@angular/material/dialog';
import { EditConfirmationPopupComponent } from '../../components/edit-confirmation-popup/edit-confirmation-popup.component';
import { Subscription } from "rxjs";
import { TranslateService } from '@ngx-translate/core';

const moment = moment_;

@Component({
  selector: 'lib-edit-vehicles-driver',
  templateUrl: './edit-vehicles-driver.component.html',
  styleUrls: ['./edit-vehicles-driver.component.scss']
})
export class EditVehiclesDriverComponent implements OnInit, OnDestroy  {

  VEHICLE_EDIT = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.VEHICLE_EDIT';
  MAKE_MODEL = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.MAKE_MODEL';
  REG_NUMBER = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.REG_NUMBER';
  VIN = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.VIN';
  DRIVER_NAME = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.DRIVER_NAME';
  ERROR_TITLE = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.ERROR_TITLE';
  DRIVER_ALREADY_ASSIGNED = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.CREATE_ROUTE.DRIVER_ALREADY_ASSIGNED';
  MAKE_AND_MODEL = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.MAKE_AND_MODEL';

  public isFilterParamsOpen: boolean[] = new Array().fill(false);

  public mainContentOptions = {
    tabs: [this.VEHICLE_EDIT]
  };
  public activeSlide = this.VEHICLE_EDIT;
  public breadcrumb = 'Route Management > Route Dashboard > Route Name > Edit Route: Vehicles & Drivers';

  selectedStep = 0;
  vehicleForm: FormGroup;
  secondForm: FormGroup;
  isFindBtnClick = false;
  fromDate: any = new Date(new Date().getTime() + 5 * 60000).toLocaleString(
    "en-US",
    { hour12: true }
  );
  tripEndDate: any = new Date(new Date().getTime() + 5 * 60000).toLocaleString("en-US", { hour12: true });
  isListView: boolean = true;

  totalDataSize;
  selectedPickupData;
  selectedDropData;
  selectedTableData = [];
  rows = [];
  CURR_PAGE = 1;
  PAGES = 0;
  selectedPageSize = 10;
  ColumnMode = ColumnMode;
  searchText;
  pageSizeOptions = [
    { value: "5" },
    {
      value: "10",
    },
    {
      value: "15",
    },
    {
      value: "20",
    },
    {
      value: "25",
    },
  ];

  selectedFilters = [];
  allFilterNameArray = [];
  filterApiRes = [];

  filterApiResponseOriginal = this.filterApiRes;

  selectedVins = [];
  selectedDrivers = [];
  selectedVinsAndDriver = [];
  assignedVehicles = [];
  assignedVins = [];

  typeOneWay = 'oneway';
  typeReturn = 'return';
  typeCar = 'Car';
  typeTruck = 'Truck';
  public showErrorForSameLocation = false;
  driverList = [];
  driverListOriginal = [];
  driverSearchText;
  tripDistance;
  public data: any;
  public tripDetails: any = [];
  selectedToggle: string = 'needAction';
  needAction: string = 'needAction';
  available: string = 'available';
  isVehicleSelected: boolean = false;
  filterOptions=['Car'];
  selectedFilterOption=this.filterOptions[0];
  public selectedCustomerId;
  public selectedCustomerSubscription: Subscription;

  constructor(
    private intercom: IntercomService,
    private formBuilder: FormBuilder,
    // public errorHandlingService: ErrorHandlingService,
    private filterVehiclesResourceService: FilterVehiclesResourceService,
    private planTripControllerService: PlanTripControllerService,
    private route: Router,
    private dialog: MatDialog,
    private driverScoreControllerService: DriverScoreControllerService,
    private changeDetectorRef: ChangeDetectorRef,
    private router: ActivatedRoute,
    private translateService: TranslateService
  ) {
    this.router.queryParams.subscribe(params => {
      if (params) {
        this.data = { ...params };
      }
    });
  }

  ngOnInit(): void {
    this.intercom.setSelectedModule("trip-mgmt");
    this.createForm();
    this.getTripDetailsByTripId(this.data.tripId);
    
    // this.getVinList();
    // this.getDriverList();

    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      if (data && data?.customerId) {
        this.selectedCustomerId = data.customerId;
        this.getMasterFilter();
        this.getDriverList();
        this.getVinList()
      }
    });

  }

  // get trip details by trip id
  public getTripDetailsByTripId(tripId) {
    this.planTripControllerService.getTripByTripIdUsingGET(tripId).subscribe((res: any) => {
      this.tripDetails = res;
      this.selectedVinsAndDriver = res.vehicleDriverMappings;
      this.selectedTableData = this.selectedVinsAndDriver.map((item) => {
        return {
          ...item,
          registrationNumber: item.registrationNo
        };
      });
      this.selectedVins = this.selectedVinsAndDriver.map(ele => ele.vin);
      this.assignedVins = this.selectedTableData.map(ele => ele.vin);
      this.selectedDrivers = this.selectedVinsAndDriver.map(ele => ele.driverId);
      let str1 = this.translateService.instant('ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.ROUTE_DASH_BREADCRUMB');
      let str2 = this.translateService.instant('ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.EDIT_VEHICLE_BREADCRUMB');
      this.breadcrumb = `${str1} ${this.tripDetails.tripName} ${str2}`;

    })
  }

  public goToEditTripPlanning() {
    const reqData = {
      tripId: this.data.tripId,
    };

    this.route.navigate(
      ['/screens/trip-planning/edit-trip-vehicle-details'],
      { queryParams: reqData }
    );
  }

  public saveVehiclesDetails() {

  }

  createForm() {
    this.vehicleForm = this.formBuilder.group({
      vehicleType: [{ value: this.typeCar, disabled: true },],
      journeyType: [{ value: this.typeOneWay, disabled: true },],
      tripName: ["",],
      pickUpName: ["",],
      dropName: ["",],
      returnPickUpName: [{ value: "", disabled: true }],
      returnDropName: [{ value: "", disabled: true }],
    });

    this.secondForm = this.formBuilder.group({});
  }

  createFilterArr() {
    this.selectedFilters = [];
    this.filterApiRes.forEach(ele => {
      let obj = {
        filterName: ele.filterName,
        [ele.filterName]: [],
      }
      this.selectedFilters.push(obj);
    })
    // this.manageFilter();

  }

  onInputChange(e) {
    this.searchText = e;
    if (!e.length) {
      this.CURR_PAGE = 1;
      this.getVinList();
    }

  }

  manageFilter() {
    this.filterApiRes.forEach((ele, index) => {
      ele.filterParameters.forEach(element => {
        if (element.isActive) {
          this.selectedFilters[index][ele.filterName].push(element.paramName);
        }
      })
    })
  }

  toggleSelection(event, element, parentObj, ind) {

    //select All case
    if (this.allFilterNameArray.includes(element.paramName)) {

      //add all element in array
      if (event.checked) {
        this.selectedFilters[ind][parentObj.filterName] = [];
        parentObj.filterParameters.forEach(ele => {
          this.selectedFilters[ind][parentObj.filterName].push(ele.paramName);
        });
      } else {
        //blank array on selectAll uncheck
        this.selectedFilters[ind][parentObj.filterName] = [];
      }

    }
    //this is on normal filter click case
    else {

      //remove selectAll on click of normal filter check
      let indexOfSelectAll = this.selectedFilters[ind][parentObj.filterName].indexOf(parentObj.filterName)
      if (indexOfSelectAll !== -1) {
        this.selectedFilters[ind][parentObj.filterName].splice(indexOfSelectAll, 1);
      }

      //Add or remove checkbox from array on click
      let indexOfParam = this.selectedFilters[ind][parentObj.filterName].indexOf(element.paramName)
      if (indexOfParam === -1) {
        this.selectedFilters[ind][parentObj.filterName].push(element.paramName);
      } else {
        this.selectedFilters[ind][parentObj.filterName].splice(indexOfParam, 1);
      }
    }
  }

  toggleView() {
    this.isListView = !this.isListView;
    if (!this.isListView) {
      setTimeout(() => { }, 1500);
    } else {
      // this.alertsMap.clear();
    }
  }

  /*
    // jscpd:ignore-start
  */
  onAssignClick() {
      const dialogRef = this.dialog.open(EditConfirmationPopupComponent);
      dialogRef.afterClosed().subscribe(result => {
        if (result) {
          this.selectedTableData = this.selectedVinsAndDriver.map((item) => {
            return {
              ...item,
              registrationNumber: item.registrationNo
            };
          });
          this.isVehicleSelected = true;
          this.assignedVins = [];
          this.assignedVins = this.selectedTableData.map(ele => ele.vin);
          this.rows = [...this.rows];
          this.changeDetectorRef.detectChanges();
        }
      });
  }
  /*
    // jscpd:ignore-end
  */

  isAssignBtnDisabled() {
    let flag = true;
    if (this.selectedVins.length !== this.assignedVins.length) {
      return false;
    } else {
      this.selectedVins.forEach(ele => {
        if (!this.assignedVins.includes(ele)) {
          flag = false;
        }
      });
    }
    return flag;
  }

  getRowClass = (row: any) => {
    return {
      'assigned-row': this.assignedVins.includes(row.vin) && this.selectedToggle === 'available'
    };
  };

  onSaveClick() {
    const confirmEditPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "Confirm Mapping Update",
        description: `Are you sure you want to update the vehicle-driver mappings for this trip?`,
        showLoading: false,
        showCompleted: false,
        showConfirm: true,
        type: TOASTER_TYPES.CONFIRMATION
      },
      disableClose: true,
    });
  
    confirmEditPopup.afterClosed().subscribe(result => {
      if (result?.data === "success") {
    let obj = {
      mappingStatus: 'Mapped',
      vehicleDriverMappings: this.selectedTableData.map(ele => { return { driverId: ele.driverId, vin: ele.vin } })
    };

    this.planTripControllerService.updateVehicleDriverDetailsUsingPUT(obj, this.data.tripId).subscribe((res) => {
      const dialogRef = this.dialog.open(TripSuccessPopupComponent, {
        data: {
          name: res.tripName,
          selectedPickupData: this.selectedPickupData,
          selectedDropData: this.selectedDropData,
          action: 'edit'
        }
      });
      this.goToEditTripPlanning();

      /*
    // jscpd:ignore-start
  */
    }, (error) => {
      if (error.error.title === 'PLAN_TRIP_ALREADY_EXIST') {
        this.translateService.get('ERROR').subscribe((translatedError: string) => {
          const errorMessage = translatedError;
          const desc = error.error.detail;
          this.intercom.showToaster(errorMessage, desc, TOASTER_TYPES.ERROR);
        });
      }
    });
  } else {
    console.log("Mapping update action was canceled by the user.");
  }
});
}

 /*
    // jscpd:ignore-end
  */
  onRowCheckboxClick(item) {

    let indexOfDriver = this.selectedVinsAndDriver.findIndex(ele => ele.vin === item.vin);

    if (indexOfDriver !== -1) {
      this.selectedVinsAndDriver.splice(indexOfDriver, 1);
      this.isVehicleSelected = true;
      // when user deselect vehicle / deslect checbox
      // this.deselectVehicle();
    } else {
      this.selectedVinsAndDriver.push(
        {
          vin: item.vin,
          driverId: item.driverId,
          registrationNo: item.registrationNumber,
          make: item.make + " " + item.model
        }
      );
    }

    this.selectedVins = this.selectedVinsAndDriver.map(ele => ele.vin);
    this.selectedDrivers = this.selectedVinsAndDriver.map(ele => ele.driverId);
    this.changeDetectorRef.detectChanges();
  }

  deselectVehicle() {
    this.selectedTableData = this.selectedVinsAndDriver.map((item) => {
      return {
        ...item,
        registrationNumber: item.registrationNo
      };
    });
    this.isVehicleSelected = true;
    this.assignedVins = [];
    this.assignedVins = this.selectedTableData.map(ele => ele.vin);
    this.rows = [...this.rows];
    this.changeDetectorRef.detectChanges();
  }

  afterSelectingPageSize(event) {
    this.selectedPageSize = event.value;
    this.CURR_PAGE = 1;
    this.getVinList();
  }

  getFilterString() {
    const convertedFilters: string[] = [];
    let multipleFiltersWithItems = 0;

    let ind = this.selectedFilters.map(ele => ele.filterName).indexOf('vehicle_type');
    if (ind !== -1) {
      this.selectedFilters[ind].vehicle_type = [this.vehicleForm.controls['vehicleType'].value];
    }

    this.selectedFilters.forEach(filter => {
      const filterKeys = Object.keys(filter).filter(key => key !== "filterName");
      if (filterKeys.length > 0 && (filter[filterKeys[0]] as string[]).length > 0) {
        const filterString = filterKeys.map(key => {
          if (Array.isArray(filter[key])) {
            const values = filter[key].map(value => {
              if (!this.allFilterNameArray.includes(value)) {
                return `"${value}"`
              }
            }).join(",");
            return `{"${key}":{"$in":[${values}]}}`;
          } else {
            const value = filter[key].charAt(0).toUpperCase() + filter[key].slice(1);
            return `{"${key}_name":"${value}"}`;
          }
        }).join(",");
        convertedFilters.push(`${filterString}`);
        multipleFiltersWithItems++;
      }
    });

    let finalString: string;
    if (multipleFiltersWithItems > 1) {
      finalString = `{"$and":[${convertedFilters.join(",")}]}`;
    } else {
      finalString = convertedFilters.join(",");
    }
    // const arr = finalString.split('"');
    // let finalStr = arr.join('\\"');
    return finalString;
  }


  onApplyFilterClick() {
    this.CURR_PAGE = 1
    this.getVinList()
  }


  afterPageSelected(page: any) {
    this.CURR_PAGE = page;
    this.getVinList();
  }

  getVinList() {

    let filterCriteria = this.getFilterString();
    let filterCriteriaFinalStr = `{\"vehicle_type\":{\"$in\":[\"${this.vehicleForm.controls['vehicleType'].value}\"]}}`;
    if (filterCriteria) {
      filterCriteriaFinalStr = filterCriteria;
    }

    let reqObj = {
      filterCriteria: filterCriteriaFinalStr,
    }

    this.filterVehiclesResourceService.getFilteredVehiclesListUsingPOST(this.selectedCustomerId,reqObj, this.CURR_PAGE - 1, this.searchText?.length ? this.searchText : undefined, this.selectedPageSize).subscribe(res => {
      this.rows = res.content;
      this.PAGES = res.totalPages;
      this.totalDataSize = res.totalElements;
      this.isFindBtnClick = true;
    });

  }

  onRestClick() {
    this.createFilterArr();
  }

  getMasterFilter() {

    this.filterVehiclesResourceService.getAllAvailableVehicleFiltersUsingGET(this.selectedCustomerId).subscribe((res: any) => {
      this.allFilterNameArray = [];
      res.vehicleFilterDetails.forEach(ele => {
        let obj = {
          paramId: 0,
          paramName: ele.filterName,
          paramDisplayName: "All " + ele.filterDisplayName,
          vehicleCount: 0,
          isActive: true
        }
        let count = 0;
        ele.filterParameters.forEach(filterObj => {
          count = count + filterObj.vehicleCount;
        });

        obj.vehicleCount = count;
        //add All type filter at 1st position
        ele.filterParameters.unshift(obj)

        //total filter array
        this.allFilterNameArray.push(ele.filterName)
      })

      this.filterApiRes = res.vehicleFilterDetails;
      this.createFilterArr();
      this.isFindBtnClick = true;
    });

  }

  searchBtnClick() {
    this.CURR_PAGE = 1;
    this.getVinList();
  }

  getDriverList() {
    this.driverScoreControllerService.getDriverDetailsUsingGET(this.selectedCustomerId).subscribe(res => {
      this.driverList = res;
      this.driverListOriginal = res;
    })
  }

  onDriverSelect(event, row) {
    const updated_error =  this.translateService.instant(this.ERROR_TITLE);
    const updated_driver_already_assigned =  this.translateService.instant(this.DRIVER_ALREADY_ASSIGNED);

    const selectedDriverId = event.value.driverId;
  
    const isDriverAlreadyAssigned = this.selectedVinsAndDriver.some(
      ele => ele.driverId === selectedDriverId && ele.vin !== row.vin
    );
  
    if (isDriverAlreadyAssigned) {
      this.intercom.showToaster(updated_error, updated_driver_already_assigned, TOASTER_TYPES.ERROR);
    } else {
      let index = this.selectedVinsAndDriver.findIndex(ele => ele.vin === row.vin);
      this.selectedVinsAndDriver[index].driverId = selectedDriverId;
      this.selectedVinsAndDriver[index].driverName = event.value.driverName;
  
      this.selectedVins = this.selectedVinsAndDriver.map(ele => ele.vin);
      this.selectedDrivers = this.selectedVinsAndDriver.map(ele => ele.driverId);
    }
  }
  onCloseDriver() {
    this.driverList = this.driverListOriginal;
    this.driverSearchText = '';
  }

  filterDriver(event) {
    this.driverList = this.driverListOriginal.filter((ele: any) => ele.driverName.toLowerCase().includes(event.toLowerCase()));
  }

  getValue(row) {
    let selectedInd = this.selectedVinsAndDriver.findIndex(ele => ele.vin === row.vin)
    if (selectedInd !== -1) {
      let driver = this.selectedVinsAndDriver[selectedInd].driverId;
      return this.driverListOriginal.filter(ele => ele.driverId === driver)[0];
    } else {
      return this.driverListOriginal.filter(ele => ele.driverId === row.driverId)[0];
    }
  }

  getLabelForDriver(row) {
    let selectedInd = this.selectedVinsAndDriver.findIndex(ele => ele.vin === row.vin)
    if (selectedInd !== -1) {
      let driver = this.selectedVinsAndDriver[selectedInd].driverId;
      return this.driverListOriginal.filter(ele => ele.driverId === driver)[0]?.driverName;
    } else {
      return this.driverListOriginal.filter(ele => ele.driverId === row.driverId)[0]?.driverName;
    }
  }
  onFilterSelection(selectedVal)
  {
    this.selectedFilterOption=selectedVal;
    console.log(this.selectedFilterOption);
  }

  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }
}
