import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import * as Highcharts from 'highcharts';

@Component({
  selector: 'lib-vehicle-engine-oil-gasoline-rul',
  templateUrl: './vehicle-engine-oil-gasoline-rul.component.html',
  styleUrls: ['./vehicle-engine-oil-gasoline-rul.component.scss']
})
export class VehicleEngineOilGasolineRulComponent implements OnInit {

  cycleArray = ['Cycle 1', 'Cycle 2', 'Cycle 3', 'Cycle 4'];
  rulForm: FormGroup;

  graphOneActualDataArray = [];
  graphOnePredictionDataArray = [];
  graphOneStandardDataArray = [];
  graphOnePlotLineDataArray = [];
  graphOneServiceManualDataArray = [];


  constructor(private formBuilder: FormBuilder) { }

  ngOnInit(): void {
    this.createForm();
    this.getChartData();
  }

  getChartData() {
    this.getDataForPredictionVsActualRUL();
    this.createGraphOilPressureRUL();
    this.createGraphOilTemperatureRUL();

  }

  createForm() {
    this.rulForm = this.formBuilder.group({
      selectedCycle: [''],
    });
  }

  onCycleChange() {
    console.log('selectedCycle -> ', this.rulForm.value.selectedCycle);
    this.getChartData();

  }

  getDataForPredictionVsActualRUL() {
    this.graphOneActualDataArray = [
      [1000, 91],
      [7000, 75],
      [14000, 62],
      [24000, 51],
      [null, null],
      [25000, 91],
      [31000, 75],
      [37000, 62],
      [45000, 51]
    ];
    this.graphOnePredictionDataArray = [
      [1000, 88],
      [7000, 70],
      [14000, 60],
      [24000, 45],
      [30000, 30],
      [45000, 9]
    ];
    this.graphOneStandardDataArray = [
      [0, 95],
      [51000, 6]
    ];
    this.graphOnePlotLineDataArray = [17000, 30000, 45000];
    this.createPlotLineData();

    this.createGraphPredictionVsActualRUL();
  }

