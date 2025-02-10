import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { CampaignDataResourceService, PackageVersionResourceService } from 'api-lib';
import { CampaignApprovalReqDTO } from 'api-lib/model/campaignApprovalReqDTO';
import { ControlStyle } from 'azure-maps-control';
import { COMPONENT_STATE, IntercomService, MenuService, PopupComponent, TOASTER_TYPES, UserAuthority } from 'common-lib';
import { PaginationComponent } from 'common-lib';
import { forkJoin, Subscription } from 'rxjs';
import { ConfigTableComponent } from '../../../shared/config-table/config-table.component';
declare var bigInt;

@Component({
  selector: 'lib-soft-campaign-list-screen',
  templateUrl: './software-campaign-list-screen.component.html',
  styleUrls: ['./software-campaign-list-screen.component.scss']
})

export class SoftwareCampaignListScreenComponent implements OnInit, OnDestroy {
  selectedCustomerSubscription: Subscription;
  selectedCustomerId;
  constructor(private router: Router, private packageVersionResourceService: PackageVersionResourceService,
    private campaignResourceService: CampaignDataResourceService,
    private intercom: IntercomService, private dialog: MatDialog,
    public menuService: MenuService
    ) { }
  packageDataSource = new MatTableDataSource<any>();
  campaignDataSource = new MatTableDataSource<any>();
  clickedCampaignId: any;

  filteredPackageDataSource: any;
  filteredCampaignDataSource: any;
  campaignDetails = [];
  packageDetails = [];
  loadingData: boolean = true;
  totalPackage = 0;
  selectedItems: any[] = [];
  isSelected: boolean = false;
  campaignId: any;
  isFetchingData: boolean = true;
  campaignDevices = [
    {
      "activationTime": "2022-03-29T07:31:40.352Z",
      "activeUpdate": true,
      "campaignId": 0,
      "deviceId": 0,
      "deviceUpdateId": "string",
      "expiryOn": "2022-03-29T07:31:40.352Z",
      "iotDeviceId": "string",
      "logicalDeviceId": "string",
      "manifestId": 0,
      "manifestTemplateId": 0,
      "scheduled": true,
      "srNo": "string",
      "startOn": "2022-03-29T07:31:40.352Z",
      "statusOn": "2022-03-29T07:31:40.352Z",
      "updateProcessed": true,
      "updateStatus": "UPDATE_AVAILABLE",
      "version": "string"
    }
  ]

  breadcrumb = "SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.DASHBOARD.SOFTWARE_CAMPAIGN_MANAGEMENT > CAMPAIGN"
  @ViewChild(ConfigTableComponent) configTable!: ConfigTableComponent;
  /*
    // jscpd:ignore-start
  */
  mainContentOptions = {
    createBtn: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.DASHBOARD.NEW_CAMPAIGN',
    tabs: ['Campaigns'],
    onCreateClicked: this.onNewCampaignClicked.bind(this),
    //onEditClicked: this.onEditClicked.bind(this),
    afterTabSelected: this.afterTabSelected.bind(this),
    permissions: [UserAuthority.CAMPAIGNS.CREATE_CAMPAIGN],
  };
  selectedCustomer: any;
  activeSlide: any;
  packageSearchModel: string;
  campaignSearchModel: string;

  PAGES = 1;
  PER_PAGE = 10;
  CURR_PAGE = 1;
  selectedPageSize: number = 10;
  pageSizeOptions = [
    { value: "5" },
    { value: "10" },
    { value: "15" },
    { value: "20" },
    { value: "25" }
  ];

  // pagination settings
  FILTER_PAGES = 1;
  FILTER_PER_PAGE = 10;
  FILTER_CURR_PAGE = 1;
  filter_selectedPageSize: number = 10;
  filter_pageSizeOptions = [
    { value: "5" },
    { value: "10" },
    { value: "15" },
    { value: "20" },
    { value: "25" }
  ];
  /*
   // jscpd:ignore-end
 */
  showApproveButton = false;
  authorities: any;

