import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';

import { DeviceTypeControllerService, FileUploadRequestResourceService } from 'api-lib';
import { FileParserService, IntercomService, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { PackageVersionResourceService, PackageDataResourceService} from 'api-lib';

@Component({
  selector: 'lib-new-packages-screen',
  templateUrl: './new-packages-screen.component.html',
  styleUrls: ['./new-packages-screen.component.css']
})
export class NewPackagesScreenComponent implements OnInit {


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

  ) { }

formData : any;

  uploadInfo = {
    contentType: 'SOFTWARE',
     target: 'DEVICE',
      applyCampaign: false,
      fileUploadRequestUuid: null,
      jobType: 'SW_BUNDLE_PARSER',
      version: 1,
      deviceType: '',
      activationDate: new Date(), // from form
      title: '', // from form
      description: '', // from form
      customerId: this.intercom.model.selectedCustomer.customerId
  };

  contentOptions = {
    createBtn: 'Upload',
    cancleBtn: 'Cancel',
    tab: ['New Package'],
    onCreateClicked: this.uploadSoftwareFile.bind(this),
    onCancleClicked: () => { },
  };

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

  selectedDevice;
  public file: any;
  public loading = false;
  fileData: any;
  dataSource = new MatTableDataSource<any>();

  isUploading = false;
  fileName


  afterTabSelected() { }

  onEditClicked() { }

  onCreateClicked() {
    this.router.navigateByUrl('/screens/device-mgmt/new-device');
  }
  updateComponents(str: string) { }

  ngOnInit(): void {
    console.log('datasource', this.dataSource);
    this.data = [];
    this.intercom.setSelectedModule('software-mgmt');

  }

  onUploadClicked() {
    if (this.isUploading) {
      this.intercom.showToaster('Please wait...', 'Please wait while file is uploading', TOASTER_TYPES.WARNING);
      return;
    }
    const inp = document.getElementById('file_input') as any;
    inp.value = "";
    inp.click();
        console.log("on file upload click",inp)

    inp.onchange = (event) => {
      if (inp.files && event.target.value !== '') {
        this.file = null;
        const fileList = inp.files;
        this.file = fileList[0];
        if (this.file) {
          const dialogRef = this.dialog.open(PopupComponent, {
            data: {
              title: 'Processing…',
              description: `The file is extracting please wait Do not cancel the action.`,
              progressTitle: this.file.name,
              showLoading: true,
            }
          });
          this.fileName = this.file.name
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
                  return {
                    'SOFTWARE MANIFEST FILE' : x?.OpSoftwareManifestCollection?.OpSoftwareManifest['component-file-name'],
                    'VERSION NUMBER' : x?.OpSoftwareManifestCollection?.OpSoftwareManifest['version-num'],
                    'COMPONENT COUNT' : x?.OpSoftwareManifestCollection?.OpSoftwareManifest?.submanifest?.OpSoftwareSubmanifest?.length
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

  buildFileContentsAsDataSource(parsedFile) {
    parsedFile = parsedFile[0];
    if (parsedFile) {
      const bundleRow = parsedFile.OpSoftwareManifestCollection && parsedFile.OpSoftwareManifestCollection.OpSoftwareManifest;
      console.log('bundleRow', bundleRow);
      const row = {
        'SOFTWARE MANIFEST FILE': bundleRow['component-file-name'],
        'VERSION NUMBER': bundleRow['version-num'],
        'COMPONENT COUNT': bundleRow.submanifest.OpSoftwareSubmanifest.length
      };
    }
  }
  public uploadSoftwareFile() {
    if (!this.file) {
      this.intercom.showToaster('No file selected', 'Please select file', TOASTER_TYPES.ERROR);
      return;
    }
    const uploadReq = {
      blobPath: 'sw-manifests/',
      createdOn: new Date(),
      fileSize: this.file.size,
      fileType: 'SW_BUNDLE_FILE',
      filename: this.file.name,
      signingAgent: 'CLIENT_SIGNED'
    };
    this.fileUploadResource.createFlUpldReqUsingPOST(uploadReq as any).subscribe((x: any) => {
      const url = x.fileStorageUrl + '?' + x.uploadSecurityData;
      const formData: FormData = new FormData();
      formData.append('file', this.file);
      const uploadingPopup = this.dialog.open(PopupComponent, {
        data: {
          title: 'Uploading...',
          description: `Your ${this.file.name} file is being uploading please wait while uploading process fully completed.`,
          progressTitle: this.file.name,
          showLoading: true,
        }
      });
      uploadingPopup.disableClose = true;
      this.httpClient.put(url, this.file, {
        headers: {
          'x-ms-blob-type': 'BlockBlob',
          'x-ms-version': '2021-02-12',
          'Access-Control-Allow-Origin': '*'
        }
      }).subscribe(data => {
          const payload = {
            applyCampaign: false,
            fileUploadRequestUuid: x.uuid,
            jobType: 'SW_BUNDLE_PARSER',
            version: 1,
            deviceType: '',
            activationDate: new Date(), // from form
            title: '', // from form
            description: '', // from form
            customerId: this.intercom.model.selectedCustomer.customerId
          };
          const deviceTypeId = 55; // should come from form
          this.fileUploadResource.createBackendJobEntryForPackageProcessingUsingPOST(payload as any, deviceTypeId).subscribe((d => {
            uploadingPopup.close();
            const successPopup = this.dialog.open(PopupComponent, {
              data: {
                title: 'File Uploaded Succesfully',
                description: `Your file is succesfully uploaded you can now see it on listing screen.`,
              }
            });
            successPopup.afterClosed().subscribe(() => {
              this.router.navigate(['/screens/device-mgmt/device-type']);
            });
          }));
        },
        error => {
          uploadingPopup.close();
          const failPopup = this.dialog.open(PopupComponent, {
            data: {
              title: 'Failed to upload file',
              description: `It was not possible to upload this file at momment please try again later.`,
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

  searchPackage() {
    this.packageService
      .getPackageVersionBySearchCriteriaUsingGET(this.uploadInfo.deviceType, this.uploadInfo.contentType, this.uploadInfo.target)
      .subscribe((data: any) => {
        console.log('data', data);
        if (!data || !data.id) {
          this.createPackage();
        }
      });
  }

  createPackage() {
    const createPackagePayload = {
      contentType: this.uploadInfo.contentType,
      expiryOn: '2022-03- 09T12:17:28.398Z',
      metadata: {hardwerType: 'xml-devicetype'},
      target: this.uploadInfo.target,
      targetType: 'Name of device type',
      title: this.uploadInfo.title
    };

    this.packageDataResourceService.createPackageDataUsingPOST(createPackagePayload as any).subscribe((data: any) => {
      console.log('create package data', data);
      this.createPackageVersion();
    });
  }

  createPackageVersion() {
    const payload = {
      expiryOn: '2022-03-09T13:29:08.356Z',
      fileUrl: 'ota storage url',
      metadata: {},
      packageDataId: 0,
      targetCriteria: 'string',
      targetType: 'string',
      version: 'string'
    };

    this.packageService.createPackageVersionUsingPOST(payload as any).subscribe((data: any) => {
      console.log('package version', data);
    });
  }
formDataChanged(event){
  this.formData = event;
  console.log("formdata event from child",this.formData)
}

}
