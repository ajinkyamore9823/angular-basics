import { ChangeDetectorRef, Component, ElementRef, HostListener, Input, ViewChild } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { BatteryRangeControllerService, LithiumBatteryControllerService } from 'api-lib';
import * as Highcharts from 'highcharts';
import { Subscription } from 'rxjs';
import { IntercomService } from 'common-lib';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'lib-vehicle-liion-battery-rul',
  templateUrl: './vehicle-liion-battery-rul.component.html',
  styleUrls: ['./vehicle-liion-battery-rul.component.scss']
})
export class VehicleLiionBatteryRulComponent {

  SOHResultEnum = 'SOH_RESULT';
  RULResultEnum = 'RUL_RESULT';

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
  CYCLE = 'DATA_SCIENCE.VEHICLE_INSIGHT_BATTERY.CYCLE';
  POPULATION_AVG = 'DATA_SCIENCE.VEHICLE_INSIGHT_BATTERY.POPULATION_AVG';
  RANGE = 'DATA_SCIENCE.VEHICLE_INSIGHT_BATTERY.RANGE';
  TEMP_VARIATION = 'DATA_SCIENCE.VEHICLE_INSIGHT_BATTERY.TEMP_VARIATION';
  TEMPERATURE_CELCIUS = 'DATA_SCIENCE.VEHICLE_INSIGHT_BATTERY.TEMPERATURE_CELCIUS';
  TEMPERATURE_FAHRENHEIT = 'DATA_SCIENCE.VEHICLE_INSIGHT_BATTERY.TEMPERATURE_FAHRENHEIT';
  CC_DEGRADATION = 'DATA_SCIENCE.VEHICLE_INSIGHT_BATTERY.CC_DEGRADATION';
  CC_SEC = 'DATA_SCIENCE.VEHICLE_INSIGHT_BATTERY.CC_SEC';

  selectedVehicleVin: any;
  componentRUL;
  remainingLifePercentage;
  rulActualResult: any = []
  rulPredictedResult: any = []
  sohActualResult: any = []
  sohPredictedResult: any = [];
  options: any;
  chartDataSOH: any
  chartDataCCTime: any
  vehicleId: any;
  chartDataTemperature: any
  userPrefUnitTemperature: any;
  selectedCustomerSubscription: Subscription;
    routeSubscription: Subscription;
    isFirstSubscribe = true;

  @ViewChild('graphDiv') graphDiv: ElementRef;
  @Input() datasetId: any;
  @Input() selectedAlgorithm;
  @Input() dataSetList: any = [];
  @Input() selectedBatteryTitle: any;

  constructor(
    private batteryRangeControllerService: BatteryRangeControllerService,
    private translateService: TranslateService, 
    private intercom: IntercomService,
    private router: Router, 
    private activatedRoute: ActivatedRoute,
    private changeDetectorRef: ChangeDetectorRef,
    private lithiumBatteryControllerService: LithiumBatteryControllerService
    ) { }

  ngOnDestroy(): void {
    if (this.routeSubscription) {
      this.routeSubscription.unsubscribe();
    }
    if (this.selectedCustomerSubscription) {
      this.selectedCustomerSubscription.unsubscribe();
    }
  }

