import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { FileParserService, PopupComponent, IntercomService, TOASTER_TYPES } from 'common-lib';
import { DeviceTypeControllerService, FileUploadRequestResourceService } from 'api-lib';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'lib-software-component-list',
  templateUrl: './software-component-list.component.html',
  styleUrls: ['./software-component-list.component.scss'],
})
export class SoftwareComponentListComponent implements OnInit {
  public file: any;
  public loading = false;
  public dataSource: any = [];
  device: any;
  isUploading = false;
  public selectedDevice;

  contentOptions = {
    createBtn: 'Save',
    cancleBtn: 'Cancel',
    tab: ['Software Components'],
    onCreateClicked: this.createNewGroup.bind(this),
    onCancleClicked: this.cancleClicked.bind(this)
  };

  cancleClicked() {
    this.router.navigateByUrl('/screens/device-mgmt/device-type');
  }

  createNewGroup() {
    // document.getElementsByClassName('app-btn').item(1).disabled = true;
    this.uploadSoftwareFile();
  }

  constructor(
    private intercom: IntercomService,
    private router: Router,
    private dialog: MatDialog,
    private fileParser: FileParserService,
    private fileUploadResource: FileUploadRequestResourceService,
    private httpClient: HttpClient
  ) { }


  ngOnInit(): void {
    this.selectedDevice = this.intercom.getPersist('selectedDevice');
    if (!this.selectedDevice.deviceTypeId) {
      this.router.navigate(['/screens/device-mgmt/device-type']);
    } else {
      this.device = this.selectedDevice;
    }
    this.intercom.setSelectedModule('device-mgmt');
  }

  onFileDropped(event) {
    console.log('on file drop', event);
    const fileList = event;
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
          // this.fileName = this.file.name;
          this.loading = true;
          this.fileParser
            .parseFileData(fileList, true)
            .subscribe(arg => {
              // this.fileData = arg;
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
                  // this.uploadInfo.metaData = { 'device-type': x?.OpSoftwareManifestCollection?.OpSoftwareManifest['device-type'] };
                  // this.uploadInfo.version = x?.OpSoftwareManifestCollection?.OpSoftwareManifest['version-num'];
                  return {
                    'SOFTWARE MANIFEST FILE': x?.OpSoftwareManifestCollection?.OpSoftwareManifest['component-file-name'],
                    'VERSION NUMBER': x?.OpSoftwareManifestCollection?.OpSoftwareManifest['version-num'],
                    'COMPONENT COUNT': x?.OpSoftwareManifestCollection?.OpSoftwareManifest?.submanifest?.OpSoftwareSubmanifest?.length,
                    children : x?.OpSoftwareManifestCollection?.OpSoftwareManifest?.submanifest?.OpSoftwareSubmanifest.map((y: any) => {
                      return {'COMPONENT FILE NAME' : y['component-file-name'], 'VERSION NUMBER' : y['version-number']};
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

  onUploadClicked() {
    this.file = null;
    if (this.isUploading) {
      this.intercom.showToaster('Please wait...', 'Please wait while file is uploading', TOASTER_TYPES.WARNING);
      return;
    }

    const inp = document.getElementById('file_input') as any;
    inp.click();
    inp.onchange = (event) => {
      if (inp.files && event.target.value !== '') {
        this.file = null;
        const fileList = inp.files;
        this.file = fileList[0];
        console.log("File: ", this.file);
        if (this.file) {
          const dialogRef = this.dialog.open(PopupComponent, {
            data: {
              title: 'Processing…',
              description: `The file is extracting please wait Do not cancel the action.`,
              progressTitle: this.file.name,
              showLoading: true,
            }
          });
          this.loading = true;
          this.fileParser
            .parseFileData(fileList)
            .subscribe(arg => {
              this.dataSource = arg;
              console.log('XDATA: ', this.dataSource);
              this.isUploading = false;
              console.log(!arg, !arg.length);
              this.loading = false;
              dialogRef.close();
              if (!arg || !arg.length) {
                this.file = null;
                this.dataSource = [];
                this.intercom.showToaster('Invalid file selected', 'Please select a valid file', TOASTER_TYPES.ERROR);
              }
            });
        }
      }
    };
  }

  public uploadSoftwareFile() {
    if (!this.file) {
      this.intercom.showToaster('No file selected', 'Please select file', TOASTER_TYPES.ERROR);
      return;
    }
    const uploadReq = {
      blobPath: this.device.deviceTypeName + '/',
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
      }).subscribe(
        data => {
          const payload = {
            applyCampaign: false,
            fileUploadRequestUuid: x.uuid,
            jobType: 'SW_BUNDLE_PARSER',
            version: 1,
            deviceType: this.selectedDevice.deviceType
          };

          this.fileUploadResource.createBackendJobEntryUsingPOST(payload as any, this.device.deviceTypeId).subscribe((d => {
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

}
