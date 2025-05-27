import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import * as Highcharts from 'highcharts';
import { ChartDataManipulationService } from '../../../service/chart-data-manipulation.service';
import { GasolineModelControllerService } from 'api-lib';
import { NgxSpinnerService } from 'ngx-spinner';
import { TranslateService } from '@ngx-translate/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IntercomService } from 'common-lib';

@Component({
  selector: 'lib-vehicle-engine-oil-gasoline-rul',
  templateUrl: './vehicle-engine-oil-gasoline-rul.component.html',
  styleUrls: ['./vehicle-engine-oil-gasoline-rul.component.scss']
})
export class VehicleEngineOilGasolineRulComponent implements OnInit {
  actualEnum = 'ACTUAL';
  predictionEnum = 'PREDICTION';

  cycleArray = [];
  rulForm: FormGroup;
  selectedVehicleVin: any;
  componentRUL;
  remainingLifePercentage;


  graphOneActualDataArray = [];
  graphOnePredictionDataArray = [];
  graphOneStandardDataArray = [];
  graphOneServiceManualDataArray = [];
  routeSubscription: any;
  selectedCustomerSubscription: any;
  ALL_CYCLES: any;
  isFirstSubscribe: boolean = true;


  constructor(private formBuilder: FormBuilder,
    private gasolineModelControllerService: GasolineModelControllerService,
    private ngxSpinnerService: NgxSpinnerService,
    private translateService: TranslateService,
    private activatedRoute: ActivatedRoute,
    private changeDetectorRef: ChangeDetectorRef,
    private intercom: IntercomService,
    private router: Router,
    private chartDataManipulationService: ChartDataManipulationService
  ) {
    this.createForm();
  }

