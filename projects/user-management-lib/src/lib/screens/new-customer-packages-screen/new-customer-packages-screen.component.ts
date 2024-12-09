import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import {  DeviceControllerService, ReferenceDataFilesControllerService, ReferenceFileRequestDTO } from 'api-lib';
import { FileParserService, IntercomService, PopupComponent, TOASTER_TYPES, UserAuthority } from 'common-lib';

@Component({
  selector: 'lib-new-customer-packages-screen',
  templateUrl: './new-customer-packages-screen.component.html',
  styleUrls: ['./new-customer-packages-screen.component.scss']
})
export class NewCustomerPackagesScreenComponent implements OnInit {

  tableAndHeader = {
    'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY': {
      'agency_id': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY_ID',
      'agency_name': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY_NAME',
      'geographical_area': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.GEOGRAPHICAL_AREA'
    },
    'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR': {
      'operator_id': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR_ID',
      'agency_id': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY_ID',
      'operator_name': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR_NAME',
      'operator_type': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR_TYPE',
      'geographical_area': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.GEOGRAPHICAL_AREA'
    },
    'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY': {
      'facility_id': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY_ID',
      'operator_id': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR_ID',
      'facility_name': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY_NAME',
      'geographical_area': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.GEOGRAPHICAL_AREA',
      'latitude': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.LATITUDE',
      'longitude': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.LONGITUDE'
    },
    'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION': {
      'station_id': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION_ID',
      'operator_id': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR_ID',
      'station_name': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION_NAME',
      'geographical_area': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.GEOGRAPHICAL_AREA',
      'latitude': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.LATITUDE',
      'longitude': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.LONGITUDE'
    },
    'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SUB_STATION': {
      'sub_station_id': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SUB_STATION_ID',
      'station_id': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION_ID',
      'sub_station_name': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SUB_STATION_NAME'
    },
    'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.GATE_ARRAY': {
      'array_id': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.ARRAY_ID',
      'station_id': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION_ID',
      'sub_station_id': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SUB_STATION_ID',
      'array_name': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.ARRAY_NAME'
    },

    'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE': {
      'vehicle_id': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE_ID',
      'operator_id': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR_ID',
      'facility_id': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY_ID'
    },
    'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE_DEVICE_POSITION': {
      'logical_device_id': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.LOGICAL_DEVICE_ID',
      'device_type': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.DEVICE_TYPE',
      'operator_id': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR_ID',
      'vehicle_id': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE_ID',
      'position': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.POSITION'
    },
    'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION_DEVICE_POSITION': {
      'logical_device_id': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.LOGICAL_DEVICE_ID',
      'device_type': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.DEVICE_TYPE',
      'host_device': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.HOST_DEVICE',
      'station_id': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION_ID',
      'sub_station_id': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SUB_STATION_ID',
      'array_id': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.ARRAY_ID',
      'position_name': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.POSITION_NAME',
      'host_device_id': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.HOST_DEVICE_ID',
      'array_position': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.ARRAY_POSITION'
    }
  }

  INVALID_FILE = 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER_PACKAGE_SCREEN.INVALID_FILE';
  SELECT_VALID_TEXT = 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER_PACKAGE_SCREEN.SELECT_VALID_TEXT';
  DETAILS = 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER_PACKAGE_SCREEN.DETAILS';
  SELECT_VALID_CSV = 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER_PACKAGE_SCREEN.SELECT_VALID_CSV';
  SELECT_VALID_TXT_CSV = 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER_PACKAGE_SCREEN.SELECT_VALID_TXT_CSV';
  NO_FILE_SELECTED = 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER_PACKAGE_SCREEN.NO_FILE_SELECTED';
  PLEASE_SELECT_FILE = 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER_PACKAGE_SCREEN.PLEASE_SELECT_FILE';
  NEW = 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER_PACKAGE_SCREEN.NEW';
  LIST = 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER_PACKAGE_SCREEN.LIST';


  activeCustomerId: number;

  constructor(private intercom: IntercomService,
    private dialog: MatDialog, 
    private fileParser: FileParserService,
    private deviceControllerService: DeviceControllerService, 
    private httpClient: HttpClient,
    private referenceDataFilesControllerService: ReferenceDataFilesControllerService,
    private router: Router,
    private translateService: TranslateService) {
    this.type = localStorage.getItem('upload title')
    this.activeCustomerId = parseInt(localStorage.getItem('activeCustomer'));
    
  }

