import { Component, OnDestroy, OnInit, Renderer2, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { PackageVersionResourceService, DeviceControllerService, FileUploadRequestResourceService } from 'api-lib';
import { ErrorHandlingService, IntercomService, PaginationComponent } from 'common-lib';
import * as moment_ from 'moment';

import { TOASTER_TYPES } from 'common-lib';
import { forEach } from 'jszip';
import { concat, Subscription} from 'rxjs';
import { TranslateService } from '@ngx-translate/core';
@Component({
  selector: 'lib-config-table-view',
  templateUrl: './config-table-view.component.html',
  styleUrls: ['./config-table-view.component.scss']
})
export class ConfigTableViewComponent implements OnInit, OnDestroy {

  THANK_YOU = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CONFIG_TABLE_DETAILS.THANK_YOU';
  PACKAGE_VERSION_UPDATED = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CONFIG_TABLE_DETAILS.PACKAGE_VERSION_UPDATED';
  PACKAGE_ACT_DATE_UPDATED = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CONFIG_TABLE_DETAILS.PACKAGE_ACT_DATE_UPDATED';
  VERSION_UPDATE = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CONFIG_TABLE_DETAILS.VERSION_UPDATE';
  ACTIVATION_DATE_FAILED = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CONFIG_TABLE_DETAILS.ACTIVATION_DATE_FAILED';
  DATA_NOT_FOUND = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CONFIG_TABLE_DETAILS.DATA_NOT_FOUND';
  NO_DATA = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CONFIG_TABLE_DETAILS.NO_DATA';

  selectedCustomerSubscription: Subscription;
  selectedCustomerId;
  constructor(
    private router: Router,
    public errorHandlingService: ErrorHandlingService,
    private intercom: IntercomService, private renderer: Renderer2,
    public packageService: PackageVersionResourceService, public fileUploadRequestService: FileUploadRequestResourceService,
    public deviceControllerService: DeviceControllerService,
    private translateService: TranslateService
  ) { }
;

  displayedColumns: string[] = ['SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CONFIG_TABLE_DETAILS.NAME', 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CONFIG_TABLE_DETAILS.TARGET_DEVICE_TYPE', 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CONFIG_TABLE_DETAILS.EFFECTIVE_DATE', 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CONFIG_TABLE_DETAILS.CREATED_BY'];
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

   /*
    // jscpd:ignore-start
  */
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

  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }

  ngOnInit(): void {
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data.customerId
      this.getPackageData();
    });
    this.intercom.setSelectedModule('campaign-mgmt');

    this.breadHeight = this.intercom.getPersist('breadHeight');
  }

  afterPageSelected(page) {
    console.log(page);
    this.CURR_PAGE = page;
  }

  onAddToCampaignClicked() {
    const updated_thank_you = this.translateService.instant(this.THANK_YOU);

    this.intercom
      .showToaster( ' ',updated_thank_you, TOASTER_TYPES.ERROR);
  }
  /*
    // jscpd:ignore-end
  */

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
    this.packageService.getPackageVersionBySearchCriteriaUsingPOST(params as any, this.selectedCustomerId, null, null, 0, 1000).subscribe((data: any) => {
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

  /*
    // jscpd:ignore-start
  */
  sort(property){
    this.isDesc = !this.isDesc; //change the direction      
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
    this.dataSource1 = [...this.dataSource1]    
    this.dataSource = PaginationComponent.processPages(this.dataSource1, this.PAGES, this.PER_PAGE)  
    }
    /*
    // jscpd:ignore-end
  */


  afterDateSelected(event:any){
    const updated_package_version_updated = this.translateService.instant(this.PACKAGE_VERSION_UPDATED);
    const updated_package_act_date_updated = this.translateService.instant(this.PACKAGE_ACT_DATE_UPDATED);
    const updated_version_update = this.translateService.instant(this.VERSION_UPDATE);
    const updated_activation_date_failed = this.translateService.instant(this.ACTIVATION_DATE_FAILED);

    console.log(event);
    console.log(this.selectedRow);
    let payload = {
      "activationTime": event,//event+"T18:12:05.415Z",
      "description": this.selectedRow.Description,
      "packageVersionId": this.selectedRow.Id
    }
    this.packageService.updatePackageVersionUsingPUT(payload).subscribe(data =>{
      this.intercom.showToaster(updated_package_version_updated,updated_package_act_date_updated,TOASTER_TYPES.SUCCESS);
      this.show = 0;
      this.getPackageData();
    },error =>{
      this.intercom.showToaster(updated_version_update,updated_activation_date_failed,TOASTER_TYPES.ERROR);
    });
  }

   /*
    // jscpd:ignore-start
  */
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
   /*
    // jscpd:ignore-end
  */

  /*
    // jscpd:ignore-start
  */
  downloadPackage(file) {    
    const updated_data_not_found = this.translateService.instant(this.DATA_NOT_FOUND);
    const updated_no_data = this.translateService.instant(this.NO_DATA);
    this.fileUploadRequestService.downloadPackageUsingGET(file.data.packageVersionId).subscribe(resp => {
      const link = this.renderer.createElement('a');
      link.setAttribute('target', '_blank');
      link.setAttribute('href', resp['downloadUrl']);
      window.open(resp['downloadUrl'], "_blank");
    },error => {
      this.intercom.showToaster(updated_data_not_found, updated_no_data, TOASTER_TYPES.ERROR);
    });
  }
  /*
    // jscpd:ignore-end
  */
}