  createPlotLineData(){
    this.graphOnePlotLineDataArray.forEach(element => {
      this.graphOneServiceManualDataArray.push([element, 0]);
      this.graphOneServiceManualDataArray.push([element, 100]);
      this.graphOneServiceManualDataArray.push([null, null]);
    });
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
          data: this.graphOneActualDataArray,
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
          data: this.graphOnePredictionDataArray,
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
          data: this.graphOneStandardDataArray,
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
        {
          type: 'line',
          name: 'Service Manual',
          data: this.graphOneServiceManualDataArray,
          marker: {
            enabled: false
          },
          enableMouseTracking: false,
          color: '#B90700',
          dashStyle: 'Dash',
          lineWidth: 1,
          yAxis: 0,
          animation: {
            duration: 800,
            defer: 1200
          },
        }

      ]
    }


    Highcharts.chart('engine-gasoline-rul-graph-1', options);

  }

  createGraphOilPressureRUL() {

    let yAxisData = [[0, 73.0], [50, 72.6], [100, 73.2], [150, 73.8], [200, 73.3], [250, 74.1], [300, 73.6], [350, 74.4], [400, 74.0], [450, 73.5], [500, 74.2], [550, 73.9], [600, 74.6], [650, 74.1], [700, 73.7], [750, 73.2], [800, 74.0], [850, 73.5], [900, 74.3], [950, 73.9], [1000, 73.4], [1050, 74.2], [1100, 73.7], [1150, 74.5], [1200, 74.0], [1250, 73.5], [1300, 74.1], [1350, 73.6], [1400, 74.4], [1450, 73.9], [1500, 73.4], [1550, 74.3], [1600, 73.7], [1650, 74.2], [1700, 73.5], [1750, 74.0], [1800, 73.6], [1850, 74.5], [1900, 73.9], [1950, 73.4], [2000, 74.2], [2050, 73.7], [2100, 74.1], [2150, 73.5], [2200, 74.4], [2250, 73.8], [2300, 74.3], [2350, 73.6], [2400, 74.0], [2450, 73.5], [2500, 74.2], [2550, 73.7], [2600, 74.5], [2650, 73.9], [2700, 73.4], [2750, 74.1], [2800, 73.6], [2850, 74.4], [2900, 73.8], [2950, 74.2], [3000, 73.5], [3050, 74.3], [3100, 73.7], [3150, 74.0], [3200, 73.6], [3250, 74.5], [3300, 73.9], [3350, 73.4], [3400, 74.2], [3450, 73.7], [3500, 74.1], [3550, 73.5], [3600, 74.4], [3650, 73.8], [3700, 74.3], [3750, 73.6], [3800, 74.0], [3850, 73.5], [3900, 74.2], [3950, 73.7], [4000, 74.5], [4050, 73.9], [4100, 73.4], [4150, 74.1], [4200, 73.6], [4250, 74.4], [4300, 73.8], [4350, 74.2], [4400, 73.5], [4450, 74.3], [4500, 73.7], [4550, 74.0], [4600, 73.6], [4650, 74.5], [4700, 73.9], [4750, 73.4], [4800, 74.2], [4850, 73.7], [4900, 74.1], [4950, 73.5], [5000, 74.4]];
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
          // tickInterval: 10,
          // min: 0,
          // max: 100,
          // endOnTick: false,
          // startOnTick: true,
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
            text: 'Oil Pressure in %',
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
        // {
        //   title: {
        //     text: 'Tire Temperature (°C)',
        //     rotation: 270,
        //     margin: 30,
        //     style: {
        //       color: '#FFF',
        //       fontSize: '16px'
        //     }
        //   },
        //   labels: {
        //     // y: 26,
        //     style: {
        //       color: '#FFF',
        //       fontSize: '13px'
        //     }
        //   },
        //   // tickPixelInterval: 60,
        //   tickInterval: 10,
        //   gridLineWidth: 0,
        //   opposite: true,
        //   categories: ['30', '40', '50', '60', '70', '80', '90', '100', '110', '120', '130'],
        //   min: 30,
        //   max: 130,
        //   endOnTick: false,
        //   startOnTick: true
        // }
      ],

      series: [

        {
          id: 'Oil',
          type: 'line',
          name: 'Oil Pressure',
          data: yAxisData,
          color: '#FFF',
          marker: {
            enabled: true
          },
          enableMouseTracking: true,
          stickyTracking: false,
          yAxis: 0,
          animation: {
            duration: 800,
            defer: 600
          },
        },
        {
          type: 'line',
          name: 'Trend-line',
          data: _linear(yAxisData, 2, 0),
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
        }
      ]
    }


    Highcharts.chart('engine-gasoline-rul-graph-2', options);

  }

  createGraphOilTemperatureRUL() {
    let yAxisData = [[0, 73.0], [50, 72.6], [100, 73.2], [150, 73.8], [200, 73.3], [250, 74.1], [300, 73.6], [350, 74.4], [400, 74.0], [450, 73.5], [500, 74.2], [550, 73.9], [600, 74.6], [650, 74.1], [700, 73.7], [750, 73.2], [800, 74.0], [850, 73.5], [900, 74.3], [950, 73.9], [1000, 73.4], [1050, 74.2], [1100, 73.7], [1150, 74.5], [1200, 74.0], [1250, 73.5], [1300, 74.1], [1350, 73.6], [1400, 74.4], [1450, 73.9], [1500, 73.4], [1550, 74.3], [1600, 73.7], [1650, 74.2], [1700, 73.5], [1750, 74.0], [1800, 73.6], [1850, 74.5], [1900, 73.9], [1950, 73.4], [2000, 74.2], [2050, 73.7], [2100, 74.1], [2150, 73.5], [2200, 74.4], [2250, 73.8], [2300, 74.3], [2350, 73.6], [2400, 74.0], [2450, 73.5], [2500, 74.2], [2550, 73.7], [2600, 74.5], [2650, 73.9], [2700, 73.4], [2750, 74.1], [2800, 73.6], [2850, 74.4], [2900, 73.8], [2950, 74.2], [3000, 73.5], [3050, 74.3], [3100, 73.7], [3150, 74.0], [3200, 73.6], [3250, 74.5], [3300, 73.9], [3350, 73.4], [3400, 74.2], [3450, 73.7], [3500, 74.1], [3550, 73.5], [3600, 74.4], [3650, 73.8], [3700, 74.3], [3750, 73.6], [3800, 74.0], [3850, 73.5], [3900, 74.2], [3950, 73.7], [4000, 74.5], [4050, 73.9], [4100, 73.4], [4150, 74.1], [4200, 73.6], [4250, 74.4], [4300, 73.8], [4350, 74.2], [4400, 73.5], [4450, 74.3], [4500, 73.7], [4550, 74.0], [4600, 73.6], [4650, 74.5], [4700, 73.9], [4750, 73.4], [4800, 74.2], [4850, 73.7], [4900, 74.1], [4950, 73.5], [5000, 74.4]];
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
          // tickInterval: 10,
          // min: 0,
          // max: 100,
          // endOnTick: false,
          // startOnTick: true,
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
            text: 'Oil Temperature in °C',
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
        // {
        //   title: {
        //     text: 'Tire Temperature (°C)',
        //     rotation: 270,
        //     margin: 30,
        //     style: {
        //       color: '#FFF',
        //       fontSize: '16px'
        //     }
        //   },
        //   labels: {
        //     // y: 26,
        //     style: {
        //       color: '#FFF',
        //       fontSize: '13px'
        //     }
        //   },
        //   // tickPixelInterval: 60,
        //   tickInterval: 10,
        //   gridLineWidth: 0,
        //   opposite: true,
        //   categories: ['30', '40', '50', '60', '70', '80', '90', '100', '110', '120', '130'],
        //   min: 30,
        //   max: 130,
        //   endOnTick: false,
        //   startOnTick: true
        // }
      ],

      series: [

        {
          type: 'line',
          name: 'Oil Pressure',
          data: yAxisData,
          color: '#FFF',
          marker: {
            enabled: true
          },
          enableMouseTracking: true,
          stickyTracking: false,
          yAxis: 0,
          animation: {
            duration: 800,
            defer: 600
          },
        },
        {
          type: 'line',
          name: 'Trend-line',
          data: [
            [10, 73.5],
            [5000, 74.7],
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


    Highcharts.chart('engine-gasoline-rul-graph-3', options);

  }
}



function getTrendLine(data) {
  const n = data.length;

  let sumX = 0,
    sumY = 0,
    sumXY = 0,
    sumX2 = 0;

  // Calculate the sums needed for linear regression
  for (let i = 0; i < n; i++) {
    const [x, y] = data[i];
    sumX += x;
    sumY += y;
    sumXY += x * y;
    sumX2 += x ** 2;
  }

  // Calculate the slope of the trend line
  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX ** 2);

  // Calculate the intercept of the trend line
  const intercept = (sumY - slope * sumX) / n;

  const trendline = []; // Array to store the trend line data points

  // Find the minimum and maximum x-values from the scatter plot data
  const minX = Math.min(...data.map(([x]) => x));
  const maxX = Math.max(...data.map(([x]) => x));

  // Calculate the corresponding y-values for the trend line using the slope
  // and intercept
  trendline.push([minX, minX * slope + intercept]);
  trendline.push([maxX, maxX * slope + intercept]);

  return trendline;
}



