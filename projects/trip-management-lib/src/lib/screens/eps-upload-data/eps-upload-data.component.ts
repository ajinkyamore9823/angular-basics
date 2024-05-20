import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EpsDataService } from '../../service/eps-data.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FileType, IntercomService, PopupComponent, TOASTER_TYPES, ErrorHandlingService, CustomErrorStateMatcher } from 'common-lib';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'lib-eps-upload-data',
  templateUrl: './eps-upload-data.component.html',
  styleUrls: ['./eps-upload-data.component.scss']
})
export class EpsUploadDataComponent implements OnInit {

  selectedDataType: string;
  activeSlide = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.UPLOAD_DATA';
  mainContentOptions = {
    tabs: ['DATA_SCIENCE.ELECTRIC_POWER_STEERING.UPLOAD_DATA']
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
  matcher = new CustomErrorStateMatcher();

  constructor(
    private router: Router,
    public dialog: MatDialog,
    private epsDataService: EpsDataService,
    private formBuilder: FormBuilder,
    private intercom: IntercomService,
    private route: ActivatedRoute,
    public errorHandlingService: ErrorHandlingService,
  ) { }

  ngOnInit(): void {
    this.uploadForm = this.formBuilder.group({
      title: ['', Validators.compose([Validators.required, Validators.maxLength(20),Validators.minLength(3) ,Validators.pattern(/^[A-Za-z0-9_ -]+$/)])],
      vehicleId: ['', Validators.compose([Validators.required, Validators.maxLength(20), Validators.minLength(3), Validators.pattern(/^[A-Za-z0-9_-]+$/)])]
    });

    this.route.queryParams.subscribe((params) => {

      if (params.dataSet) {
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
      this.intercom.showToaster('Invalid Fields', 'Please enter valid Title & Vehicle ID', TOASTER_TYPES.ERROR);
      return;
    }
    this.title = this.uploadForm.controls['title'].value;
    this.vehicleId = this.uploadForm.controls['vehicleId'].value;
    if(this.filesToUpload){
    this.intercom.showToaster(' Please wait', `Uploading new dataset !`, TOASTER_TYPES.LOADING, 20);
    this.epsDataService.uploadFiles(this.filesToUpload, this.vehicleId, this.title).subscribe((response: any) => {
      if(response?.status === 'Vehicle Already Exists'){
        this.intercom.showToaster('Vehicle Already Exists', 'Please enter valid Vehicle ID', TOASTER_TYPES.ERROR);
      } else{
          let successMessage = 'File Uploaded successfully';
          this.intercom.showToaster('Success', successMessage, TOASTER_TYPES.SUCCESS);
          this.router.navigateByUrl(`/screens/data-science/electric-power-steering/Data Management`);
      }
        },
        error => {
          console.error('Upload failed:', error);
        }
      );
    } else {
      this.intercom.showToaster('File Not Selected', 'Please select valid file to upload', TOASTER_TYPES.ERROR);
    }
  }

  onCancelClick() {
    this.router.navigateByUrl(`/screens/data-science/electric-power-steering/Data Management`);
  }

  filesChanged(event) {
    this.filesToUpload = event.file;
  }

  updateCall() {
    if (this.uploadForm.controls['title'].invalid) {
      this.intercom.showToaster('Invalid Title', 'Please enter valid title !', TOASTER_TYPES.ERROR);
      return;
    }
    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "Confirm Title Update",
        description: 'Do you want to proceed with updation of title ?',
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
        this.intercom.showToaster(' Please wait', `Updating the Title !`, TOASTER_TYPES.LOADING, 20);
        this.epsDataService.updateTitle(this.oldTitle, this.title).subscribe((response: any) => {
            let successMessage = 'Title Updated successfully';
            this.intercom.showToaster('Success', successMessage, TOASTER_TYPES.SUCCESS);
            this.router.navigateByUrl(`/screens/data-science/electric-power-steering/Data Management`);
          },
            error => {
              this.intercom.showToaster('Updation failed', 'error', TOASTER_TYPES.ERROR);
            }
          );
      }
    });
  }

}
