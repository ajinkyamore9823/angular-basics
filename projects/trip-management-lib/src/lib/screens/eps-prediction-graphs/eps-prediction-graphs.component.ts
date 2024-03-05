import { Component, ElementRef, HostListener, OnInit, ViewChild } from '@angular/core';
import * as Highcharts from 'highcharts';
import Heatmap from 'highcharts/modules/heatmap';
Heatmap(Highcharts);

@Component({
  selector: 'lib-eps-prediction-graphs',
  templateUrl: './eps-prediction-graphs.component.html',
  styleUrls: ['./eps-prediction-graphs.component.scss']
})
export class EpsPredictionGraphsComponent implements OnInit {

  public options: any;
  seriesData: any = [];
  @ViewChild('graphDiv') graphDiv: ElementRef;

  constructor() { }

  ngOnInit(): void {
    this.getApiData();
  }

  ngAfterViewInit() {
    this.getProbabilityChart();
    this.getClusterModelChart();
    this.getHeatMapChart();
  }

  @HostListener('window:resize', ['$event'])
  onResized(event: Event) {
    this.getProbabilityChart();
    this.getClusterModelChart();
    this.getHeatMapChart();
  }

  getProbabilityChart() {
    const headElement = this.graphDiv.nativeElement as HTMLElement
    const margin = { top: 20, right: 40, bottom: 40, left: 20 };
    const width = 1350 - margin.left - margin.right;
    const height = 450 - margin.top - margin.bottom;
    this.options = {
      chart: {
        type: 'scatter',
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
        align: 'left',
        text: 'Probability Prediction Over Car Distance',
        margin: 50,
        style: {
          color: 'white'
        }
      },
      xAxis: {
        tickInterval: 20,
        min: 0,
        max: 180,
        visible: true,
        lineColor: 'grey',
        gridLineColor: 'transparent',
        title: {
          enabled: true,
          text: '',
          style: {
            color: 'white',
            border: '0.5px solid gray',
          }
        },
        labels: {
          style: {
            color: '#a9adb2'
          }
        },
      },
      yAxis: {
        tickInterval: 2,
        min: 0,
        max: 12,
        title: {
          text: '',
          style: {
            color: 'white',
            order: '0.5px solid gray',
          }
        },
        labels: {
          style: {
            color: '#a9adb2'
          }
        },
        gridLineColor: 'transparent'
      },
      legend: {
        align: 'center',
        itemStyle: {
          fontWeight: 'normal',
          fontSize: '14px',
          color: '#ffffff',
          textAlign: 'center'
        },
        itemHoverStyle: {
          color: 'white'
        },
        style: {
          color: 'white',
        },
      },
      plotOptions: {
        scatter: {
          marker: {
            symbol: 'circle',
            radius: 5,
          }
        }
      },
      tooltip: {
        formatter: function () {
          return 'X label: ' + this.x + ' <br/> Y label: ' + this.y;
        },
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        style: {
          color: 'white'
        }
      },
      series: [{
        name: 'NEW',
        color: '#4CBB17',
        data: [[20, 10], [22, 10], [24, 10]]
      },
      {
        name: 'MID',
        color: '#FFEA00',
        data: [[20, 1], [22, 1], [24, 1]]
      },
      {
        name: 'OLD',
        color: '#D22B2B',
        data: [[90, 10], [92, 10], [94, 10]]
      }]
    }
    Highcharts.chart('graph1', this.options);
  }

  getApiData() {
    const apiResponse = {
      "columns": ["Unnamed: 0", "Driver.ReCon.Speed", "Car.YawRate", "Steer.WhlAng", "Steer.WhlTrq", "Steer.WhlVel", "Deviation.torque", "Deviation.Vel", "Ratio"],
      "index": [0, 1, 2, 3, 4, 5, 6, 7],
      "data": [
      ["Driver.ReCon.Speed", 1, 1, 1, 1, 1, 1, 1, 1],
      ["Car.YawRate", 1, 1.0, 0.9973136926, 0.951769384, -0.4295092915, -0.7937829288, 0.4963243519, -0.4225596917],
      ["Steer.WhlAng", 1, 0.9973136926, 1.0, 0.9716793371, -0.4181404767, -0.8249945976, 0.5002831131, -0.4277009785],
      ["Steer.WhlTrq", 1, 0.951769384, 0.9716793371, 1.0, -0.3681680327, -0.893762056, 0.4953041485, -0.4255906293],
      ["Steer.WhlVel", 1, -0.4295092915, -0.4181404767, -0.3681680327, 1.0, 0.0610725635, -0.2483656024, -2.02059106e-17],
      ["Deviation.torque", 1, -0.7937829288, -0.8249945976, -0.893762056, 0.0610725635, 1.0, -0.4209868142, 0.4000329398],
      ["Deviation.Vel", 1, 0.4963243519, 0.5002831131, 0.4953041485, -0.2483656024, -0.4209868142, 1.0, -0.2751529743],
      ["Ratio", 1, -0.4225596917, -0.4277009785, -0.4255906293, -2.02059106e-17, 0.4000329398, -0.2751529743, 1.0]
    ]};
    this.seriesData = [];
    for (let i = 0; i < apiResponse.data.length; i++) {
      const row = apiResponse.data[i];
      for (let j = 1; j < row.length; j++) {
        const value = row[j];
        this.seriesData.push([j-1, i, value]);
      }
    }
    console.log("SERIES DATA",this.seriesData);
    
  }

