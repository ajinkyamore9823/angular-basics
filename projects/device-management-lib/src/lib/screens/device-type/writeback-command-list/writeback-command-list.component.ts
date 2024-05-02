import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { DeviceTypeControllerService, CommandResourceService } from 'api-lib';
import { FileParserService, PopupComponent, IntercomService, TOASTER_TYPES, UserAuthority } from 'common-lib';


@Component({
  selector: 'lib-writeback-command-list',
  templateUrl: './writeback-command-list.component.html',
  styleUrls: ['../../device-type.scss']
})
export class WritebackCommandListComponent implements OnInit {
  public file: any;
  public loading = false;
  public displayedColumns = ['Target Type', 'Command', 'Description', 'Parameter Count'];
  public dataSource: any = {};
  public data: any = null;
  public device: any = null;
  public selectedDevice;

  contentOptions = {
    createBtn: 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.WRITEBACK_COMMAND_LIST.UPLOAD',
    cancleBtn: 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.WRITEBACK_COMMAND_LIST.CANCLE',
    tab: ['DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.WRITEBACK_COMMAND_LIST.WRITEBACK_COMMANDS'],
    onCreateClicked: this.uploadWriteBackCommandFile.bind(this),
    onCancleClicked: this.cancleClicked.bind(this),
    permissions:[UserAuthority.DEVICE.CREATE_DEVICE_TYPE,UserAuthority.DEVICE.CREATE_DEVICE_TYPE],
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
    private router: Router,
    private cmdResourceService: CommandResourceService
  ) { }


  ngOnInit(): void {
    this.intercom.setSelectedModule('device-mgmt');
    this.selectedDevice = this.intercom.getPersist('selectedDevice');
    if (!this.selectedDevice.deviceTypeId) {
      this.router.navigate(['/screens/device-mgmt/device-type']);
    } else {
      this.device = this.selectedDevice;
    }
  }

  process(data) {
    const z = [];
    data.forEach(d => {
      const x = {
        'Target Type': d.target_type,
        Command: d.command,
        Description: d.description,
        'Parameter Count': d.parameter_count,
      };
      z.push(x);
    });
    return z;
  }

  checkDeviceType(data) {
    let arr = data.filter(item => {
      return `${item.target_type}` !== `${this.selectedDevice.deviceType}`
    })
    if (arr.length) {
      return true;
    } else {
      return false;
    }
  }
  checkProps(obj) {
    let arr = Object.keys(obj);
    return ['command', 'description', 'parameter_count', 'target_type'].every(v => arr.includes(v));
  }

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
      this.fileParser.parseFileData(fileList, true).subscribe(arg => {
        console.log('Arg: ', arg);
        if (!this.checkProps(arg[0]) && this.checkDeviceType(arg)) {
          this.intercom.showToaster('Invalid File', 'Please select a valid csv file that contains valid writeback command details.', TOASTER_TYPES.ERROR);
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


  onUploadClicked() {
    const inp = document.getElementById('file_input') as any;
    inp.click();
    inp.onchange = (event) => {
      console.log(inp.files, event.target.value);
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
          this.fileParser
            .parseFileData(fileList)
            .subscribe(arg => {
              console.log('Arg: ', arg);
              if (!this.checkProps(arg[0]) && this.checkDeviceType(arg)) {
                this.intercom.showToaster('Invalid File', 'Please select a valid csv file that contains valid writeback command details.', TOASTER_TYPES.ERROR);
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

  public uploadWriteBackCommandFile() {
    if (!this.file) {
      this.intercom.showToaster('No file selected', 'Please select file', TOASTER_TYPES.ERROR);
      return;
    }
    if (this.data) {
      const uploadingPopup = this.dialog.open(PopupComponent, {
        data: {
          title: this.file.name,
          description: 'The file is Uploading please wait…',
          progressTitle: '',
          showLoading: true,
        }
      });
      uploadingPopup.disableClose = true;
      const z = [];
      const wbcommands = [];
      this.data.forEach(d => {
        const t = {
          command: d.command,
          customerId: this.device.deviceTypeId,
          description: d.description,
          parameterCount: d.parameter_count,
          parameters: [
            {
              dataType: this.device.deviceType,
              defaultValue: '',
              name: this.device.deviceTypeName,
            }
          ],
        };
        let y = {
          commandName: d.command,
      description: d.description,
      parametercount: d.parameter_count,
      }
      let params = []
      d.paramters.forEach(e =>{
          let arg = {
          paramType: e.dataType,
          defaultValue: e.defaultValue,
          paramName: e.name
        }
          params.push(arg)
      })
      y['commandParam'] = params
      wbcommands.push(y)
        z.push(t);
      });
      this.deviceTypeController.mapWriteBackCommandsToDeviceTypeUsingPOST(this.device.deviceTypeId, z).subscribe(d => {
        console.log(d);
        this.cmdResourceService.createAllCommandUsingPOST(this.device.deviceTypeId,wbcommands).subscribe(data =>{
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
          this.intercom.setPersist('selectedDevice', this.selectedDevice);
          // this.intercom.selectedDevice.next(this.selectedDevice);
          console.log("This");
          this.router.navigate(['/screens/device-mgmt/device-type']);
        });
        },error=>{

        })
        
      });
    }
  }

}
