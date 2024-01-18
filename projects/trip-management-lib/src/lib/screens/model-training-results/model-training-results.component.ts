import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BatteryRangeControllerService } from 'api-lib';
import * as Highcharts from 'highcharts';
import { Subscription } from 'rxjs';

@Component({
  selector: 'lib-model-training-results',
  templateUrl: './model-training-results.component.html',
  styleUrls: ['./model-training-results.component.scss']
})
export class ModelTrainingResultsComponent implements OnInit, OnDestroy {

  options: any;
  chartDataSOH: any

  dataSetList: any = [];
  datasetId: any;
  selectedBatteryName: any;

  paramSubscription: Subscription;
  constructor(private batteryRangeControllerService: BatteryRangeControllerService,
    private route: ActivatedRoute) { }
  ngOnDestroy(): void {
    this.paramSubscription.unsubscribe();
  }

  ngOnInit(): void {

    this.paramSubscription = this.route.queryParams.subscribe((params) => {
      this.datasetId = params.dataSetId;
      this.selectedBatteryName = params.selectedBatteryTitle
    });

    this.createChartForSOH();
    this.createChartForRUL();
  }

  getGraphData() {

  }

  createChartForSOH() {
    const margin = { top: 20, right: 30, bottom: 40, left: 90 };
    const width = 1350 - margin.left - margin.right;
    const height = 400 - margin.top - margin.bottom;

    this.options = {
      chart: {
        zoomType: 'xy',
        width: width + margin.left + margin.right,
        height: height + margin.top + margin.bottom,
        backgroundColor: '#202B37',
      },

      credits: {
        enabled: false
      },

      title: {
        text: 'SOH TEST RESULT',
        align: 'center',
        style: {
          color: 'white'
        }
      },

      subtitle: {
        text: 'cell capacity estimation',
        align: 'center',
        style: {
          color: 'white'
        }
      },

      yAxis: {
        title: {
          text: 'Cell capacity (unit:Ah)',
          margin: 15,
          style: {
            color: 'white',
            fontSize: '1.3em',
          }
        },
        gridLineColor: 'grey'
      },

      xAxis: {
        title: {
          text: 'Charge cycle number',
          margin: 15,
          style: {
            color: 'white',
            fontSize: '1.3em',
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

      plotOptions: {

      },

      series: [{
        name: 'Actual',
        data: [43934, 48656, 65165, 81827, 112143, 142383,
          171533, 165174, 155157, 161454, 154610],
        marker: {
          enabled: false
        }
      }, {
        color: 'white',
        name: 'Prediction',
        data: [24916, 37941, 29742, 29851, 32490, 30282,
          38121, 36885, 33726, 34243, 31050],
        marker: {
          enabled: false
        }
      }],

    }

    Highcharts.chart('graph1', this.options);
  }

  createChartForRUL() {
    const margin = { top: 20, right: 30, bottom: 40, left: 90 };
    const width = 1350 - margin.left - margin.right;
    const height = 400 - margin.top - margin.bottom;

    this.options = {
      chart: {
        zoomType: 'xy',
        width: width + margin.left + margin.right,
        height: height + margin.top + margin.bottom,
        backgroundColor: '#202B37',
      },

      credits: {
        enabled: false
      },

      title: {
        text: 'RUL TEST RESULT',
        align: 'center',
        style: {
          color: 'white'
        }
      },

      subtitle: {
        text: 'charge cycle number estimation',
        align: 'center',
        style: {
          color: 'white'
        }
      },

      yAxis: {
        title: {
          text: 'RUL(charge cycle number)',
          margin: 15,
          style: {
            color: 'white',
            fontSize: '1.3em',
          }
        },
        gridLineColor: 'grey'
      },

      xAxis: {
        title: {
          text: 'Charge cycle number',
          margin: 15,
          style: {
            color: 'white',
            fontSize: '1.3em',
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

      plotOptions: {

      },

      series: [{
        name: 'Actual',
        data: [43934, 48656, 65165, 81827, 112143, 142383,
          171533, 165174, 155157, 161454, 154610],
        marker: {
          enabled: false
        }
      }, {
        color: 'white',
        name: 'Prediction',
        data: [24916, 37941, 29742, 29851, 32490, 30282,
          38121, 36885, 33726, 34243, 31050],
        marker: {
          enabled: false,
          symbol: 'circle'
        }
      }],

    }

    Highcharts.chart('graph2', this.options);
  }

}
