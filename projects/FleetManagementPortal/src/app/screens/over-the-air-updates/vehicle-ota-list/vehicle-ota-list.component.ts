import { Component, OnInit, OnDestroy } from '@angular/core';
import { SnackBarService, CryptoServiceService, SignalRService, TimeZoneService } from 'common-lib';
import { VehiclesUpdateDataService, TriggerUpdateServiceForVehicleService, StatusUpdateDTO, CurrentStatusOfUpdateForVehicleService, CheckPackageUpdateServiceForVehicleService, PackageUpdateListServiceForVehicleService, AssetSummaryResourceService, VehicleResourceService } from 'api-lib';
import { Router } from '@angular/router';
import { TypeaheadMatch } from 'ngx-bootstrap/typeahead/typeahead-match.class';
import { Subscription, noop, Observable, Observer, of } from 'rxjs';
import { map, switchMap, tap } from 'rxjs/operators';

@Component({
  selector: 'app-vehicle-ota-list',
  templateUrl: './vehicle-ota-list.component.html',
  styleUrls: ['./vehicle-ota-list.component.scss']
})
export class VehicleOtaListComponent implements OnInit, OnDestroy {
  toggleSearch = false;
  search: string;
  suggestions$: any;
  selectedOption: any;
  public vehicle: any;
  public popupVehicleIndex: number;
  public vehicleList: any[];
  infoCardOpen = false;
  panelOpenState;
  public isLoading = [];
  public initialStatus = 'UPDATE_AVAILABLE';
  public intermediateState = [
    'UPDATE_INITIATED',
    'KDMC_ALERT_USER_ACCEPT_DOWNLOAD',
    'KDMC_ALERT_USER_NO_RESPONSE_ON_DOWNLOAD',
    'KDMC_ALERT_INVALID_UPDATE_PACKAGE',
    'KDMC_ALERT_INVALID_MANIFEST',
    'KDMC_ALERT_DD_SCHEMA_MISMATCH',
    'KDMC_ALERT_UPDATE_PACKAGE_MISSING',
    'KDMC_ALERT_FAILED_PACKAGE_VALIDATION',
    'KDMC_ALERT_USER_ACCEPT_UPDATE',
    'KDMC_ALERT_ECU_QUERY_STARTED',
    'KDMC_ALERT_ECU_QUERY_SUCCEEDED',
    'KDMC_ALERT_ECU_FLASH_STARTED',
    'KDMC_ALERT_ECU_FLASH_SUCCEEDED',

    'update-initiated',
    'User Accepted Download',
    'User Accepted Update',
    'Invalid Update Package',
    'Invalid Manifest',
    'DD Schema Mismatch',
    'Update Package Missing',
    'ECU Inital Check Started',
    'ECU Inital Check Completed',
    'ECU Flashing Started',
    'ECU Flashing Completed',

    'No Response From User on Download',
    'Package Validation Failed'
  ];
  public successStates = [
    'Update Successful',
    'KDMC_ALERT_HOST_MODULE_FLASH_SUCCEEDED'
  ];
  public failedStates = [
    'Update Failed',
    'Update Cancelled',
    'User Cancelled Download',
    'User Cancelled Update',

    'KDMC_ALERT_USER_CANCEL_DOWNLOAD',
    'KDMC_ALERT_USER_CANCEL_OPERATION',
    'KDMC_ALERT_FIRMWARE_UPDATE_FAILED',
    'UPDATE_CANCELLED'
  ];
  vehicleupdating: boolean;
  infocardVehicle: any;
  onCurrentPage = true;

   // MatPaginator Inputs
   length = 10;
   pageSize = 4;
   pageSizeOptions: number[] = [4, 8, 12];
  pageIndex = 0;
  totalPages: number = 0;
  currentPage: any = 0;
  getVehicleStatusSubscription: Subscription;
  otaStatusCheckInterval: any;
  searchCriteria = null;
  searchType = null;
  isLoadingVehicleUpdate = false;
  keyCodes = [13, 16, 17, 18, 19, 20, 27, 33, 34, 35, 36, 37, 38, 39, 40, 45, 46];
  allVehiclesCount: any = 0;
  activeVehiclesCount: any = 0;
  inactiveVehiclesCount: any = 0;
  offlineVehiclesCount: any = 0;
  assetInfoData: any;
  updateStartDate = {};
  updateEndDate = {};
  isExpansionPanelOpened: boolean;
  isFirstExpansionPanelOpened: boolean;
  isSecondExpansionPanelOpened: boolean;
  theme: any;
  assetImageSubscription: Subscription;
  assetImageByAssetId = {};

