import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { FileUploadRequestResourceService, DeviceControllerService, ReferenceDataFilesControllerService, ReferenceFileRequestDTO } from 'api-lib';
import { FileParserService, IntercomService, PopupComponent, TOASTER_TYPES, UserAuthority } from 'common-lib';

@Component({
  selector: 'lib-new-customer-packages-screen',
  templateUrl: './new-customer-packages-screen.component.html',
  styleUrls: ['./new-customer-packages-screen.component.scss']
})
export class NewCustomerPackagesScreenComponent implements OnInit {
  activeCustomerId: number;

  constructor(private intercom: IntercomService, private dialog: MatDialog, private fileParser: FileParserService, private fileUploadResource: FileUploadRequestResourceService, private deviceControllerService: DeviceControllerService, private httpClient: HttpClient,
    private referenceDataFilesControllerService: ReferenceDataFilesControllerService, private router: Router) {
    this.type = localStorage.getItem('upload title')
    this.activeCustomerId = parseInt(localStorage.getItem('activeCustomer'))
    this.contentOptions = { ...this.contentOptions, tab: ['New ' + this.type + ' List'] }
  }

  csvData: any;
  type = '';
  fileData: any;
  isUploading = false;
  public file: any;
  public dataSource: any = {};
  uploadInfo = {
    fileType: 'DEVICE_HIERARCHY',
    customerId: this.intercom.model && this.intercom.model.selectedCustomer && this.intercom.model.selectedCustomer.customerId,
    fileName: '',
    referenceDataFileType: null
  };
  fileUploadToAzureUrlPart = 'blob.core.windows.net';
  fileUploadToAWSUrlPart = 'kamp-ota-bucket';
  fileName;
  public loading = false;
  public data: any = null;
  contentOptions = {
    createBtn: 'Upload',
    cancleBtn: 'Cancel',
    tab: ['New Facilities List'],
    onCreateClicked: this.uploadPackage.bind(this),
    onCancleClicked: this.goBack.bind(this),
    // isDisabled : this.isDisabled,
    permissions:[UserAuthority.CUSTOMER.CREATE_CUSTOMER,UserAuthority.CUSTOMER.CREATE_CUSTOMER],
  };

   /*
    // jscpd:ignore-start
  */
  ngOnInit(): void {
    console.log('datasource', this.dataSource);
  }

