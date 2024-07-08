import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { DeviceControllerService, DeviceTypeControllerService, ReferenceDataFilesControllerService, ReferenceFileRequestDTO } from 'api-lib';
import { FileParserService, PopupComponent, IntercomService, TOASTER_TYPES, UserAuthority } from 'common-lib';
import { TranslateService } from '@ngx-translate/core';


@Component({
  selector: 'lib-hardware-component-list',
  templateUrl: './hardware-component-list.component.html',
  styleUrls: ['../../device-type.scss']
})
export class HardwareComponentListComponent implements OnInit {

  INVALID_FILE_TITLE = 'COMMON.INVALID_FILE_TITLE';
  PLEASE_SELECT_VALID_CSV_TEXT = 'COMMON.PLEASE_SELECT_VALID_CSV_TEXT';
  NO_FILE_SELECTED = 'COMMON.NO_FILE_SELECTED';
  NO_FILE_SELECTED_MESSAGE = 'COMMON.NO_FILE_SELECTED_MESSAGE';

  public file: any;
  public loading = false;
  public displayedColumns = ['logicalComponentId', 'Description', 'deviceType'];
  public dataSource: any = {};
  public data: any = null;
  public device: any = null;
  public selectedDevice;
  contentOptions = {
    createBtn: 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.HARDWARE_COMPONENTS.UPLOAD',
    cancleBtn: 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.HARDWARE_COMPONENTS.CANCLE',
    tab: ['DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.HARDWARE_COMPONENTS.HARDWARE_COMPONENTS'],
    onCreateClicked: this.uploadHWFile.bind(this),
    onCancleClicked: this.cancleClicked.bind(this),
    permissions:[UserAuthority.DEVICE.CREATE_COMMAND_DEFINITION,UserAuthority.DEVICE.CREATE_COMMAND_DEFINITION],
  };

  cancleClicked() {
    this.router.navigateByUrl('/screens/device-mgmt/device-type');
  }

  createNewGroup() {
    this.onUploadClicked();
  }

  activeCustomerId: number;
  fileData: any;
  isUploading = false;
  type: string = "";
  csvData: any;
  deviceType: string = "";
  logicalComponent: any;
  description: string = "";
  referenceDataFileType: string = "device-logical-component"

  constructor(
    private intercom: IntercomService,
    private dialog: MatDialog,
    private fileParser: FileParserService,
    private deviceTypeController: DeviceTypeControllerService,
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
  /*
    // jscpd:ignore-end
  */

  snakeToCamel = str => str.toLowerCase().replace(/([-_][a-z])/g, group =>
    group.toUpperCase().replace('-', '').replace('_', '')
  )

  snakeToColumn = str => str.toLowerCase().replace(/([-_][a-z])/g, group =>
    group.toUpperCase().replace('-', ' ').replace('_', ' ')
  )

  snakeToHypen = str => str.toLowerCase().replace(/([-_ ][a-z])/g, group =>
    group.toUpperCase().replace(' ', '-')
  )

  snakeToVariable = str => str.toLowerCase().replace(/([-_ ][a-z])/g, group =>
    group.toUpperCase().replace('-', '').replace('_', '').replace(' ', '')
  )

  /*
    // jscpd:ignore-start
  */
  capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
  }

  process(data) {
    this.csvData = []
    const z = [];
    data.forEach(d => {

      let x = {};
      let y = {};
      Object.keys(d).forEach(element => {
        if(element.toLowerCase() !== 'device_type'){
        x[this.snakeToColumn(element)] = d[element]
        y[this.snakeToCamel(element)] = d[element]
        }
      });
      this.csvData.push(y)
      z.push(x);
    });
    return z;
  }
  /*
    // jscpd:ignore-end
  */

  uploadInfo = {
    fileType: 'DEVICE_TYPE',
    customerId: this.intercom.model && this.intercom.model.selectedCustomer && this.intercom.model.selectedCustomer.customerId,
    fileName: '',
    referenceDataFileType: "device-logical-component",
    deviceType: "",
    description: "",
  };
  checkDeviceType(data) {
    let arr = data.filter(item => {
      return `${item.device_type}` !== `${this.selectedDevice.deviceType}`
    })
    if (arr.length) {
      return true;
    } else {
      return false;
    }
  }
  checkProps(obj) {
    let arr = Object.keys(obj);
    return ['logical_component_id', 'description'].every(v => arr.includes(v));
  }

