import { Component, HostListener, OnInit, ViewChild, ElementRef, OnDestroy } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { BatteryRangeControllerService } from 'api-lib';
import { IntercomService, FileType, TOASTER_TYPES, CustomErrorStateMatcher, ErrorHandlingService, PopupComponent } from 'common-lib';
import { Observable, Subscription } from 'rxjs';
import { DataMappingJson } from './dataMappingJson';
import { SnackBarService } from 'common-lib';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslateService } from '@ngx-translate/core';
@Component({
  selector: 'lib-add-data-sets',
  templateUrl: './add-data-sets.component.html',
  styleUrls: ['./add-data-sets.component.scss']
})
export class AddDataSetsComponent implements OnInit, OnDestroy {

  EDIT_DATA = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.EDIT_DATA';
  CHANGES_UPDATED_SUCCESS = 'DATA_SCIENCE.EV_RANGE_PREDECTION.CHANGES_UPDATED_SUCCESS';
  UPLOADING_NEW_DATASET = 'DATA_SCIENCE.EV_RANGE_PREDECTION.UPLOADING_NEW_DATASET';
  DATASET_EXIST = 'DATA_SCIENCE.EV_RANGE_PREDECTION.DATASET_EXIST';
  DATASET_EXIST_DESC = 'DATA_SCIENCE.EV_RANGE_PREDECTION.DATASET_EXIST_DESC';
  FILE_NOT_SELECTED = 'DATA_SCIENCE.EV_RANGE_PREDECTION.FILE_NOT_SELECTED';
  PLEASE_SELECT_FILE = 'DATA_SCIENCE.EV_RANGE_PREDECTION.PLEASE_SELECT_FILE';
  DATASET_UPLOADED_SUCCESS = 'DATA_SCIENCE.EV_RANGE_PREDECTION.DATASET_UPLOADED_SUCCESS';
  PLEASE_WAIT = 'DATA_SCIENCE.EV_RANGE_PREDECTION.PLEASE_WAIT';
  SUCCESS = 'DATA_SCIENCE.EV_RANGE_PREDECTION.SUCCESS';

  @ViewChild('upload', { static: false }) upload: ElementRef<HTMLElement>;
  activeSlide = 'DATA_SCIENCE.LI_ION_BATTERY.ADD_DATA';
  mainContentOptions = {
    tabs: ['DATA_SCIENCE.LI_ION_BATTERY.ADD_DATA']
  };
  pageTitle = '';
  breadCrumb = '';
  dataUploadForm: UntypedFormGroup;
  algorithmsList: [];
  selectedAlgorithm: any = 'EV_RANGE_PREDICTION';
  public apiUrl: any;
  public docType: FileType = FileType.ZIP;
  myFiles: any = [];
  links: any;
  dataSet: any;
  editMode = false;
  totalFiles: any = 0;
  extensions: any = [];
  apiUrlList: any;
  fileUploadCount = 0;
  selectedDataSetId: any;
  vin = null;
  uploadInProgress: boolean;
  dRef: any = null;
  uploadingInProgress = false;
  files = [];
  file: any;
  matcher = new CustomErrorStateMatcher();
  routeSubscribe: Subscription;
  selectedFiles = [];

  constructor(
    private intercom: IntercomService,
    private batteryRangeControllerService: BatteryRangeControllerService,
    private router: Router,
    public dialog: MatDialog,
    public errorHandlingService: ErrorHandlingService,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar,
    private translateService: TranslateService) { }
  ngOnDestroy(): void {
    this.routeSubscribe.unsubscribe();
  }

  ngOnInit() {
    this.intercom.setSelectedModule("trip-mgmt")

    this.routeSubscribe = this.route.paramMap.subscribe((params: any) => {
      const algorithm = params.get('algorithm');
      if (algorithm == 'EV_RANGE_PREDICTION') {
        this.selectedAlgorithm = 'EV_RANGE_PREDICTION'
        this.pageTitle = 'Data Management - EV Range';
        this.breadCrumb = 'Data Science > Data Management - EV Range';
      } else {
        this.selectedAlgorithm = 'LI_ION_BATTERY'
        this.pageTitle = 'Data Management - Li-Ion';
        this.breadCrumb = 'Data Science > Data Management - Li-Ion';
      }

    })

    this.route.queryParams.subscribe((params) => {

      if (params.dataSet) {
        // this.selectedAlgorithm = params.selectedAlgorithm;
        this.dataSet = JSON.parse(params.dataSet);
        this.editMode = true;
        this.selectedDataSetId = this.dataSet.id;
        this.vin = params.vin;

        this.mainContentOptions = {
          tabs: [this.EDIT_DATA]
        };
      }
    });

    this.initForm();

  }

