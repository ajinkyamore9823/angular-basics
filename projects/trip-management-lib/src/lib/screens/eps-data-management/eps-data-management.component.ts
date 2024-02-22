import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { BatteryRangeControllerService } from 'api-lib';
import { IntercomService, PaginationComponent, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { Subscription } from 'rxjs';
import * as utils from './../../utility'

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
  dRef: any = null;
  CURR_PAGE: 1;
  PAGES = 0;
  pageSizeOptions = [];
  selectedPageSize = 5;
  @Input() selectedAlgorithm: any;
  paginatedRows: any[] = [];
  @ViewChild('ndgFPg') elPagination: any
  routeSubscribe:Subscription;
  
  constructor(private router: Router,
    private dialog: MatDialog,
    private intercom: IntercomService,
    private batteryRangeControllerService: BatteryRangeControllerService,) { }

  ngOnInit(): void {
    this.intercom.setSelectedModule("trip-mgmt")
    this.getEVDataSets();

  }

  getEVDataSets() {
  }

  /**
   * Navigates to edit
   * @param row comment for tslint
   */
  navigateToEdit(row) {
  }

  /**
   * Delete's an entry
   * @param row comment for tslint
   */
  deleteDataSetRow(row:any) {
  }

  updateSearchModel($event: string) { 
  }

  afterPageSelected(page) {
    this.CURR_PAGE = page;
  }

  sort(event) {
  }

}
