import { Component, OnInit, ViewChild } from '@angular/core';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { IntercomService, PaginationComponent } from 'common-lib';
import { CampaignDataResourceService } from 'api-lib';
import { Subscription } from 'rxjs';

@Component({
  selector: 'lib-campaign-dashboard',
  templateUrl: './campaign-dashboard.component.html',
  styleUrls: ['./campaign-dashboard.component.scss'],
})
export class CampaignDashboardComponent implements OnInit {
  ColumnMode = ColumnMode;
  @ViewChild('dgnRowPerPage') elPagePer: any;
  @ViewChild('ndgFPg') elPagination: any
  sortFilterArray = ['Sort by Date', 'Pending', 'Failed', 'In-Progress', 'Complete'];
  activeSortBy = '';
  pausedSortBy = '';
  rowData;

  activeCampaigns = [];
  pausedCampaigns = [
    {                 
      "campaignName": 'Test Package  -',
      "batchCount": 4,
      "deviceGroup": 'Peripheral EC',
      "startOn": 'Oct 1, 2023',
      "status": {
        "failed": 0,
        "pending": 0,
        "inProgress": 50,
        "complete": 50,
        "totalCountOfStatus": 2
      }
    },
    {
      "campaignName": 'Test Package  -',
      "batchCount": 4,
      "deviceGroup": 'Peripheral EC',
      "startOn": '2024-05-21T12:35:44Z',
      "status": {
        "failed": 0,
        "pending": 0,
        "inProgress": 50,
        "complete": 50,
        "totalCountOfStatus": 2
      }
    },
    {
      "campaignName": 'Test Package  -',
      "batchCount": 27,
      "deviceGroup": 'Peripheral EC',
      "startOn": '2024-05-21T12:35:44Z',
      "status": {
        "failed": 5,
        "pending": 5,
        "inProgress": 70,
        "complete": 20,
        "totalCountOfStatus": 2
      }
    },
    {
      "campaignName": 'Test Package  -',
      "batchCount": 23,
      "deviceGroup": 'Peripheral EC',
      "startOn": '2024-05-21T12:35:44Z',
      "status": {
        "failed": 15,
        "pending": 25,
        "inProgress": 60,
        "complete": 0,
        "totalCountOfStatus": 2
      }
    },
    {
      "campaignName": 'Test Package  -',
      "batchCount": 29,
      "deviceGroup": 'Peripheral EC',
      "startOn": '2024-05-21T12:35:44Z',
      "status": {
        "failed": 5,
        "pending": 10,
        "inProgress": 80,
        "complete": 5,
        "totalCountOfStatus": 2
      }
    },
    {
      "campaignName": 'Test Package  -',
      "batchCount": 67,
      "deviceGroup": 'Peripheral EC',
      "startOn": '2024-05-21T12:35:44Z',
      "status": {
        "failed": 6,
        "pending": 64,
        "inProgress": 20,
        "complete": 10,
        "totalCountOfStatus": 2
      }
    },
    {
      "campaignName": 'Test Package  -',
      "batchCount": 17,
      "deviceGroup": 'Peripheral EC',
      "startOn": '2024-05-21T12:35:44Z',
      "status": {
        "failed": 10,
        "pending": 20,
        "inProgress": 70,
        "complete": 0,
        "totalCountOfStatus": 2
      }
    },
    {
      "campaignName": 'Test Package  -',
      "batchCount": 69,
      "deviceGroup": 'Peripheral EC',
      "startOn": '2024-05-21T12:35:44Z',
      "status": {
        "failed": 20,
        "pending": 30,
        "inProgress": 20,
        "complete": 30,
        "totalCountOfStatus": 2
      }
    },
    {
      "campaignName": 'IVISoftware_v1 - 00y',
      "batchCount": 67,
      "deviceGroup": 'Peripheral EC',
      "startOn": '2024-05-21T12:35:44Z',
      "status": {
        "failed": 10,
        "pending": 20,
        "inProgress": 40,
        "complete": 30,
        "totalCountOfStatus": 2
      }
    },
    {
      "campaignName": 'IVISoftware_v1 - 00y',
      "batchCount": 67,
      "deviceGroup": 'Peripheral EC',
      "startOn": '2024-05-21T12:35:44Z',
      "status": {
        "failed": 10,
        "pending": 20,
        "inProgress": 10,
        "complete": 60,
        "totalCountOfStatus": 2
      }
    },
    {
      "campaignName": 'IVISoftware_v1 - 00y',
      "batchCount": 67,
      "deviceGroup": 'Peripheral EC',
      "startOn": '2024-05-21T12:35:44Z',
      "status": {
        "failed": 10,
        "pending": 20,
        "inProgress": 10,
        "complete": 60,
        "totalCountOfStatus": 2
      }
    },
    {
      "campaignName": 'IVISoftware_v1 - 00y',
      "batchCount": 67,
      "deviceGroup": 'Peripheral EC',
      "startOn": '2024-05-21T12:35:44Z',
      "status": {
        "failed": 10,
        "pending": 20,
        "inProgress": 10,
        "complete": 60,
        "totalCountOfStatus": 2
      }
    }
  ];
  
