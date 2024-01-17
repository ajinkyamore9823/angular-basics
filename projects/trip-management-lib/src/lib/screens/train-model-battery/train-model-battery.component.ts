import { Component, OnInit, ViewChild } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { PaginationComponent, PopupComponent, SnackBarService } from 'common-lib';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { BatteryRangeControllerService } from 'api-lib';
import { ColumnMode } from '@swimlane/ngx-datatable';


@Component({
  selector: 'lib-train-model-battery',
  templateUrl: './train-model-battery.component.html',
  styleUrls: ['./train-model-battery.component.scss']
})
export class TrainModelBatteryComponent implements OnInit {

  dataSetList: any = [];
  train = true;
  datasetId: any;
  disableDataset = true;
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
    tabs: ['Train Model']
  };
  selectedAlgorithm: any = 'LI_ION_BATTERY';


  modelList = false;
  ColumnMode = ColumnMode;

  rows = [];
  totalRowCount: number;
  modelaccuracy: any;

  CURR_PAGE: 1;
  PAGES = 0;
  pageSizeOptions = [];
  selectedPageSize = 5;
  paginatedRows: any[] = [];
  @ViewChild('ndgFPg') elPagination: any


  constructor(private http: HttpClient,
    private router: Router,
    private snackBarService: SnackBarService,
    public dialog: MatDialog,
    private batteryRangeControllerService: BatteryRangeControllerService) { }

  ngOnInit() {
    this.modelList = false;
    // const cachedSelectedAlgorithm = localStorage.getItem('selectedAlgorithm');
    const cachedSelectedDataset = localStorage.getItem('selectedDataset_training');
    this.getDataSets();
    this.disableDataset = false;

    if (cachedSelectedDataset) {
      this.datasetId = cachedSelectedDataset;
      this.fetchAnalysisIds();
    }
  }

  getDataSets(algorithmId?) {

    this.batteryRangeControllerService.getAllDataSetsUsingGET(this.selectedAlgorithm).subscribe((response: any) => {
      console.log('data sets for EV Range', response);
      if (response.content.length > 0) {
        response.content.sort((a, b) => {
          return b.dateCreated > a.dateCreated ? 1 : -1;
        });
      }
      this.dataSetList = response.content;

    });

  }
  // onAlgorithmChange(event) {
  //   this.disableDataset = false;
  //   this.algorithmId = event.value;
  //   this.resetColumns();
  //   this.getDataSets();
  //   localStorage.setItem('selectedAlgorithm', this.algorithmId);

  // }

  onDatasetChange(event) {
    console.log(event);
    this.datasetId = event.dataSetId;
    this.resetColumns();
    localStorage.setItem('selectedDataset_training', this.datasetId);
    this.fetchAnalysisIds();
  }

  resetColumns() {
    this.trainingData = [];
    this.testData = [];
    this.allData = [];
  }

  fetchAnalysisIds() {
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
      console.log('this cycles', this.cycles);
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
    console.log('testCheckBox', this.testCheckbox);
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
    // if (!this.algorithmId) {
    //   this.snackBarService.openSnackBar('Select Algorithm', 'error');
    //   return;
    // } else
    if (!this.datasetId) {
      this.snackBarService.openSnackBar('Select DataSet', 'error');
      return;
    } else if (!this.trainingData || (this.trainingData && this.trainingData.length === 0)) {
      this.snackBarService.openSnackBar('Push atleast one data cycle to Training Data Set', 'error');
      return;
    } else if (!this.testData || (this.testData && this.testData.length === 0)) {
      this.snackBarService.openSnackBar('Push atleast one data cycle to Test Data Set', 'error');
      return;
    }

    const trainingDataRequest = {
      trainingData: this.trainingData,
      testData: this.testData
    };
    // this.dataSetService.createTrainingDataSetUsingPOST(this.algorithmId, this.datasetId, trainingDataRequest)
    //   .subscribe((response) => {
    //     console.log('response', response);
    //     const dConfig = new MatDialogConfig();
    //     dConfig.data = {
    //       isDeleted: true,
    //       successMessage: 'Model is successfully submitted. It may take some time to process.',
    //       isAdded: true,
    //     };
    //     this.dRef = this.dialog.open(PopupComponent, dConfig);

    //     // this.snackBarService.openSnackBar('Model Training Initiated. It may take a while..', 'success');
    //     this.navigateToModelList();
    //   }, error => {
    //     if (error.error && error.error.message) {
    //       this.snackBarService.openSnackBar(error.error.message, 'error');
    //     }
    //   });
  }

  reset() {
    this.allData.push.apply(this.allData, this.testData);
    this.testData = [];
    this.allData.push.apply(this.allData, this.trainingData);
    this.trainingData = [];
    console.log(this.testData.length);
  }

  navigateToModelList() {
    this.modelList = true;
    this.getModelsList()
    // this.router.navigate(['screens/model-training/list']);
  }

  navigateToModelTrainTab() {
    this.modelList = false;
  }

  navigateToTrainingResults(row) {
    this.router.navigateByUrl('/screens/trip-mgmt/model-training-results')
  }

  getModelsList() {

    this.rows = [];
    this.paginatedRows = [];
    // this.rows1 = [];


    this.batteryRangeControllerService.getModelsByAlgorithmIdAndDatSetIdUsingGET(this.datasetId, this.selectedAlgorithm).subscribe((response) => {
      let modelsList = response.content[0].modelAccuracy
      this.modelaccuracy = JSON.parse(modelsList)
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
}
