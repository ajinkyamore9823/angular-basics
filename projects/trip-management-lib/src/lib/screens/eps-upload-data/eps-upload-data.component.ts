import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { EpsDataService } from '../../service/eps-data.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FileType, PopupComponent } from 'common-lib';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'lib-eps-upload-data',
  templateUrl: './eps-upload-data.component.html',
  styleUrls: ['./eps-upload-data.component.scss']
})
export class EpsUploadDataComponent implements OnInit {

  dataTypeOptions = [
    {
      dataType: 'Test Data'
    },
    {
      dataType: 'Train Data'
    }
  ]
  selectedDataType: string;
  activeSlide = 'Upload Data';
  mainContentOptions = {
    tabs: ['Upload Data']
  };

  totalFiles: any = 0;
  extensions: any = [];
  title: string;
  vehicleId: string;
  filesToUpload: any;

  public docType: FileType = FileType.ZIP;
  uploadForm: FormGroup;
  files: any;

  constructor(
    private router: Router,
    public dialog: MatDialog,
    private epsDataService: EpsDataService,
    private formBuilder: FormBuilder,
  ) { }

  ngOnInit(): void {
    this.uploadForm = this.formBuilder.group({
      title: ['', Validators.required],
      vehicleId: ['', Validators.required]
    });
  }


  afterTabSelected(label) {
    this.activeSlide = label;
  }

  submitCall() {

    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "Confirm Upload Data",
        description: 'Do you want to proceed with Uploading Data ?',
        progressTitle: '',
        showLoading: false,
        showCompleted: false,
        showConfirm: true
      },
      disableClose: true
    });
    successPopup.afterClosed().subscribe((d) => {
      if (d?.data === "success") {
        this.title = this.uploadForm.controls['title'].value;
        this.vehicleId = this.uploadForm.controls['vehicleId'].value;

        if (!this.title || !this.vehicleId || !this.filesToUpload) {
          return;
        }

        this.epsDataService.uploadFiles(this.filesToUpload, this.vehicleId, this.title)
          .subscribe(
            (response: any) => {
              this.router.navigateByUrl(`/screens/trip-mgmt/electric-power-steering/Data Management`);
            },
            error => {
              console.error('Upload failed:', error);
            }
          );
      } else {
      }
    });
  }

  onCancelClick() {
    this.router.navigateByUrl(`/screens/trip-mgmt/electric-power-steering/Data Management`);
  }

  afterDataTypeSelect(event) {
  }

  filesChanged(event) {
    this.filesToUpload = event.file;
  }

}