  rows: any[] = [];
  activePaginatedRows: any[] = [];
  pausedPaginatedRows: any[] = [];

  // pagination for active
  CURR_PAGE = 1;
  PAGES = 0;
  pageSizeOptions = [];
  selectedPageSize = 7;

  //pagination for paused 
  P_CURR_PAGE = 1;
  P_PAGES = 0;
  pageSizeOptionsPaused = [];
  pausedSelectedPageSize = 7;

  selectedCustomerSubscription: Subscription;
  selectedCustomerId;
  status = ['IN_PROGRESS'];

  alertsData = [
    {
      "campaignName": 'Test Package  -',
      "description" : 'Engine over heating issue',
      "reportedDate" : '2024-05-21T12:35:44Z',
      "severity" : "HIGH",
    }, 
    {
      "campaignName": 'Test Package  -',
      "description" : 'High voltage isolation fault',
      "reportedDate" : '2024-05-21T12:35:44Z',
      "severity" : "HIGH",
    },
    {
      "campaignName": 'Test Package  -',
      "description" : 'Battery Failure',
      "reportedDate" : '2024-05-21T12:35:44Z',
      "severity" : "MEDIUM",
    }, 
    {
      "campaignName": 'Test Package  -',
      "description" : 'Disk Full',
      "reportedDate" : '2024-05-21T12:35:44Z',
      "severity" : "MEDIUM",
    }, 
  ]

  constructor(
    private intercom: IntercomService,
    private campaignDataResourceService: CampaignDataResourceService) { }