  constructor(
    public router: Router,
    private snackBarService: SnackBarService,
    private assetSummaryResourceService: AssetSummaryResourceService,
    private vehiclesUpdateDataService: VehiclesUpdateDataService,
    private triggerUpdateServiceForVehicleService: TriggerUpdateServiceForVehicleService,
    private currentStatusOfUpdateForVehicleService: CurrentStatusOfUpdateForVehicleService,
    private packageUpdateListServiceForVehicleService: PackageUpdateListServiceForVehicleService,
    private cryptoService: CryptoServiceService, public signalRService: SignalRService,
    private timeZoneService: TimeZoneService,
    private vehicleResourceService: VehicleResourceService
  ) {
    this.theme = cryptoService.decryptData(localStorage.getItem('config')).theme;
    this.otaStatusCheckInterval = cryptoService.decryptData(localStorage.getItem('config')).otaStatusCheckInterval;
   }

  ngOnInit() {
    this.getVehiclesWithUpdatesAvailable();
    this.getVehicleStatesCount();

    this.signalRService.statusChange.subscribe((data) => {
      console.log('observable', data);
      if (data === 'reconnected') {
        this.checkUpdateStatus();
      } else {
        this.setVehicleUpdateStatusWebhook();
      }
    });

    this.signalRService.startConnection();
    this.signalRService.addTransferChartDataListener();


    this.suggestions$ = new Observable((observer: Observer<string>) => {
      observer.next(this.search);
    }).pipe(
      switchMap((query: string) => {
        if (query) {
          return this.vehiclesUpdateDataService.getTagsOfVehicleUpdatesUsingGET('VEHICLE_UPDATES', query)
          .pipe(
            map((data: any) => data || []),
            tap(() => noop, err => {
              // in case of http error
              if (err) {
                this.snackBarService.openSnackBar('Unknown Error!', 'error');
              }
            })
          );
        }
        return of([]);
      })
    );
  }

  onSelect(event: TypeaheadMatch): void {
    this.selectedOption = event.item;
    this.searchCriteria = JSON.stringify([{"key": event.value, "operation":"EQUALITY"}]);
    this.searchType = 'TAG_SEARCH';
    this.getVehiclesWithUpdatesAvailable();
  }

  updateFilter(event) {
    if (event.target.value === '' && !this.keyCodes.includes(event.keyCode)) {
      this.searchCriteria = null;
      this.searchType = null;
      this.getVehiclesWithUpdatesAvailable();
    }
  }

  focusOutFunction(event) {
    if (event.target.value === '') {
      this.toggleSearch = false;
    }
  }

  /**
   * Get list of Vehicles for which Updates are Available
   */
  getVehiclesWithUpdatesAvailable() {
    this.isLoadingVehicleUpdate = true;
    this.vehiclesUpdateDataService.getAllVehicleUpdatesWithFilter1(this.pageIndex, this.searchCriteria, this.searchType,
      this.pageSize, ['asc'], 'response')
      .subscribe((response) => {
      // console.log('response headers', response.headers.get('X-Total-Count'));
      this.length = Number(response.headers.get('X-Total-Count'));
      this.vehicleList = response.body;
      this.isLoadingVehicleUpdate = false;
      this.checkUpdateStatus();
      this.setActiveStatusForAllVehicles();
      this.getAssetImages();
    },
    (error) => {
      console.log('error', error);
      this.isLoadingVehicleUpdate = false;
    });
  }

  getAssetImages() {
    const assetIds = [];
    this.vehicleList.forEach((vehicle) => {
      assetIds.push(vehicle.vehicle_id);
    });

    this.assetImageSubscription = this.vehicleResourceService.getVehicleUsingGET(assetIds.toString()).
    subscribe((response) => {
      console.log(response);
      response.forEach((asset: any) => {
        if (asset.tags && asset.tags.images.length > 0) {
          this.assetImageByAssetId[asset.vehicleId] = asset.tags.images;
        }
      });
      console.log(this.assetImageByAssetId);
    }, (error) => {
      console.log(error);
    });
  }

