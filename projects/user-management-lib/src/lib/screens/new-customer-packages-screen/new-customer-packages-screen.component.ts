import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { FileParserService, IntercomService, PopupComponent, TOASTER_TYPES } from 'common-lib';

@Component({
  selector: 'lib-new-customer-packages-screen',
  templateUrl: './new-customer-packages-screen.component.html',
  styleUrls: ['./new-customer-packages-screen.component.css']
})
export class NewCustomerPackagesScreenComponent implements OnInit {

  constructor(private intercom: IntercomService, private dialog: MatDialog,private fileParser: FileParserService,) { }
  fileData: any;
  isUploading = false;
  public file: any;
  public dataSource: any = {};
  uploadInfo = {
    fileType : 'DEVICE_TYPE or DEVICE_HIERARCHY',
    customerId : this.intercom.model && this.intercom.model.selectedCustomer && this.intercom.model.selectedCustomer.customerId,
    fileName : '',
    referenceDataFileType : null
};
 
  fileName;
  public loading = false;
  public data: any = null;
  contentOptions = {
    createBtn: 'Upload',
    cancleBtn: 'Cancel',
    tab: ['New Facilities List'],
    // onCreateClicked: this.startUploadFlow.bind(this),
    // onCancleClicked: this.goBack.bind(this),
    // isDisabled : this.isDisabled
  };
  ngOnInit(): void {
    console.log('datasource', this.dataSource);
  }
  process(data) {
    const z = [];
    data.forEach(d => {
      const x = {
        'Station Id': d.station_id,
       ' Operator Id': d.operator_id,
        'Station Name': d.station_name,
        'Geographical Area': d.geographical_area,
        'Longitude' : d.longitute,
        'Latitude' : d.latitude
      };
      z.push(x);
    });
    return z;
  }

  onUploadClicked() {
    const inp = document.getElementById('file_input') as any;
    inp.click();
    inp.onchange = (event) => {
      console.log('jain',inp.files, event.target.value);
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
          this.fileParser.parseFileData(fileList, true).subscribe(arg => {
            console.log('Arg: ', arg);
            this.data = arg;
            this.dataSource = this.process(arg);
            console.log('s: ', this.dataSource);
            setTimeout(() => {
              this.loading = false;
              dialogRef.close();
            }, 1000);
          });
          // this.loading = true;      
          console.log('file0-->',this.file);
        }
        console.log('file',this.file);
      }
    };
  }
  onFileDropped(event) {
    console.log('on file drop', event);
    const fileList = event;
    if(fileList[0] !== undefined && fileList[0].type !== "text/csv"){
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
      // this.dataSource = this.process(this.data);   
      // console.log('dataaaaaaa',this.dataSource);
      this.fileParser.parseFileData(fileList, true).subscribe(arg => {
        console.log('Arg: ', arg);
        this.data = arg;
        this.dataSource = this.process(arg);
        console.log('s: ', this.dataSource);
        setTimeout(() => {
          this.loading = false;
          dialogRef.close();
        }, 1000);
      });
      // this.loading = true;
    }
  }
}
