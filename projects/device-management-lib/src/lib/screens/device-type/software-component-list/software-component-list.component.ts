import { Component, OnDestroy, OnInit } from '@angular/core';

import { MatDialog } from '@angular/material/dialog';

import { FileParserService, PopupComponent, IntercomService, TOASTER_TYPES } from 'common-lib';

import { FileUploadRequestResourceService } from 'api-lib';

import { Router } from '@angular/router';

import { HttpClient } from '@angular/common/http';

import { MatTableDataSource } from '@angular/material/table';
import { Subscription } from "rxjs";
import { event } from 'jquery';
import { TranslateService } from '@ngx-translate/core';




@Component({
  selector: 'lib-software-component-list',
  templateUrl: './software-component-list.component.html',
  styleUrls: ['../../device-type.scss','../writeback-command-list/writeback-command-list.component.scss'],
})
export class SoftwareComponentListComponent implements OnInit, OnDestroy {

  NO_FILE_SELECTED = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.SOFTWARE_COMPONENTS.NO_FILE_SELECTED';
  PLEASE_SELECT_FILE = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.SOFTWARE_COMPONENTS.PLEASE_SELECT_FILE';
  FAILED_BACKEND_JOB_TITLE = 'COMMON.FAILED_BACKEND_JOB_TITLE';
  FAILED_BACKEND_JOB_MESSAGE = 'COMMON.FAILED_BACKEND_JOB_MESSAGE';
  FAILED_TO_UPLOAD_FILE_TITLE = 'COMMON.FAILED_TO_UPLOAD_FILE_TITLE';
  FAILED_TO_UPLOAD_FILE_MESSAGE = 'COMMON.FAILED_TO_UPLOAD_FILE_MESSAGE';
  FAILED_UPLOAD_REQUEST_TITLE = 'COMMON.FAILED_UPLOAD_REQUEST_TITLE';
  FAILED_UPLOAD_REQUEST_MESSAGE = 'COMMON.FAILED_UPLOAD_REQUEST_MESSAGE';
  INVALID_FILE_TITLE = 'COMMON.INVALID_FILE_TITLE';
  INVALID_FILE_MESSAGE = 'COMMON.INVALID_FILE_MESSAGE';
  ERROR_TITLE = 'COMMON.ERROR_TITLE';
  ERROR_MESSAGE = 'COMMON.ERROR_MESSAGE';
  PLEASE_WAIT_TITLE = 'COMMON.PLEASE_WAIT_TITLE';
  PLEASE_WAIT_MESSAGE = 'COMMON.PLEASE_WAIT_MESSAGE';


  public file: any;
  public loading = false;
  public dataSource: any = [];
  device: any;
  isUploading = false;
  public selectedDevice;
  public swVersion;
  isFileValid: boolean = false;

  disableSaveBtn = false;

  fileName;
  selectedCustomerSubscription: Subscription;
  selectedCustomerId;

  fileUploadToAzureUrlPart = 'blob.core.windows.net';
  fileUploadToAWSUrlPart = 'kamp-ota-bucket';
  
  contentOptions = {

    createBtn: 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.SOFTWARE_COMPONENTS.UPLOAD',

    cancleBtn: 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.SOFTWARE_COMPONENTS.CANCLE',

    tab: ['DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.SOFTWARE_COMPONENTS.SOFTWARE_COMPONENTS'],

    onCreateClicked: this.createNewGroup.bind(this),

    onCancleClicked: this.cancleClicked.bind(this)
  };

  data: any[];

  fileData: any;

  // displayedColumns: string[] = ['COLLECTION NAME', 'DEVICE TYPE', 'VERSION NUMBER', 'SOFTWARE MANIFEST FILE'];




  cancleClicked() {
    this.router.navigateByUrl('/screens/device-mgmt/device-type');
  }

  createNewGroup() {

    // document.getElementsByClassName('app-btn').item(1).disabled = true;

    this.uploadSoftwareFile();

  }




