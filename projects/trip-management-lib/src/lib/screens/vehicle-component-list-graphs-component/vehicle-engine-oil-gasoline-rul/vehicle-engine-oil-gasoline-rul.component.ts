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

  oilPresureEnum = 'Change_in_oil_pressure';
  oilTemperatureEnum = 'Change_in_oil_temperature';

  cycleArray = [];
  rulForm: FormGroup;
  selectedVehicleVin: any;
  componentRUL;
  remainingLifePercentage;


  graphOneActualDataArray = [];
  graphOnePredictionDataArray = [];
  graphOneStandardDataArray = [];
  graphOnePlotLineDataArray = [];
  graphOneServiceManualDataArray = [];
  chartTwoOilPresureData = [];
  chartThirdOilTemperatureData = [];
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
    this.getDataForPredictionVsActualRUL();
    this.getTemperatureRULData(cycle, vin);
  }

  createForm() {
    this.rulForm = this.formBuilder.group({
      selectedCycle: [''],
    });
  }

  onCycleChange() {
    console.log('selectedCycle -> ', this.rulForm.value.selectedCycle);
    this.getChartData(this.rulForm.value.selectedCycle.value, this.selectedVehicleVin);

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

  createPlotLineData() {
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

  // second graph Effects of Temperature on Tire RUL
  createGraphForTemperatureOnTireRUL(oilPresureData) {

    this.changeDetectorRef.detectChanges();

    let yAxisData = oilPresureData;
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

  // third graph Change in Oil Temperature
  createGraphForChangeInOilTemperature(oilTemperaturedata) {
    let yAxisData = oilTemperaturedata;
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


  createDataForTemperatureOnTireRUL(response, cycle) {
    let oilPresureObj = response.filter(ele => ele.labelValue	 === this.oilPresureEnum)[0]?.data;
    this.chartTwoOilPresureData = oilPresureObj[cycle];
    this.createGraphForTemperatureOnTireRUL(this.chartTwoOilPresureData);
  }

  createDataForChangeInTemperature(response, cycle) {
    let oilTemperatureObj = response.filter(ele => ele.labelValue	 === this.oilTemperatureEnum)[0]?.data;
    this.chartThirdOilTemperatureData = oilTemperatureObj[cycle];
    this.createGraphForChangeInOilTemperature(this.chartThirdOilTemperatureData);
  }

  createDataForTemperatureForMultipleCycle(response) {

    let oilPresureObj = response.filter(ele => ele.labelValue	 === this.oilPresureEnum)[0]?.data;
    let oilTemperatureObj = response.filter(ele => ele.labelValue	 === this.oilTemperatureEnum)[0]?.data;

    let cycleKeys = [...this.cycleArray.map(ele => ele.value)];
    cycleKeys.splice(0, 1);

    cycleKeys.forEach(element => {
      oilPresureObj[element].forEach(ele => {
        this.chartTwoOilPresureData.push(ele);
      });
      this.chartTwoOilPresureData.push([null, null]);

      oilTemperatureObj[element].forEach(ele => {
        this.chartThirdOilTemperatureData.push(ele);
      });
      this.chartThirdOilTemperatureData.push([null, null]);
    });

    this.chartTwoOilPresureData.length = this.chartTwoOilPresureData.length - 1;
    this.chartThirdOilTemperatureData.length = this.chartThirdOilTemperatureData.length - 1;
    this.createGraphForTemperatureOnTireRUL(this.chartTwoOilPresureData);
    this.createGraphForChangeInOilTemperature(this.chartThirdOilTemperatureData);
  }

  getTemperatureRULData(cycle, vin) {
    this.ngxSpinnerService.show();
    this.gasolineModelControllerService.getEDAResultUsingGET(cycle, vin).subscribe((response: any) => {

      console.log('response',response);
      
      if (this.rulForm.value.selectedCycle.value !== 'all') {
        this.createDataForTemperatureOnTireRUL(response, cycle);
        this.createDataForChangeInTemperature(response, cycle);
      } else {
        this.createDataForTemperatureForMultipleCycle(response);
      }
      this.ngxSpinnerService.hide();

    }, (error) => {
      this.ngxSpinnerService.hide();
    });
  }
}