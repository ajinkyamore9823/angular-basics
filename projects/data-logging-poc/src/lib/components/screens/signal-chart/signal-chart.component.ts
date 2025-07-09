import { Component, OnInit, Input, ViewChild } from '@angular/core';
import { DropdownComponent, IntercomService, TOASTER_TYPES, TimezoneService } from 'common-lib';
import { CommonUtilityResourceService, ConfigVehicleMonitoringResourceService } from 'api-lib-poc';
import moment from 'moment';

import * as Highcharts from 'highcharts';
import { timer } from 'rxjs';
// const noData = require('highcharts/modules/no-data-to-display')
import noData from 'highcharts/modules/no-data-to-display';
noData(Highcharts);
import { NgxSpinnerService } from 'ngx-spinner';

enum  CHART_TYPE{
  BAR = 'column',
  LINE = 'spline'
}

enum  CHART_DATA_TYPE{
  LIVE = 'live',
  AGGREGATED = 'aggregated'
}

enum TIMEFRAME  {
  MIN5 =  'MIN_5',
  MIN1 = 'MIN_1',
  HOUR1 = 'HOUR_1',
  HOURS3 = 'HOURS_3',
  HOURS24 = 'HOURS_24',
  RAW = 'RAW',
  LIVE = "LIVE"
};

@Component({
  selector: 'lib-signal-chart',
  templateUrl: './signal-chart.component.html',
  styleUrls: ['./signal-chart.component.scss']
})
export class SignalChartComponent implements OnInit {
  @ViewChild('toDateChartCal') toDateChartCalEl: any;
  @ViewChild('chartDuration') elChartDuration: any;
  @ViewChild('chartMenu') child:DropdownComponent;
  @Input() public selectedRowSignal: any;
  @Input() public selectedVin: any;
  @Input() public selectedConfigIds;

  signalChart: any;
  signalLiveChart: any;
  fetchingChartData: boolean = true;
  chartName: any;
  liveChartName: any;

  //For aggregation chart calendar
  fromChartCal = false;
  toChartCal = false;
  chartFilterFromDate: any;
  chartFilterToDate: any;
  chartCustomDate: any;
  fromChartMaxDate = new Date();
  toChartMaxDate: any;
  toChartMinDate: any;
  chartJSON: any;
  chartDateArray: any = [];
  chartSelectedDates: any;

  signalChartDuration = [
    {
      key: 'Today',
      value: 'HOURS_3'
    },
    {
      key: 'Yesterday',
      value: 'HOURS_3'
    },
    {
      key: 'Last Hour',
      value: 'MIN_5'
    },
    {
      key: 'Last 6 Hours',
      value: 'HOUR_1'
    },
    {
      key: 'Last 7 Days',
      value: 'HOURS_24'
    },
    {
      key: 'Custom',
      value: 'HOURS_24'
    }
  ];
  signalChartAggregation = [
    'Average',
    'Min',
    'Max'
  ]
  selectedSignalChartDuration = 'Today';
  selectedSignalChartTimeframe = TIMEFRAME.HOURS3;
  selectedSignalChartAggregation = 'Average';
  selectedSignal: any;
  selectedChartType = CHART_TYPE.LINE;
  selectedChartDataType = CHART_DATA_TYPE.AGGREGATED;
  signalChartObject = {
    minDate: null,
    maxDate: null,
    tickInterval: null,
    labelFormatter: '',
  }
  latestDataSubscription: any;
  fetchChartData: any;
  requestJSONData: any;
  chartSpinnerName: string = '';
  nextDisabled: boolean = false;

  constructor(
    private intercom: IntercomService,
    private timezoneService: TimezoneService,
    private spinnerService: NgxSpinnerService,
    private configVehicleMonitoringResourceService: ConfigVehicleMonitoringResourceService,
    private commonAppUtilityResourceService: CommonUtilityResourceService
  ) { }

  ngOnInit(): void {
    this.chartName = `signal-chart-${this.selectedRowSignal?.signalName}`;
    this.liveChartName = `signal-live-chart-${this.selectedRowSignal?.signalName}`;
    this.chartSpinnerName = `loader-${this.selectedRowSignal?.signalName}`;
    this.selectedSignal = this.selectedRowSignal;
    if(this.selectedSignal) {
      setTimeout(() => {
        this.afterSelectingDuration({key: 'Today', value: 'HOURS_3'});
      }, 300);
    }
  }