  ngOnInit() {

    this.routeSubscription = this.activatedRoute.queryParamMap.subscribe((params: any) => {
      this.selectedVehicleVin = params.get('vin');
      this.componentRUL = params.get('RUL');
      this.remainingLifePercentage = params.get('remainingLifePercentage');

      this.getGraphData(this.selectedVehicleVin);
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

  @HostListener('window:resize', ['$event'])
  onResized(event: Event) {
    if (this.sohActualResult.length) {
      // this.createChartForSOH();
      this.createChartForRUL();
      this.createChartForSOHGraph();
    }
  }

  // create Data for chart one
  createDataForChartOne(response) {
    let sohResult = response.filter(ele => ele.labelValue === this.SOHResultEnum)[0]?.data;
    this.sohActualResult = sohResult['ACTUAL'];

    let rulResult = response.filter(ele => ele.labelValue === this.RULResultEnum)[0]?.data;
    this.sohPredictedResult = rulResult['PREDICTION'];

    console.log('this.sohActualResult',this.sohActualResult);
    console.log('this.sohPredictedResult',this.sohPredictedResult);

    this.createChartForSOH(this.sohActualResult, this.sohPredictedResult);
    
    // this.chartTwoOilPresureData = sohResult['ACTUAL'];
    // this.createGraphForTemperatureOnTireRUL(this.chartTwoOilPresureData);
  }

  getGraphData(vin) {
    this.datasetId = 'ffffe9de-601a-4bce-a22e-1929d8667ba6';
    this.selectedAlgorithm = 'LI_ION_BATTERY';
    const modelId = 'df9a8039-fc97-47ec-a443-325867c7890e';

    const vin1 = "1F9VZ23S9A5903540"; 
    this.lithiumBatteryControllerService.getPredectionUsingGET(vin1).subscribe((response: any) => {
      console.log('response',response);

      this.createDataForChartOne(response);
    });

    this.batteryRangeControllerService.getTrainingResultsUsingGET(this.datasetId, this.selectedAlgorithm, modelId).subscribe((res) => {
      const trainingResult = JSON.parse(res.trainingResult);
      // this.parameterImportance = JSON.parse(res.parameterImportance);
      this.refreshArray();
      if (trainingResult && trainingResult.rul_data) {
        this.rulActualResult = trainingResult.rul_data.Actual_RUL;
        this.rulPredictedResult = trainingResult.rul_data.Predicted_RUL;
        // this.sohActualResult = trainingResult.soh_data.Actual_Capacity;
        // this.sohPredictedResult = trainingResult.soh_data.Predicted_Capacity;
        // this.createChartForSOH();
        this.createChartForRUL();
      }
    });

    // new page
    // To-Do Remove this hardcoded value later

    this.vehicleId = 'DY1SL65848Z411254';
    this.batteryRangeControllerService.getDetailsOfSohUsingGET(this.vehicleId)
      .subscribe((response) => {
        this.chartDataSOH = response;
        this.createChartForSOHGraph();
      }
      );

    this.batteryRangeControllerService.getDetailsOfTemperatureUsingGET(this.vehicleId)
      .subscribe((response) => {
        this.chartDataTemperature = response['temperatureDetailsList'];
        this.userPrefUnitTemperature = response['userPrefUnitTemperature'];
        this.createChartForTemperature()
      }
      );

    this.batteryRangeControllerService.getAllTimeDegradationUsingGET(this.vehicleId)
      .subscribe((response) => {
        this.chartDataCCTime = response['timeDegradationDTO'];
        this.userPrefUnitTemperature = response['userPrefUnitTemperature'];
        this.createChartForCCTime()
      }
      );
  }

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
        // width: headElement.scrollWidth - 80 - 90 - 30,
        height: 500,
        backgroundColor: '#202B37',
      },
      credits: {
        enabled: false
      },
      title: {
        text: soh_test_result,
        align: 'center',
        style: {
          color: 'white'
        }
      },

      subtitle: {
        text: cell_capacity_estimate,
        align: 'center',
        style: {
          color: 'white'
        }
      },

      yAxis: {
        tickInterval: .05,
        min: Math.min(Math.min.apply(Math, sohActualResult), Math.min.apply(Math, sohPredictedResult)),
        max: Math.max(Math.max.apply(Math, sohActualResult), Math.max.apply(Math, sohPredictedResult)),
        title: {
          text: cell_capacity_,
          margin: 15,
          style: {
            color: 'white',
            fontSize: '1.3em',
          }
        },
        labels: {
          overflow: 'justify',
          style: {
            color: '#a9adb2'
          }
        },
        gridLineColor: 'grey'
      },

      xAxis: {
        max: this.rulActualResult.length + 10,
        title: {
          text: change_cycle_number,
          margin: 15,
          style: {
            color: 'white',
            fontSize: '1.3em',
          }
        },
        labels: {
          overflow: 'justify',
          style: {
            color: '#a9adb2'
          }
        },
        lineColor: 'a9adb2',
      },

      legend: {
        // align: 'middle',
        itemStyle: {
          color: 'white',
          lineHeight: "20px",
        },
        itemHoverStyle: {
          color: 'white'
        },
      },

      series: [{
        name: actual,
        data: sohActualResult,
        marker: {
          enabled: false
        }
      }, {
        color: 'white',
        name: prediction,
        data: sohPredictedResult,
        marker: {
          enabled: false,
          symbol: 'circle'
        }
      }],

      tooltip: {
        formatter: function () {
          if (this.series.userOptions.name == 'Actual') {
            return `${actual_cell_capacity} : ${this.y} <br/>${charge_cycle_number} : ${this.x}`;
          }
          else {
            return `${predicted_cell_capacity} : ${this.y} <br/>${charge_cycle_number} : ${this.x}`;

          }
        },
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        style: {
          color: 'white'
        }
      },

    }

    Highcharts.chart('graph1', this.options);
  }

