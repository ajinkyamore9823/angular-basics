/*
    // jscpd:ignore-start
*/
import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { DeviceControllerService, ReferenceDataFilesControllerService, ReferenceFileRequestDTO } from 'api-lib';
import { FileParserService, PopupComponent, IntercomService, TOASTER_TYPES } from 'common-lib';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import * as StringUtils from '../../stringUtils';
/*
    // jscpd:ignore-end
  */
@Component({
  selector: 'lib-device-status-codes',
  templateUrl: './device-status-codes.component.html',
  styleUrls: ['../../device-type.scss']
})
export class DeviceStatusCodesComponent implements OnInit {

  public file: any;
  public loading = false;
  public displayedColumns = ['Status Code', 'Type', 'Description'];
  public dataSource: any = {};
  public data: any = null;
  public device: any = null;
  public selectedDevice;
  contentOptions = {
    createBtn: 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DEVICE_STATUS_CODES.UPLOAD',
    cancleBtn: 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DEVICE_STATUS_CODES.CANCLE',
    tab: ['DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DEVICE_STATUS_CODES.DEVICE_STATUS_CODES'],
    onCreateClicked: this.uploadDSCFile.bind(this),
    onCancleClicked: this.cancleClicked.bind(this)
  };
  activeCustomerId: number;
  fileData: any;
  isUploading = false;
  type: string = "";
  csvData: any;
  deviceType: string = "";
  deviceStatusCode: any;
  description: string = "";
  referenceDataFileType: string = "device-status-code"
  invalidFile: boolean;
  translateSubscription: Subscription;

  INVALID_FILES = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.INVALID_FILE';
  INVALID_FILE_MESSAGE = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.INVALID_FILE_MESSAGE';
  NO_FILE_SELECTED = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DEVICE_STATUS_CODES.NO_FILE_SELECTED';
  NO_FILE_SELECTED_MESSAGE = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DEVICE_STATUS_CODES.NO_FILE_SELECTED_MESSAGE'
  fileUploadToAzureUrlPart = 'blob.core.windows.net';
  fileUploadToAWSUrlPart = 'kamp-ota-bucket';


/*
    // jscpd:ignore-start
  */
  cancleClicked() {
    this.router.navigateByUrl('/screens/device-mgmt/device-type');
  }

  createNewGroup() {
    this.onUploadClicked();
  }

  constructor(
    private intercom: IntercomService,
    private dialog: MatDialog,
    private fileParser: FileParserService,
    private router: Router,
    private referencedatafilecontrollerservice: ReferenceDataFilesControllerService,
    private httpClient: HttpClient,
    private deviceControllerService: DeviceControllerService,
    private translateService: TranslateService

  ) {
    this.type = localStorage.getItem('upload title')
    this.activeCustomerId = parseInt(JSON.parse(localStorage.getItem('selectedCustomer'))['customerId'])
    this.contentOptions = { ...this.contentOptions, }

  }
  /*
    // jscpd:ignore-end
  */

   /*
    // jscpd:ignore-start
  */
  ngOnInit(): void {

    this.selectedDevice = this.intercom.getPersist('selectedDevice');
    if (!this.selectedDevice.deviceTypeId) {
      this.router.navigate(['/screens/device-mgmt/device-type']);
    } else {
      this.device = this.selectedDevice;
    }
    this.intercom.setSelectedModule('device-mgmt');
  }

  process(data) {
    this.csvData = []
    const p = [];
    data.forEach(d => {

      let x = {};
      let y = {};
      Object.keys(d).forEach(element => {
        if (element.toLowerCase() !== 'device_type') {
          x[StringUtils.snakeToColumn(element)] = d[element]
          y[StringUtils.snakeToCamel(element)] = d[element]
        }
      });
      this.csvData.push(y)
      p.push(x);
    });

    return p;
  }
  /*
    // jscpd:ignore-end
  */
  uploadInfo = {
    fileType: 'DEVICE_TYPE',
    customerId: this.intercom.model && this.intercom.model.selectedCustomer && this.intercom.model.selectedCustomer.customerId,
    fileName: '',
    referenceDataFileType: "device-status-code",
    deviceType: "",
    description: "",

  };

