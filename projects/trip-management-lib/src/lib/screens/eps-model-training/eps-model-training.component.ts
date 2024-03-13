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

@Component({
  selector: 'lib-eps-model-training',
  templateUrl: './eps-model-training.component.html',
  styleUrls: ['./eps-model-training.component.scss']
})
export class EpsModelTrainingComponent implements OnInit {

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

  CURR_PAGE: 1;
  PAGES = 0;
  pageSizeOptions = [];
  selectedPageSize = 5;
  paginatedRows: any[] = [];
  @ViewChild('ndgFPg') elPagination: any

  submitButtonSubscription: Subscription;
  resetButtonSubscription: Subscription;



  constructor(private http: HttpClient,
    private intercom: IntercomService,
    public dialog: MatDialog,
    private batteryRangeControllerService: BatteryRangeControllerService,
    private snackBar: MatSnackBar,
    private dataTransferService: DataTransferService,
    private epsDataService: EpsDataService) { }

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
    
    if (this.selectedBatteryTitle && this.selectedBattery) {
      this.selectedBattery.setValue(this.selectedBatteryTitle);
    }

    if (this.datasetId) {
      this.fetchAnalysisIds();
    }
  }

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
      this.allData = response
    });
  }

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

  // when user click on submit button
  submit() {

    if (!this.datasetId) {

      this.snackBar.open('Please select DataSet', '', {
        duration: 3000,
        verticalPosition: 'bottom',
        horizontalPosition: 'right',
        panelClass: 'snackbar-error'
      });
      return;

    } else if (!this.trainingData || (this.trainingData && this.trainingData.length === 0)) {
      this.snackBar.open('Push atleast one data cycle to Training Data Set', '', {
        duration: 3000,
        verticalPosition: 'bottom',
        horizontalPosition: 'right',
        panelClass: 'snackbar-error'
      });
      return;

    } else if (!this.testData || (this.testData && this.testData.length === 0)) {
      this.snackBar.open('Push atleast one data cycle to Test Data Set', '', {
        duration: 3000,
        verticalPosition: 'bottom',
        horizontalPosition: 'right',
        panelClass: 'snackbar-error'
      });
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
        // submit data for training data
        if (this.trainingData.length > 0 && this.testData.length > 0) {
          this.epsDataService.submitTrainingData(this.trainingData, this.datasetId).subscribe(response => {
            let successMessage = 'Success';
            let desc = 'Model is successfully submitted and model training initiated. It may take a while..'
            this.intercom.showToaster(successMessage, desc, TOASTER_TYPES.SUCCESS);
          }, error => {
            if (error.status === 400 && error.error.title === 'ALREADY_IN_PROGRESS') {
              let title = "Already In Progress"
              let desc = 'Model training is already in progress for the same dataset.';
              this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
            } else if (error.error && error.error.message) {
              this.intercom.showToaster('Error', error.error.message, TOASTER_TYPES.ERROR);
            }
          });
          this.intercom.showToaster('Please wait', `Uploading new data !`, TOASTER_TYPES.LOADING, 20);
          this.epsDataService.submitTestData(this.trainingData, this.datasetId).subscribe(response => {
            let successMessage = 'Success';
            let desc = 'Model is successfully submitted and model training initiated. It may take a while..'
            this.intercom.showToaster(successMessage, desc, TOASTER_TYPES.SUCCESS);
          }, error => {
            if (error.status === 400 && error.error.title === 'ALREADY_IN_PROGRESS') {
              let title = "Already In Progress"
              let desc = 'Model training is already in progress for the same dataset.';
              this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
            } else if (error.error && error.error.message) {
              this.intercom.showToaster('Error', error.error.message, TOASTER_TYPES.ERROR);
            }
          });
        }
      }
      else {
      }
    });

  }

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

}
