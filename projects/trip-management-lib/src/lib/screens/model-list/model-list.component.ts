import { Component, ElementRef, EventEmitter, HostListener, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { BatteryRangeControllerService } from 'api-lib';
import * as Highcharts from 'highcharts';
@Component({
  selector: 'lib-model-list',
  templateUrl: './model-list.component.html',
  styleUrls: ['./model-list.component.scss']
})
export class ModelListComponent implements OnInit, OnChanges {

  SOH_TEST_RESULT = 'DATA_SCIENCE.LI_ION_BATTERY.SOH_TEST_RESULT';
  CELL_CAPACITY_ESTIMATE = 'DATA_SCIENCE.LI_ION_BATTERY.CELL_CAPACITY_ESTIMATE';
  CELL_CAPACITY = 'DATA_SCIENCE.LI_ION_BATTERY.CELL_CAPACITY';
  CHANGE_CYCLE_NUMBER = 'DATA_SCIENCE.LI_ION_BATTERY.CHANGE_CYCLE_NUMBER';
  ACTUAL = 'DATA_SCIENCE.LI_ION_BATTERY.ACTUAL';
  PREDICTIONN = 'DATA_SCIENCE.LI_ION_BATTERY.PREDICTIONN';
  ACTUAL_CELL_CAPACITY = 'DATA_SCIENCE.LI_ION_BATTERY.ACTUAL_CELL_CAPACITY';
  PREDICTED_CELL_CAPACITY = 'DATA_SCIENCE.LI_ION_BATTERY.PREDICTED_CELL_CAPACITY';
  RUL_RESULT = 'DATA_SCIENCE.LI_ION_BATTERY.RUL_RESULT';
  CHARGE_ESTIMATION = 'DATA_SCIENCE.LI_ION_BATTERY.CHARGE_ESTIMATION';
  RUL = 'DATA_SCIENCE.LI_ION_BATTERY.RUL';
  CHARGE_CYCLE_NO = 'DATA_SCIENCE.LI_ION_BATTERY.CHARGE_CYCLE_NO';
  ACTUAL_RUL = 'DATA_SCIENCE.LI_ION_BATTERY.ACTUAL_RUL';
  PREDICTED_RUL = 'DATA_SCIENCE.LI_ION_BATTERY.PREDICTED_RUL';
  KEY_FACTORS_SOH = 'DATA_SCIENCE.LI_ION_BATTERY.KEY_FACTORS_SOH';
  FEATURE_RELEVANCE = 'DATA_SCIENCE.LI_ION_BATTERY.FEATURE_RELEVANCE';
  FEATURE = 'DATA_SCIENCE.LI_ION_BATTERY.FEATURE';
  FEATUREE = 'DATA_SCIENCE.LI_ION_BATTERY.FEATUREE';
  FEATURE_RELEVANCE_SCORE = 'DATA_SCIENCE.LI_ION_BATTERY.FEATURE_RELEVANCE_SCORE';
  KEY_FACTORS_RUL = 'DATA_SCIENCE.LI_ION_BATTERY.KEY_FACTORS_RUL';
  BASELINE = 'DATA_SCIENCE.LI_ION_BATTERY.BASELINE';
  CHARGE_CYCLE_NUMBER = 'DATA_SCIENCE.LI_ION_BATTERY.CHARGE_CYCLE_NUMBER';

  rows = [];
  @Input() selectedAlgorithm;
  @Input() dataSetList: any = [];
  @Input() datasetId: any;
  @Input() selectedBatteryTitle: any;
  @ViewChild('selectedBattery') selectedBattery: any;
  @Output() datasetChange: EventEmitter<any> = new EventEmitter<any>();
  selectedDate: any
  options: any;
  chartDataSOH: any
  selectedBatteryName: any;
  modelId: any;
  rulActualResult: any = []
  rulPredictedResult: any = []
  sohActualResult: any = []
  sohPredictedResult: any = []
  sohFeature: any = []
  sohScore: any = []
  rulFeature: any = []
  rulScore: any = []
  sohBaselineScore: any = []
  rulBaselineScore: any = []
  parameterImportance: any
  @ViewChild('graphDiv') graphDiv: ElementRef;
  @ViewChild('trainedModel') trainModelDropdown: any;

  constructor(private batteryRangeControllerService: BatteryRangeControllerService, private translateService: TranslateService) { }

  ngOnChanges(changes: SimpleChanges): void {

    if (this.selectedBatteryTitle && this.selectedBattery) {
      this.selectedBattery.setValue(this.selectedBatteryTitle);
    }

    if (this.datasetId) {
      this.getModelsList();
    }
  }

  ngOnInit(): void {
  }

  /*
    // jscpd:ignore-start
  */
  onDatasetChange(event) {
    this.datasetId = event.dataSetId;
    this.selectedBatteryTitle = event.title
    localStorage.setItem('selectedDataset_training', this.datasetId);
    this.datasetChange.emit({ datasetId: this.datasetId, selectedBatteryTitle: this.selectedBatteryTitle })
    this.getModelsList();
    // reset dropdown
    this.trainModelDropdown.resetLabel();
    this.refreshArray();
    this.createChartForSOH();
    this.createChartForRUL();
    this.chartForSOHFeatureImportance();
    this.chartForRULFeatureImportance();
  }
  /*
    // jscpd:ignore-end
  */

  // getModelsList() {
  //   this.rows = [];
  //   this.batteryRangeControllerService.getModelsByAlgorithmIdAndDatSetIdUsingGET(this.datasetId, this.selectedAlgorithm).subscribe((response) => {
  //     this.rows = response.content;
  //     this.rows = [...this.rows];
  //     window.dispatchEvent(new Event('resize'));
  //   });
  // }

  getModelsList(): void {
    this.rows = []; // Clear existing rows
    this.batteryRangeControllerService
        .getModelsByAlgorithmIdAndDatSetIdUsingGET(this.datasetId, this.selectedAlgorithm)
        .subscribe(
            response => {
                this.rows = response.content || []; // Set rows to the response content
                window.dispatchEvent(new Event('resize')); // Trigger a resize event
            }
        );
}


  @HostListener('window:resize', ['$event'])
  onResized(event: Event) {
    if (this.sohActualResult.length) {
      this.createChartForSOH();
      this.createChartForRUL();
    }
    if (this.sohScore.length) {
      this.chartForSOHFeatureImportance();
    }
    if (this.rulScore.length) {
      this.chartForRULFeatureImportance();
    }
  }

  refreshArray() {
    this.rulActualResult = []
    this.rulPredictedResult = []

    this.sohActualResult = []
    this.sohPredictedResult = []

    this.sohFeature = [];
    this.sohScore = [];

    this.rulFeature = [];
    this.rulScore = [];
  }

  getGraphData(row) {
    this.batteryRangeControllerService.getTrainingResultsUsingGET(this.datasetId, this.selectedAlgorithm, row.modelId).subscribe((res) => {
      const trainingResult = JSON.parse(res.trainingResult);
      this.parameterImportance = JSON.parse(res.parameterImportance);
      this.refreshArray();
      if (trainingResult && trainingResult.rul_data) {
        this.rulActualResult = trainingResult.rul_data.Actual_RUL;
        this.rulPredictedResult = trainingResult.rul_data.Predicted_RUL;
        this.sohActualResult = trainingResult.soh_data.Actual_Capacity;
        this.sohPredictedResult = trainingResult.soh_data.Predicted_Capacity;
        this.createChartForSOH();
        this.createChartForRUL();
      }
      if (this.parameterImportance && this.parameterImportance.results_df_rul) {
        this.sohFeatureData();
        this.rulFeatureData();
        this.chartForSOHFeatureImportance();
        this.chartForRULFeatureImportance();
      }
    })
  }

  sohFeatureData() {
    const sohFeatureImportance = this.parameterImportance.results_df_soh;
    this.sohFeature = sohFeatureImportance.map((item) => item.Feature);
    this.sohScore = sohFeatureImportance.map((item) => item.MAE);
    const baselineIndex = this.sohFeature.indexOf('Baseline');
    if (baselineIndex !== -1) {
      this.sohFeature.splice(baselineIndex, 1);
      this.sohScore.splice(baselineIndex, 1);
    }
    const sohBaselineData = sohFeatureImportance.find((item) => item.Feature === 'Baseline');
    this.sohBaselineScore = sohBaselineData ? [sohBaselineData.MAE] : [];
  }

  rulFeatureData() {
    const rulFeatureImportance = this.parameterImportance.results_df_rul;
    this.rulFeature = rulFeatureImportance.map((item) => item.Feature);
    this.rulScore = rulFeatureImportance.map((item) => item.MAE);
    const rulBaselineIndex = this.rulFeature.indexOf('Baseline');
    if (rulBaselineIndex !== -1) {
      this.rulFeature.splice(rulBaselineIndex, 1);
      this.rulScore.splice(rulBaselineIndex, 1);
    }
    const rulBaselineData = rulFeatureImportance.find((item) => item.Feature === 'Baseline');
    this.rulBaselineScore = rulBaselineData ? [rulBaselineData.MAE] : [];
  }

  /*
    // jscpd:ignore-start
  */
  createChartForSOH() {
    const soh_test_result = this.translateService.instant(this.SOH_TEST_RESULT);
    const cell_capacity_estimate = this.translateService.instant(this.CELL_CAPACITY_ESTIMATE);
    const cell_capacity_ = this.translateService.instant(this.CELL_CAPACITY);
    const change_cycle_number = this.translateService.instant(this.CHANGE_CYCLE_NUMBER);
    const actual = this.translateService.instant(this.ACTUAL);
    const prediction = this.translateService.instant(this.PREDICTIONN);
    const actual_cell_capacity = this.translateService.instant(this.ACTUAL_CELL_CAPACITY);
    const predicted_cell_capacity = this.translateService.instant(this.PREDICTED_CELL_CAPACITY);
    const charge_cycle_number = this.translateService.instant(this.CHARGE_CYCLE_NUMBER);

    const headElement = this.graphDiv.nativeElement as HTMLElement
    const margin = { top: 20, right: 30, bottom: 40, left: 90 };
    const width = 1350 - margin.left - margin.right;
    const height = 450 - margin.top - margin.bottom;
    this.options = {
      chart: {
        zoomType: 'xy',
        width: headElement.scrollWidth - 80 - 90 - 30,
        height: height + margin.top + margin.bottom,
        backgroundColor: '#202B37',
      },
      credits: {
        enabled: false
      },
      title: {
        text: soh_test_result,
        align: 'center',
        style: {
          color: 'white'
        }
      },

      subtitle: {
        text: cell_capacity_estimate,
        align: 'center',
        style: {
          color: 'white'
        }
      },

      yAxis: {
        tickInterval: .05,
        min: Math.min(Math.min.apply(Math, this.sohActualResult), Math.min.apply(Math, this.sohPredictedResult)),
        max: Math.max(Math.max.apply(Math, this.sohActualResult), Math.max.apply(Math, this.sohPredictedResult)),
        title: {
          text: cell_capacity_,
          margin: 15,
          style: {
            color: 'white',
            fontSize: '1.3em',
          }
        },
        labels: {
          overflow: 'justify',
          style: {
            color: '#a9adb2'
          }
        },
        gridLineColor: 'grey'
      },

      xAxis: {
        max: this.rulActualResult.length + 10,
        title: {
          text: change_cycle_number,
          margin: 15,
          style: {
            color: 'white',
            fontSize: '1.3em',
          }
        },
        labels: {
          overflow: 'justify',
          style: {
            color: '#a9adb2'
          }
        },
        lineColor: 'a9adb2',
      },

      legend: {
        align: 'middle',
        itemStyle: {
          color: 'white',
          lineHeight: "20px",
        },
        itemHoverStyle: {
          color: 'white'
        },
      },

      series: [{
        name: actual,
        data: this.sohActualResult,
        marker: {
          enabled: false
        }
      }, {
        color: 'white',
        name: prediction,
        data: this.sohPredictedResult,
        marker: {
          enabled: false,
          symbol: 'circle'
        }
      }],

      tooltip: {
        formatter: function () {
          if (this.series.userOptions.name == 'Actual') {
            return `${actual_cell_capacity} : ${this.y} <br/>${charge_cycle_number} : ${this.x}`;
          }
          else {
            return `${predicted_cell_capacity} : ${this.y} <br/>${charge_cycle_number} : ${this.x}`;

          }
        },
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        style: {
          color: 'white'
        }
      },

    }

    Highcharts.chart('graph1', this.options);
  }
  /*
    // jscpd:ignore-end
  */

  createChartForRUL() {
    const headElement = this.graphDiv.nativeElement as HTMLElement
    const margin = { top: 20, right: 30, bottom: 40, left: 90 };
    const width = 1350 - margin.left - margin.right;
    const height = 450 - margin.top - margin.bottom;

    const rul_result = this.translateService.instant(this.RUL_RESULT);
    const charge_estimation = this.translateService.instant(this.CHARGE_ESTIMATION);
    const rul = this.translateService.instant(this.RUL);
    const charge_cycle_no = this.translateService.instant(this.CHARGE_CYCLE_NO);
    const actual_rul = this.translateService.instant(this.ACTUAL_RUL);
    const predicted_rul = this.translateService.instant(this.PREDICTED_RUL);
    const actual = this.translateService.instant(this.ACTUAL);
    const prediction = this.translateService.instant(this.PREDICTIONN);
    const charge_cycle_number = this.translateService.instant(this.CHARGE_CYCLE_NUMBER);


    this.options = {
      chart: {
        zoomType: 'xy',
        width: headElement.scrollWidth - 80 - 90 - 30,
        height: height + margin.top + margin.bottom,
        backgroundColor: '#202B37',
      },

      credits: {
        enabled: false
      },

      title: {
        text: rul_result,
        align: 'center',
        style: {
          color: 'white'
        }
      },

      subtitle: {
        text: charge_estimation,
        align: 'center',
        style: {
          color: 'white'
        }
      },

      yAxis: {
        max: Math.max(Math.max.apply(Math, this.rulActualResult), Math.max.apply(Math, this.rulPredictedResult)),
        tickInterval: 20,
        title: {
          text: rul,
          margin: 15,
          style: {
            color: 'white',
            fontSize: '1.3em',
          }
        },
        labels: {
          overflow: 'justify',
          style: {
            color: '#a9adb2'
          }
        },
        gridLineColor: 'grey'
      },

      xAxis: {
        max: this.rulActualResult.length + 10,
        title: {
          text: charge_cycle_no,
          margin: 15,
          style: {
            color: 'white',
            fontSize: '1.3em',
          }
        },
        labels: {
          overflow: 'justify',
          style: {
            color: '#a9adb2'
          }
        },
        lineColor: 'a9adb2',
      },

      legend: {
        align: 'middle',
        itemStyle: {
          color: 'white',
          lineHeight: "20px",
        },
        itemHoverStyle: {
          color: 'white'
        },
      },

      series: [{
        name: actual,
        data: this.rulActualResult,
        marker: {
          enabled: false
        }
      }, {
        color: 'white',
        name: prediction,
        data: this.rulPredictedResult,
        marker: {
          enabled: false,
          symbol: 'circle'
        }
      }],

      tooltip: {
        formatter: function () {
          if (this.series.userOptions.name == 'Actual') {
            return `${actual_rul} : ${this.y} <br/>${charge_cycle_number} : ${this.x}`;
          }
          else {
            return `${predicted_rul} : ${this.y} <br/>${charge_cycle_number} : ${this.x}`;
          }
        },
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        style: {
          color: 'white'
        }
      },

    }

    Highcharts.chart('graph2', this.options);
  }

  /*
    // jscpd:ignore-start
  */
  chartForSOHFeatureImportance() {
    const headElement = this.graphDiv.nativeElement as HTMLElement
    const margin = { top: 20, right: 30, bottom: 40, left: 90 };
    const width = 1018;
    const height = 450 - margin.top - margin.bottom;

    const key_factors_soh = this.translateService.instant(this.KEY_FACTORS_SOH);
    const feature_relevance = this.translateService.instant(this.FEATURE_RELEVANCE);
    const feature = this.translateService.instant(this.FEATURE);
    const featuree = this.translateService.instant(this.FEATUREE);
    const feature_relevance_score = this.translateService.instant(this.FEATURE_RELEVANCE_SCORE);
    const baseline = this.translateService.instant(this.BASELINE);

    this.options = {
      chart: {
        type: 'bar',
        zoomType: 'xy',
        width: headElement.scrollWidth - 80 - 90 - 30,
        height: height + margin.top + margin.bottom,
        backgroundColor: '#202B37',
      },
      credits: {
        enabled: false
      },
      title: {
        text: key_factors_soh,
        align: 'center',
        style: {
          color: 'white'
        }
      },

      yAxis: {
        tickInterval: 0.01,
        min: 0.00,
        max: 0.10,
        title: {
          text: feature_relevance,
          margin: 15,
          style: {
            color: 'white',
            fontSize: '1.3em',
          }
        },
        labels: {
          overflow: 'justify',
          style: {
            color: '#a9adb2'
          }
        },
        gridLineColor: 'grey',
        plotLines: [{
          color: 'orange',
          width: 2,
          value: this.sohBaselineScore,
          zIndex: 5,
          dashStyle: 'dash',
        }],
      },

      xAxis: {
        categories: this.sohFeature,
        title: {
          text: feature,
          margin: 15,
          style: {
            color: 'white',
            fontSize: '1.3em',
          }
        },
        labels: {
          overflow: 'justify',
          style: {
            color: '#a9adb2'
          }
        },
      },

      plotOptions: {
        series: {
          borderColor: '#a9adb2'
        }
      },
      legend: {
        align: 'middle',
        itemStyle: {
          color: 'white',
          lineHeight: "20px",
        },
        itemHoverStyle: {
          color: 'white'
        },
        marker: {
          enabled: false,
        }
      },
      series: [
        {
          name: feature_relevance,
          data: this.sohScore,
          showInLegend: false,
        },
        {
          type: 'line',
          color: 'orange',
          name: baseline + ' = ' + this.sohBaselineScore,
          dashStyle: 'dash',
          marker: {
            enabled: false,
          }
        }],

      tooltip: {
        formatter: function () {
          return `${featuree} : ${this.x} <br/>${feature_relevance_score} : ${this.y}`;
        },
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        style: {
          color: 'white'
        }
      },

    }

    Highcharts.chart('graph3', this.options);
  }
  /*
    // jscpd:ignore-end
  */

  /*
    // jscpd:ignore-start
  */
  chartForRULFeatureImportance() {
    const headElement = this.graphDiv.nativeElement as HTMLElement
    const margin = { top: 20, right: 30, bottom: 40, left: 90 };
    const width = 1018;
    const height = 450 - margin.top - margin.bottom;

    const key_factors_rul = this.translateService.instant(this.KEY_FACTORS_RUL);
    const feature_relevance_score = this.translateService.instant(this.FEATURE_RELEVANCE_SCORE);
    const baseline = this.translateService.instant(this.BASELINE);
    const feature = this.translateService.instant(this.FEATURE);

    this.options = {
      chart: {
        type: 'bar',
        zoomType: 'xy',
        width: headElement.scrollWidth - 80 - 90 - 30,
        height: height + margin.top + margin.bottom,
        backgroundColor: '#202B37',
      },
      credits: {
        enabled: false
      },
      title: {
        text: key_factors_rul,
        align: 'center',
        style: {
          color: 'white'
        }
      },

      yAxis: {
        tickInterval: 10,
        min: 0,
        max: 100,
        title: {
          text: feature_relevance_score,
          margin: 15,
          style: {
            color: 'white',
            fontSize: '1.3em',
          }
        },
        labels: {
          overflow: 'justify',
          style: {
            color: '#a9adb2'
          }
        },
        gridLineColor: 'grey',
        plotLines: [{
          name: baseline,
          color: 'orange',
          width: 2,
          value: this.rulBaselineScore,
          zIndex: 5,
          dashStyle: 'dash'
        }]
      },

      xAxis: {
        categories: this.rulFeature,
        title: {
          text: feature,
          margin: 15,
          style: {
            color: 'white',
            fontSize: '1.3em',
          }
        },
        labels: {
          overflow: 'justify',
          style: {
            color: '#a9adb2'
          }
        },
      },

      legend: {
        align: 'middle',
        itemStyle: {
          color: 'white',
          lineHeight: "20px",
        },
        itemHoverStyle: {
          color: 'white'
        },
        marker: {
          enabled: false,
        }
      },

      plotOptions: {
        series: {
          borderColor: '#a9adb2'
        }
      },

      series: [{
        name: feature_relevance_score,
        data: this.rulScore,
        showInLegend: false,
      },
      {
        type: 'line',
        color: 'orange',
        name: baseline + ' = ' + this.rulBaselineScore,
        dashStyle: 'dash',
        marker: {
          enabled: false,
        }
      }],

      tooltip: {
        formatter: function () {
          return `${feature} : ${this.x} <br/>${feature_relevance_score} : ${this.y}`;
        },
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        style: {
          color: 'white'
        }
      },

    }

    Highcharts.chart('graph4', this.options);
  }
  /*
    // jscpd:ignore-end
  */

}
