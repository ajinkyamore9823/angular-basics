import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { IntercomService, PaginationComponent, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { Subscription } from 'rxjs';
import * as utils from './../../utility'
import { EpsDataService } from '../../service/eps-data.service';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'lib-eps-data-management',
  templateUrl: './eps-data-management.component.html',
  styleUrls: ['./eps-data-management.component.scss']
})
export class EpsDataManagementComponent implements OnInit {

  PLEASE_WAIT = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.PLEASE_WAIT';
  VEHICLE_DELETION_PROGRESS = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.VEHICLE_DELETION_PROGRESS';
  SUCCESS = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.SUCCESS';
  VEHICLE_DELETED_SUCCESS = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.VEHICLE_DELETED_SUCCESS';
  VEHICLE_DELETION_FAILED = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.VEHICLE_DELETION_FAILED';
  VEHICLE_DELETION_FAILED_DUE = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.VEHICLE_DELETION_FAILED_DUE';
  ACCESS_DENIED = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.ACCESS_DENIED';
  NOT_HAVE_PERMISSION = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.NOT_HAVE_PERMISSION';

  searchSelectedModel: any;
  rows = [];
  rows1 = [];
  ColumnMode = ColumnMode;
  @ViewChild('wrapper', { static: true }) wrapper: ElementRef;
  algorithmsList: any;
  selectedDataSetId: any;
  dRef: any = null;
  CURR_PAGE: number = 1;
  PAGES = 0;
  selectedPageSize = 5;
  paginatedRows: any[] = [];
  @ViewChild('ndgFPg') elPagination: any
  routeSubscribe: Subscription;

  constructor(private router: Router,
    private dialog: MatDialog,
    private intercom: IntercomService,
    private epsDataService: EpsDataService,
    private translateService: TranslateService) { }

  ngOnInit(): void {
    this.intercom.setSelectedModule("trip-mgmt")
    this.getDataSets();
  }

  /*
    // jscpd:ignore-start
  */
  getDataSets() {
    this.rows = [];
    this.paginatedRows = [];
    this.rows1 = [];

    this.epsDataService.getAllVehicles().subscribe(res => {

      this.rows = [...res];
      this.rows1 = [...res];
      this.paginatedRows = PaginationComponent.processPages(this.rows, this.PAGES, this.selectedPageSize)
      this.PAGES = this.paginatedRows.length;
      this.CURR_PAGE = 1;
    });
  }

  /**
   * Delete's an entry
   * @param row comment for tslint
   */

  deleteDataSetRow(row: any) {
    const updated_please_wait = this.translateService.instant(this.PLEASE_WAIT);
    const updated_vehicle_deletion_progress = this.translateService.instant(this.VEHICLE_DELETION_PROGRESS);
    const updated_success = this.translateService.instant(this.SUCCESS);
    const updated_vehicle_deleted_success = this.translateService.instant(this.VEHICLE_DELETED_SUCCESS);
    

    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "DATA_SCIENCE.ELECTRIC_POWER_STEERING.CONFIRM_VEHICLE_DELETION",
        description: 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.CONFIRM_VEHICLE_DELETION_DESC',
        progressTitle: '',
        showLoading: false,
        showCompleted: false,
        showConfirm: true,
        type:TOASTER_TYPES.CONFIRMATION
      },
      disableClose: true
    });
    successPopup.afterClosed().subscribe((d) => {
      if (d?.data === "success") {
        this.intercom.showToaster(updated_please_wait, updated_vehicle_deletion_progress, TOASTER_TYPES.LOADING, 20);
        this.epsDataService.deleteVehicleUsingDELETE(row.vehicle_id).subscribe((resp: any) => {
          this.intercom.showToaster(updated_success, updated_vehicle_deleted_success, TOASTER_TYPES.SUCCESS);
          this.getDataSets();
        }, (err) => {
          let errorDetail = err?.error?.detail||'undefined';
          let title = this.translateService.instant(this.VEHICLE_DELETION_FAILED);
          let desc = this.translateService.instant(this.VEHICLE_DELETION_FAILED_DUE, { errorDetail });
          if (err.status === 403) {
            title = this.translateService.instant(this.ACCESS_DENIED);
            desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
          }
          this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
        });
      } else {
        console.log("failure");
      }
    });
  }

  updateSearchModel($event: string) {
    const text = $event.toLowerCase();

    if (text) {
      this.rows1 = this.rows.filter((x: any) => x.title.toLowerCase().includes(text));
      this.paginatedRows = PaginationComponent.processPages(this.rows1, 0, this.selectedPageSize)
    } else {
      this.rows1 = this.rows
      this.paginatedRows = PaginationComponent.processPages(this.rows, 0, this.selectedPageSize)
    }
    this.PAGES = this.paginatedRows.length;
    this.CURR_PAGE = 1;
    if (this.elPagination) {
      this.elPagination.resetPage();
    }
  }

  afterPageSelected(page) {
    this.CURR_PAGE = page;
  }

  sort(event) {
    let sortArr = [...this.rows1];
    if (event.sorts[0].dir == 'asc') {
      utils.sortAscTable(sortArr, event.sorts[0].prop)
    } else {
      utils.sortDescTable(sortArr, event.sorts[0].prop)
    }
    this.paginatedRows = PaginationComponent.processPages(sortArr, this.PAGES, this.selectedPageSize)
    this.rows1 = [...sortArr]
    this.PAGES = this.paginatedRows.length;
    this.CURR_PAGE = 1;
  }
  
 

   /*
    // jscpd:ignore-end
  */ 
  /**
   * Navigates to edit
   * @param row comment for tslint
   */
  navigateToEdit(row) {
    const dataSet = {
      title: row.title,
      id: row.dataSetId,
      vehicle_id: row.vehicle_id
    };
    this.router.navigate([`screens/data-science/eps-upload-data`],
      {
        queryParams: {
          dataSet: JSON.stringify(dataSet)
        }
      });
  }
}
