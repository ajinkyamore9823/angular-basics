import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { DeviceTypeControllerService } from 'api-lib';
import { FileParserService, PopupComponent, IntercomService, TOASTER_TYPES } from 'common-lib';


@Component({
  selector: 'lib-hardware-component-list',
  templateUrl: './hardware-component-list.component.html',
  styleUrls: ['./hardware-component-list.component.scss']
})
export class HardwareComponentListComponent implements OnInit {
  public file: any;
  public loading = false;
  public displayedColumns = ['Hardware ID', 'Description', 'Hardware Position', 'Version'];
  public dataSource: any = {};
  public data: any = null;
  public device: any = null;
  public selectedDevice;
  contentOptions = {
    createBtn: 'Save',
    cancleBtn: 'Cancel',
    tab: ['Hardware Components'],
    onCreateClicked: this.uploadHWFile.bind(this),
    onCancleClicked: this.cancleClicked.bind(this)
  };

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
    private deviceTypeController: DeviceTypeControllerService,
    private router: Router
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

  process(data) {
    const z = [];
    data.forEach(d => {
      const x = {
        'Hardware ID': d.hardwareId,
        Description: d.description,
        'Hardware Position': d.hardwarePosition,
        Version: d.version,
      };
      z.push(x);
    });
    return z;
  }

  onFileDropped(event) {
    console.log('on file drop', event);
    const fileList = event;
    if(fileList !== undefined && fileList[0].type !== "application/json"){
      this.intercom.showToaster('Invalid File', 'Please select a valid JSON file that contains valid  device hardware configuration details.', TOASTER_TYPES.ERROR);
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
        console.log('Arg: ', arg);
        this.data = arg.hardwareManifest;
        this.dataSource = this.process(arg.hardwareManifest);
        console.log('s: ', this.dataSource);
        setTimeout(() => {
          this.loading = false;
          dialogRef.close();
        }, 1000);
      });
      this.loading = true;
    }
  }

  onUploadClicked() {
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
              console.log('Arg: ', arg);
              this.data = arg.hardwareManifest;
              this.dataSource = this.process(arg.hardwareManifest);
              console.log('s: ', this.dataSource);
              setTimeout(() => {
                this.loading = false;
                dialogRef.close();
              }, 1000);
            });
        }
      }
    };
  }

  public uploadHWFile() {
    if (!this.file) {
      this.intercom.showToaster('No file selected', 'Please select file', TOASTER_TYPES.ERROR);
      return;
    }
    if (this.data) {
      const z = [];
      const uploadingPopup = this.dialog.open(PopupComponent, {
        data: {
          title: this.file.name,
          description: 'The file is Uploading please wait…',
          progressTitle: '',
          showLoading: true,
        }
      });
      uploadingPopup.disableClose = true;
      this.data.forEach(d => {
        const t = {
          description: d.description,
          hardwareId: d.hardwareId,
          hardwarePosition: d.hardwarePosition,
          serial: d.serial,
          version: d.version,
        };
        z.push(t);
      });
      console.log(z);
      this.deviceTypeController.mapHardwareComponentsToDeviceTypeUsingPOST(z, this.device.deviceTypeId).subscribe(d => {
        console.log(d);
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
      });
    }
  }

}
