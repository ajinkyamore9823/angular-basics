import { Component, OnInit } from '@angular/core';
import * as Highcharts from 'highcharts';
import { min } from 'moment';

@Component({
  selector: 'lib-vehicle-tire-rul',
  templateUrl: './vehicle-tire-rul.component.html',
  styleUrls: ['./vehicle-tire-rul.component.scss']
})
export class VehicleTireRulComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
    this.createGraph();
  }

  createGraph() {
    let options: Highcharts.Options = {
      chart: {
        type: 'line',
        backgroundColor: '#212C38',
        height: 600,
        spacingRight: 16,
        spacingTop: 30
      },
      credits: {
        enabled: false
      },
      title: {
        text: '',
      },
      subtitle: {
        text: '',
      },
      legend: {
        itemStyle: {
          color: '#FFF',
          fontSize: '12px'
        },
        itemHoverStyle: {
          color: 'white'
        }
      },
      xAxis: {
        lineColor: '#3C3F42',
        lineWidth: 2,
        title: {
          text: 'Distance [Kilometres]',
          margin: 20,
          style: {
            color: '#FFF',
            fontSize: '16px'
          }
        },
        labels: {
          style: {
            color: '#FFF',
            fontSize: '14px'
          }
        },
        gridLineDashStyle: 'Dash',
        gridLineColor: 'rgba(176, 176, 176, 0.20)',
        gridLineWidth: .6,
      },
      yAxis: [
        {
          lineColor: '#3C3F42',
          lineWidth: 2,
          tickInterval: 10,
          tickPixelInterval: 60,
          min: 0,
          max: 100,
          gridLineDashStyle: 'Dash',
          gridLineColor: '#FFF',
          gridLineWidth: .6,
          plotLines: [{
            color: '#212C38', // Use transparent color to hide the top grid line
            width: 1,
            value: 100, // Change this value to the maximum y value to hide the top grid line
            zIndex: 5 // Ensure the line is above the grid lines
          }],
          title: {
            text: 'Tire RUL %',
            style: {
              color: '#FFF',
              fontSize: '16px'
            }
          },
          labels: {
            style: {
              color: '#FFF',
              fontSize: '14px'
            }
          },
          plotBands: [
            {
              from: 50,
              to: 100,
              color: 'rgba(130, 255, 0, 0.2)',
            },
            {
              from: 20,
              to: 50,
              color: 'rgba(255, 214, 0, 0.2)',
            },
            {
              from: 10,
              to: 20,
              color: 'rgba(255, 128, 0, 0.2)',
            },
            {
              from: 0,
              to: 10,
              color: 'rgba(255, 10, 0, 0.2)',
            }
          ]
        },
        {
          title: {
            text: 'Tread Depth',
            rotation: 270,
            margin: 20,
            style: {
              color: '#FFF',
              fontSize: '16px'
            }
          },
          labels: {
            y: 26,
            style: {
              color: '#FFF',
              fontSize: '13px'
            }
          },
          tickPixelInterval: 60,
          gridLineWidth: 0,
          opposite: true,
          categories: ['0mm', '1mm', '2mm', '3mm', '4mm', '5mm', '6mm', '7mm', '8mm', '9mm', '10mm'],
          min: 0,
          max: 10,
        }
      ],

      series: [
        {
          type: 'line',
          name: 'Actual',
          marker: {
            symbol: 'circle',
            radius: 7,
            fillColor: 'rgba(255, 255, 255, 0.80)',
          },
          data: [
            [1000, 91],
            [7000, 75],
            [14000, 62],
            [24000, 51],
          ],
          color: '#8FBCFF',
          findNearestPointBy: 'xy',
          stickyTracking: false,
          yAxis: 0,
          animation: {
            duration: 800,
            defer: 0
          },
        },

        {
          type: 'line',
          name: 'Prediction',
          data: [
            [1000, 88],
            [7000, 70],
            [14000, 60],
            [24000, 45],
            [30000, 30],
            [45000, 9],
          ],
          color: '#E76C6C',
          marker: {
            enabled: false
          },
          enableMouseTracking: false,
          yAxis: 0,
          animation: {
            duration: 800,
            defer: 600
          },
        },

        {
          type: 'line',
          name: 'Standard',
          data: [
            [0, 95],
            [51000, 6],
          ],
          marker: {
            enabled: false
          },
          enableMouseTracking: false,
          color: '#FFF',
          dashStyle: 'Dash',
          yAxis: 0,
          animation: {
            duration: 800,
            defer: 1200
          },
        },

      ]
    }


    Highcharts.chart('tire-rul-graph-1', options);

  }

}