  ngOnInit(): void {
    this.routeSubscription = this.activatedRoute.queryParamMap.subscribe((params: any) => {
      this.selectedVehicleVin = params.get('vin');
      this.componentRUL = params.get('RUL');
      this.remainingLifePercentage = params.get('remainingLifePercentage');

      this.getCycleData(this.selectedVehicleVin);
    });

    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      if (data && data?.customerId) {
        if (this.isFirstSubscribe) {
          this.isFirstSubscribe = false;
        } else {
          this.router.navigateByUrl('/screens/vehicle-mgmt/vehicle-monitoring');
        }
      }

    });

  }

  ngAfterContentChecked(): void {
    this.ALL_CYCLES = this.translateService.instant('VEHICLE_MANAGEMENT.ENGINE_OIL_DIESEL.ALL_CYCLES');
  }

  getCycleData(vin) {
    this.gasolineModelControllerService.getCyclesUsingGET(vin).subscribe((response: any) => {
      // this.cycleArray = response;
      response.forEach(element => {
        let obj = {
          value: element,
          label: element
        }
        this.cycleArray.push(obj);
      });


      this.rulForm.patchValue({
        selectedCycle: this.cycleArray[0]
      });

      this.getChartData(this.rulForm.value.selectedCycle.value, this.selectedVehicleVin);

      this.cycleArray.unshift({
        value: 'all',
        label: this.ALL_CYCLES
      });
    }, (error) => {
      this.ngxSpinnerService.hide();
    });
  }

  getChartData(cycle, vin) {
    this.getDataForPredictionVsActualRUL(cycle, vin);
    this.createGraphOilPressureRUL();
    this.createGraphOilTemperatureRUL();

  }

  createForm() {
    this.rulForm = this.formBuilder.group({
      selectedCycle: [''],
    });
  }

  onCycleChange() {
    this.graphOneActualDataArray = [];
    this.graphOnePredictionDataArray = [];
    this.graphOneStandardDataArray = [];

    this.getChartData(this.rulForm.value.selectedCycle.value, this.selectedVehicleVin);

  }

  getDataForPredictionVsActualRUL(cycle, vin) {

    this.gasolineModelControllerService.getPredictionResultUsingGET(cycle, vin).subscribe(res => {
      console.log(res);

      if (this.rulForm.value.selectedCycle.value !== 'all') {
        this.createDataForChartOne(res, cycle);
      } else {
        this.createPredictionGraphDataForMultipleCycle(res);
      }

    });


  }

  createDataForChartOne(response, cycle) {
    this.graphOneActualDataArray =
      this.graphOnePredictionDataArray
    this.graphOneStandardDataArray

    let chartOneActualDataObj = response.filter(ele => ele.labelValue === this.actualEnum)[0]?.data;
    this.graphOneActualDataArray = chartOneActualDataObj[cycle];

    let chartOnePredictionDataObj = response.filter(ele => ele.labelValue === this.predictionEnum)[0]?.data;
    this.graphOnePredictionDataArray = chartOnePredictionDataObj[cycle];


    let xData = this.graphOnePredictionDataArray.map(ele => ele[0]);
    let maxOdometer = Math.max(...xData);
    let minOdometer = Math.min(...xData);
    this.graphOneStandardDataArray = [[minOdometer, 99], [maxOdometer, 1]];
    this.createGraphPredictionVsActualRUL(this.graphOneActualDataArray, this.graphOnePredictionDataArray, this.graphOneStandardDataArray);

  }

  createPredictionGraphDataForMultipleCycle(response) {
    let chartOneActualDataObj = response.filter(ele => ele.labelValue === this.actualEnum)[0]?.data;
    let chartOnePredictionDataObj = response.filter(ele => ele.labelValue === this.predictionEnum)[0]?.data;

    let cycleKeys = [...this.cycleArray.map(ele => ele.value)];
    cycleKeys.splice(0, 1);

    cycleKeys.forEach(element => {

      chartOneActualDataObj[element].forEach(ele => {
        this.graphOneActualDataArray.push(ele);
      });
      this.graphOneActualDataArray.push([null, null]);

      chartOnePredictionDataObj[element].forEach(ele => {
        this.graphOnePredictionDataArray.push(ele);
      });
      this.graphOnePredictionDataArray.push([null, null]);


      let xData = chartOnePredictionDataObj[element].map(ele => ele[0]);
      let maxOdometer = Math.max(...xData);
      let minOdometer = Math.min(...xData);
      this.graphOneStandardDataArray.push([minOdometer, 99]);
      this.graphOneStandardDataArray.push([maxOdometer, 1]);
      this.graphOneStandardDataArray.push([null, null]);

    });

    this.graphOneActualDataArray.length = this.graphOneActualDataArray.length - 1;
    this.graphOnePredictionDataArray.length = this.graphOnePredictionDataArray.length - 1;
    this.graphOneStandardDataArray.length = this.graphOneStandardDataArray.length - 1;


    this.createGraphPredictionVsActualRUL(this.graphOneActualDataArray, this.graphOnePredictionDataArray, this.graphOneStandardDataArray);

  }

  createGraphPredictionVsActualRUL(actualData, predictedData, chartOneStandardData) {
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
        },
        itemDistance:60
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
          formatter: function () {
            return this.value.toString();
          },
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
            text: 'Engine Oil life in %',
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
          data: actualData,
          color: '#8FBCFF',
          findNearestPointBy: 'xy',
          stickyTracking: false,
          yAxis: 0,
          animation: {
            duration: 800,
            defer: 0
          },
          custom: {
            xAxisLabelForTooltip: 'Odometer reading',
            yAxisLabelForTooltip: 'Engine Oil life',
          }
        },

        {
          type: 'line',
          name: 'Prediction',
          data: predictedData,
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
          data: chartOneStandardData,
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
        // {
        //   type: 'line',
        //   name: 'Service Manual',
        //   data: this.graphOneServiceManualDataArray,
        //   marker: {
        //     enabled: false
        //   },
        //   enableMouseTracking: false,
        //   color: '#B90700',
        //   dashStyle: 'Dash',
        //   lineWidth: 1,
        //   yAxis: 0,
        //   animation: {
        //     duration: 800,
        //     defer: 1200
        //   },
        // }

      ],
      tooltip: {
        headerFormat: '',
        formatter: function () {
          return `<span style="font-size: 14px; color: ${this.series.color};">&#9679;</span> ` +
            `<span style="font-size: 14px;">${this.series.options.custom.yAxisLabelForTooltip}: <b>${Highcharts.numberFormat(this.y, 2)} %</b></span><br>` +
            `<span style="font-size: 14px; color: ${this.series.color};">&#9679;</span> ` +
            `<span style="font-size: 14px;">${this.series.options.custom.xAxisLabelForTooltip}: <b>${this.x} Km </b></span>`;
        }
      }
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
        },
        itemDistance:60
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
          data: this.chartDataManipulationService.getLinearRegressionData(yAxisData, 2, 0),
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
        },
        itemDistance:60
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
          data: this.chartDataManipulationService.getLinearRegressionData(yAxisData, 2, 0),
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