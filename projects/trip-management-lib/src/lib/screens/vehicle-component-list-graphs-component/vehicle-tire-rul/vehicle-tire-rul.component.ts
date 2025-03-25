import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import * as Highcharts from 'highcharts';

@Component({
  selector: 'lib-vehicle-tire-rul',
  templateUrl: './vehicle-tire-rul.component.html',
  styleUrls: ['./vehicle-tire-rul.component.scss']
})
export class VehicleTireRulComponent implements OnInit {

  cycleArray = ['Cycle 1', 'Cycle 2', 'Cycle 3', 'Cycle 4'];
  tireArray = ['Tire 1', 'Tire 2', 'Tire 3', 'Tire 4'];
  rulForm: FormGroup;

  constructor(private formBuilder: FormBuilder) { }

  ngOnInit(): void {
    this.createForm();
    this.getChartData();
  }

  getChartData(){
    this.createGraphPredictionVsActualRUL();
    this.createGraphTemperatureTireRUL();
  }

  createForm() {
    this.rulForm = this.formBuilder.group({
      selectedCycle: [''],
      selectedTire: ['',],
    });
  }

  onCycleChange(){
    console.log('selectedCycle -> ',this.rulForm.value.selectedCycle);
    this.getChartData();

  }

  onTireChange(){
    console.log('selectedTire -> ',this.rulForm.value.selectedTire);
    this.getChartData();

  }

  createGraphPredictionVsActualRUL() {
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
            lineColor: '#8FBCFF',
            lineWidth: 1,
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

  createGraphTemperatureTireRUL() {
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
        gridLineColor: 'rgba(176, 176, 176, 0.15)',
        gridLineWidth: .6,
      },
      yAxis: [
        {
          lineColor: '#3C3F42',
          lineWidth: 2,
          tickInterval: 10,
          min: 0,
          max: 100,
          endOnTick: false,
          startOnTick: true,
          gridLineDashStyle: 'Dash',
          gridLineColor: '#FFF',
          gridLineWidth: .6,
          plotLines: [{
            color: '#212C38',
            width: 1,
            value: 100,
            zIndex: 5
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
        },
        {
          title: {
            text: 'Tire Temperature (°C)',
            rotation: 270,
            margin: 30,
            style: {
              color: '#FFF',
              fontSize: '16px'
            }
          },
          labels: {
            // y: 26,
            style: {
              color: '#FFF',
              fontSize: '13px'
            }
          },
          // tickPixelInterval: 60,
          tickInterval: 10,
          gridLineWidth: 0,
          opposite: true,
          categories: ['30', '40', '50', '60', '70', '80', '90', '100', '110', '120', '130'],
          min: 30,
          max: 130,
          endOnTick: false,
          startOnTick: true
        }
      ],

      series: [
        {
          type: 'line',
          name: 'Actual RUL%',
          data: [
            [0, 98],
            [10000, 65],
            [20000, 47],
            [30000, 38],
            [40000, 25],
            [50000, 15],
            [55000, 8],
          ],
          marker: {
            enabled: false
          },
          enableMouseTracking: false,
          color: '#0676ED',
          yAxis: 0,
          animation: {
            duration: 800,
            defer: 1200
          },
        },

        {
          type: 'line',
          name: 'Tire Temperature',
          data: [
            [0, 38],
            [15000, 58],
            [27000, 72],
            [35000, 85],
            [50000, 109],
            [55000, 120],
          ],
          color: '#FFF',
          marker: {
            enabled: false
          },
          enableMouseTracking: false,
          yAxis: 1,
          animation: {
            duration: 800,
            defer: 600
          },
        }
      ]
    }


    Highcharts.chart('tire-rul-graph-2', options);

  }
}

