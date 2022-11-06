import { Component, OnInit, Renderer2, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { PackageVersionResourceService, DeviceControllerService, FileUploadRequestResourceService } from 'api-lib';
import { ErrorHandlingService, IntercomService, PaginationComponent } from 'common-lib';
import * as moment_ from 'moment';

import { TOASTER_TYPES } from 'common-lib';
import { forEach } from 'jszip';
import { concat } from 'rxjs';
@Component({
  selector: 'lib-config-table-view',
  templateUrl: './config-table-view.component.html',
  styleUrls: ['./config-table-view.component.scss']
})
export class ConfigTableViewComponent implements OnInit {
  cols = [];
  
  constructor(
    private router: Router,
    public errorHandlingService: ErrorHandlingService,
    private intercom: IntercomService, private renderer: Renderer2,
    public packageService: PackageVersionResourceService, public fileUploadRequestService: FileUploadRequestResourceService,
    public deviceControllerService: DeviceControllerService
  ) { 
    this.cols = [ 'operationalStatus',  'activeFaults'];
  }
;

  displayedColumns: string[] = ['Name', 'Target Device Type', 'Effective Date', 'Created By', ' '];
  moment: any = moment_;
  dataSource = [];
  dataSource1 = [];
  selectedDevice;
  content;  CURR_PAGE = 1;
  PAGES = 1;
  PER_PAGE = 10;
  selectedRow = null;
  show: number;
  isCompValid : boolean = true;
  showC = false;
  isDesc: boolean = false;
  breadHeight = 0;
  deviceData: any = [];
  packageName = '';

  onPackageClicked() {
    this.router.navigateByUrl('/screens/campaign-management/upload-table-package');
  }

  showCalender(element) {
    if (this.selectedRow === element) {
      this.show =  element.Id;
    }else{
      this.show = 0;
    }
  }

  ngOnInit(): void {
    this.intercom.setSelectedModule('campaign-mgmt');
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

  onRowClicked(element) {
    console.log('Row clicked', element);
    this.intercom.setPersist('selectedPackage', element);
    this.router.navigateByUrl(`/screens/campaign-management/config-table-details?id=${element.Id}`);
  }

  mouseEnter(row) {
    this.selectedRow = row;
  }

  mouseLeave(row) {
    this.selectedRow = null;
  }

  getPackageData() {
    const params = { filter_criteria: '{"content_type":"CONFIG"}' };
    this.packageService.getPackageVersionBySearchCriteriaUsingPOST(params as any, 0, 1000).subscribe((data: any) => {
      this.content = data.content.map(x => {
        return {
          Name: x.title,
          'Target Device Type': x.targetType,
          'Effective Date': x.activationTime,
          'Created By': x.createdBy,
          Id: x.packageVersionId,
          data: x
        };
      });
      this.content.sort((a,b) => b.data.updatedOn.localeCompare(a.data.updatedOn));
      //this.content.sort((a,b) => b.data.createdOn.localeCompare(a.data.createdOn));
      this.dataSource1 = this.content; // Stored for sorting
      this.dataSource = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
      this.PAGES = this.dataSource.length;
    });
  }

  // sort(property) {
  //   this.isDesc = !this.isDesc; //change the direction    
  //   let direction = this.isDesc ? 1 : -1;
  //   this.dataSource1.sort(function (a, b) {
  //     if (a[property] < b[property]) {
  //       return -1 * direction;
  //     }
  //     else if (a[property] > b[property]) {
  //       return 1 * direction;
  //     }
  //     else {
  //       return 0;
  //     }
  //   });
  //   this.dataSource1 = [...this.dataSource1];
  //   this.dataSource = PaginationComponent.processPages(this.dataSource1, this.PAGES, this.PER_PAGE)
  // }

  sort(property){
    this.isDesc = !this.isDesc; //change the direction      
    // this.column = property;      
    let direction = this.isDesc ? 1 : -1;      
    if(property == 'DATE'){      
    this.dataSource1.sort((a,b) => {      
    let aDate = new Date(a['DATE']).toISOString();      
    let bDate = new Date(b['DATE']).toISOString();      
    if(direction === -1){      
    return bDate.localeCompare(aDate);      
    }else{      
    return aDate.localeCompare(bDate);      
    }      
    });      
    }else{      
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
    // console.log("sort",this.dataSource)      
    this.dataSource1 = [...this.dataSource1]    
    this.dataSource = PaginationComponent.processPages(this.dataSource1, this.PAGES, this.PER_PAGE)  
    }


  afterDateSelected(event:any){
    console.log(event);
    console.log(this.selectedRow);
    let payload = {
      "activationTime": event,//event+"T18:12:05.415Z",
      "description": this.selectedRow.Description,
      "packageVersionId": this.selectedRow.Id
    }
    this.packageService.updatePackageVersionUsingPUT(payload).subscribe(data =>{
      console.log("Updated date for : "+ payload.packageVersionId);
      this.intercom
      .showToaster(
        'Packge Version Updated',
        `The package activation date updated successfully`,
        TOASTER_TYPES.SUCCESS);
        this.show = 0;
      this.getPackageData();
    },error =>{
      this.intercom
      .showToaster(
        'Packge Version Update',
        `The package activation date update failed`,
        TOASTER_TYPES.ERROR);
    });
  }

  closeCalc(event:any){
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
    this.fileUploadRequestService.downloadPackageUsingGET(file.data.packageVersionId).subscribe(resp => {
      console.log('resp',resp);
        const link = this.renderer.createElement('a');
      link.setAttribute('target', '_blank');
      link.setAttribute('href', resp['downloadUrl']);
      window.open(resp['downloadUrl'], "_blank");
      console.log('File download completed');
    },
  error => {
      this.intercom.showToaster('Data Not Found', 'Currently there is no data in package to download! Please try again later.', TOASTER_TYPES.ERROR);
    });
  }
}