  updateImgUrl(assetId: any) {
    console.log('img error event', assetId);
    delete this.assetImageByAssetId[assetId];
  }
  /**
   * Updates package, triggers update for a vehicle
   * @param vehicle vehicle for which update needs to be triggered
   */
  updatePackage(vehicle, throughPopup?) {
    if (throughPopup) {
      const i = this.vehicleList.findIndex(x => x.vehicle_id === vehicle.vehicle_id);
      vehicle = this.vehicleList[i];
    }

    this.isLoading[vehicle.vehicle_id] = true;
    const body: any = {
      package_id: vehicle.package_id.toString(),
      registration_no: vehicle.registration_no,
      vehicle_id: vehicle.vehicle_id,
      vin: vehicle.vin
    };
    this.triggerUpdateServiceForVehicleService.changeUpdateStatus(body).subscribe((response: any) => {
      // this.isLoading[vehicle.vehicle_id] = false;
      if (response.ota_status_update === true) {
        const index = this.vehicleList.findIndex(x => x.vehicle_id === vehicle.vehicle_id);
        // this.isLoading[vehicle.vehicle_id] = true;
        // this.getVehicleUpdateStatusWithoutRecursion(index);
        this.isFirstExpansionPanelOpened = false;
        this.isSecondExpansionPanelOpened = true;
      } else {
        this.isLoading[vehicle.vehicle_id] = false;
        this.snackBarService.openSnackBar('Unknown Error!', 'error');
      }
    },
      (error) => {
        console.log('error', error);
        this.isLoading[vehicle.vehicle_id] = false;
        if (error.status === 400) {
          this.snackBarService.openSnackBar(error.error.detail, 'error');
        } else {
          this.snackBarService.openSnackBar('Unknown Error!', 'error');
        }
      });
  }


  /**
   * Checks update status for each vehicle
   */
  checkUpdateStatus() {
    this.vehicleList.forEach((vehicle, index) => {
      vehicle.package_id = BigInt(vehicle.package_id);
      if (vehicle.update_status !== this.initialStatus) {
        // this.getVehicleUpdateStatus(index);
        this.getVehicleUpdateStatusWithoutRecursion(index);
      }
    });
  }

  getVehicleUpdateStatusWithoutRecursion(index) {
    const vehicle = this.vehicleList[index];
    if (vehicle) {
      this.getVehicleStatusSubscription = this.currentStatusOfUpdateForVehicleService.
      getUpdateStatusByPkgId(vehicle.vehicle_id, vehicle.package_id, 'vehicle_id').subscribe((response: any) => {
        this.isLoading[this.vehicleList[index].vehicle_id] = false;
        this.vehicleList[index].version = response.version;
        this.vehicleList[index].status_history = response.status_history;
        this.vehicleList[index].update_status = response.update_status;
        this.vehicleList[index].ui_message = response.status_history[response.status_history.length - 1].ui_message;

        if (this.infoCardOpen === true && this.vehicleList[this.popupVehicleIndex].update_status === this.initialStatus) {
          this.vehicleupdating = false;
        } else {
          this.vehicleupdating = true;
        }

        response.status_history.forEach(element => {
          if (element.update_status === 'UPDATE_INITIATED') {
            this.updateStartDate[vehicle.vehicle_id] = this.timeZoneService.UTCtoLocalTimeZoneCustomFormatString(element.status_on,
              'dd.MM.yyyy, hh:mm a');
          }
          if (this.successStates.includes(element.update_status) || this.failedStates.includes(element.update_status)) {
            this.updateEndDate[vehicle.vehicle_id] = this.timeZoneService.UTCtoLocalTimeZoneCustomFormatString(element.status_on,
              'dd.MM.yyyy, hh:mm a');
          }
        });
      },
      (error) => {
        console.log(error);
        this.isLoading[this.vehicleList[index].vehicle_id] = false;
      });
    }
  }