  process(data) {
    this.csvData = []
    const z = [];
    data.forEach(d => {
      let x = {};
      let y = {};
      Object.keys(d).forEach(element => {
        if(element.toLowerCase() !== 'customer_id'){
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
    'Agency': ['agency_id', 'agency_name', 'geographical_area'],
    'Operator': ['operator_id', 'agency_id', 'operator_name', 'operator_type', 'geographical_area'],
    'Facility': ['facility_id', 'operator_id', 'facility_name', 'geographical_area', 'latitude', 'longitude'],
    'Station': ['station_id', 'operator_id', 'station_name', 'geographical_area', 'latitude', 'longitude'],
    'Sub Station': ['sub_station_id', 'station_id', 'sub_station_name'],
    'Gate Array': ['array_id', 'station_id', 'sub_station_id', 'array_name'],
    'Vehicle': ['vehicle_id', 'operator_id', 'facility_id'],
    'Vehicle Device Position': ['logical_device_id','device_type','operator_id','vehicle_id','position'],
    'Station Device Position': ['logical_device_id','device_type','host_device','station_id','sub_station_id','array_id','position_name','host_device_id','array_position'],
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
      case 'Agency': return 'agency'
      case 'Operator': return 'operator'
      case 'Facility': return 'facility'
      case 'Station': return 'station'
      case 'Sub Station': return 'sub station'
      case 'Vehicle': return 'vehicle'
      case 'Vehicle Device Position': return 'vehicle device position'
      case 'Gate Array': return 'gate array'
      case 'Station Device Position': return 'station device position'
    }
  }

  onUploadClicked() {
    const inp = document.getElementById('file_input') as any;
    inp.click();
    inp.onchange = (event) => {
      console.log('jain', inp.files, event.target.value);
      if (inp.files && event.target.value !== '') {
        console.log('IN');
        this.file = null;
        const fileList = inp.files;
        this.file = fileList[0];
        if (this.file) {
          const dialogRef = this.dialog.open(PopupComponent, {
            data: {
              title: this.file.name,
              description: 'Processing…',
              progressTitle: '',
              showLoading: true,
            }
          });
          dialogRef.disableClose = true;
          this.loading = true;
          this.fileParser.parseFileData(fileList, true).subscribe(arg => {
            console.log('Arg: ', arg);
            if (!this.checkProps(arg[0]) ) {
              this.intercom.showToaster('Invalid File', `Please select a valid text/csv file that contains valid ${this.getErrorKey(this.type)} details.`, TOASTER_TYPES.ERROR);
              this.dataSource = [];
              dialogRef.close();
              this.loading = false;
              this.file = null;
              inp.value = null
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
          // this.loading = true;      
          console.log('file0-->', this.file);
        }
        console.log('file', this.file);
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
    console.log('on file drop', event);
    const fileList = event;
    if (fileList[0] !== undefined && fileList[0].type !== "text/csv") {
      this.intercom.showToaster('Invalid File', 'Please select a valid csv file that contains valid writeback command details.', TOASTER_TYPES.ERROR);
      return false;
    }
    this.file = fileList[0];
    if (this.file) {
      // this.uploadInfo.fileName = this.file.name.replace('.zip', '');
      const dialogRef = this.dialog.open(PopupComponent, {
        data: {
          title: 'Processing…',
          description: `The file is extracting please wait Do not cancel the action.`,
          progressTitle: this.file.name,
          showLoading: true,
        }
      });
      dialogRef.disableClose = true;
      // this.fileName = this.file.name;
      this.loading = true;
      // this.dataSource = this.process(this.data);   
      // console.log('dataaaaaaa',this.dataSource);
      
      this.fileParser.parseFileData(fileList, true).subscribe(arg => {
        console.log('Arg: ', arg);
        if (!this.checkProps(arg[0]) ) {
          this.intercom.showToaster('Invalid File', 'Please select a valid text/csv file that contains valid  device status code details.', TOASTER_TYPES.ERROR);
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
    debugger;

    if (!this.file) {
      this.intercom.showToaster('No file selected', 'Please select file', TOASTER_TYPES.ERROR);
      return;
    }
    const uploadReq = {
      referenceDataFileType: this.snakeToHypen(this.type).toLowerCase(),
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
          description: 'Ref Data file Uploading...',
          progressTitle: '',
          showLoading: true,
        }
      });
      let fileUrl = x.fileStorageUrl;
      uploadingPopup.disableClose = true;
      // API Call to uplaod CSV File 
      let dumpDataPaylod = {
        customerId: this.activeCustomerId,
        fileId: fileId,
        fileType: ReferenceFileRequestDTO.FileTypeEnum.HIERARCHY,
        referenceDataType: this.snakeToHypen(this.type).toLowerCase(),
        [this.snakeToVariable(this.snakeToHypen(this.type).toLowerCase())]: this.csvData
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
          refDataFileType: this.snakeToHypen(this.type).toLowerCase()
        };       // Call backend api with this payload 


        this.referenceDataFilesControllerService.uploadReferenceDataFileUsingPOST(payload as any).subscribe(data => {
          let dumpDataPaylod = {
            customerId: this.activeCustomerId,
            fileId: fileId,
            fileType: ReferenceFileRequestDTO.FileTypeEnum.HIERARCHY,
            referenceDataType: this.snakeToHypen(this.type).toLowerCase(),
            [this.snakeToVariable(this.type)]: this.csvData
          }

          this.referenceDataFilesControllerService.dumpReferenceDataFileIntoDatabaseUsingPOST(dumpDataPaylod).subscribe(data => {               //success msg 
            uploadingPopup.close();
            const successPopUp = this.dialog.open(PopupComponent, {
              data: {
                title: 'Date Saved',
                description: `The ${this.type} data was saved successfully.`,
              }
            });
            successPopUp.afterClosed().subscribe(() => {
              this.router.navigateByUrl('/screens/user-mgmt/customer-details');
            });

          }, (error) => {
            const failPopup = this.dialog.open(PopupComponent, {
              data: {
                title: 'Failed to save file data',
                description: `It was not possible to save this file data at moment please try again later.`,
              }
            });
            failPopup.afterClosed().subscribe(() => {
              this.file = null;
              this.router.navigateByUrl('/screens/user-mgmt/customer-details');
            });

          })
        })
        console.log(data);
      },
        error => {
          uploadingPopup.close();
          const failPopup = this.dialog.open(PopupComponent, {
            data: {
              title: 'Failed to upload file',
              description: `It was not possible to upload this file at moment please try again later.`,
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
    this.router.navigateByUrl('/screens/user-mgmt/customer-details');
  }
}
