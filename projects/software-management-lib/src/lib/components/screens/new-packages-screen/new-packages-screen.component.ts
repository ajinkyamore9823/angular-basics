import { HttpClient } from '@angular/common/http';
import { Component, OnDestroy, OnInit, Output, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';

import { DeviceTypeControllerService, FileUploadRequestResourceService } from 'api-lib';
import { FileParserService, IntercomService, PopupComponent, TOASTER_TYPES, ErrorHandlingService, MenuService, UserAuthority } from 'common-lib';
import { PackageVersionResourceService, PackageDataResourceService } from 'api-lib';
import { Pipe, PipeTransform } from '@angular/core';
import { Subscription } from "rxjs";
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
@Component({
  selector: 'lib-new-packages-screen',
  templateUrl: './new-packages-screen.component.html',
  styleUrls: ['./new-packages-screen.component.scss']
})
/*
    // jscpd:ignore-start
  */
export class NewPackagesScreenComponent implements OnInit, OnDestroy {

  PLEASE_WAIT = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.PLEASE_WAIT';
  PLEASE_WAIT_WHILE_FILE_UPLOAD = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.PLEASE_WAIT_WHILE_FILE_UPLOAD';
  NO_FILE_SELECTED = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.NO_FILE_SELECTED';
  PLEASE_SELECT_FILE = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.PLEASE_SELECT_FILE';
  NO_PACKAGE_NAME_PROVIDED = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.NO_PACKAGE_NAME_PROVIDED';
  ENTER_PKG_NAME = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.ENTER_PKG_NAME';
  NO_DESC_PROVIDED = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.NO_DESC_PROVIDED';
  ENTER_SOFT_PKG_DESC = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.ENTER_SOFT_PKG_DESC';
  INVALID_DESC_PROVIDED = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.INVALID_DESC_PROVIDED';
  ENTER_VALID_DESC = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.ENTER_VALID_DESC';
  NO_DEVICE_TYPE_SELECTED = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.NO_DEVICE_TYPE_SELECTED';
  PLEASE_SELECT_DEVICE = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.PLEASE_SELECT_DEVICE';
  NO_ACT_DATE_SELECTED = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.NO_ACT_DATE_SELECTED';
  PLEASE_SELECT_ACT_DATE = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.PLEASE_SELECT_ACT_DATE';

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
    public errorHandlingService: ErrorHandlingService,
    public menuService: MenuService,
    private translateService: TranslateService
  ) { }

  formData: any;
  isDisabled: boolean = true;
  uploadInfo = {
    contentType: 'SOFTWARE',
    target: 'DEVICE',
    fileUrl: null,
    applyCampaign: false,
    fileUploadRequestUuid: null,
    jobType: 'SW_BUNDLE_PARSER',
    version: '1',
    packageDataId: null,
    deviceType: '',
    activationDate: null, // from form
    title: '', // from form
    description: '', // from form
    customerId: this.intercom.model && this.intercom.model.selectedCustomer && this.intercom.model.selectedCustomer.customerId,
    blobPath: 'sw-manifests/',
    createdOn: new Date(),
    fileType: 'SW_BUNDLE_FILE',
    signingAgent: 'CLIENT_SIGNED',
    targetType: 'DEVICE',
    metaData: null,
    hardwareType: null,
    fileName: '',
    deviceTypeId: 55, // remove
    expiryOn: null,
    deviceTypeIdSelected: null
  };
  /*
    // jscpd:ignore-end
  */

  contentOptions = {
    createBtn: 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.UPLOAD',
    cancleBtn: 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.CANCEL',
    tab: ['SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.UPLOAD_BUNDLED_PACKAGE' ],
    onCreateClicked: this.startUploadFlow.bind(this),
    onCancleClicked: this.goBack.bind(this),
    isDisabled : this.isDisabled,
    permissions:[UserAuthority.FILE_MANAGEMENT.CREATE_PACKAGE_VERSION,UserAuthority.FILE_MANAGEMENT.CREATE_PACKAGE_VERSION],
  };
/*
    // jscpd:ignore-start
  */
  componentSelected = 'software-component';
  device: any;
  fileUploadMessage = 'Upload an attachment';
  fileUploadLink = '/screens/device-mgmt/software-component-list';
  componentFileUploadMessage: string;
  data = [];
  displayedColumns = ['SOFTWARE MANIFEST FILE', 'VERSION NUMBER', 'COMPONENT COUNT'];
  innerDisplayedColumns = ['Component File Name', 'Version No'];
  WBColumns = ['Target Type', 'Command', 'Description', 'Parameter Count'];
  HWColumns = ['Hardware Id', 'Description', 'Hardware Position', 'Version'];
  deviceTypeListData = [];
  versionNumber: any;
  
  fileUploadToAzureUrlPart = 'blob.core.windows.net';
  fileUploadToAWSUrlPart = 'kamp-ota-bucket';

  selectedDevice;
  public file: any;
  public loading = false;
  fileData: any;
  dataSource = new MatTableDataSource<any>();

  isUploading = false;
  fileName;
  uuidGet: any;
  /*
    // jscpd:ignore-end
  */

  afterTabSelected() { }

  onEditClicked() { }

  onCreateClicked() {
    this.router.navigateByUrl('/screens/device-mgmt/new-device');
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
    this.intercom.setSelectedModule('software-mgmt');
    this.child.showC = false;
  }
  /*
    // jscpd:ignore-end
  */

  // hasAuthority(authority: string): boolean {
  //   const authorities = this.menuService.getClickedMenuItemAuthorities();
  //   console.log('Checking Authority:', authority, 'User Authorities:', authorities);
  //   return authorities.includes(authority);
  // }
  goBack() {
    this.router.navigateByUrl('/screens/package-management/packages');
  }

  /*
    // jscpd:ignore-start
  */
  onUploadClicked() {
    const updated_please_wait = this.translateService.instant(this.PLEASE_WAIT);
    const updated_please_wait_while_file_upload = this.translateService.instant(this.PLEASE_WAIT_WHILE_FILE_UPLOAD);

    if (this.isUploading) {
      this.intercom.showToaster(updated_please_wait, updated_please_wait_while_file_upload, TOASTER_TYPES.WARNING);
      return;
    }
    const inp = document.getElementById('file_input') as any;
    inp.value = '';
    inp.click();
    console.log('on file upload click', inp);

    inp.onchange = (event) => {
      if (inp.files && event.target.value !== '') {
        this.file = null;
        const fileList = inp.files;
        this.file = fileList[0];
        if (this.file) {
          this.uploadInfo.fileName = this.file.name.replace('.zip', '');
          const dialogRef = this.dialog.open(PopupComponent, {
            data: {
              title: this.file.name,
              description: 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.PROCESSING',
              fileName: '',
              showLoading: true,
              type:TOASTER_TYPES.LOADING
            }
          });
          dialogRef.disableClose = true;
          this.fileName = this.file.name;
          this.loading = true;
          this.fileParser
            .parseFileData(fileList, true)
            .subscribe(arg => {
              this.fileData = arg;
              // if (!arg) {
              //   this.loading = false;
              //   dialogRef.close();
              //   setTimeout(() => {
              //     this.intercom.showToaster('Invalid file uploaded', 'please select valid zip file', TOASTER_TYPES.ERROR)
              //   }, 1000);
              //   return;
              // }

              
              if (arg) {
                this.dataSource.data = arg.map(x => {
                  this.uploadInfo.metaData = { hardwareType: x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor['device-type']};
                  this.uploadInfo.version = x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor['UpdateId'];
                  let opswm = [];
                  if(Array.isArray(x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor) === false){
                    opswm.push(x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor);
                  }
                  return {
                    'COMMON.UPDATEID': Array.isArray(x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor) ?
                      x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor.map(y => y['UpdateId']) :
                      [x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor?.['UpdateId']]?.map(id => {
                        if (typeof id === 'object') {
                          // If 'UpdateId' is an object, display its properties (customize as needed)
                          return JSON.stringify(id);
                        } else {
                          return id;
                        }
                      }) || [],
                    'COMMON.COMPONENT_COUNT' : Array.isArray(x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor) ?
                    x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor?.length || 1 :
                    1,
                  
                    children : Array.isArray(x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor) === false?
                    opswm.map((y: any) => {
                      return {'COMMON.UPDATEID' : y['UpdateId'] , 'COMMON.DDVERSION' : y['DDVersion'] , 'COMMON.OBJECTURI' : y['ObjectURI'] , 'COMMON.UPDATETITLE' : y['UpdateTitle'] , 'COMMON.UPDATEVERSION' : y['UpdateVersion'] , 'COMMON.RELEASENOTES' : y['ReleaseNotes'] , 'COMMON.EIT' : y['EstimatedInstallTime'] , 'COMMON.SIZE' : y['Size'] , 'COMMON.UDIT' : y['UserDownloadInteractionType'] ,  'COMMON.UUIT' : y['UserUpdateInteractionType'] ,  'COMMON.LANGUAGE' : y['Language']};
                    }):                    
                    x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor?.map((y: any) => {
                      return {'UPDATEID' : y['UpdateId'] , 'DDVERSION' : y['DDVersion'] , 'OBJECTURI' : y['ObjectURI'] , 'UPDATETITLE' : y['UpdateTitle'] , 'UPDATEVERSION' : y['UpdateVersion'] , 'RELEASENOTES' : y['ReleaseNotes'] , 'EIT' : y['EstimatedInstallTime'] , 'SIZE' : y['Size'] , 'UDIT' : y['UserDownloadInteractionType'] ,  'UUIT' : y['UserUpdateInteractionType'] ,  'LANGUAGE' : y['Language']};
                    })
                  };

                });

                console.log('args', arg, this.dataSource.data);
              }

              this.isUploading = false;
              // this.buildFileContentsAsDataSource(arg)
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
      this.uuidGet = x.uuid;
      const url = x.fileStorageUrl + '?' + x.uploadSecurityData;
      const formData: FormData = new FormData();
      formData.append('file', this.file);
      const uploadingPopup = this.dialog.open(PopupComponent, {
        data: {
          title: this.uploadInfo.title,
          description: 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.SOFT_PKG_UPLOADING',
          fileName: this.uploadInfo.title,
          showLoading: true,
          type:TOASTER_TYPES.LOADING
        }
      });
      this.uploadInfo.fileUrl = x.fileStorageUrl;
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
          filename: this.file.name,
          initialConfig: false
        };

        console.log(data);
        const deviceTypeId = this.uploadInfo.deviceTypeId; // should come from form
        this.fileUploadResource.createBackendJobEntryForPackageProcessingUsingPOST(payload as any, deviceTypeId).subscribe((d => {
          this.createPackageVersion();
          uploadingPopup.close();
          const successPopup = this.dialog.open(PopupComponent, {
            data: {
              title: this.uploadInfo.title,
              description: 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.SOFT_PKG_UPLOADED_SUCCESS',
              showLoading: false,
              showCompleted: true,
              type:TOASTER_TYPES.LOADING_COMPLETE
            }
          });
          successPopup.afterClosed().subscribe(() => {
            this.router.navigate(['/screens/package-management/packages']);
          });
        }));
      },
        error => {
          uploadingPopup.close();
          const failPopup = this.dialog.open(PopupComponent, {
            data: {
              title: 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.FAILED_UPLOAD_FILE',
              description: `SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.NOT_POSSIBLE_TO_UPLOAD`,
              type:TOASTER_TYPES.ERROR
            }
          });
          failPopup.afterClosed().subscribe(() => {
            this.file = null;
          });
          console.log('Error: ', error);
        }
      );
    });
  }
  /*
    // jscpd:ignore-end
  */

  searchPackage() {
    const updated_no_file_selected = this.translateService.instant(this.NO_FILE_SELECTED);
    const updated_please_select_file = this.translateService.instant(this.PLEASE_SELECT_FILE);

    if (!this.file) {
      this.intercom.showToaster(updated_no_file_selected, updated_please_select_file, TOASTER_TYPES.ERROR);
      return;
    }
    this.packageService
      //.getPackageVersionBySearchParamUsingPOST(this.uploadInfo.contentType, this.uploadInfo.deviceType, this.uploadInfo.fileName.trim() +'.zip', this.uploadInfo.metaData['hardwareType'], this.uploadInfo.version, this.uploadInfo.title.trim())      
      .getPackageVersionBySearchParamUsingPOST(this.uploadInfo.contentType, this.uploadInfo.deviceType, this.uploadInfo.fileName.trim() +'.zip', this.uploadInfo.hardwareType, this.uploadInfo.version, this.uploadInfo.title.trim())
      .subscribe((data: any) => {
        console.log('searchPackage data', data);
        this.uploadInfo.packageDataId = data.packageDataId;

        if ((!data.packageDataId || !data.packageVersionId)) {
          this.createPackage();
        } else {
          if (data.packageDataId) {
            this.updatePackage(data)           
          }
          if (data.packageVersionId) {
            this.updatePackageVersion(data)
          }
          else {
            this.createPackageVersion(true)
          }
        }
      });
  }

  createPackage() {

    // const createPackagePayload = {
    //   contentType: this.uploadInfo.contentType,
    //   metadata: this.uploadInfo.metaData,
    //   target: this.uploadInfo.target,
    //   targetType: 'DEVICE',
    //   title: this.uploadInfo.title,
    // };
    const createPackagePayload = {
        contentType: this.uploadInfo.contentType,
        customerId: this.selectedCustomerId,
        metadata: this.uploadInfo.metaData,
        target: 'DEVICE',
        targetType: this.uploadInfo.deviceType,
        title: this.uploadInfo.title,
        deviceTypeId: this.uploadInfo.deviceTypeIdSelected
      };
      
    this.packageDataResourceService.createPackageDataNewUsingPOST(createPackagePayload as any).subscribe((data: any) => {
      console.log('create package data', data);
      this.uploadInfo.packageDataId = data.packageDataId;
      this.uploadSoftwareFile();
    });
  }

  createPackageVersion(isUploadFile = false) {
    const payload = {
      metadata: this.uploadInfo.metaData,
      packageDataId: this.uploadInfo.packageDataId,
      targetType: this.uploadInfo.target,
      version: this.uploadInfo.version,
      filename: this.uploadInfo.fileName.trim() +'.zip',
      description: this.uploadInfo.description,
      activationTime : this.uploadInfo.activationDate
    };
    if(this.uuidGet) {
      payload['fileUploadRequestId'] = this.uuidGet;
    }

    this.packageService.createPackageVersionUsingPOST(payload as any).subscribe((data: any) => {
      console.log('package version', data);
      if (isUploadFile) {
        this.uploadSoftwareFile()
      }
    });
  }

  startUploadFlow() {
    const updated_no_package_name_provided = this.translateService.instant(this.NO_PACKAGE_NAME_PROVIDED);
    const updated_enter_pkg_name = this.translateService.instant(this.ENTER_PKG_NAME);
    const updated_no_desc_provided = this.translateService.instant(this.NO_DESC_PROVIDED);
    const updated_enter_pkg_desc = this.translateService.instant(this.ENTER_SOFT_PKG_DESC);
    const updated_invalid_desc_provided = this.translateService.instant(this.INVALID_DESC_PROVIDED);
    const updated_enter_valid_desc = this.translateService.instant(this.ENTER_VALID_DESC);
    const updated_no_device_type_selected = this.translateService.instant(this.NO_DEVICE_TYPE_SELECTED);
    const updated_please_select_device = this.translateService.instant(this.PLEASE_SELECT_DEVICE);
    const updated_no_act_date_selected = this.translateService.instant(this.NO_ACT_DATE_SELECTED);
    const updated_please_select_act_date = this.translateService.instant(this.PLEASE_SELECT_ACT_DATE);

    if(this.contentOptions.createBtn == 'Next'){
      this.contentOptions.createBtn = 'Upload'
      this.child.showC = false;
      this.contentOptions.isDisabled = true;
      this.child.callShLib();   
      return;
    }
    this.uploadInfo.customerId = this.intercom.model && this.intercom.model.selectedCustomer && this.intercom.model.selectedCustomer.customerId;
    console.log(this.uploadInfo.title, this.uploadInfo.description, this.uploadInfo.activationDate, this.uploadInfo.deviceType);
    if (!this.uploadInfo.title) {
      this.intercom.showToaster(updated_no_package_name_provided, updated_enter_pkg_name, TOASTER_TYPES.ERROR);
      return;
    } else {
      const pattern=/^(?=[a-zA-Z])([-._a-zA-Z0-9]+[a-zA-Z])?$/;
      // if (!pattern.test(this.uploadInfo.title)) {
      //   this.intercom.showToaster('Invalid Package Name provided', 'Please enter valid software package name', TOASTER_TYPES.ERROR);
      //   return;
      // }
    }
    if (!this.uploadInfo.description) {
      this.intercom.showToaster(updated_no_desc_provided, updated_enter_pkg_desc, TOASTER_TYPES.ERROR);
      return;
    } else {
      if (this.uploadInfo.description.length < 3 || this.uploadInfo.description.length > 500) {
        this.intercom.showToaster(updated_invalid_desc_provided, updated_enter_valid_desc, TOASTER_TYPES.ERROR);
        return;
      }
    }
    if (!this.uploadInfo.deviceType) {
      this.intercom.showToaster(updated_no_device_type_selected, updated_please_select_device, TOASTER_TYPES.ERROR);
      return;
    }
    if (!this.uploadInfo.activationDate) {
      this.intercom.showToaster(updated_no_act_date_selected, updated_please_select_act_date, TOASTER_TYPES.ERROR);
      return;
    }
    console.log('form clear no error');
    this.searchPackage();
    // const dialogRef = this.dialog.open(PopupComponent, {
    //   data: {
    //     title: this.uploadInfo.title,
    //     description: 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.PROCESSING',
    //     fileName: this.uploadInfo.title,
    //     showLoading: true,
    //     type:TOASTER_TYPES.LOADING
    //   }
    // });
    // setTimeout(() => {
    //   this.loading = false;
    //   dialogRef.close();
    // }, 1000);
  }

  /*
    // jscpd:ignore-start
  */
  formDataChanged(event) {
    this.formData = event;
    console.log('formdata event from child', this.formData);
    this.uploadInfo.title = this.formData.title;
    this.uploadInfo.description = this.formData.description;
    this.uploadInfo.activationDate = this.formData.activationDate;
    this.uploadInfo.deviceTypeIdSelected = this.formData.deviceTypeIdSelected;
  }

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

  updatePackageVersion(data) {
    const payload = {

      description: this.uploadInfo.description,
      metadata: this.uploadInfo.metaData,
      packageVersionId: data.packageVersionId,
      activationTime : this.uploadInfo.activationDate

    };
    this.packageService.updatePackageVersionUsingPUT(payload as any).subscribe((data: any) => {
      console.log('package update', data);
      const successPopup = this.dialog.open(PopupComponent, {
        data: {
          title: this.uploadInfo.title,
          description: 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.SOFT_PKG_UPLOADED_SUCCESS',
          showLoading: false,
          showCompleted: true,
          type:TOASTER_TYPES.LOADING_COMPLETE
        }
      });
      successPopup.afterClosed().subscribe(() => {
        this.router.navigate(['/screens/package-management/packages']);
      });
    }, error => {
      const failPopup = this.dialog.open(PopupComponent, {
        data: {
          title: 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.FAILED_UPDATE_PKG',
          description: `SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.FOUND_EXISTING_PKG`,
          type:TOASTER_TYPES.ERROR
        }
      });
      failPopup.afterClosed().subscribe(() => {
        this.file = null;
      });
      console.log('Error: ', error);
    });
  }
  /*
     // jscpd:ignore-end
   */

  /*
    // jscpd:ignore-start
  */
  onFileDropped(event) {
    console.log('on file drop', event);
    const fileList = event;
    this.file = fileList[0];
    if (this.file) {
      this.uploadInfo.fileName = this.file.name.replace('.zip', '');
      const dialogRef = this.dialog.open(PopupComponent, {
        data: {
          title: 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.PROCESSING',
          description: `SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.FILE_IS_EXTRACTING`,
          fileName: this.file.name,
          showLoading: true,
          type:TOASTER_TYPES.LOADING
        }
      });
      dialogRef.disableClose = true;
      this.fileName = this.file.name;
      this.loading = true;
      this.fileParser.parseFileData(fileList, true).subscribe(arg => {
        this.fileData = arg;
        if (arg) {
          this.dataSource.data = arg.map(x => {
            this.uploadInfo.metaData = {
              'device-type': x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor['device-type']
            };
            this.uploadInfo.version = x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor['UpdateId'];
            let opswm = [];
            if(Array.isArray(x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor) === false){
              opswm.push(x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor);
            }
            return {
              'DOWNLOAD DESCRIPTOR': x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor['device-type'],
              'UPDATEID': x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor['UpdateId'],
              'COMPONENT COUNT': x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor?.length,
              children: Array.isArray(x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor) === false?
              opswm.map((y: any) => {
                return {'DEVICE-TYPE' : y['device-type'], 'UPDATEID' : y['UpdateId'] , 'DDVERSION' : y['DDVersion'] , 'OBJECTURI' : y['ObjectURI'] , 'UPDATETITLE' : y['UpdateTitle'] , 'UPDATEVERSION' : y['UpdateVersion'] , 'RELEASENOTES' : y['ReleaseNotes'] , 'EIT' : y['EstimatedInstallTime'] , 'SIZE' : y['Size'] , 'UDIT' : y['UserDownloadInteractionType'] ,  'UUIT' : y['UserUpdateInteractionType'] ,  'LANGUAGE' : y['Language']};
              }):                    
              x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor?.submanifest?.OpSoftwareSubmanifest.map((y: any) => {
                return {'DEVICE-TYPE' : y['device-type'], 'UPDATEID' : y['UpdateId'] , 'DDVERSION' : y['DDVersion'] , 'OBJECTURI' : y['ObjectURI'] , 'UPDATETITLE' : y['UpdateTitle'] , 'UPDATEVERSION' : y['UpdateVersion'] , 'RELEASENOTES' : y['ReleaseNotes'] , 'EIT' : y['EstimatedInstallTime'] , 'SIZE' : y['Size'] , 'UDIT' : y['UserDownloadInteractionType'] ,  'UUIT' : y['UserUpdateInteractionType'] ,  'LANGUAGE' : y['Language']};
              })

            };

          });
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
  /*
    // jscpd:ignore-end
  */

  checkContentValueAfter(event){
    this.contentOptions.createBtn = event.createBtn;
    this.contentOptions.isDisabled = event.isDisabled ;
    //console.log('event from-',isDisabled);
  }


}
