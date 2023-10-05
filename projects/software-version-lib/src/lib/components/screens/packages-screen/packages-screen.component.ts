import { ChangeDetectorRef, Component, OnInit, Renderer2, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { PackageVersionResourceService, DeviceControllerService, MessageDataReqDTO, FileUploadRequestResourceService, PackageVersionFilterDTO, PackageDataResourceService } from 'api-lib';
import { ErrorHandlingService, IntercomService, PaginationComponent } from 'common-lib';
import * as moment_ from 'moment';
import { TOASTER_TYPES } from 'common-lib';
import { HttpErrorResponse } from '@angular/common/http';
import { PopupScreenComponent } from '../popup-screen/popup-screen.component';
import { MatDialog } from '@angular/material/dialog';
import { UserResourceService,AccountResourceService, SoftwareVersionResourceService } from 'api-lib';
import {  COMPONENT_STATE, PopupComponent } from 'common-lib';
import { ButtonPopupComponent } from '../../button-popup/button-popup.component';


 
@Component({
  selector: 'lib-packages-screen',
  templateUrl: './packages-screen.component.html',
  styleUrls: ['./packages-screen.component.scss']
})

export class PackagesScreenComponent implements OnInit {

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
    private accountResourceService: AccountResourceService

  ) { }

 
  @ViewChild('dgnPagination') elPagination: any
  displayedColumns: string[] = ['Package Versions', 'Description','Created By','Action'];

  moment: any = moment_;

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
        this.getPackageData();
      }
    });

  }


  goBack() {
    this.router.navigateByUrl('/screens/campaign-management/software-list');
  }
 

  ngOnInit(): void {

    

    this.intercom.setSelectedModule('binary-mgmt');

    this.getPackageData();

    this.breadHeight = this.intercom.getPersist('breadHeight');

  }

 

 

 


 

 

  afterPageSelected(page) {

    console.log(page);

    this.CURR_PAGE = page;

  }

 

  onAddToCampaignClicked() {

    this.intercom

      .showToaster(

        ' ',

        `Thank you for adding the package for campaign creation.

         This feature is not available right now,

         This will be available super soon! Thanks you !`,

        TOASTER_TYPES.ERROR);

  }

 

  onExternalLinkClicked(element) {

    console.log(element);

    this.intercom.setPersist('selectedPackage', element);

    this.router.navigateByUrl(`/screens/software-packagenew/details/${element.Id}`);

  }

 

  mouseEnter(row) {

    this.selectedRow = row;

  }

 

  mouseLeave(row) {

    this.selectedRow = null;

  }

  getPackageData() {
    this.softwareVersionResourceService.getAllSoftwareVersionUsingGET().subscribe((data: any) => {
      this.content = data.map(x => {
        return {
          'Package Versions': x.name,
          'Description': x.description,
          'Created By': x.createdBy,
          'Action': 'ACTION',
          data: x
        };
      });
      this.dataSource1 = this.content; // Stored for sorting
      this.dataSource = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
      this.PAGES = this.dataSource.length;
      this.totalPackage = this.content.length;
      this.displayDisableBtn = '';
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

  

 

 

  afterDateSelected(event: any) {

    console.log(event);

    console.log(this.selectedRow);

    let payload = {

      "activationTime": event,//event+"T18:12:05.415Z",

      "description": this.selectedRow.Description,

      "packageVersionId": this.selectedRow.Id

    }

    this.packageService.updatePackageVersionUsingPUT(payload).subscribe(data => {

      console.log("Updated date for : " + payload.packageVersionId);

      this.intercom

        .showToaster(

          'Packge Version Updated',

          `The package activation date updated successfully`,

          TOASTER_TYPES.SUCCESS);

      this.show = 0;

      this.getPackageData();

    }, error => {

      this.intercom

        .showToaster(

          'Packge Version Update',

          `The package activation date update failed`,

          TOASTER_TYPES.ERROR);

    });

  }

 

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
    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "Confirm Role Deletion",
        description: 'Do you want to proceed with deletion of role: '+item.name+' ?',
        progressTitle: '',
        showLoading: false,
        showCompleted: false,
        showConfirm: true
      },
      disableClose: true
    });
  }

  afterSelectingPageSize(event){
    this.selectedPageSize = event.value;
    this.resetPagination();
  }

  resetPagination() {
    this.dataSource = PaginationComponent.processPages(this.content,this.PAGES,this.selectedPageSize)
    this.CURR_PAGE = 1;
    this.PAGES = this.dataSource.length;
    if(this.elPagination) {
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
      )
    }
    this.resetPagination();
  }

  disableBtnDisplay(rowIndex) {
    this.displayDisableBtn = rowIndex;
  }

  disableBtnHide() {
    this.displayDisableBtn = '';
  }

  disableVersion(row) {
    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "Disable Version Confirm",
        description: `Are you sure you want to disable this package version: ${row.data.name} ?`,
        progressTitle: '',
        showLoading: false,
        showCompleted: false,
        showConfirm: true
      },
      disableClose: true
    });
    successPopup.afterClosed().subscribe((d) => {
      if (d?.data === "success") {
        this.intercom.showToaster('Please wait', `Package version disable in progress !`, TOASTER_TYPES.LOADING, 20);
        this.softwareVersionResourceService.disableSoftwareVersionUsingPUT(row.data.id).subscribe((resp: any) => {
          this.intercom.showToaster('Success', 'Package version disabled successfully !', TOASTER_TYPES.SUCCESS);
          this.getPackageData();
        });
      }
    });
  }
}

 