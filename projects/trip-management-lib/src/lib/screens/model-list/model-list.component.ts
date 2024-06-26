import { Component, ElementRef, EventEmitter, HostListener, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { BatteryRangeControllerService } from 'api-lib';
import * as Highcharts from 'highcharts';
@Component({
  selector: 'lib-model-list',
  templateUrl: './model-list.component.html',
  styleUrls: ['./model-list.component.scss']
})
export class ModelListComponent implements OnInit, OnChanges {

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

  constructor(private batteryRangeControllerService: BatteryRangeControllerService) { }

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

  getModelsList() {
    this.rows = [];
    this.batteryRangeControllerService.getModelsByAlgorithmIdAndDatSetIdUsingGET(this.datasetId, this.selectedAlgorithm).subscribe((response) => {
      this.rows = response.content;
      this.rows = [...this.rows];
      window.dispatchEvent(new Event('resize'));
    });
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
    this.batteryRangeControllerService.getTrainingResultsUsingGET(this.datasetId, this.selectedAlgorithm, row.modelId, this.selectedDate).subscribe((res) => {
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
        text: 'SOH TEST RESULT',
        align: 'center',
        style: {
          color: 'white'
        }
      },

      subtitle: {
        text: 'cell capacity estimation',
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
          text: 'Cell capacity (unit:Ah)',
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
          text: 'Charge cycle number',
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
        name: 'Actual',
        data: this.sohActualResult,
        marker: {
          enabled: false
        }
      }, {
        color: 'white',
        name: 'Prediction',
        data: this.sohPredictedResult,
        marker: {
          enabled: false,
          symbol: 'circle'
        }
      }],

      tooltip: {
        formatter: function () {
          if (this.series.userOptions.name == 'Actual') {
            return 'Actual Cell Capacity (unit Ah) : ' + this.y + ' <br/>Charge cycle number : ' + this.x;
          }
          else {
            return 'Predicted Cell Capacity (unit Ah) : ' + this.y + ' <br/>Charge cycle number : ' + this.x;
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
        text: 'RUL TEST RESULT',
        align: 'center',
        style: {
          color: 'white'
        }
      },

      subtitle: {
        text: 'charge cycle number estimation',
        align: 'center',
        style: {
          color: 'white'
        }
      },

      yAxis: {
        max: Math.max(Math.max.apply(Math, this.rulActualResult), Math.max.apply(Math, this.rulPredictedResult)),
        tickInterval: 20,
        title: {
          text: 'RUL(charge cycle number)',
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
          text: 'Charge cycle number',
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
        name: 'Actual',
        data: this.rulActualResult,
        marker: {
          enabled: false
        }
      }, {
        color: 'white',
        name: 'Prediction',
        data: this.rulPredictedResult,
        marker: {
          enabled: false,
          symbol: 'circle'
        }
      }],

      tooltip: {
        formatter: function () {
          if (this.series.userOptions.name == 'Actual') {
            return 'Actual RUL(charge cycle number) : ' + this.y + ' <br/>Charge cycle number : ' + this.x;
          }
          else {
            return 'Predicted RUL(charge cycle number) : ' + this.y + ' <br/>Charge cycle number : ' + this.x;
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
        text: 'Key Factors for SOH',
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
          text: 'Feature Relevance Score (MAE)',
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
          text: 'Feature',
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
          name: 'Feature Relevance Score (MAE)',
          data: this.sohScore,
          showInLegend: false,
        },
        {
          type: 'line',
          color: 'orange',
          name: 'Baseline = ' + this.sohBaselineScore,
          dashStyle: 'dash',
          marker: {
            enabled: false,
          }
        }],

      tooltip: {
        formatter: function () {
          return 'Feature : ' + this.x + ' <br/>Feature Relevance Score (MAE) : ' + this.y;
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
        text: 'Key Factors for RUL',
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
          text: 'Feature Relevance Score (MAE)',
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
          name: 'Baseline',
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
          text: 'Feature',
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
        name: 'Feature Relevance Score (MAE)',
        data: this.rulScore,
        showInLegend: false,
      },
      {
        type: 'line',
        color: 'orange',
        name: 'Baseline = '+ this.rulBaselineScore,
        dashStyle: 'dash',
        marker: {
          enabled: false,
        }
      }],

      tooltip: {
        formatter: function () {
          return 'Feature : ' + this.x + ' <br/>Feature Relevance Score (MAE) : ' + this.y;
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