  headersFilters = [];
  headerFiltersDisplay = [];
  filterMap: { [key: string]: { field: string; value: string } } = {};
  sortList = [];

  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }

  ngOnInit(): void {
    this.intercom.setComponentState('lib-customer-selection-dropdown', COMPONENT_STATE.SHOW);
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data?.customerId
      this.getAllCampaigns();
      this.getCampaignDatawithFilter();
    });
    this.intercom.setSelectedModule("software-mgmt")

    this.selectedCustomer = this.intercom.getPersist('selectedCustomer');
    // this.getAllPackages();
    this.activeSlide = this.mainContentOptions.tabs[0];
    console.log("loadingData:", this.loadingData);
    console.log("Data Source Length:", this.campaignDataSource.data?.length);

  }
  
  onNewCampaignClicked() {
    this.router.navigateByUrl("/screens/remote-software-management/software-new-campaign");
  }

  afterTabSelected(label) {
    this.activeSlide = label;
    if (this.activeSlide === "Campaign") {
      this.getAllCampaigns();
      // this.breadcrumb = "Configuration Tables Campaign Management > Campaign"
    } else {
      //this.breadcrumb = "Configuration Tables Campaign Management > Packages"

    }
    this.campaignDataSource.data = [...this.campaignDataSource.data];
    this.packageDataSource.data = [...this.packageDataSource.data]

  }

  campaignRowClicked(event) {
    console.log("campaignRowClicked", event)


    this.campaignDataSource.data = [...this.campaignDataSource.data]

    console.log("datasource", this.campaignDataSource.data);
    this.router.navigateByUrl(`/screens/remote-software-management/software-details/${event.element.data.id}`);

  }

  getAllCampaigns() {
    this.campaignDetails = [];
    this.campaignDataSource.data = [];
    this.PAGES = 0;
    this.totalPackage = 0;
    this.isFetchingData = true;

    let customerId;
    customerId = this.selectedCustomerId;
    this.campaignResourceService.getAllCampaignDataByFilterCriteriaUsingPOST(
      {
        filterCriteria: `{\"$and\":[{\"customer_id\":${customerId}},{\"\content_type":\"SOFTWARE\"}]}`
      } as any, 0, 2000).subscribe((x: any) => {

        x.content.sort((a: any, b: any) => b.createdOn.localeCompare(a.createdOn));
        this.clickedCampaignId = x.content[0].campaignId;

        // this.campaignDataSource.data = x.content.map(x => {
        //   return {
        //     data: { id: x.campaignId },
        //     "SELECT": '',
        //     "SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.NAME": x.title,
        //     "SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.DESCRIPTION": (x.description === null || x.description === undefined) ? 'NA' : x.description,
        //     "SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.TARGET_DEVICE_TYPE": x.targetType,
        //     "SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.DEVICE_COUNT": x.deviceCount,
        //     "CAMPAIGN STATUS": x.status,
        //     "SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.CREATED_BY": x.createdBy,
        //     "SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.DATE": new Date(x.createdOn).toLocaleTimeString('en-US', { year: "numeric", month: "short", day: "numeric" })
        //   }
        // });

        // // here - Creating search headers
        // this.headersFilters = ['select', 'title', 'description', 'targetType', 'deviceCount', 'status', 'createdBy', 'createdOn'];
        // this.hideSpecificSearchInputField(this.headersFilters);

        // this.campaignDetails = this.campaignDataSource.data;
        // this.campaignDataSource.data = PaginationComponent.processPages(this.campaignDataSource.data, this.PAGES, this.PER_PAGE)
        // this.campaignDataSource.data = [...this.campaignDataSource.data]
        // this.PAGES = this.campaignDataSource.data.length;
        // this.totalPackage = this.campaignDetails.length;
        // this.anyCheckboxSelected();
        // this.onCheckClicked(this.clickedCampaignId);
      },
        (error) => {
          console.error("Error fetching campaign data:", error);
        },
        () => {
          this.isFetchingData = false;
        }
      );
  }



  afterSelectingPageSize(event) {
    this.selectedPageSize = event.value;
    this.campaignDataSource.data = PaginationComponent.processPages(this.campaignDetails, this.PAGES, this.selectedPageSize)
  }

  /*
    // jscpd:ignore-start
  */
  getAllPackages() {
    this.packageVersionResourceService.getPackageVersionBySearchCriteriaUsingPOST({ filter_criteria: "{\"content_type\":\"SOFTWARE\"}" } as any,this.selectedCustomerId,null, 'APPROVED', 0, 1000).subscribe((x: any) => {
      x.content.sort((a, b) => b.updatedOn.localeCompare(a.updatedOn));
      this.packageDetails = x.content;
      this.packageDataSource.data = this.packageDetails.map((x: any) => {
        return {
          "NAME": x.filename,
          "TARGET DEVICE TYPE": x.targetType,
          "EFFECTIVE DATE": new Date(x.activationTime), "CREATED BY": x.createdBy
        }

      })
      this.packageDataSource.data = [...this.packageDataSource.data]

    })
  }

  afterPageSelected(page: any) {
    this.CURR_PAGE = page;
  }

  updateSearchModel($event: string, type: string) {
    const text = $event.toLowerCase().trim();
    if (type === 'campaign') {
      if (text) {
        this.filteredCampaignDataSource = this.campaignDetails.filter((x: any) => {
          return x["SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.NAME"].toLowerCase().includes(text) ||
                 x["SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.DESCRIPTION"].toLowerCase().includes(text) ||
                 x["SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.TARGET_DEVICE_TYPE"].toLowerCase().includes(text) ||
                 x["CAMPAIGN STATUS"].toLowerCase().includes(text) ||
                 x["SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.CREATED_BY"].toLowerCase().includes(text) ||
                 x["SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.DATE"].toLowerCase().includes(text);
        });
      } else {
        this.filteredCampaignDataSource = this.campaignDetails;
      }

      // Update the main data source with the filtered results
      this.campaignDataSource.data = PaginationComponent.processPages(this.filteredCampaignDataSource, this.PAGES, this.PER_PAGE);
      this.campaignDataSource.data = [...this.campaignDataSource.data];
      this.PAGES = Math.ceil(this.filteredCampaignDataSource.length / this.PER_PAGE);
      this.totalPackage = this.filteredCampaignDataSource.length;

      // Reset current page to 1 when searching
      this.CURR_PAGE = 1;
    }
  }
   /*
      // jscpd:ignore-end
  */

  onCheckClicked(event) {
    console.log("this.onCheckClicked(clickedCampaignId)", event);
    const clickedCampaignId = event.data?.id;
    const isSelected = this.selectedItems.some(item => item.data.id === clickedCampaignId);

    if (!isSelected) {
      this.selectedItems.push({ data: { id: clickedCampaignId } });
    } else {
      this.selectedItems = this.selectedItems.filter(item => item.data.id !== clickedCampaignId);
    }
    console.log("Selected items:", this.selectedItems);
  }


  anyCheckboxSelected() {
    return this.selectedItems.length > 0;
  }

  approveButtonClick() {
    this.onApproveClick(this.selectedItems);
  }

  rejectButtonClick() {
    this.onRejectClick(this.selectedItems);
  }

  onApproveClick(selectedItems: any[]) {
    this.selectedItems = [];
    console.log('onApproveClick called', selectedItems);
    const dialogRefProcessing = this.dialog.open(PopupComponent, {
      data: {
        title: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.DASHBOARD.WAIT_WHILE_CAMPAIGN_APPROVE',
        description: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.DASHBOARD.PROCESSING',
        fileName: '',
        showLoading: true,
        type:TOASTER_TYPES.LOADING
      },
    });
    const campaignIds = selectedItems.filter(item => item.data.id !== undefined).map(item => (item.data.id));
    const campaignApprovalReqDTO: CampaignApprovalReqDTO = {
      campaignIds: campaignIds,
    };
    this.campaignResourceService.approvePendingCampaignsUsingPOST(campaignApprovalReqDTO, 'body').subscribe(
      (response) => {
        console.log('Campaigns approved:', response);
        dialogRefProcessing.close();
        const dialogRefSuccess = this.dialog.open(PopupComponent, {
          data: {
            title: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.DASHBOARD.SUCCESS',
            description: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.DASHBOARD.CAMPAIGN_APPROVED_SUCCESS',
            fileName: '',
            showLoading: false,
            type:TOASTER_TYPES.SUCCESS
          },
        });
        this.selectedItems = [];
        this.isSelected = false;
        setTimeout(() => {
          dialogRefSuccess.close();
        }, 3000);
        this.getAllCampaigns();
      },
      (error) => {
        console.error('Error occurred while approving campaigns:', error);
        dialogRefProcessing.close();
        this.handleError('SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.DASHBOARD.ERROR_DESC');
      }
    );
  }
  handleError(errorMessage: string) {
    const dialogRefError = this.dialog.open(PopupComponent, {
      data: {
        title: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.DASHBOARD.ERROR',
        description: errorMessage,
        showLoading: false,
        type: TOASTER_TYPES.ERROR
      },
    });
    
    setTimeout(() => {
      dialogRefError.close();
    }, 2000);
    this.getAllCampaigns();
  }

  /*
    // jscpd:ignore-start
 */
  onRejectClick(selectedItems: any[]) {
    this.selectedItems = [];
    console.log('onRejectClick called', selectedItems);
    const dialogRefProcessing = this.dialog.open(PopupComponent, {
      data: {
        title: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.DASHBOARD.WAIT_WHILE_CAMPAIGN_REJECT',
        description: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.DASHBOARD.PROCESSING',
        fileName: '',
        showLoading: true,
        type:TOASTER_TYPES.LOADING
      },
    });
    const campaignIds = selectedItems.filter(item => item.data.id !== undefined).map(item => (item.data.id));
    const campaignApprovalReqDTO: CampaignApprovalReqDTO = {
      campaignIds: campaignIds,
    };
    this.campaignResourceService.rejectPendingCampaignsUsingPOST(campaignApprovalReqDTO, 'body').subscribe(
      (response) => {
        console.log('Campaigns rejected:', response);
        dialogRefProcessing.close();
        const dialogRefSuccess = this.dialog.open(PopupComponent, {
          data: {
            title: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.DASHBOARD.SUCCESS',
            description: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.DASHBOARD.CAMPAIGN_REJECTED_SUCCESS',
            showLoading: false,
            type:TOASTER_TYPES.SUCCESS
          },
        });
        this.selectedItems = [];
        this.isSelected = false;
        setTimeout(() => {
          dialogRefSuccess.close();
        }, 3000);
        this.getAllCampaigns();
      },
      (error) => {
        console.error('Error occurred while rejecting campaigns:', error);
        dialogRefProcessing.close();
        this.handleError('SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.DASHBOARD.ERROR_REJECT_CAMPAIGN');
      }
    );
  }
  /*
    // jscpd:ignore-end
  */

  onSelectionChanged(isSelected: boolean) {
    this.isSelected = isSelected;
  }

  areCampaignsApprovedOrRejected(): boolean {
    return this.selectedItems.every(item => {
      return item.data.status === 'APPROVED' || item.data.status === 'REJECTED';
    });
  }

  ngAfterViewInit(): void {
    this.checkAuthorities();
  }
  
  checkAuthorities() {
    this.authorities = this.menuService.getClickedMenuItemAuthorities();
    this.showApproveButton = this.authorities.includes('campaigns:approve-campaign');
  }

  /*================================================
   new search and sort, Pagination functionality 
  ==================================================*/

  getCampaignDatawithFilter() {
    const customerId = this.selectedCustomerId;
    const reqPayload = {
      "contentType": "software",
      "customerId": customerId,
      "filterMap": this.filterMap,
      "page": {
        "page": (this.FILTER_CURR_PAGE - 1),
        "size": this.filter_selectedPageSize
      },
      "sortList": this.sortList
    }

    this.campaignResourceService.getAllCampaignDataByFilterCriteriaNewUsingPOST(reqPayload).subscribe(
      (response) => {
        this.campaignDataSource.data = [];
        this.clickedCampaignId = response.content[0].campaignId;
        this.campaignDataSource.data = response.content.map(x => {
          return {
            data: { id: x.campaignId },
            "SELECT": '',
            "SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.NAME": x.title,
            "SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.DESCRIPTION": (x.description === null || x.description === undefined) ? 'NA' : x.description,
            "SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.TARGET_DEVICE_TYPE": x.targetType,
            "SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.DEVICE_COUNT": x.deviceCount,
            "CAMPAIGN STATUS": x.status,
            "SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.CREATED_BY": x.createdBy,
            "SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.DATE": new Date(x.createdOn).toLocaleTimeString('en-US', { year: "numeric", month: "short", day: "numeric" })
          }
        });

        // here - Creating search headers
        this.headersFilters = ['select', 'title', 'description', 'targetType', 'deviceCount', 'status', 'createdBy', 'createdOn'];
        this.hideSpecificSearchInputField(this.headersFilters);

        this.campaignDetails = this.campaignDataSource.data;
        this.campaignDataSource.data = [...this.campaignDataSource.data];
        this.FILTER_PAGES = response?.totalPages;
        this.totalPackage = response?.totalElements;
        this.anyCheckboxSelected();
        this.onCheckClicked(this.clickedCampaignId);

      },
      (error) => {
        console.error("Error fetching campaign data:", error);
      }
    );
  }

  hideSpecificSearchInputField(tempHeaders) {
    this.headersFilters = this.headersFilters.map((x, i) => x + '_' + i);
    this.headerFiltersDisplay = tempHeaders.map((item, i) => {
      let tempObj = { displaySearch: false, columnName: item + '_' + i, searchWidthMedium: false };
      if (item === 'deviceCount') {
        tempObj = { displaySearch: false, columnName: item + '_' + i, searchWidthMedium: true }
      } else if (item !== 'select') {
        tempObj = { displaySearch: true, columnName: item + '_' + i, searchWidthMedium: false }
      }
      return tempObj;
    });
  }

  onSearch(response) {
    this.FILTER_CURR_PAGE = 1;
    this.createSearchPayload(response);
  }

  clearSearch(columnName) {
    const updatedColumn = columnName.substring(0, columnName.lastIndexOf('_'));
    this.createSearchPayload({ column: updatedColumn, searchString: '' })
  }

  // here we are calling child component method to clear all search fields
  clearAll() {
    this.configTable.clearAllSearchHeader();
    this.filterMap = {};
    this.sortList = [];
    this.getCampaignDatawithFilter();
  }

  createSearchPayload(response: { column: string; searchString: string }) {
    if (response?.column) {
      if (response.searchString !== '') {
        this.filterMap[response.column] = {
          field: response.column,
          value: response.searchString,
        };
      } else {
        delete this.filterMap[response.column];
      }
    }
    this.getCampaignDatawithFilter();
  }

  createSortPayload(event) {
    if (event?.direction != '') {
      this.sortList = [{ ...event }];
    } else {
      this.sortList = []
    }
    this.getCampaignDatawithFilter();
  }

  afterFilterPageSelected(page: any) {
    this.FILTER_CURR_PAGE = page;
    this.getCampaignDatawithFilter();
  }

  afterSelectingFilterPageSize(event) {
    this.filter_selectedPageSize = event.value;
    this.getCampaignDatawithFilter();
  }

}
