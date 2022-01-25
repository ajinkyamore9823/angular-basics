import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DeviceTypeControllerService } from 'api-lib';
import { FileParserService, IntercomService, PopupComponent } from 'common-lib';

@Component({
  selector: 'lib-writeback-command-list',
  templateUrl: './writeback-command-list.component.html',
  styleUrls: ['./writeback-command-list.component.scss']
})
export class WritebackCommandListComponent implements OnInit {
  public file: any;
  public loading = false;
  public displayedColumns = ['Target Type', 'Command', 'Description', 'Parameter Count'];
  public dataSource: any = {};

  constructor(
    private intercom: IntercomService,
    private dialog: MatDialog,
    private fileParser: FileParserService,
    private deviceTypeController: DeviceTypeControllerService
  ) {}


  ngOnInit(): void {
    this.intercom.publish('breadcrumb', 'Device Type Management >  Software Component List');
    this.intercom.setSelectedModule('device-mgmt');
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

  onUploadClicked() {
    const inp = document.getElementById('file_input');
    inp.click();
    inp.onchange = (event) => {
      this.file = null;
      let fileList = inp['files'];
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
        this.fileParser
          .parseFileData(fileList)
          .subscribe(arg => {
            console.log('Arg: ', arg);
            // this.dataSource = arg['OpSoftwareManifestCollection'];
            this.dataSource = this.process(arg);
            console.log('s: ', this.dataSource);
            setTimeout(() => {
              this.loading = false;
              dialogRef.close()
            }, 1000);
          });
      }
    };
  }

  public uploadWritebackFile() {
    this.deviceTypeController
      .mapWriteBackCommandsToDeviceTypeUsingPOST(12, [])
      .subscribe(d => {
        console.log(d);
      });
  }

}