  afterTabSelected(label) {
    this.activeSlide = label;
  }

  onCancelClick() {
    if (this.selectedAlgorithm === 'EV_RANGE_PREDICTION') {
      //navigate to data management tab of ev range
      this.router.navigateByUrl(`/screens/data-science/battery-range-prediction`);
    } else {
      this.router.navigateByUrl(`/screens/data-science/li-ion-battery`);
    }
  }
  submitCall() {
    const updated_success = this.translateService.instant(this.SUCCESS);
    const updated_please_wait = this.translateService.instant(this.PLEASE_WAIT);
    const updated_changes_updated_success = this.translateService.instant(this.CHANGES_UPDATED_SUCCESS);
    const updated_uploading_new_dataset = this.translateService.instant(this.UPLOADING_NEW_DATASET);
    const updated_file_not_selected = this.translateService.instant(this.FILE_NOT_SELECTED);
    const updated_please_select_file = this.translateService.instant(this.PLEASE_SELECT_FILE);

    const errorStr = this.translateService.instant('COMMON.FORM_FIELDS_NOT_VALID');
    if (this.dataUploadForm.invalid) {
      this.snackBar.open(errorStr, '', {
        duration: 3000,
        verticalPosition: 'bottom',
        horizontalPosition: 'right',
        panelClass: 'snackbar-error'
      });

    } else {
      const formValues = this.dataUploadForm.value;

      const dataSetRequest = { title: formValues.dataSetTitle, vin: formValues.vin };
      this.selectedAlgorithm = formValues.algorithm;
      if (this.editMode) {
        this.updateForm();
        // this.getUrl(formValues.algorithm, this.dataSet.id, formValues.vin);
        // this.intercom.showToaster(updated_success, updated_changes_updated_success + formValues.dataSetTitle + '!', TOASTER_TYPES.SUCCESS);
      } else {
        if (this.totalFiles) {
          this.intercom.showToaster(updated_please_wait, updated_uploading_new_dataset, TOASTER_TYPES.LOADING, 20);
          this.batteryRangeControllerService.createDataSetEntryUsingPOST(dataSetRequest, formValues.algorithm).subscribe((response: any) => {
            this.selectedDataSetId = response.id;
            this.setDataMapping(response.id).subscribe((mappingResponse) => {
              this.callUploadApi()
            });

          },(err) => {
            let title = this.translateService.instant(this.DATASET_EXIST);
            let desc = this.translateService.instant(this.DATASET_EXIST_DESC);
            if(err.status === 400 && err.error.title === 'TITTLE_OR_VEHICLE_ID_ALREADY_PRESENT'){             
              this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
            }
          }
          )
        } else {
          this.intercom.showToaster(updated_file_not_selected, updated_please_select_file, TOASTER_TYPES.ERROR);
        }
      }
    }
  }

  updateForm() {
    const formValues = this.dataUploadForm.value;
    let data = {
      id: this.dataSet.id,
      title: formValues.dataSetTitle,
      vin: formValues.vin
    }

    let popupTitle, popupDescription;
    if (this.selectedAlgorithm === 'EV_RANGE_PREDICTION') {
      popupTitle = 'DATA_SCIENCE.EV_RANGE_PREDECTION.EDIT_MSG_TITLE';
      popupDescription = 'DATA_SCIENCE.EV_RANGE_PREDECTION.EDIT_CONFIRM_MSG';
    } else {
      popupTitle = 'DATA_SCIENCE.LI_ION_BATTERY.EDIT_MSG_TITLE';
      popupDescription = 'DATA_SCIENCE.LI_ION_BATTERY.EDIT_CONFIRM_MSG';
    }

    const restoreConfirmPopup = this.dialog.open(PopupComponent, {
      data: {
        title: popupTitle,
        description: popupDescription,
        confirmationMsg: 'COMMON.CONFIRM_MSG',
        confirmButtonText: 'COMMON.YES',  
        type: TOASTER_TYPES.CONFIRMATION
      }
    });

    restoreConfirmPopup.afterClosed().subscribe(result => {
      if (result?.data === "success") {
        this.batteryRangeControllerService.updateDataSetUsingPATCH(this.dataSet.id, data).subscribe((res: any) => {
          if (this.selectedAlgorithm === 'EV_RANGE_PREDICTION') {
            //navigate to data management tab of ev range
            this.router.navigateByUrl(`/screens/data-science/battery-range-prediction`);
          } else {
            this.router.navigateByUrl(`/screens/data-science/li-ion-battery`);
          }
          const updated_success = this.translateService.instant(this.SUCCESS);
          const updated_changes_updated_success = this.translateService.instant(this.CHANGES_UPDATED_SUCCESS);
          this.intercom.showToaster(updated_success, updated_changes_updated_success + formValues.dataSetTitle + '!', TOASTER_TYPES.SUCCESS);
        }
        );
      }
    });
  }

