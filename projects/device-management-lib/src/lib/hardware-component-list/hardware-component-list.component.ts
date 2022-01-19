import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { FileParserService, IntercomService, PopupComponent } from 'common-lib';

@Component({
  selector: 'lib-hardware-component-list',
  templateUrl: './hardware-component-list.component.html',
  styleUrls: ['./hardware-component-list.component.scss']
})
export class HardwareComponentListComponent implements OnInit {
  public file: any;
  public loading = false;
  public displayedColumns = ['Hardware ID', 'Description', 'Hardware Position', 'Version']
  public dataSource: any = {};

  constructor(private intercom: IntercomService, private dialog: MatDialog, private fileParser: FileParserService) {}

  ngOnInit(): void {
    this.intercom.publish('breadcrumb', 'Device Type Management >  Software Component List');
    this.intercom.setSelectedModule('device-mgmt');
  }

  process(data){
    const z = [];
    data.forEach(d => {
      const x = {
        'Hardware ID': d.hardwareId,
        'Description': d.description,
        'Hardware Position': d.hardwarePosition,
        'Version': d.version
      };
      z.push(x)
    });
    return z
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
        this.fileParser
          .parseFileData(fileList)
          .subscribe(arg => {
            console.log("Arg: ", arg);
            // this.dataSource = arg['OpSoftwareManifestCollection'];
            this.dataSource = this.process(arg.hardwareManifest);
            console.log("s: ", this.dataSource);
            setTimeout(() => {
              this.loading = false
              dialogRef.close()              
            }, 1000);
          });
      }
    }
  }

}