  constructor(

    public intercom: IntercomService,

    public router: Router,

    private dialog: MatDialog,

    public fileParser: FileParserService,

    private fileUploadResource: FileUploadRequestResourceService,

    private httpClient: HttpClient,

    private translateService: TranslateService

  ) { }

  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }

  ngOnInit(): void {
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data.customerId
    });
    // this.dataSource = new MatTableDataSource<any>([]);
    this.data = [];
    this.selectedDevice = this.intercom.getPersist('selectedDevice');
    if (!this.selectedDevice.deviceTypeId) {
      this.router.navigate(['/screens/device-mgmt/device-type']);
    } else {
      this.device = this.selectedDevice;
    }
    this.intercom.setSelectedModule('device-mgmt');

    if (this.file) {
      const fileList = [this.file];
      this.processFileData(fileList, null);
    }

  }




/*
    // jscpd:ignore-start
  */
  public uploadSoftwareFile() {

    const updated_no_file_selected = this.translateService.instant(this.NO_FILE_SELECTED);
    const updated_please_select_file = this.translateService.instant(this.PLEASE_SELECT_FILE);
    const updated_failed_backend_job_title = this.translateService.instant(this.FAILED_BACKEND_JOB_TITLE);
    const updated_failed_backend_job_message = this.translateService.instant(this.FAILED_BACKEND_JOB_MESSAGE);
    const updated_failed_to_upload_file_title = this.translateService.instant(this.FAILED_TO_UPLOAD_FILE_TITLE);
    const updated_failed_to_upload_file_message = this.translateService.instant(this.FAILED_TO_UPLOAD_FILE_MESSAGE);
    const updated_failed_upload_request_title = this.translateService.instant(this.FAILED_UPLOAD_REQUEST_TITLE);
    const updated_failed_upload_request_message = this.translateService.instant(this.FAILED_UPLOAD_REQUEST_MESSAGE);

    if (!this.file) {
      this.intercom.showToaster(updated_no_file_selected, updated_please_select_file, TOASTER_TYPES.ERROR);
      return;
    }

    const uploadReq = {
      blobPath: this.device.deviceTypeName + '/',
      customerId: this.selectedCustomerId,
      createdOn: new Date(),
      fileSize: this.file.size,
      fileType: 'SW_BUNDLE_FILE',
      filename: this.file.name,
      signingAgent: 'CLIENT_SIGNED'
    };

    this.fileUploadResource.createFlUpldReqUsingPOST(uploadReq as any).subscribe(
      (x: any) => {
        const url = x.fileStorageUrl + '?' + x.uploadSecurityData;
        const formData: FormData = new FormData();
        formData.append('file', this.file);
        const uploadingPopup = this.dialog.open(PopupComponent, {
          data: {
            title: this.file.name,
            description: 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.SOFTWARE_COMPONENTS.UPLOADING_DESCRIPTION',
            fileName: this.file.name,
            showLoading: true,
            type:TOASTER_TYPES.LOADING
          }
        });
        // console.log("check", this.dataSource);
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
        this.httpClient.put(url, this.file, options).subscribe(
          data => {
            let selectedCustomer = this.intercom.getPersist('selectedCustomer');          
            const payload = {
              applyCampaign: false,
              fileUploadRequestUuid: x.uuid,
              title: this.file.name.slice(0, this.file.name.indexOf(".zip")),
              filename: this.file.name,
              jobType: 'SW_BUNDLE_PARSER',
              version: this.swVersion,
              deviceType: this.selectedDevice.deviceType,
              initialConfig: true,
              description: "Initial Device Type Configuration",
              customerId:selectedCustomer?.customerId,
            };
            this.fileUploadResource.createBackendJobEntryUsingPOST(payload as any, this.device.deviceTypeId).subscribe(
              (d => {
                uploadingPopup.close();
                const successPopup = this.dialog.open(PopupComponent, {
                  data: {
                    title: this.file.name,
                    description: 'COMMON.FILE_UPLOADED_DESCRIPTION',
                    fileName: this.file.name,
                    showLoading: false,
                    showCompleted: true,
                    type:TOASTER_TYPES.LOADING_COMPLETE
                  }
                });
                successPopup.afterClosed().subscribe(() => {
                  this.router.navigate(['/screens/device-mgmt/device-type']);
                });
              }),
              (error => {
                uploadingPopup.close();
                this.intercom.showToaster(updated_failed_backend_job_title, updated_failed_backend_job_message, TOASTER_TYPES.ERROR);
                // console.log('Error: ', error);
              })
            );
          },
          (error => {
            uploadingPopup.close();
            this.intercom.showToaster(updated_failed_to_upload_file_title, updated_failed_to_upload_file_message, TOASTER_TYPES.ERROR);
            // console.log('Error: ', error);
          })
        );
      },
      (error => {
        this.intercom.showToaster(updated_failed_upload_request_title, updated_failed_upload_request_message, TOASTER_TYPES.ERROR);
        // console.log('Error: ', error);
      })
    );
  }
 /*
      // jscpd:ignore-end
  */

  public onFileDropped(event: any) {
    const updated_invalid_file_title = this.translateService.instant(this.INVALID_FILE_TITLE);
    const updated_invalid_file_message = this.translateService.instant(this.INVALID_FILE_MESSAGE);

    const fileList = event;
    if (!fileList) {
      this.intercom.showToaster(updated_invalid_file_title, updated_invalid_file_message, TOASTER_TYPES.ERROR);
      return;
    }

    this.file = fileList[0];

    if (this.file) {
      const dialogRef = this.dialog.open(PopupComponent, {
        data: {
          title: 'COMMON.PROCESSING_TITLE',
          description: `COMMON.PROCESSING_DESCRIPTION`,
          fileName: this.file.name,
          showLoading: true,
          type:TOASTER_TYPES.LOADING
        },
      });

      dialogRef.disableClose = true;
      this.loading = true;

      this.processFileData(fileList, dialogRef);
    }
  }

