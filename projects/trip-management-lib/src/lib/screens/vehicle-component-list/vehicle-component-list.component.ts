import { Component, OnInit } from '@angular/core';
import { DownloadPopupComponent } from '../../components/download-popup/download-popup.component';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { VehicleResourceService } from 'api-lib';
import { Subscription } from 'rxjs';
import { ErrorHandlingService, IntercomService, PaginationComponent, TOASTER_TYPES } from 'common-lib';
import { TranslateService } from '@ngx-translate/core';
import { ColumnMode,SelectionType } from '@swimlane/ngx-datatable';


@Component({
  selector: 'lib-vehicle-component-list',
  templateUrl: './vehicle-component-list.component.html',
  styleUrls: ['./vehicle-component-list.component.scss']
})
export class VehicleComponentListComponent implements OnInit {

  ColumnMode = ColumnMode;
  ALPHABETICAL_ORDER_A_TO_Z = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.VEHICLE_COMPONENT_LIST.ALPHABETICAL_ORDER_A_TO_Z';
  ALPHABETICAL_ORDER_Z_TO_A = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.VEHICLE_COMPONENT_LIST.ALPHABETICAL_ORDER_Z_TO_A';
  RUL_LOW = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.VEHICLE_COMPONENT_LIST.RUL_LOW';
  RUL_HIGH = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.VEHICLE_COMPONENT_LIST.RUL_HIGH';
  VERSION_LOW = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.VEHICLE_COMPONENT_LIST.VERSION_LOW';
  VERSION_HIGH = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.VEHICLE_COMPONENT_LIST.VERSION_HIGH';
  SelectionType = SelectionType;
  
  constructor(
    private dialog: MatDialog,
    private router: Router,
    public vehicleResourceService: VehicleResourceService,
    private intercom: IntercomService,
    private activatedRoute: ActivatedRoute,
    private translateService: TranslateService,
    public errorHandlingService: ErrorHandlingService
  ) { }

  mainContentOptions = {
    tabs: ['ROUTE_MANAGEMENT.VEHICLE_MONITORING.VEHICLE_COMPONENT_LIST.COMPONENTS_STATUS'],
  };
  sortFilterArray = [this.RUL_LOW, this.RUL_HIGH, this.ALPHABETICAL_ORDER_A_TO_Z,this.ALPHABETICAL_ORDER_Z_TO_A];
  activeSortBy: string | null = null;
  selectedSortType: string;
  isResetActiveForActive = false;
  vin: string | null = null;
  components = [];

  filteredComponents = [];
  content = [];
  activeFilterStatus: string | null = null;

