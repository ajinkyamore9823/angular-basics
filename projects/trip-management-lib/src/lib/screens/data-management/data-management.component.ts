import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { BatteryRangeControllerService } from 'api-lib';
import { IntercomService, PaginationComponent, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { Subscription } from 'rxjs';
import * as utils from './../../utility'
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'lib-data-management',
  templateUrl: './data-management.component.html',
  styleUrls: ['./data-management.component.scss']
})
/*
    // jscpd:ignore-start
*/
export class DataManagementComponent implements OnInit {

  PLEASE_WAIT = 'DATA_SCIENCE.EV_RANGE_PREDECTION.PLEASE_WAIT';
  DATASET_DELETION_PROGRESS = 'DATA_SCIENCE.EV_RANGE_PREDECTION.DATASET_DELETION_PROGRESS';
  DATASET_DELETED_SUCCESS = 'DATA_SCIENCE.EV_RANGE_PREDECTION.DATASET_DELETED_SUCCESS';
  SUCCESS = 'DATA_SCIENCE.EV_RANGE_PREDECTION.SUCCESS';
  DATASET_DELETE_FAILED = 'DATA_SCIENCE.EV_RANGE_PREDECTION.DATASET_DELETE_FAILED';
  DATASET_DELETE_FAILED_DUE = 'DATA_SCIENCE.EV_RANGE_PREDECTION.DATASET_DELETE_FAILED_DUE';
  ACCESS_DENIED = 'DATA_SCIENCE.EV_RANGE_PREDECTION.ACCESS_DENIED';
  NOT_HAVE_PERMISSION = 'DATA_SCIENCE.EV_RANGE_PREDECTION.NOT_HAVE_PERMISSION';

  searchSelectedModel: any;
  rows = [];
  rows1 = [];
  ColumnMode = ColumnMode;
  @ViewChild('wrapper', { static: true }) wrapper: ElementRef;
  algorithmsList: any;
  selectedDataSetId: any;
  dRef: any = null;
  CURR_PAGE: 1;
  PAGES = 0;
  pageSizeOptions = [];
  /*
    // jscpd:ignore-end
  */

  selectedPageSize = 5;
  @Input() selectedAlgorithm: any;
  paginatedRows: any[] = [];
  @ViewChild('ndgFPg') elPagination: any
  routeSubscribe:Subscription;
  
  constructor(private router: Router,
    private dialog: MatDialog,
    private intercom: IntercomService,
    private batteryRangeControllerService: BatteryRangeControllerService,
    private translateService: TranslateService) { }

  ngOnInit(): void {
    this.intercom.setSelectedModule("trip-mgmt")
    this.getEVDataSets();

  }

  getEVDataSets() {
    if (!this.selectedAlgorithm) {
      // Handle the case where selectedAlgorithm is null or undefined
      console.error('Selected algorithm is not defined.');
      return;
    }
    this.rows = [];
    this.paginatedRows = [];
    this.rows1 = [];
    this.batteryRangeControllerService.getAllDataSetsUsingGET(this.selectedAlgorithm).subscribe((response: any) => {
      this.rows = response.content;
      this.rows = [...this.rows];
      this.rows1 = [...this.rows];
      this.paginatedRows = PaginationComponent.processPages(this.rows, this.PAGES, this.selectedPageSize)
      this.PAGES = this.paginatedRows.length;
      this.CURR_PAGE = 1;
  });
  }

  /**
   * Navigates to add
   */
  navigateToAdd() {
    this.router.navigateByUrl(`screens/data-science/add-data-sets/${this.selectedAlgorithm}`)
  }

  /**
   * Navigates to edit
   * @param row comment for tslint
   */
  navigateToEdit(row) {
    const dataSet = {
      title: row.title,
      id: row.dataSetId
    };
    this.router.navigate([`screens/data-science/add-data-sets/${this.selectedAlgorithm}`],
      {
        queryParams: {
          selectedAlgorithm: this.selectedAlgorithm, algorithms: JSON.stringify
            (this.algorithmsList), dataSet: JSON.stringify(dataSet), vin: row.vin
        }
      });
  }


  /**
   * Delete's an entry
   * @param row comment for tslint
   */

   /*
    // jscpd:ignore-start
  */
  deleteDataSetRow(row:any) {
    const updated_please_wait = this.translateService.instant(this.PLEASE_WAIT);
    const updated_dataset_deletion_progress = this.translateService.instant(this.DATASET_DELETION_PROGRESS);
    const updated_dataset_deleted_success = this.translateService.instant(this.DATASET_DELETED_SUCCESS);
    const updated_success = this.translateService.instant(this.SUCCESS);

    this.selectedDataSetId = row.dataSetId;
    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "DATA_SCIENCE.EV_RANGE_PREDECTION.CONFIRM_DATASET_DELETION",
        description: 'DATA_SCIENCE.EV_RANGE_PREDECTION.CONFIRM_DATASET_DELETION_DESC',
        progressTitle: '',
        showLoading: false,
        showCompleted: false,
        showConfirm: true,
        type:TOASTER_TYPES.CONFIRMATION
      },
      disableClose:true
    });
      successPopup.afterClosed().subscribe((d) => {
        if (d?.data === "success") {
          this.intercom.showToaster(updated_please_wait, updated_dataset_deletion_progress, TOASTER_TYPES.LOADING,20);
          this.batteryRangeControllerService.deleteDataSetUsingDELETE(this.selectedDataSetId,this.selectedAlgorithm).subscribe((resp: any) => {
              this.intercom.showToaster(updated_success, updated_dataset_deleted_success, TOASTER_TYPES.SUCCESS);
              this.getEVDataSets();
          }, (err) => {
            let errorDetail = err?.error?.detail||'undefined';
            let title = this.translateService.instant(this.DATASET_DELETE_FAILED);
            let desc = this.translateService.instant(this.DATASET_DELETE_FAILED_DUE, { errorDetail });
            if (err.status === 403) {
              title = this.translateService.instant(this.ACCESS_DENIED);
              desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
            }
            this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
          });
        }  else {
          console.log("failure");
        }
      });
  }
   /*
    // jscpd:ignore-end
  */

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
      if(this.elPagination) {
        this.elPagination.resetPage();
      }
    
  }

  afterPageSelected(page) {
    this.CURR_PAGE = page;
  }

  /*
    // jscpd:ignore-start
  */
  sort(event) {
    let sortArr = [...this.rows1];
    if(event.sorts[0].dir == 'asc'){
      utils.sortAscTable(sortArr, event.sorts[0].prop)
    }else{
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

}
