import { Component, HostListener, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { BatteryRangeControllerService } from 'api-lib';
import { IntercomService, FileType, SnackBarService, TOASTER_TYPES } from 'common-lib';
import { Observable } from 'rxjs';
import { DataMappingJson } from './dataMappingJson';
import { title } from 'process';

@Component({
  selector: 'lib-add-data-sets',
  templateUrl: './add-data-sets.component.html',
  styleUrls: ['./add-data-sets.component.scss']
})
export class AddDataSetsComponent implements OnInit {
  @ViewChild('upload', { static: false }) upload: ElementRef<HTMLElement>;
  activeSlide = 'Add Data';
  mainContentOptions = {
    tabs: ['Add Data']
  };
  dataUploadForm: FormGroup;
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

  selectedFiles = [];

  constructor(
    private intercom: IntercomService,
    private batteryRangeControllerService: BatteryRangeControllerService,
    private router: Router,
    public dialog: MatDialog,
    private snackBarService: SnackBarService,
    private route: ActivatedRoute) { }

  ngOnInit() {
    this.intercom.setSelectedModule("trip-mgmt")
    this.route.queryParams.subscribe((params) => {
      console.log('params', params);
      // this.algorithmsList = JSON.parse(params.algorithms);
      this.selectedAlgorithm = params.selectedAlgorithm;
      if (params.dataSet) {
        this.dataSet = JSON.parse(params.dataSet);
        this.editMode = true;
        this.selectedDataSetId = this.dataSet.id;
        this.vin = params.vin;

        this.mainContentOptions = {
          tabs: ['Edit Data']
        };
      }
    });

    this.initForm();

  }

  afterTabSelected(label) {
    this.activeSlide = label;
  }

  onCancelClick() {
    this.router.navigateByUrl('/screens/trip-mgmt/data-sets-list');
  }
  submitCall() {
    console.log('form submitted', this.dataUploadForm.value);
    if (this.dataUploadForm.invalid) {
      this.snackBarService.openSnackBar('Form fields are not valid', 'error');
    } else {
      const formValues = this.dataUploadForm.value;

      const dataSetRequest = { title: formValues.dataSetTitle, vin: formValues.vin };
      this.selectedAlgorithm = formValues.algorithm;
      if (this.editMode) {
        // this.getUrl(formValues.algorithm, this.dataSet.id, formValues.vin);
        this.updateForm();
        // this.getUrl(formValues.algorithm, this.dataSet.id, formValues.vin);
        let successMessage = 'The changes updated successfully for ' + formValues.dataSetTitle + '!';
        this.intercom.showToaster('Success', successMessage, TOASTER_TYPES.SUCCESS);
      } else {
        this.batteryRangeControllerService.createDataSetEntryUsingPOST(dataSetRequest, formValues.algorithm).subscribe((response: any) => {
          console.log('response', response);
          this.selectedDataSetId = response.id;
          this.setDataMapping(response.id).subscribe((mappingResponse) => {
            console.log('mapping response', mappingResponse);
            // this.getUrl(formValues.algorithm, this.selectedDataSetId, formValues.vin);
            this.callUploadApi()
          });
        },
          (error) => {
            // console.log('error', error);
          });
        this.intercom.showToaster('Please wait', `Uploading new dataset !`, TOASTER_TYPES.LOADING, 20);
        let successMessage = 'Dataset uploaded successfully !';
        this.intercom.showToaster('Success', successMessage, TOASTER_TYPES.SUCCESS);
      }
    }
  }

  updateForm(){
    const formValues = this.dataUploadForm.value;
    let data = {
      id:this.dataSet.id,
      title:formValues.dataSetTitle,
      vin:formValues.vin
    }
      this.batteryRangeControllerService.updateDataSetUsingPATCH(this.dataSet.id,data).subscribe((res:any) => {
        console.log(res);
        this.router.navigate(['/screens/trip-mgmt/data-sets-list']);
      })
  }

  callUploadApi() {
    let dataBody = {
      vin: this.dataUploadForm.value.vin
    }
    let urlList = [];
    // this.apiUrlList = []
    for (let i = 0; i < this.totalFiles; i++) {
      this.batteryRangeControllerService.getUploadURLUsingPOST(this.selectedDataSetId, this.dataUploadForm.value.algorithm, dataBody).subscribe((res: any) => {
        console.log(res);
        this.apiUrl = res.uploadUrl;
        urlList.push(this.apiUrl);
        if (i === this.totalFiles - 1) {
          this.uploadInProgress = true;
          this.apiUrlList = urlList;
        }
      })
    }
  }


  getUrl(algorithmId, dataSetId, vinPm) {

    const vin = {
      vin: vinPm
    };
    const urlList = [];
    if (this.totalFiles === 0) {
      // const dConfig = new MatDialogConfig();
      // if (this.editMode) {
        const formValues = this.dataUploadForm.value;
        const dataSetRequest = { id: dataSetId, title: formValues.dataSetTitle, vin: formValues.vin };
        // console.log('tested', dataSetRequest );
        this.batteryRangeControllerService.updateDataSetUsingPATCH(dataSetId, dataSetRequest).subscribe((response: any) => {
        },
          (error) => {
            // console.log('error', error);
          });
      // } else {
        // dConfig.data = {
        //   isDeleted: true,
        //   successMessage: 'New data added successfully',
        //   isAdded: true,
        // };
      // }
      setTimeout(() => {
        this.router.navigate(['/screens/trip-mgmt/data-sets-list']);
      }, 500);

    }
    for (let i = 0; i < this.totalFiles; i++) {
      this.batteryRangeControllerService.getUploadURLUsingPOST(dataSetId, algorithmId, vin, this.extensions[i]).subscribe((response: any) => {
        console.log('get url', response);
        this.apiUrl = response.uploadUrl;
        urlList.push(this.apiUrl);
        if (i === this.totalFiles - 1) {
          this.uploadInProgress = true;
          this.apiUrlList = urlList;
        }
      });
    }
  }

  setDataMapping(dataSetId) {
    console.log('in set data mapping');
    const mappingBody = DataMappingJson;
    return this.batteryRangeControllerService.mapDatasetUsingPOST(dataSetId);
  }


  initForm() {
    let title = null;
    if (this.dataSet) {
      title = this.dataSet.title;
    }
    this.dataUploadForm = new FormGroup({
      algorithm: new FormControl(this.selectedAlgorithm, [Validators.required]),
      dataSetTitle: new FormControl(title, [Validators.required, Validators.maxLength(99)]),
      vin: new FormControl(this.vin, [Validators.required, Validators.maxLength(17), Validators.minLength(3),
      Validators.pattern(/^[A-Za-z0-9_-]+$/)])
    });
  }

  dataUpload() {
  }




  onFileInputChange(event) {
    console.log('selected files', event);
    const files = event.target.files;
    this.selectedFiles = [];

    for (let i = 0; i < files.length; i++) {
      this.selectedFiles.push(files[i]);
    }
  }

  fileSubmittedSuccessfully(event) {

    this.fileUploadCount++;
    if (this.fileUploadCount === this.totalFiles) {
      this.processFiles();
      this.uploadInProgress = false;
      this.router.navigate(['/screens/trip-mgmt/data-sets-list']);
    }

  }

  fileSubmittedFailed(event) {
    console.log(event);

    this.fileUploadCount++;
    if (this.fileUploadCount === this.totalFiles) {
      this.router.navigate(['/screens/trip-mgmt/data-sets-list']);
    }
    this.uploadInProgress = false;
    // this.errorHandlingService.errorHandling(event.error.status);

  }

  filesChanged(event) {
    this.totalFiles = event.noOfFiles;
    this.extensions = event.fileExtensions;
  }


  processFiles() {
    this.batteryRangeControllerService.createDataSetEntryUsingPOST
      (this.selectedAlgorithm, this.selectedDataSetId).subscribe((response) => {
        console.log('file processed', response);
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