function _linear(data, decimalPlaces, extrapolate) {
  var sum = [0, 0, 0, 0, 0], n = 0, results = [], N = data.length;

  for (; n < data.length; n++) {
    if (data[n]['x'] != null) {
      data[n][0] = data[n].x;
      data[n][1] = data[n].y;
    }
    if (data[n][1] != null) {
      sum[0] += data[n][0]; //Σ(X)
      sum[1] += data[n][1]; //Σ(Y)
      sum[2] += data[n][0] * data[n][0]; //Σ(X^2)
      sum[3] += data[n][0] * data[n][1]; //Σ(XY)
      sum[4] += data[n][1] * data[n][1]; //Σ(Y^2)
    } else {
      N -= 1;
    }
  }

  var gradient = (N * sum[3] - sum[0] * sum[1]) / (N * sum[2] - sum[0] * sum[0]);
  var intercept = (sum[1] / N) - (gradient * sum[0]) / N;
  // var correlation = (N * sum[3] - sum[0] * sum[1]) / Math.sqrt((N * sum[2] - sum[0] * sum[0]) * (N * sum[4] - sum[1] * sum[1]));

  var resultLength = data.length + extrapolate;
  var step = data[data.length - 1][0] - data[data.length - 2][0];

  for (var i = 0, len = resultLength; i < len; i++) {
    var answer = 0;
    if (typeof data[i] !== 'undefined') {
      var x = data[i][0];
    } else {
      var x = data[data.length - 1][0] + (i - data.length) * step;
    }

    var coorY = x * gradient + intercept;
    if (decimalPlaces)
      coorY = parseFloat(coorY.toFixed(decimalPlaces));
    var coordinate = [x, coorY];
    results.push(coordinate);
  }

  results.sort(function (a, b) {
    if (a[0] > b[0]) {
      return 1;
    }
    if (a[0] < b[0]) {
      return -1;
    }
    return 0;
  });

  var string = 'y = ' + Math.round(gradient * 100) / 100 + 'x + ' + Math.round(intercept * 100) / 100;
  // return {equation: [gradient, intercept], points: results, string: string};
  return results
}