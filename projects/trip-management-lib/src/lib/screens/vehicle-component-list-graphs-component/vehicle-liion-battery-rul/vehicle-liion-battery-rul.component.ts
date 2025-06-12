import { ChangeDetectorRef, Component, ElementRef, HostListener, Input, ViewChild } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { BatteryRangeControllerService, LithiumBatteryControllerService, VehicleResourceService } from 'api-lib';
import * as Highcharts from 'highcharts';
import { Subscription } from 'rxjs';
import { IntercomService } from 'common-lib';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'lib-vehicle-liion-battery-rul',
  templateUrl: './vehicle-liion-battery-rul.component.html',
  styleUrls: ['./vehicle-liion-battery-rul.component.scss']
})
export class VehicleLiionBatteryRulComponent {

  SOHResultEnum = 'SOH_RESULT';
  RULResultEnum = 'RUL_RESULT';
  StateOfHealthEnum = 'state_of_health';
  TemperatureVariationEnum = 'temperature_variation';

  SOH_TEST_RESULT = 'DATA_SCIENCE.LI_ION_BATTERY.SOH_TEST_RESULT';
  CELL_CAPACITY_ESTIMATE = 'DATA_SCIENCE.LI_ION_BATTERY.CELL_CAPACITY_ESTIMATE';
  CELL_CAPACITY = 'DATA_SCIENCE.LI_ION_BATTERY.CELL_CAPACITY';
  CHANGE_CYCLE_NUMBER = 'DATA_SCIENCE.LI_ION_BATTERY.CHANGE_CYCLE_NUMBER';
  ACTUAL = 'DATA_SCIENCE.LI_ION_BATTERY.ACTUAL';
  PREDICTIONN = 'DATA_SCIENCE.LI_ION_BATTERY.PREDICTIONN';
  ACTUAL_CELL_CAPACITY = 'DATA_SCIENCE.LI_ION_BATTERY.ACTUAL_CELL_CAPACITY';
  PREDICTED_CELL_CAPACITY = 'DATA_SCIENCE.LI_ION_BATTERY.PREDICTED_CELL_CAPACITY';
  KEY_FACTORS_SOH = 'DATA_SCIENCE.LI_ION_BATTERY.KEY_FACTORS_SOH';
  FEATURE_RELEVANCE = 'DATA_SCIENCE.LI_ION_BATTERY.FEATURE_RELEVANCE';
  FEATURE = 'DATA_SCIENCE.LI_ION_BATTERY.FEATURE';
  FEATUREE = 'DATA_SCIENCE.LI_ION_BATTERY.FEATUREE';
  FEATURE_RELEVANCE_SCORE = 'DATA_SCIENCE.LI_ION_BATTERY.FEATURE_RELEVANCE_SCORE';
  KEY_FACTORS_RUL = 'DATA_SCIENCE.LI_ION_BATTERY.KEY_FACTORS_RUL';
  CHARGE_CYCLE_NUMBER = 'DATA_SCIENCE.LI_ION_BATTERY.CHARGE_CYCLE_NUMBER';
  RUL_RESULT = 'DATA_SCIENCE.LI_ION_BATTERY.RUL_RESULT';
  CHARGE_ESTIMATION = 'DATA_SCIENCE.LI_ION_BATTERY.CHARGE_ESTIMATION';
  RUL = 'DATA_SCIENCE.LI_ION_BATTERY.RUL';
  CHARGE_CYCLE_NO = 'DATA_SCIENCE.LI_ION_BATTERY.CHARGE_CYCLE_NO';
  ACTUAL_RUL = 'DATA_SCIENCE.LI_ION_BATTERY.ACTUAL_RUL';
  PREDICTED_RUL = 'DATA_SCIENCE.LI_ION_BATTERY.PREDICTED_RUL';

  STATE_OF_HEALTH = 'DATA_SCIENCE.VEHICLE_INSIGHT_BATTERY.STATE_OF_HEALTH';
  CYCLE;
  POPULATION_AVG;
  RANGE;
  TEMP_VARIATION;
  TEMPERATURE_CELCIUS;
  TEMPERATURE_FAHRENHEIT;
  CC_DEGRADATION = 'DATA_SCIENCE.VEHICLE_INSIGHT_BATTERY.CC_DEGRADATION';
  CC_SEC = 'DATA_SCIENCE.VEHICLE_INSIGHT_BATTERY.CC_SEC';
  SOH_PERCENTAGE = "VEHICLE_MANAGEMENT.LITHIUM_BATTERY.SOH_PERCENTAGE"