  /**Aggregation chart calendar start here */
 
  showChartFilterFromCal(){
    this.toChartCal = false;
    this.fromChartCal = !this.fromChartCal;
  }

  showChartFilterToCal(){
    this.fromChartCal = false;
    if(!this.chartFilterFromDate) {
      this.intercom.showToaster('Error', 'Please select start date!', TOASTER_TYPES.ERROR);
      return;
    }
    this.toChartCal = !this.toChartCal;
  }

  chartFilterFromDateSelected(date) {
    date.setHours(0, 0, 0, 0);
    this.chartFilterFromDate = date;
    this.chartFilterToDate = null;
    this.toChartMinDate = moment(this.chartFilterFromDate);
    this.toChartMaxDate = moment(this.chartFilterFromDate).add(29,'days').isAfter(new Date()) 
    ? new Date() : moment(this.chartFilterFromDate).add(29,'days');
  }

  chartFilterToDateSelected(date) {
    this.chartFilterToDate = date;
    this.checkChartFilterDateRange();
  }

  clearChartFilterFromDate(e?) {
    if(e) {
      e.stopPropagation();
    }
    this.chartFilterFromDate = null;
    this.chartFilterToDate = null;
    this.fromChartCal = false;
    this.toChartCal = false;
  }

  clearChartFilterToDate(e) {
    e.stopPropagation();
    this.chartFilterToDate = null;
    this.toChartCal = false;
  }

  checkChartFilterDateRange() {
    if (Date.parse(this.chartFilterFromDate) >= Date.parse(this.chartFilterToDate)) {
      this.intercom.showToaster('Invalid Date', 'Invalid Date Range!\n Please select a valid end date!', TOASTER_TYPES.ERROR);
      this.chartFilterToDate = null;
      this.toDateChartCalEl.clearDateTime();
      return;
    } else if(Date.parse(this.chartFilterToDate) > Date.parse(this.toChartMaxDate)) {
      this.intercom.showToaster('Invalid Date', 'End date should not be greater than 30 days date range!', TOASTER_TYPES.ERROR);
      this.chartFilterToDate = null;
      this.toDateChartCalEl.clearDateTime();
    } else {
      this.signalChartApiRequest();
    }
  }

  /**Aggregation calendar end here */

  afterSelectingAggregation(event) {
    this.selectedSignalChartAggregation = event;
    this.signalChartApiRequest();
  }

  afterSelectingDuration(event) {
    this.selectedSignalChartDuration = event.key;
    this.selectedSignalChartTimeframe = event.value;
    this.signalChartObject.minDate = null;
    this.signalChartObject.maxDate = null;
    this.chartDateArray = [];
    this.updateChartXaxis();
    if(this.selectedSignalChartDuration != 'Custom') {
      this.chartFilterFromDate = null;
      this.chartFilterToDate = null;
      this.signalChartApiRequest();
    } else {
      this.clearChartFilterFromDate();
    }
  }

  updateChartXaxis() {
    if(this.selectedSignalChartTimeframe === 'HOURS_24') {
      this.signalChartObject.tickInterval = 24 * 3600 * 1000;
      this.signalChartObject.labelFormatter = '%d %b';
    } else if(this.selectedSignalChartTimeframe === 'MIN_5') {
      this.signalChartObject.tickInterval = 300 * 1000;
      this.signalChartObject.labelFormatter = '%H:%M';
    } else if(this.selectedSignalChartTimeframe === 'MIN_1') {
      this.signalChartObject.tickInterval = 60 * 1000;
      this.signalChartObject.labelFormatter = '%H:%M';
    } else if(this.selectedSignalChartTimeframe === 'RAW') {
      this.signalChartObject.tickInterval = 1000;
      this.signalChartObject.labelFormatter = '%M:%S';
    } else if(this.selectedSignalChartTimeframe === 'HOURS_3') {
      this.signalChartObject.tickInterval = 10800 * 1000;
      this.signalChartObject.labelFormatter = '%H:%M';
    } else {
      this.signalChartObject.tickInterval = 3600 * 1000;
      this.signalChartObject.labelFormatter = '%H:%M';
    }
  }

