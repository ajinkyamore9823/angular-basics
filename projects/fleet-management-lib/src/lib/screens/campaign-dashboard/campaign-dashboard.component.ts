import { Component, OnInit, ViewChild } from '@angular/core';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { IntercomService, PaginationComponent, PopupComponent, TOASTER_TYPES } from 'common-lib';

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

  activeCampaigns = [
    {                 
      campaignName: 'Test Package  -',
      batchCount: 4,
      deviceGroup: 'Peripheral EC',
      startOn: 'Oct 1, 2023',
      progress: 89.39,
      failedPercentage: 5,
      pendingPercentage: 6,
      inProgressPercentage: 80,
      completePercentage: 9
    },
    {
      campaignName: 'Test Package  -',
      batchCount: 4,
      deviceGroup: 'Peripheral EC',
      startOn: '2024-05-21T12:35:44Z',
      progress: 89.98,
      failedPercentage: 0,
      pendingPercentage: 0,
      inProgressPercentage: 0,
      completePercentage: 100
    },
    {
      campaignName: 'Test Package  -',
      batchCount: 27,
      deviceGroup: 'Peripheral EC',
      startOn: '2024-05-21T12:35:44Z',
      progress: 88.9,
      failedPercentage: 10,
      pendingPercentage: 20,
      inProgressPercentage: 70,
      completePercentage: 0
    },
    {
      campaignName: 'Test Package  -',
      batchCount: 23,
      deviceGroup: 'Peripheral EC',
      startOn: '2024-05-21T12:35:44Z',
      progress: 86.9,
      failedPercentage: 15,
      pendingPercentage: 25,
      inProgressPercentage: 60,
      completePercentage: 0
    },
    {
      campaignName: 'Test Package  -',
      batchCount: 29,
      deviceGroup: 'Peripheral EC',
      startOn: '2024-05-21T12:35:44Z',
      progress: 80.9,
      failedPercentage: 5,
      pendingPercentage: 10,
      inProgressPercentage: 80,
      completePercentage: 5
    },
    {
      campaignName: 'Test Package  -',
      batchCount: 67,
      deviceGroup: 'Peripheral EC',
      startOn: '2024-05-21T12:35:44Z',
      progress: 88.9,
      failedPercentage: 6,
      pendingPercentage: 64,
      inProgressPercentage: 20,
      completePercentage: 10
    },
    {
      campaignName: 'Test Package  -',
      batchCount: 17,
      deviceGroup: 'Peripheral EC',
      startOn: '2024-05-21T12:35:44Z',
      progress: 88.9,
      failedPercentage: 10,
      pendingPercentage: 20,
      inProgressPercentage: 70,
      completePercentage: 0
    },
    {
      campaignName: 'Test Package  -',
      batchCount: 69,
      deviceGroup: 'Peripheral EC',
      startOn: '2024-05-21T12:35:44Z',
      progress: 75,
      failedPercentage: 10,
      pendingPercentage: 20,
      inProgressPercentage: 30,
      completePercentage: 40
    },
    {
      campaignName: 'IVISoftware_v1 - 00y',
      batchCount: 67,
      deviceGroup: 'Peripheral EC',
      startOn: '2024-05-21T12:35:44Z',
      progress: 50,
      failedPercentage: 10,
      pendingPercentage: 20,
      inProgressPercentage: 10,
      completePercentage: 60
    },
    {
      campaignName: 'IVISoftware_v1 - 00y',
      batchCount: 67,
      deviceGroup: 'Peripheral EC',
      startOn: '2024-05-21T12:35:44Z',
      progress: 50,
      failedPercentage: 10,
      pendingPercentage: 20,
      inProgressPercentage: 10,
      completePercentage: 60
    },
    {
      campaignName: 'IVISoftware_v1 - 00y',
      batchCount: 67,
      deviceGroup: 'Peripheral EC',
      startOn: '2024-05-21T12:35:44Z',
      progress: 50,
      failedPercentage: 10,
      pendingPercentage: 20,
      inProgressPercentage: 10,
      completePercentage: 60
    },
    {
      campaignName: 'IVISoftware_v1 - 00y',
      batchCount: 67,
      deviceGroup: 'Peripheral EC',
      startOn: '2024-05-21T12:35:44Z',
      progress: 50,
      failedPercentage: 10,
      pendingPercentage: 20,
      inProgressPercentage: 10,
      completePercentage: 60
    }
  ];

  pausedCampaigns = [
    {
      campaignName: '01',
      batchCount: 4,
      deviceGroup: 'Peripheral EC',
      startOn: 'Oct 1, 2023',
      progress: 89.39,
      failedPercentage: 5,
      pendingPercentage: 6,
      inProgressPercentage: 80,
      completePercentage: 9
    },
    {
      campaignName: '02',
      batchCount: 4,
      deviceGroup: 'Peripheral EC',
      startOn: '2024-05-21T12:35:44Z',
      progress: 89.98,
      failedPercentage: 0,
      pendingPercentage: 0,
      inProgressPercentage: 0,
      completePercentage: 100
    },
    {
      campaignName: '03',
      batchCount: 27,
      deviceGroup: 'Peripheral EC',
      startOn: '2024-05-21T12:35:44Z',
      progress: 88.9,
      failedPercentage: 10,
      pendingPercentage: 20,
      inProgressPercentage: 70,
      completePercentage: 0
    },
    {
      campaignName: '04',
      batchCount: 23,
      deviceGroup: 'Peripheral EC',
      startOn: '2024-05-21T12:35:44Z',
      progress: 86.9,
      failedPercentage: 15,
      pendingPercentage: 25,
      inProgressPercentage: 60,
      completePercentage: 0
    },
    {
      campaignName: '05',
      batchCount: 29,
      deviceGroup: 'Peripheral EC',
      startOn: '2024-05-21T12:35:44Z',
      progress: 80.9,
      failedPercentage: 5,
      pendingPercentage: 10,
      inProgressPercentage: 80,
      completePercentage: 5
    },
    {
      campaignName: '06',
      batchCount: 67,
      deviceGroup: 'Peripheral EC',
      startOn: '2024-05-21T12:35:44Z',
      progress: 88.9,
      failedPercentage: 6,
      pendingPercentage: 64,
      inProgressPercentage: 20,
      completePercentage: 10
    },
    {
      campaignName: '07',
      batchCount: 17,
      deviceGroup: 'Peripheral EC',
      startOn: '2024-05-21T12:35:44Z',
      progress: 88.9,
      failedPercentage: 10,
      pendingPercentage: 20,
      inProgressPercentage: 70,
      completePercentage: 0
    },
    {
      campaignName: '08',
      batchCount: 69,
      deviceGroup: 'Peripheral EC',
      startOn: '2024-05-21T12:35:44Z',
      progress: 75,
      failedPercentage: 10,
      pendingPercentage: 20,
      inProgressPercentage: 30,
      completePercentage: 40
    },
    {
      campaignName: 'IVISoftware_v1 - 00y',
      batchCount: 67,
      deviceGroup: 'Peripheral EC',
      startOn: '2024-05-21T12:35:44Z',
      progress: 50,
      failedPercentage: 10,
      pendingPercentage: 20,
      inProgressPercentage: 10,
      completePercentage: 60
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
      key = 'pendingPercentage';
    } else if (this.activeSortBy === 'Failed') {
      key = 'failedPercentage';
    } else if (this.activeSortBy === 'In-Progress') {
      key = 'inProgressPercentage';
    } else if (this.activeSortBy === 'Complete') {
      key = 'completePercentage';
    }

    let sortArr = [...this.activeCampaigns];

    if (key) {
      sortArr.sort((a, b) => b[key] - a[key]);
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
      key = 'pendingPercentage';
    } else if (this.pausedSortBy === 'Failed') {
      key = 'failedPercentage';
    } else if (this.pausedSortBy === 'In-Progress') {
      key = 'inProgressPercentage';
    } else if (this.pausedSortBy === 'Complete') {
      key = 'completePercentage';
    }

    let sortArr = [...this.pausedCampaigns];

    if (key) {
      sortArr.sort((a, b) => b[key] - a[key]);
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
}