import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { IntercomService, FileParserService, PopupComponent } from 'common-lib';
import { animate, state, style, transition, trigger } from '@angular/animations';
import { DeviceTypeControllerService } from 'api-lib';


@Component({
  selector: 'lib-software-component-list',
  templateUrl: './software-component-list.component.html',
  styleUrls: ['./software-component-list.component.scss'],
})
export class SoftwareComponentListComponent implements OnInit {
  public file: any;
  public loading = false;
  public dataSource: any = {};

  constructor(
    private intercom: IntercomService,
    private dialog: MatDialog,
    private fileParser: FileParserService,
    private deviceTypeService: DeviceTypeControllerService
  ) {}


  ngOnInit(): void {
    this.intercom.publish('breadcrumb', 'Device Type Management >  Software Component List');
    this.intercom.setSelectedModule('device-mgmt');
  }

  onUploadClicked() {
    const inp = document.getElementById('file_input');
    inp.click();
    inp.onchange = (event) => {
      this.file = null;
      var fileList = inp['files'];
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
            console.log("Arg: ", arg);
            // this.dataSource = arg['OpSoftwareManifestCollection'];
            this.dataSource = arg;
            setTimeout(() => {
              this.loading = false
              dialogRef.close()              
            }, 1000);
          });
      }
    }
  }

  public uploadSoftwareFile(){
    // this.deviceTypeService.parseSoftwareManifestUsingPOST()
  }

}