  getSignalChartDateObj(duration) {
    let startDate, endDate;
    switch(duration) {
      case 'Today':
        startDate = moment().startOf('day').toISOString();
        endDate = moment().toISOString();
        break;
      case 'Yesterday':
        startDate = moment().subtract(1, 'day').startOf('day').toISOString();
        endDate = moment().subtract(1, 'day').endOf('day').toISOString();
        break;
      case 'Last Hour':
        startDate = moment().subtract(1, 'hours').toISOString();
        endDate = moment().toISOString();
        break;
      case 'Last 6 Hours':
        startDate = moment().subtract(6, 'hours').toISOString();
        endDate = moment().toISOString();
        break;
      case 'Last 7 Days':
        startDate = moment().subtract(6, 'day').startOf('day').toISOString();
        endDate = moment().toISOString();
        break;
      case 'Custom':
        startDate = this.timezoneService.formatDateToISOString(this.chartFilterFromDate);
        endDate = this.timezoneService.formatDateToISOString(this.chartFilterToDate, true);
        break;
      default:
        if(this.selectedSignalChartTimeframe === 'HOURS_3') {
          startDate = moment(this.chartCustomDate).startOf('day').toISOString();
          endDate = moment(this.chartCustomDate).endOf('day').toISOString();
        } else if(this.selectedSignalChartTimeframe === 'HOUR_1') {
          startDate = this.chartCustomDate;
          endDate = moment(this.chartCustomDate).add(3, 'hours').subtract(1, 'seconds').toISOString();
        } else if(this.selectedSignalChartTimeframe === 'MIN_5') {
          startDate = this.chartCustomDate;
          endDate = moment(this.chartCustomDate).add(1, 'hours').subtract(1, 'seconds').toISOString();
        } else if(this.selectedSignalChartTimeframe === 'MIN_1') {
          startDate = this.chartCustomDate;
          endDate = moment(this.chartCustomDate).add(5, 'minutes').subtract(1, 'seconds').toISOString();
        } else if(this.selectedSignalChartTimeframe === 'RAW') {
          startDate = this.chartCustomDate;
          endDate = moment(this.chartCustomDate).add(1, 'minutes').subtract(1, 'seconds').toISOString();
        }
        break;
    }
    return { startDate, endDate };
  }

  signalChartApiRequest() {
    if(this.selectedSignalChartDuration) {
      this.chartDateArray = [];
    }
    this.chartSelectedDates = this.getSignalChartDateObj(this.selectedSignalChartDuration);
    const requestJSON = {
      startDate: this.chartSelectedDates?.startDate,
      endDate: this.chartSelectedDates?.endDate,
      vin: this.selectedVin,
      timeframe: this.selectedSignalChartTimeframe,
      signalName: this.selectedSignal?.signalName,  
      aggregationType: this.selectedSignalChartAggregation.toUpperCase()
    }
    if(!this.chartSelectedDates.startDate && !this.chartSelectedDates.endDate) {
      this.chartJSON = { aggregatedValues: [] };
      this.createSignalChart();
    } else {
      this.getSignalChartData(requestJSON);
    }
  }


  signalChartDataBricksAPI(requestJSON){
    this.nextDisabled = false;
    this.fetchingChartData = true;
    this.spinnerService.show(this.chartSpinnerName);

    this.commonAppUtilityResourceService.getAggregatedSignalValuesFromDataBricksUsingPOST(requestJSON).subscribe((resp:any) => {
      this.fetchingChartData = false;
      this.spinnerService.hide(this.chartSpinnerName);
      this.chartJSON = resp;
      this.createSignalChart();
      if(!this.chartJSON?.aggregatedValues.length && new Date(this.chartSelectedDates?.endDate) > new Date()) {
        this.nextDisabled = true;
        return;
      }
    }, error => {
      this.fetchingChartData = false;
      this.spinnerService.hide(this.chartSpinnerName);
      this.chartJSON = { aggregatedValues: [] };
      this.createSignalChart();
    })

  }

