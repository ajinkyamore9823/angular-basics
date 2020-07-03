import { Component, OnInit, OnDestroy } from '@angular/core';
import { VehiclesUpdateDataService, TriggerUpdateServiceForVehicleService, StatusUpdateDTO, CurrentStatusOfUpdateForVehicleService, CheckPackageUpdateServiceForVehicleService } from 'api-lib';
import { SnackBarService, CryptoServiceService } from 'common-lib';
import { Router } from '@angular/router';
import { PageEvent } from '@angular/material';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-vehicle-ota-list',
  templateUrl: './vehicle-ota-list.component.html',
  styleUrls: ['./vehicle-ota-list.component.scss']
})
export class VehicleOtaListComponent implements OnInit, OnDestroy {
  public vehicle: any;
  public popupVehicleIndex: number;
  public vehicleList: any;
  infoCardOpen = false;
  panelOpenState;
  public isLoading = [];
  public initialStatus = 'UPDATE_AVAILABLE';
  public intermediateState = [
    'UPDATE_INITIATED',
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
    'Update Successful'
  ];
  public failedStates = [
    'Update Failed',
    'Update Cancelled',
    'User Cancelled Download',
    'User Cancelled Update'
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

  constructor(
    public router: Router,
    private snackBarService: SnackBarService,
    private vehiclesUpdateDataService: VehiclesUpdateDataService,
    private triggerUpdateServiceForVehicleService: TriggerUpdateServiceForVehicleService,
    private currentStatusOfUpdateForVehicleService: CurrentStatusOfUpdateForVehicleService,
    private checkPackageUpdateServiceForVehicleService: CheckPackageUpdateServiceForVehicleService,
    private cryptoService: CryptoServiceService
  ) {
    this.otaStatusCheckInterval = cryptoService.decryptData(localStorage.getItem('config')).otaStatusCheckInterval;
   }

  ngOnInit() {
    this.getVehiclesWithUpdatesAvailable();
  }


  /**
   * Get list of Vehicles for which Updates are Available
   */
  getVehiclesWithUpdatesAvailable() {
    this.vehiclesUpdateDataService.getAllVehicleUpdatesWithFilter1(this.pageIndex, null, this.pageSize, ['asc'], 'response')
      .subscribe((response) => {
      console.log('response headers', response.headers.get('X-Total-Count'));
      this.length = Number(response.headers.get('X-Total-Count'));
      console.log('response body', response.body);
      this.vehicleList = response.body;
      this.checkUpdateStatus();
    },
      (error) => {
        console.log('error', error);
      });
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
      package_id: vehicle.package_id,
      registration_no: vehicle.registration_no,
      vehicle_id: vehicle.vehicle_id,
      vin: vehicle.vin
    };
    this.triggerUpdateServiceForVehicleService.changeUpdateStatus(body).subscribe((response: any) => {
      this.isLoading[vehicle.vehicle_id] = false;
      if (response.ota_status_update === true) {
        const index = this.vehicleList.findIndex(x => x.vehicle_id === vehicle.vehicle_id);
        this.isLoading[vehicle.vehicle_id] = true;
        this.getVehicleUpdateStatus(index);
      } else {
        this.snackBarService.openSnackBar('Unknown Error!', 'error');
      }
    },
      (error) => {
        console.log('error', error);
        this.isLoading[vehicle.vehicle_id] = false;
        this.snackBarService.openSnackBar('Unknown Error!', 'error');
      });
  }


  /**
   * Checks update status for each vehicle
   */
  checkUpdateStatus() {
    this.vehicleList.forEach((vehicle, index) => {
      if (vehicle.update_status !== this.initialStatus) {
        this.getVehicleUpdateStatus(index);
      }
    });
  }


  /**
   * Gets vehicle update status
   * @param index index of the vehicle for which update status is needed
   */
  getVehicleUpdateStatus(index) {
    setTimeout(() => {
      const vehicle = this.vehicleList[index];
      if (vehicle) {
        this.getVehicleStatusSubscription = this.currentStatusOfUpdateForVehicleService.getUpdateStatus(vehicle.vehicle_id, 'vehicle_id')
        .subscribe((response: any) => {
          this.isLoading[this.vehicleList[index].vehicle_id] = false;
          this.vehicleList[index].version = response.version;
          this.vehicleList[index].status_history = response.status_history;
          this.vehicleList[index].update_status = response.update_status;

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


  /**
   * Updates info
   * @param vehicle vehicle for which info needed to be updated
   */
  updateInfo(vehicle) {
    console.log('history', this.vehicleList[this.popupVehicleIndex]);
    this.checkPackageUpdateServiceForVehicleService.getAllUpdatePkg(vehicle.vehicle_id, 'vehicle_id').subscribe((response: any) => {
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
      const vehicleIds = JSON.stringify([vehicle.vehicle_id.toString()]);
      const regNos = JSON.stringify([vehicle.registration_no.toString()]);
      const vinNos = JSON.stringify([vehicle.vin.toString()]);
      this.router.navigate(['screens/ota-updates/vehicle-tracking'], { queryParams: { vehicleIds, regNos, vinNos } });
    } else {
      this.snackBarService.openSnackBar('Vehicle Registration Number not available', 'error');
    }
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

  ngOnDestroy() {
    this.onCurrentPage = false;
    if (this.getVehicleStatusSubscription) {
      this.getVehicleStatusSubscription.unsubscribe();
    }
  }

}
