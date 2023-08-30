import { ChangeDetectorRef, Component, OnInit, Renderer2 } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { PackageVersionResourceService, DeviceControllerService, MessageDataReqDTO, FileUploadRequestResourceService, PackageVersionFilterDTO, PackageDataResourceService } from 'api-lib';
import { ErrorHandlingService, IntercomService, PaginationComponent } from 'common-lib';
import * as moment_ from 'moment';
import { TOASTER_TYPES } from 'common-lib';
import { HttpErrorResponse } from '@angular/common/http';
import { PopupScreenComponent } from '../popup-screen/popup-screen.component';
import { MatDialog } from '@angular/material/dialog';
import { UserResourceService,AccountResourceService } from 'api-lib';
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

    private cdRef: ChangeDetectorRef,
    private dialog: MatDialog,
    private accountResourceService: AccountResourceService

  ) { }

 

  displayedColumns: string[] = ['Name', 'Description','Created By','Action'];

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
    });

  }


  goBack() {
    this.router.navigateByUrl('/screens/campaign-management/software-list');
  }
 

  ngOnInit(): void {

    

    this.intercom.setSelectedModule('software-pckg');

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

    console.log('Calling getPackageData()...');

    const params = { filter_criteria: '{"content_type":"SOFTWARE"}' };

    const packageApprovalStatus = 'pending';

 

    this.packageService.getPackageVersionBySearchCriteriaUsingPOST(params as any, packageApprovalStatus, 0, 1000).subscribe(

      (data: any) => {

        console.log('Raw API Response:', data); // Log the raw API response

        this.content = data.content.map(x => {

        return {

          Name: x.title,

          Description: x.description || x.targetType,

          'Created By': x.createdBy, 

          Id: x.packageDataId,

          data: x

        };

      });

      this.content.sort((a, b) => b.data.updatedOn.localeCompare(a.data.updatedOn));

      this.dataSource1 = this.content; // Stored for sorting

      this.dataSource = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);

      this.PAGES = this.dataSource.length;

 

      console.log('Updated dataSource:', this.dataSource);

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

}

 