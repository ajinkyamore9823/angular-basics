import { Component, ElementRef, HostListener, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BatteryRangeControllerService } from 'api-lib';
import * as Highcharts from 'highcharts';
import { event } from 'jquery';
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
  selectedAlgorithm: any;
  modelId: any;
  paramSubscription: Subscription;

  rulActualResult: any = []
  rulPredictedResult: any = []

  sohActualResult: any = []
  sohPredictedResult: any = []
  @ViewChild('graphDiv') graphDiv: ElementRef

  constructor(private batteryRangeControllerService: BatteryRangeControllerService,
    private route: ActivatedRoute) { }
  ngOnDestroy(): void {
    this.paramSubscription.unsubscribe();
  }

  ngOnInit(): void {

    this.paramSubscription = this.route.queryParams.subscribe((params) => {
      this.datasetId = params.dataSetId;
      this.selectedBatteryName = params.selectedBatteryTitle
      this.selectedAlgorithm = params.selectedAlgorithm;
      this.modelId = params.modelId;
      this.getGraphData()
    });

  }

  @HostListener('window:resize', ['$event'])
  onResized(event: Event) {
    if (this.sohActualResult.length) {
      this.createChartForSOH();
      this.createChartForRUL();
    }
  }

  refreshArray() {
    this.rulActualResult = []
    this.rulPredictedResult = []

    this.sohActualResult = []
    this.sohPredictedResult = []
  }

  getGraphData() {
    this.batteryRangeControllerService.getTrainingResultsUsingGET(this.datasetId, this.selectedAlgorithm, this.modelId).subscribe((res) => {

      const trainingResult = JSON.parse(res.trainingResult);
      this.refreshArray();

      this.rulActualResult = trainingResult.rul_data.Actual_RUL;

      this.rulPredictedResult = trainingResult.rul_data.Predicted_RUL;

      this.sohActualResult = trainingResult.soh_data.Actual_Capacity;
      this.sohPredictedResult = trainingResult.soh_data.Predicted_Capacity;

      this.createChartForSOH();
      this.createChartForRUL();

    })
  }

  createChartForSOH() {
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
        tickInterval: .05,
        min: Math.min(Math.min.apply(Math, this.sohActualResult), Math.min.apply(Math, this.sohPredictedResult)),
        max: Math.max(Math.max.apply(Math, this.sohActualResult), Math.max.apply(Math, this.sohPredictedResult)),
        title: {
          text: 'Cell capacity (unit:Ah)',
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
          text: 'Charge cycle number',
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
        name: 'Actual',
        data: this.sohActualResult,
        marker: {
          enabled: false
        }
      }, {
        color: 'white',
        name: 'Prediction',
        data: this.sohPredictedResult,
        marker: {
          enabled: false
        }
      }],

      tooltip: {
        formatter: function () {
          if (this.series.userOptions.name == 'Actual') {
            return 'Actual Cell Capacity (unit Ah) : ' + this.y + ' <br/>Charge cycle number : ' + this.x;
          }
          else {
            return 'Predicted Cell Capacity (unit Ah) : ' + this.y + ' <br/>Charge cycle number : ' + this.x;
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
        max: Math.max(Math.max.apply(Math, this.rulActualResult), Math.max.apply(Math, this.rulPredictedResult)),
        tickInterval: 20,
        title: {
          text: 'RUL(charge cycle number)',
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
          text: 'Charge cycle number',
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
        name: 'Actual',
        data: this.rulActualResult,
        marker: {
          enabled: false
        }
      }, {
        color: 'white',
        name: 'Prediction',
        data: this.rulPredictedResult,
        marker: {
          enabled: false,
          symbol: 'circle'
        }
      }],

      tooltip: {
        formatter: function () {
          if (this.series.userOptions.name == 'Actual') {
            return 'Actual RUL(charge cycle number) : ' + this.y + ' <br/>Charge cycle number : ' + this.x;
          }
          else {
            return 'Predicted RUL(charge cycle number) : ' + this.y + ' <br/>Charge cycle number : ' + this.x;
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

}