  createChartForRUL() {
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
        // width: headElement.scrollWidth - 80 - 90 - 30,
        height: 500,
        backgroundColor: '#202B37',
      },

      credits: {
        enabled: false
      },

      title: {
        text: rul_result,
        align: 'center',
        style: {
          color: 'white'
        }
      },

      subtitle: {
        text: charge_estimation,
        align: 'center',
        style: {
          color: 'white'
        }
      },

      yAxis: {
        max: Math.max(Math.max.apply(Math, this.rulActualResult), Math.max.apply(Math, this.rulPredictedResult)),
        tickInterval: 20,
        title: {
          text: rul,
          margin: 15,
          style: {
            color: 'white',
            fontSize: '1.3em',
          }
        },
        labels: {
          overflow: 'justify',
          style: {
            color: '#a9adb2'
          }
        },
        gridLineColor: 'grey'
      },

      xAxis: {
        max: this.rulActualResult.length + 10,
        title: {
          text: charge_cycle_no,
          margin: 15,
          style: {
            color: 'white',
            fontSize: '1.3em',
          }
        },
        labels: {
          overflow: 'justify',
          style: {
            color: '#a9adb2'
          }
        },
        lineColor: 'a9adb2',
      },

      legend: {
        // align: 'middle',
        itemStyle: {
          color: 'white',
          lineHeight: "20px",
        },
        itemHoverStyle: {
          color: 'white'
        },
      },

      series: [{
        name: actual,
        data: this.rulActualResult,
        marker: {
          enabled: false
        }
      }, {
        color: 'white',
        name: prediction,
        data: this.rulPredictedResult,
        marker: {
          enabled: false,
          symbol: 'circle'
        }
      }],

