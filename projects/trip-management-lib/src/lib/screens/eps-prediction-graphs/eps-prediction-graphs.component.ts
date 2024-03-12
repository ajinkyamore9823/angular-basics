import { Component, ElementRef, EventEmitter, HostListener, Input, OnInit, Output, ViewChild } from '@angular/core';
import * as Highcharts from 'highcharts';
import Heatmap from 'highcharts/modules/heatmap';
import { EpsDataService } from '../../service/eps-data.service';
Heatmap(Highcharts);

@Component({
  selector: 'lib-eps-prediction-graphs',
  templateUrl: './eps-prediction-graphs.component.html',
  styleUrls: ['./eps-prediction-graphs.component.scss']
})
export class EpsPredictionGraphsComponent implements OnInit {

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

  constructor(private epsDataService: EpsDataService) { }

  ngOnInit(): void {
    // this.getApiData();
  }

  ngAfterViewInit() {
    // this.getProbabilityChart();
    // this.getClusterModelChart();
    // this.getHeatMapChart();
  }

  @HostListener('window:resize', ['$event'])
  onResized(event: Event) {
    this.createProbabilityChart();
    this.createClusterModelChart();
    this.createHeatMapChart();
  }

  onDatasetChange(event) {
    this.datasetId = event.dataSetId;
    this.selectedBatteryTitle = event.title
    localStorage.setItem('selectedDataset_training', this.datasetId);
    this.datasetChange.emit({ datasetId: this.datasetId, selectedBatteryTitle: this.selectedBatteryTitle })
    
    this.trainedModel.resetLabel();
    this.refreshAllArray();
    this.getDates();
  }

  getDates(){
    this.testDates = [];
    this.epsDataService.getTestDatesForPrediction(this.selectedBatteryTitle).subscribe((resp) => {
      let arr = Object.keys(resp)
      this.testDates = arr.map(ele => {return {title:ele,dateCreated:resp[ele]}});
    });
  }

  refreshAllArray(){
    this.dataForChart = [];

    this.axisCategories = [];
    this.seriesData = [];
    this.values = [];

    this.models = [];
    this.silhouetteScores = [];
  }

  getAllPredictionGraphsData(selectedDate){
    this.refreshAllArray();
    this.getProbabilityChartData(selectedDate);
    this.getHeatmapData(selectedDate);
    this.getClusterModelData(selectedDate);
  }

  getProbabilityChartData(selectedDate) {
    this.epsDataService.getPredictionGraphsResult(selectedDate.title,'final_result').subscribe((resp) => {
      const trainingResult = JSON.parse(resp);
      
      if (trainingResult && trainingResult.data) {
        console.log('RESULT', trainingResult);
        this.dataForChart = trainingResult.data.map(([name, percentage]) => ({ name, y: percentage }));
        this.createProbabilityChart();
      }
    });
  }

  createProbabilityChart() {
    const headElement = this.graphDiv.nativeElement as HTMLElement;
    const margin = { top: 20, right: 40, bottom: 40, left: 20 };
    const width = 1350 - margin.left - margin.right;
    const height = 450 - margin.top - margin.bottom;

    // const apiResponse = {
    //   "columns": ["Label", "Percentage"],
    //   "index": [0, 1, 2],
    //   "data": [["new", 20.0], ["old", 60.0], ["mid", 20.0]]
    // };
    // const dataForChart = apiResponse.data.map(([name, percentage]) => ({ name, y: percentage }));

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
        text: 'Percentage (%) of Model Prediction for each group',
        style: {
          color: 'white',
          fontSize: '20px',
        }
      },

