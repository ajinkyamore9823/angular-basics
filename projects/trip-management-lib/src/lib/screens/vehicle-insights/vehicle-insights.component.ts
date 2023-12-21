import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { BatteryRangeControllerService } from 'api-lib';
import { IntercomService } from 'common-lib';
import * as Highcharts from 'highcharts';


declare var require: any;
const More = require('highcharts/highcharts-more');
More(Highcharts);


@Component({
  selector: 'lib-vehicle-insights',
  templateUrl: './vehicle-insights.component.html',
  styleUrls: ['./vehicle-insights.component.scss']
})


export class VehicleInsightsComponent implements OnInit {
  queryApiResponse = [];
  vehicleId: any;
  options: any;
  chartDataSOH: any
  chartDataTemperature: any
  chartDataCCTime: any

  constructor(private activatedRoute: ActivatedRoute, private batteryRangeControllerService: BatteryRangeControllerService, private intercom: IntercomService) { }

  ngOnInit(): void {
    this.intercom.setSelectedModule("trip-mgmt")
    this.getAllVin();


    this.activatedRoute.paramMap.subscribe((params: ParamMap) => {
      const vin = params.get('vin');
      if (vin) {
        this.vehicleId = vin
      } else {
        this.vehicleId = 'DY1SL65848Z411254'
      }
      this.getChartData();

    })
  }

  getAllVin() {
    this.batteryRangeControllerService.getAllVinUsingGET()
      .subscribe((response) => {
        this.queryApiResponse = response
      }
      );
  }

  getChartData() {

    this.batteryRangeControllerService.getDetailsOfSohUsingGET(this.vehicleId)
      .subscribe((response) => {
        this.chartDataSOH = response;
        this.createChartForSOH()
      }
      );

    this.batteryRangeControllerService.getDetailsOfTemperatureUsingGET(this.vehicleId)
      .subscribe((response) => {
        this.chartDataTemperature = response;
        this.createChartForTemperature()
        console.log('Temperature res -> ', response);

      },
        (error) => {
        }
      );

    this.batteryRangeControllerService.getAllTimeDegradationUsingGET(this.vehicleId)
      .subscribe((response) => {
        this.chartDataCCTime = response;
        this.createChartForCCTime()
        console.log('TimeDegradation res -> ', response);
      }
      );

  }

  onVehicleChange(event) {
    this.vehicleId = event.vin
    console.log(event, this.vehicleId);
    this.getChartData();
  }



  createChartForSOH() {
    const margin = { top: 20, right: 30, bottom: 40, left: 90 };
    const width = 1200 - margin.left - margin.right;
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
        text: 'State of Health',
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
        title: {
          text: 'Cycle',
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
        name: 'Population Avg',
        data: this.chartDataSOH.map(ele => ele.soh_mean),
        zIndex: 1,
        dashStyle: 'dash',
        color: 'rgb(193, 216, 47)',
        marker: {
          enabled: false
        }
      }, {
        name: 'Range',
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
        data: this.chartDataSOH.map(ele => ele.soh_pred_smooth),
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

    Highcharts.chart('graph1', this.options);
  }

  createChartForTemperature() {
    const margin = { top: 20, right: 30, bottom: 40, left: 90 };
    const width = 1200 - margin.left - margin.right;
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
        text: 'Temperature Variation',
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
        title: {
          text: 'Cycle',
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
          text: 'Temperature (C)',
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
        name: 'Population Avg',
        data: this.chartDataTemperature.map(ele => parseFloat(ele.temperature_mean)),
        zIndex: 1,
        dashStyle: 'dash',
        color: 'rgb(193, 216, 47)',
        marker: {
          enabled: false
        }
      }, {
        name: 'Range',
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
        name: 'Temperature (C)',
        data: this.chartDataTemperature.map(ele => ele.temperature),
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

    Highcharts.chart('graph2', this.options);
  }


  createChartForCCTime() {
    const margin = { top: 20, right: 30, bottom: 40, left: 90 };
    const width = 1200 - margin.left - margin.right;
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
        text: 'CC-Time Degradation',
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
        title: {
          text: 'Cycle',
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
          text: 'CC-Time (sec)',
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
        name: 'Population Avg',
        data: this.chartDataCCTime.map(ele => parseFloat(ele.cc_mean)),
        zIndex: 1,
        dashStyle: 'dash',
        color: 'rgb(193, 216, 47)',
        marker: {
          enabled: false
        }
      }, {
        name: 'Range',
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
        name: 'Temperature (C)',
        data: this.chartDataCCTime.map(ele => ele.cc_smooth),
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


  getRange(chartData) {
    const arr = []
    chartData.forEach(element => {
      arr.push([element.soh_minstd, element.soh_maxstd])
    });
    return arr;
  }

  getRangeForTemperature(chartData) {
    const arr = []
    chartData.forEach(element => {
      arr.push([element.temperature_minstd, element.temperature_maxstd])
    });
    return arr;
  }

  getRangeForCCTime(chartData) {
    const arr = []
    chartData.forEach(element => {
      arr.push([element.cc_minstd, element.cc_maxstd])
    });
    return arr;
  }



}
