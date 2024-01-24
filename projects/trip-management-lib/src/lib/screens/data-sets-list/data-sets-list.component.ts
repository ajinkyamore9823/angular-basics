import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { BatteryRangeControllerService } from 'api-lib';
import { ErrorHandlingService, IntercomService,PaginationComponent, TOASTER_TYPES, PopupComponent } from 'common-lib';
import { MatDialog } from '@angular/material/dialog';
import { Subscription } from 'rxjs';
import { Utility } from 'dist/trip-management-lib/lib/utility';
import * as utils from './../../utility'
@Component({
  selector: 'lib-data-sets-list',
  templateUrl: './data-sets-list.component.html',
  styleUrls: ['./data-sets-list.component.scss']
})
export class DataSetsListComponent implements OnInit {
  activeSlide = 'Data Sets';
  mainContentOptions = {
    tabs: ['Data Sets']
  };
  pageTitle = '';
  breadCrumb = '';
  show = false;
  searchSelectedModel: any;
  rows = [];
  rows1 = [];
  ColumnMode = ColumnMode;
  @ViewChild('wrapper', { static: true }) wrapper: ElementRef;
  algorithmsList: any;
  selectedDataSetId: any;
  dRef: any = null;
  //pagination variables
  CURR_PAGE: 1;
  PAGES = 0;
  pageSizeOptions = [];
  selectedPageSize = 5;
  selectedAlgorithm: any;
  paginatedRows: any[] = [];
  @ViewChild('ndgFPg') elPagination: any
  routeSubscribe:Subscription;

  constructor(
    private router: Router,
    private route:ActivatedRoute,
    private dialog: MatDialog,
    private intercom: IntercomService,
    private batteryRangeControllerService: BatteryRangeControllerService,
    ) { }

  ngOnInit() {
    this.intercom.setSelectedModule("trip-mgmt")

    this.routeSubscribe = this.route.paramMap.subscribe((params: any) => {
      const algorithm = params.get('algorithm');
      if(algorithm == 'EV_RANGE_PREDICTION'){
        this.selectedAlgorithm = 'EV_RANGE_PREDICTION';
        this.pageTitle = 'Data Management - EV Range';
        this.breadCrumb = 'Vehicle Management > Data Management - EV Range';
      }else{
        this.selectedAlgorithm = 'LI_ION_BATTERY';
        this.pageTitle = 'Data Management - Li-Ion';
        this.breadCrumb = 'Vehicle Management > Data Management - Li-Ion';
      }
      this.getEVDataSets();
    })
  }

  afterTabSelected(label) {
    this.activeSlide = label;
  }

  /**
   * Gets data sets
   * @param [algorithmId] comment for tslint
   */
  getEVDataSets() {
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
    this.router.navigateByUrl(`screens/trip-mgmt/add-data-sets/${this.selectedAlgorithm}`)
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
    this.router.navigate([`screens/trip-mgmt/add-data-sets/${this.selectedAlgorithm}`],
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
  deleteDataSetRow(row:any) {
    this.selectedDataSetId = row.dataSetId;
    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "Confirm Dataset Deletion",
        description: 'Are you sure to delete this data set?',
        progressTitle: '',
        showLoading: false,
        showCompleted: false,
        showConfirm: true
      },
      disableClose:true
    });
      successPopup.afterClosed().subscribe((d) => {
        if (d?.data === "success") {
          this.intercom.showToaster('Please wait', `Dataset deletion in progress !`, TOASTER_TYPES.LOADING,20);
          this.batteryRangeControllerService.deleteDataSetUsingDELETE(this.selectedDataSetId,'EV_RANGE_PREDICTION').subscribe((resp: any) => {
              let successMessage = 'Dataset deleted successfully !';
              this.intercom.showToaster('Success', successMessage, TOASTER_TYPES.SUCCESS);
              this.getEVDataSets();
          }, (err) => {
            let title = 'Dataset Deletion Failed';
            let desc = `Dataset deletion failed due to "${err?.error?.detail}"`;
            if (err.status === 403) {
              title = "Access Denied"
              desc = "Your current role doesn’t have permission to perform the respective action please contact the administrator"
            }
            this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
          });
        }  else {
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
      if(this.elPagination) {
        this.elPagination.resetPage();
      }
    
  }

  afterPageSelected(page) {
    this.CURR_PAGE = page;
  }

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

}
