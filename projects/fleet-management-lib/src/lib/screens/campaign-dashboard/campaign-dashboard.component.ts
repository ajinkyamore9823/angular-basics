import { Component, OnInit, ViewChild } from '@angular/core';
import { ColumnMode } from '@swimlane/ngx-datatable';

@Component({
  selector: 'lib-campaign-dashboard',
  templateUrl: './campaign-dashboard.component.html',
  styleUrls: ['./campaign-dashboard.component.scss']
})
export class CampaignDashboardComponent implements OnInit {
  ColumnMode = ColumnMode;
  @ViewChild('ndgFPg') elPagination: any

  columns = [
    { name: 'Campaign' },
    { name: 'Batch' },
    { name: 'Device Group' },
    { name: 'Start Date' },
    { name: 'Progress' }
  ];
  currentHoveredRow: any = null;

  campaigns = [
    {
      campaign: '01',
      batch: 4,
      deviceGroup: 'Peripheral EC...',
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
      deviceGroup: 'Peripheral EC...',
      startDate: 'Oct 2, 2023',
      progress: 89.98,
      failedPercentage: 0,
      pendingPercentage: 0,
      inProgressPercentage: 0,
      completePercentage: 100
    },
    {
      campaign: '03',
      batch: 27,
      deviceGroup: 'Peripheral EC...',
      startDate: 'Oct 3, 2023',
      progress: 88.9,
      failedPercentage: 10,
      pendingPercentage: 20,
      inProgressPercentage: 70,
      completePercentage: 0
    },
    {
      campaign: '04',
      batch: 23,
      deviceGroup: 'Peripheral EC...',
      startDate: 'Oct 8, 2023',
      progress: 86.9,
      failedPercentage: 15,
      pendingPercentage: 25,
      inProgressPercentage: 60,
      completePercentage: 0
    },
    {
      campaign: '05',
      batch: 29,
      deviceGroup: 'Peripheral EC...',
      startDate: 'Oct 3, 2024',
      progress: 80.9,
      failedPercentage: 5,
      pendingPercentage: 10,
      inProgressPercentage: 80,
      completePercentage: 5
    },
    {
      campaign: '06',
      batch: 67,
      deviceGroup: 'Peripheral EC...',
      startDate: 'Oct 3, 2023',
      progress: 88.9,
      failedPercentage: 6,
      pendingPercentage: 64,
      inProgressPercentage: 20,
      completePercentage: 10
    },
    {
      campaign: '07',
      batch: 17,
      deviceGroup: 'Peripheral EC...',
      startDate: 'Oct 3, 2023',
      progress: 88.9,
      failedPercentage: 10,
      pendingPercentage: 20,
      inProgressPercentage: 70,
      completePercentage: 0
    },
    {
      campaign: '08',
      batch: 69,
      deviceGroup: 'Peripheral EC...',
      startDate: 'Mar 26, 2023',
      progress: 75,
      failedPercentage: 10,
      pendingPercentage: 20,
      inProgressPercentage: 30,
      completePercentage: 40
    },
    {
      campaign: '09',
      batch: 67,
      deviceGroup: 'Peripheral EC...',
      startDate: 'Jan 12, 2023',
      progress: 50,
      failedPercentage: 10,
      pendingPercentage: 20,
      inProgressPercentage: 10,
      completePercentage: 60
    },
    // Add more campaign data as needed
  ];
  showToolTip = false;
  tooltipText = '';
  tooltipColor = '';
  tooltipStatus = '';

  pageSizeOptions = [
    { value: 7, label: '7' },
    { value: 10, label: '10' },
    { value: 20, label: '20' }
  ];
  selectedPageSize = 7;
  currentPage = 1;
  paginatedCampaigns: any[];
  totalCampaigns: number;
  totalPages: number;

  constructor() { }

  ngOnInit(): void {
    this.totalCampaigns = this.campaigns.length;
    this.paginateCampaigns();
  }

  showTooltip(status: string, percentage: number, row: any): void {
  this.showToolTip = true;
  this.tooltipText = `${percentage}%`;
  this.tooltipColor = this.getStatusColor(status);
  this.tooltipStatus = status;
  this.currentHoveredRow = row;
}

  hideTooltip(): void {
    this.showToolTip = false;
    this.tooltipText = '';
    this.tooltipColor = '';
    this.tooltipStatus = '';
  }
  getStatusColor(status: string): string {
    switch (status) {
      case 'failed':
        return '#c01109';
      case 'pending':
        return '#ffbf00';
      case 'in-progress':
        return '#0676ed';
      case 'complete':
        return '#15cb35';
      default:
        return '';
    }
  }
  paginateCampaigns(): void {
    const startIndex = (this.currentPage - 1) * this.selectedPageSize;
    const endIndex = startIndex + this.selectedPageSize;
    this.paginatedCampaigns = this.campaigns.slice(startIndex, endIndex);
    this.totalPages = Math.ceil(this.totalCampaigns / this.selectedPageSize);
  }

  onPageSizeChange(event: any): void {
    this.selectedPageSize = event.value;
    this.currentPage = 1;
    this.paginateCampaigns();
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.paginateCampaigns();
  }

  onResume(event){

  }

  // pagination
  CURR_PAGE = 1;
  PAGES = 0;
  afterSelectingPageSize(event){

  }
  afterPageSelected(event){

  }
}