import { Component, OnInit, Renderer2, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ConfigDataResourceService, PackageVersionResourceService, ConfigCampaignResourceService } from 'api-lib-poc';
import { ErrorHandlingService, IntercomService, PaginationComponent, PopupComponent, TimezoneService, UserAuthority, UserPermissionService } from 'common-lib';
import * as moment_ from 'moment';
import { TOASTER_TYPES } from 'common-lib';
import { MatDialog } from '@angular/material/dialog';
import { NgxSpinnerService } from 'ngx-spinner';
import { UserAuthorityPaccarPoc } from 'projects/common-lib/src/lib/kpit-component/enums/user-authority-paccar-poc';
@Component({
  selector: "lib-config-table-view",
  templateUrl: "./config-table-view.component.html",
  styleUrls: ["./config-table-view.component.scss"],
})
export class ConfigTableViewComponent implements OnInit {
  searchQuery: string = "";
    @ViewChild('campPgnCmp') elPagination: any

  approveDLConfigAuthority =
    UserAuthorityPaccarPoc.DL_CONFIGURATION.APPROVE_DATA_LOGGING_CONFIGS;

  constructor(
    private router: Router,
    private dialog: MatDialog,
    private timezoneService: TimezoneService,
    public errorHandlingService: ErrorHandlingService,
    private intercom: IntercomService,
    private renderer: Renderer2,
    public packageService: PackageVersionResourceService,
    private configDataResourceService: ConfigDataResourceService,
    public configCampaignResourceService: ConfigCampaignResourceService,
    private spinnerService: NgxSpinnerService,
    private userPermissionService: UserPermissionService,
  ) {}

  tabOptions = {
    tabs: ["Available Configurations", "Applied Configurations"],
  };
  activeTab = "Available Configurations";
  fetchingData: boolean = true;
  moment: any = moment_;
  dataSource = [];
  dataSource1 = [];
  selectedDevice;
  content;
  packageSearchModel: string;
  selectedRow = null;
  show: number;
  isCompValid: boolean = true;
  showC = false;
  isDesc: boolean = false;
  breadHeight = 0;
  deviceData: any = [];
  packageName = "";
  sortCondition: any = [];
  searchCondition: any = {};


  // search sort variables
  customAppliedTableColumns: any = [
    { field: "noFilter", visible: true, width: "0px" },
    { field: "select", visible: true, width: "0px" },
    {
      field: "configId",
      header: "Configuration ID",
      sortable: false,
      searchable: false,
      visible: true,
      width:'150px'
    },
    {
      field: "configurationName",
      header: "Name",
      sortable: false,
      searchable: false,
      visible: true,
    },
    {
      field: "targetVehicleType",
      header: "Target Vehicle Type",
      sortable: false,
      searchable: false,
      visible: true,
    },
    {
      field: "configurationType",
      header: "Configuration Type",
      sortable: false,
      searchable: false,
      visible: true,
    },
    {
      field: "campaignName",
      header: "Campaign Name",
      sortable: false,
      searchable: false,
      visible: true,
    },
    {
      field: "configCreatedBy",
      header: "Configuration Created By",
      sortable: false,
      searchable: false,
      visible: true,
    },
    {
      field: "campaignCreatedOn",
      header: "Campaign Created ON",
      sortable: false,
      searchable: false,
      visible: true,
    },
    {
      field: "download",
      header: "Download",
      sortable: false,
      searchable: false,
      visible: true,
      customTemplate: 'download'
    },
  ];

