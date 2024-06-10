import { Component, OnInit, ViewChild } from '@angular/core';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { PaginationComponent } from 'common-lib';

@Component({
  selector: 'lib-campaign-dashboard',
  templateUrl: './campaign-dashboard.component.html',
  styleUrls: ['./campaign-dashboard.component.scss'],
})
export class CampaignDashboardComponent implements OnInit {
  ColumnMode = ColumnMode;
  @ViewChild('ndgFPg') elPagination: any
  sortFilterArray = ['Sort by Date', 'Pending', 'Failed', 'In-Progress', 'Complete'];
  activeSortBy = '';
  pausedSortBy = '';
  rowData;

  activeCampaigns = [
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
  
  pageSizeOptions = [
    { value: "7" },
    { value: "10" },
    { value: "15" },
    // { value: "20" },
    // { value: "25" },
  ];
  selectedPageSize = 7;
  pausedSelectedPageSize = 7;
  rows: any[] = [];
  activePaginatedRows: any[] = [];
  pausedPaginatedRows: any[] = [];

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

  constructor() { }

  ngOnInit(): void {
    this.getTableData();
  }

  // pagination for active
  CURR_PAGE = 1;
  PAGES = 0;

  //pagination for paused 
  P_CURR_PAGE = 1;
  P_PAGES = 0;

  getTableData() {
    this.activePaginatedRows = [];
    // this.servicename.methodeName().subscribe(res => {
    // this.activeCampaigns = [...res];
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
    // });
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

    let sortArr = [...this.activeCampaigns];

    if (key) {
      sortArr.sort((a, b) => {
        const valueA = key.split('.').reduce((obj, prop) => obj[prop], a);
        const valueB = key.split('.').reduce((obj, prop) => obj[prop], b);
        return valueB - valueA;
      });
    }

    this.activePaginatedRows = PaginationComponent.processPages(sortArr, this.PAGES, this.selectedPageSize);
    this.PAGES = this.activePaginatedRows.length;
    this.CURR_PAGE = 1;
  }
  pausedFilterClickHandle(e) { // Add this method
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

    let sortArr = [...this.pausedCampaigns];

    if (key) {
      sortArr.sort((a, b) => {
        const valueA = key.split('.').reduce((obj, prop) => obj[prop], a);
        const valueB = key.split('.').reduce((obj, prop) => obj[prop], b);
        return valueB - valueA;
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
}