  getHeatMapChart() {
    const headElement = this.graphDiv.nativeElement as HTMLElement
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
        text: 'Graph Title',
        style: {
          fontSize: '1em'
        }
      },
      xAxis: {
        categories: ['Driver.ReCon.Speed', 'Car.YawRate', 'Steer.WhlAng', 'Steer.WhlTrq', 'Steer.WhlVel', 'Deviation.torque', 'Deviation.Vel', 'Ratio'],
        labels: {
          overflow: 'justify',
          style: {
            color: '#a9adb2'
          }
        },
        gridLineColor: 'transparent',
        lineColor: 'transparent',
      },
      yAxis: {
        categories: ['Driver.ReCon.Speed', 'Car.YawRate', 'Steer.WhlAng', 'Steer.WhlTrq', 'Steer.WhlVel', 'Deviation.torque', 'Deviation.Vel', 'Ratio'],
        title: null,
        reversed: true,
        labels: {
          overflow: 'justify',
          style: {
            color: '#a9adb2'
          }
        },
        gridLineColor: 'transparent',
        lineColor: 'transparent'
      },
      colorAxis: {
        min: -0.6,
        max: 1,
        stops: [
          [0, '#FF0000'],      // Red
          [0.1, '#FF4500'],    // Dark Orange
          [0.2, '#FF8C00'],    // Orange
          [0.3, '#FFD700'],    // Gold/Yellow
          [0.4, '#ADFF2F'],    // Green Yellow
          [0.6, '#00FF00'],    // Lime Green
          [0.8, '#008000'],    // Green
          [0.9, '#006400'],    // Dark Green
          [1, '#004400']
        ],
      },
      legend: {
        align: 'center',
        layout: 'horizontal',
        margin: 20,
        verticalAlign: 'bottom',
        symbolHeight: 10,
        symbolWidth: 600,
        range: [-0.6, 1]
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        style: {
          color: 'white'
        }
      },
      plotOptions: {
        series: {
          dataLabels: {
            enabled: true,
            
          }
        }
    },
      series: [{
        name: 'Series Name',
        data: this.seriesData,
      }],
    }
    Highcharts.chart('graph2', this.options);

  }



  getClusterModelChart() {
    const headElement = this.graphDiv.nativeElement as HTMLElement
    const margin = { top: 20, right: 40, bottom: 40, left: 20 };
    const width = 1350 - margin.left - margin.right;
    const height = 450 - margin.top - margin.bottom;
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
        },
      },
      xAxis: {
        categories: ['Model 1', 'Model 2', 'Model 3', 'Model 4', 'Model 5'],
        lineColor: 'grey',
        labels: {
          overflow: 'justify',
          style: {
            color: '#a9adb2'
          }
        },
      },
      yAxis: {
        visible: true,
        lineColor: 'grey',
        lineWidth: 1,
        gridLineColor: 'transparent',
        tickInterval: 0.1,
        min: 0,
        max: 0.8,
        title: {
          text: 'Scores',
          margin: 20,
          color: '#a9adb2',
          style: {
            color: 'white',
            border: '0.5px solid gray',
          }
        },
        labels: {
          overflow: 'justify',
          style: {
            color: '#a9adb2'
          }
        },
      },
      tooltip: {
        formatter: function () {
          return 'X label: ' + this.x + ' <br/> Y label: ' + this.y;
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
          pointWidth: 50
        }
      },
      legend: {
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
          name: 'Silhouette Scores',
          data: [0.8, 0.7, 0.8, 0.7, 0.8],
          color: '#0096FF'
        },
        {
          name: 'Devies Bouldin Index',
          data: [0.3, 0.2, 0.3, 0.2, 0.4],
          color: '#FFEA00'
        }
      ]
    }
    Highcharts.chart('graph3', this.options);

  }



}