  customAvailableTableColumns: any = [
    { field: "noFilter", visible: true, width: "0px" },
    { field: "select", visible: true, width: "80px" },
    {
      field: "id",
      header: "Configuration ID",
      sortable: true,
      searchable: true,
      visible: true,
      width:'150px'
    },
    {
      field: "configName",
      header: "Name",
      sortable: true,
      searchable: true,
      visible: true,
      width:'200px'
    },
    {
      field: "vehicleType",
      header: "Target Vehicle Type",
      sortable: true,
      searchable: true,
      visible: true,
    },
    {
      field: "configType",
      header: "Configuration Type",
      sortable: true,
      searchable: true,
      visible: true,
    },
    {
      field: "configDataStatus",
      header: "Status",
      sortable: true,
      searchable: true,
      visible: true,
      customTemplate: 'campaign-status'
    },
    {
      field: "receivedAt",
      header: "Received At",
      sortable: true,
      searchable: false,
      visible: true,
    },
    {
      field: "actionTakenBy",
      header: "Action Taken By",
      sortable: true,
      searchable: true,
      visible: true,
    },
    {
      field: "createdAt",
      header: "Created At",
      sortable: true,
      searchable: true,
      visible: false,
    },
    {
      field: "actionTakenAt",
      header: "Action Taken At",
      sortable: true,
      searchable: true,
      visible: false,
    },
    {
      field: "remark",
      header: "Remark",
      sortable: true,
      searchable: true,
      visible: false,
    },
    {
      field: "download",
      header: "Download",
      sortable: false,
      searchable: false,
      visible: true,
      customTemplate: 'download'
    },
    {
      field: "action",
      header: "Action",
      sortable: false,
      searchable: false,
      visible: true,
      customTemplate: 'config-campaign-action' 
    },
  ];

  customTable = this.customAvailableTableColumns;

  PAGES = 1;
  PER_PAGE = 10;
  CURR_PAGE = 1;
  // selectedPageSize: number;
  // pageSizeOptions = [];
  totalPackage = 0;
  configOptions = [
    {
      key: "Name",
      value: "Name",
      selected: true,
    },
    {
      key: "Configuration ID",
      value: "Configuration ID",
      selected: true,
    },
    {
      key: "Target Vehicle Type",
      value: "Target Vehicle Type",
      selected: true,
    },
    {
      key: "Configuration Type",
      value: "Configuration Type",
      selected: true,
    },
    {
      key: "Status",
      value: "Status",
      selected: true,
    },
    {
      key: "Received At",
      value: "Received At",
      selected: true,
    },
    {
      key: "Action Taken By",
      value: "Action Taken By",
      selected: true,
    },
    {
      key: "Created At",
      value: "Created At",
      selected: false,
    },
    {
      key: "Action Taken At",
      value: "Action Taken At",
      selected: false,
    },
    {
      key: "Remark",
      value: "Remark",
      selected: false,
    },
    {
      key: "Download",
      value: "Download",
      selected: true,
    },
    {
      key: "Action",
      value: "Action",
      selected: true,
    },
  ];
  defaultCols: string[] = [
    "Configuration ID",
    "Name",
    "Target Vehicle Type",
    "Configuration Type",
    "Status",
    "Received At",
    "Action Taken By",
    "Download",
    "Action",
  ];
  displayedColumns: string[] = this.defaultCols;

  onPackageClicked() {
    this.router.navigateByUrl(
      "/screens/campaign-management/upload-table-package"
    );
  }

  showCalender(element) {
    if (this.selectedRow === element) {
      this.show = element.Id;
    } else {
      this.show = 0;
    }
  }

  ngOnInit(): void {
    if(!this.userPermissionService.checkAuthority(this.approveDLConfigAuthority)){
      this.customAvailableTableColumns.forEach((item) => {
        if(item.field == 'action'){
          item.visible = false;
        }
      })
    }
    this.spinnerService.show();
    this.intercom.setSelectedModule("campaign-mgmt");
    this.getAvailableConfigurations();
    this.breadHeight = this.intercom.getPersist("breadHeight");
  }


  onAddToCampaignClicked() {
    this.intercom.showToaster(
      " ",
      `Thank you for adding the package for campaign creation.
         This feature is not available right now,
         This will be available super soon! Thanks you !`,
      TOASTER_TYPES.ERROR
    );
  }

  mouseEnter(row) {
    this.selectedRow = row;
  }

  mouseLeave(row) {
    this.selectedRow = null;
  }