  signalChartApiCall(requestJSON) {
    this.nextDisabled = false;
    this.fetchingChartData = true;
    this.spinnerService.show(this.chartSpinnerName);
    // if(this.signalChart) {
    //   this.signalChart.showLoading('Loading...');
    // }
    this.configVehicleMonitoringResourceService.getAggregatedSignalValuesUsingPOST(requestJSON).subscribe((resp:any) => {
      this.fetchingChartData = false;
      this.spinnerService.hide(this.chartSpinnerName);
      this.chartJSON = resp;
      this.createSignalChart();
      if(!this.chartJSON.aggregatedValues.length && new Date(this.chartSelectedDates.endDate) > new Date()) {
        this.nextDisabled = true;
        return;
      }
    }, error => {
      this.fetchingChartData = false;
      this.spinnerService.hide(this.chartSpinnerName);
      this.chartJSON = { aggregatedValues: [] };
      this.createSignalChart();
    })
  }

  signalLiveChartApiCall(requestJSON) {
    this.fetchingChartData = true;
    this.spinnerService.show(this.chartSpinnerName);
    this.configVehicleMonitoringResourceService.getAggregatedSignalValuesUsingPOST(requestJSON).subscribe((resp:any) => {
      this.fetchingChartData = false;
      this.spinnerService.hide(this.chartSpinnerName);
      this.chartJSON = resp;
      if(this.signalLiveChart) {
        this.updateSignalLiveChart();
      } else {
        this.createSignalLiveChart();
      }
    }, error => {
      this.fetchingChartData = false;
      this.spinnerService.hide(this.chartSpinnerName);
      this.chartJSON = { aggregatedValues: [] };
      if(this.signalLiveChart) {
        this.updateSignalLiveChart();
      } else {
        this.createSignalLiveChart();
      }
    })
  }

  getFormattedDateForChart(date) {
    return moment(date).valueOf();
  }

  toggleChart(event){
    if (event.value === CHART_TYPE.LINE) {
      this.selectedChartType = CHART_TYPE.LINE;
    } else {
      this.selectedChartType = CHART_TYPE.BAR;
    }
    if(this.selectedChartDataType === CHART_DATA_TYPE.AGGREGATED) {
      this.createSignalChart();
    } else {
      this.updateSignalLiveChart();
    }
  }

  resetAggregateChartData() {
    this.chartSelectedDates.startDate = null;
    this.chartSelectedDates.endDate = null;
    this.chartFilterFromDate = null;
    this.chartFilterToDate = null;
    this.selectedSignalChartTimeframe = TIMEFRAME.HOURS3;
    this.selectedSignalChartAggregation = 'Average';
  }

  toggleChartDataType(event) {
    if (event.value === CHART_DATA_TYPE.AGGREGATED) {
      this.signalLiveChart = null;
      this.selectedChartDataType = CHART_DATA_TYPE.AGGREGATED;
      if(this.latestDataSubscription) {
        this.latestDataSubscription.unsubscribe();
      }
      this.resetAggregateChartData();
      this.afterSelectingDuration({key: 'Today', value: 'HOURS_3'});
    } else {
      this.selectedChartDataType = CHART_DATA_TYPE.LIVE;
      this.getLatestChartData();
    }
  }
  
