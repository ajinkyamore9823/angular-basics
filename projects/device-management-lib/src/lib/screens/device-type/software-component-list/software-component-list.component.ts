import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { FileParserService, PopupComponent, IntercomService, TOASTER_TYPES } from 'common-lib';
import { FileUploadRequestResourceService } from 'api-lib';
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
  public swVersion;
  disableSaveBtn = false;

  contentOptions = {
    createBtn: 'Upload',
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
    if (fileList === undefined) {
      this.intercom.showToaster('Invalid File', 'Please select a valid software bundle zip file that contains valid software manifest details.', TOASTER_TYPES.ERROR);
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
      this.fileParser.parseFileData(fileList, true).subscribe(arg => {
        if (arg) {
          if (!this.checkProps(arg[0]) ) {
            this.intercom.showToaster('Invalid File', 'Please select a valid software bundle zip file that contains valid software manifest details.', TOASTER_TYPES.ERROR);
            this.dataSource = [];
            dialogRef.close();
            this.loading = false;
            this.file = null;
            return false;
          } else {
            this.dataSource.data = arg.map(x => {
              this.swVersion = x?.OpSoftwareManifestCollection?.OpSoftwareManifest['version-num'];
              let submanifest;
              if (Array.isArray(x?.OpSoftwareManifestCollection?.OpSoftwareManifest?.submanifest?.OpSoftwareSubmanifest)) {
                submanifest = x?.OpSoftwareManifestCollection?.OpSoftwareManifest?.submanifest?.OpSoftwareSubmanifest;
              } else if (typeof x?.OpSoftwareManifestCollection?.OpSoftwareManifest?.submanifest?.OpSoftwareSubmanifest === 'object') {
                submanifest = [x?.OpSoftwareManifestCollection?.OpSoftwareManifest?.submanifest?.OpSoftwareSubmanifest];
              }
              return {
                'COLLECTION NAME': 'OpSoftwareManifestCollection',
                'DEVICE TYPE': x?.OpSoftwareManifestCollection?.OpSoftwareManifest['device-type'],
                'VERSION NUMBER': x?.OpSoftwareManifestCollection?.OpSoftwareManifest['version-num'],
                'SOFTWARE MANIFEST FILE': x?.OpSoftwareManifestCollection?.OpSoftwareManifest['component-file-name'],
                children: submanifest.map((y: any) => {
                  return {
                    'COMPONENT FILE NAME': y['component-file-name'],
                    'VERSION NUMBER': y['version-number']
                  };
                })
              };
            });
            console.log('args', arg, this.dataSource.data);
          }
        }
        this.isUploading = false;
        setTimeout(() => {
          this.loading = false;
          dialogRef.close();
        }, 1000);
      },
      error =>{
            this.dataSource = [];
            // this.loading = false;
            //inp.value = null;
            this.file = null;
      });
      this.loading = true;
    }
  }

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

    return obj.OpSoftwareManifestCollection.OpSoftwareManifest && obj.OpSoftwareManifestCollection.OpSoftwareManifest['device-type'] && obj.OpSoftwareManifestCollection.OpSoftwareManifest['version-num'];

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
        console.log('File: ', this.file);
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
          this.fileParser
            .parseFileData(fileList)
            .subscribe(arg => {
              if (arg) {
                if (!this.checkProps(arg[0]) ) {
                  this.intercom.showToaster('Invalid File', 'Please select a valid software bundle zip file that contains valid software manifest details.', TOASTER_TYPES.ERROR);
                  this.dataSource = [];
                  dialogRef.close();
                  this.loading = false;
                  inp.value = null;
                  this.file = null;
                  return false;
                } else {
                  this.dataSource.data = arg.map(x => {
                    this.swVersion = x?.OpSoftwareManifestCollection?.OpSoftwareManifest['version-num'];
              let submanifest;
              if (Array.isArray(x?.OpSoftwareManifestCollection?.OpSoftwareManifest?.submanifest?.OpSoftwareSubmanifest)) {
                submanifest = x?.OpSoftwareManifestCollection?.OpSoftwareManifest?.submanifest?.OpSoftwareSubmanifest;
              } else if (typeof x?.OpSoftwareManifestCollection?.OpSoftwareManifest?.submanifest?.OpSoftwareSubmanifest === 'object') {
                submanifest = [x?.OpSoftwareManifestCollection?.OpSoftwareManifest?.submanifest?.OpSoftwareSubmanifest];
              }
              return {
                'COLLECTION NAME': 'OpSoftwareManifestCollection',
                'DEVICE TYPE': x?.OpSoftwareManifestCollection?.OpSoftwareManifest['device-type'],
                'VERSION NUMBER': x?.OpSoftwareManifestCollection?.OpSoftwareManifest['version-num'],
                'SOFTWARE MANIFEST FILE': x?.OpSoftwareManifestCollection?.OpSoftwareManifest['component-file-name'],
                children: submanifest.map((y: any) => {
                  return {
                    'COMPONENT FILE NAME': y['component-file-name'],
                    'VERSION NUMBER': y['version-number']
                  };
                })
              };
                  });
                  console.log('args', arg, this.dataSource.data);
                }
              }
              this.isUploading = false;
              setTimeout(() => {
                this.loading = false;
                dialogRef.close();
              }, 1000);
              this.loading = true;
            },
            error =>{
                  this.dataSource = [];
                  // this.loading = false;
                  inp.value = null;
                  this.file = null;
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
          title: this.file.name,
          description: 'The file is Uploading please wait…',
          progressTitle: '',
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
            title: this.file.name.slice(0, this.file.name.indexOf(".zip")),
            filename: this.file.name,
            jobType: 'SW_BUNDLE_PARSER',
            version: this.swVersion,
            deviceType: this.selectedDevice.deviceType,
            initialConfig: true,
            description: "Initial Device Type Configuration"
          };

          this.fileUploadResource.createBackendJobEntryUsingPOST(payload as any, this.device.deviceTypeId).subscribe((d => {
            uploadingPopup.close();
            const successPopup = this.dialog.open(PopupComponent, {
              data: {
                title: this.file.name,
                description: 'The file is Uploaded Successfully…',
                progressTitle: '',
                showLoading: false,
                showCompleted: true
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

}
