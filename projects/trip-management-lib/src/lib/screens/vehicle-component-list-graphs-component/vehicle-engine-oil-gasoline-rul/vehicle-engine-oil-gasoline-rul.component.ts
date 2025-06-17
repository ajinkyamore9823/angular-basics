import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import * as Highcharts from 'highcharts';
import { ChartDataManipulationService } from '../../../service/chart-data-manipulation.service';
import { GasolineModelControllerService, VehicleResourceService } from 'api-lib';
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

  oilPresureEnum = 'Change_in_oil_pressure';
  oilTemperatureEnum = 'Change_in_oil_temperature';

  kmEnum = 'kilometres';
  milesEnum = 'miles';
  fahrenheitEnum = 'fahrenheit';
  celsiusEnum = 'celsius';

  chartDistanceLabel;
  chartDistanceLabelSmall;
  chartTemperatureLabel;
  chartTemperatureLabelSmall;

  cycleArray = [];
  rulForm: FormGroup;
  selectedVehicleVin: any;
  componentRUL;
  remainingLifePercentage;
  vehicleId;
  componentName;
  componentData: any;
  userPrefUnitDistance;
  userPrefUnitTemperature;


  graphOneActualDataArray = [];
  graphOnePredictionDataArray = [];
  graphOneStandardDataArray = [];
  graphOneServiceManualDataArray = [];
  chartTwoOilPresureData = [];
  chartThirdOilTemperatureData = [];
  routeSubscription: any;
  selectedCustomerSubscription: any;
  isFirstSubscribe: boolean = true;

  ALL_CYCLES: any;
  ODOMETER_READING_KILOMETERS: any;
  ENGINE_OIL_LIFE_IN_PERCENT: any;
  ACTUAL: any;
  ODOMETER_READING: any;
  ENGINE_OIL_LIFE: any;
  PREDICTION: any;
  STANDARD: any;
  ODOMETER_READING_MILES: any;
  KM_SMALL_LABEL: any;
  MILES_SMALL_LABEL: any;
  OIL_PRESSURE_IN_PERCENTAGE: any;
  OIL_PRESSURE: any;
  TREND_LINE: any;
  OIL_TEMPERATURE_IN_C: any;
  OIL_TEMPERATURE_IN_F: any;

  OIL_TEMPERATURE: any;
  CELSIUS_SMALL_LABEL: any;
  FAHRENHEIT_SMALL_LABEL: any;
  ACTUAL_ODOMETER_READING: any;
  PREDICTION_ODOMETER_READING: any;


  constructor(private formBuilder: FormBuilder,
    private gasolineModelControllerService: GasolineModelControllerService,
    private ngxSpinnerService: NgxSpinnerService,
    private translateService: TranslateService,
    private activatedRoute: ActivatedRoute,
    private changeDetectorRef: ChangeDetectorRef,
    private intercom: IntercomService,
    private router: Router,
    private chartDataManipulationService: ChartDataManipulationService,
    private vehicleResourceService: VehicleResourceService
  ) {
    this.createForm();
  }

  ngOnInit(): void {
    this.routeSubscription = this.activatedRoute.queryParamMap.subscribe((params: any) => {
      this.selectedVehicleVin = params.get('vin');
      this.componentRUL = params.get('RUL');
      this.remainingLifePercentage = params.get('remainingLifePercentage');
      this.vehicleId = params.get('vehicleId');
      this.componentName = params.get('selectedRulComponent');


      this.getCycleData(this.selectedVehicleVin);
    });

    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      if (data && data?.customerId) {

        this.getComponentRULData(data.customerId);
        if (this.isFirstSubscribe) {
          this.isFirstSubscribe = false;
        } else {
          this.router.navigateByUrl('/screens/vehicle-mgmt/vehicle-monitoring');
        }
      }

    });

  }

  ngAfterContentChecked(): void {
    this.ALL_CYCLES = this.translateService.instant('VEHICLE_MANAGEMENT.COMMON_RUL.ALL_CYCLES');
    this.ODOMETER_READING_MILES = this.translateService.instant('VEHICLE_MANAGEMENT.COMMON_RUL.ODOMETER_READING_MILES');
    this.ODOMETER_READING_KILOMETERS = this.translateService.instant('VEHICLE_MANAGEMENT.COMMON_RUL.ODOMETER_READING_KILOMETERS');
    this.KM_SMALL_LABEL = this.translateService.instant('VEHICLE_MANAGEMENT.COMMON_RUL.KM_SMALL_LABEL');
    this.MILES_SMALL_LABEL = this.translateService.instant('VEHICLE_MANAGEMENT.COMMON_RUL.MILES_SMALL_LABEL');
    this.ENGINE_OIL_LIFE_IN_PERCENT = this.translateService.instant('VEHICLE_MANAGEMENT.COMMON_RUL.ENGINE_OIL_LIFE_IN_PERCENT');
    this.ACTUAL = this.translateService.instant('VEHICLE_MANAGEMENT.COMMON_RUL.ACTUAL');
    this.ODOMETER_READING = this.translateService.instant('VEHICLE_MANAGEMENT.COMMON_RUL.ODOMETER_READING');
    this.ACTUAL_ODOMETER_READING = this.translateService.instant('VEHICLE_MANAGEMENT.COMMON_RUL.ACTUAL_ODOMETER_READING');
    this.PREDICTION_ODOMETER_READING = this.translateService.instant('VEHICLE_MANAGEMENT.COMMON_RUL.PREDICTION_ODOMETER_READING');
    this.ENGINE_OIL_LIFE = this.translateService.instant('VEHICLE_MANAGEMENT.COMMON_RUL.ENGINE_OIL_LIFE');
    this.PREDICTION = this.translateService.instant('VEHICLE_MANAGEMENT.COMMON_RUL.PREDICTION');
    this.STANDARD = this.translateService.instant('VEHICLE_MANAGEMENT.COMMON_RUL.STANDARD');

    this.OIL_PRESSURE_IN_PERCENTAGE = this.translateService.instant('VEHICLE_MANAGEMENT.ENGINE_OIL_GASOLINE.OIL_PRESSURE_IN_PERCENTAGE');
    this.OIL_PRESSURE = this.translateService.instant('VEHICLE_MANAGEMENT.ENGINE_OIL_GASOLINE.OIL_PRESSURE');
    this.TREND_LINE = this.translateService.instant('VEHICLE_MANAGEMENT.ENGINE_OIL_GASOLINE.TREND_LINE');
    this.OIL_TEMPERATURE = this.translateService.instant('VEHICLE_MANAGEMENT.ENGINE_OIL_GASOLINE.OIL_TEMPERATURE');
    this.OIL_TEMPERATURE_IN_C = this.translateService.instant('VEHICLE_MANAGEMENT.ENGINE_OIL_GASOLINE.OIL_TEMPERATURE_IN_C');
    this.OIL_TEMPERATURE_IN_F = this.translateService.instant('VEHICLE_MANAGEMENT.ENGINE_OIL_GASOLINE.OIL_TEMPERATURE_IN_F');
    this.CELSIUS_SMALL_LABEL = this.translateService.instant('VEHICLE_MANAGEMENT.COMMON_RUL.CELSIUS_SMALL_LABEL');
    this.FAHRENHEIT_SMALL_LABEL = this.translateService.instant('VEHICLE_MANAGEMENT.COMMON_RUL.FAHRENHEIT_SMALL_LABEL')

  }

  getComponentRULData(customerId) {
    this.vehicleResourceService.getVehicleComponentsByVehicleIdUsingGET(customerId, this.vehicleId, 1, undefined, undefined, this.componentName).subscribe((res: any) => {

      this.componentData = res.componentDetailsDTO[0];
      this.userPrefUnitDistance = res.userPrefUnitDTO.userPrefUnitDTO.DISTANCE;
      this.chartDistanceLabel = this.userPrefUnitDistance == this.kmEnum ? this.ODOMETER_READING_KILOMETERS : this.ODOMETER_READING_MILES;
      this.chartDistanceLabelSmall = this.userPrefUnitDistance == this.kmEnum ? this.KM_SMALL_LABEL : this.MILES_SMALL_LABEL;

      this.userPrefUnitTemperature = res.userPrefUnitDTO.userPrefUnitDTO.TEMPERATURE;
      this.chartTemperatureLabel = this.userPrefUnitTemperature == this.fahrenheitEnum ? this.OIL_TEMPERATURE_IN_F : this.OIL_TEMPERATURE_IN_C;
      this.chartTemperatureLabelSmall = this.userPrefUnitTemperature == this.fahrenheitEnum ? this.FAHRENHEIT_SMALL_LABEL : this.CELSIUS_SMALL_LABEL;
    })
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
    this.getTemperatureRULData(cycle, vin);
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
    this.chartTwoOilPresureData = [];
    this.chartThirdOilTemperatureData = [];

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
    this.changeDetectorRef.detectChanges();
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
        itemDistance: 60
      },
      xAxis: {
        lineColor: '#3C3F42',
        lineWidth: 2,
        title: {
          text: this.chartDistanceLabel,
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
            text: this.ENGINE_OIL_LIFE_IN_PERCENT,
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
          name: this.ACTUAL,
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
            xAxisLabelForTooltip: this.ACTUAL_ODOMETER_READING,
            yAxisLabelForTooltip: this.ENGINE_OIL_LIFE,
            chartDistanceLabelSmall: this.chartDistanceLabelSmall
          }
        },

        {
          type: 'line',
          name: this.PREDICTION,
          data: predictedData,
          color: '#E76C6C',
          marker: {
            symbol: 'circle',
            radius: 7,
            fillColor: 'rgba(255, 255, 255, 0.80)',
            lineColor: '#E76C6C',
            lineWidth: 1,
          },
          findNearestPointBy: 'xy',
          stickyTracking: false,
          yAxis: 0,
          animation: {
            duration: 800,
            defer: 600
          },
          custom: {
            xAxisLabelForTooltip: this.PREDICTION_ODOMETER_READING,
            yAxisLabelForTooltip: this.ENGINE_OIL_LIFE,
            chartDistanceLabelSmall: this.chartDistanceLabelSmall
          }
        },

        {
          type: 'line',
          name: this.STANDARD,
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
      ],
      tooltip: {
        headerFormat: '',
        formatter: function () {
          return `<span style="font-size: 14px; color: ${this.series.color};">&#9679;</span> ` +
            `<span style="font-size: 14px;">${this.series.options.custom.yAxisLabelForTooltip}: <b>${Highcharts.numberFormat(this.y, 2)} %</b></span><br>` +
            `<span style="font-size: 14px; color: ${this.series.color};">&#9679;</span> ` +
            `<span style="font-size: 14px;">${this.series.options.custom.xAxisLabelForTooltip}: <b>${Highcharts.numberFormat(parseFloat(this.x.toString()), 0, undefined, ',')} ${this.series.options.custom.chartDistanceLabelSmall} </b></span>`;
        }
      }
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
        },
        itemDistance: 60
      },
      xAxis: {
        lineColor: '#3C3F42',
        lineWidth: 2,
        title: {
          text: this.chartDistanceLabel,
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
            text: this.OIL_PRESSURE_IN_PERCENTAGE,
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
          name: this.OIL_PRESSURE,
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
          custom: {
            xAxisLabelForTooltip: this.ODOMETER_READING,
            yAxisLabelForTooltip: this.OIL_PRESSURE,
            chartDistanceLabelSmall: this.chartDistanceLabelSmall
          }
        },
        {
          type: 'line',
          name: this.TREND_LINE,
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
      ],
      tooltip: {
        headerFormat: '',
        formatter: function () {
          return `<span style="font-size: 14px; color: ${this.series.color};">&#9679;</span> ` +
            `<span style="font-size: 14px;">${this.series.options.custom.yAxisLabelForTooltip}: <b>${Highcharts.numberFormat(this.y, 2)} %</b></span><br>` +
            `<span style="font-size: 14px; color: ${this.series.color};">&#9679;</span> ` +
            `<span style="font-size: 14px;">${this.series.options.custom.xAxisLabelForTooltip}: <b>${Highcharts.numberFormat(parseFloat(this.x.toString()), 0, undefined, ',')} ${this.series.options.custom.chartDistanceLabelSmall} </b></span>`;
        }
      }
    }


    Highcharts.chart('engine-gasoline-rul-graph-2', options);

  }

  // third graph Change in Oil Temperature
  createGraphForChangeInOilTemperature(oilTemperaturedata) {
    this.changeDetectorRef.detectChanges();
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
        },
        itemDistance: 60
      },
      xAxis: {
        lineColor: '#3C3F42',
        lineWidth: 2,
        title: {
          text: this.chartDistanceLabel,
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
            text: this.chartTemperatureLabel,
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
          name: this.OIL_TEMPERATURE,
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
          custom: {
            xAxisLabelForTooltip: this.ODOMETER_READING,
            yAxisLabelForTooltip: this.OIL_TEMPERATURE,
            chartDistanceLabelSmall: this.chartDistanceLabelSmall,
            chartTemperatureLabelSmall: this.chartTemperatureLabelSmall
          }
        },
        {
          type: 'line',
          name: this.TREND_LINE,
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
      ],
      tooltip: {
        headerFormat: '',
        formatter: function () {
          return `<span style="font-size: 14px; color: ${this.series.color};">&#9679;</span> ` +
            `<span style="font-size: 14px;">${this.series.options.custom.yAxisLabelForTooltip}: <b>${Highcharts.numberFormat(this.y, 2)} ${this.series.options.custom.chartTemperatureLabelSmall}</b></span><br>` +
            `<span style="font-size: 14px; color: ${this.series.color};">&#9679;</span> ` +
            `<span style="font-size: 14px;">${this.series.options.custom.xAxisLabelForTooltip}: <b>${Highcharts.numberFormat(parseFloat(this.x.toString()), 0, undefined, ',')} ${this.series.options.custom.chartDistanceLabelSmall} </b></span>`;
        }
      }
    }


    Highcharts.chart('engine-gasoline-rul-graph-3', options);

  }


  createDataForTemperatureOnTireRUL(response, cycle) {
    let oilPresureObj = response.filter(ele => ele.labelValue === this.oilPresureEnum)[0]?.data;
    this.chartTwoOilPresureData = oilPresureObj[cycle];
    this.createGraphForTemperatureOnTireRUL(this.chartTwoOilPresureData);
  }

  createDataForChangeInTemperature(response, cycle) {
    let oilTemperatureObj = response.filter(ele => ele.labelValue === this.oilTemperatureEnum)[0]?.data;
    this.chartThirdOilTemperatureData = oilTemperatureObj[cycle];
    this.createGraphForChangeInOilTemperature(this.chartThirdOilTemperatureData);
  }

  createDataForTemperatureForMultipleCycle(response) {

    let oilPresureObj = response.filter(ele => ele.labelValue === this.oilPresureEnum)[0]?.data;
    let oilTemperatureObj = response.filter(ele => ele.labelValue === this.oilTemperatureEnum)[0]?.data;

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

  checkRulProgressColor(percentage) {
    if (percentage > 50) {
      return "green-color-div";
    } else if (percentage > 20 && percentage < 51) {
      return "yellow-color-div";
    } else if (percentage >= 10 && percentage <= 20) {
      return "orange-color-div";
    } else {
      return "red-color-div";
    }
  }
}