   /*
    // jscpd:ignore-start
  */
  onFileDropped(event) {
    const updated_invalid_file_title = this.translateService.instant(this.INVALID_FILE_TITLE);
    const updated_please_select_valid_CSV_text= this.translateService.instant(this.PLEASE_SELECT_VALID_CSV_TEXT);
    const fileList = event;
    if (fileList !== undefined && fileList[0].type !== "text/csv") {
      this.intercom.showToaster(updated_invalid_file_title, updated_please_select_valid_CSV_text, TOASTER_TYPES.ERROR);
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
        }
      });
      dialogRef.disableClose = true;
      // this.fileName = this.file.name;
      this.loading = true;
      this.fileParser.parseFileData(fileList, true).subscribe(arg => {
        console.log('Arg: ', arg);
        if (!this.checkProps(arg[0]) ) {
          this.intercom.showToaster(updated_invalid_file_title, updated_please_select_valid_CSV_text, TOASTER_TYPES.ERROR);
          this.dataSource = [];
          dialogRef.close();
          this.loading = false;
          this.file = null;
          return false;
        } else {
          this.data = arg;
          this.dataSource = this.process(arg);
          console.log('s: ', this.dataSource);
          setTimeout(() => {
            this.loading = false;
            dialogRef.close();
          }, 1000);
        }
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
    const updated_invalid_file_title = this.translateService.instant(this.INVALID_FILE_TITLE);
    const updated_please_select_valid_CSV_text= this.translateService.instant(this.PLEASE_SELECT_VALID_CSV_TEXT);
    const inp = document.getElementById('file_input') as any;
    inp.click();
    inp.onchange = (event) => {
      console.log('jain', inp.files, event.target.value);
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
            }
          });
          dialogRef.disableClose = true;
          this.loading = true;
          this.fileParser
            .parseFileData(fileList)
            .subscribe(arg => {
              console.log('Arg: ', arg);
              if (!this.checkProps(arg[0]) ) {
                this.intercom.showToaster(updated_invalid_file_title, updated_please_select_valid_CSV_text, TOASTER_TYPES.ERROR);
                this.dataSource = [];
                dialogRef.close();
                this.loading = false;
                inp.value = null;
                this.file = null;
                return false;
              } else {
                this.data = arg;
                this.dataSource = this.process(arg);
                console.log('s: ', this.dataSource);
                setTimeout(() => {
                  this.loading = false;
                  dialogRef.close();
                }, 1000);
              }
            });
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
  public uploadHWFile() {
    const updated_no_file_selected = this.translateService.instant(this.NO_FILE_SELECTED);
    const updated_no_file_selected_message = this.translateService.instant(this.NO_FILE_SELECTED_MESSAGE);

    if (!this.file) {
      this.intercom.showToaster(updated_no_file_selected, updated_no_file_selected_message, TOASTER_TYPES.ERROR);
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

    this.deviceControllerService.createFilelUpldRequestUsingPOST(uploadReq as any).subscribe((x: any) => {

      // Get file id , file url and uploadReq.fileType from above response 
      // Generating URL for next api ie file upload to azure storage 
      const fileId = x.fileId;
      // this.referenceDataFileType =x.referenceDataFileType;
      const url = x.fileStorageUrl + '?' + x.uploadSecurityData;
      const formData: FormData = new FormData();
      formData.append('file', this.file);
      const uploadingPopup = this.dialog.open(PopupComponent, {
        data: {

          title: uploadReq.filename,
          description: 'COMMON.REF_DATA_FILE_UPLOADING',
          progressTitle: '',
          showLoading: true,
        }
      });
      let fileUrl = x.fileStorageUrl;
      uploadingPopup.disableClose = true;
      // API Call to uplaod CSV File 
      let dumpDataPaylod = {
        customerId: this.activeCustomerId,
        deviceType: this.selectedDevice.deviceType,
        logicalComponent: this.csvData,
        description: this.description,
        filename: this.file.name,
        fileId: fileId,
        fileType: ReferenceFileRequestDTO.FileTypeEnum.TYPE,
        referenceDataType: this.referenceDataFileType
      }
      this.httpClient.put(url, this.file, {
        headers: {
          'x-ms-blob-type': 'BlockBlob',
          'x-ms-version': '2021-02-12',
          'Access-Control-Allow-Origin': '*'
        }
      }).subscribe(data => {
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
            deviceType: "" + this.selectedDevice.deviceType,
            logicalComponent: this.csvData,
            fileId: fileId,
            fileType: ReferenceFileRequestDTO.FileTypeEnum.TYPE,
            referenceDataType: this.referenceDataFileType

          }

          this.referencedatafilecontrollerservice.dumpReferenceDataFileIntoDatabaseUsingPOST(dumpDataPaylod as any).subscribe(data => {
            //success msg 
            console.log(dumpDataPaylod)
            uploadingPopup.close();
            const successPopUp = this.dialog.open(PopupComponent, {
              data: {
                title: 'COMMON.DATA_SAVED',
                description: ` ${this.file.name} ${'COMMON.DATA_SAVED_SUCCESS'}`,
                progressTitle: '',
                showLoading: false,
                showCompleted: true
              }
            });
            successPopUp.afterClosed().subscribe(() => {
              this.router.navigate(['/screens/device-mgmt/device-type']);
            });
            console.log(data);
          })
        })

      },
        (error: any) => {
          uploadingPopup.close();
          const failPopup = this.dialog.open(PopupComponent, {
            data: {
              title: 'COMMON.FAILED_TO_UPLOAD_FILE_TITLE',
              description: `COMMON.FAILED_TO_UPLOAD_FILE_MESSAGE`,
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
}