  selectedVehicleVin: any;
  componentRUL;
  remainingLifePercentage;
  rulActualResult: any = []
  rulPredictedResult: any = []
  sohActualResult: any = []
  sohPredictedResult: any = [];
  options: any;
  chartDataSOH: any
  vehicleId: any;
  chartDataTemperature: any
  userPrefUnitTemperature: any;
  selectedCustomerSubscription: Subscription;
  routeSubscription: Subscription;
  isFirstSubscribe = true;
  componentData: any;
  userPrefUnitDistance;
  kmEnum = 'kilometres';
  milesEnum = 'miles';

  fahrenheitEnum = 'fahrenheit';
  celsiusEnum = 'celsius';

  chartDistanceLabel;
  chartDistanceLabelSmall;
  chartTemperatureLabel;
  chartTemperatureLabelSmall;
  componentName;

  ODOMETER_READING_KILOMETERS: any;
  KM_SMALL_LABEL: any;
  MILES_SMALL_LABEL: any;
  ODOMETER_READING_MILES: any;
  OIL_TEMPERATURE_IN_F: any;
  OIL_TEMPERATURE: any;
  CELSIUS_SMALL_LABEL: any;
  FAHRENHEIT_SMALL_LABEL: any;

  @ViewChild('graphDiv') graphDiv: ElementRef;
  @Input() datasetId: any;
  @Input() selectedAlgorithm;
  @Input() dataSetList: any = [];
  @Input() selectedBatteryTitle: any;

  constructor(
    private translateService: TranslateService,
    private intercom: IntercomService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private changeDetectorRef: ChangeDetectorRef,
    private lithiumBatteryControllerService: LithiumBatteryControllerService,
    private ngxSpinnerService: NgxSpinnerService,
    private vehicleResourceService: VehicleResourceService
  ) { }

  ngOnDestroy(): void {
    if (this.routeSubscription) {
      this.routeSubscription.unsubscribe();
    }
    if (this.selectedCustomerSubscription) {
      this.selectedCustomerSubscription.unsubscribe();
    }
  }

  ngAfterContentChecked(): void {


    this.TEMP_VARIATION = this.translateService.instant('DATA_SCIENCE.VEHICLE_INSIGHT_BATTERY.TEMP_VARIATION');
    this.CYCLE = this.translateService.instant('DATA_SCIENCE.VEHICLE_INSIGHT_BATTERY.CYCLE');
    this.RANGE = this.translateService.instant('DATA_SCIENCE.VEHICLE_INSIGHT_BATTERY.RANGE');
    this.POPULATION_AVG = this.translateService.instant('DATA_SCIENCE.VEHICLE_INSIGHT_BATTERY.POPULATION_AVG');

    this.ODOMETER_READING_MILES = this.translateService.instant('VEHICLE_MANAGEMENT.COMMON_RUL.ODOMETER_READING_MILES');
    this.ODOMETER_READING_KILOMETERS = this.translateService.instant('VEHICLE_MANAGEMENT.COMMON_RUL.ODOMETER_READING_KILOMETERS');
    this.KM_SMALL_LABEL = this.translateService.instant('VEHICLE_MANAGEMENT.COMMON_RUL.KM_SMALL_LABEL');
    this.MILES_SMALL_LABEL = this.translateService.instant('VEHICLE_MANAGEMENT.COMMON_RUL.MILES_SMALL_LABEL');
    this.ACTUAL = this.translateService.instant('VEHICLE_MANAGEMENT.COMMON_RUL.ACTUAL');

    this.CELSIUS_SMALL_LABEL = this.translateService.instant('VEHICLE_MANAGEMENT.COMMON_RUL.CELSIUS_SMALL_LABEL');
    this.FAHRENHEIT_SMALL_LABEL = this.translateService.instant('VEHICLE_MANAGEMENT.COMMON_RUL.FAHRENHEIT_SMALL_LABEL');
    this.TEMPERATURE_CELCIUS = this.translateService.instant('VEHICLE_MANAGEMENT.LITHIUM_BATTERY.TEMPERATURE_CELCIUS');
    this.TEMPERATURE_FAHRENHEIT = this.translateService.instant('VEHICLE_MANAGEMENT.LITHIUM_BATTERY.TEMPERATURE_FAHRENHEIT');
  }

