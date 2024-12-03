;import { ChangeDetectorRef, Component, OnInit, Renderer2, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { PackageVersionResourceService, DeviceControllerService, MessageDataReqDTO, FileUploadRequestResourceService, PackageVersionFilterDTO, PackageDataResourceService } from 'api-lib';
import { ErrorHandlingService, IntercomService, MenuService, PaginationComponent, UserAuthority } from 'common-lib';
import  moment from 'moment';
import { TOASTER_TYPES } from 'common-lib';
import { HttpErrorResponse } from '@angular/common/http';
import { PopupScreenComponent } from '../popup-screen/popup-screen.component';
import { MatDialog } from '@angular/material/dialog';
import { UserResourceService,AccountResourceService, SoftwareVersionResourceService } from 'api-lib';
import {  COMPONENT_STATE, PopupComponent } from 'common-lib';
import { ButtonPopupComponent } from '../../button-popup/button-popup.component';
import { TranslateService } from '@ngx-translate/core';


 
@Component({
  selector: 'lib-packages-screen',
  templateUrl: './packages-screen.component.html',
  styleUrls: ['./packages-screen.component.scss']
})

export class PackagesScreenComponent implements OnInit {

  THANK_YOU = 'FILE_MANAGEMENT.PACKAGE_VERSION_MANAGEMENT.DASHBOARD.THANK_YOU';
  PLEASE_WAIT = 'FILE_MANAGEMENT.PACKAGE_VERSION_MANAGEMENT.DASHBOARD.PLEASE_WAIT';
  PACKAGE_DISABLED_PROGRESS = 'FILE_MANAGEMENT.PACKAGE_VERSION_MANAGEMENT.DASHBOARD.PACKAGE_DISABLED_PROGRESS';
  SUCCESS = 'FILE_MANAGEMENT.PACKAGE_VERSION_MANAGEMENT.DASHBOARD.SUCCESS';
  PACKAGE_DISABLED_SUCCESS = 'FILE_MANAGEMENT.PACKAGE_VERSION_MANAGEMENT.DASHBOARD.PACKAGE_DISABLED_SUCCESS';
  CONFIRM_DELETION = 'FILE_MANAGEMENT.PACKAGE_VERSION_MANAGEMENT.NEW_VERSION.CONFIRM_DELETION';
  DO_YOU_WANT = 'FILE_MANAGEMENT.PACKAGE_VERSION_MANAGEMENT.NEW_VERSION.DO_YOU_WANT';
  DISABLE_VERSION = 'FILE_MANAGEMENT.PACKAGE_VERSION_MANAGEMENT.NEW_VERSION.DISABLE_VERSION';
  ARE_YOU_SURE = 'FILE_MANAGEMENT.PACKAGE_VERSION_MANAGEMENT.NEW_VERSION.ARE_YOU_SURE';

  constructor(
    private router: Router,

    public errorHandlingService: ErrorHandlingService,

    private intercom: IntercomService,

    public packageService: PackageVersionResourceService,

    public packageDataService: PackageDataResourceService,

    private renderer: Renderer2,

    public deviceControllerService: DeviceControllerService,

    public fileUploadRequestService: FileUploadRequestResourceService,

    private softwareVersionResourceService: SoftwareVersionResourceService,

    private cdRef: ChangeDetectorRef,
    private dialog: MatDialog,
    private accountResourceService: AccountResourceService,
    public menuService: MenuService,
    private translateService: TranslateService

  ) { }

 
  @ViewChild('dgnPagination') elPagination: any
  displayedColumns: string[] = ['SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.PACKAGE_VERSIONS', 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.DESCRIPTION','SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.CREATED_BY','SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.ACTION'];

  // moment: any = moment_;

  dataSource = [];

  dataSource1 = [];

  selectedDevice;

  content;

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

  showDelete: true;

  selectedPageSize: number = 10;
  pageSizeOptions =[
    {
      value :"5"
    },
    {
      value : "10"
    },
    {
      value :"15"
    },
    {
      value :"20"
    },
    {
      value :"25"
    }
  ];

  searchQuery: string = '';
  totalPackage =0;
  displayDisableBtn: any;
  showNewVersion = false;
  authorities: any;
  newVersionPermission:string = UserAuthority.FILE_MANAGEMENT.CREATE_PACKAGE_VERSION;

  // createCampaign() {
  //   if (this.activeTab === 'Packages') {
  //     // this.packageSelectedEvent(this.packageDataCount);    
  //     // this.activeTab = 'Devices';
  //     if (this.packageDataCount === null || this.packageDataCount === 0) {
  //       this.intercom.showToaster('Pacakge Error', `Please select a package to continue`, TOASTER_TYPES.ERROR);
  //       return;
  //     }
  //     this.contentOptions.createBtn = 'Create Campaign';
  //     this.child.selectTab(1);
  //     this.forCampBtnValue.changeSftCampBtn();
  //     this.checkPageValidation()
  //   }
  //   else {
    //   const dialogRef = this.dialog.open(CreateCampaignPopupComponent, {
    //     data: {
    //       ...this.createCampaignData,
    //     }
    //   });
    //   dialogRef.afterClosed().subscribe(d => {
    //   });
    // }
  // }

  onVersionClick() {
    const dialogRef = this.dialog.open(PopupScreenComponent, {
      data: {
        //...this.createCampaignData,
      }
    });
    // dialogRef.afterClosed().subscribe(d => {
    // });
    dialogRef.afterClosed().subscribe(result => {
      if (result === null) {
        dialogRef.close(); 
      }
      if (result === 'SUCCESS') {
        this.getVersionData();
      }
    });

  }

  goBack() {
    this.router.navigateByUrl('/screens/remote-software-management/software-list');
  }
 
  ngOnInit(): void {
    this.intercom.setComponentState('lib-customer-selection-dropdown', COMPONENT_STATE.SHOW);
    this.intercom.setSelectedModule('binary-mgmt');
    this.getVersionData();
    this.breadHeight = this.intercom.getPersist('breadHeight');
  }

  afterPageSelected(page) {
    console.log(page);
    this.CURR_PAGE = page;
  }

  onAddToCampaignClicked() {
    const updated_thank_you =  this.translateService.instant(this.THANK_YOU);

    this.intercom.showToaster(' ', updated_thank_you,TOASTER_TYPES.ERROR);
  }

  onExternalLinkClicked(element) {
    this.intercom.setPersist('selectedPackage', element);
    this.router.navigateByUrl(`/screens/software-packagenew/details/${element.Id}`);
  }

  mouseEnter(row) {
    this.selectedRow = row;
  }

  mouseLeave(row) {
    this.selectedRow = null;
  }

  getVersionData() {
    this.softwareVersionResourceService.getAllSoftwareVersionUsingGET().subscribe((data: any) => {
      this.content = data.map(x => {
        return {
          'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.PACKAGE_VERSIONS': x.name,
          'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.DESCRIPTION': x.description,
          'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.CREATED_BY': x.createdBy,
          'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.ACTION': 'ACTION',
          data: x
        };
      });
      /*
       // jscpd:ignore-start
      */
      this.dataSource1 = this.content; // Stored for sorting
      this.dataSource = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
      this.PAGES = this.dataSource.length;
      this.totalPackage = this.content.length;
      this.displayDisableBtn = '';
      this.resetPagination();
      /*
      // jscpd:ignore-end
      */
    });
  }

  sort(property) {
    this.isDesc = !this.isDesc;
    let direction = this.isDesc ? 1 : -1;
    if (property === 'DATE') {
      this.content.sort((a, b) => {
        let aDate = new Date(a['Effective Date']).toISOString();
        let bDate = new Date(b['Effective Date']).toISOString();
        return direction * aDate.localeCompare(bDate);
      });
    } else {
      this.content.sort((a, b) => {
        return direction * (a[property].localeCompare(b[property]));
      });
    }
    this.dataSource = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
  }

  getDevicesWithPkgVersionId(element) {
    this.packageName = element.Name;
    const selectedCustomer = this.intercom.getPersist('selectedCustomer');
    this.deviceControllerService.getDevicesWithPkgVersionIdUsingGET(selectedCustomer.customerId, element.data.packageVersionId).subscribe((data: any) => {
      this.deviceData = data.content;
    });
  }
 
  onDisableclicked(){
    console.log("sucess");

  }

  onRolesClicked() {
    const dialogRef = this.dialog.open(ButtonPopupComponent, {
      data: {
        //roles: this.roles
      }
    });
  }

  onRoleDelete(item:any){
    const roleName = item.name;
  const translatedDescription = this.translateService.instant(
    'FILE_MANAGEMENT.PACKAGE_VERSION_MANAGEMENT.NEW_VERSION.DO_YOU_WANT',
    { roleName }
  );
    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "FILE_MANAGEMENT.PACKAGE_VERSION_MANAGEMENT.NEW_VERSION.CONFIRM_DELETION",
        description: translatedDescription,
        showLoading: false,
        showCompleted: false,
        showConfirm: true,
        type:TOASTER_TYPES.CONFIRMATION
      },
      disableClose: false
    });
  }

  afterSelectingPageSize(event){
    this.selectedPageSize = event.value;
    this.resetPagination();
  }

  /*
    // jscpd:ignore-start
  */
    resetPagination() {
      this.dataSource = PaginationComponent.processPages(this.content, 1, this.selectedPageSize);
      this.CURR_PAGE = 1;
      this.PAGES = Math.ceil(this.content.length / this.selectedPageSize);
      if (this.elPagination) {
        this.elPagination.resetPage();
      }
    }

    applySearch() {
      if (this.searchQuery.trim() === '') {
        this.content = this.dataSource1; // Reset to original data when search query is empty
      } else {
        const searchTerm = this.searchQuery.toLowerCase();
        this.content = this.dataSource1.filter(row =>
          Object.values(row).some(value =>
            String(value).toLowerCase().includes(searchTerm)
          )
        );
      }
      this.totalPackage = this.content.length; // Update the total package count
      this.resetPagination();
    }
   /*
    // jscpd:ignore-end
  */

  disableBtnDisplay(rowIndex) {
    this.displayDisableBtn = rowIndex;
  }

  disableBtnHide() {
    this.displayDisableBtn = '';
  }

  /*
    // jscpd:ignore-start
  */
  disableVersion(row) {
    const updated_please_wait =  this.translateService.instant(this.PLEASE_WAIT);
    const updated_package_disabled_progress =  this.translateService.instant(this.PACKAGE_DISABLED_PROGRESS);
    const updated_success=  this.translateService.instant(this.SUCCESS);
    const updated_package_disabled_success =  this.translateService.instant(this.PACKAGE_DISABLED_SUCCESS);

    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "FILE_MANAGEMENT.PACKAGE_VERSION_MANAGEMENT.NEW_VERSION.DISABLE_VERSION",
        description: this.translateService.instant(
          'FILE_MANAGEMENT.PACKAGE_VERSION_MANAGEMENT.NEW_VERSION.ARE_YOU_SURE',
          { versionName: row.data.name }
        ),        
        showLoading: false,
        showCompleted: false,
        showConfirm: true,
        type:TOASTER_TYPES.CONFIRMATION
      },
      disableClose: false
    });
    successPopup.afterClosed().subscribe((d) => {
      if (d?.data === "success") {
        this.intercom.showToaster(updated_please_wait, updated_package_disabled_progress, TOASTER_TYPES.LOADING, 20);
        this.softwareVersionResourceService.disableSoftwareVersionUsingPUT(row.data.id).subscribe((resp: any) => {
          this.intercom.showToaster(updated_success, updated_package_disabled_success, TOASTER_TYPES.SUCCESS);
          this.getVersionData();
        });
      }
    });
  }
  /*
    // jscpd:ignore-end
  */

  ngAfterViewInit(): void {
    this.checkAuthorities();
  }
  
  checkAuthorities() {
    this.authorities = this.menuService.getClickedMenuItemAuthorities();
    this.showNewVersion = this.authorities.includes('file-mgmt:create-package-version');
  }
}

 