  checkDeviceType(data) {
    let arr = data.filter(item => {
      return item.device_type !== this.selectedDevice.deviceType
    })
    if (arr.length) {
      return true;
    } else {
      return false;
    }
  }
  checkProps(obj) {
    let arr = Object.keys(obj)
    return ['status_code', 'description'].every(v => arr.includes(v));
  }

   /*
    // jscpd:ignore-start
  */
  onFileDropped(event) {
    
    // translate into selected language
    let updated_invalid_file_title;
    let updated_invalid_file_message;
    updated_invalid_file_title = this.translateService.instant(this.INVALID_FILES);
    updated_invalid_file_message = this.translateService.instant(this.INVALID_FILE_MESSAGE);
    const fileList = event;
    if (fileList !== undefined && fileList[0].type !== "text/csv") {
      this.intercom.showToaster(updated_invalid_file_title, updated_invalid_file_message, TOASTER_TYPES.ERROR);
      return false;
    }
    this.file = fileList[0];
    if (this.file) {
      // this.uploadInfo.fileName = this.file.name.replace('.zip', '');
      const dialogRef = this.dialog.open(PopupComponent, {
        data: {
          title: 'COMMON.PROCESSING_TITLE',
          description: `COMMON.PROCESSING_DESCRIPTION`,
          progressTitle: this.file.name,
          showLoading: true,
          type:TOASTER_TYPES.LOADING
        }
      });
      dialogRef.disableClose = true;
      // this.fileName = this.file.name;
      this.loading = true;
      this.fileParser.parseFileData(fileList, true).subscribe(arg => {
        if (!this.checkProps(arg[0])) {
          this.intercom.showToaster(updated_invalid_file_title, updated_invalid_file_message, TOASTER_TYPES.ERROR);
          this.dataSource = [];
          this.invalidFile = true;
          dialogRef.close();
          this.loading = false;
          this.file = null;
          return false;
        } else {
          this.data = arg;
          this.dataSource = this.process(arg);
        }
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

/*
    // jscpd:ignore-start
  */
  onUploadClicked() {
    
     // translate into selected language
     let updated_invalid_file_title;
     let updated_invalid_file_message;
     updated_invalid_file_title = this.translateService.instant(this.INVALID_FILES);
     updated_invalid_file_message = this.translateService.instant(this.INVALID_FILE_MESSAGE);

    const inp = document.getElementById('file_input') as any;
    inp.click();
    inp.onchange = (event) => {
      if (inp.files !== undefined && inp.files[0].type !== "text/csv") {
        this.intercom.showToaster(updated_invalid_file_title, updated_invalid_file_message, TOASTER_TYPES.ERROR);
        return false;
      }

      if (inp.files && event.target.value !== '') {
        this.file = null;
        const fileList = inp.files;
        this.file = fileList[0];
        if (this.file) {
          const dialogRef = this.dialog.open(PopupComponent, {
            data: {
              title: this.file.name,
              description: 'COMMON.PROCESSING_TITLE',
              progressTitle: '',
              showLoading: true,
              type:TOASTER_TYPES.LOADING
            }
          });
          dialogRef.disableClose = true;
          this.loading = true;
          this.fileParser
            .parseFileData(fileList)
            .subscribe(arg => {
              if (arg != undefined && arg.length > 0) {
                if (!this.checkProps(arg[0])) {
                  this.intercom.showToaster(updated_invalid_file_title, updated_invalid_file_message, TOASTER_TYPES.ERROR);
                  this.dataSource = [];
                  this.invalidFile = true;
                  dialogRef.close();
                  this.loading = false;
                  inp.value = null;
                  this.file = null;
                  return false;
                } else {
                  this.invalidFile = false;
                  this.data = arg;
                  this.dataSource = this.process(arg);
                }
              }
              setTimeout(() => {
                this.loading = false;
                dialogRef.close();
                if (this.invalidFile == true) {
                  setTimeout(() => {
                    this.intercom.showToaster(updated_invalid_file_title, updated_invalid_file_message, TOASTER_TYPES.ERROR);
                  }, 1000)
                }
              }, 1000);
            });
        }
      }
    };
  }
  /*
    // jscpd:ignore-end
  */


  // Get Upload URL 

/* jscpd:ignore-start */
  public uploadDSCFile() {
    // debugger;
    let updated_no_file_selected_title;
     let updated_no_file_selected_message;
     updated_no_file_selected_title = this.translateService.instant(this.NO_FILE_SELECTED);
     updated_no_file_selected_message = this.translateService.instant(this.NO_FILE_SELECTED_MESSAGE);

    if (!this.file) {
      this.intercom.showToaster(updated_no_file_selected_title, updated_no_file_selected_message, TOASTER_TYPES.ERROR);
      return;
    }
    const uploadReq = {
      referenceDataFileType: this.referenceDataFileType,
      customerId: this.activeCustomerId,
      createdOn: new Date(),
      fileType: this.uploadInfo.fileType,
      filename: this.file.name,
      deviceType: this.selectedDevice.deviceType,
      description: this.description,

    };

    this.deviceControllerService.createFilelUpldRequestUsingPOST(uploadReq as any).subscribe((response: any) => {

      // Get file id , file url and uploadReq.fileType from above response 
      // Generating URL for next api ie file upload to azure storage 
      const fileId = response.fileId;
      // this.referenceDataFileType =x.referenceDataFileType;
      const url = response.fileStorageUrl + '?' + response.uploadSecurityData;
      const formData: FormData = new FormData();
      formData.append('file', this.file);
      const uploadingPopup = this.dialog.open(PopupComponent, {
        data: {

          title: uploadReq.filename,
          description: 'COMMON.REF_DATA_FILE_UPLOADING',
          progressTitle: '',
          showLoading: true,
          type:TOASTER_TYPES.LOADING
        }
      });
      let fileUrl = response.fileStorageUrl;
      uploadingPopup.disableClose = true;
      // API Call to uplaod CSV File 
      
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
        // Create new payload for 3rd API ie To register the uploaded file to db 
        const payload = {
          customerId: this.activeCustomerId,
          fileId: fileId,
          fileType: ReferenceFileRequestDTO.FileTypeEnum.TYPE,
          filename: this.file.name,
          fileurl: fileUrl,
          deviceType: this.selectedDevice.deviceType,
          description: this.description,
          refDataFileType: this.referenceDataFileType
        };       // Call backend api with this payload 


        this.referencedatafilecontrollerservice.uploadReferenceDataFileUsingPOST(payload as any).subscribe(data => {
          let dumpDataPaylod = {
            customerId: this.activeCustomerId,
            deviceType: this.selectedDevice.deviceType,
            deviceStatusCode: this.csvData,
            description: this.description,
            filename: this.file.name,
            fileId: fileId,
            fileType: ReferenceFileRequestDTO.FileTypeEnum.TYPE,
            referenceDataType: this.referenceDataFileType

          }

          this.referencedatafilecontrollerservice.dumpReferenceDataFileIntoDatabaseUsingPOST(dumpDataPaylod as any).subscribe(data => {
            //success msg 

            uploadingPopup.close();
            const successPopUp = this.dialog.open(PopupComponent, {
              data: {
                title: 'COMMON.DATA_SAVED',
                description: ` ${this.file.name} ${'COMMON.DATA_SAVED_SUCCESS'}`,
                progressTitle: '',
                showLoading: false,
                showCompleted: true,
                type:TOASTER_TYPES.SUCCESS
              }
            });
            successPopUp.afterClosed().subscribe(() => {
              this.router.navigate(['/screens/device-mgmt/device-type']);
            });
          })
        })

      },
        (error: any) => {
          uploadingPopup.close();
          const failPopup = this.dialog.open(PopupComponent, {
            data: {
              title: 'COMMON.FAILED_TO_UPLOAD_FILE_TITLE',
              description: `COMMON.FAILED_TO_UPLOAD_FILE_MESSAGE`,
              type:TOASTER_TYPES.ERROR
            }
          });
          failPopup.afterClosed().subscribe(() => {
            this.file = null;
          });
        }
      );
    });
  }
  /* jscpd:ignore-end */
}
