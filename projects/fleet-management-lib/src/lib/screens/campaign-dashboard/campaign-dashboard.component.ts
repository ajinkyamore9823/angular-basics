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
      campaign: '01',
      batch: 4,
      deviceGroup: 'Peripheral EC',
      startDate: 'Oct 1, 2023',
      progress: 89.39,
      failedPercentage: 5,
      pendingPercentage: 6,
      inProgressPercentage: 80,
      completePercentage: 9
    },
    {
      campaign: '02',
      batch: 4,
      deviceGroup: 'Peripheral EC',
      startDate: '2024-05-21T12:35:44Z',
      progress: 89.98,
      failedPercentage: 0,
      pendingPercentage: 0,
      inProgressPercentage: 0,
      completePercentage: 100
    },
    {
      campaign: '03',
      batch: 27,
      deviceGroup: 'Peripheral EC',
      startDate: '2024-05-21T12:35:44Z',
      progress: 88.9,
      failedPercentage: 10,
      pendingPercentage: 20,
      inProgressPercentage: 70,
      completePercentage: 0
    },
    {
      campaign: '04',
      batch: 23,
      deviceGroup: 'Peripheral EC',
      startDate: '2024-05-21T12:35:44Z',
      progress: 86.9,
      failedPercentage: 15,
      pendingPercentage: 25,
      inProgressPercentage: 60,
      completePercentage: 0
    },
    {
      campaign: '05',
      batch: 29,
      deviceGroup: 'Peripheral EC',
      startDate: '2024-05-21T12:35:44Z',
      progress: 80.9,
      failedPercentage: 5,
      pendingPercentage: 10,
      inProgressPercentage: 80,
      completePercentage: 5
    },
    {
      campaign: '06',
      batch: 67,
      deviceGroup: 'Peripheral EC',
      startDate: '2024-05-21T12:35:44Z',
      progress: 88.9,
      failedPercentage: 6,
      pendingPercentage: 64,
      inProgressPercentage: 20,
      completePercentage: 10
    },
    {
      campaign: '07',
      batch: 17,
      deviceGroup: 'Peripheral EC',
      startDate: '2024-05-21T12:35:44Z',
      progress: 88.9,
      failedPercentage: 10,
      pendingPercentage: 20,
      inProgressPercentage: 70,
      completePercentage: 0
    },
    {
      campaign: '08',
      batch: 69,
      deviceGroup: 'Peripheral EC',
      startDate: '2024-05-21T12:35:44Z',
      progress: 75,
      failedPercentage: 10,
      pendingPercentage: 20,
      inProgressPercentage: 30,
      completePercentage: 40
    },
    {
      campaign: 'IVISoftware_v1 - 00y',
      batch: 67,
      deviceGroup: 'Peripheral EC',
      startDate: '2024-05-21T12:35:44Z',
      progress: 50,
      failedPercentage: 10,
      pendingPercentage: 20,
      inProgressPercentage: 10,
      completePercentage: 60
    },
    {
      campaign: 'IVISoftware_v1 - 00y',
      batch: 67,
      deviceGroup: 'Peripheral EC',
      startDate: '2024-05-21T12:35:44Z',
      progress: 50,
      failedPercentage: 10,
      pendingPercentage: 20,
      inProgressPercentage: 10,
      completePercentage: 60
    },
    {
      campaign: 'IVISoftware_v1 - 00y',
      batch: 67,
      deviceGroup: 'Peripheral EC',
      startDate: '2024-05-21T12:35:44Z',
      progress: 50,
      failedPercentage: 10,
      pendingPercentage: 20,
      inProgressPercentage: 10,
      completePercentage: 60
    },
    {
      campaign: 'IVISoftware_v1 - 00y',
      batch: 67,
      deviceGroup: 'Peripheral EC',
      startDate: '2024-05-21T12:35:44Z',
      progress: 50,
      failedPercentage: 10,
      pendingPercentage: 20,
      inProgressPercentage: 10,
      completePercentage: 60
    }
  ];

  pausedCampaigns = [
    {
      campaign: '01',
      batch: 4,
      deviceGroup: 'Peripheral EC',
      startDate: 'Oct 1, 2023',
      progress: 89.39,
      failedPercentage: 5,
      pendingPercentage: 6,
      inProgressPercentage: 80,
      completePercentage: 9
    },
    {
      campaign: '02',
      batch: 4,
      deviceGroup: 'Peripheral EC',
      startDate: '2024-05-21T12:35:44Z',
      progress: 89.98,
      failedPercentage: 0,
      pendingPercentage: 0,
      inProgressPercentage: 0,
      completePercentage: 100
    },
    {
      campaign: '03',
      batch: 27,
      deviceGroup: 'Peripheral EC',
      startDate: '2024-05-21T12:35:44Z',
      progress: 88.9,
      failedPercentage: 10,
      pendingPercentage: 20,
      inProgressPercentage: 70,
      completePercentage: 0
    },
    {
      campaign: '04',
      batch: 23,
      deviceGroup: 'Peripheral EC',
      startDate: '2024-05-21T12:35:44Z',
      progress: 86.9,
      failedPercentage: 15,
      pendingPercentage: 25,
      inProgressPercentage: 60,
      completePercentage: 0
    },
    {
      campaign: '05',
      batch: 29,
      deviceGroup: 'Peripheral EC',
      startDate: '2024-05-21T12:35:44Z',
      progress: 80.9,
      failedPercentage: 5,
      pendingPercentage: 10,
      inProgressPercentage: 80,
      completePercentage: 5
    },
    {
      campaign: '06',
      batch: 67,
      deviceGroup: 'Peripheral EC',
      startDate: '2024-05-21T12:35:44Z',
      progress: 88.9,
      failedPercentage: 6,
      pendingPercentage: 64,
      inProgressPercentage: 20,
      completePercentage: 10
    },
    {
      campaign: '07',
      batch: 17,
      deviceGroup: 'Peripheral EC',
      startDate: '2024-05-21T12:35:44Z',
      progress: 88.9,
      failedPercentage: 10,
      pendingPercentage: 20,
      inProgressPercentage: 70,
      completePercentage: 0
    },
    {
      campaign: '08',
      batch: 69,
      deviceGroup: 'Peripheral EC',
      startDate: '2024-05-21T12:35:44Z',
      progress: 75,
      failedPercentage: 10,
      pendingPercentage: 20,
      inProgressPercentage: 30,
      completePercentage: 40
    },
    {
      campaign: 'IVISoftware_v1 - 00y',
      batch: 67,
      deviceGroup: 'Peripheral EC',
      startDate: '2024-05-21T12:35:44Z',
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
      key = 'startDate';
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
      key = 'startDate';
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