  /**
   * Gets vehicle update status
   * @param index index of the vehicle for which update status is needed
   */
  getVehicleUpdateStatus(index) {
    setTimeout(() => {
      const vehicle = this.vehicleList[index];
      if (vehicle) {
        this.getVehicleStatusSubscription = this.currentStatusOfUpdateForVehicleService.
        getUpdateStatusByPkgId(vehicle.vehicle_id, vehicle.package_id, 'vehicle_id').subscribe((response: any) => {
          this.isLoading[this.vehicleList[index].vehicle_id] = false;
          this.vehicleList[index].version = response.version;
          this.vehicleList[index].status_history = response.status_history;
          this.vehicleList[index].update_status = response.update_status;
          this.vehicleList[index].ui_message = response.status_history[response.status_history.length - 1].ui_message;

          if (this.infoCardOpen === true && this.vehicleList[this.popupVehicleIndex].update_status === this.initialStatus) {
            this.vehicleupdating = false;
          } else {
            this.vehicleupdating = true;
          }

          if ((this.intermediateState.includes(response.update_status) || this.failedStates.includes(response.update_status) )
              && this.onCurrentPage) {
            this.getVehicleUpdateStatus(index);
          }
        },
        (error) => {
          console.log(error);
          this.isLoading[this.vehicleList[index].vehicle_id] = false;
        });
      }
    }, this.otaStatusCheckInterval * 1000);
  }

  setVehicleUpdateStatusWebhook() {
    const index = this.vehicleList.findIndex(x => x.vehicle_id === this.signalRService.data.vehicle_id);
    this.isLoading[this.signalRService.data.vehicle_id] = false;
    if (this.vehicleList[index].package_id === BigInt(this.signalRService.data.package_id)) {
      const data = this.signalRService.data;
      console.log('webhook in component', data);
      this.isLoading[this.vehicleList[index].vehicle_id] = false;
      this.vehicleList[index].version = data.version;
      this.vehicleList[index].status_history = data.status_history;
      this.vehicleList[index].update_status = data.update_status;
      this.vehicleList[index].ui_message = data.status_history[data.status_history.length - 1].ui_message;

      data.status_history.forEach(element => {
        if (element.update_status === 'UPDATE_INITIATED') {
          this.updateStartDate[data.vehicle_id] =
          this.timeZoneService.UTCtoLocalTimeZoneOTAFormatStringFromSeconds(element.status_on.seconds);
        }
        if (this.successStates.includes(element.update_status) || this.failedStates.includes(element.update_status)) {
          this.updateEndDate[data.vehicle_id] =
          this.timeZoneService.UTCtoLocalTimeZoneOTAFormatStringFromSeconds(element.status_on.seconds);
        }
      });

      if (this.infoCardOpen === true && this.vehicleList[this.popupVehicleIndex].update_status === this.initialStatus) {
        this.vehicleupdating = false;
      } else {
        this.vehicleupdating = true;
      }

      if (this.vehicleList[this.popupVehicleIndex] &&
         (this.successStates.includes(this.vehicleList[this.popupVehicleIndex].update_status))) {
        this.updateVersions(index);
      }

    }
  }

  updateVersions(index) {
    this.packageUpdateListServiceForVehicleService.
    getUpdatePkgByPkgId(this.vehicleList[index].vehicle_id, this.vehicleList[index].package_id, 'vehicle_id')
    .subscribe((response: any) => {
      if (response) {
        if (response.last_package) {
          this.vehicleList[index].current_version = response.last_package.version;
        }
        if (response.update_package) {
          this.vehicleList[index].available_version = response.update_package.version;
        }

        if (this.infoCardOpen === true && this.popupVehicleIndex === index) {
          if (response.last_package) {
            const time = response.last_package.status_on.toString().split('T');
            response.last_package.status_on = time[0] + ' ' + time[1].substring(0, time[1].length - 1);
          } else {
            response.last_package = {status_on: ''};
          }
          this.infocardVehicle = response;
          this.infocardVehicle.isActive = this.vehicleList[index].isActive;

        }
      }
    });
  }

  /**
   * Updates info and opens info card
   * @param vehicle vehicle for which info needed to be updated
   */
  updateInfo(vehicle) {
    this.packageUpdateListServiceForVehicleService.getUpdatePkgByPkgId(vehicle.vehicle_id, vehicle.package_id,'vehicle_id')
    .subscribe((response: any) => {
      if (response) {
        if (response.last_package) {
          const time = response.last_package.status_on.toString().split('T');
          response.last_package.status_on = time[0] + ' ' + time[1].substring(0, time[1].length - 1);
        } else {
          response.last_package = {status_on: ''};
        }
        this.infocardVehicle = response;

        if (vehicle.update_status === this.initialStatus) {
          this.vehicleupdating = false;
        } else {
          this.vehicleupdating = true;
        }
        const index = this.vehicleList.findIndex(x => x.vehicle_id === vehicle.vehicle_id);
        this.popupVehicleIndex = index;
        this.infocardVehicle.isActive = this.vehicleList[index].isActive;

        if (this.vehicleupdating === true) {
          this.isFirstExpansionPanelOpened = false;
          this.isSecondExpansionPanelOpened = true;
        } else {
          this.isFirstExpansionPanelOpened = true;
        }
        this.infoCardOpen = true;
      } else {
        this.snackBarService.openSnackBar('No Data Available!', 'error');
      }

    },
    (error) => {
      console.log('error', error);
      this.snackBarService.openSnackBar('Unknown Error!', 'error');
    });
  }


