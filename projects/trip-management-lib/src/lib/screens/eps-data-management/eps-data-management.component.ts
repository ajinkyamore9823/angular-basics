import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { BatteryRangeControllerService } from 'api-lib';
import { IntercomService, PaginationComponent, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { Subscription } from 'rxjs';
import * as utils from './../../utility'
import { EpsDataService } from '../../service/eps-data.service';

@Component({
  selector: 'lib-eps-data-management',
  templateUrl: './eps-data-management.component.html',
  styleUrls: ['./eps-data-management.component.scss']
})
export class EpsDataManagementComponent implements OnInit {
  
  searchSelectedModel: any;
  rows = [];
  rows1 = [];
  ColumnMode = ColumnMode;
  @ViewChild('wrapper', { static: true }) wrapper: ElementRef;
  algorithmsList: any;
  selectedDataSetId: any;
  selectedVehicle: any;
  dRef: any = null;
  CURR_PAGE: 1;
  PAGES = 0;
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
  selectedPageSize = 5;
  @Input() selectedAlgorithm: any;
  paginatedRows: any[] = [];
  @ViewChild('ndgFPg') elPagination: any
  routeSubscribe:Subscription;
  
  constructor(private router: Router,
    private dialog: MatDialog,
    private intercom: IntercomService,
    private batteryRangeControllerService: BatteryRangeControllerService,
    private epsDataService: EpsDataService) { }

  ngOnInit(): void {
    this.intercom.setSelectedModule("trip-mgmt")
    this.getDataSets();
  }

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
  deleteDataSetRow(row:any) {
    this.selectedVehicle = row.title;
    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "Confirm Vehicle Deletion",
        description: 'Are you sure to delete this Vehicle?',
        progressTitle: '',
        showLoading: false,
        showCompleted: false,
        showConfirm: true
      },
      disableClose: true
    });
    successPopup.afterClosed().subscribe((d) => {
      if (d?.data === "success") {
        this.intercom.showToaster('Please wait', `Vehicle deletion in progress !`, TOASTER_TYPES.LOADING, 20);
        this.epsDataService.deleteVehicleUsingDELETE(this.selectedVehicle).subscribe((resp: any) => {
          let successMessage = 'Vehicle deleted successfully !';
          this.intercom.showToaster('Success', successMessage, TOASTER_TYPES.SUCCESS);
          this.getDataSets();
        }, (err) => {
          let title = 'Vehicle Deletion Failed';
          let desc = `Vehicle deletion failed due to "${err?.error?.detail}"`;
          if (err.status === 403) {
            title = "Access Denied"
            desc = "Your current role doesn't have permission to perform the respective action please contact the administrator"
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

  afterSelectingPageSize(event) {
    this.selectedPageSize = event.value;
    this.CURR_PAGE = 1;
    this.getDataSets();
  }

  /**
   * Navigates to edit
   * @param row comment for tslint
   */
  navigateToEdit(row) {
    const dataSet = {
      title: row.title,
      id: row.dataSetId,
      vehicle_id:row.vehicle_id 
    };
    this.router.navigate([`screens/trip-mgmt/eps-upload-data`],
      {
        queryParams: {
          dataSet: JSON.stringify(dataSet)
        }
      });
  }
}
