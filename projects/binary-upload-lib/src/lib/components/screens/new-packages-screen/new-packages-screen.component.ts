import { HttpClient } from '@angular/common/http';
import { Component, OnInit, Output, ViewChild,Inject, InjectionToken, OnDestroy  } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { Subscription } from "rxjs";
import { FileParserService, IntercomService, PopupComponent, TOASTER_TYPES, ErrorHandlingService } from 'common-lib';
import { PackageVersionResourceService, PackageDataResourceService, BinaryFileDetailsResourceService, FileUploadRequestResourceService } from 'api-lib';
import { Pipe, PipeTransform } from '@angular/core';
import { SuccessPopupComponent } from '../../success-popup/success-popup/success-popup.component';
import { TranslateService } from '@ngx-translate/core';

// export const INTERCOM_SERVICE = new InjectionToken<IntercomService>('IntercomService');
// export const FILE_PARSER_SERVICE = new InjectionToken<FileParserService>('FileParserService');



@Component({
  selector: 'lib-new-packages-screen',
  templateUrl: './new-packages-screen.component.html',
  styleUrls: ['./new-packages-screen.component.css']
})
export class NewPackagesScreenComponent implements OnInit, OnDestroy{

  PLEASE_WAIT = 'FILE_MANAGEMENT.BINARY_FILE_UPLOAD.DASHBOARD.PLEASE_WAIT';
  PLEASE_WAIT_DESC = 'FILE_MANAGEMENT.BINARY_FILE_UPLOAD.DASHBOARD.PLEASE_WAIT_DESC';
  INVALID_FILE = 'FILE_MANAGEMENT.BINARY_FILE_UPLOAD.DASHBOARD.INVALID_FILE';
  UPLOAD_RPM = 'FILE_MANAGEMENT.BINARY_FILE_UPLOAD.DASHBOARD.UPLOAD_RPM';
  NO_FILE_SELECTED = 'FILE_MANAGEMENT.BINARY_FILE_UPLOAD.DASHBOARD.NO_FILE_SELECTED';
  PLEASE_SELECT_FILE = 'FILE_MANAGEMENT.BINARY_FILE_UPLOAD.DASHBOARD.PLEASE_SELECT_FILE';
  FAILED_UPLOAD_FILE = 'FILE_MANAGEMENT.BINARY_FILE_UPLOAD.DASHBOARD.FAILED_UPLOAD_FILE';
  FAILED_UPLOAD_FILE_DESC = 'FILE_MANAGEMENT.BINARY_FILE_UPLOAD.DASHBOARD.FAILED_UPLOAD_FILE_DESC';
  FILE_PRESENT = 'FILE_MANAGEMENT.BINARY_FILE_UPLOAD.DASHBOARD.FILE_PRESENT';
  FAILED_CREATE_UPLOAD_REQ = 'FILE_MANAGEMENT.BINARY_FILE_UPLOAD.DASHBOARD.FAILED_CREATE_UPLOAD_REQ';
  THERE_WAS_ERROR = 'FILE_MANAGEMENT.BINARY_FILE_UPLOAD.DASHBOARD.THERE_WAS_ERROR';

  @ViewChild('shlib') child: any;
  @ViewChild('forBtnValue') forBtnValue : any;
  selectedCustomerSubscription: Subscription;
  selectedCustomerId;

  constructor(
    public intercom: IntercomService,
    private router: Router,
    private dialog: MatDialog,
    private fileParser: FileParserService,
    private packageService: PackageVersionResourceService,
    private fileUploadResource: FileUploadRequestResourceService,
    private httpClient: HttpClient,
    private packageDataResourceService: PackageDataResourceService,
    public errorHandlingService: ErrorHandlingService,
    public binaryFileDetailsResourceService: BinaryFileDetailsResourceService,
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
    customerId: this.intercom?.model && this.intercom?.model.selectedCustomer && this.intercom?.model?.selectedCustomer?.customerId,
    blobPath: 'sw-manifests/',
    createdOn: new Date(),
    fileType: 'SW_BUNDLE_FILE',
    signingAgent: 'CLIENT_SIGNED',
    targetType: 'DEVICE',
    metaData: null,
    hardwareType: null,
    fileName: '',
    deviceTypeId: 55, // remove
    expiryOn: null
  };