  createSignalChart() {
    let chartMappingData = [];
    let xAxisLabelName;
    let xAxisStep = 0;
    const _this = this;
    if(this.chartJSON.aggregatedValues.length > 0) {
      this.chartJSON.aggregatedValues.forEach(item => {
        chartMappingData.push({
          x: this.getFormattedDateForChart(item.time),
          y: item.aggregatedValue,
        })
      });
    }
    if(this.chartJSON.aggregatedValues.length <= 15) {
      xAxisStep = 1;
    }

    if(this.selectedSignalChartTimeframe === 'HOURS_24') {
      xAxisLabelName = 'days';
    } else if(this.selectedSignalChartTimeframe === 'MIN_5' 
      || this.selectedSignalChartTimeframe === 'MIN_1') {
      xAxisLabelName = 'minutes';
    } else if(this.selectedSignalChartTimeframe === 'RAW') {
      xAxisLabelName = 'seconds';
    } else {
      xAxisLabelName = 'hours';
    }
    this.signalChart = Highcharts.chart(this.chartName, {
      chart: {
        type: this.selectedChartType,
        backgroundColor: 'rgba(41,61,74,0)',
        height: 250
      },
      title: {
        text: '',
        style: {
          color: '#F5F5F5',
          fontSize: '14px',
        }
      },
      credits: {
        enabled: false
      },
      loading: {
        style: {
          color: '#F5F5F5',
          backgroundColor: '#FFF'
        }
      },
      xAxis:{
        title: {
          text: `Time in ${xAxisLabelName}${xAxisLabelName !== 'days' ? ' (' + moment(this.chartSelectedDates.startDate).format('MMM D, YYYY') + ')' : ''}`,
          style: {
            color: '#F5F5F5'
          }
        },
        type: 'datetime',
        labels: {
          step: xAxisStep,
          style: {
            color: '#F5F5F5'
          },
          formatter: (data) => { 
            const date: any = data.value;
            return Highcharts.dateFormat(this.signalChartObject.labelFormatter, date); 
          }
        },
        lineColor: '#7b7b7b',
        tickInterval: this.signalChartObject.tickInterval,
        min: this.signalChartObject.minDate,
        max: this.signalChartObject.maxDate,
      },
      yAxis:{
        title: {
          text: this.selectedSignal.unit?`Value in ${this.selectedSignal.unit}`:'Value',
          style: {
            color: '#F5F5F5'
          }
        },
        labels: {
          style: {
            color: '#F5F5F5'
          }
        },
        gridLineColor: '#7b7b7b',
      },
      lang: {
        noData: 'No data available'
      },
      noData: {
          style: {
              fontWeight: 'bold',
              fontSize: '14px',
              color: '#F5F5F5'
          },
          position: {
            verticalAlign: 'middle',
            y: 20
          }
      },
      plotOptions: {
        series: {
          point: {
            events: {
              click: (data) => { 
                if(this.selectedChartDataType === CHART_DATA_TYPE.AGGREGATED) {
                  this.chartCustomDate = new Date(data.point.options.x).toISOString();
                  if(this.selectedSignalChartTimeframe !== TIMEFRAME.RAW) {
                    this.chartDateArray.push({
                      startDate: this.chartSelectedDates.startDate,
                      endDate: this.chartSelectedDates.endDate,
                      duration: this.selectedSignalChartDuration,
                      timeframe: this.selectedSignalChartTimeframe
                    });
                    this.selectedSignalChartDuration = '';
                    if(this.elChartDuration) {
                      this.elChartDuration.resetLabel();
                    }
                    if(this.selectedSignalChartTimeframe === 'HOURS_24') {
                      this.selectedSignalChartTimeframe = TIMEFRAME.HOURS3;
                    } else if (this.selectedSignalChartTimeframe === 'HOURS_3') {
                      this.selectedSignalChartTimeframe = TIMEFRAME.HOUR1;
                    } else if(this.selectedSignalChartTimeframe === 'HOUR_1') {
                      this.selectedSignalChartTimeframe = TIMEFRAME.MIN5;
                    } else if(this.selectedSignalChartTimeframe === 'MIN_5') {
                      this.selectedSignalChartTimeframe = TIMEFRAME.MIN1;
                    } else if(this.selectedSignalChartTimeframe === 'MIN_1') {
                      this.selectedSignalChartTimeframe = TIMEFRAME.RAW;
                    }
                    this.clearChartFilterFromDate();
                    this.chartSelectedDates = this.getSignalChartDateObj(this.selectedSignalChartDuration);
                    const requestJSON = {
                      startDate: this.chartSelectedDates.startDate,
                      endDate: this.chartSelectedDates.endDate,
                      timeframe: this.selectedSignalChartTimeframe,
                      vin: this.selectedVin,
                      signalName: this.selectedSignal?.signalName,
                      aggregationType: this.selectedSignalChartAggregation.toUpperCase()
                    };
                    this.updateChartXaxis();
                    this.getSignalChartData(requestJSON);
                  }
                }
              }
            }
          }
        }
      },
      tooltip: {
        outside: true,
        useHTML: true,
        formatter: function () {
          const date = moment(this.x).format("DD MMM YYYY hh:mm:ss a");
          return `<div class="chart-tooltip"><b>${date}</b> <br /> <b>
          ${_this.selectedChartDataType === CHART_DATA_TYPE.AGGREGATED ? _this.selectedSignalChartAggregation : 'Value'}:</b> ${this.y} </div>`;
        },
      },
      series: [{
        name: 'Signal Value',
        showInLegend: false,
        color: '#4DBAC1',
        type: this.selectedChartType,
        data: chartMappingData,
      }],
      legend: {
        itemStyle: {
          color: '#F5F5F5'
        }
      }
    });

    // if(this.signalChart) {
    //   this.signalChart.hideLoading();
    // }
  }