      tooltip: {
        formatter: function () {
          if (this.series.userOptions.name == 'Actual') {
            return `${actual_rul} : ${this.y} <br/>${charge_cycle_number} : ${this.x}`;
          }
          else {
            return `${predicted_rul} : ${this.y} <br/>${charge_cycle_number} : ${this.x}`;
          }
        },
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        style: {
          color: 'white'
        }
      },

    }

    Highcharts.chart('graph2', this.options);
  }

  createChartForSOHGraph() {

    const state_of_health = this.translateService.instant(this.STATE_OF_HEALTH);
    const cycle = this.translateService.instant(this.CYCLE);
    const population_avg = this.translateService.instant(this.POPULATION_AVG);
    const range = this.translateService.instant(this.RANGE);

    // const margin = { top: 20, right: 30, bottom: 40, left: 90 };
    // const width = 1350 - margin.left - margin.right;
    // const height = 400 - margin.top - margin.bottom;

    const margin = { top: 20, right: 30, bottom: 40, left: 90 };
    const width = 1350 - margin.left - margin.right;
    const height = 450 - margin.top - margin.bottom;

    this.options = {
      chart: {
        zoomType: 'xy',
        // width: width + margin.left + margin.right,
        height: 500,
        backgroundColor: '#202B37',
      },
      credits: {
        enabled: false
      },
      title: {
        text: state_of_health,
        align: 'center',
        style: {
          color: 'white'
        }
      },
      legend: {
        itemStyle: {
          color: 'white',
          lineHeight: "20px"
        },
        itemHoverStyle: {
          color: 'white'
        },
      },
      xAxis: {
        max: this.chartDataSOH.length + 20,

        title: {
          text: cycle,
          margin: 15,
          style: {
            color: 'white',
            fontSize: '1.3em',
          }
        },
        text: '',
        lineColor: 'a9adb2',
        labels: {
          overflow: 'justify',
          style: {
            color: '#a9adb2'
          }
        },
      },


      yAxis: {
        title: {
          text: 'SOH (%)',
          margin: 15,
          style: {
            color: 'white',
            fontSize: '1.3em',
          }
        },
        lineColor: 'a9adb2',
        labels: {
          overflow: 'justify',
          style: {
            color: '#a9adb2'
          }
        },
      },

      tooltip: {
      },

      plotOptions: {
        series: {
        }
      },

      series: [{
        name: population_avg,
        data: this.getSohMean(),
        zIndex: 1,
        dashStyle: 'dash',
        color: 'rgb(193, 216, 47)',
        marker: {
          enabled: false
        }
      }, {
        name: range,
        data: this.getRange(this.chartDataSOH),
        type: 'arearange',
        lineWidth: 0,
        linkedTo: ':previous',
        color: 'steelblue',
        fillOpacity: 0.3,
        zIndex: 0,
        marker: {
          enabled: false
        },
      },
      {
        type: 'line',
        name: 'SOH (%)',
        data: this.getSohPredMean(),
        marker: {
          symbol: 'circle',
          radius: 3, // Increase the marker size
          fillColor: 'black', // Set the inner color to black
          lineColor: 'white', // Set the marker border (line) color to white
          lineWidth: 1 // Set the marker border (line) width

        },
        lineColor: 'white',
        lineWidth: 1 	//set line width
      }]
    }

    Highcharts.chart('graph3', this.options);
  }

  createChartForTemperature() {
    let temperatureTitle = '';

    if (this.userPrefUnitTemperature === 'celsius') {
      temperatureTitle = this.translateService.instant(this.TEMPERATURE_CELCIUS);
    } else {
      temperatureTitle = this.translateService.instant(this.TEMPERATURE_FAHRENHEIT);
    }
    const temp_variation = this.translateService.instant(this.TEMP_VARIATION);
    const cycle = this.translateService.instant(this.CYCLE);
    const range = this.translateService.instant(this.RANGE);
    const population_avg = this.translateService.instant(this.POPULATION_AVG);

    const margin = { top: 20, right: 30, bottom: 40, left: 90 };
    const width = 1350 - margin.left - margin.right;
    const height = 400 - margin.top - margin.bottom;

    this.options = {
      chart: {
        zoomType: 'xy',
        // width: width + margin.left + margin.right,
        height: 500,
        backgroundColor: '#202B37',
      },
      credits: {
        enabled: false
      },
      title: {
        text: temp_variation,
        align: 'center',
        style: {
          color: 'white'
        }
      },
      legend: {
        itemStyle: {
          color: 'white',
          lineHeight: "20px"
        },
        itemHoverStyle: {
          color: 'white'
        },
      },
      xAxis: {
        max: this.chartDataTemperature.length + 20,
        title: {
          text: cycle,
          margin: 15,
          style: {
            color: 'white',
            fontSize: '1.3em',
          }
        },
        text: '',
        lineColor: 'a9adb2',
        labels: {
          overflow: 'justify',
          style: {
            color: '#a9adb2'
          }
        },
      },


      yAxis: {
        title: {
          text: temperatureTitle,
          margin: 15,
          style: {
            color: 'white',
            fontSize: '1.3em',
          }
        },
        lineColor: 'a9adb2',
        labels: {
          overflow: 'justify',
          style: {
            color: '#a9adb2'
          }
        },
      },

      tooltip: {
      },

      plotOptions: {
        series: {
        }
      },

      series: [{
        name: population_avg,
        data: this.getTempMean(),
        zIndex: 1,
        dashStyle: 'dash',
        color: 'rgb(193, 216, 47)',
        marker: {
          enabled: false
        }
      }, {
        name: range,
        data: this.getRangeForTemperature(this.chartDataTemperature),
        type: 'arearange',
        lineWidth: 0,
        linkedTo: ':previous',
        color: 'steelblue',
        fillOpacity: 0.3,
        zIndex: 0,
        marker: {
          enabled: false
        },
      },
      {
        type: 'line',
        name: temperatureTitle,
        data: this.getTempPredMean(),
        marker: {
          symbol: 'circle',
          radius: 3, // Increase the marker size
          fillColor: 'black', // Set the inner color to black
          lineColor: 'white', // Set the marker border (line) color to white
          lineWidth: 1 // Set the marker border (line) width

        },
        lineColor: 'white',
        lineWidth: 1 	//set line width
      }]
    }

    Highcharts.chart('graph4', this.options);
  }

  createChartForCCTime() {
    let temperatureTitle = '';

    if (this.userPrefUnitTemperature === 'celsius') {
      temperatureTitle = this.translateService.instant(this.TEMPERATURE_CELCIUS);
    } else {
      temperatureTitle = this.translateService.instant(this.TEMPERATURE_FAHRENHEIT);
    }
    const cc_degradation = this.translateService.instant(this.CC_DEGRADATION);
    const cycle = this.translateService.instant(this.CYCLE);
    const cc_sec = this.translateService.instant(this.CC_SEC);
    const range = this.translateService.instant(this.RANGE);
    const population_avg = this.translateService.instant(this.POPULATION_AVG);
    // const temperature = this.translateService.instant (this.TEMPERATURE_CELCIUS);

    const margin = { top: 20, right: 30, bottom: 40, left: 90 };
    const width = 1350 - margin.left - margin.right;
    const height = 400 - margin.top - margin.bottom;

    this.options = {
      chart: {
        zoomType: 'xy',
        // width: width + margin.left + margin.right,
        height: 500,
        backgroundColor: '#202B37',
      },
      credits: {
        enabled: false
      },
      title: {
        text: cc_degradation,
        align: 'center',
        style: {
          color: 'white'
        }
      },
      legend: {
        itemStyle: {
          color: 'white',
          lineHeight: "20px"
        },
        itemHoverStyle: {
          color: 'white'
        },
      },
      xAxis: {
        max: this.chartDataCCTime.length + 20,
        title: {
          text: cycle,
          margin: 15,
          style: {
            color: 'white',
            fontSize: '1.3em',
          }
        },
        text: '',
        lineColor: 'a9adb2',
        labels: {
          overflow: 'justify',
          style: {
            color: '#a9adb2'
          }
        },
      },


      yAxis: {
        title: {
          text: cc_sec,
          margin: 15,
          style: {
            color: 'white',
            fontSize: '1.3em',
          }
        },
        lineColor: 'a9adb2',
        labels: {
          overflow: 'justify',
          style: {
            color: '#a9adb2'
          }
        },
      },

      tooltip: {
      },

      plotOptions: {
        series: {
        }
      },

      series: [{
        name: population_avg,
        data: this.getCCMean(),
        zIndex: 1,
        dashStyle: 'dash',
        color: 'rgb(193, 216, 47)',
        marker: {
          enabled: false
        }
      }, {
        name: range,
        data: this.getRangeForCCTime(this.chartDataCCTime),
        type: 'arearange',
        lineWidth: 0,
        linkedTo: ':previous',
        color: 'steelblue',
        fillOpacity: 0.3,
        zIndex: 0,
        marker: {
          enabled: false
        },
      },
      {
        type: 'line',
        name: temperatureTitle,
        data: this.getCCPredMean(),
        marker: {
          symbol: 'circle',
          radius: 3,
          fillColor: 'black',
          lineColor: 'white',
          lineWidth: 1

        },
        lineColor: 'white',
        lineWidth: 1
      }]
    }

    Highcharts.chart('graph5', this.options);
  }

  refreshArray() {
    this.rulActualResult = []
    this.rulPredictedResult = []
    this.sohActualResult = []
    this.sohPredictedResult = [];
    this.chartDataSOH = [];
  }

  // range data for CC chart
  getRangeForCCTime(chartData) {
    const arr = []
    chartData.forEach(element => {
      arr[element.cycle_index] = [element.cc_minstd, element.cc_maxstd]
    });

    for (let i = 0; i < arr.length; i++) {
      if (!(i in arr)) {
        arr[i] = null
      }
    }

    return arr;
  }

  // dash line data for SOH  
  getSohMean() {
    const arr = []
    this.chartDataSOH.forEach(element => {
      arr[element.cycle_index] = element.soh_mean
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
      arr[element.cycle_index] = element.soh_pred_smooth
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
      arr[element.cycle_index] = parseFloat(element.temperature_mean)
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
      arr[element.cycle_index] = element.temperature
    });

    for (let i = 0; i < arr.length; i++) {
      if (!(i in arr)) {
        arr[i] = null
      }
    }
    return arr;
  }

  // dash line data for CC 
  getCCMean() {
    const arr = []
    this.chartDataCCTime.forEach(element => {
      arr[element.cycle_index] = parseFloat(element.cc_mean)
    });
    for (let i = 0; i < arr.length; i++) {
      if (!(i in arr)) {
        arr[i] = null
      }
    }
    return arr;
  }

  // line data for CC 
  getCCPredMean() {
    const arr = []
    this.chartDataCCTime.forEach(element => {
      arr[element.cycle_index] = element.cc_smooth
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
      arr[element.cycle_index] = [element.soh_minstd, element.soh_maxstd]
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
      arr[element.cycle_index] = [element.temperature_minstd, element.temperature_maxstd]
    });

    for (let i = 0; i < arr.length; i++) {
      if (!(i in arr)) {
        arr[i] = null
      }
    }

    return arr;
  }
}