  csvData: any;
  type = '';
  fileData: any;
  isUploading = false;
  public file: any;
  public dataSource: any = {};
  uploadInfo = {
    fileType: 'DEVICE_HIERARCHY',
    customerId: this.intercom?.model && this.intercom?.model?.selectedCustomer && this.intercom?.model?.selectedCustomer?.customerId,
    fileName: '',
    referenceDataFileType: null
  };
  fileUploadToAzureUrlPart = 'blob.core.windows.net';
  fileUploadToAWSUrlPart = 'kamp-ota-bucket';
  fileName;
  public loading = false;
  public data: any = null;
  contentOptions = {
    createBtn: 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER_PACKAGE_SCREEN.UPLOAD',
    cancleBtn: 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER_PACKAGE_SCREEN.CANCEL',
    tab: [''],
    onCreateClicked: this.uploadPackage.bind(this),
    onCancleClicked: this.goBack.bind(this),
    // isDisabled : this.isDisabled,
    permissions:[UserAuthority.CUSTOMER.CREATE_CUSTOMER,UserAuthority.CUSTOMER.CREATE_CUSTOMER],
  };

   /*
    // jscpd:ignore-start
  */
  ngOnInit(): void {
      // let newStr = 'New';
      let screenStr = this.getErrorKey(this.type);
      // let listStr = 'List';
      let tabName = 'new' + ' ' + screenStr + ' ' + 'list';
      this.contentOptions = { ...this.contentOptions, tab: [tabName] }
  }