  createSignalLiveChart() {
    const chartMappingData = [];
    if(this.chartJSON.aggregatedValues.length > 0) {
      this.chartJSON.aggregatedValues.forEach(item => {
        chartMappingData.push({
          x: this.getFormattedDateForChart(item.time),
          y: item.aggregatedValue,
        })
      });
    }
    this.signalLiveChart = Highcharts.chart(this.liveChartName, {
      chart: {
        type: this.selectedChartType,
        backgroundColor: 'rgba(41,61,74,0)',
        height: 250
      },
      title: {
        text: '',
        style: {
          color: '#F5F5F5',
          fontSize: '14px',
        }
      },
      credits: {
        enabled: false
      },
      loading: {
        style: {
          color: '#F5F5F5',
          backgroundColor: '#FFF'
        }
      },
      xAxis:{
        title: {
          text: `Time in seconds`,
          style: {
            color: '#F5F5F5'
          }
        },
        type: 'datetime',
        labels: {
          style: {
            color: '#F5F5F5'
          },
          formatter: (data) => { 
            const date: any = data.value;
            return Highcharts.dateFormat(this.signalChartObject.labelFormatter, date); 
          }
        },
        lineColor: '#7b7b7b',
        tickInterval: this.signalChartObject.tickInterval,
        min: this.signalChartObject.minDate,
        max: this.signalChartObject.maxDate,
      },
      yAxis:{
        title: {
          text: this.selectedSignal.unit?`Value in ${this.selectedSignal.unit}`:'Value',
          style: {
            color: '#F5F5F5'
          }
        },
        labels: {
          style: {
            color: '#F5F5F5'
          }
        },
        gridLineColor: '#7b7b7b',
      },
      lang: {
        noData: 'No data received in last 4 minutes'
      },
      noData: {
          style: {
              fontWeight: 'bold',
              fontSize: '14px',
              color: '#F5F5F5'
          },
          position: {
            verticalAlign: 'middle',
            y: 20
          }
      },
      tooltip: {
        outside: true,
        useHTML: true,
        formatter: function () {
          const date = moment(this.x).format("DD MMM YYYY hh:mm:ss a");
          return `<div class="chart-tooltip"><b>${date}</b> <br /> <b>
          Value:</b> ${this.y} </div>`;
        },
      },
      series: [{
        name: 'Signal Value',
        showInLegend: false,
        color: '#4DBAC1',
        type: this.selectedChartType,
        data: chartMappingData,
      }],
      legend: {
        itemStyle: {
          color: '#F5F5F5'
        }
      }
    });
  }

  updateSignalLiveChart() {
    const chartMappingData = [];
    if(this.chartJSON.aggregatedValues.length > 0) {
      this.chartJSON.aggregatedValues.forEach(item => {
        chartMappingData.push({
          x: this.getFormattedDateForChart(item.time),
          y: item.aggregatedValue,
        })
      });
    }
    this.signalLiveChart.series[0].update({
      name: 'Signal Value',
      showInLegend: false,
      color: '#4DBAC1',
      type: this.selectedChartType,
      data: chartMappingData,
    });
  }

