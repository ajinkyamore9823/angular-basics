import { Component, OnInit } from '@angular/core';
import { DownloadPopupComponent } from '../../components/download-popup/download-popup.component';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { VehicleComponentStatusDTO, VehicleResourceService } from 'api-lib';
import { Subscription } from 'rxjs';
import { IntercomService, TOASTER_TYPES } from 'common-lib';
import { TranslateService } from '@ngx-translate/core';


@Component({
  selector: 'lib-vehicle-component-list',
  templateUrl: './vehicle-component-list.component.html',
  styleUrls: ['./vehicle-component-list.component.scss']
})
export class VehicleComponentListComponent implements OnInit {

  ALPHABETICAL_ORDER = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.VEHICLE_COMPONENT_LIST.ALPHABETICAL_ORDER';
  RUL_LOW = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.VEHICLE_COMPONENT_LIST.RUL_LOW';
  RUL_HIGH = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.VEHICLE_COMPONENT_LIST.RUL_HIGH';
  VERSION_LOW = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.VEHICLE_COMPONENT_LIST.VERSION_LOW';
  VERSION_HIGH = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.VEHICLE_COMPONENT_LIST.VERSION_HIGH';

  constructor(
    private dialog: MatDialog,
    private router: Router,
    public vehicleResourceService: VehicleResourceService,
    private intercom: IntercomService,
    private activatedRoute: ActivatedRoute,
    private translateService: TranslateService
  ) { }

  mainContentOptions = {
    tabs: ['ROUTE_MANAGEMENT.VEHICLE_MONITORING.VEHICLE_COMPONENT_LIST.COMPONENTS_LIST'],
  };
  sortFilterArray = [this.ALPHABETICAL_ORDER, this.RUL_LOW, this.RUL_HIGH, this.VERSION_LOW, this.VERSION_HIGH];
  activeSortBy: string | null = null;
  isResetActiveForActive = false;
  vin: string | null = null;
  components = [];

  filteredComponents = [];
  activeFilterStatus: string | null = null;