  selectedCustomerSubscription: Subscription;
  selectedCustomerId;
  selectedVehicleId;
  fleetId;
  searchTextVin;
  criticalComponentsCount;
  goodComponentsCount;
  badComponentsCount;
  okComponentsCount;
  initCounts = false;
  dropdown: string[] = ['Miles', 'Days'];
  selectedFilterType: string | null = null;
  searchQuery: string = '';
  serviceManualRange: any = ['15K', '50K', '15K', '50K', '50K', '300D', '127K'];
  miles: any = ['7k/9.2k', '7k/10k', '120K/80k', '50K', '50K', '120k', '127K'];
  days: any = ['14/18', '13/20', '64/50', '44', '14', '132', '200'];
  remaingLifePercentage: any = [40, -60, 30, -40, -80, 70, 45];
  totalData = 0;
   // pagination
   CURR_PAGE = 1;
   PAGES = 0;
   selectedPageSize = 10;
   pageSizeOptions = [
     { value: "5" },
     { value: "10" },
     { value: "15" },
     { value: "20" },
     { value: "25" },
   ];
   paginatedComponents: any[] = [];
   modelName: '';
   userPreDistance = '';

  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }

  ngOnInit(): void {
    this.activatedRoute.queryParamMap.subscribe((params: any) => {
      this.selectedVehicleId = params.get('vehicleId');
      this.modelName = params.get('model');
      this.fleetId = params.get('fleetId');
      this.searchTextVin = params.get('searchVin');
      this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
        if (data && data?.customerId) {
          this.selectedCustomerId = data.customerId
          this.fetchComponentData(this.selectedVehicleId);
        }
      });
    });
  }

  fetchComponentData(vehicleId) {
    this.vehicleResourceService.getVehicleComponentsByVehicleIdUsingGET(
      this.selectedCustomerId,
      vehicleId,
      undefined, //limit
      this.selectedSortType ? this.selectedSortType : undefined,
      this.activeFilterStatus ? this.activeFilterStatus : undefined,
    ).subscribe((resp: any) => {
      // this.filteredComponents = resp.componentDetailsDTO;
      this.userPreDistance = resp.userPrefUnitDistance;
      this.filteredComponents = resp.componentDetailsDTO.map(component => ({
        ...component,
        progressBarData: {
          remainingLifePercentage: this.getRandomRemainingLifepercentage(),
          status: component.status
        },
        serviceManualRange: this.getRandomServiceManualRange(),
        miles: this.getRandomServiceMiles(),
        days: this.getRandomServiceDays()
      }));
      this.createPagination();
      this.vin = this.filteredComponents[0].vin;
      if (!this.initCounts) {
        this.criticalComponentsCount = resp.criticalComponentsCount;
        this.goodComponentsCount = resp.goodComponentsCount;
        this.badComponentsCount = resp.badComponentsCount;
        this.okComponentsCount = resp.okComponentsCount;
        this.initCounts = true;
      }
    });
  }

  getRandomServiceManualRange(): string {
    const randomIndex = Math.floor(Math.random() * this.serviceManualRange.length);
    return this.serviceManualRange[randomIndex];
  }

  getRandomRemainingLifepercentage(): string {
    const randomIndex = Math.floor(Math.random() * this.remaingLifePercentage.length);
    return this.remaingLifePercentage[randomIndex];
  }

  getRandomServiceMiles(): string {
    const randomIndex = Math.floor(Math.random() * this.miles.length);
    return this.miles[randomIndex];
  }

  getRandomServiceDays(): string {
    const randomIndex = Math.floor(Math.random() * this.days.length);
    return this.days[randomIndex];
  }

  createPagination() {
    if (this.filteredComponents.length) {
      this.paginatedComponents = PaginationComponent.processPages(this.filteredComponents, this.PAGES, this.selectedPageSize);
      this.PAGES = this.paginatedComponents.length;
    } else {
      this.paginatedComponents = [[]];
      this.PAGES = this.paginatedComponents.length;
      this.CURR_PAGE = 1;
    }
  }

  afterSelectingPageSize(event) {
    this.selectedPageSize = event.value;
    this.CURR_PAGE = 1;
    this.fetchComponentData(this.selectedVehicleId);
  }

  afterPageSelected(page: any) {
    this.CURR_PAGE = page;
  }

  filterClickHandle(item: string): void {
    this.activeSortBy = item;
    if (this.activeSortBy === this.ALPHABETICAL_ORDER_A_TO_Z) {
      this.selectedSortType = 'alphabetical';
    } else if (this.activeSortBy === this.RUL_LOW) {
      this.selectedSortType = 'rulLowToHigh';
    } else if (this.activeSortBy === this.RUL_HIGH) {
      this.selectedSortType = 'rulHighToLow';
    } else if (this.activeSortBy === this.VERSION_LOW) {
      this.selectedSortType = 'versionLowToHigh';
    } else if (this.activeSortBy === this.VERSION_HIGH) {
      this.selectedSortType = 'versionHighToLow';
    } else if (this.activeSortBy === this.ALPHABETICAL_ORDER_Z_TO_A) {
      this.selectedSortType = 'alphabeticalDesc';
    }
    this.fetchComponentData(this.selectedVehicleId);
  }

  filterByStatus(status: string): void {
    this.CURR_PAGE = 1;
    if (this.activeFilterStatus === status) {
      this.activeFilterStatus = null;
      this.fetchComponentData(this.selectedVehicleId);
    } else {
      this.activeFilterStatus = status;
      this.fetchComponentData(this.selectedVehicleId);
    }
  }

  onDownloadClick(format: string) {
    const vinId = this.vin;
    const fileFormat = format;
    const translatedDescription = this.translateService.instant(
      'ROUTE_MANAGEMENT.VEHICLE_MONITORING.VEHICLE_COMPONENT_LIST.DOWNLOAD_CONFIRM_MSG',
      { vinId, fileFormat }, 
    );
    const dialogRef = this.dialog.open(DownloadPopupComponent, {
      data: {
        action: 'compList',
        msg: translatedDescription,
        vinId: this.vin,
        format: format  
      },
      backdropClass: "blur-background"
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.vehicleResourceService.downloadVehicleComponentsUsingGET(
          this.selectedCustomerId,  
          undefined,               // vehicleBrand
          this.fleetId?.length ? parseInt(this.fleetId) : undefined,
          format, 
          undefined,               // fuelType
          undefined,               // search
          this.selectedSortType ? this.selectedSortType : undefined,  //sort
          this.activeFilterStatus ? this.activeFilterStatus : undefined,  // status Filter
          this.selectedVehicleId,  // vehicleId
          undefined               // vehicleType
        ).subscribe((resp: any) => {
          if (resp) {
            let fileformat = this.getExtension(format)
            const downloadLink = document.createElement('a');
            downloadLink.href = URL.createObjectURL(resp);
            downloadLink.download = `${this.vin}.${fileformat}`;
            downloadLink.click();
            this.intercom.showToaster(
              this.translateService.instant('COMMON.SUCCESS'),
              this.translateService.instant('ROUTE_MANAGEMENT.VEHICLE_MONITORING.VEHICLE_COMPONENT_LIST.DOWNLOAD_SUCCESS_MSG',{ vinId, fileFormat: fileFormat.toLowerCase() }),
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

  getExtension(format) {
    if (format === 'XLS') {
      return 'xlsx'
    }
    else if (format === 'CSV') {
      return 'csv'
    }
    else {
      return 'pdf'
    }
  }

  onBackClick() {
    if (this.searchTextVin && this.fleetId?.length) {
      this.router.navigate([`/screens/vehicle-mgmt/vehicle-monitoring/${this.searchTextVin}/${this.fleetId}`]);
    } else if (this.fleetId?.length) {
      this.router.navigate([`/screens/vehicle-mgmt/vehicle-monitoring/fleet/${this.fleetId}`]);
    } else {
      this.router.navigate(['screens/vehicle-mgmt/vehicle-monitoring']);
    }
  }

  onComponentClick(component) {
    let selectedRulComponent = component.selected[0];

    console.log('selectedRulComponent',selectedRulComponent);

    // check componentName then only redirect to the next page
    if (selectedRulComponent.componentName == 'Tire' || selectedRulComponent.componentName == 'Engine Oil Gasoline' ||
      selectedRulComponent.componentName == 'Lithium Ion Battery' || selectedRulComponent.componentName == 'Engine Oil Diesel') {

      this.router.navigate([`/screens/vehicle-mgmt/vehicle-monitoring-data/comp-list/rul-graph-data`], {
        queryParams: {
          vehicleId: this.selectedVehicleId,
          model: this.modelName,
          fleetId: this.fleetId,
          searchVin: this.searchTextVin,
          selectedRulComponent: selectedRulComponent.componentName,
          vin: this.vin,
          RUL: selectedRulComponent.remainingKilometers,
          remainingLifePercentage: selectedRulComponent.remainingLifePercentage
        }
      });
    } 
  }

  onFilterChange(selectedValue: string) {
    this.selectedFilterType = selectedValue;
    this.searchQuery = '';
    this.totalData = this.filteredComponents.length;
    this.PAGES = Math.ceil(this.filteredComponents.length / this.selectedPageSize);
    this.CURR_PAGE = 1;
    this.paginatedComponents = PaginationComponent.processPages(this.filteredComponents, this.CURR_PAGE, this.selectedPageSize);
  }

  applySearch() {
    if (this.searchQuery.trim() === '') {
      this.content = this.filteredComponents;
    } else {
      const searchTerm = this.searchQuery.toLowerCase();
      if(this.selectedFilterType === 'Miles') {
        this.content = this.filteredComponents.filter(item =>
          item.miles.toLowerCase().includes(searchTerm)
        );
      } else {
        this.content = this.filteredComponents.filter(item =>
          item.days.toLowerCase().includes(searchTerm)
        );
      }

    }
    this.totalData = this.content.length;
    this.PAGES = Math.ceil(this.content.length / this.selectedPageSize);
    this.CURR_PAGE = 1;
    this.paginatedComponents = PaginationComponent.processPages(this.content, this.CURR_PAGE, this.selectedPageSize);
  }

  getBarWidth(value: number): number {
    const middlePosition = 236 / 2;
    const newPosition = middlePosition + (value / 100) * (236 / 2);

    if (value > 0) {
        return Math.abs(newPosition - middlePosition) + 10;
    }
    else {
        return Math.abs(newPosition - middlePosition) - 10;
    }
}

  getBarLeft(value: number): number {
    const middlePosition = 236 / 2;
    return value < 0 ? middlePosition + (value / 100) * (236 / 2) : middlePosition;
}

  getBarColor(value: number): string {
    const percentage = Math.abs(value) / 100;

    if (value < 0) {
      return 'hsl(0 100% 50%)';
      // return `hsl(0, 100%, ${80 - percentage * 50}%)`;
    } else {
      // return `hsl(120, 100%, ${80 - percentage * 50}%)`;
      return `hsl(68, 68%, 52%)`;
    }
  }

  calculatePosition(value: number): number {
    const containerWidth = 236;
    const middlePosition = containerWidth / 2;
    const maxMovement = containerWidth / 2 - 10;

    let newPosition = middlePosition + (value / 100) * maxMovement;

    if(value < 0) {
      return Math.max(0, Math.min(containerWidth - 20, newPosition - 10));
    } else {
      return Math.max(0, Math.min(containerWidth - 20, newPosition));
    }
  }
}