  contentOptions = {
    createBtn: 'FILE_MANAGEMENT.BINARY_FILE_UPLOAD.NEW_FILE.UPLOAD',
    cancleBtn: 'FILE_MANAGEMENT.BINARY_FILE_UPLOAD.NEW_FILE.BACK',
    tab: ['FILE_MANAGEMENT.BINARY_FILE_UPLOAD.NEW_FILE.BINARY_FILE'],
    onCreateClicked: this.uploadBinaryFile.bind(this),
    onCancleClicked: this.goBack.bind(this),
    isDisabled : this.isDisabled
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
  fileSize: any;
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

  goBack() {
    this.router.navigateByUrl('/screens/remote-software-management/binary-packages');
  }

   /*
    // jscpd:ignore-start
  */
  onUploadClicked() {
    const updated_plaese_wait = this.translateService.instant(this.PLEASE_WAIT);
    const updated_plaese_wait_desc = this.translateService.instant(this.PLEASE_WAIT_DESC);
    const updated_invalid_file = this.translateService.instant(this.INVALID_FILE);
    const updated_upload_rpm = this.translateService.instant(this.UPLOAD_RPM);

    if (this.isUploading) {
      this.intercom.showToaster(updated_plaese_wait, updated_plaese_wait_desc, TOASTER_TYPES.WARNING);
      return;
    }

    let inp = document.getElementById('file_input') as any;
    
    if (inp) {
      inp.parentNode.removeChild(inp);
    }

    inp = document.createElement('input');
    inp.type = 'file';
    inp.id = 'file_input';
    inp.accept = '.rpm';
    document.body.appendChild(inp);

    inp.click();

    inp.onchange = (event) => {
      if (inp.files && event.target.value !== '') {
        this.file = null;
        const fileList = inp.files;
        this.file = fileList[0];
        console.log("File selected -- ", this.file);
        if(this.file.type.includes('zip') || this.file.name.includes('.zip')) {
          this.intercom.showToaster(updated_invalid_file, updated_upload_rpm, TOASTER_TYPES.ERROR);
        } else if (this.file) {
          this.uploadInfo.fileName = this.file.name.replace('.bin', '');
          const dialogRef = this.dialog.open(PopupComponent, {
            data: {
              title: this.file.name,
              description: 'FILE_MANAGEMENT.BINARY_FILE_UPLOAD.DASHBOARD.PROCESSING',
              fileName: '',
              showLoading: true,
              type:TOASTER_TYPES.LOADING
            }
          });
          dialogRef.disableClose = true;
          this.fileName = this.file.name;
          this.fileSize = (this.file.size / (1024*1024)).toFixed(2);
          this.fileData = true;
          dialogRef.close();
          // this.loading = true;
          // this.fileParser
          //   .parseFileData(fileList, true)
          //   .subscribe(arg => {
          //     this.fileData = arg;
          //     console.log("See fileData - ", this.fileData);
          //     console.log("See file upload - ", this.file);
          //     console.log("See file zie - ", this.file.size);
              // if (!arg) {
              //   this.loading = false;
              //   dialogRef.close();
              //   setTimeout(() => {
              //     this.intercom.showToaster('Invalid file uploaded', 'please select valid zip file', TOASTER_TYPES.ERROR)
              //   }, 1000);
              //   return;
              // }

              
              // if (arg) {
              //   this.dataSource.data = arg.map(x => {
              //     this.uploadInfo.metaData = { hardwareType: x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor['device-type']};
              //     this.uploadInfo.version = x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor['UpdateId'];
              //     let opswm = [];
              //     if(Array.isArray(x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor) === false){
              //       opswm.push(x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor);
              //     }
              //     return {
              //       'DOWNLOAD DESCRIPTOR': x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor['device-type'],
              //       'UPDATEID': x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor['UpdateId'],
              //       'COMPONENT COUNT': x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor?.length,
              //       children : Array.isArray(x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor) === false?
              //       opswm.map((y: any) => {
              //         return {'DEVICE-TYPE' : y['device-type'], 'UPDATEID' : y['UpdateId'] , 'DDVERSION' : y['DDVersion'] , 'OBJECTURI' : y['ObjectURI'] , 'UPDATETITLE' : y['UpdateTitle'] , 'UPDATEVERSION' : y['UpdateVersion'] , 'RELEASENOTES' : y['ReleaseNotes'] , 'EIT' : y['EstimatedInstallTime'] , 'SIZE' : y['Size'] , 'UDIT' : y['UserDownloadInteractionType'] ,  'UUIT' : y['UserUpdateInteractionType'] ,  'LANGUAGE' : y['Language']};
              //       }):                    
              //       x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor?.map((y: any) => {
              //         return {'DEVICE-TYPE' : y['device-type'], 'UPDATEID' : y['UpdateId'] , 'DDVERSION' : y['DDVersion'] , 'OBJECTURI' : y['ObjectURI'] , 'UPDATETITLE' : y['UpdateTitle'] , 'UPDATEVERSION' : y['UpdateVersion'] , 'RELEASENOTES' : y['ReleaseNotes'] , 'EIT' : y['EstimatedInstallTime'] , 'SIZE' : y['Size'] , 'UDIT' : y['UserDownloadInteractionType'] ,  'UUIT' : y['UserUpdateInteractionType'] ,  'LANGUAGE' : y['Language']};
              //       })
              //     };

              //   });

              //   console.log('args', arg, this.dataSource.data);
              // }

          //     this.isUploading = false;
          //     // this.buildFileContentsAsDataSource(arg)
          //     setTimeout(() => {
          //       this.loading = false;
          //       dialogRef.close();
          //     }, 1000);
          //   });
          // this.loading = true;
          this.contentOptions.isDisabled = event.isDisabled ;

        }
      }
    };
  }
  /*
    // jscpd:ignore-end
  */
 

  // onUploadClicked() {
    
  //   if (this.isUploading) {
  //        this.intercom.showToaster('Please wait...', 'Please wait while file is uploading', TOASTER_TYPES.WARNING);
  //         return;
  //       }
  //      const inp = document.getElementById('file_input') as any;
  //       inp.value = '';
  //       inp.click();
  //        console.log('on file upload click', inp);

         
  // }

  public uploadSoftwareFile() {
    const updated_no_file_selected = this.translateService.instant(this.NO_FILE_SELECTED);
    const updated_plaese_select_file = this.translateService.instant(this.PLEASE_SELECT_FILE);

    if (!this.file) {
      this.intercom.showToaster(updated_no_file_selected, updated_plaese_select_file, TOASTER_TYPES.ERROR);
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
      const formData: FormData = new FormData();
      formData.append('file', this.file);
      const uploadingPopup = this.dialog.open(PopupComponent, {
        data: {
          title: this.uploadInfo.title,
          description: 'FILE_MANAGEMENT.BINARY_FILE_UPLOAD.DASHBOARD.SOFTWARE_PKG_UPLOADING',
          fileName: '',
          showLoading: true,
          type:TOASTER_TYPES.LOADING
        }
      });
      this.uploadInfo.fileUrl = x.fileStorageUrl;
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
      uploadingPopup.disableClose = true;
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
              description: 'FILE_MANAGEMENT.BINARY_FILE_UPLOAD.DASHBOARD.PKG_UPLOAD_SUCCESS',
              showLoading: false,
              showCompleted: true,
              type:TOASTER_TYPES.LOADING_COMPLETE
            }
          });
          successPopup.afterClosed().subscribe(() => {
            this.router.navigate(['/screens/remote-software-managements/binary-packages']);
          });
        }));
      },
        error => {
          uploadingPopup.close();
          const failPopup = this.dialog.open(PopupComponent, {
            data: {
              title: 'FILE_MANAGEMENT.BINARY_FILE_UPLOAD.DASHBOARD.FAILED_UPLOAD_FILE',
              description: `FILE_MANAGEMENT.BINARY_FILE_UPLOAD.DASHBOARD.FAILED_UPLOAD_FILE_DESC`,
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
    // jscpd:ignore-start
  */
  searchPackage() {
    const updated_no_file_selected = this.translateService.instant(this.NO_FILE_SELECTED);
    const updated_plaese_select_file = this.translateService.instant(this.PLEASE_SELECT_FILE);

    if (!this.file) {
      this.intercom.showToaster(updated_no_file_selected, updated_plaese_select_file, TOASTER_TYPES.ERROR);
      return;
    }
    this.packageService
      //.getPackageVersionBySearchParamUsingPOST(this.uploadInfo.contentType, this.uploadInfo.deviceType, this.uploadInfo.fileName.trim() +'.zip', this.uploadInfo.metaData['hardwareType'], this.uploadInfo.version, this.uploadInfo.title.trim())
      .getPackageVersionBySearchParamUsingPOST(this.uploadInfo.contentType, this.uploadInfo.deviceType, this.uploadInfo.fileName.trim() +'.bin', this.uploadInfo.metaData.hardwareType, this.uploadInfo.version, this.uploadInfo.title.trim())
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
  /*
    // jscpd:ignore-end
  */

  /*
    // jscpd:ignore-start
  */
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
        title: this.uploadInfo.title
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
      filename: this.uploadInfo.fileName.trim() +'.bin',
      description: this.uploadInfo.description,
      activationTime : this.uploadInfo.activationDate
    };

    this.packageService.createPackageVersionUsingPOST(payload as any).subscribe((data: any) => {
      console.log('package version', data);
      if (isUploadFile) {
        this.uploadSoftwareFile()
      }
    });
  }
  /*
    // jscpd:ignore-end
  */

  /*
     // jscpd:ignore-start
   */
  startUploadFlow() {
    const dialogRef = this.dialog.open(PopupComponent, {
      data: {
      
        description: 'FILE_MANAGEMENT.BINARY_FILE_UPLOAD.DASHBOARD.BIN_FILE_UPLOAD_SUCCESS',
        type:TOASTER_TYPES.SUCCESS
        
      }
    });
    dialogRef.disableClose = false;
    dialogRef.afterClosed().subscribe(() => {
      this.router.navigate(['/screens/remote-software-management/binary-packages']);
    });
    console.log('form clear no error');
  }

  formDataChanged(event) {
    this.formData = event;
    console.log('formdata event from child', this.formData);
    this.uploadInfo.title = this.formData.title;
    this.uploadInfo.description = this.formData.description;
    this.uploadInfo.activationDate = this.formData.activationDate;

  }
  /*
     // jscpd:ignore-end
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
    // jscpd:ignore-start
  */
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
          description: 'FILE_MANAGEMENT.BINARY_FILE_UPLOAD.DASHBOARD.SOFT_PKG_UPDATED',
          showLoading: false,
          showCompleted: true,
          type:TOASTER_TYPES.LOADING_COMPLETE
        }
      });
      successPopup.afterClosed().subscribe(() => {
        this.router.navigate(['/screens/remote-software-managements/binary-packages']);
      });
    }, error => {
      const failPopup = this.dialog.open(PopupComponent, {
        data: {
          title: 'FILE_MANAGEMENT.BINARY_FILE_UPLOAD.DASHBOARD.FAILED_UPDATE_PKG',
          description: `FILE_MANAGEMENT.BINARY_FILE_UPLOAD.DASHBOARD.FAILED_UPDATE_PKG_DESC`,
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
    const updated_invalid_file = this.translateService.instant(this.INVALID_FILE);
    const updated_upload_rpm = this.translateService.instant(this.UPLOAD_RPM);

    console.log('on file drop', event);
    const fileList = event;
    this.file = fileList[0];
    console.log("File selected drop - ", this.file);
    if(this.file.type.includes('zip') || this.file.name.includes('.zip')) {
      this.intercom.showToaster(updated_invalid_file, updated_upload_rpm, TOASTER_TYPES.ERROR);
    } else if (this.file) {
      this.uploadInfo.fileName = this.file.name.replace('.bin', '');
      const dialogRef = this.dialog.open(PopupComponent, {
        data: {
          title: 'FILE_MANAGEMENT.BINARY_FILE_UPLOAD.DASHBOARD.PROCESSING',
          description: `FILE_MANAGEMENT.BINARY_FILE_UPLOAD.DASHBOARD.FILE_IS_EXTRACTING`,
          fileName: this.file.name,
          showLoading: true,
          type:TOASTER_TYPES.LOADING
        }
      });
      dialogRef.disableClose = true;
      this.fileName = this.file.name;
      this.fileSize = (this.file.size / (1024*1024)).toFixed(2);
      this.fileData = true;
      this.contentOptions.isDisabled = false ;
      dialogRef.close();
      // this.loading = true;
      // this.fileParser.parseFileData(fileList, true).subscribe(arg => {
      //   this.fileData = arg;
        // if (arg) {
        //   this.dataSource.data = arg.map(x => {
        //     this.uploadInfo.metaData = {
        //       'device-type': x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor['device-type']
        //     };
        //     this.uploadInfo.version = x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor['UpdateId'];
        //     let opswm = [];
        //     if(Array.isArray(x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor) === false){
        //       opswm.push(x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor);
        //     }
        //     return {
        //       'DOWNLOAD DESCRIPTOR': x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor['device-type'],
        //       'UPDATEID': x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor['UpdateId'],
        //       'COMPONENT COUNT': x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor?.length,
        //       children: Array.isArray(x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor) === false?
        //       opswm.map((y: any) => {
        //         return {'DEVICE-TYPE' : y['device-type'], 'UPDATEID' : y['UpdateId'] , 'DDVERSION' : y['DDVersion'] , 'OBJECTURI' : y['ObjectURI'] , 'UPDATETITLE' : y['UpdateTitle'] , 'UPDATEVERSION' : y['UpdateVersion'] , 'RELEASENOTES' : y['ReleaseNotes'] , 'EIT' : y['EstimatedInstallTime'] , 'SIZE' : y['Size'] , 'UDIT' : y['UserDownloadInteractionType'] ,  'UUIT' : y['UserUpdateInteractionType'] ,  'LANGUAGE' : y['Language']};
        //       }):                    
        //       x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor?.submanifest?.OpSoftwareSubmanifest.map((y: any) => {
        //         return {'DEVICE-TYPE' : y['device-type'], 'UPDATEID' : y['UpdateId'] , 'DDVERSION' : y['DDVersion'] , 'OBJECTURI' : y['ObjectURI'] , 'UPDATETITLE' : y['UpdateTitle'] , 'UPDATEVERSION' : y['UpdateVersion'] , 'RELEASENOTES' : y['ReleaseNotes'] , 'EIT' : y['EstimatedInstallTime'] , 'SIZE' : y['Size'] , 'UDIT' : y['UserDownloadInteractionType'] ,  'UUIT' : y['UserUpdateInteractionType'] ,  'LANGUAGE' : y['Language']};
        //       })

        //     };

        //   });

        //   console.log('args', arg, this.dataSource.data);
        // }
      //   this.isUploading = false;
      //   setTimeout(() => {
      //     this.loading = false;
      //     dialogRef.close();
      //   }, 1000);
      // });
    }
  }
  /*
    // jscpd:ignore-end
  */
  

  checkContentValueAfter(event){
    this.contentOptions.createBtn = event.createBtn;
    this.contentOptions.isDisabled = event.isDisabled ;
    console.log('event from-');
  }

  /**
   * Method to handle binary file upload
   */

  /*
     // jscpd:ignore-start
   */
  uploadBinaryFile() {
    const updated_no_file_selected = this.translateService.instant(this.NO_FILE_SELECTED);
    const updated_please_select_file = this.translateService.instant(this.PLEASE_SELECT_FILE);
    const updated_failed_upoad_file = this.translateService.instant(this.FAILED_UPLOAD_FILE);
    const updated_failed_upload_file_desc = this.translateService.instant(this.FAILED_UPLOAD_FILE_DESC);
    const updated_file_present = this.translateService.instant(this.FILE_PRESENT);
    const updated_failed_create_upload_req = this.translateService.instant(this.FAILED_CREATE_UPLOAD_REQ);
    const updated_there_was_error = this.translateService.instant(this.THERE_WAS_ERROR);

    if (!this.file) {
      this.intercom.showToaster(updated_no_file_selected, updated_please_select_file, TOASTER_TYPES.ERROR);
      return;
    }

    const uploadReq = {
      blobPath: 'sw-manifests/',
      createdOn: new Date(),
      fileSize: this.file.size,
      customerId: this.selectedCustomerId,
      fileType: 'BINARY_FILE',
      filename: this.file.name,
      signingAgent: 'CLIENT_SIGNED'
    };
    const uploadingPopup = this.dialog.open(PopupComponent, {
      data: {
        title: this.file.name,
        description: 'FILE_MANAGEMENT.BINARY_FILE_UPLOAD.DASHBOARD.FILE_UPLOADING_WAIT',
        fileName: '',
        showLoading: true,
        type:TOASTER_TYPES.LOADING
      }
    });
    console.log("check", this.dataSource);
    uploadingPopup.disableClose = true;
    this.binaryFileDetailsResourceService.createFlUpldReqUsingPOST(uploadReq as any).subscribe(
      (x: any) => {
        if(x.fileStorageUrl && x.uploadSecurityData) {
          const url = x.fileStorageUrl + '?' + x.uploadSecurityData;
          const formData: FormData = new FormData();
          formData.append('file', this.file);
          let options = {};
    
          // Check if the URL contains the Azure or AWS part
          if (url.includes(this.fileUploadToAzureUrlPart)) {
            console.log("in side azure")
            // Include specific headers for Azure
            options = {
              headers: {
                'x-ms-blob-type': 'BlockBlob',
                'x-ms-version': '2021-02-12',
                'Access-Control-Allow-Origin': '*'
              }
            };
          }
          this.httpClient.put(url, this.file, options).subscribe(
            data => {
              console.log(data);
              uploadingPopup.close();
              // File upload success popup
              this.dialog.open(PopupComponent, {
                data: {
                  title: `FILE_MANAGEMENT.BINARY_FILE_UPLOAD.DASHBOARD.FILE_UPLOAD_SUCCESS`,
                  type:TOASTER_TYPES.SUCCESS
                }
              });
              this.router.navigate(['/screens/remote-software-management/binary-packages']);
            },
            (error => {
              uploadingPopup.close();
              this.intercom.showToaster(updated_failed_upoad_file, updated_failed_upload_file_desc, TOASTER_TYPES.ERROR);
              console.log('Error: ', error);
            })
          );
        } else if (x.status == 208) {
          uploadingPopup.close();
          this.intercom.showToaster(updated_failed_upoad_file, updated_file_present, TOASTER_TYPES.ERROR);
        } else {
          uploadingPopup.close();
          this.intercom.showToaster(updated_failed_upoad_file, updated_failed_upload_file_desc, TOASTER_TYPES.ERROR);
        }
      },
      (error => {
        uploadingPopup.close();
        this.intercom.showToaster(updated_failed_create_upload_req, updated_there_was_error, TOASTER_TYPES.ERROR);
        console.log('Error: ', error);
      })
    );
  }
  /*
    // jscpd:ignore-end
  */
}