  process(data) {
    this.csvData = []
    const z = [];
    data.forEach(d => {
      let x = {};
      let y = {};
      Object.keys(d).forEach(element => {
        if(element.toLowerCase() !== 'customer_id'){
        x[this.tableAndHeader[this.type][element]] = d[element]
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

  checkDeviceType(data) {
    let arr = data.filter(item => {
      return `${item.customer_id}` !== `${this.activeCustomerId}`
    })
    if (arr.length) {
      return true;
    } else {
      return false;
    }
  }
  csvCols = {
    'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY': ['agency_id', 'agency_name', 'geographical_area'],
    'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR': ['operator_id', 'agency_id', 'operator_name', 'operator_type', 'geographical_area'],
    'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY': ['facility_id', 'operator_id', 'facility_name', 'geographical_area', 'latitude', 'longitude'],
    'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION': ['station_id', 'operator_id', 'station_name', 'geographical_area', 'latitude', 'longitude'],
    'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SUB_STATION': ['sub_station_id', 'station_id', 'sub_station_name'],
    'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.GATE_ARRAY': ['array_id', 'station_id', 'sub_station_id', 'array_name'],
    'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE': ['vehicle_id', 'operator_id', 'facility_id'],
    'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE_DEVICE_POSITION': ['logical_device_id','device_type','operator_id','vehicle_id','position'],
    'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION_DEVICE_POSITION': ['logical_device_id','device_type','host_device','station_id','sub_station_id','array_id','position_name','host_device_id','array_position'],
  }
  checkProps(obj) {
    let arr = Object.keys(obj);
    return this.csvCols[this.type].every(v => arr.includes(v));
  }
   /*
    // jscpd:ignore-start
  */
  getErrorKey(type) {
    switch (type) {
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY': return 'agency'
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR': return 'operator'
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY': return 'facility'
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION': return 'station'
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SUB_STATION': return 'sub station'
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE': return 'vehicle'
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE_DEVICE_POSITION': return 'vehicle device position'
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.GATE_ARRAY': return 'gate array'
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION_DEVICE_POSITION': return 'station device position'
    }
  }


  getReferenceDataType(type) {
    switch (type) {
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY': return 'agency'
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR': return 'operator'
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY': return 'facility'
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION': return 'station'
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SUB_STATION': return 'substation'
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE': return 'vehicle'
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE_DEVICE_POSITION': return 'vehicle-device-position'
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.GATE_ARRAY': return 'gate-array'
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION_DEVICE_POSITION': return 'station-device-position'
    }
  }

  getKey(type) {
    switch (type) {
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY': return 'agency'
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR': return 'operator'
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY': return 'facility'
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION': return 'station'
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SUB_STATION': return 'subStation'
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE': return 'vehicle'
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE_DEVICE_POSITION': return 'vehicleDevicePosition'
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.GATE_ARRAY': return 'gateArray'
      case 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION_DEVICE_POSITION': return 'stationDevicePosition'
    }
  }

  onUploadClicked() {
    const updated_invalid_file =  this.translateService.instant(this.INVALID_FILE);
    const updated_select_valid_text =  this.translateService.instant(this.SELECT_VALID_TEXT);
    const updated_details =  this.translateService.instant(this.DETAILS);

    const inp = document.getElementById('file_input') as any;
    inp.click();
    inp.onchange = (event) => {
      // console.log('jain', inp.files, event.target.value);
      if (inp.files && event.target.value !== '') {
        // console.log('IN');
        this.file = null;
        const fileList = inp.files;
        this.file = fileList[0];
        if (this.file) {
          const dialogRef = this.dialog.open(PopupComponent, {
            data: {
              title: this.translateService.instant(this.file.name),
              description: 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER_PACKAGE_SCREEN.PROCESSING',
              fileName: this.file.name,
              showLoading: true,
              type:TOASTER_TYPES.LOADING
            }
          });
          dialogRef.disableClose = true;
          this.loading = true;
          this.fileParser.parseFileData(fileList, true).subscribe(arg => {
            // console.log('Arg: ', arg);
            if (!this.checkProps(arg[0]) ) {
              this.intercom.showToaster(updated_invalid_file, `${updated_select_valid_text} ${this.getErrorKey(this.type)} ${updated_details}`, TOASTER_TYPES.ERROR);
              this.dataSource = [];
              dialogRef.close();
              this.loading = false;
              this.file = null;
              inp.value = null
              return false;
            } else {
              this.data = arg;
              this.dataSource = this.process(arg);
              // console.log('s: ', this.dataSource);
              setTimeout(() => {
                this.loading = false;
                dialogRef.close();
              }, 1000);
            }
          });
          // this.loading = true;      
          // console.log('file0-->', this.file);
        }
        // console.log('file', this.file);
      }
    };
  }
  /*
    // jscpd:ignore-end
  */

   /*
    // jscpd:ignore-start
  */ 
  onFileDropped(event) {
    const updated_invalid_file =  this.translateService.instant(this.INVALID_FILE);
    const updated_select_valid_csv =  this.translateService.instant(this.SELECT_VALID_CSV);
    const updated_select_valid_txt_csv =  this.translateService.instant(this.SELECT_VALID_TXT_CSV);

    // console.log('on file drop', event);
    const fileList = event;
    if (fileList[0] !== undefined && fileList[0].type !== "text/csv") {
      this.intercom.showToaster(updated_invalid_file, updated_select_valid_csv, TOASTER_TYPES.ERROR);
      return false;
    }
    this.file = fileList[0];
    if (this.file) {
      // this.uploadInfo.fileName = this.file.name.replace('.zip', '');
      const dialogRef = this.dialog.open(PopupComponent, {
        data: {
          title: 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER_PACKAGE_SCREEN.PROCESSING',
          description: `CUSTOMER_MANAGEMENT.NEW_CUSTOMER_PACKAGE_SCREEN.FILE_IS_EXTRACTING`,
          fileName: this.file.name,
          showLoading: true,
          type:TOASTER_TYPES.LOADING
        }
      });
      dialogRef.disableClose = true;
      // this.fileName = this.file.name;
      this.loading = true;
      // this.dataSource = this.process(this.data);   
      // console.log('dataaaaaaa',this.dataSource);
      
      this.fileParser.parseFileData(fileList, true).subscribe(arg => {
        // console.log('Arg: ', arg);
        if (!this.checkProps(arg[0]) ) {
          this.intercom.showToaster(updated_invalid_file, updated_select_valid_txt_csv, TOASTER_TYPES.ERROR);
          this.dataSource = [];
          dialogRef.close();
          this.loading = false;
          this.file = null;
          return false;
        } else {
          this.data = arg;
          this.dataSource = this.process(arg);
          // console.log('s: ', this.dataSource);
          setTimeout(() => {
            this.loading = false;
            dialogRef.close();
          }, 1000);
        }
      });
      // this.loading = true;
      
    }
  }

  snakeToCamel = str => str.toLowerCase().replace(/([-_][a-z])/g, group =>
    group
      .toUpperCase()
      .replace('-', '')
      .replace('_', '')
  )

  snakeToColumn = str => str.toLowerCase().replace(/([-_][a-z])/g, group =>
    group
      .toUpperCase()
      .replace('-', ' ')
      .replace('_', ' ')
  )

  snakeToHypen = str => str.toLowerCase().replace(/([-_ ][a-z])/g, group =>
    group
      .toUpperCase()
      .replace(' ', '-')
  )

  snakeToVariable = str => str.toLowerCase().replace(/([-_ ][a-z])/g, group =>
    group
      .toUpperCase()
      .replace('-', '')
      .replace('_', '')
      .replace(' ', '')
  )

  capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
  }
  // Get Upload URL 

/*
   // jscpd:ignore-end
*/

  /*
    // jscpd:ignore-start
  */
  uploadPackage() {
    const updated_no_file_selected = this.translateService.instant(this.NO_FILE_SELECTED);
    const updated_please_select_file = this.translateService.instant(this.PLEASE_SELECT_FILE);

    if (!this.file) {
      this.intercom.showToaster(updated_no_file_selected, updated_please_select_file, TOASTER_TYPES.ERROR);
      return;
    }
    const uploadReq = {
      referenceDataFileType: this.getReferenceDataType(this.type),
      customerId: this.activeCustomerId,
      createdOn: new Date(),
      fileType: this.uploadInfo.fileType,
      filename: this.file.name,
    };

    this.deviceControllerService.createFilelUpldRequestUsingPOST(uploadReq as any).subscribe((x: any) => {

      // Get file id , file url and uploadReq.fileType from above response 
      // Generating URL for next api ie file upload to azure storage 
      const fileId = x.fileId;
      const url = x.fileStorageUrl + '?' + x.uploadSecurityData;
      const formData: FormData = new FormData();
      formData.append('file', this.file);
      const uploadingPopup = this.dialog.open(PopupComponent, {
        data: {

          title: uploadReq.filename,
          description: 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER_PACKAGE_SCREEN.REF_DATA_FILE_UPLOADING',
          fileName: uploadReq.filename,
          showLoading: true,
          type:TOASTER_TYPES.LOADING
        }
      });
      let fileUrl = x.fileStorageUrl;
      uploadingPopup.disableClose = true;
      // API Call to uplaod CSV File 
      let dumpDataPaylod = {
        customerId: this.activeCustomerId,
        fileId: fileId,
        fileType: ReferenceFileRequestDTO.FileTypeEnum.HIERARCHY,
        referenceDataType: this.getReferenceDataType(this.type),
        [this.getKey(this.type)]: this.csvData
      }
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
          fileType: ReferenceFileRequestDTO.FileTypeEnum.HIERARCHY,
          filename: this.file.name,
          fileurl: fileUrl,
          refDataFileType: this.getReferenceDataType(this.type)
        };       // Call backend api with this payload 


        this.referenceDataFilesControllerService.uploadReferenceDataFileUsingPOST(payload as any).subscribe(data => {
          let dumpDataPaylod = {
            customerId: this.activeCustomerId,
            fileId: fileId,
            fileType: ReferenceFileRequestDTO.FileTypeEnum.HIERARCHY,
            referenceDataType: this.getReferenceDataType(this.type),
            [this.getKey(this.type)]: this.csvData
          }

          this.referenceDataFilesControllerService.dumpReferenceDataFileIntoDatabaseUsingPOST(dumpDataPaylod).subscribe(data => {                //success msg 
            uploadingPopup.close();
            let type = this.translateService.instant(this.type);
            this.translateService.get('CUSTOMER_MANAGEMENT.NEW_CUSTOMER_PACKAGE_SCREEN.DATA_SAVED_SUCCESS', { type:type }).subscribe((translatedMessage: string) => {
              const successPopUp = this.dialog.open(PopupComponent, {
                data: {
                  title: 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER_PACKAGE_SCREEN.DATA_SAVED',
                  description: translatedMessage,
                  type:TOASTER_TYPES.SUCCESS
                }
              });
              successPopUp.afterClosed().subscribe(() => {
                this.router.navigateByUrl('/screens/identity-and-governance/customer-details');
              });
            });
          }, (error) => {
            uploadingPopup.close();
            const failPopup = this.dialog.open(PopupComponent, {
              data: {
                title: 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER_PACKAGE_SCREEN.FAILED_SAVE_DATA',
                description: `CUSTOMER_MANAGEMENT.NEW_CUSTOMER_PACKAGE_SCREEN.NOT_POSSIBLE_TO_SAVE`,
                type:TOASTER_TYPES.ERROR
              }
            });
            failPopup.afterClosed().subscribe(() => {
              this.file = null;
              this.router.navigateByUrl('/screens/identity-and-governance/customer-details');
            });

          })
        })
        // console.log(data);
      },
        error => {
          uploadingPopup.close();
          const failPopup = this.dialog.open(PopupComponent, {
            data: {
              title: 'CUSTOMER_MANAGEMENT.NEW_CUSTOMER_PACKAGE_SCREEN.FAILED_TO_UPLOAD_FILE',
              description: `CUSTOMER_MANAGEMENT.NEW_CUSTOMER_PACKAGE_SCREEN.NOT_POSSIBLE_TO_UPLOAD`,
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

  goBack() {
    this.router.navigateByUrl('/screens/identity-and-governance/customer-details');
  }
}