  ngOnInit(): void {
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data?.customerId;
      if (this.selectedCustomerId) {
        this.getTableData();
        this.pageSizeOptionsSelection();
        this.pageSizeOptionsSelectionPaused();
      }
    });
  }

  getTableData() {
    this.activePaginatedRows = [];
    this.campaignDataResourceService.getCampaignManagerDataUsingGET(this.selectedCustomerId, this.status).subscribe(res => {
    this.activeCampaigns = [...res];
    console.log("active campaign",res);
    
    if (this.activeCampaigns) {
      this.activePaginatedRows = PaginationComponent.processPages(this.activeCampaigns, this.PAGES, this.selectedPageSize)
      this.PAGES = this.activePaginatedRows.length;
      this.CURR_PAGE = 1;
    }
    if (this.pausedCampaigns) {
      this.pausedPaginatedRows = PaginationComponent.processPages(this.pausedCampaigns, this.P_PAGES, this.pausedSelectedPageSize)
      this.P_PAGES = this.pausedPaginatedRows.length;
      this.P_CURR_PAGE = 1;
    }
    });
  }

  afterSelectingActivePageSize(event) {
    this.selectedPageSize = event.value;
    this.resetPagination();
  }

  afterSelectingPageSize(event) {
    this.pausedSelectedPageSize = event.value;
    this.resetPagination();
  }


  resetPagination() {
    if (this.activeCampaigns) {
      this.activePaginatedRows = PaginationComponent.processPages(this.activeCampaigns, this.PAGES, this.selectedPageSize)
      this.CURR_PAGE = 1;
      this.PAGES = this.activePaginatedRows.length;
      if (this.elPagination) {
        this.elPagination.resetPage();
      }
    }
    if (this.pausedCampaigns) {
      this.pausedPaginatedRows = PaginationComponent.processPages(this.pausedCampaigns, this.P_PAGES, this.pausedSelectedPageSize)
      this.P_CURR_PAGE = 1;
      this.P_PAGES = this.pausedPaginatedRows.length;
      if (this.elPagination) {
        this.elPagination.resetPage();
      }
    }
  }
  filterClickHandle(e) {
    console.log('filterClickHandle called with:', e);
    this.activeSortBy = e;
    let key = '';
  
    if (this.activeSortBy === 'Sort by Date') {
      key = 'startOn';
    } else if (this.activeSortBy === 'Pending') {
      key = 'status.pending';
    } else if (this.activeSortBy === 'Failed') {
      key = 'status.failed';
    } else if (this.activeSortBy === 'In-Progress') {
      key = 'status.inProgress';
    } else if (this.activeSortBy === 'Complete') {
      key = 'status.complete';
    }
  
    console.log('Sorting key:', key);
  
    let sortArr = [...this.activeCampaigns];
    console.log('Before sorting:', sortArr);
  
    if (key) {
      sortArr.sort((a, b) => {
        let valueA = key.split('.').reduce((obj, prop) => obj[prop], a);
        let valueB = key.split('.').reduce((obj, prop) => obj[prop], b);
    
        if (typeof valueA === 'string') {
          valueA = new Date(valueA).getTime();
        }
        if (typeof valueB === 'string') {
          valueB = new Date(valueB).getTime();
        }
    
        return valueA - valueB;
      });
    }
  
    this.activePaginatedRows = PaginationComponent.processPages(sortArr, this.PAGES, this.selectedPageSize);
    this.PAGES = this.activePaginatedRows.length;
    this.CURR_PAGE = 1;
  }
  pausedFilterClickHandle(e) { 
    console.log('pausedFilterClickHandle called with:', e);
    this.pausedSortBy = e;
    let key = '';

    if (this.pausedSortBy === 'Sort by Date') {
      key = 'startOn';
    } else if (this.pausedSortBy === 'Pending') {
      key = 'status.pending';
    } else if (this.pausedSortBy === 'Failed') {
      key = 'status.failed';
    } else if (this.pausedSortBy === 'In-Progress') {
      key = 'status.inProgress';
    } else if (this.pausedSortBy === 'Complete') {
      key = 'status.complete';
    }

    console.log('Sorting key:', key);
  
    let sortArr = [...this.pausedCampaigns];
    console.log('Before sorting:', sortArr);

    if (key) {
      sortArr.sort((a, b) => {
        let valueA = key.split('.').reduce((obj, prop) => obj[prop], a);
        let valueB = key.split('.').reduce((obj, prop) => obj[prop], b);
    
        if (typeof valueA === 'string') {
          valueA = new Date(valueA).getTime();
        }
        if (typeof valueB === 'string') {
          valueB = new Date(valueB).getTime();
        }
    
        return valueA - valueB;
      });
    }

    this.pausedPaginatedRows = PaginationComponent.processPages(sortArr, this.P_PAGES, this.pausedSelectedPageSize);
    this.P_PAGES = this.pausedPaginatedRows.length;
    this.P_CURR_PAGE = 1;
  }

  afterActivePageSelected(page) {
    this.CURR_PAGE = page;
  }

  afterPageSelected(page) {
    this.P_CURR_PAGE = page;
  }

  onResume(event) {
  }

  tooltip(row){    
    this.rowData = row;
  }

  pageSizeOptionsSelection(){
    this.pageSizeOptions = [];
    let count = 0;
    count = this.activePaginatedRows.length
    if (count <= 10) {
      this.pageSizeOptions.push({ value: 7},{ value: 10 });
      this.selectedPageSize = 10;
    } else if (count <= 20) {
      this.pageSizeOptions.push({ value: 10 }, { value: 20 });
      this.selectedPageSize = 20;
    } else if (count <= 30) {
      this.pageSizeOptions.push({ value: 10 }, { value: 20 },{ value: 30 });
      this.selectedPageSize = 30;
    } else if (count <= 50) {
      this.pageSizeOptions.push({ value: 10 }, { value: 20 },{ value: 30 },{ value: 50 });
      this.selectedPageSize = 50;
    } else if (count > 50) {
      this.pageSizeOptions.push({ value: 10 }, { value: 20 },{ value: 30 }, { value: 50 },{ value: 100 });
      this.selectedPageSize = 100;
    }
    if(this.elPagePer){
      this.elPagePer.setValue(this.selectedPageSize);
  }
  }

  pageSizeOptionsSelectionPaused(){
    this.pageSizeOptionsPaused = [];
    let count = 0;
    count = this.pausedPaginatedRows.length
    if (count <= 10) {
      this.pageSizeOptionsPaused.push({ value: 7 },{ value: 10 });
      this.pausedSelectedPageSize = 7;
    } else if (count <= 20) {
      this.pageSizeOptionsPaused.push({ value: 10 }, { value: 20 });
      this.pausedSelectedPageSize = 20;
    } else if (count <= 30) {
      this.pageSizeOptionsPaused.push({ value: 10 }, { value: 20 },{ value: 30 });
      this.pausedSelectedPageSize = 30;
    } else if (count <= 50) {
      this.pageSizeOptionsPaused.push({ value: 10 }, { value: 20 },{ value: 30 },{ value: 50 });
      this.pausedSelectedPageSize = 50;
    } else if (count > 50) {
      this.pageSizeOptionsPaused.push({ value: 10 }, { value: 20 },{ value: 30 }, { value: 50 },{ value: 100 });
      this.pausedSelectedPageSize = 100;
    }
    if(this.elPagePer){
      this.elPagePer.setValue(this.pausedSelectedPageSize);
    }
  }

}