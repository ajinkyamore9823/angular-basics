import { HttpClient } from '@angular/common/http';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';

import { DeviceTypeControllerService, FileUploadRequestResourceService } from 'api-lib';
import { FileParserService, IntercomService, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { PackageVersionResourceService, PackageDataResourceService } from 'api-lib';
import  moment from 'moment';
import { Subscription } from "rxjs";
import { TranslateService } from '@ngx-translate/core';

// const moment = moment_;

@Component({
  selector: 'lib-upload-table-packages',
  templateUrl: './upload-table-packages.component.html',
  styleUrls: ['./upload-table-packages.component.scss']
})
export class UploadTablePackagesComponent implements OnInit, OnDestroy {

  PLEASE_WAIT = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.PLEASE_WAIT';
  PLS_WAIT_WHILE_FILE_UPLOAD = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.PLS_WAIT_WHILE_FILE_UPLOAD';
  NO_FILE_SELECTED = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.NO_FILE_SELECTED';
  PLEASE_SELECT_FILE = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.PLEASE_SELECT_FILE';
  NO_NAME_PROVIDED = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.NO_NAME_PROVIDED';
  ENTER_PKG_NAME = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.ENTER_PKG_NAME';
  INVALID_NAME_PROVIDED = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.INVALID_NAME_PROVIDED';
  CORRECT_FILE = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.CORRECT_FILE';
  NO_DESCRIPTION = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.NO_DESCRIPTION';
  ENTER_PKG_DESC = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.ENTER_PKG_DESC';
  INVALID_DESC_PROVIDED = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.INVALID_DESC_PROVIDED';
  ENTER_VALID_DESC = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.ENTER_VALID_DESC';
  NO_DEVICE_TYPE_SELECTED = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.NO_DEVICE_TYPE_SELECTED';
  SELECT_DEVICE_TYPEE = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.SELECT_DEVICE_TYPEE';
  NO_ACT_DATE_SELECTED = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.NO_ACT_DATE_SELECTED';
  SELECT_ACT_DATE = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.SELECT_ACT_DATE';
  ACCESS_DENIED = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.ACCESS_DENIED';
  NOT_HAVE_PERMISSION = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.NOT_HAVE_PERMISSION';
  FAILED_TO_UPLOAD_FILE = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.FAILED_TO_UPLOAD_FILE';
  NOT_POSSIBLE_TO_UPLOAD = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.NOT_POSSIBLE_TO_UPLOAD';

  @ViewChild('shlib') child: any;
  @ViewChild('forBtnValue') forBtnValue : any;
  selectedCustomerSubscription: Subscription;
  selectedCustomerId;
  constructor(
    private intercom: IntercomService,
    private deviceTypeController: DeviceTypeControllerService,
    private router: Router,
    private dialog: MatDialog,
    private fileParser: FileParserService,
    private packageService: PackageVersionResourceService,
    private fileUploadResource: FileUploadRequestResourceService,
    private httpClient: HttpClient,
    private packageDataResourceService: PackageDataResourceService,
    private translateService: TranslateService
  ) { }

  formData: any;
  isDisabled: boolean = true;
  uploadInfo = {
    contentType: "CONFIG",
    target: "DEVICE",
    fileUrl: null,
    applyCampaign: false,
    fileUploadRequestUuid: null,
    jobType: 'CONFIG_BUNDLE_PARSER',
    version: '1',
    packageDataId: null,
    deviceType: '',
    activationDate: null, // from form
    title: '', // from form
    description: '', // from form
    customerId: this.intercom?.model && this.intercom?.model['selectedCustomer'] && this.intercom?.model['selectedCustomer']?.customerId,
    blobPath: 'config-manifests/',
    createdOn: new Date(),
    fileType: 'SW_BUNDLE_FILE',
    signingAgent: 'CLIENT_SIGNED',
    targetType: 'DEVICE',
    metaData: null,
    hardwareType: null,
    fileName: '',
    deviceTypeId: 55, //remove
    expiryOn: null
  }

  contentOptions = {
    createBtn: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CONFIG_TABLE_DETAILS.UPLOAD',
    cancleBtn: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CONFIG_TABLE_DETAILS.CANCEL',
    tab: ['SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CONFIG_TABLE_DETAILS.NEW_CONFIGURATION_PACKAGE'],
    onCreateClicked: this.startUploadFlow.bind(this),
    onCancleClicked: this.goBack.bind(this),
    isDisabled : this.isDisabled
  };

  componentSelected = 'software-component';
  device: any;
  fileUploadMessage = 'Upload an attachment';
  fileUploadLink = '/screens/device-mgmt/software-component-list';
  componentFileUploadMessage: string;
  data = [];
  fileUploadRequestId: any;
  displayedColumns = ['CONFIGURATION PACKAGE MANIFEST FILENAME', 'VERSION NUMBER', 'DATE'];
   /*
    // jscpd:ignore-start
  */
  innerDisplayedColumns = ['Table File Name', 'Version Number'];
  WBColumns = ['Target Type', 'Command', 'Description', 'Parameter Count'];
  HWColumns = ['Hardware Id', 'Description', 'Hardware Position', 'Version'];
  deviceTypeListData = [];
  versionNumber : any;
  fileUploadToAzureUrlPart = 'blob.core.windows.net';
  fileUploadToAWSUrlPart = 'kamp-ota-bucket';
  selectedDevice;
  public file: any;
  public loading = false;
  fileData: any;
  dataSource = new MatTableDataSource<any>();

  isUploading = false;
  fileName;
  deviceType: string;
 /*
    // jscpd:ignore-end
  */
  afterTabSelected() { }

  onEditClicked() { }

  onCreateClicked() {
    this.router.navigateByUrl('/screens/remote-software-management/upload-table-packages');
  }
  /*
    // jscpd:ignore-start
  */
  updateComponents(str: string) { }

  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }

  ngOnInit(): void {
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
    this.selectedCustomerId = data.customerId
    });
    console.log('datasource', this.dataSource);
    this.data = [];
    this.intercom.setSelectedModule('campaign-mgmt');
    this.child.showC = false;
  }
   /*
    // jscpd:ignore-end
  */
  /*
    // jscpd:ignore-start
  */
  goBack() {
    this.router.navigateByUrl('/screens/remote-software-management/config-table-view');
  }
  
  onUploadClicked() {
    const updated_please_wait = this.translateService.instant(this.PLEASE_WAIT);
    const updated_please_wait_while_file_upload = this.translateService.instant(this.PLS_WAIT_WHILE_FILE_UPLOAD);

    if (this.isUploading) {
      this.intercom.showToaster(updated_please_wait, updated_please_wait_while_file_upload, TOASTER_TYPES.WARNING);
      return;
    }
    const inp = document.getElementById('file_input') as any;
    inp.value = "";
    inp.click();
    console.log("on file upload click", inp)

    inp.onchange = (event) => {
      if (inp.files && event.target.value !== '') {
        this.file = null;
        const fileList = inp.files;
        this.file = fileList[0];
        if (this.file) {
          this.uploadInfo.fileName = this.file.name.replace('.zip', '')
          this.fileName = this.uploadInfo.fileName;
          const dialogRef = this.dialog.open(PopupComponent, {
            data: {
              title: this.file.name,
              description: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.PROCESSING',
              fileName: '',
              showLoading: true,
              type:TOASTER_TYPES.LOADING
            }

          });
          dialogRef.disableClose = true;
          this.fileName = this.file.name
          this.loading = true;
          this.fileParser
            .parseFileData(fileList, true)
            .subscribe(data => {
              this.fileData = data;
                if (data) {
                  this.dataSource.data = data.map(x => {
                  this.fileName = this.uploadInfo.fileName;
                  this.uploadInfo.metaData = { 'hardwareType': x?.OpConfigurationManifestCollection?.OpConfigurationManifest['device-type'] }
                  this.uploadInfo.version = ''+Date.now();
                  this.deviceType = x?.OpConfigurationManifestCollection?.OpConfigurationManifest['device-type'];
                  this.uploadInfo.hardwareType = this.deviceType;
                  this.uploadInfo.deviceType = this.deviceType;
                  return {
                    'CONFIGURATION PACKAGE MANIFEST FILE': this.uploadInfo.fileName,
                    'VERSION NUMBER': Date.now(),
                    'DATE': moment().format('DD MMM YYYY'),
                    children : []
                  };
                  
                });
                const children = [];
                data.map(x => { x?.OpConfigurationManifestCollection?.OpConfigurationManifest?.submanifest.OpConfigurationSubmanifest.forEach((y:any)=>{
                  children.push({"TABLE FILE NAME" : y['file-name'], "VERSION NUMBER" : y['version']});
                }) });
                this.dataSource.data = [{
                  ...this.dataSource.data[0],
                  children
                }];
              }
              this.isUploading = false;
              setTimeout(() => {
                this.loading = false;
                dialogRef.close();
              }, 1000);
            });
          this.loading = true;
        }
      }
    };
  }
  /*
    // jscpd:ignore-end
  */

  /*
    // jscpd:ignore-start
  */
  public uploadSoftwareFile() {
    const updated_no_file_selected = this.translateService.instant(this.NO_FILE_SELECTED);
    const updated_please_select_file = this.translateService.instant(this.PLEASE_SELECT_FILE);

    if (!this.file) {
      this.intercom.showToaster(updated_no_file_selected, updated_please_select_file, TOASTER_TYPES.ERROR);
      return;
    }
    const uploadReq = {
      blobPath: this.uploadInfo.blobPath,
      customerId: this.selectedCustomerId,
      createdOn: new Date(),
      fileSize: this.file.size,
      fileType: this.uploadInfo.fileType,
      filename: this.file.name,
      signingAgent: this.uploadInfo.signingAgent
    };

    this.fileUploadResource.createFlUpldReqUsingPOST(uploadReq as any).subscribe((x: any) => {
      const url = x.fileStorageUrl + '?' + x.uploadSecurityData;
      this.fileUploadRequestId = x.uuid;
      const formData: FormData = new FormData();
      formData.append('file', this.file);
      const uploadingPopup = this.dialog.open(PopupComponent, {
        data: {
          title: this.uploadInfo.title,
          description: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.CONFIG_PKG_UPLOADING',
          fileName: '',
          showLoading: true,
          type:TOASTER_TYPES.LOADING
        }

      });
      this.uploadInfo.fileUrl = x.fileStorageUrl
      uploadingPopup.disableClose = true;
      let options = {};

      // Check if the URL contains the Azure or AWS part
      if (url.includes(this.fileUploadToAzureUrlPart)) {
        // Include specific headers for Azure
        options = {
          headers: {
            'x-ms-blob-type': 'BlockBlob',
            'x-ms-version': '2021-02-12',
            'Access-Control-Allow-Origin': '*'
          }
        };
      }
      this.httpClient.put(url, this.file, options).subscribe(data => {
        const payload = {
          applyCampaign: false,
          fileUploadRequestUuid: x.uuid,
          jobType: this.uploadInfo.jobType,
          version: this.uploadInfo.version,
          deviceType: this.uploadInfo.deviceType,
          activationDate: this.uploadInfo.activationDate, // from form
          title: this.uploadInfo.title, // from form
          description: this.uploadInfo.description, // from form
          customerId: this.uploadInfo.customerId,
          filename: this.uploadInfo.fileName.trim()+".zip",
          initialConfig: false
        };

        console.log(data)
        const deviceTypeId = this.uploadInfo.deviceTypeId; // should come from form
        this.fileUploadResource.createBackendJobEntryForPackageProcessingUsingPOST(payload as any, deviceTypeId).subscribe((d => {
          this.createPackageVersion()
          uploadingPopup.close();
          const successPopup = this.dialog.open(PopupComponent, {
            data: {
              title: this.uploadInfo.title,
              description: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.CONFIG_PKG_UPLOAD_SUCCESS',
              fileName: '',
              showLoading: false,
              showCompleted: true,
              type:TOASTER_TYPES.LOADING_COMPLETE
            }
          });
          successPopup.afterClosed().subscribe(() => {
            this.router.navigate(['/screens/remote-software-management/config-table-view']);
          });
        }));
      },
        error => {
          let title = this.translateService.instant(this.FAILED_TO_UPLOAD_FILE);
          let desc = this.translateService.instant(this.NOT_POSSIBLE_TO_UPLOAD);
          if(error.status === 403){
            title = this.translateService.instant(this.ACCESS_DENIED);
            desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
}
          uploadingPopup.close();
          const failPopup = this.dialog.open(PopupComponent, {
            data: {
              title: title,
              description: desc,
              type:TOASTER_TYPES.ERROR
            }
          });
          failPopup.afterClosed().subscribe(() => {
            this.file = null;
          });
        }
      );
    }, error => {
      let title = this.translateService.instant(this.FAILED_TO_UPLOAD_FILE);
      let desc = this.translateService.instant(this.NOT_POSSIBLE_TO_UPLOAD);
      if (error.status === 403) {
        title = this.translateService.instant(this.ACCESS_DENIED);
        desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
      }
      const failPopup = this.dialog.open(PopupComponent, {
        data: {
          title: title,
          description: desc,
          type:TOASTER_TYPES.ERROR
        }
      });
      failPopup.afterClosed().subscribe(() => {
        this.file = null;
      });
      console.log('Error: ', error);
    });
  }
  

  searchPackage() {
    const updated_no_file_selected = this.translateService.instant(this.NO_FILE_SELECTED);
    const updated_please_select_file = this.translateService.instant(this.PLEASE_SELECT_FILE);
    
    if (!this.file) {
      this.intercom.showToaster(updated_no_file_selected, updated_please_select_file, TOASTER_TYPES.ERROR);
      return;
    }
    this.packageService
      .getPackageVersionBySearchParamUsingPOST(this.uploadInfo.contentType, this.uploadInfo.deviceType, this.uploadInfo.fileName.trim()+".zip", this.uploadInfo.hardwareType, this.uploadInfo.version, this.uploadInfo.title.trim())
      .subscribe((data: any) => {
        this.uploadInfo.packageDataId = data.packageDataId

        if ((!data.packageDataId && !data.packageVersionId)) {
          this.createPackage();
        } else {
          if (data.packageDataId)
            this.updatePackage(data)
          if (data.packageVersionId)
            this.updatePackageVersion(data)
          else
            this.createPackageVersion(true)
        }
      });
  }
  /*
    // jscpd:ignore-end
  */

  createPackage() {
        const createPackagePayload = {
        contentType: this.uploadInfo.contentType,
        deviceTypeId: this.uploadInfo.deviceTypeId,
        customerId: this.selectedCustomerId,
        metadata: {
          "hardwareType": this.uploadInfo.hardwareType
          },
        target: "DEVICE",
        targetType: this.uploadInfo.metaData["hardwareType"]? this.uploadInfo.metaData["hardwareType"] :this.uploadInfo.deviceType,
        title: this.uploadInfo.title,
        expiryOn: new Date()
      }

    this.packageDataResourceService.createPackageDataNewUsingPOST(createPackagePayload as any).subscribe((data: any) => {
      this.uploadInfo.packageDataId = data.packageDataId
      this.uploadSoftwareFile();
    }, (err) => {
      if (err) {
        let title = this.translateService.instant(this.FAILED_TO_UPLOAD_FILE);
        let desc = this.translateService.instant(this.NOT_POSSIBLE_TO_UPLOAD);
        if (err.status === 403) {
          title = this.translateService.instant(this.ACCESS_DENIED);
          desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
        }
        const failPopup = this.dialog.open(PopupComponent, {
          data: {
            title: title,
            description: desc,
            type:TOASTER_TYPES.ERROR
          }
        });
      }
    });
  }

  createPackageVersion(isUploadFile = false) {
    const payload = {
      metadata: this.uploadInfo.metaData,
      packageDataId: this.uploadInfo.packageDataId,
      fileUploadRequestId: this.fileUploadRequestId,
      targetType: this.uploadInfo.target,
      version: this.uploadInfo.version,
      filename: this.uploadInfo.fileName.trim()+".zip",
      description: this.uploadInfo.description,
      activationTime : this.uploadInfo.activationDate
    };

    this.packageService.createPackageVersionUsingPOST(payload as any).subscribe((data: any) => {
      if (isUploadFile)
        this.uploadSoftwareFile()
    });
  }

  /*
    // jscpd:ignore-start
 */
  startUploadFlow() {
    const updated_no_name_provided = this.translateService.instant(this.NO_FILE_SELECTED);
    const updated_enter_pkg_name = this.translateService.instant(this.ENTER_PKG_NAME);
    const updated_invalid_name_provided = this.translateService.instant(this.INVALID_NAME_PROVIDED);
    const updated_correct_file = this.translateService.instant(this.CORRECT_FILE);
    const updated_no_description = this.translateService.instant(this.NO_DESCRIPTION);
    const updated_enter_pkg_desc = this.translateService.instant(this.ENTER_PKG_DESC);
    const updated_invalid_desc_provided = this.translateService.instant(this.INVALID_DESC_PROVIDED);
    const updated_enter_valid_desc = this.translateService.instant(this.ENTER_VALID_DESC);
    const updated_no_device_type_selected = this.translateService.instant(this.NO_DEVICE_TYPE_SELECTED);
    const updated_select_device_type = this.translateService.instant(this.SELECT_DEVICE_TYPEE);
    const updated_no_act_date_selected = this.translateService.instant(this.NO_ACT_DATE_SELECTED);
    const updated_select_act_date = this.translateService.instant(this.SELECT_ACT_DATE);

    if(this.contentOptions.createBtn == 'Next'){
      this.contentOptions.createBtn = 'Upload'
      this.child.showC = false;
      this.child.callShLib();   
      return;
    }
    this.uploadInfo.customerId = this.intercom?.model && this.intercom?.model['selectedCustomer'] && this.intercom?.model['selectedCustomer']?.customerId
    console.log(this.uploadInfo.title, this.uploadInfo.description, this.uploadInfo.activationDate, this.uploadInfo.deviceType);
    if (!this.uploadInfo.title) {
      this.intercom.showToaster(updated_no_name_provided, updated_enter_pkg_name, TOASTER_TYPES.ERROR);
      return;
    } else {
  
      // if (!this.uploadInfo.title) {
      //   this.intercom.showToaster(updated_invalid_name_provided, updated_correct_file, TOASTER_TYPES.ERROR);
      //   return;
      // }
    }
    if (!this.uploadInfo.description) {
      this.intercom.showToaster(updated_no_description, updated_enter_pkg_desc, TOASTER_TYPES.ERROR);
      return;
    } else {
      if (this.uploadInfo.description.length < 3 || this.uploadInfo.description.length > 500) {
        this.intercom.showToaster(updated_invalid_desc_provided, updated_enter_valid_desc, TOASTER_TYPES.ERROR);
        return;
      }
    }
    if (!this.uploadInfo.hardwareType) {
      this.intercom.showToaster(updated_no_device_type_selected, updated_select_device_type, TOASTER_TYPES.ERROR);
      return;
    }
    if (!this.uploadInfo.activationDate) {
      this.intercom.showToaster(updated_no_act_date_selected, updated_select_act_date, TOASTER_TYPES.ERROR);
      return;
    }
    console.log('form clear no error');

    this.searchPackage();
  }
  /*
    // jscpd:ignore-end
  */

  formDataChanged(event) {
    this.formData = event;
    this.uploadInfo.title = this.formData.title;
    this.uploadInfo.description = this.formData.description;
    this.uploadInfo.activationDate = this.formData.activationDate;
    this.uploadInfo.hardwareType = this.formData.deviceType;
    this.uploadInfo.deviceType = this.formData.deviceType;
  }
  /*
    // jscpd:ignore-start
  */
  updatePackage(data) {
    const payload = {
      id: this.uploadInfo.packageDataId,
      metadata: this.uploadInfo.metaData,
      title: this.uploadInfo.title
    };

    this.packageDataResourceService.updatePackageDataUsingPUT(payload as any).subscribe((data: any) => {
      console.log('package update', data);
    });
  }
  /*
     // jscpd:ignore-end
   */
  updatePackageVersion(data) {
    const payload = {

      description: this.uploadInfo.description,
      metadata: this.uploadInfo.metaData,
      packageVersionId: data.packageDataId,
      activationTime : this.uploadInfo.activationDate
    }
    this.packageService.updatePackageVersionUsingPUT(payload as any).subscribe((data: any) => {
      console.log('package update', data);
    });
  }

  checkContentValueAfter(event){
    this.contentOptions.createBtn = event.createBtn;
    this.contentOptions.isDisabled = event.isDisabled ;
    //console.log('event from-',isDisabled);
  }

  onFileDropped(event){
    console.log("on file drop",event);
      const fileList = event;
        this.file = fileList[0];
        if (this.file) {
          this.uploadInfo.fileName = this.file.name.replace('.zip', '')
          const dialogRef = this.dialog.open(PopupComponent, {
            data: {
              title: this.file.name,
              description: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.PROCESSING',
              fileName: '',
              showLoading: true,
              type:TOASTER_TYPES.LOADING
            }

          });
          dialogRef.disableClose = true;
          this.fileName = this.file.name
          this.loading = true;
          this.fileParser
            .parseFileData(fileList, true)
            .subscribe((arg: any) => {
              this.fileData = arg;
              
              if (arg) {
                this.dataSource.data = arg.map((x: any) => {
                this.fileName = this.uploadInfo.fileName;
                this.uploadInfo.metaData = { 'hardwareType': x?.OpConfigurationManifestCollection?.OpConfigurationManifest['device-type'] }
                this.uploadInfo.version = ''+Date.now();
                this.deviceType = x?.OpConfigurationManifestCollection?.OpConfigurationManifest['device-type'];
                this.uploadInfo.hardwareType = this.deviceType;
                this.uploadInfo.deviceType = this.deviceType;
                return {
                  'CONFIGURATION PACKAGE MANIFEST FILE': this.uploadInfo.fileName,
                  'VERSION NUMBER': Date.now(),
                  'DATE': moment().format('DD MMM YYYY'),
                  children : []
                };
                
              });
              const children = [];
              arg.map(x => { x?.OpConfigurationManifestCollection?.OpConfigurationManifest?.submanifest.OpConfigurationSubmanifest.forEach((y:any)=>{
                children.push({"TABLE FILE NAME" : y['file-name'], "VERSION NUMBER" : y['version']});
              }) });
              this.dataSource.data = [{
                ...this.dataSource.data[0],
                children
              }];
              console.log('args', arg, this.dataSource.data);
            }
              this.isUploading = false;
              setTimeout(() => {
                this.loading = false;
                dialogRef.close();
              }, 1000);
            });
          this.loading = true;

        }
  }
  
}