      tooltip: {
        formatter: function () {
          return this.point.name.toUpperCase() + '<br/> Percentage: ' + this.point.percentage + '%';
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
              return this.point.name.toUpperCase() + '<br/>' + this.point.percentage + '%';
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
        name: 'Share',
        data: this.dataForChart
      }]
    };

    Highcharts.chart('graph1', this.options);
  }

  getHeatmapData(selectedDate) {
    this.epsDataService.getPredictionGraphsResult(selectedDate.title, 'correlation_matrix').subscribe((resp) => {
      const trainingResult = JSON.parse(resp);
      if (trainingResult) {
        this.axisCategories = trainingResult.columns.slice(1); // Exclude the first column
        this.seriesData = [];
        for (let i = 0; i < trainingResult.data.length; i++) {
          const row = trainingResult.data[i];
          for (let j = 1; j < row.length; j++) {
            const value = row[j];
            this.seriesData.push([j - 1, i, value]);
          }
        }
        // Extract values from seriesData and filter out null values
        this.values = this.seriesData.map(entry => entry[2]).filter(value => value !== null);
        this.createHeatMapChart();
      }
    });

    // const apiResponse = {
    //   "columns": ["Unnamed: 0", "Car.YawRate", "Steer.WhlAng", "Steer.WhlTrq", "Steer.WhlVel", "Deviation.torque", "Deviation.Vel", "Ratio"],
    //   "index": [0, 1, 2, 3, 4, 5, 6],
    //   "data": [["Car.YawRate", 1.0, 0.9378857832, 0.9748968519, -0.0416932671, -0.4260018376, 0.0047454608, -0.0001385605],
    //   ["Steer.WhlAng", 0.9378857832, 1.0, 0.9178719575, -0.008240388, -0.3941908303, -0.0239435168, 0.000096045],
    //   ["Steer.WhlTrq", 0.9748968519, 0.9178719575, 1.0, 0.064945357, -0.4574142293, 0.029810059, -0.000099068],
    //   ["Steer.WhlVel", -0.0416932671, -0.008240388, 0.064945357, 1.0, -0.0136567288, 0.0417702784, -0.0],
    //   ["Deviation.torque", -0.4260018376, -0.3941908303, -0.4574142293, -0.0136567288, 1.0, 0.440009973, 0.0003485145],
    //   ["Deviation.Vel", 0.0047454608, -0.0239435168, 0.029810059, 0.0417702784, 0.440009973, 1.0, 0.0003318903],
    //   ["Ratio", -0.0001385605, 0.000096045, -0.000099068, -0.0, 0.0003485145, 0.0003318903, 1.0]]
    // };
    // this.axisCategories = apiResponse.columns.slice(1); // Exclude the first column
    // this.seriesData = [];
    // for (let i = 0; i < apiResponse.data.length; i++) {
    //   const row = apiResponse.data[i];
    //   for (let j = 1; j < row.length; j++) {
    //     const value = row[j];
    //     this.seriesData.push([j - 1, i, value]);
    //   }
    // }
    // // Extract values from seriesData and filter out null values
    // this.values = this.seriesData.map(entry => entry[2]).filter(value => value !== null);
  }

  createHeatMapChart() {
    const headElement = this.graphDiv1.nativeElement as HTMLElement
    const margin = { top: 20, right: 40, bottom: 40, left: 20 };
    const width = 1350 - margin.left - margin.right;
    const height = 600 - margin.top - margin.bottom;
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
        text: 'Signal Correlation Plot',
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
          [0, '#D73027'],      // Dark Red
          [0.2, '#FC8D59'],    // Light Red
          [0.4, '#FEE08B'],    // Yellow
          [0.6, '#D9EF8B'],    // Light Green
          [0.8, '#91CF60'],    // Green
          [1, '#1A9850'] 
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
        name: 'Series Data',
        data: this.seriesData,
      }],
    }
    Highcharts.chart('graph2', this.options);

  }

  getClusterModelData(selectedDate){
    this.epsDataService.getPredictionGraphsResult(selectedDate.title, 'score_plot').subscribe((resp) => {
      const trainingResult = JSON.parse(resp);
      if(trainingResult){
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

    // const jsonData = {
    //   "columns": ["Model", "Silhouette_Score", "Calinski_Harabasz_Score", "Davies_Bouldin_Index"],
    //   "index": [0, 1],
    //   "data": [
    //     ["Model 1", 0.7090911446, 660.2568079683, 0.7321380836],
    //     ["Model 2", 0.1734367513, 5.5305445166, 12.0133985142]
    //   ]
    // };

    // const models = jsonData.data.map((item) => item[0]);
    // const silhouetteScores = jsonData.data.map((item) => item[1]);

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
        text: 'Comparison of Clustering Model Scores',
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
          text: 'Model',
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
          return 'Model : ' + this.x + ' <br/> Scores : ' + Highcharts.numberFormat(this.y, 3);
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
          name: 'Validation Metrics',
          data: this.silhouetteScores,
          color: '#0096FF'
        },
      
      ]
    }
    Highcharts.chart('graph3', this.options);

  }

}
