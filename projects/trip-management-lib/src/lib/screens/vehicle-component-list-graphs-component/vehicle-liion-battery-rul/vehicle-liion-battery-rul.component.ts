import { Component, ElementRef, HostListener, Input, ViewChild } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { BatteryRangeControllerService } from 'api-lib';
import * as Highcharts from 'highcharts';

@Component({
  selector: 'lib-vehicle-liion-battery-rul',
  templateUrl: './vehicle-liion-battery-rul.component.html',
  styleUrls: ['./vehicle-liion-battery-rul.component.scss']
})
export class VehicleLiionBatteryRulComponent {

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

  rulActualResult: any = []
  rulPredictedResult: any = []
  sohActualResult: any = []
  sohPredictedResult: any = [];
  options: any;

  @ViewChild('graphDiv') graphDiv: ElementRef;
  @Input() datasetId: any;
  @Input() selectedAlgorithm;
  @Input() dataSetList: any = [];
  @Input() selectedBatteryTitle: any;

  constructor(private batteryRangeControllerService: BatteryRangeControllerService,
    private translateService: TranslateService) { }

  ngOnInit() {
    this.getGraphData();
  }

  @HostListener('window:resize', ['$event'])
  onResized(event: Event) {
    if (this.sohActualResult.length) {
      this.createChartForSOH();
      // this.createChartForRUL();
    }
  }

  getGraphData() {
    this.datasetId = 'ffffe9de-601a-4bce-a22e-1929d8667ba6';
    this.selectedAlgorithm = 'LI_ION_BATTERY';
    const modelId = 'df9a8039-fc97-47ec-a443-325867c7890e';

    this.batteryRangeControllerService.getTrainingResultsUsingGET(this.datasetId, this.selectedAlgorithm, modelId).subscribe((res) => {
      const trainingResult = JSON.parse(res.trainingResult);
      // this.parameterImportance = JSON.parse(res.parameterImportance);
      this.refreshArray();
      if (trainingResult && trainingResult.rul_data) {
        this.rulActualResult = trainingResult.rul_data.Actual_RUL;
        this.rulPredictedResult = trainingResult.rul_data.Predicted_RUL;
        this.sohActualResult = trainingResult.soh_data.Actual_Capacity;
        this.sohPredictedResult = trainingResult.soh_data.Predicted_Capacity;
        this.createChartForSOH();
        // this.createChartForRUL();
      }
    })
  }

  createChartForSOH() {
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
        width: headElement.scrollWidth - 80 - 90 - 30,
        height: height + margin.top + margin.bottom,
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
        min: Math.min(Math.min.apply(Math, this.sohActualResult), Math.min.apply(Math, this.sohPredictedResult)),
        max: Math.max(Math.max.apply(Math, this.sohActualResult), Math.max.apply(Math, this.sohPredictedResult)),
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
        align: 'middle',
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
        data: this.sohActualResult,
        marker: {
          enabled: false
        }
      }, {
        color: 'white',
        name: prediction,
        data: this.sohPredictedResult,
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

  refreshArray() {
    this.rulActualResult = []
    this.rulPredictedResult = []

    this.sohActualResult = []
    this.sohPredictedResult = []
  }
}
