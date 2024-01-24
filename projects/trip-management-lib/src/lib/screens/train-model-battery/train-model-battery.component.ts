import { Component, OnInit, ViewChild } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { IntercomService, PaginationComponent, TOASTER_TYPES } from 'common-lib';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { BatteryRangeControllerService } from 'api-lib';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { MatSnackBar } from '@angular/material/snack-bar';
import * as utils from './../../utility'


@Component({
  selector: 'lib-train-model-battery',
  templateUrl: './train-model-battery.component.html',
  styleUrls: ['./train-model-battery.component.scss']
})
export class TrainModelBatteryComponent implements OnInit {

  dataSetList: any = [];
  train = true;
  datasetId: any;
  selectedBatteryTitle: any;
  checked: boolean;
  cycles: any[];
  trainingData: any[] = [];
  allData: any[] = [];
  testData: any[] = [];
  trainCheckbox = {};
  allCheckbox = {};
  testCheckbox = {};
  trainModel = true;
  dRef: any = null;
  mainContentOptions = {
    tabs: ['Train Model', 'Status']
  };
  activeSlide = 'Train Model'
  selectedAlgorithm: any = 'LI_ION_BATTERY';
  @ViewChild('selectedBattery') selectedBattery: any;


  modelList = false;
  ColumnMode = ColumnMode;

  rows = [];
  totalRowCount: number;
  modelAccuracy: any;

  CURR_PAGE: 1;
  PAGES = 0;
  pageSizeOptions = [];
  selectedPageSize = 5;
  paginatedRows: any[] = [];
  @ViewChild('ndgFPg') elPagination: any


  constructor(private http: HttpClient,
    private router: Router,
    private intercom: IntercomService,
    public dialog: MatDialog,
    private batteryRangeControllerService: BatteryRangeControllerService,
    private snackBar: MatSnackBar) { }

  ngOnInit() {
    this.modelList = false;
    this.getDataSets();
  }

  afterTabSelected(event) {
    if (this.activeSlide != event) {
      this.activeSlide = event;
      if (this.activeSlide == 'Train Model') {
        if(this.modelList){
          this.getModelsList();
        }else{
          this.fetchAnalysisIds();
        }
      }
    }

  }

  getDataSets(algorithmId?) {

    this.batteryRangeControllerService.getAllDataSetsUsingGET(this.selectedAlgorithm).subscribe((response: any) => {
      if (response.content.length > 0) {
        response.content.sort((a, b) => {
          return b.dateCreated > a.dateCreated ? 1 : -1;
        });
      }
      this.dataSetList = response.content;

      const cachedSelectedDataset = localStorage.getItem('selectedDataset_training');
      if (cachedSelectedDataset) {
        this.datasetId = cachedSelectedDataset;
        const obj = this.dataSetList.find((ele: any) => ele.dataSetId === this.datasetId)
        this.selectedBatteryTitle = obj.title
        this.selectedBattery.setValue(this.selectedBatteryTitle);
        this.fetchAnalysisIds();
      }

    });

  }


  onDatasetChange(event) {
    this.datasetId = event.dataSetId;
    this.selectedBatteryTitle = event.title
    localStorage.setItem('selectedDataset_training', this.datasetId);
    if (!this.modelList) {
      this.fetchAnalysisIds();
    } else {
      this.getModelsList();
    }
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

    const trainingDataRequest = {
      trainingData: this.trainingData,
      testData: this.testData
    };
    this.batteryRangeControllerService.createTrainingDataSetUsingPOST(this.datasetId, this.selectedAlgorithm, trainingDataRequest)
      .subscribe((response) => {

        let successMessage = 'Success';
        let desc = 'Model is successfully submitted and model training initiated. It may take a while..'
        this.intercom.showToaster(successMessage, desc, TOASTER_TYPES.SUCCESS);
        this.navigateToModelList();

      }, error => {
        if (error.error && error.error.message) {
          this.intercom.showToaster('Error', error.error.message, TOASTER_TYPES.ERROR);
        }

      });
  }

  reset() {
    this.allData.push.apply(this.allData, this.testData);
    this.testData = [];
    this.allData.push.apply(this.allData, this.trainingData);
    this.trainingData = [];
  }

  navigateToModelList() {
    this.modelList = true;
    this.getModelsList()
  }

  navigateToModelTrainTab() {
    this.fetchAnalysisIds();
    this.modelList = false;
  }

  navigateToTrainingResults(row) {
    this.router.navigate(['/screens/trip-mgmt/model-training-results'],
      { queryParams: { selectedAlgorithm: this.selectedAlgorithm, dataSetId: this.datasetId, selectedBatteryTitle: this.selectedBatteryTitle, modelId: row.modelId } });
  }

  getModelsList() {

    this.rows = [];
    this.paginatedRows = [];
    this.totalRowCount = this.rows.length;


    this.batteryRangeControllerService.getModelsByAlgorithmIdAndDatSetIdUsingGET(this.datasetId, this.selectedAlgorithm).subscribe((response) => {
      let modelsList = response.content[0].modelAccuracy
      this.modelAccuracy = JSON.parse(modelsList)
      this.rows = response.content;
      this.rows = [...this.rows];
      this.totalRowCount = this.rows.length;
      const parsedObjects = this.rows.map(str => { return { name: JSON.parse(str.modelAccuracy), name1: JSON.parse(str.modelAccuracy), modelId: str.modelId, dateCreated: str.dateCreated }; });
      this.rows = parsedObjects
      this.paginatedRows = PaginationComponent.processPages(this.rows, this.PAGES, this.selectedPageSize)
      this.PAGES = this.paginatedRows.length;
      this.CURR_PAGE = 1;

      window.dispatchEvent(new Event('resize'));
    });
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