  getAvailableConfigurations() {
    this.content = [];
    this.dataSource = [];
    this.dataSource1 = [];
    this.fetchingData = true;
    let payload = {
      "filterMap":this.searchCondition,"page":{"page":this.CURR_PAGE -1,"size":this.PER_PAGE},"sortList":[...this.sortCondition]}
    this.configDataResourceService
      .getActiveConfigDataByFilterCriteriaSortUsingPOST(payload)
      .subscribe(
        (data: any) => {
          this.fetchingData = false;
          data.content.sort((a: any, b: any) =>
            b.receivedAt.localeCompare(a.receivedAt)
          );
          this.content = data.content.map((x) => {
            return {
              'configName': x.configName || "-",
              "id": x.configDataId || "-",
              "vehicleType": x.vehicleType || "-",
              "configType": x.configType || "-",
              configDataStatus: x.configDataStatus || "-",
              "receivedAt":  x.receivedAt?this.timezoneService.formatDateToString(
                x.receivedAt
              ):'-',
              "actionTakenBy": x.actionTakenBy || '-',
              "createdAt":  x.createdAt?this.timezoneService.formatDateToString(
                x.createdAt
              ):'-',
              "actionTakenAt":  x.actionTakenAt?this.timezoneService.formatDateToString(
                x.actionTakenAt
              ): '-',
              remark: x.remark || "-",
              Id: x.configDataId || "-",
              data: x,
            };
          });
          this.dataSource1 = this.content; // Stored for sorting
          this.PAGES = data.totalPages;
          this.totalPackage = this.content.length;
          this.spinnerService.hide();
        },
        (error) => {
          this.spinnerService.hide();
          this.fetchingData = false;
          this.content = [];
          this.dataSource = [];
          this.dataSource1 = [];
          this.PAGES = 1;
        }
      );
  }

  getAppliedConfigurations() {
    this.content = [];
    this.dataSource = [];
    this.dataSource1 = [];
    this.fetchingData = true;
    this.configCampaignResourceService
      .getAppliedConfigDetailsUsingGET(this.CURR_PAGE-1, this.PER_PAGE)
      .subscribe(
        (data: any) => {
          this.fetchingData = false;
          this.content = data.content.map((x) => {
            return {
              configurationName: x.configurationName || '-',
              "configId": x.configId || '-',
              "targetVehicleType": x.targetVehicleType || '-',
              "configurationType": x.configurationType || '-',
              "campaignName": x.campaignName || '-',
              "configCreatedBy": x.configCreatedBy || '-',
              "campaignCreatedOn":   x.campaignCreatedOn?this.timezoneService.formatDateToString(
                x.campaignCreatedOn
              ): '-',
              download: "",
              Id: x.configId || '-',
              data: x,
            };
          });
          this.dataSource1 = this.content; // Stored for sorting
          this.PAGES = data.totalPages;
          this.totalPackage = this.content.length;
        },
        (error) => {
          this.fetchingData = false;
          this.content = [];
          this.dataSource = [];
          this.dataSource1 = [];
          this.PAGES = 1;
        }
      );
  }

