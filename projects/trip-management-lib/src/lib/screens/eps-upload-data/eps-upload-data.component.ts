import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EpsDataService } from '../../service/eps-data.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FileType, IntercomService, PopupComponent, TOASTER_TYPES, ErrorHandlingService, CustomErrorStateMatcher } from 'common-lib';
import { MatDialog } from '@angular/material/dialog';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'lib-eps-upload-data',
  templateUrl: './eps-upload-data.component.html',
  styleUrls: ['./eps-upload-data.component.scss']
})
export class EpsUploadDataComponent implements OnInit {

  PLEASE_WAIT = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.PLEASE_WAIT';
  INVALID_FIELDS = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.INVALID_FIELDS';
  ENTER_VALID_TITLE = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.ENTER_VALID_TITLE';
  UPLOADING_NEW_DATASET = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.UPLOADING_NEW_DATASET';
  VEHICLE_EXIST = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.VEHICLE_EXIST';
  ENTER_VALID_ID = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.ENTER_VALID_ID';
  FILE_UPLOAD_SUCCESS = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.FILE_UPLOAD_SUCCESS';
  FILE_NOT_SELECTED = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.FILE_NOT_SELECTED';
  PLEASE_SELECT_FILE = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.PLEASE_SELECT_FILE';
  INVALID_TITLE = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.INVALID_TITLE';
  ENTER_VALID_TITLE_ONLY = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.ENTER_VALID_TITLE_ONLY';
  UPDATING_TITLE = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.UPDATING_TITLE';
  TITLE_UPDATE_SUCCESS = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.TITLE_UPDATE_SUCCESS';
  UPDATION_FAILED = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.UPDATION_FAILED';
  UPDATION_FAILED_ERROR = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.UPDATION_FAILED_ERROR';
  SUCCESS = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.SUCCESS';

  selectedDataType: string;
  activeSlide = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.UPLOAD_DATA';
  mainContentOptions = {
    tabs: ['DATA_SCIENCE.ELECTRIC_POWER_STEERING.UPLOAD_DATA']
  };

  breadcrumb = 'Data Science > Electric Power Steering > Data Management > Upload Data';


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
    private translateService: TranslateService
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
          tabs: ['DATA_SCIENCE.ELECTRIC_POWER_STEERING.EDIT_DATA']
        };
        this.breadcrumb = 'Data Science > Electric Power Steering > Data Management > Edit Data';
      }
    });
  }


  afterTabSelected(label) {
    this.activeSlide = label;
  }

  submitCall() {
    const updated_please_wait = this.translateService.instant (this.PLEASE_WAIT);
    const updated_invalid_fields = this.translateService.instant (this.INVALID_FIELDS);
    const updated_enter_valid_title = this.translateService.instant (this.ENTER_VALID_TITLE);
    const updated_uploading_new_dataset = this.translateService.instant (this.UPLOADING_NEW_DATASET);
    const updated_vehicle_exist = this.translateService.instant (this.VEHICLE_EXIST);
    const updated_enter_valid_id = this.translateService.instant (this.ENTER_VALID_ID);
    const updated_success = this.translateService.instant (this.SUCCESS);
    const updated_file_upload_success = this.translateService.instant (this.FILE_UPLOAD_SUCCESS);
    const updated_file_not_selected = this.translateService.instant (this.FILE_NOT_SELECTED);
    const updated_please_select_file = this.translateService.instant (this.PLEASE_SELECT_FILE);

    if (this.uploadForm.invalid) {
      this.intercom.showToaster(updated_invalid_fields, updated_enter_valid_title, TOASTER_TYPES.ERROR);
      return;
    }
    this.title = this.uploadForm.controls['title'].value;
    this.vehicleId = this.uploadForm.controls['vehicleId'].value;
    if(this.filesToUpload){
    this.intercom.showToaster(updated_please_wait, updated_uploading_new_dataset, TOASTER_TYPES.LOADING, 20);
    this.epsDataService.uploadFiles(this.filesToUpload, this.vehicleId, this.title).subscribe((response: any) => {
      if(response?.status === 'Vehicle Already Exists'){
        this.intercom.showToaster(updated_vehicle_exist, updated_enter_valid_id, TOASTER_TYPES.ERROR);
      } else{
          this.intercom.showToaster(updated_success, updated_file_upload_success, TOASTER_TYPES.SUCCESS);
          this.router.navigateByUrl(`/screens/data-science/electric-power-steering`);
      }
        },
        error => {
          console.error('Upload failed:', error);
        }
      );
    } else {
      this.intercom.showToaster(updated_file_not_selected, updated_please_select_file, TOASTER_TYPES.ERROR);
    }
  }

  onCancelClick() {
    this.router.navigateByUrl(`/screens/data-science/electric-power-steering`);
  }

  filesChanged(event) {
    this.filesToUpload = event.file;
  }

  updateCall() {
    const updated_invalid_title = this.translateService.instant (this.INVALID_TITLE);
    const updated_enter_valid_title_only = this.translateService.instant (this.ENTER_VALID_TITLE_ONLY);
    const updated_please_wait = this.translateService.instant (this.PLEASE_WAIT);
    const updated_updating_title = this.translateService.instant (this.UPDATING_TITLE);
    const updated_success = this.translateService.instant (this.SUCCESS);
    const updated_title_update_success = this.translateService.instant (this.TITLE_UPDATE_SUCCESS);
    const updated_updation_failed = this.translateService.instant (this.UPDATION_FAILED);
    const updated_updation_failed_error = this.translateService.instant (this.UPDATION_FAILED_ERROR);

    if (this.uploadForm.controls['title'].invalid) {
      this.intercom.showToaster(updated_invalid_title, updated_enter_valid_title_only, TOASTER_TYPES.ERROR);
      return;
    }
    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "DATA_SCIENCE.ELECTRIC_POWER_STEERING.CONFIRM_TITLE_UPDATE",
        description: 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.CONFIRM_TITLE_UPDATE_DESC',
        progressTitle: '',
        showLoading: false,
        showCompleted: false,
        showConfirm: true,
        type:TOASTER_TYPES.CONFIRMATION
      },
      disableClose: true
    });
    successPopup.afterClosed().subscribe((d) => {
      if (d?.data === "success") {
        this.title = this.uploadForm.controls['title'].value;
        this.intercom.showToaster(updated_please_wait, updated_updating_title, TOASTER_TYPES.LOADING, 20);
        this.epsDataService.updateTitle(this.oldTitle, this.title).subscribe((response: any) => {
            this.intercom.showToaster(updated_success, updated_title_update_success, TOASTER_TYPES.SUCCESS);
            this.router.navigateByUrl(`/screens/data-science/electric-power-steering`);
          },
            error => {
              this.intercom.showToaster(updated_updation_failed, updated_updation_failed_error, TOASTER_TYPES.ERROR);
            }
          );
      }
    });
  }

}
