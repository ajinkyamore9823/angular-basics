import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { BatteryRangeControllerService } from 'api-lib';
import { IntercomService } from 'common-lib';
import * as Highcharts from 'highcharts';
import { Subscription } from 'rxjs';


declare var require: any;
const More = require('highcharts/highcharts-more');
More(Highcharts);


@Component({
  selector: 'lib-vehicle-insights',
  templateUrl: './vehicle-insights.component.html',
  styleUrls: ['./vehicle-insights.component.scss']
})


export class VehicleInsightsComponent implements OnInit, OnDestroy {
  queryApiResponse = [];
  vehicleId: any;
  options: any;
  chartDataSOH: any
  chartDataTemperature: any
  chartDataCCTime: any
  routeSubscribe: Subscription;

  constructor(private activatedRoute: ActivatedRoute, private batteryRangeControllerService: BatteryRangeControllerService, private intercom: IntercomService, private route: Router) { }

  ngOnDestroy(): void {
    this.routeSubscribe.unsubscribe();
  }

  ngOnInit(): void {
    this.intercom.setSelectedModule("trip-mgmt");
    this.getAllVin();


    this.routeSubscribe = this.activatedRoute.paramMap.subscribe((params: ParamMap) => {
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
    this.batteryRangeControllerService.getAllFleetInsightsUsingGET()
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
      }
      );

    this.batteryRangeControllerService.getAllTimeDegradationUsingGET(this.vehicleId)
      .subscribe((response) => {
        this.chartDataCCTime = response;
        this.createChartForCCTime()
      }
      );

  }

  onVehicleChange(event) {
    this.vehicleId = event.vin
    this.route.navigateByUrl(`/screens/data-science/vehicle-insights/${this.vehicleId}`);
  }


/*
    // jscpd:ignore-start
  */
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
        max: this.chartDataSOH.length + 20,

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
        data: this.getSohMean(),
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

    Highcharts.chart('graph1', this.options);
  }
  /*
      // jscpd:ignore-end
  */

  /*
      // jscpd:ignore-start
  */ 
  createChartForTemperature() {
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
        max: this.chartDataTemperature.length + 20,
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
        data: this.getTempMean(),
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

    Highcharts.chart('graph2', this.options);
  }
/*
      // jscpd:ignore-end
  */

  createChartForCCTime() {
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
        max: this.chartDataCCTime.length + 20,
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
        data: this.getCCMean(),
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

    Highcharts.chart('graph3', this.options);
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

}
