import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EpsDataService } from '../../service/eps-data.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FileType, IntercomService, PopupComponent, TOASTER_TYPES } from 'common-lib';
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
  epsData: any;
  editMode = false;
  selectedDataSetId: any;
  oldTitle: string;
  public docType: FileType = FileType.ZIP;
  uploadForm: FormGroup;
  files: any;

  constructor(
    private router: Router,
    public dialog: MatDialog,
    private epsDataService: EpsDataService,
    private formBuilder: FormBuilder,
    private intercom: IntercomService,
    private route: ActivatedRoute,
  ) { }

  ngOnInit(): void {
    this.uploadForm = this.formBuilder.group({
      title: ['', Validators.required],
      vehicleId: ['', Validators.required]
    });

    this.route.queryParams.subscribe((params) => {

      if (params.dataSet) {
        // this.selectedAlgorithm = params.selectedAlgorithm;
        this.epsData = JSON.parse(params.dataSet);
        this.oldTitle = this.epsData.title;
        this.editMode = true;
        this.selectedDataSetId = this.epsData.id;
        this.vehicleId = this.epsData.vehicle_id;
        this.uploadForm.controls['vehicleId'].setValue(this.epsData.vehicle_id);
        this.uploadForm.controls['title'].setValue(this.epsData.title);
        this.mainContentOptions = {
          tabs: ['Edit Data']
        };
      }
    });
  }


  afterTabSelected(label) {
    this.activeSlide = label;
  }

  submitCall() {
    if (this.uploadForm.invalid) {
      this.intercom.showToaster('Form fields are not valid', 'Please fill the values', TOASTER_TYPES.ERROR);
      return;
    }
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

        this.intercom.showToaster('Please wait', `Uploading new dataset !`, TOASTER_TYPES.LOADING, 20);
        this.epsDataService.uploadFiles(this.filesToUpload, this.vehicleId, this.title)
          .subscribe(
            (response: any) => {
              let successMessage = 'File Uploaded successfully';
              this.intercom.showToaster('Success', successMessage, TOASTER_TYPES.SUCCESS);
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

  updateCall() {
    if (this.uploadForm.controls['title'].invalid) {
      this.intercom.showToaster('Title is not valid', 'Please fill the value', TOASTER_TYPES.ERROR);
    }
    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "Confirm Title Update",
        description: 'Do you want to proceed with updation the title ?',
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

        this.intercom.showToaster('Please wait', `Updating the Title !`, TOASTER_TYPES.LOADING, 20);
        this.epsDataService.updateTitle(this.oldTitle, this.title)
          .subscribe((response: any) => {

            let successMessage = 'Title Updated successfully';
            this.intercom.showToaster('Success', successMessage, TOASTER_TYPES.SUCCESS);
            this.router.navigateByUrl(`/screens/trip-mgmt/electric-power-steering/Data Management`);
          },
            error => {
              this.intercom.showToaster('Updation failed', 'error', TOASTER_TYPES.ERROR);
            }
          );
      } else {
      }
    });
  }

}
