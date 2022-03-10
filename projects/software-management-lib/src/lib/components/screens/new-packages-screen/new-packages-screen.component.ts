import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';

import { DeviceTypeControllerService, FileUploadRequestResourceService } from 'api-lib';
import { FileParserService, IntercomService, PopupComponent, TOASTER_TYPES } from 'common-lib';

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

    private fileUploadResource: FileUploadRequestResourceService,
    private httpClient: HttpClient
  ) { }

  contentOptions = {
    createBtn: 'Upload',
    cancleBtn: 'Cancel',
    tab: ['New Package'],
    onCreateClicked: () => { },
    onCancleClicked: () => { },
  };

  componentSelected = 'software-component';
  device: any;
  fileUploadMessage: string = 'Upload an attachment';
  fileUploadLink = '/screens/device-mgmt/software-component-list';
  componentFileUploadMessage: string;
  data = [];
  displayedColumns: string[] = null;
  WBColumns = ['Target Type', 'Command', 'Description', 'Parameter Count'];
  HWColumns = ['Hardware Id', 'Description', 'Hardware Position', 'Version'];
  deviceTypeListData = [];

  selectedDevice;
  public file: any;
  public loading = false;
  public dataSource: any = {};

  isUploading = false;


  afterTabSelected() { }

  onEditClicked() { }

  onCreateClicked() {
    this.router.navigateByUrl('/screens/device-mgmt/new-device');
  }
  updateComponents(str: string) { }

  ngOnInit(): void {
    this.data = [];
    this.intercom.setSelectedModule('software-mgmt');

  }

  onUploadClicked() {
    if (this.isUploading) { this.intercom.showToaster("Please wait...", "Please wait while file is uploading", TOASTER_TYPES.WARNING); return; }
    const inp = document.getElementById('file_input') as any;
    inp.click();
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
          this.loading = true;
          this.fileParser
            .parseFileData(fileList, true)
            .subscribe(arg => {

              console.log(arg)
              // if (!arg) {
              //   this.loading = false;
              //   dialogRef.close();
              //   setTimeout(() => {
              //     this.intercom.showToaster('Invalid file uploaded', 'please select valid zip file', TOASTER_TYPES.ERROR)
              //   }, 1000);
              //   return;
              // }
              this.dataSource = arg;
              this.isUploading = false;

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

  public uploadSoftwareFile() {
    if (!this.file) {
      this.intercom.showToaster('No file selected', 'Please select file', TOASTER_TYPES.ERROR)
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
            version: 1
          };
          //createBackendJobEntryForPackageProcessing
          //{"customerId": 0,"fileUploadRequestUuid": "3fa85f64-5717-4562-b3fc-2c963f66afa6","jobType": "SW_BUNDLE_PARSER","version": "string"}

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