  callUploadApi() {
    let dataBody = {
      vin: this.dataUploadForm.value.vin
    }
    let urlList = [];
    for (let i = 0; i < this.totalFiles; i++) {
      this.batteryRangeControllerService.getUploadURLUsingPOST(this.selectedDataSetId, this.dataUploadForm.value.algorithm, dataBody).subscribe((res: any) => {
        this.apiUrl = res.uploadUrl;
        urlList.push(this.apiUrl);
        if (i === this.totalFiles - 1) {
          this.uploadInProgress = true;
          this.apiUrlList = urlList;
        }
      })
    }
  }




  setDataMapping(dataSetId) {
    const mappingBody = DataMappingJson;
    return this.batteryRangeControllerService.mapDatasetUsingPOST(dataSetId);
  }


  initForm() {
    let title = null;
    if (this.dataSet) {
      title = this.dataSet.title;
    }
    this.dataUploadForm = new UntypedFormGroup({
      algorithm: new UntypedFormControl(this.selectedAlgorithm, [Validators.required]),
      dataSetTitle: new UntypedFormControl(title, [Validators.required, Validators.maxLength(99)]),
      vin: new UntypedFormControl({value: this.vin, disabled: this.editMode}, [Validators.required, Validators.maxLength(17), Validators.minLength(3),
      Validators.pattern(/^[A-Za-z0-9_-]+$/)])
    });
  }

  dataUpload() {
  }




  onFileInputChange(event) {
    const files = event.target.files;
    this.selectedFiles = [];

    for (let i = 0; i < files.length; i++) {
      this.selectedFiles.push(files[i]);
    }
  }

  fileSubmittedSuccessfully(event) {
    const updated_success = this.translateService.instant(this.SUCCESS);
    const updated_dataset_uploaded_success = this.translateService.instant(this.DATASET_UPLOADED_SUCCESS);

    this.intercom.showToaster(updated_success, updated_dataset_uploaded_success, TOASTER_TYPES.SUCCESS);
    this.fileUploadCount++;
    if (this.fileUploadCount === this.totalFiles) {
      this.processFiles();
      this.uploadInProgress = false;

      if (this.selectedAlgorithm === 'EV_RANGE_PREDICTION') {
        //navigate to data management tab of ev range
        this.router.navigateByUrl(`/screens/data-science/battery-range-prediction`);
      } else {
        this.router.navigateByUrl(`/screens/data-science/li-ion-battery`);
      }
    }

  }

  fileSubmittedFailed(event) {

    this.fileUploadCount++;
    if (this.fileUploadCount === this.totalFiles) {
      if (this.selectedAlgorithm === 'EV_RANGE_PREDICTION') {
        //navigate to data management tab of ev range
        this.router.navigateByUrl(`/screens/data-science/battery-range-prediction`);
      } else {
        this.router.navigateByUrl(`/screens/data-science/li-ion-battery`);
      }
    }
    this.uploadInProgress = false;
    // this.errorHandlingService.errorHandling(event.error.status);

  }

  filesChanged(event) {
    this.totalFiles = event.noOfFiles;
    this.extensions = event.fileExtensions;
  }


  processFiles() {
    this.batteryRangeControllerService.processFileUsingPOST(this.selectedDataSetId, this.selectedAlgorithm).subscribe((response) => {
    });
  }












  // @HostListener allows us to also guard against browser refresh, close, etc.
  @HostListener('window:beforeunload')
  @HostListener('window:pagehide')
  canDeactivate(): Observable<boolean> | boolean {
    // returning true will navigate without confirmation
    // returning false will show a confirm dialog before navigating away
    if (this.uploadInProgress === true) {
      return false;
    } else {
      return true;
    }
  }

}