  ngOnInit() {

    this.routeSubscription = this.activatedRoute.queryParamMap.subscribe((params: any) => {
      this.selectedVehicleVin = params.get('vin');
      this.componentRUL = params.get('RUL');
      this.remainingLifePercentage = params.get('remainingLifePercentage');
      this.vehicleId = params.get('vehicleId');
      this.componentName = params.get('selectedRulComponent');
      this.getGraphData(this.selectedVehicleVin);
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

  getComponentRULData(customerId) {
    this.vehicleResourceService.getVehicleComponentsByVehicleIdUsingGET(customerId, this.vehicleId, 1, undefined, undefined, this.componentName).subscribe((res: any) => {
      this.componentData = res.componentDetailsDTO[0];
      this.userPrefUnitDistance = res.userPrefUnitDTO.userPrefUnitDTO.DISTANCE;
      this.chartDistanceLabel = this.userPrefUnitDistance == this.kmEnum ? this.ODOMETER_READING_KILOMETERS : this.ODOMETER_READING_MILES;
      this.chartDistanceLabelSmall = this.userPrefUnitDistance == this.kmEnum ? this.KM_SMALL_LABEL : this.MILES_SMALL_LABEL;

      this.userPrefUnitTemperature = res.userPrefUnitDTO.userPrefUnitDTO.TEMPERATURE;
      this.chartTemperatureLabel = this.userPrefUnitTemperature == this.fahrenheitEnum ? this.TEMPERATURE_FAHRENHEIT : this.TEMPERATURE_CELCIUS;
      this.chartTemperatureLabelSmall = this.userPrefUnitTemperature == this.fahrenheitEnum ? this.FAHRENHEIT_SMALL_LABEL : this.CELSIUS_SMALL_LABEL;
    })
  }

  // create Data for chart one
  createDataForChartOneAndTwo(response) {
    // graph one response
    let sohResult = response.filter(ele => ele.labelValue === this.SOHResultEnum)[0]?.data;
    this.sohActualResult = sohResult['ACTUAL'];
    this.sohPredictedResult = sohResult['PREDICTION'];

    // graph two response
    let rulResult = response.filter(ele => ele.labelValue === this.RULResultEnum)[0]?.data;
    this.rulActualResult = rulResult['ACTUAL'];
    this.rulPredictedResult = rulResult['PREDICTION'];

    this.createChartForSOH(this.sohActualResult, this.sohPredictedResult);
    this.createChartForRUL(this.rulActualResult, this.rulPredictedResult);
  }

  createDataForChartthirdAndFouth(response) {
    // graph one response

    let sohResult = response.filter(ele => ele.labelValue === this.StateOfHealthEnum)[0]?.data;
    this.chartDataSOH = sohResult['soh'];

    let temperatureResult = response.filter(ele => ele.labelValue === this.TemperatureVariationEnum)[0]?.data;
    this.chartDataTemperature = temperatureResult['temperature'];

    this.createChartForSOHGraph();
    this.createChartForTemperature();
  }

  getGraphData(vin) {

    this.refreshArray();
    this.ngxSpinnerService.show();
    // one api call
    this.lithiumBatteryControllerService.getPredectionUsingGET(vin).subscribe((response: any) => {
      if (response) {
        this.createDataForChartOneAndTwo(response);
        this.ngxSpinnerService.hide();
      }
    }, (error) => {
      this.ngxSpinnerService.hide();
    });

    // second api call
    this.lithiumBatteryControllerService.getEDAUsingGET(vin).subscribe((response: any) => {
      if (response) {
        this.createDataForChartthirdAndFouth(response);
        this.ngxSpinnerService.hide();
      }
    }, (error) => {
      this.ngxSpinnerService.hide();
    });
  }

  // graph one 
  createChartForSOH(sohActualResult, sohPredictedResult) {
    this.changeDetectorRef.detectChanges();

    const soh_test_result = this.translateService.instant(this.SOH_TEST_RESULT);
    const cell_capacity_estimate = this.translateService.instant(this.CELL_CAPACITY_ESTIMATE);
    const cell_capacity_ = this.translateService.instant(this.CELL_CAPACITY);
    const change_cycle_number = this.translateService.instant(this.CHANGE_CYCLE_NUMBER);
    const actual = this.translateService.instant(this.ACTUAL);
    const prediction = this.translateService.instant(this.PREDICTIONN);
    const actual_cell_capacity = this.translateService.instant(this.ACTUAL_CELL_CAPACITY);
    const predicted_cell_capacity = this.translateService.instant(this.PREDICTED_CELL_CAPACITY);
    const charge_cycle_number = this.translateService.instant(this.CHARGE_CYCLE_NUMBER);

    const headElement = this.graphDiv.nativeElement as HTMLElement
    const margin = { top: 20, right: 30, bottom: 40, left: 90 };
    const width = 1350 - margin.left - margin.right;
    const height = 450 - margin.top - margin.bottom;
    this.options = {
      chart: {
        zoomType: 'xy',
        height: 500,
        backgroundColor: '#212C38',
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
      yAxis: {
        title: {
          text: cell_capacity_,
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
        gridLineColor: 'grey'
      },

      xAxis: {
        title: {
          text: change_cycle_number,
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
        lineColor: 'a9adb2',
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

      series: [{
        name: actual,
        data: sohActualResult,
        marker: {
          enabled: false,
          symbol: 'circle',
          radius: 7,
          fillColor: 'rgba(255, 255, 255, 0.80)',
          lineColor: '#2caffe',
          lineWidth: 1,
        },
        color: '#2caffe',
        findNearestPointBy: 'xy',
        stickyTracking: false,
        custom: {
          rowOneLabel: actual_cell_capacity,
          rowTwoLabel: charge_cycle_number,
          rowOneSmallLabel: '',
          rowTwoSmallLabel: ''
        }
      },
      {
        color: '#fff',
        name: prediction,
        data: sohPredictedResult,
        marker: {
          enabled: false,
          symbol: 'circle',
          radius: 7,
          fillColor: 'rgba(255, 255, 255, 0.80)',
          lineColor: '#fff',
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
          rowOneLabel: predicted_cell_capacity,
          rowTwoLabel: charge_cycle_number,
          rowOneSmallLabel: '',
          rowTwoSmallLabel: ''
        }
      }],

      tooltip: {
        headerFormat: '',
        formatter: function () {
          return `<span style="font-size: 14px; color: ${this.series.color};">&#9679;</span> ` +
            `<span style="font-size: 14px;">${this.series.options.custom.rowOneLabel}: <b>${Highcharts.numberFormat(this.y, 2)} ${this.series.options.custom.rowOneSmallLabel}</b></span><br>` +
            `<span style="font-size: 14px; color: ${this.series.color};">&#9679;</span> ` +
            `<span style="font-size: 14px;">${this.series.options.custom.rowTwoLabel}: <b>${Highcharts.numberFormat(parseFloat(this.x.toString()), 0, undefined, ',')} ${this.series.options.custom.rowTwoSmallLabel} </b></span>`;
        }
      },

    }

    Highcharts.chart('graph1', this.options);
  }

  // graph two
  createChartForRUL(rulActualResult, rulPredictedResult) {
    this.changeDetectorRef.detectChanges();

    const headElement = this.graphDiv.nativeElement as HTMLElement
    const margin = { top: 20, right: 0, bottom: 40, left: 90 };
    const width = 1350 - margin.left - margin.right;
    const height = 450 - margin.top - margin.bottom;

    const rul_result = this.translateService.instant(this.RUL_RESULT);
    const charge_estimation = this.translateService.instant(this.CHARGE_ESTIMATION);
    const rul = this.translateService.instant(this.RUL);
    const charge_cycle_no = this.translateService.instant(this.CHARGE_CYCLE_NO);
    const actual_rul = this.translateService.instant(this.ACTUAL_RUL);
    const predicted_rul = this.translateService.instant(this.PREDICTED_RUL);
    const actual = this.translateService.instant(this.ACTUAL);
    const prediction = this.translateService.instant(this.PREDICTIONN);
    const charge_cycle_number = this.translateService.instant(this.CHARGE_CYCLE_NUMBER);


    this.options = {
      chart: {
        zoomType: 'xy',
        height: 500,
        backgroundColor: '#202B37',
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

      yAxis: {
        title: {
          text: rul,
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
        gridLineColor: 'grey'
      },

      xAxis: {
        title: {
          text: charge_cycle_no,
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
        lineColor: 'a9adb2',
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

      series: [{
        name: actual,
        data: rulActualResult,
        color: '#2caffe',
        marker: {
          enabled: false,
          symbol: 'circle',
          radius: 7,
          fillColor: 'rgba(255, 255, 255, 0.80)',
          lineColor: '#2caffe',
          lineWidth: 1,
        },
        findNearestPointBy: 'xy',
        stickyTracking: false,
        custom: {
          rowOneLabel: actual_rul,
          rowTwoLabel: charge_cycle_number,
          rowOneSmallLabel: '',
          rowTwoSmallLabel: ''
        }
      },
      {
        color: '#fff',
        name: prediction,
        data: rulPredictedResult,
        marker: {
          enabled: false,
          symbol: 'circle',
          radius: 7,
          fillColor: 'rgba(255, 255, 255, 0.80)',
          lineColor: '#fff',
          lineWidth: 1,
        },
        findNearestPointBy: 'xy',
        stickyTracking: false,
        custom: {
          rowOneLabel: predicted_rul,
          rowTwoLabel: charge_cycle_number,
          rowOneSmallLabel: '',
          rowTwoSmallLabel: ''
        }
      }],

      tooltip: {
        headerFormat: '',
        formatter: function () {
          return `<span style="font-size: 14px; color: ${this.series.color};">&#9679;</span> ` +
            `<span style="font-size: 14px;">${this.series.options.custom.rowOneLabel}: <b>${Highcharts.numberFormat(this.y, 2)} ${this.series.options.custom.rowOneSmallLabel}</b></span><br>` +
            `<span style="font-size: 14px; color: ${this.series.color};">&#9679;</span> ` +
            `<span style="font-size: 14px;">${this.series.options.custom.rowTwoLabel}: <b>${Highcharts.numberFormat(parseFloat(this.x.toString()), 0, undefined, ',')} ${this.series.options.custom.rowTwoSmallLabel} </b></span>`;
        }
      },
    }

    Highcharts.chart('graph2', this.options);
  }

  // graph third
  createChartForSOHGraph() {
    this.changeDetectorRef.detectChanges();
    const state_of_health = this.translateService.instant(this.STATE_OF_HEALTH);
    const cycle = this.translateService.instant(this.CYCLE);
    const population_avg = this.translateService.instant(this.POPULATION_AVG);
    const range = this.translateService.instant(this.RANGE);
    const soh_per = this.translateService.instant(this.SOH_PERCENTAGE)

    const margin = { top: 20, right: 30, bottom: 40, left: 90 };
    const width = 1350 - margin.left - margin.right;
    const height = 450 - margin.top - margin.bottom;

    this.options = {
      chart: {
        zoomType: 'xy',
        height: 500,
        backgroundColor: '#202B37',
      },
      credits: {
        enabled: false
      },
      title: {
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
        // max: this.chartDataSOH.length + 15,
        title: {
          text: cycle,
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
        text: '',
        lineColor: 'a9adb2',
      },
      yAxis: {
        title: {
          text: soh_per,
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
        lineColor: 'a9adb2',
      },
      series: [{
        name: population_avg,
        data: this.getSohMean(),
        zIndex: 1,
        dashStyle: 'dash',
        color: 'rgb(193, 216, 47)',
        marker: {
          enabled: false,
          symbol: 'circle',
          radius: 7,
          fillColor: 'rgba(255, 255, 255, 0.80)',
          lineColor: '#rgb(193, 216, 47)',
          lineWidth: 1,
        },
        findNearestPointBy: 'xy',
        stickyTracking: false,
        custom: {
          rowOneLabel: population_avg,
          rowTwoLabel: cycle,
          rowOneSmallLabel: '',
          rowTwoSmallLabel: ''
        }
      },
      {
        name: range,
        data: this.getRange(this.chartDataSOH),
        type: 'arearange',
        lineWidth: 0,
        linkedTo: ':previous',
        color: 'steelblue',
        fillOpacity: 0.3,
        zIndex: 0,
        marker: {
          enabled: false,
          symbol: 'circle',
          radius: 7,
          fillColor: 'rgba(255, 255, 255, 0.80)',
          lineColor: 'steelblue',
          lineWidth: 1,
        },
        findNearestPointBy: 'xy',
        stickyTracking: false,
        custom: {
          rowOneLabel: range,
          rowTwoLabel: cycle,
          rowOneSmallLabel: '',
          rowTwoSmallLabel: ''
        },
      },
      {
        type: 'line',
        name: 'SOH (%)',
        data: this.getSohPredMean(),
        marker: {
          symbol: 'circle',
          radius: 3,
          fillColor: 'black',
          lineColor: 'white',
          lineWidth: 1

        },
        lineColor: 'white',
        lineWidth: 1,
        findNearestPointBy: 'xy',
        stickyTracking: false,
        custom: {
          rowOneLabel: soh_per,
          rowTwoLabel: cycle,
          rowOneSmallLabel: '',
          rowTwoSmallLabel: ''
        }

      }],
      tooltip: {
        headerFormat: '',
        formatter: function () {
          if (this.series.userOptions.name == range) {
            return `<span style="font-size: 14px; color: ${this.series.color};">&#9679;</span> ` +
              `<span style="font-size: 14px;">${this.series.options.custom.rowOneLabel}: <b>${Highcharts.numberFormat(this.point.low, 2)} - ${Highcharts.numberFormat(this.point.high, 2)} ${this.series.options.custom.rowOneSmallLabel}</b></span><br>` +
              `<span style="font-size: 14px; color: ${this.series.color};">&#9679;</span> ` +
              `<span style="font-size: 14px;">${this.series.options.custom.rowTwoLabel}: <b>${Highcharts.numberFormat(parseFloat(this.x.toString()), 0, undefined, ',')} ${this.series.options.custom.rowTwoSmallLabel} </b></span>`;
          } else {
            return `<span style="font-size: 14px; color: ${this.series.color};">&#9679;</span> ` +
              `<span style="font-size: 14px;">${this.series.options.custom.rowOneLabel}: <b>${Highcharts.numberFormat(this.y, 2)} ${this.series.options.custom.rowOneSmallLabel}</b></span><br>` +
              `<span style="font-size: 14px; color: ${this.series.color};">&#9679;</span> ` +
              `<span style="font-size: 14px;">${this.series.options.custom.rowTwoLabel}: <b>${Highcharts.numberFormat(parseFloat(this.x.toString()), 0, undefined, ',')} ${this.series.options.custom.rowTwoSmallLabel} </b></span>`;

          }
        }
      }
    }

    Highcharts.chart('graph3', this.options);
  }

  // graph fourth
  createChartForTemperature() {
    this.changeDetectorRef.detectChanges();

    const margin = { top: 20, right: 30, bottom: 40, left: 90 };
    const width = 1350 - margin.left - margin.right;
    const height = 400 - margin.top - margin.bottom;
    const range = this.RANGE;
    this.options = {
      chart: {
        zoomType: 'xy',
        height: 500,
        backgroundColor: '#202B37',
      },
      credits: {
        enabled: false
      },
      title: {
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
        // max: this.chartDataTemperature.length + 50,
        title: {
          text: this.CYCLE,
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
        text: '',
        lineColor: 'a9adb2',
      },
      yAxis: {
        // max: this.chartDataTemperature.length + 15,
        title: {
          text: this.chartTemperatureLabel,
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
        lineColor: 'a9adb2',
      },
      series: [{
        name: this.POPULATION_AVG,
        data: this.getTempMean(),
        zIndex: 1,
        dashStyle: 'dash',
        color: 'rgb(193, 216, 47)',
        marker: {
          enabled: false,
          symbol: 'circle',
          radius: 7,
          fillColor: 'rgba(255, 255, 255, 0.80)',
          lineColor: '#rgb(193, 216, 47)',
          lineWidth: 1,
        },
        findNearestPointBy: 'xy',
        stickyTracking: false,
        custom: {
          rowOneLabel: this.POPULATION_AVG,
          rowTwoLabel: this.CYCLE,
          rowOneSmallLabel: '',
          rowTwoSmallLabel: ''
        }
      }, {
        name: this.RANGE,
        data: this.getRangeForTemperature(this.chartDataTemperature),
        type: 'arearange',
        lineWidth: 0,
        linkedTo: ':previous',
        color: 'steelblue',
        fillOpacity: 0.3,
        zIndex: 0,
        marker: {
          enabled: false,
          symbol: 'circle',
          radius: 7,
          fillColor: 'rgba(255, 255, 255, 0.80)',
          lineColor: 'steelblue',
          lineWidth: 1,
        },
        findNearestPointBy: 'xy',
        stickyTracking: false,
        custom: {
          rowOneLabel: this.RANGE,
          rowTwoLabel: this.CYCLE,
          rowOneSmallLabel: '',
          rowTwoSmallLabel: ''
        }
      },
      {
        type: 'line',
        name: this.chartTemperatureLabel,
        data: this.getTempPredMean(),
        marker: {
          symbol: 'circle',
          radius: 3,
          fillColor: 'black',
          lineColor: 'white',
          lineWidth: 1

        },
        lineColor: 'white',
        lineWidth: 1,
        findNearestPointBy: 'xy',
        stickyTracking: false,
        custom: {
          rowOneLabel: this.chartTemperatureLabel,
          rowTwoLabel: this.CYCLE,
          rowOneSmallLabel: '',
          rowTwoSmallLabel: ''
        },
      }],
      tooltip: {
        headerFormat: '',
        formatter: function () {
          if (this.series.userOptions.name == range) {
            return `<span style="font-size: 14px; color: ${this.series.color};">&#9679;</span> ` +
              `<span style="font-size: 14px;">${this.series.options.custom.rowOneLabel}: <b>${Highcharts.numberFormat(this.point.low, 2)} - ${Highcharts.numberFormat(this.point.high, 2)} ${this.series.options.custom.rowOneSmallLabel}</b></span><br>` +
              `<span style="font-size: 14px; color: ${this.series.color};">&#9679;</span> ` +
              `<span style="font-size: 14px;">${this.series.options.custom.rowTwoLabel}: <b>${Highcharts.numberFormat(parseFloat(this.x.toString()), 0, undefined, ',')} ${this.series.options.custom.rowTwoSmallLabel} </b></span>`;
          } else {
            return `<span style="font-size: 14px; color: ${this.series.color};">&#9679;</span> ` +
              `<span style="font-size: 14px;">${this.series.options.custom.rowOneLabel}: <b>${Highcharts.numberFormat(this.y, 2)} ${this.series.options.custom.rowOneSmallLabel}</b></span><br>` +
              `<span style="font-size: 14px; color: ${this.series.color};">&#9679;</span> ` +
              `<span style="font-size: 14px;">${this.series.options.custom.rowTwoLabel}: <b>${Highcharts.numberFormat(parseFloat(this.x.toString()), 0, undefined, ',')} ${this.series.options.custom.rowTwoSmallLabel} </b></span>`;

          }
        }
      }
    }

    Highcharts.chart('graph4', this.options);
  }


  refreshArray() {
    this.rulActualResult = []
    this.rulPredictedResult = []
    this.sohActualResult = []
    this.sohPredictedResult = [];
    this.chartDataSOH = [];
  }

  // dash line data for SOH  
  getSohMean() {
    const arr = []
    this.chartDataSOH.forEach(element => {
      arr[element.cycle_number] = element.soh_mean
    });
    for (let i = 0; i < arr.length; i++) {
      if (!(i in arr)) {
        arr[i] = null
      }
    }
    return arr;
  }

  // line data for SOH 
  getSohPredMean() {
    const arr = []
    this.chartDataSOH.forEach(element => {
      arr[element.cycle_number] = element.soh
    });

    for (let i = 0; i < arr.length; i++) {
      if (!(i in arr)) {
        arr[i] = null
      }
    }

    return arr;
  }

  // dash line data for Temp 
  getTempMean() {
    const arr = []
    this.chartDataTemperature.forEach(element => {
      arr[element.cycle_number] = parseFloat(element.temperature_mean)
    });
    for (let i = 0; i < arr.length; i++) {
      if (!(i in arr)) {
        arr[i] = null
      }
    }
    return arr;
  }

  // line data for temp 
  getTempPredMean() {
    const arr = []
    this.chartDataTemperature.forEach(element => {
      arr[element.cycle_number] = element.temperature
    });

    for (let i = 0; i < arr.length; i++) {
      if (!(i in arr)) {
        arr[i] = null
      }
    }
    return arr;
  }


  // range data for soh chart
  getRange(chartData) {
    const arr = []
    chartData.forEach(element => {
      arr[element.cycle_number] = [element.soh_minstd, element.soh_maxstd]
    });

    for (let i = 0; i < arr.length; i++) {
      if (!(i in arr)) {
        arr[i] = null
      }
    }
    return arr;
  }

  // range data for Temperature chart
  getRangeForTemperature(chartData) {
    const arr = []
    chartData.forEach(element => {
      arr[element.cycle_number] = [element.temperature_minstd, element.temperature_maxstd]
    });

    for (let i = 0; i < arr.length; i++) {
      if (!(i in arr)) {
        arr[i] = null
      }
    }


    return arr;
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
