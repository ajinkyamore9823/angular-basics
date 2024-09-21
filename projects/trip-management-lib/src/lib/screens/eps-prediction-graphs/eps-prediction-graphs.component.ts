import { Component, ElementRef, EventEmitter, HostListener, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import * as Highcharts from 'highcharts';
import Heatmap from 'highcharts/modules/heatmap';
import { EpsDataService } from '../../service/eps-data.service';
import { TranslateService } from '@ngx-translate/core';
Heatmap(Highcharts);

@Component({
  selector: 'lib-eps-prediction-graphs',
  templateUrl: './eps-prediction-graphs.component.html',
  styleUrls: ['./eps-prediction-graphs.component.scss']
})
export class EpsPredictionGraphsComponent implements OnInit, OnChanges {

  PERCENTAGE_MODEL_PREDICTION = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.PERCENTAGE_MODEL_PREDICTION';
  PERCENTAGE = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.PERCENTAGE';
  SHARE = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.SHARE';
  SIGNAL_CORRELATION_PLOT = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.SIGNAL_CORRELATION_PLOT';
  SERIES_DATA = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.SERIES_DATA';
  COMPARISON_MODEL_SCORES = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.COMPARISON_MODEL_SCORES';
  MODEL = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.MODEL';
  SCORES = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.SCORES';
  VALIDATION_METRICS = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.VALIDATION_METRICS';

  public options: any;
  seriesData: any = [];
  axisCategories: any = [];
  @ViewChild('graphDiv') graphDiv: ElementRef;
  @ViewChild('graphDiv1') graphDiv1: ElementRef;
  @Input() dataSetList: any = [];
  @Input() datasetId: any;
  @Input() selectedBatteryTitle: any;
  @Output() datasetChange: EventEmitter<any> = new EventEmitter<any>();
  minValue: number;
  maxValue: number;
  values: any = [];
  testDates = [];
  selectedTestDate;
  dataForChart: any = [];
  models: any = [];
  silhouetteScores: any = [];
  @ViewChild('trainedModel') trainedModel: any;
  selectedDate;

  constructor(private epsDataService: EpsDataService, private translateService: TranslateService) { }

  ngOnInit(): void {
  }

  @HostListener('window:resize', ['$event'])
  onResized(event: Event) {
    if (this.dataForChart.length) {
      this.createProbabilityChart();
    }
    if (this.seriesData) {
      this.createClusterModelChart();
    }
    if (this.silhouetteScores) {
      this.createHeatMapChart();
    }
  }

  ngOnChanges(changes: SimpleChanges): void {

    if (this.selectedBatteryTitle || this.datasetId ) {
      this.getDates();
    }
  }

  onDatasetChange(event) {
    this.datasetId = event.dataSetId;
    this.selectedBatteryTitle = event.title;
    localStorage.setItem('selectedDataset_training-eps', this.datasetId);
    this.datasetChange.emit({ datasetId: this.datasetId, selectedBatteryTitle: this.selectedBatteryTitle })

    this.trainedModel.resetLabel();
    this.refreshAllArray();
    // this.getDates();
  }

  getDates() {
    this.testDates = [];
    this.epsDataService.getTestDatesForPrediction(this.datasetId).subscribe((resp) => {
      let arr = Object.keys(resp)
      this.testDates = arr.map(ele => { return { title: ele, dateCreated: resp[ele] } });
    });
  }

  refreshAllArray() {
    this.dataForChart = [];

    this.axisCategories = [];
    this.seriesData = [];
    this.values = [];

    this.models = [];
    this.silhouetteScores = [];
  }

  getAllPredictionGraphsData(selectedDate) {
    this.refreshAllArray();
    this.getProbabilityChartData(selectedDate);
    this.getHeatmapData(selectedDate);
    this.getClusterModelData(selectedDate);
  }

  getProbabilityChartData(selectedDate) {
    this.epsDataService.getPredictionGraphsResult(selectedDate.title, 'final_result').subscribe((resp) => {
      const trainingResult = JSON.parse(resp);
       // Color mapping for labels
       const colorMap = {
        'new': '#15cb35',
        'mid': '#ffd600',
        'old': '#df1e16'
      };
      if (trainingResult && trainingResult.data) {
        this.dataForChart = trainingResult.data.map(([name, percentage]) => ({ name, y: percentage, color: colorMap[name] }));
        this.createProbabilityChart();
      }
    });
  }

  /*
    // jscpd:ignore-start
  */
  createProbabilityChart() {
    const headElement = this.graphDiv.nativeElement as HTMLElement;
    const margin = { top: 20, right: 40, bottom: 40, left: 20 };
    const width = 1350 - margin.left - margin.right;
    const height = 450 - margin.top - margin.bottom;

    const percentage_model_prediction = this.translateService.instant (this.PERCENTAGE_MODEL_PREDICTION);
    const percentage = this.translateService.instant (this.PERCENTAGE);
    const share = this.translateService.instant (this.SHARE);

    this.options = {
      chart: {
        type: 'pie',
        zoomType: 'xy',
        width: headElement.scrollWidth - 40 - 50 - 30,
        height: height + margin.top + margin.bottom,
        backgroundColor: '#202B37',
        plotBackgroundColor: '#202B37',
        plotBorderWidth: null,
        plotBorderColor: 'gray',
        plotShadow: false,
      },
      credits: {
        enabled: false
      },
      title: {
        align: 'left',
        text: percentage_model_prediction,
        style: {
          color: 'white',
          fontSize: '20px',
        }
      },

      tooltip: {
        formatter: function () {
          return this.point.name.toUpperCase() + '<br/> ' + percentage + ': ' + Highcharts.numberFormat(this.point.percentage, 3) + '%';
        },
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        style: {
          color: 'white'
        }
      },

      plotOptions: {
        pie: {
          colors: [
            '#FFD600',
            '#F77171',
            '#15CB35'
          ],
          allowPointSelect: true,
          cursor: 'pointer',
          borderColor: '#202B37',
          dataLabels: {
            enabled: true,
            distance: 50,
            formatter: function () {
              return this.point.name.toUpperCase() + '<br/>' + Highcharts.numberFormat(this.point.percentage, 3) + '%';
            },
            connectorColor: 'grey',
            connectorWidth: 1,
            style: {
              color: 'White',
              fontSize: '1.2em',
              textOutline: 'none'
            }
          }
        }
      },
      series: [{
        name:share,
        data: this.dataForChart
      }]
    };

    Highcharts.chart('graph1', this.options);
  }
  /*
    // jscpd:ignore-end
  */


    getHeatmapData(selectedDate) {
      this.epsDataService.getPredictionGraphsResult(selectedDate.title, 'correlation_matrix').subscribe((resp) => {
        const trainingResult = JSON.parse(resp);
        
        if (trainingResult) {
          this.axisCategories = trainingResult.columns.slice(1); // Exclude the first column
          this.seriesData = [];
          
          // Process the data directly
          for (let i = 0; i < trainingResult.data.length; i++) {
            const row = trainingResult.data[i];
            for (let j = 1; j < row.length; j++) {
              const value = row[j];
              // Only push non-null values into seriesData
              if (value !== null) {
                this.seriesData.push([j - 1, i, value]);
              }
            }
          }
          
          // Extract values from seriesData
          this.values = this.seriesData.map(entry => entry[2]);
          this.createHeatMapChart();
        }
      });
    }

  createHeatMapChart() {
    const headElement = this.graphDiv1.nativeElement as HTMLElement
    const margin = { top: 20, right: 40, bottom: 40, left: 20 };
    const width = 1350 - margin.left - margin.right;
    const height = 600 - margin.top - margin.bottom;

    const signal_correlation_plot = this.translateService.instant (this.SIGNAL_CORRELATION_PLOT);
    const series_data = this.translateService.instant (this.SERIES_DATA);

    this.options = {
      chart: {
        type: 'heatmap',
        zoomType: 'xy',
        backgroundColor: '#202B37',
        plotBorderColor: 'gray',
        plotBorderWidth: 0.5,
        width: headElement.scrollWidth - 40 - 50 - 30,
        height: height + margin.top + margin.bottom,
      },
      credits: {
        enabled: false
      },
      title: {
        text: signal_correlation_plot,
        align: 'left',
        margin: 50,
        style: {
          color: 'white',
          fontSize: '20px',
        },
      },
      xAxis: {
        categories: this.axisCategories,
        labels: {
          overflow: 'justify',
          style: {
            color: 'white',
            fontSize: '12px'
          }
        },
        gridLineColor: 'transparent',
        lineColor: 'transparent',
      },
      yAxis: {
        categories: this.axisCategories,
        title: null,
        reversed: true,
        labels: {
          overflow: 'justify',
          style: {
            color: 'white',
            fontSize: '12px'
          }
        },
        gridLineColor: 'transparent',
        lineColor: 'transparent'
      },
      colorAxis: {
        min: Math.min(Math.min.apply(Math, this.values)),
        max: Math.max(Math.max.apply(Math, this.values)),
        stops: [
          [0, '#df1e16'],      // Dark Red
          [0.2, '#FC8D59'],    // Light Red
          [0.4, '#ffd600'],    // Yellow
          [0.6, '#D9EF8B'],    // Light Green
          [0.8, '#91CF60'],    // Green
          [1, '#15cb35']
        ],
        labels: {
          style: {
            color: 'white',
          }
        }
      },
      legend: {
        align: 'center',
        layout: 'horizontal',
        margin: 20,
        verticalAlign: 'bottom',
        symbolHeight: 10,
        symbolWidth: 600,
        itemStyle: {
          color: 'white',
        },
        itemHoverStyle: {
          color: 'white'
        },
      },
      tooltip: {
        formatter: function () {
          return Highcharts.numberFormat(this.point.value, 3);
        },
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        style: {
          color: 'white'
        }
      },
      plotOptions: {
        series: {
          dataLabels: {
            enabled: true,
            formatter: function () {
              return Highcharts.numberFormat(this.point.value, 3);
            },
            style: {
              fontSize: '15px',
              textOutline: 'none'
            },
          }
        }
      },
      series: [{
        name: series_data,
        data: this.seriesData,
      }],
    }
    Highcharts.chart('graph2', this.options);

  }

  getClusterModelData(selectedDate) {
    this.epsDataService.getPredictionGraphsResult(selectedDate.title, 'score_plot').subscribe((resp) => {
      const trainingResult = JSON.parse(resp);
      if (trainingResult) {
        this.models = trainingResult.data.map((item) => item[0]);
        this.silhouetteScores = trainingResult.data.map((item) => item[1]);
        this.createClusterModelChart();
      }
    });
  }

  createClusterModelChart() {
    const headElement = this.graphDiv.nativeElement as HTMLElement
    const margin = { top: 20, right: 40, bottom: 40, left: 20 };
    const width = 1350 - margin.left - margin.right;
    const height = 450 - margin.top - margin.bottom;

    const comparison_model_scores = this.translateService.instant (this.COMPARISON_MODEL_SCORES);
    const model = this.translateService.instant (this.MODEL);
    const scores = this.translateService.instant (this.SCORES);
    const validation_metrics = this.translateService.instant (this.VALIDATION_METRICS);


    this.options = {
      chart: {
        type: 'column',
        zoomType: 'xy',
        backgroundColor: '#202B37',
        width: headElement.scrollWidth - 40 - 50 - 30,
        height: height + margin.top + margin.bottom,
      },
      credits: {
        enabled: false
      },
      title: {
        text: comparison_model_scores,
        align: 'left',
        margin: 50,
        style: {
          color: 'white',
          fontSize: '20px',
        },
      },
      xAxis: {
        categories: this.models,
        title: {
          text: model,
          margin: 15,
          style: {
            color: 'white',
            fontSize: '1.3em',
          }
        },
        lineColor: 'grey',
        labels: {
          overflow: 'justify',
          style: {
            color: 'white',
            fontSize: '12px'
          }
        },
      },
      yAxis: {
        visible: true,
        lineColor: 'grey',
        lineWidth: 1,
        gridLineColor: 'transparent',
        tickInterval: 0.1,
        min: Math.min(Math.min.apply(Math, this.silhouetteScores)),
        max: Math.max(Math.max.apply(Math, this.silhouetteScores)),
        title: {
          text: 'Scores',
          margin: 20,
          style: {
            color: 'white',
            fontSize: '1.3em'
          }
        },
        labels: {
          overflow: 'justify',
          style: {
            color: 'white',
            fontSize: '12px'
          }
        },
      },
      tooltip: {
        formatter: function () {
          return model + ': ' + this.x + ' <br/> ' + scores + ': ' + Highcharts.numberFormat(this.y, 3);
        },
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        style: {
          color: 'white'
        }
      },
      plotOptions: {
        column: {
          groupPadding: 0.2,
          borderWidth: 0,
          pointWidth: 80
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
      },

      series: [
        {
          name: validation_metrics,
          data: this.silhouetteScores,
          // color: '#0096FF'
        },

      ]
    }
    Highcharts.chart('graph3', this.options);

  }

}
