import { Component, OnDestroy, OnInit, Renderer2, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { PackageVersionResourceService, DeviceControllerService, MessageDataReqDTO, FileUploadRequestResourceService, PackageDataResourceService, AccountResourceService } from 'api-lib';
import { COMPONENT_STATE, ErrorHandlingService, IntercomService, MenuService, PaginationComponent, PopupComponent, UserAuthority } from 'common-lib';
import moment from 'moment';
import { TOASTER_TYPES } from 'common-lib';
import { HttpErrorResponse } from '@angular/common/http';
import { LocalStorageService } from 'common-lib';
import { debounceTime, forkJoin, Subject, Subscription } from 'rxjs';
import { PackageDataUpdateReqDTO } from 'api-lib/model/packageDataUpdateReqDTO';
import { MatDialog } from '@angular/material/dialog';
import { TranslateService } from '@ngx-translate/core';
import { MatSort } from '@angular/material/sort';


@Component({
  selector: 'lib-packages-screen',
  templateUrl: './packages-screen.component.html',
  styleUrls: ['./packages-screen.component.scss'],
})
export class PackagesScreenComponent implements OnInit, OnDestroy {

  THANK_YOU = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.THANK_YOU';
  PACKAGE_VERSION_UPDATED = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.PACKAGE_VERSION_UPDATED';
  PKG_DATE_UPDATED = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.PKG_DATE_UPDATED';
  PKG_VERSION_UPDATE = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.PKG_VERSION_UPDATE';
  PKG_DATE_FAILED = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.PKG_DATE_FAILED';
  DATA_NOT_FOUND = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.DATA_NOT_FOUND';
  NO_DATA = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.NO_DATA';


  selectedCustomerSubscription: Subscription;
  selectedCustomerId;
  searchSubject = new Subject<{ column: string; value: string }>();
  @ViewChild(MatSort) sortVar!: MatSort;

  constructor(
    private router: Router,
    public errorHandlingService: ErrorHandlingService,
    private intercom: IntercomService,
    public packageService: PackageVersionResourceService, private renderer: Renderer2,
    public deviceControllerService: DeviceControllerService, public fileUploadRequestService: FileUploadRequestResourceService,
    public packageDataService: PackageDataResourceService,
    private localStorageService: LocalStorageService,
    private queueService: AccountResourceService,
    private dialog: MatDialog,
    public menuService: MenuService,
    private translateService: TranslateService
  ) {
    this.searchSubject
      .pipe(debounceTime(500))
      .subscribe(({ column, value }) => {
        this.performSearch(column, value);
      });
  }
  displayedColumns: string[] = ['Action', 'Name', 'Description', 'Target Device', 'Status', 'Effective Date', 'Upload Information', ' '];
  defaultDisplayedColumn: string[] = ['Action', 'Name', 'Description', 'Target Device', 'Status', 'Effective Date', 'Upload Information', ' '];
  headersFilters = this.displayedColumns.map((x, i) => x+'_'+i);
  headerFiltersDisplay = [];
  searchText: { [key: string]: string } = {};
  // displayedColumns1: string[] = ['Search Action', 'Search Name', 'Search Description', 'Search Target Device', 'Search Status', 'Search Effective Date', 'Search Upload Information'];

  packageVersion: any;
  // moment: any = moment_;
  dataSource = [];
  dataSource1 = [];
  selectedDevice;
  content;
  /*
   // jscpd:ignore-start
 */
  selectedPackageVersionId: number;
  CURR_PAGE = 1;
  PAGES = 1;
  PER_PAGE = 10;
  selectedRow = null;
  show: number = 0;
  isCompValid: boolean = true;
  showC = false;
  isDesc: boolean = false;
  breadHeight = 0;
  deviceData: any = [];
  packageName = '';
  searchQuery: string = '';
  /*
    // jscpd:ignore-end
  */
  totalPackage = 0;
  selectedPageSize: number = 10;
  pageSizeOptions = [
    {
      value: "5"
    },
    {
      value: "10"
    },
    {
      value: "15"
    },
    {
      value: "20"
    },
    {
      value: "25"
    }
  ];

  headerRow1 = ['header1'];

  isHierarchyDisabled = false;
  packageOptions = [
    {
      key: "SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.ACTION",
      value: 'Action',
      selected: true
    },
    {
      key: "SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.NAME",
      value: 'Name',
      selected: true
    },
    {
      key: "SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.DESCRIPTION",
      value: 'Description',
      selected: true
    },
    {
      key: "SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.TARGET_DEVICE",
      value: 'Target Device',
      selected: true
    },
    {
      key: "SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.STATUS",
      value: 'Status',
      selected: true
    },
    {
      key: "SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.EFFECTIVE_DATE",
      value: 'Effective Date',
      selected: true
    },
    {
      key: "SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.UPLOAD_INFORMATION",
      value: 'Upload Information',
      selected: true
    },
    {
      key: "SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.DOWNLOAD",
      value: ' ',
      selected: true
    },
    {
      key: "SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.CREATED_BY",
      value: 'Created By'
    },
    {
      key: "SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.ACTION_TAKEN_BY",
      value: 'Action Taken By'
    }
  ];
  selectedtableColumns: any;
  selectedTableColumn: any = "7 : Values Selected";
  selectedFacility: 1;
  showMtCheckbox = true;
  isSelected: boolean = false;
  selectedPackage = this.displayedColumns;
  loggedUser;
  selectedItems: any[] = [];
  packageData = [
    { Status: 'Pending', isSelected: false },
    { Status: 'Approved', isSelected: false },
    { Status: 'Rejected', isSelected: false }
  ];
  isActionColumnVisible: boolean = false; // Flag to determine the visibility of the 'Action' column
  userAuthorities: any;
  public loading = false;
  showMenuButtons = false;
  authorities: any;
  showRadioButton = false;
  showPackageButton = false;
  showCreateButton = false;
  showUploadButton = false;
  createPermission: string = UserAuthority.PACKAGES.CREATE_PACKAGES;
  uploadPermission: string = UserAuthority.PACKAGES.UPLOAD_CONTENT;

  onUploadFileClicked() {
    this.router.navigateByUrl('/screens/remote-software-managements/new');
  }

  /*
    // jscpd:ignore-start
  */
  onCreateBundleClicked() {
    this.router.navigateByUrl('/screens/remote-software-managements/binary');
  }

  showCalender(element) {
    if (this.selectedRow === element) {
      this.show = element.Id;
    } else {
      this.show = 0;
    }
  }

  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }

  ngOnInit(): void {
    this.intercom.setComponentState('lib-customer-selection-dropdown', COMPONENT_STATE.SHOW);
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data?.customerId;
      if (this.selectedCustomerId) {
        this.onRadioPackageclick();
      }
    });
    console.log("ngoninit called")
    this.queueService.getAccountDetailsUsingGET().subscribe((userDetails: any) => {
      // Extract the queue name from the API response
      this.userAuthorities = userDetails.authorities;
      console.log('Authorities:', this.userAuthorities);

      // Set the queue name in the QueueService for global access

      // Subscribe to the WebSocket channel using the obtained queue name

    });
    if (this.localStorageService.getItem('authTokens') !== null && this.localStorageService.getItem('userData') !== null) {
      this.loggedUser = JSON.parse(this.localStorageService.getItem('userData'));
    }
    this.intercom.setSelectedModule('software-mgmt');
    // this.getPackagesData();
    this.breadHeight = this.intercom.getPersist('breadHeight');

    this.selectedtableColumns = this.defaultDisplayedColumn.join(',');
    this.packageOptions = this.packageOptions.map(opt => ({
      ...opt,
      selected: this.defaultDisplayedColumn.includes(opt.value)
    }));

    // hide search input for specific columns
    this.hideSpecificSearchInputField();
  }
  /*
    // jscpd:ignore-end
  */


  /*
  // jscpd:ignore-start
*/
  afterPageSelected(page) {
    console.log(page);
    this.CURR_PAGE = page;
  }

  hideSpecificSearchInputField() {
    this.headerFiltersDisplay = this.displayedColumns.map((item, i) => {
      let tempObj = { displaySearch: false, columnName: item + '_' + i };
      if (item !== ' ' && item !== 'Action') {
        tempObj = { displaySearch: true, columnName: item + '_' + i }
      }
      return tempObj;
    });
  }


  /*============================================================== 
  Reset search header and display array
  because when we use Data View - Columns are newly added and removed based on that 
  we need to display search input header field, hence we are doing reset and calling 
  hideSpecificSearchInputField() again
  ================================================================*/

  resetSearchHeaderAndDisplay() {
    this.headersFilters = [];
    this.headerFiltersDisplay = [];
    this.headersFilters = this.displayedColumns.map((x, i) => x+'_'+i);
    this.hideSpecificSearchInputField();
  }

  onAddToCampaignClicked() {
    const updated_thank_you = this.translateService.instant(this.THANK_YOU);

    this.intercom
      .showToaster(' ', updated_thank_you, TOASTER_TYPES.ERROR);
  }

  onExternalLinkClicked(element) {
    console.log(element);
    this.intercom.setPersist('selectedPackage', element);
    this.router.navigateByUrl(`/screens/remote-software-managements/details/${element.Id}`);
  }

  mouseEnter(row) {
    this.selectedRow = row;
  }

  mouseLeave(row) {
    this.selectedRow = null;
  }
  /*
    // jscpd:ignore-end
  */

  mapPackageDetails(contents) {
    return contents.map(x => {
      return {
        'Name': x.title,
        'Description': x.description || x.targetType,
        'Target Device': x.targetType,
        'Status': x.packageApprovalStatus,
        'Effective Date': x.activationTime,
        'Upload Information': x.uploadInformation || x.version,
        "Created By": x.createdBy,
        "Action Taken By": x.actionTakenBy,
        Id: x.packageVersionId,
        data: x,
        packageDataId: x.packageDataId
      };
    });
  }

  /*
    // jscpd:ignore-start
  */
  getPackagesData() {
    const params = { filter_criteria: '{"content_type":"SOFTWARE"}' };
    this.packageService.getPackageVersionBySearchCriteriaUsingPOST(params as any, this.selectedCustomerId, null, null, 0, 1000).subscribe((data: any) => {
      this.content = this.content = this.mapPackageDetails(data.content);

      this.content.sort((a, b) => b.data.updatedOn.localeCompare(a.data.updatedOn));
      this.dataSource1 = this.content; // Stored for sorting
      this.dataSource = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
      this.PAGES = this.dataSource.length;
      this.totalPackage = this.content.length;
    });
  }
  /*
      // jscpd:ignore-end
  */

  /*
      // jscpd:ignore-start
  */
  sort(property) {
    this.isDesc = !this.isDesc; //change the direction      
    let direction = this.isDesc ? 1 : -1;
    if (property == 'DATE') {
      this.dataSource1.sort((a, b) => {
        let aDate = new Date(a['DATE']).toISOString();
        let bDate = new Date(b['DATE']).toISOString();
        if (direction === -1) {
          return bDate.localeCompare(aDate);
        } else {
          return aDate.localeCompare(bDate);
        }
      });
    } else {
      this.dataSource1.sort(function (a, b) {
        if (a[property] < b[property]) {
          return -1 * direction;
        }
        else if (a[property] > b[property]) {
          return 1 * direction;
        }
        else {
          return 0;
        }
      });
    }
    this.dataSource1 = [...this.dataSource1]
    this.dataSource = PaginationComponent.processPages(this.dataSource1, this.PAGES, this.PER_PAGE)
  }
  /*
      // jscpd:ignore-end
  */

  /*
      // jscpd:ignore-start
    */
  afterDateSelected(event: any) {
    const updated_package_version_updated = this.translateService.instant(this.PACKAGE_VERSION_UPDATED);
    const updated_pkg_date_updated = this.translateService.instant(this.PKG_DATE_UPDATED);
    const updated_pkg_version_update = this.translateService.instant(this.PKG_VERSION_UPDATE);
    const updated_pkg_date_failed = this.translateService.instant(this.PKG_DATE_FAILED);

    console.log(event);
    console.log(this.selectedRow);
    let payload = {
      "activationTime": event,//event+"T18:12:05.415Z",
      "description": this.selectedRow.Description,
      "packageVersionId": this.selectedRow.Id
    }
    this.packageService.updatePackageVersionUsingPUT(payload).subscribe(data => {
      console.log("Updated date for : " + payload.packageVersionId);
      this.intercom.showToaster(updated_package_version_updated, updated_pkg_date_updated, TOASTER_TYPES.SUCCESS);
      this.show = 0;
      this.getPackagesData();
    }, error => {
      this.intercom.showToaster(updated_pkg_version_update, updated_pkg_date_failed, TOASTER_TYPES.ERROR);
    });
  }
  /*
    // jscpd:ignore-end
  */

  /*
    // jscpd:ignore-start
  */
  closeCalc(event: any) {
    this.show = 0;
  }

  getDevicesWithPkgVersionId(element) {
    this.packageName = element.Name;
    const selectedCustomer = this.intercom.getPersist('selectedCustomer');
    this.deviceControllerService.getDevicesWithPkgVersionIdUsingGET(selectedCustomer.customerId, element.data.packageVersionId).subscribe((data: any) => {
      this.deviceData = data.content;
    });
  }

  downloadPackage(file) {
    const updated_data_not_found = this.translateService.instant(this.DATA_NOT_FOUND);
    const updated_no_data = this.translateService.instant(this.NO_DATA);

    this.fileUploadRequestService.downloadPackageUsingGET(file.data.packageVersionId).subscribe(resp => {
      const link = this.renderer.createElement('a');
      link.setAttribute('target', '_blank');
      link.setAttribute('href', resp['downloadUrl']);
      window.open(resp['downloadUrl'], "_blank");
    }, error => {
      this.intercom.showToaster(updated_data_not_found, updated_no_data, TOASTER_TYPES.ERROR);
    });
  }
  /*
    // jscpd:ignore-end
  */

  getStatusColor(status: string): string {
    const statusColorMap = {
      'pending': '#FFBF00',
      'approved': '#00B918',
      'rejected': '#DF1E16'
    };
    const defaultColor = 'gray'; // Default color if status doesn't match any mapping
    return statusColorMap[status.toLowerCase()] || defaultColor;
  }

  /*
    // jscpd:ignore-start
  */
  getCircleStyles(status: string): string {
    const circleColor = this.getStatusColor(status);
    if (circleColor) {
      return `width: 12px; height: 12px; border-radius: 50%; background-color: ${circleColor}; margin-right: 10px;`;
    } else {
      return '';
    }
  }

  applySearch() {
    if (this.searchQuery.trim() === '') {
      this.content = this.dataSource1; // Reset to original data when search query is empty
    } else {
      const searchTerm = this.searchQuery.toLowerCase();
      this.content = this.dataSource1.filter(item =>
        item.Name.toLowerCase().includes(searchTerm) ||
        item.Description.toLowerCase().includes(searchTerm) ||
        item['Target Device'].toLowerCase().includes(searchTerm)
      );
    }
    this.totalPackage = this.content.length; // Update the total package count
    this.PAGES = Math.ceil(this.content.length / this.PER_PAGE);
    this.CURR_PAGE = 1; // Reset to first page when search query changes
    this.dataSource = PaginationComponent.processPages(this.content, this.CURR_PAGE, this.PER_PAGE);
  }
  /*
   // jscpd:ignore-end
 */

  afterSelectingPageSize(event) {
    this.selectedPageSize = event.value;
    this.dataSource = PaginationComponent.processPages(this.content, this.PAGES, this.selectedPageSize)
  }

  afterSelectingDropdown(event) {
    if (event) {
      this.displayedColumns = [...event.split(',')];
      // reset search header filter array and filter display array
      this.resetSearchHeaderAndDisplay();
    } else {
      this.displayedColumns = [...this.defaultDisplayedColumn];
      console.log("this.displayedColumns--- ELSE",this.displayedColumns);
    }
  }

  onRadioPackageclick() {
    this.searchQuery = '';
    const params = { filter_criteria: '{"content_type":"SOFTWARE"}' };
    this.packageService.getPackageVersionBySearchCriteriaUsingPOST(params as any, this.selectedCustomerId, null, null, 0, 1000).subscribe((data: any) => {
      this.content = this.content = this.mapPackageDetails(data.content);
      this.content.sort((a, b) => b.data.updatedOn.localeCompare(a.data.updatedOn));
      this.dataSource1 = this.content; // Stored for sorting
      this.dataSource = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
      this.PAGES = this.dataSource.length;
      this.totalPackage = this.content.length;
      console.log("data", data);
      console.log("Transformed content array:", this.content);
      this.selectedPackageVersionId = this.content[0].Id; // Assuming you want to select the first package version by default
      // console.log('Package Version Object:',this.content[0]?.packageVersionId);
      this.anyCheckboxSelected();
    });
    this.anyCheckboxSelected();
  }

  /*
    // jscpd:ignore-start
  */
  onMypkgclicked() {
    const params = { filter_criteria: '{"content_type":"SOFTWARE"}' };
    this.packageService.getPackageVersionBySearchCriteriaUsingPOST(params as any, this.selectedCustomerId, null, null, 0, 1000).subscribe((data: any) => {
      console.log("packagedata", data.content);
      this.content = data.content
        .filter(x => x.createdBy === this.loggedUser.login) // Filter by "Created By"
        .map(x => {
          return {
            'Name': x.title,
            'Description': x.description || x.targetType,
            'Target Device': x.targetType,
            'Status': x.packageApprovalStatus,
            'Effective Date': x.activationTime,
            'Upload Information': x.uploadInformation || x.version,
            "Created By": x.createdBy,
            "Action Taken By": x.actionTakenBy,
            Id: x.packageVersionId,
            data: x,
            packageDataId: x.packageDataId
          };
        });

      this.content.sort((a, b) => b.data.updatedOn.localeCompare(a.data.updatedOn));
      this.dataSource1 = this.content; // Stored for sorting
      this.dataSource = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
      this.PAGES = this.dataSource.length;
      this.totalPackage = this.content.length;
    });
  }
  /*
    // jscpd:ignore-end
  */


  approveButtonClick() {
    this.onApproveClicked(this.selectedItems);
  }

  rejectButtonClick() {
    this.onRejectClicked(this.selectedItems);
  }

  onApproveClicked(selectedItems: any[]) {
    const dialogRefProcessing = this.dialog.open(PopupComponent, {
      data: {
        title: 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.WAIT_WHILE_PKG_APPROVE',
        description: 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.PROCESSING',
        fileName: '',
        showLoading: true,
        type: TOASTER_TYPES.LOADING
      },
    });

    const requests = selectedItems.map(item => {
      console.log("mapping", item.packageDataId);
      const packageIds = [item.packageDataId];
      const pkgDataUpdateReqDTO: PackageDataUpdateReqDTO = {
        packageDataIds: packageIds,
        packageStatus: 'approved',
      };
      return this.packageDataService.updateStatusForMultiplePackageDataUsingPUT(pkgDataUpdateReqDTO, 'body');
    });

    forkJoin(requests).subscribe(
      (responses: any[]) => {
        console.log('Package approved:', responses);
        dialogRefProcessing.close();
        const dialogRefSuccess = this.dialog.open(PopupComponent, {
          data: {
            title: 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.SUCCESS',
            description: 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.PKG_APPROVED_SUCCESS',
            fileName: '',
            showLoading: false,
            type: TOASTER_TYPES.SUCCESS
          },
        });
        this.selectedItems = [];
        this.isSelected = false;
        setTimeout(() => {
          dialogRefSuccess.close();
        }, 3000);

        this.onRadioPackageclick();
      },
      (error) => {
        console.error('Error occurred while approving package versions:', error);
        dialogRefProcessing.close();
        const dialogRefError = this.dialog.open(PopupComponent, {
          data: {
            title: 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.ERROR',
            description: 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.ERROR_APPROVE_PKG',
            showLoading: false,
            type: TOASTER_TYPES.ERROR
          },
        });
        setTimeout(() => {
          dialogRefError.close();
        }, 2000);
      }
    );
  }

  onRejectClicked(selectedItems: any[]) {
    const dialogRefProcessing = this.dialog.open(PopupComponent, {
      data: {
        title: 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.WAIT_WHILE_PKG_REJECT',
        description: 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.PROCESSING',
        showLoading: true,
        type: TOASTER_TYPES.LOADING
      },
    });

    const requests = selectedItems.map(item => {
      const packageIds = [item.packageDataId];
      const pkgDataUpdateReqDTO: PackageDataUpdateReqDTO = {
        packageDataIds: packageIds,
        packageStatus: 'rejected'
      };
      return this.packageDataService.updateStatusForMultiplePackageDataUsingPUT(pkgDataUpdateReqDTO, 'body');
    });

    forkJoin(requests).subscribe(
      (responses: any[]) => {
        console.log('Package rejected:', responses);
        dialogRefProcessing.close();
        const dialogRefSuccess = this.dialog.open(PopupComponent, {
          data: {
            title: 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.SUCCESS',
            description: 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.PKG_REJECTED_SUCCESS',
            showLoading: false,
            type: TOASTER_TYPES.SUCCESS
          },
        });
        this.selectedItems = [];
        this.isSelected = false;
        setTimeout(() => {
          dialogRefSuccess.close();
        }, 4000);

        this.onRadioPackageclick();
      },
      (error) => {
        console.error('Error occurred while rejecting package versions:', error);
        dialogRefProcessing.close();
        const dialogRefError = this.dialog.open(PopupComponent, {
          data: {
            title: 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.ERROR',
            description: 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.ERROR_REJECT_PKG',
            showLoading: false,
            type: TOASTER_TYPES.ERROR
          },
        });
        setTimeout(() => {
          dialogRefError.close();
        }, 2000);
      }
    );
  }


  toggleSelection(element: any) {
    element.isSelected = !element.isSelected;
    if (element.isSelected) {
      this.selectedItems.push(element);
    } else {
      const index = this.selectedItems.indexOf(element);
      if (index !== -1) {
        this.selectedItems.splice(index, 1);
      }
    }

  }

  anyCheckboxSelected() {
    return this.selectedItems.length > 0;
  }

  isCheckboxVisible(status: string): boolean {
    const isPending = status.toLowerCase() === 'pending';
    // const hasApprovePackageAuthority = this.hasPackageApproveAuthority(); // Call your function to check authority

    return isPending;
  }


  // hasPackageApproveAuthority(): boolean {
  //   // Check if 'package-approve-pkg' authority is present in the user's authorities
  //   return this.userAuthorities && this.userAuthorities.includes('packages:approve-package');
  // }

  ngAfterViewInit(): void {
    this.checkAuthorities();
  }

  checkAuthorities() {
    this.authorities = this.menuService.getClickedMenuItemAuthorities();
    console.log("Authorities", this.authorities);
    this.showRadioButton = this.authorities.includes('packages:view-all-packages');
    this.showPackageButton = this.authorities.includes('packages:view-packages');
    this.showCreateButton = this.authorities.includes('packages:create-package');
    this.showUploadButton = this.authorities.includes('packages:upload-content');
    this.showMenuButtons = this.authorities.includes('packages:approve-package');
  }


  // when user search anything from input field
  onSearch(event: Event, column: string): void {
    const inputValue = (event.target as HTMLInputElement).value;
    this.searchSubject.next({ column, value: inputValue });
  }

  performSearch(column: string, value: string): void {
    if (value !== '') {
      value = value.replace(/^\s+/, '');
      if (value.length >= 3) {
        const selectedColumn = column.slice(0, column.lastIndexOf('_'));
        console.log('seleted columns + its value', selectedColumn + ' ' + value);
      }
    } else if (value === '') {
      console.log('seleted columns + its value', column + ' ' + value);
    }
  }

  // when user sort data
  sortData(event) {
    console.log('event', event);
  }

  // when user clicks on clear button
  clearSearch(columnName: string) {
    this.searchText[columnName] = '';
    this.performSearch(columnName, '');
  }

  // when user clicks on clear all search field
  clearAllSearchHeader() {
    this.sortVar.active = '';
    this.sortVar.direction = '';
    this.sortVar.sortChange.emit();
    Object.keys(this.searchText).forEach(key => this.searchText[key] = '');
  }

}