  previousChartShow() {
    let getPreviousChartData = this.chartDateArray.pop();
    this.selectedSignalChartTimeframe = getPreviousChartData.timeframe;
    this.chartSelectedDates.startDate = getPreviousChartData?.startDate;
    this.chartSelectedDates.endDate = getPreviousChartData?.endDate;
    const requestJSON = {
      startDate: getPreviousChartData.startDate,
      endDate: getPreviousChartData.endDate,
      timeframe: getPreviousChartData.timeframe,
      vin: this.selectedVin,
      signalName: this.selectedSignal?.signalName,
      aggregationType: this.selectedSignalChartAggregation.toUpperCase()
    };
    this.updateChartXaxis();
    this.getSignalChartData(requestJSON);
    if(!this.chartDateArray.length) {
      this.selectedSignalChartDuration = getPreviousChartData.duration;
      if(this.elChartDuration) {
        this.elChartDuration.setValue(this.selectedSignalChartDuration);
      }
    }
  }

  getLatestChartData() {
    this.latestDataSubscription = timer(0, 60000).subscribe(() => {
      this.latestChartDataAPICall();
    });
  }

  latestChartDataAPICall() {
    this.signalChartObject.tickInterval = null;
    this.signalChartObject.labelFormatter = '%M:%S';

    const startDate = moment().subtract(4, 'minutes').toISOString();
    const endDate = moment().toISOString();

    const requestJSON = {
      startDate: startDate,
      endDate: endDate,
      timeframe: TIMEFRAME.LIVE,
      vin: this.selectedVin,
      signalName: this.selectedSignal?.signalName,
      aggregationType: 'AVERAGE'
    };
    this.signalLiveChartApiCall(requestJSON);
  }

  ngOnDestroy() {
    if(this.latestDataSubscription) {
      this.latestDataSubscription.unsubscribe();
    }
  }


    getPreviousIntervalData(){

      let startDate = moment(this.chartSelectedDates.startDate);
      let endDate = moment(this.chartSelectedDates.endDate);

      // Calculate the duration between startDate and endDate
      let duration = moment.duration(endDate.diff(startDate));

      // Set the new endDate to the current startDate
      this.chartSelectedDates.endDate = startDate.clone();
      this.chartSelectedDates.endDate = moment(this.chartSelectedDates.endDate).subtract(1, 'seconds')
      // Set the new startDate to the original startDate minus the duration
      this.chartSelectedDates.startDate = startDate.clone().subtract(duration);
      this.chartSelectedDates.startDate = moment(this.chartSelectedDates.startDate).subtract(1, 'seconds');

      this.child.resetLabel();
      const requestJSON = {
        startDate: this.chartSelectedDates.startDate,
        endDate: this.chartSelectedDates.endDate,
        vin: this.selectedVin,
        timeframe: this.selectedSignalChartTimeframe,
        signalName: this.selectedSignal?.signalName,  
        aggregationType: this.selectedSignalChartAggregation.toUpperCase()
      }
      
      this.getSignalChartData(requestJSON);
  }

  getNextIntervalData(){
    if(this.nextDisabled) {
      return;
    }
    
    let startDate = moment(this.chartSelectedDates.startDate);
    let endDate = moment(this.chartSelectedDates.endDate);

    // Calculate the duration between startDate and endDate
    let duration = moment.duration(endDate.diff(startDate));

    // Set the new startDate to the current endDate
    this.chartSelectedDates.startDate = endDate.clone();

    // Set the new endDate to the new startDate plus the duration
    this.chartSelectedDates.endDate = endDate.clone().add(duration);

    this.child.resetLabel();

     const requestJSON = {
        startDate: this.chartSelectedDates.startDate,
        endDate: this.chartSelectedDates.endDate,
        vin: this.selectedVin,
        timeframe: this.selectedSignalChartTimeframe,
        signalName: this.selectedSignal?.signalName,  
        aggregationType: this.selectedSignalChartAggregation.toUpperCase()
      }
    
     this.getSignalChartData(requestJSON);
  }



  getSignalChartData(requestJSON){
    if(requestJSON?.timeframe == TIMEFRAME.RAW) {
      const requestJSONRAW = {
        startDate: this.chartSelectedDates?.startDate,
        endDate: this.chartSelectedDates?.endDate,
        vin: this.selectedVin,
        signalName: this.selectedSignal?.signalName,
        configType:this.selectedSignal?.configType
      };
      this.signalChartDataBricksAPI(requestJSONRAW);
    }else{
      this.signalChartApiCall(requestJSON);
    }
  }
  
}
