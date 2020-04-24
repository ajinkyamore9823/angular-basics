import { Component, OnInit, OnDestroy } from '@angular/core';
import { DataTableConfigService, ErrorHandlingService, ErrorTypeMessages } from 'common-lib';
import { Router, ActivatedRoute } from '@angular/router';
import { VehicleResourceService, TblVehicle } from 'api-lib';
import { AuthenticationService } from 'authentication-lib';
import { Subscription } from 'rxjs';

@Component({
  selector: 'lib-vehicle-list',
  templateUrl: './vehicle-list.component.html',
  styleUrls: ['./vehicle-list.component.scss']
})
export class VehicleListComponent implements OnInit, OnDestroy {

  /**
   * Local variables of vehicle list component
   */
  vehicles: TblVehicle[];
  totalVehiclesCount = 0;
  isLoading = false;
  fleetOperatorId: any;
  vehicleListSubscription: Subscription;
  pageSize = 8;
  isFirstAjaxCall = true;
  noVehiclesError = {
    errorType: ErrorTypeMessages.NO_VEHICLES_TITLE, errorMessage1: ErrorTypeMessages.NO_VEHICLES_DESCRIPTION,
    errorMessage2: ErrorTypeMessages.NO_VEHICLES_DESCRIPTION_1
  };
  noVehiclesAvailable = false;

  constructor(public dataTableService: DataTableConfigService,
              private errorHandlingService: ErrorHandlingService,
              private vehicleResourceService: VehicleResourceService,
              private authenticationService: AuthenticationService,
              private router: Router,
              private route: ActivatedRoute) { }

  ngOnInit() {
  }

  ngOnDestroy() {
    if (this.vehicleListSubscription) {
      this.vehicleListSubscription.unsubscribe();
    }
  }

  /**
   * Creates datatable column
   * @returns datatable column
   */
  createDatatableColumn(): any {
    const columns: any = [
      {
        title: 'Vehicle No. ',
        responsivePriority: 1,
        data: 'registrationNo',
        render: (registrationNo) => {
          return this.dataTableService.dtToEllipsis(registrationNo, 20);
        }
      }, {
        title: 'Make ',
        data: 'make'
      }, {
        title: 'Model ',
        data: 'model'
      }, {
        title: 'Year ',
        data: 'year'
      }, {
        title: 'Capacity ',
        data: 'capacity'
      }, {
        title: 'Status ',
        data: 'isActive',
        render: (isActive) => {
          if (isActive) {
            return '<span class="dot-active"></span> ' + 'Active';
          } else {
            return '<span class="dot-inactive"></span> ' + 'Inactive';
          }
        }
      }, {
        title: 'Action ',
        orderable: false,
        responsivePriority: 2,
        render: () => {
          return '<a class="button-on-table actionEdit" ><img src="assets/img/icon/edit_icon_hover.svg" alt="Edit"></a>';
        }
      }
    ];
    return columns;
  }

  /**
   * Datas table ajax call func
   * @param dataTablesParameters dataTableParameters
   * @param callback data callback
   */
  dataTableAjaxCallFunc(dataTablesParameters, callback: (data: any) => void, page) {
    this.isLoading = true;
    this.vehicleListSubscription = this.vehicleResourceService.getAllVehiclesUsingGET(page, this.pageSize, ['asc'], 'body')
      .subscribe((responseData) => {
        if (responseData && (responseData.length > 0)) {
          this.vehicles = responseData;
          this.totalVehiclesCount = responseData.length;
        } else {
          this.vehicles = [];
          this.totalVehiclesCount = 0;
          this.noVehiclesAvailable = true;
        }
        callback({
          recordsTotal: this.totalVehiclesCount,
          recordsFiltered: this.totalVehiclesCount,
          data: this.vehicles
        });
        this.isLoading = false;
        this.isFirstAjaxCall = false;
      }, (error) => {
        this.vehicles = [];
        this.errorHandlingService.errorHandling(error.status, '', error.error ? error.error.message : null);
        this.isLoading = false;
        callback({
          recordsTotal: this.totalVehiclesCount,
          recordsFiltered: this.totalVehiclesCount,
          data: []
        });
        this.isFirstAjaxCall = false;
      });

  }

  /**
   * Datas table row call back func
   * @param row current row
   * @param vehicles current vehicles
   * @param index current index
   * @returns  row
   */
  dataTableRowCallBackFunc(row: Node, vehicles: any, index: number, page) {
    // action for edit button click
    // $('.actionEdit', row).off();
    $('.actionEdit', row).on('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.router.navigate(['screens/vehiclemanagement/update'],
        {
          queryParams: {
            vehicleId: vehicles.vehicleId,
            page
          }
        });
    });
    return row;
  }
}
