import { Component, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { IntercomService, PaginationComponent, TOASTER_TYPES } from 'common-lib';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { BatteryRangeControllerService } from 'api-lib';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { MatSnackBar } from '@angular/material/snack-bar';
import * as utils from './../../utility'
import { DataTransferService } from '../../service/data-transfer.service';
import { Subscription } from 'rxjs';
import { TranslateService } from '@ngx-translate/core';


@Component({
  selector: 'lib-train-model-battery',
  templateUrl: './train-model-battery.component.html',
  styleUrls: ['./train-model-battery.component.scss']
})
export class TrainModelBatteryComponent implements OnInit,OnChanges,OnDestroy {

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

  CURR_PAGE: 1;
  PAGES = 0;
  pageSizeOptions = [];
  selectedPageSize = 5;
  paginatedRows: any[] = [];
  @ViewChild('ndgFPg') elPagination: any

  submitButtonSubscription:Subscription;
  resetButtonSubscription:Subscription;


/*
    // jscpd:ignore-start
  */
  constructor(private http: HttpClient,
    private intercom: IntercomService,
    public dialog: MatDialog,
    private batteryRangeControllerService: BatteryRangeControllerService,
    private snackBar: MatSnackBar,
    private dataTransferService : DataTransferService,
    private translateService: TranslateService) { }

  ngOnDestroy(): void {
    this.submitButtonSubscription.unsubscribe();
    this.resetButtonSubscription.unsubscribe();
  }

  ngOnInit() {
    
    this.submitButtonSubscription = this.dataTransferService.onSubmitClick.subscribe((value) => {
      if(value){
        this.submit();
      }
    })

    this.resetButtonSubscription = this.dataTransferService.onResetClick.subscribe((value) => {
      if(value){
        this.reset();
      }
    })
  }

  ngOnChanges(changes: SimpleChanges): void {

    if(this.selectedBatteryTitle && this.selectedBattery){
      this.selectedBattery.setValue(this.selectedBatteryTitle);
    }
    
    if(this.datasetId){
      this.fetchAnalysisIds();
    } 
  }
/*
    // jscpd:ignore-end
  */
  

  


  onDatasetChange(event) {
    this.datasetId = event.dataSetId;
    this.selectedBatteryTitle = event.title
    localStorage.setItem('selectedDataset_training', this.datasetId);
    this.datasetChange.emit({datasetId:this.datasetId , selectedBatteryTitle:this.selectedBatteryTitle})
      this.fetchAnalysisIds();
    
  }

  resetColumns() {
    this.trainingData = [];
    this.testData = [];
    this.allData = [];
  }

  fetchAnalysisIds() {
    this.resetColumns();
    this.batteryRangeControllerService.getMetaExploratoryAnalysisForAlgorithmIdUsingGET(this.selectedAlgorithm).subscribe(response => {
      const resp: any = response;
      const analysisIdOne = resp.content[0].id;
      const titleOne = resp.content[0].title;
      this.fetchJsonUrl(this.selectedAlgorithm, this.datasetId, analysisIdOne, titleOne);
    });

  }

  fetchJsonUrl(algorithmId: any, datasetId: string, analysisId: string, title: string) {
    this.batteryRangeControllerService.getMetaExploratoryAnalysisUsingGET(datasetId, analysisId, algorithmId)
      .subscribe(response => {
        this.fetchJsonData(response.url, title);
      });
  }

  fetchJsonData(url: string, title: string) {
    this.getJsonData(url).subscribe(response => {
      const s1 = response;
      this.cycles = [];
      this.allData = [];
      for (const k in s1) {
        if (k) {
          this.cycles.push(k);
          this.allData.push(k);
        }

      }
    });
  }

  getJsonData(url: string) {
    return this.http.get(url);
  }

  /*
    // jscpd:ignore-start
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
    // jscpd:ignore-end
  */

  submit() {
    const updated_success = this.translateService.instant(this.SUCCESS);
    const updated_model_submit_success = this.translateService.instant(this.MODEL_SUBMIT_SUCCESS);
    const updated_in_progress = this.translateService.instant(this.IN_PROGRESS);
    const updated_in_progress_desc = this.translateService.instant(this.IN_PROGRESS_DESC);
    const updated_error = this.translateService.instant(this.ERROR);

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

    const trainingDataRequest = {
      trainingData: this.trainingData,
      testData: this.testData
    };
    this.batteryRangeControllerService.createTrainingDataSetUsingPOST(this.datasetId, this.selectedAlgorithm, trainingDataRequest)
      .subscribe((response) => {

        this.intercom.showToaster(updated_success, updated_model_submit_success, TOASTER_TYPES.SUCCESS);

      }, error => {
        if (error.status === 400 && error.error.title === 'ALREADY_IN_PROGRESS') {
          this.intercom.showToaster(updated_in_progress, updated_in_progress_desc, TOASTER_TYPES.ERROR);
        } else if (error.error && error.error.message) {
          this.intercom.showToaster(updated_error, error.error.message, TOASTER_TYPES.ERROR);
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

  onBatteryChange(event){
    this.datasetId = event.dataSetId;
    this.selectedBatteryTitle = event.title;
  }

  sort(event) {
    let sortArr = [...this.rows];
    if(event.sorts[0].dir == 'asc'){
      utils.sortAscTable(sortArr, event.sorts[0].prop)
    }else{
      utils.sortDescTable(sortArr, event.sorts[0].prop)
    }
    this.paginatedRows = PaginationComponent.processPages(sortArr, this.PAGES, this.selectedPageSize)
    this.PAGES = this.paginatedRows.length;
    this.CURR_PAGE = 1;    
  }
}