  /**
   * Navigates to maps
   * @param vehicle for this vehicle
   */
  navigateToMaps(vehicle) {
    if (vehicle.registration_no !== null) {
      const vehicleIds = [vehicle.vehicle_id.toString()];
      const regNos = [vehicle.registration_no.toString()];
      const vinNos = [vehicle.vin.toString()];
      const isActive = [vehicle.isActive];

      // this.router.navigate(['screens/ota-updates/vehicle-tracking'], { queryParams: { vehicleIds, regNos, vinNos, isActive } });
      this.router.navigate(['screens/ota-updates/vehicle-tracking'], { state: {data : { vehicleIds, regNos, vinNos, isActive } }});
    } else {
      this.snackBarService.openSnackBar('Vehicle Registration Number not available', 'error');
    }
  }

  navigateToVehicleProfile(vehicleId) {
    this.router.navigate(['screens/ota-updates/vehicle-profile/'], { queryParams: { vehicleId } });
  }

  /**
   * Closes popup
   */
  closePopup() {
    this.infoCardOpen = false;
  }


  /**
   * Pages event
   * @param event event from pager component
   */
  pageEvent(event) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.getVehiclesWithUpdatesAvailable();
    this.totalPages = event.length / event.pageSize;
    this.currentPage = event.pageIndex + 1;
  }

  getVehicleStatesCount() {
    this.getVehicleStatesCountFromApi();
    const vehicleStatesCount = this.cryptoService.decryptData(localStorage.getItem('vehicleStatesCount'));
    if (vehicleStatesCount) {
      this.allVehiclesCount = vehicleStatesCount.allVehicleCount;
      this.activeVehiclesCount = vehicleStatesCount.activeCount;
      this.inactiveVehiclesCount = vehicleStatesCount.inactiveCount;
      this.offlineVehiclesCount = vehicleStatesCount.offlineCount;
    }
  }

  getVehicleStatesCountFromApi() {
    this.assetSummaryResourceService.getAssetSummaryUsingGET().subscribe((data) => {
      this.assetInfoData = data;
      this.setActiveStatusForAllVehicles();
      this.allVehiclesCount = data.length;
      this.offlineVehiclesCount = data.filter(item => item.offline === true).length;
      this.activeVehiclesCount = data.filter(item => item.vehicleInfo.isActive === true).length;
      this.inactiveVehiclesCount = data.filter(item => item.vehicleInfo.isActive === false).length;
    });
  }

  setActiveStatusForAllVehicles() {
    this.vehicleList.forEach((vehicle) => {
      if (this.assetInfoData) {
        const tempData = this.assetInfoData.filter(item => item.assetId === vehicle.vehicle_id);
        if (tempData[0]) {
          vehicle.isActive = tempData[0].vehicleInfo.isActive;
        } else {
          vehicle.isActive = true;
        }
      } else {
        vehicle.isActive = true;
      }

    });
  }

  toggleFirstExpansionPanel(event: boolean) {
    if (event === true) {
      this.isFirstExpansionPanelOpened = true;
      this.isSecondExpansionPanelOpened = false;
    } else {
      this.isFirstExpansionPanelOpened = false;
    }
  }

  toggleSecondExpansionPanel(event: boolean) {
    if (event === true) {
      this.isSecondExpansionPanelOpened = true;
      this.isFirstExpansionPanelOpened = false;
    } else {
      this.isSecondExpansionPanelOpened = false;
    }
  }

  ngOnDestroy() {
    this.onCurrentPage = false;
    if (this.getVehicleStatusSubscription) {
      this.getVehicleStatusSubscription.unsubscribe();
    }
    if (this.assetImageSubscription) {
      this.assetImageSubscription.unsubscribe();
    }
    this.signalRService.stopConnection();
  }

}