  sort(property) {
    this.isDesc = !this.isDesc; //change the direction
    let direction = this.isDesc ? 1 : -1;
    if (property == "DATE") {
      this.dataSource1.sort((a, b) => {
        let aDate = new Date(a["DATE"]).toISOString();
        let bDate = new Date(b["DATE"]).toISOString();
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
        } else if (a[property] > b[property]) {
          return 1 * direction;
        } else {
          return 0;
        }
      });
    }
    this.dataSource1 = [...this.dataSource1];
    this.dataSource = PaginationComponent.processPages(
      this.dataSource1,
      this.PAGES,
      this.PER_PAGE
    );
  }

  public openConfirmationDialog(
    title: string,
    message: string,
    subHeading: string,
    callback: (reason) => void
  ) {
    const dialogRef = this.dialog.open(PopupComponent, {
      data: {
        title: title,
        description: message,
        progressTitle: "",
        showLoading: false,
        showCompleted: false,
        showConfirm: true,
        showInput: true,
        subHeading: subHeading,
        type: TOASTER_TYPES.CONFIRMATION,
      },
      disableClose: true,
    });

    dialogRef
      .afterClosed()
      .subscribe((result: { confirmed: boolean; reason?: string; data }) => {
        if (result && result.confirmed) {
          callback(result);
        }
      });
  }

  approveRejectConfigProcess(data, action, result) {
    const message =
      action === "approved"
        ? "Please wait while config data is approving"
        : "Please wait while config data is rejecting";
    const dialogRefProcessing = this.dialog.open(PopupComponent, {
      data: {
        title: message,
        description: "Processing…",
        progressTitle: "",
        showLoading: true,
        type: TOASTER_TYPES.LOADING,
      },
    });
    if (data) {
      const reqJSON = {
        configDataStatus: action,
        id: data.Id,
        remark: result.reason,
      };
      this.configDataResourceService
        .approveRejectConfigDataDetailsUsingPOST(reqJSON)
        .subscribe(
          (data: any) => {
            if (data.configDataStatus !== "INVALID") {
              this.onApproveRejectSuccess(dialogRefProcessing, action);
            } else {
              this.onInvalidConfigError(dialogRefProcessing, data);
            }
          },
          (error) => this.onApproveRejectError(dialogRefProcessing, action)
        );
    }
  }

  onApproveRejectClick(data, action) {
    const confirmationMessage =
      action === "approved"
        ? `Are you sure you want to Approve this config?`
        : `Are you sure you want to Reject this config?`;
    const title = action === "approved" ? "Approval" : "Rejection";
    this.openConfirmationDialog(
      `Confirm Config data ${title}`,
      confirmationMessage,
      `Reasons for ${title} / Remarks*`,
      (result) => {
        this.approveRejectConfigProcess(data, action, result);
      }
    );
  }

  onApproveRejectSuccess(dialogRefProcessing, action) {
    dialogRefProcessing.close();
    const dialogRefSuccess = this.dialog.open(PopupComponent, {
      data: {
        title: "Success",
        description: `Config data ${action} successfully!`,
        progressTitle: "",
        showLoading: false,
        type: TOASTER_TYPES.SUCCESS,
      },
    });
    setTimeout(() => {
      dialogRefSuccess.close();
    }, 3000);
    this.getAvailableConfigurations();
  }

  onApproveRejectError(dialogRefProcessing, action) {
    let actionTaken = action === "approved" ? "approving" : "rejecting";
    dialogRefProcessing.close();
    const dialogRefError = this.dialog.open(PopupComponent, {
      data: {
        title: "Error",
        description: `Error occurred while ${actionTaken} config.`,
        progressTitle: "",
        showLoading: false,
        type: TOASTER_TYPES.ERROR,
      },
    });
    setTimeout(() => {
      dialogRefError.close();
    }, 3000);
  }

  onInvalidConfigError(dialogRefProcessing, data) {
    dialogRefProcessing.close();
    const dialogRefSuccess = this.dialog.open(PopupComponent, {
      data: {
        title: "Error",
        description: `${data.configName} is invalid, as inconsistent data found.`,
        progressTitle: "",
        showLoading: false,
        type: TOASTER_TYPES.ERROR,
      },
    });
    setTimeout(() => {
      dialogRefSuccess.close();
    }, 5000);
    this.getAvailableConfigurations();
  }

  closeCalc(event: any) {
    this.show = 0;
  }

  downloadPackage(element) {
    if (element) {
      this.configDataResourceService
        .getConfigFileDownloadUrlUsingGET(element.Id)
        .subscribe(
          (data: any) => {
            if (data) {
              const link = this.renderer.createElement("a");
              link.setAttribute("target", "_blank");
              link.setAttribute("href", data.downloadUrl);
              window.open(data.downloadUrl, "_blank");
            }
          },
          (error) => {
            this.intercom.showToaster(
              "Data Not Found",
              "Currently there is no data in configuration to download! Please try again later.",
              TOASTER_TYPES.ERROR
            );
          }
        );
    }
  }

  applySearch() {
    if (this.searchQuery.trim() === "") {
      this.content = this.dataSource1; // Reset to original data when search query is empty
    } else {
      const searchTerm = this.searchQuery.toLowerCase();
      this.content = this.dataSource1.filter((row) =>
        Object.values(row).some((value) =>
          String(value).toLowerCase().includes(searchTerm)
        )
      );
    }
    this.resetPagination();
  }

  resetPagination() {
    this.dataSource = PaginationComponent.processPages(
      this.content,
      this.PAGES,
      this.PER_PAGE
    );
    this.CURR_PAGE = 1;
    this.PAGES = this.dataSource.length;
    if (this.elPagination) {
      this.elPagination.resetPage();
    }
  }

  afterSelectingDropdown(event) {
    if (event) {
      this.displayedColumns = [...event.split(",")];
    } else {
      this.displayedColumns = [...this.defaultCols];
    }
    this.configOptions.forEach((item) => {
      if (this.displayedColumns.includes(item.key)) {
        item.selected = true;
      } else {
        item.selected = false;
      }
    });

    let fitlerColumn = []
    this.customTable.forEach(item => {
      if(item.field === 'noFilter' || item.field === 'select' ){
        item.visible = true;
      }
      else{
        if(this.displayedColumns.includes(item.header)) {
          item.visible = true
        }else{
          item.visible = false
        }
      }
      fitlerColumn.push(item)
    })
    this.customTable = [...fitlerColumn] 
  }

  afterTabSelected(event) {
    this.activeTab = event;
    this.content = [];
    this.dataSource = [];
    this.dataSource1 = [];
    this.PAGES = 1;
    if (this.activeTab === "Available Configurations") {
      this.displayedColumns = [...this.defaultCols];
      this.configOptions.forEach((item) => {
        if (
          item.key == "Created At" ||
          item.key == "Action Taken At" ||
          item.key == "Remark"
        ) {
          item.selected = false;
        } else {
          item.selected = true;
        }
      });
      this.customTable = this.customAvailableTableColumns;
      this.getAvailableConfigurations();
    } else {
      this.customTable = this.customAppliedTableColumns;
      let cols = [
        "Configuration ID",
        "Name",
        "Target Vehicle Type",
        "Configuration Type",
        "Campaign Name",
        "Configuration Created By",
        "Campaign Created ON",
        "Download",
      ];
      this.displayedColumns = [...cols];
      this.getAppliedConfigurations();
    }
  }

  // for serach and sort
  afterSelectingPageSize(event) {
    this.PER_PAGE = event.value;
    this.resetPagination();
    if(this.activeTab == 'Available Configurations'){
      this.getAvailableConfigurations();
    }else{
      this.getAppliedConfigurations();
    }
  }

  afterPageSelected(page: any) {
    this.CURR_PAGE = page;
    
    if(this.activeTab == 'Available Configurations'){
      this.getAvailableConfigurations();
    }else{
      this.getAppliedConfigurations();
    }
  }

  onSortTriggerClicked(event: any) {
    this.sortCondition = this.transformSortingObject(event);
    this.CURR_PAGE = 1;
    if(this.activeTab == 'Available Configurations'){
      this.getAvailableConfigurations();
    }else{
      this.getAppliedConfigurations();
    }
    this.elPagination?.resetPage();
  }

  onSearchClicked(event: any) {
    this.searchCondition = this.transformSearchPayload(event);
    this.CURR_PAGE = 1;
    if(this.activeTab == 'Available Configurations'){
      this.getAvailableConfigurations();
    }else{
      this.getAppliedConfigurations();
    }
    this.elPagination?.resetPage();
  }

  transformSortingObject(source) {
    if (
      source?.direction !== null &&
      source?.direction !== undefined &&
      source?.direction !== ""
    ) {
      return [
        {
          direction: source.direction, // Keep direction value as is
          field: source.active, // Assign active value to field
        },
      ];
    }
  }

  transformSearchPayload(source) {
    let transformed = {};
    let skipSearch = [
      "campaignType",
      "contentType",
      "otaCampaignType",
      "priority",
    ];
    Object.keys(source).forEach((key) => {
      if (skipSearch.indexOf(key) === -1) {
        if (
          source[key] !== null &&
          source[key] !== undefined &&
          source[key] !== ""
        ) {
          transformed[key] = { field: key, value: source[key] };
        }
      }
    });
    return transformed;
  }
}
