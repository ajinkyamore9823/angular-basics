/*
    // jscpd:ignore-start
  */
import { Component, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { IntercomService, PaginationComponent, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { BatteryRangeControllerService } from 'api-lib';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { MatSnackBar } from '@angular/material/snack-bar';
import * as utils from './../../utility'
import { DataTransferService } from '../../service/data-transfer.service';
import { Subscription } from 'rxjs';
import { EpsDataService } from '../../service/eps-data.service';
import { TranslateService } from '@ngx-translate/core';
/*
    // jscpd:ignore-end
  */
@Component({
  selector: 'lib-eps-model-training',
  templateUrl: './eps-model-training.component.html',
  styleUrls: ['./eps-model-training.component.scss']
})
/*
    // jscpd:ignore-start
  */
export class EpsModelTrainingComponent implements OnInit {

  PLEASE_WAIT = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.PLEASE_WAIT';
  UPLOADING_NEW_DATA = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.UPLOADING_NEW_DATA';
  SUCCESS = 'DATA_SCIENCE.LI_ION_BATTERY.SUCCESS';
  MODEL_SUBMIT_SUCCESS = 'DATA_SCIENCE.LI_ION_BATTERY.MODEL_SUBMIT_SUCCESS';
  IN_PROGRESS = 'DATA_SCIENCE.LI_ION_BATTERY.IN_PROGRESS';
  IN_PROGRESS_DESC = 'DATA_SCIENCE.LI_ION_BATTERY.IN_PROGRESS_DESC';
  ERROR = 'DATA_SCIENCE.LI_ION_BATTERY.ERROR';


  @Input() dataSetList: any = [];
  @Input() datasetId: any;
  @Input() selectedBatteryTitle: any;
  @Input() selectedAlgorithm: any = 'LI_ION_BATTERY';
  @Output() datasetChange: EventEmitter<any> = new EventEmitter<any>();

  checked: boolean;
  cycles: any[];
  trainingData: any[] = [];
  allData: any[] = [];
  testData: any[] = [];
  trainCheckbox = {};
  allCheckbox = {};
  testCheckbox = {};
  

  @ViewChild('selectedBattery') selectedBattery: any;


  ColumnMode = ColumnMode;

  rows = [];
  totalRowCount: number;

  CURR_PAGE:number = 1;
  PAGES = 0;
  pageSizeOptions = [];
  selectedPageSize = 5;
  paginatedRows: any[] = [];
  @ViewChild('ndgFPg') elPagination: any

  submitButtonSubscription: Subscription;
  resetButtonSubscription: Subscription;


/*
    // jscpd:ignore-end
  */
  constructor(private http: HttpClient,
    private intercom: IntercomService,
    public dialog: MatDialog,
    private snackBar: MatSnackBar,
    private dataTransferService: DataTransferService,
    private epsDataService: EpsDataService,
    private translateService: TranslateService) { }

  ngOnDestroy(): void {
    this.submitButtonSubscription.unsubscribe();
    this.resetButtonSubscription.unsubscribe();
  }

  ngOnInit() {

    this.submitButtonSubscription = this.dataTransferService.onSubmitClick.subscribe((value) => {
      if (value) {
        this.submit();
      }
    })

    this.resetButtonSubscription = this.dataTransferService.onResetClick.subscribe((value) => {
      if (value) {
        this.reset();
      }
    })
  }

  ngOnChanges(changes: SimpleChanges): void {

    if (this.datasetId) {
      this.fetchAnalysisIds();
    }
  }

  /*
    // jscpd:ignore-start
*/
  onDatasetChange(event) {
    this.datasetId = event.dataSetId;
    this.selectedBatteryTitle = event.title
    localStorage.setItem('selectedDataset_training_eps', this.datasetId);
    this.datasetChange.emit({ datasetId: this.datasetId, selectedBatteryTitle: this.selectedBatteryTitle })
    this.fetchAnalysisIds();

  }

  resetColumns() {
    this.trainingData = [];
    this.testData = [];
    this.allData = [];
  }

  // fetch all analysis ids
  fetchAnalysisIds() {
    this.resetColumns();
    this.epsDataService.getAllFileDetails(this.datasetId).subscribe(response => {
      this.allData = Object.keys(response);
      if (this.selectedBatteryTitle || this.datasetId) {
        this.selectedBattery.setValue(this.datasetId);
      }
    }, error => {
      console.error("error");
    });
  }
   /*
    // jscpd:ignore-end
*/

  pushToAllDataFromTestData() {    
    for (const key in this.testCheckbox) {
      if (this.testCheckbox[key] === true) {
        this.allData.push(key);
        const index = this.testData.indexOf(key);
        this.testData.splice(index, 1);
      }
    }
    this.testCheckbox = {};
  }

  pushToAllDataFromTrainData() {
    for (const key in this.trainCheckbox) {
      if (this.trainCheckbox[key] === true) {
        this.allData.push(key);
        const index = this.trainingData.indexOf(key);
        this.trainingData.splice(index, 1);
      }
    }
    this.trainCheckbox = {};
  }

  pushToTestData() {
    for (const key in this.allCheckbox) {
      if (this.allCheckbox[key] === true) {
        this.testData.push(key);
        const index = this.allData.indexOf(key);
        this.allData.splice(index, 1);
      }
    }
    this.allCheckbox = {};
  }

  pushToTrainData() {
    for (const key in this.allCheckbox) {
      if (this.allCheckbox[key] === true) {
        this.trainingData.push(key);
        const index = this.allData.indexOf(key);
        this.allData.splice(index, 1);
      }
    }
    this.allCheckbox = {};
  }

   /*
    // jscpd:ignore-start
  */
  // when user click on submit button
  submit() {

    const updated_please_wait = this.translateService.instant (this.PLEASE_WAIT);
    const updated_uploading_new_data = this.translateService.instant (this.UPLOADING_NEW_DATA);
    const updated_success = this.translateService.instant (this.SUCCESS);
    const updated_model_submit_success = this.translateService.instant (this.MODEL_SUBMIT_SUCCESS);
    const updated_in_progress = this.translateService.instant (this.IN_PROGRESS);
    const updated_in_progress_desc = this.translateService.instant (this. IN_PROGRESS_DESC);
    const updated_error = this.translateService.instant (this. ERROR);

    if (!this.datasetId) {
      const errorStr = this.translateService.instant('COMMON.PLEASE_SELECT_DATASET')
      this.snackBar.open(errorStr, '', {
        duration: 3000,
        verticalPosition: 'bottom',
        horizontalPosition: 'right',
        panelClass: 'snackbar-error'
      });
      return;

    } else if (!this.trainingData || (this.trainingData && this.trainingData.length === 0)) {
      const errorStr = this.translateService.instant('COMMON.TRAINING_DATASET_VALIDATION')
      this.snackBar.open(errorStr, '', {
        duration: 3000,
        verticalPosition: 'bottom',
        horizontalPosition: 'right',
        panelClass: 'snackbar-error'
      });
      return;

    } else if (!this.testData || (this.testData && this.testData.length === 0)) {
      const errorStr = this.translateService.instant('COMMON.TESTING_DATASET_VALIDATION')
      this.snackBar.open(errorStr, '', {
        duration: 3000,
        verticalPosition: 'bottom',
        horizontalPosition: 'right',
        panelClass: 'snackbar-error'
      });
      return;

    }

    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "DATA_SCIENCE.ELECTRIC_POWER_STEERING.CONFIRM_UPLOAD_DATA",
        description: 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.CONFIRM_UPLOAD_DATA_DESC',
        showLoading: false,
        showCompleted: false,
        showConfirm: true,
        type:TOASTER_TYPES.CONFIRMATION
      },
      disableClose: false
    });

    successPopup.afterClosed().subscribe((d) => {
      if (d?.data === "success") {
        // submit data for training data
        if (this.trainingData.length > 0 && this.testData.length > 0) {
          this.intercom.showToaster(updated_please_wait, updated_uploading_new_data, TOASTER_TYPES.LOADING, 20);
          this.epsDataService.submitModelTrainingData(this.datasetId, this.trainingData, this.testData).subscribe(response => {
            this.intercom.showToaster(updated_success, updated_model_submit_success, TOASTER_TYPES.SUCCESS);
          }, error => {
            if (error.status === 400 && error.error.title === 'ALREADY_IN_PROGRESS') {
              this.intercom.showToaster(updated_in_progress, updated_in_progress_desc, TOASTER_TYPES.ERROR);
            } else if (error.error && error.error.message) {
              this.intercom.showToaster(updated_error, error.error.message, TOASTER_TYPES.ERROR);
            }
          });
        }
      }
      else {
      }
    });

  }
   /*
    // jscpd:ignore-end
*/

/*
    // jscpd:ignore-start
*/
  reset() {
    this.allData.push.apply(this.allData, this.testData);
    this.testData = [];
    this.allData.push.apply(this.allData, this.trainingData);
    this.trainingData = [];
  }


  afterPageSelected(page) {
    this.CURR_PAGE = page;
  }

  onBatteryChange(event) {
    this.datasetId = event.dataSetId;
    this.selectedBatteryTitle = event.title;
  }

  sort(event) {
    let sortArr = [...this.rows];
    if (event.sorts[0].dir == 'asc') {
      utils.sortAscTable(sortArr, event.sorts[0].prop)
    } else {
      utils.sortDescTable(sortArr, event.sorts[0].prop)
    }
    this.paginatedRows = PaginationComponent.processPages(sortArr, this.PAGES, this.selectedPageSize)
    this.PAGES = this.paginatedRows.length;
    this.CURR_PAGE = 1;
  }
  /*
    // jscpd:ignore-end
*/

}
