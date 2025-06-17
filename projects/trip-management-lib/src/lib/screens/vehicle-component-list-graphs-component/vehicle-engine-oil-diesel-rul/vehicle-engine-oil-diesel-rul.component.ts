import { AfterContentChecked, ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import * as Highcharts from 'highcharts';
import { DieselModelControllerService, VehicleResourceService } from 'api-lib';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { IntercomService } from 'common-lib';

@Component({
  selector: 'lib-vehicle-engine-oil-diesel-rul',
  templateUrl: './vehicle-engine-oil-diesel-rul.component.html',
  styleUrls: ['./vehicle-engine-oil-diesel-rul.component.scss']
})
export class VehicleEngineOilDieselRulComponent implements OnInit, AfterContentChecked, OnDestroy {
  actualEnum = 'ACTUAL';
  predictionEnum = 'PREDICTION';
  ambientEnum = 'Ambient_Temperature';
  engineOilEnum = 'Engine_Oil_Life';
  regenerationEnum = 'Regeneration_Duration';

  kmEnum = 'kilometres';
  milesEnum = 'miles';
  fahrenheitEnum = 'fahrenheit';
  celsiusEnum = 'celsius';

  chartDistanceLabel;
  chartDistanceLabelSmall;
  chartTemperatureLabel;
  chartTemperatureLabelSmall;
  vehicleId;
  componentName;



  cycleArray = [];
  rulForm: FormGroup;
  selectedVehicleVin: any;
  componentRUL;
  remainingLifePercentage;

  chartOneActualData = [];
  chartOnePredictionData = [];
  chartOneStandardData = [];
  chartTwoEngineOilData = [];
  chartTwoAmbientTemperatureData = [];
  chartTwoRegenerationData = [];

  componentData: any;
  userPrefUnitDistance;
  userPrefUnitTemperature;


  ALL_CYCLES: any;
  ODOMETER_READING_KILOMETERS: any;
  ODOMETER_READING_MILES: any;
  KM_SMALL_LABEL: any;
  MILES_SMALL_LABEL: any;

  ENGINE_OIL_LIFE_IN_PERCENT: any;
  ACTUAL: any;
  ODOMETER_READING: any;
  ENGINE_OIL_LIFE: any;
  PREDICTION: any;
  STANDARD: any;
  REGENERATION_DURATION_SEC: any;
  AMBIENT_TEMPERATURE_IN_C: any;
  AMBIENT_TEMPERATURE_IN_F: any;
  AMBIENT_TEMPERATURE: any;
  SERVICE_MANUAL: any;
  selectedCustomerSubscription: Subscription;
  routeSubscription: Subscription;
  isFirstSubscribe = true;
  FAHRENHEIT_SMALL_LABEL: any;
  CELSIUS_SMALL_LABEL: any;
  ACTUAL_ODOMETER_READING: any;
  PREDICTION_ODOMETER_READING: any;


  constructor(private formBuilder: FormBuilder,
    private dieselModelControllerService: DieselModelControllerService,
    private ngxSpinnerService: NgxSpinnerService,
    private translateService: TranslateService,
    private activatedRoute: ActivatedRoute,
    private changeDetectorRef: ChangeDetectorRef,
    private intercom: IntercomService,
    private vehicleResourceService: VehicleResourceService,
    private router: Router) {
    this.createForm();
  }

  ngOnDestroy(): void {
    if (this.routeSubscription) {
      this.routeSubscription.unsubscribe();
    }
    if (this.selectedCustomerSubscription) {
      this.selectedCustomerSubscription.unsubscribe();
    }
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
    this.REGENERATION_DURATION_SEC = this.translateService.instant('VEHICLE_MANAGEMENT.ENGINE_OIL_DIESEL.REGENERATION_DURATION_SEC');
    this.AMBIENT_TEMPERATURE_IN_C = this.translateService.instant('VEHICLE_MANAGEMENT.ENGINE_OIL_DIESEL.AMBIENT_TEMPERATURE_IN_C');
    this.AMBIENT_TEMPERATURE_IN_F = this.translateService.instant('VEHICLE_MANAGEMENT.ENGINE_OIL_DIESEL.AMBIENT_TEMPERATURE_IN_F');
    this.AMBIENT_TEMPERATURE = this.translateService.instant('VEHICLE_MANAGEMENT.ENGINE_OIL_DIESEL.AMBIENT_TEMPERATURE');
    this.SERVICE_MANUAL = this.translateService.instant('VEHICLE_MANAGEMENT.ENGINE_OIL_DIESEL.SERVICE_MANUAL');
    this.FAHRENHEIT_SMALL_LABEL = this.translateService.instant('VEHICLE_MANAGEMENT.COMMON_RUL.FAHRENHEIT_SMALL_LABEL');
    this.CELSIUS_SMALL_LABEL = this.translateService.instant('VEHICLE_MANAGEMENT.COMMON_RUL.CELSIUS_SMALL_LABEL');
  }

  getComponentRULData(customerId) {
    this.vehicleResourceService.getVehicleComponentsByVehicleIdUsingGET(customerId, this.vehicleId, 1, undefined, undefined, this.componentName).subscribe((res: any) => {
      this.componentData = res.componentDetailsDTO[0];
      this.userPrefUnitDistance = res.userPrefUnitDTO.userPrefUnitDTO.DISTANCE;
      this.chartDistanceLabel = this.userPrefUnitDistance == this.kmEnum ? this.ODOMETER_READING_KILOMETERS : this.ODOMETER_READING_MILES;
      this.chartDistanceLabelSmall = this.userPrefUnitDistance == this.kmEnum ? this.KM_SMALL_LABEL : this.MILES_SMALL_LABEL;

      this.userPrefUnitTemperature = res.userPrefUnitDTO.userPrefUnitDTO.TEMPERATURE;
      this.chartTemperatureLabel = this.userPrefUnitTemperature == this.fahrenheitEnum ? this.AMBIENT_TEMPERATURE_IN_F : this.AMBIENT_TEMPERATURE_IN_C;
      this.chartTemperatureLabelSmall = this.userPrefUnitTemperature == this.fahrenheitEnum ? this.FAHRENHEIT_SMALL_LABEL : this.CELSIUS_SMALL_LABEL;
    });
  }



  createForm() {
    this.rulForm = this.formBuilder.group({
      selectedCycle: [''],
    });
  }

  getChartData(cycle, vin) {
    this.getPredictionVsActualRULData(cycle, vin);
    this.getTemperatureViscosityData(cycle, vin);
  }

  getCycleData(vin) {
    this.dieselModelControllerService.getCyclesUsingGET(vin).subscribe((response: any) => {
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

  onCycleChange() {
    this.chartOneActualData = [];
    this.chartOnePredictionData = [];
    this.chartOneStandardData = [];
    this.chartTwoEngineOilData = [];
    this.chartTwoAmbientTemperatureData = [];
    this.chartTwoRegenerationData = [];

    this.getChartData(this.rulForm.value.selectedCycle.value, this.selectedVehicleVin);
  }


  getPredictionVsActualRULData(cycle, vin) {
    this.dieselModelControllerService.getPredictionResultUsingGET(cycle, vin).subscribe((response: any) => {

      if (this.rulForm.value.selectedCycle.value !== 'all') {
        this.createPredictionGraphData(response, cycle);
      } else {
        this.createPredictionGraphDataForMultipleCycle(response);
      }

      this.ngxSpinnerService.hide();



    }, (error) => {
      this.ngxSpinnerService.hide();
    });
  }

  getTemperatureViscosityData(cycle, vin) {
    this.ngxSpinnerService.show();
    this.dieselModelControllerService.getEDAResultUsingGET(cycle, vin).subscribe((response: any) => {

      if (this.rulForm.value.selectedCycle.value !== 'all') {
        this.createDataForTemperature(response, cycle);
      } else {
        this.createDataForTemperatureForMultipleCycle(response);
      }
      this.ngxSpinnerService.hide();



    }, (error) => {
      this.ngxSpinnerService.hide();
    });
  }


  createPredictionGraphData(response, cycle) {
    let chartOneActualDataObj = response.filter(ele => ele.labelValue === this.actualEnum)[0]?.data;
    this.chartOneActualData = chartOneActualDataObj[cycle];

    let chartOnePredictionDataObj = response.filter(ele => ele.labelValue === this.predictionEnum)[0]?.data;
    this.chartOnePredictionData = chartOnePredictionDataObj[cycle];


    let xData = this.chartOnePredictionData.map(ele => ele[0]);
    let maxOdometer = Math.max(...xData);
    let minOdometer = Math.min(...xData);
    this.chartOneStandardData = [[minOdometer, 99], [maxOdometer, 1]];

    this.createGraphPredictionVsActualRUL(this.chartOnePredictionData, this.chartOneActualData, this.chartOneStandardData);
  }

  createPredictionGraphDataForMultipleCycle(response) {
    let chartOneActualDataObj = response.filter(ele => ele.labelValue === this.actualEnum)[0]?.data;
    let chartOnePredictionDataObj = response.filter(ele => ele.labelValue === this.predictionEnum)[0]?.data;

    let cycleKeys = [...this.cycleArray.map(ele => ele.value)];
    cycleKeys.splice(0, 1);

    cycleKeys.forEach(element => {

      chartOneActualDataObj[element].forEach(ele => {
        this.chartOneActualData.push(ele);
      });
      this.chartOneActualData.push([null, null]);

      chartOnePredictionDataObj[element].forEach(ele => {
        this.chartOnePredictionData.push(ele);
      });
      this.chartOnePredictionData.push([null, null]);


      let xData = chartOnePredictionDataObj[element].map(ele => ele[0]);
      let maxOdometer = Math.max(...xData);
      let minOdometer = Math.min(...xData);
      this.chartOneStandardData.push([minOdometer, 99]);
      this.chartOneStandardData.push([maxOdometer, 1]);
      this.chartOneStandardData.push([null, null]);

    });

    this.chartOneActualData.length = this.chartOneActualData.length - 1;
    this.chartOnePredictionData.length = this.chartOnePredictionData.length - 1;
    this.chartOneStandardData.length = this.chartOneStandardData.length - 1;


    this.createGraphPredictionVsActualRUL(this.chartOnePredictionData, this.chartOneActualData, this.chartOneStandardData);

  }




  createDataForTemperature(response, cycle) {
    let ambientObj = response.filter(ele => ele.labelValue === this.ambientEnum)[0]?.data;
    this.chartTwoAmbientTemperatureData = ambientObj[cycle];

    let engineOilObj = response.filter(ele => ele.labelValue === this.engineOilEnum)[0]?.data;
    this.chartTwoEngineOilData = engineOilObj[cycle];

    let regenerationObj = response.filter(ele => ele.labelValue === this.regenerationEnum)[0]?.data;
    this.chartTwoRegenerationData = regenerationObj[cycle];

    this.createGraphTemperatureViscosity(this.chartTwoRegenerationData, this.chartTwoAmbientTemperatureData, this.chartTwoEngineOilData);
  }

  createDataForTemperatureForMultipleCycle(response) {

    let ambientObj = response.filter(ele => ele.labelValue === this.ambientEnum)[0]?.data;
    let engineOilObj = response.filter(ele => ele.labelValue === this.engineOilEnum)[0]?.data;
    let regenerationObj = response.filter(ele => ele.labelValue === this.regenerationEnum)[0]?.data;

    let cycleKeys = [...this.cycleArray.map(ele => ele.value)];
    cycleKeys.splice(0, 1);

    cycleKeys.forEach(element => {

      ambientObj[element].forEach(ele => {
        this.chartTwoAmbientTemperatureData.push(ele);
      });
      this.chartTwoAmbientTemperatureData.push([null, null]);

      engineOilObj[element].forEach(ele => {
        this.chartTwoEngineOilData.push(ele);
      });
      this.chartTwoEngineOilData.push([null, null]);

      regenerationObj[element].forEach(ele => {
        this.chartTwoRegenerationData.push(ele);
      });
    });

    this.chartTwoAmbientTemperatureData.length = this.chartTwoAmbientTemperatureData.length - 1;
    this.chartTwoEngineOilData.length = this.chartTwoEngineOilData.length - 1;


    this.createGraphTemperatureViscosity(this.chartTwoRegenerationData, this.chartTwoAmbientTemperatureData, this.chartTwoEngineOilData);

  }




  createGraphPredictionVsActualRUL(predictedData, actualData, chartOneStandardData) {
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
        }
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
            // enabled: true,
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


    Highcharts.chart('engine-oil-diesel-rul-graph-1', options);

  }

  createGraphTemperatureViscosity(regenerationData, ambientTempData, engineOilData) {
    this.changeDetectorRef.detectChanges();

    let xMin = regenerationData.map(ele => ele[0]);
    let min = Math.min(...xMin);
    if (min > 200) {
      min = min - 100;
    }

    let options: any = {
      chart: {
        type: 'line',
        backgroundColor: '#212C38',
        height: 600,
        spacingRight: 16,
        spacingTop: 30,
        zoomType: 'xy',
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
        min: min,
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
            text: this.REGENERATION_DURATION_SEC,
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
          gridLineDashStyle: 'Dash',
          gridLineColor: '#FFF',
          gridLineWidth: .6,

          title: {
            text: this.ENGINE_OIL_LIFE_IN_PERCENT,
            rotation: 270,
            margin: 20,
            style: {
              color: '#A1BB7D',
              fontSize: '16px'
            }
          },
          labels: {
            // y: 26,
            style: {
              color: '#A1BB7D',
              fontSize: '13px'
            }
          },
          opposite: true,
        },
        {
          gridLineDashStyle: 'Dash',
          gridLineColor: '#FFF',
          gridLineWidth: .6,

          title: {
            text: this.chartTemperatureLabel,
            rotation: 270,
            margin: 25,
            style: {
              color: '#FF8C3F',
              fontSize: '16px'
            }
          },
          labels: {
            style: {
              color: '#FF8C3F',
              fontSize: '13px'
            }
          },
          opposite: true,
        }

      ],
      series: [
        {
          type: 'line',
          name: this.AMBIENT_TEMPERATURE,
          data: ambientTempData,
          marker: {
            // enabled: false
            symbol: 'circle',
            radius: 7,
            fillColor: 'rgba(255, 255, 255, 0.80)',
            lineColor: '#FF8C3F',
            lineWidth: 1,
          },
          // enableMouseTracking: false,
          findNearestPointBy: 'xy',
          stickyTracking: false,
          color: '#FF8C3F',
          yAxis: 2,
          lineWidth: 2,
          animation: {
            duration: 800,
            defer: 1200
          },
          custom: {
            xAxisLabelForTooltip: this.ODOMETER_READING,
            yAxisLabelForTooltip: this.AMBIENT_TEMPERATURE,
            chartTemperatureLabelSmall: this.chartTemperatureLabelSmall,
            chartDistanceLabelSmall: this.chartDistanceLabelSmall
          }
        },

        {
          type: 'line',
          name: this.ENGINE_OIL_LIFE,
          data: engineOilData,
          color: '#A1BB7D',
          marker: {
            // enabled: false
            symbol: 'circle',
            radius: 7,
            fillColor: 'rgba(255, 255, 255, 0.80)',
            lineColor: '#A1BB7D',
            lineWidth: 1,
          },
          // enableMouseTracking: false,
          findNearestPointBy: 'xy',
          stickyTracking: false,

          lineWidth: 2,
          yAxis: 1,
          animation: {
            duration: 800,
            defer: 600
          },
          custom: {
            xAxisLabelForTooltip: this.ODOMETER_READING,
            yAxisLabelForTooltip: this.ENGINE_OIL_LIFE,
            chartTemperatureLabelSmall: '%',
            chartDistanceLabelSmall: this.chartDistanceLabelSmall
          }
        },
        {
          type: 'line',
          name: this.SERVICE_MANUAL,
          data: this.createPlotLineData(regenerationData),
          // data: [[75500, 0], [75500, 40]],
          marker: {
            enabled: false
          },
          enableMouseTracking: false,
          color: '#008CFF',
          dashStyle: 'Dash',
          lineWidth: 2,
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
            `<span style="font-size: 14px;">${this.series.options.custom.yAxisLabelForTooltip}: <b>${Highcharts.numberFormat(this.y, 2)} ${this.series.options.custom.chartTemperatureLabelSmall}</b></span><br>` +
            `<span style="font-size: 14px; color: ${this.series.color};">&#9679;</span> ` +
            `<span style="font-size: 14px;">${this.series.options.custom.xAxisLabelForTooltip}: <b>${Highcharts.numberFormat(parseFloat(this.x.toString()), 0, undefined, ',')} ${this.series.options.custom.chartDistanceLabelSmall} </b></span>`;
        }
      }
    }


    Highcharts.chart('tire-rul-graph-2', options);

  }

  createPlotLineData(plotArray) {

    let chartTwoPlotData = [];

    plotArray.forEach(element => {
      chartTwoPlotData.push([element[0], 0]);
      chartTwoPlotData.push([element[0], element[1]]);
      chartTwoPlotData.push([null, null]);
    });
    return chartTwoPlotData;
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