/*
    // jscpd:ignore-start
  */
  public processFileData(fileList: any[], dialogRef: any): void {

    const updated_error_title = this.translateService.instant(this.ERROR_TITLE);
    const updated_error_message = this.translateService.instant(this.ERROR_MESSAGE);

    console.log("check3");
    console.log("File List*:", fileList);
    this.fileParser.parseFileData(fileList, true).subscribe(
      (arg: any) => {
        console.log('Arg:', arg);
        this.fileData = arg;

        // if (!arg) {
        //   this.intercom.showToaster('Invalid File', 'Please select a valid software bundle ZIP file that contains valid software manifest details.', TOASTER_TYPES.ERROR);
        //   dialogRef.close();
        //   return;
        // }

        if (Array.isArray(arg) && arg.length > 0) {
          // Handle parsed array data (e.g., ZIP with multiple XML files or CSV)
          this.dataSource.data = arg.map(z => {
            this.swVersion = z?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor['version-num'];
            let submanifest;

            if (Array.isArray(z?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor?.submanifest?.OpSoftwareSubmanifest)) {
              submanifest = z?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor?.submanifest?.OpSoftwareSubmanifest;
            } else if (typeof z?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor?.submanifest?.OpSoftwareSubmanifest === 'object') {
              submanifest = [z?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor?.submanifest?.OpSoftwareSubmanifest];
            }

            return {
              'DDVERSION': z?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor['DDVersion'],
              'DEVICE TYPE': z?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor['device-type'],
              'VERSION NUMBER': z?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor['UpdateVersion'],
              'FILE NAME': z?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor['File-name'],
              children: submanifest?.map((y: any) => {
                return {
                  'COMPONENT FILE NAME': y['File-name'],
                  'VERSION NUMBER': y['UpdateVersion']
                };
              })
            };

          });


        }

        console.log('DataSource1:', this.dataSource.data);
        this.isUploading = false;
        setTimeout(() => {
          this.loading = false;
          // dialogRef.close();
        }, 0);
      },
      (error) => {
        // this.loading = false;
        this.intercom.showToaster(updated_error_title, updated_error_message, TOASTER_TYPES.ERROR);
        console.log('Error: ', error);
        this.isUploading = false;
        this.loading = false;
        //dialogRef.close();
      }
    );
    this.loading = true;
  }
  /*
    // jscpd:ignore-end
  */


  checkDeviceType(data) {

    let arr = data.filter(x => {

      return x.OpSoftwareManifestCollection?.OpSoftwareManifest['device-type'] === this.selectedDevice.deviceType

    })

    if (arr.length) {

      return true;

    } else {

      return false;

    }

  }

  checkProps(obj) {

    return obj.VehicleDownloadDescriptor.ModuleDownloadDescriptor &&
      obj.VehicleDownloadDescriptor.ModuleDownloadDescriptor['device-type'] &&
      obj.VehicleDownloadDescriptor.ModuleDownloadDescriptor['version-num'];

  }



  public onUploadClicked() {

    const updated_please_wait_title = this.translateService.instant(this.PLEASE_WAIT_TITLE);
    const updated_please_wait_message = this.translateService.instant(this.PLEASE_WAIT_MESSAGE);

    if (this.isUploading) {
      this.intercom.showToaster(updated_please_wait_title, updated_please_wait_message, TOASTER_TYPES.WARNING);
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
        console.log('File: ', this.file);
        if (this.file) {
          this.validateFile(fileList);
          // console.log('DataSource:', this.dataSource.data);
        }
      }
    };
  }

  validateFile(fileList: any[]) {
    const updated_error_title = this.translateService.instant(this.ERROR_TITLE);
    const updated_error_message = this.translateService.instant(this.ERROR_MESSAGE);

    this.fileParser.parseFileData(fileList, true).subscribe(
      (arg: any) => {
        console.log('Arg:', arg);
        this.fileData = arg;

        if (Array.isArray(arg) && arg.length > 0) {
          this.dataSource.data = arg.map(x => {
            this.swVersion = x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor['version-num'];
            let submanifest;

            if (Array.isArray(x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor?.submanifest?.OpSoftwareSubmanifest)) {
              submanifest = x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor?.submanifest?.OpSoftwareSubmanifest;
            } else if (typeof x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor?.submanifest?.OpSoftwareSubmanifest === 'object') {
              submanifest = [x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor?.submanifest?.OpSoftwareSubmanifest];
            }

            return {
              'DDVERSION': x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor['DDVersion'],
              'DEVICE TYPE': x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor['device-type'],
              'VERSION NUMBER': x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor['UpdateVersion'],
              'FILE NAME': x?.VehicleDownloadDescriptor?.ModuleDownloadDescriptor['File-name'],
              children: submanifest?.map((y: any) => {
                return {
                  'COMPONENT FILE NAME': y['File-name'],
                  'VERSION NUMBER': y['UpdateVersion']
                };
              })
            };

          });

          console.log('args', arg, this.dataSource.data);

          this.isUploading = false;
          setTimeout(() => {
            this.loading = false;
          }, 0);

        }
        //  else {
        //     this.intercom.showToaster('Invalid File', 'Please select a valid software bundle ZIP file that contains valid software manifest details.', TOASTER_TYPES.ERROR);
        //     this.isFileValid = false;
        //     console.log('Invalid file.');
        //   } 

        this.isUploading = false;
        setTimeout(() => {
          this.loading = false;
        }, 0);
        this.loading = true;
      },
      (error) => {
        this.intercom.showToaster(updated_error_title, updated_error_message, TOASTER_TYPES.ERROR);
        console.log('Error: ', error);
        this.isFileValid = false;
        this.isUploading = false;
        this.loading = false;
        this.file = null;
      }
    );
  }


}