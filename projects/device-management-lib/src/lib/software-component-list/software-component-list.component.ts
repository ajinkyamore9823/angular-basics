import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { FileParserService, PopupComponent } from 'common-lib';
import { DeviceTypeControllerService, FileUploadRequestResourceService } from 'api-lib';
import { Router } from '@angular/router';
import { IntercomService } from '../services/intercom.service'

import { HttpClient } from '@angular/common/http';
@Component({
  selector: 'lib-software-component-list',
  templateUrl: './software-component-list.component.html',
  styleUrls: ['./software-component-list.component.scss'],
})
export class SoftwareComponentListComponent implements OnInit {
  public file: any;
  public loading = false;
  public dataSource: any = {};
  device: any;

  constructor(
    private intercom: IntercomService,
    private router: Router,
    private dialog: MatDialog,
    private fileParser: FileParserService,
    private deviceTypeService: DeviceTypeControllerService,
    private fileUploadResource: FileUploadRequestResourceService,
    private httpClient: HttpClient
  ) { }


  ngOnInit(): void {
    this.intercom.publish('breadcrumb', 'Device Type Management >  Software Component List');
    this.intercom.setSelectedModule('device-mgmt');
    this.intercom.getISub('selectedDevice').subscribe((selectedDeviceType) => {
      console.log('SELECT', selectedDeviceType);
      this.device = selectedDeviceType;
      if (!this.device) {
        this.router.navigateByUrl('/screens/device-mgmt/device-type');
      }
    });
  }

  onUploadClicked() {
    const inp = document.getElementById('file_input');
    inp.click();
    inp.onchange = (event) => {
      this.file = null;
      const fileList = inp["files"];
      this.file = fileList[0];

      if (this.file) {
        const dialogRef = this.dialog.open(PopupComponent, {
          data: {
            title: 'Processing…',
            description: 'The file is extracting please wait Do not cancel the action. Lorem ipsum dolor sit amet, Lorem ipsum dolor sit ame',
            progressTitle: this.file.name,
            showLoading: true,
          }
        });
        this.loading = true;
        console.log(fileList);
        this.fileParser
          .parseFileData(fileList)
          .subscribe(arg => {
            console.log('Arg: ', arg);
            // this.dataSource = arg['OpSoftwareManifestCollection'];
            this.dataSource = arg;
            setTimeout(() => {
              this.loading = false;
              dialogRef.close();
            }, 1000);
          });
      }
    };
  }

  public uploadSoftwareFile() {
    console.log(this.file);
    const uploadReq = {
      blobPath: this.device.deviceTypeName+'/',
      createdOn: new Date(),
      fileSize: this.file.size,
      fileType: 'SW_BUNDLE_FILE',
      filename: this.file.name,
      signingAgent: 'CLIENT_SIGNED'
    };

    this.fileUploadResource.createFlUpldReqUsingPOST(uploadReq as any).subscribe((x: any) => {
      console.log(x);
      const url = x.fileStorageUrl + '?' + x.uploadSecurityData;
      const formData: FormData = new FormData();
      formData.append('file', this.file);
      this.httpClient.put(url, this.file, {
        headers: {
          'x-ms-blob-type': 'BlockBlob',
          'x-ms-version': '2021-02-12',
          'Access-Control-Allow-Origin' :'*'
        }
      }).subscribe(
        data => {
          console.log(data);
          const payload = {
            applyCampaign: false,
            fileUploadRequestUuid: x.uuid,
            jobType: 'SW_BUNDLE_PARSER',
            version: 1
          };
          this.fileUploadResource.createBackendJobEntryUsingPOST(payload as any, this.device.deviceTypeId).subscribe((d => {
            alert('All done');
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
          console.log(error);
        }
      );
    });
  }

}