  selectedCustomerSubscription: Subscription;
  selectedCustomerId;
  selectedVehicleId;
  fleetId;
  searchTextVin;

  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }

  ngOnInit(): void {
   this.activatedRoute.queryParamMap.subscribe((params: any) => {
    this.selectedVehicleId = params.get('vehicleId');
    this.fleetId = params.get('fleetId');
    this.searchTextVin = params.get('searchVin');
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      if(data && data?.customerId){
      this.selectedCustomerId = data.customerId
      this.fetchComponentData(this.selectedVehicleId);
      }
    }); 
  });
   
  }

  // fetchComponentData() {
  //   let vehicleId = this.selectedVehicle.vehicleId;
  //   this.vehicleResourceService.getVehicleComponentsByVehicleIdUsingGET(this.selectedCustomerId, 8, undefined, undefined, undefined)
  //     .subscribe(
  //       (response: VehicleComponentStatusDTO) => {
  //         this.components = response.componentDetailsDTO || [];
  //         this.filteredComponents = [...this.components];
  //         if (this.components.length > 0) {
  //           this.vin = this.components[0].vin;
  //         }
  //       },
  //       (error) => {
  //         console.error('Error fetching vehicle components:', error);
  //       }
  //     );
  // }


  fetchComponentData(vehicleId) {
    this.vehicleResourceService.getVehicleComponentsByVehicleIdUsingGET(this.selectedCustomerId, vehicleId)
      .subscribe(
        (response: VehicleComponentStatusDTO) => {
          const vehicleComponentResponse = {
            components: response.componentDetailsDTO ? response.componentDetailsDTO.map(component => ({
              name: component.componentName || '',
              status: component.status || 'Unknown',
              remainingLife: component.remainingLifePercentage || 0,
              remainingMiles: component.remainingMiles || 0,
              version: component.version || 0,
              vin: component.vin || ''
            })) : []
          };

          this.components = vehicleComponentResponse.components;
          this.filteredComponents = [...this.components];

          if (this.components.length > 0) {
            this.vin = this.components[0].vin;
          }
        },
        (error) => {
          console.error('Error fetching vehicle components:', error);
          this.components = [];
          this.filteredComponents = [];
        }
      );
  }


  sortData() {
    let arrayToSort = this.filteredComponents;

    switch (this.activeSortBy) {
      case this.ALPHABETICAL_ORDER:
        arrayToSort.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case this.RUL_LOW:
        arrayToSort.sort((a, b) => a.remainingLife - b.remainingLife);
        break;
      case this.RUL_HIGH:
        arrayToSort.sort((a, b) => b.remainingLife - a.remainingLife);
        break;
      case this.VERSION_LOW:
        arrayToSort.sort((a, b) => a.version.localeCompare(b.version));
        break;
      case this.VERSION_HIGH:
        arrayToSort.sort((a, b) => b.version.localeCompare(a.version));
        break;
      default:
        arrayToSort.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    this.filteredComponents = arrayToSort;
  }

  filterClickHandle(item: string): void {
    this.activeSortBy = item;
    this.sortData();
    this.isResetActiveForActive = true;
  }

  resetFilter(type: string): void {
    if (type === 'active') {
      this.activeSortBy = null;
      this.isResetActiveForActive = false;
      this.filteredComponents = [...this.components];
      this.activeFilterStatus = null;
    } else if (type === 'status') {
      this.activeFilterStatus = null;
      this.filteredComponents = [...this.components];
      this.sortData();
    }
  }

  filterByStatus(status: string): void {
    if (this.activeFilterStatus === status) {
      this.resetFilter('status');
    } else {
      this.activeFilterStatus = status;
      this.filteredComponents = this.components.filter(component => component.status.toLowerCase() === status.toLowerCase());
      this.sortData();
    }
  }

  onDownloadClick() {
    const dialogRef = this.dialog.open(DownloadPopupComponent, {
      data: {
        action: 'compList',
        msg: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.VEHICLE_COMPONENT_LIST.YOU_ARE_ABOUT',
        vinId: this.vin
      },
      backdropClass: "blur-background"
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.vehicleResourceService.downloadVehicleComponentsInExcelUsingGET(
          this.selectedCustomerId,
          undefined,               // vehicleBrand
          this.fleetId?.length ? parseInt(this.fleetId) : undefined,
          undefined,               // fuelType
          undefined,               // search
          this.selectedVehicleId,  // vehicleId
        ).subscribe((resp: any) => {
          if (resp) {
            const downloadLink = document.createElement('a');
            downloadLink.href = URL.createObjectURL(resp);
            downloadLink.download = `Component RUL List of VehicleId ${this.selectedVehicleId}.xlsx`;
            downloadLink.click();
            this.intercom.showToaster(
              this.translateService.instant('COMMON.SUCCESS'),
              this.translateService.instant('ROUTE_MANAGEMENT.VEHICLE_MONITORING.DASHBOARD.DOWNLOADED_SUCCESSFULLY'),
              TOASTER_TYPES.SUCCESS
            );
          }
        }, (err: any) => {
          if (err.status === 404 && err.error instanceof Blob) {
            // Convert the Blob to text and then parse it as JSON
            err.error.text().then((text: string) => {
              const errorJson = JSON.parse(text);
              const errorDetail = errorJson?.detail || 'undefined';
              const title = this.translateService.instant('COMMON.ERROR_TITLE');
              const desc = this.translateService.instant(errorDetail);
              this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
            });
          }
        });
      }
    });
  }

  onBackClick() {
    if (this.searchTextVin && this.fleetId?.length) {
      this.router.navigate([`/screens/trip-mgmt/vehicle-monitoring/${this.searchTextVin}/${this.fleetId}`]);
    } else if (this.fleetId?.length) {
      this.router.navigate([`/screens/trip-mgmt/vehicle-monitoring/fleet/${this.fleetId}`]);
    } else {
      this.router.navigate(['screens/trip-mgmt/vehicle-monitoring']);
    }
  }
}
