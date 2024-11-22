import { Component, ElementRef, HostListener, OnInit, SimpleChange, ViewChild } from '@angular/core';
import { MatMenuTrigger } from '@angular/material/menu';
import { UsageBehaviourResourceService } from 'api-lib';
import Highcharts from 'highcharts';
import drilldown from 'highcharts/modules/drilldown';

drilldown(Highcharts);

@Component({
  selector: 'lib-usage-behaviour-dashboard',
  templateUrl: './usage-behaviour-dashboard.component.html',
  styleUrls: ['./usage-behaviour-dashboard.component.scss']
})
export class UsageBehaviourDashboardComponent implements OnInit {

  selectedCardIndex: number = 0;
  public options: any;
  @ViewChild('graphDiv') graphDiv: ElementRef;
  mainContentOptions = {
    tabs: ['Dashboard']
  };
  activeSlide = 'Dashboard';
  selectedTime = 'totalTime';

  appsArr=['All Applications'];
  selectedApp = this.appsArr[0];
  timePeriodArr=['Last 7 Days','Last 1 month','Last 3 months','Last 6 months'];
  selectedPeriod=this.timePeriodArr[0];
  startDate = null;
  endDate = null;
  formatedDate=null;
  @ViewChild(MatMenuTrigger, { static: true, read: ElementRef })
  userMenu: ElementRef<HTMLElement>;
  @ViewChild("rangePickerCal") rangePickerCal:any;
  minDate: Date = new Date(new Date().setFullYear(new Date().getFullYear() - 1));
  maxDate: Date = new Date();
  timeData=null;

  constructor(
    public usageBehaviourResourceService: UsageBehaviourResourceService,
  ) {}

  ngOnInit() {
    this.loadAppsDropdown();
    this.selectAllCard(0);
    this.drillDownGraph();
    this.usersByTime();
    this.userEngagementGraph();
    this.onPeriodChange(this.timePeriodArr[0]);
    this.setTotalTimeSpendData();
  }

  @HostListener('window:resize', ['$event'])
  onResized(event: Event) {
    this.totalTimeGraph();
    this.drillDownGraph();
    this.usersByTime();
    this.userEngagementGraph();
  }

  loadAppsDropdown()
  {
    this.usageBehaviourResourceService.getApplicationDropdownUsingGET().
    subscribe((resp)=>{
      this.appsArr = [...this.appsArr,...resp.applications];
    })
  }

  onAppChange(selectedVal)
  {
    this.selectedApp=selectedVal;
    this.setTotalTimeSpendData();
  }

  get userMenuData() {
    return {
      menuWidth: this.userMenu.nativeElement.clientWidth
    };
  }

  onPeriodChange(selectedVal)
  {
    if(!this.timePeriodArr.includes(selectedVal))
    {
      this.openCalendar();
    }
    else
    {
      this.selectedPeriod=selectedVal;
      this.formatDates(this.selectedPeriod);
      this.rangePickerCal?.clearPeriod();
      this.formatedDate=null;
    }
    this.setTotalTimeSpendData();
  }

  setTotalTimeSpendData()
  {
    if(this.selectedApp=='All Applications')
    {
      this.usageBehaviourResourceService.timeSpentByAppsUsingGET('all',this.startDate,this.endDate).subscribe((resp)=>{
        this.timeData=resp;
        this.totalTimeGraph();
      })
    }
    else{
      const options2 = { year: 'numeric', month: '2-digit', day: '2-digit' };
      let endDate:any = new Date();
      let startDate:any = new Date(new Date().getTime() - 6 * 24 * 60 * 60 * 1000);
      startDate = startDate.toLocaleDateString('en-ca', options2);
      endDate = endDate.toLocaleDateString('en-ca', options2);

      this.usageBehaviourResourceService.timeSpentByAppUsingGET(this.selectedApp,startDate,endDate).subscribe((resp)=>{
        this.timeData=resp;
        this.totalTimeGraph();
      })
    }
  }


  formatDates(selectedPeriod)
  {
    this.startDate = new Date();
    this.endDate = new Date();
    const options2 = { year: 'numeric', month: '2-digit', day: '2-digit' };
    switch(selectedPeriod)
    {
      case this.timePeriodArr[0]:
        this.startDate = new Date(new Date().getTime() - 6 * 24 * 60 * 60 * 1000);
        break;
      case this.timePeriodArr[1]:
        this.startDate.setMonth(this.startDate.getMonth() - 1);
        break;
      case this.timePeriodArr[2]:
        this.startDate.setMonth(this.startDate.getMonth() - 3);
        break;
      case this.timePeriodArr[3]:
        this.startDate.setMonth(this.startDate.getMonth() - 6);
        break;
    }
    this.startDate=this.startDate.toLocaleDateString('en-ca', options2);
    this.endDate=this.endDate.toLocaleDateString('en-ca', options2);
  }

  openCalendar()
  {
    this.rangePickerCal.openDatePicker();
  }

  onDateRangeSelected(dateRange) {
    this.formatDateRange(dateRange.start,dateRange.end);
  }
  
  formatDateRange(start, end) {
    const options = { year: 'numeric', month: 'short', day: '2-digit' };
    const options2 = { year: 'numeric', month: '2-digit', day: '2-digit' };
    this.startDate = start.toLocaleDateString('en-ca', options2);
    this.endDate = end.toLocaleDateString('en-ca', options2);
    this.formatedDate=start.toLocaleDateString('en-US', options)+" - "+end.toLocaleDateString('en-US', options);
    this.selectedPeriod=this.formatedDate;
    this.setTotalTimeSpendData();
  }

  selectAllCard(i: number) {
    this.selectedCardIndex = i;
    this.drillDownGraph();
  }

  getBorderOnSelection(index: number) {
    if (this.selectedCardIndex === index) {
      return '8px solid #C1D82F';
    } else {
      return 'none';
    }
  }

  chartData = {
    "summary": {
      "totalUsers": "18,345",
      "totalDrives": "60,436",
      "totalDataUsage": "32 GB",
      "avgDriveDuration": "85m 44s"
    },
    "yAxisTitle": "Users",
    "yAxisUnit": "users",
    "seriesData": [
    {
      "name": "Months",
      "data": [
        {
          "name": "January",
          "y": 29,
          "drilldown": "jan"
        },
        {
          "name": "February",
          "y": 71,
          "drilldown": "feb"
        },
        {
          "name": "March",
          "y": 106,
          "drilldown": "mar"
        }
      ]
    }
  ],
    "drilldownData": [
      {
        "id": "jan",
        "name": "January",
        "data": [
          ["1 Jan", 5],
          ["2 Jan", 10],
          ["3 Jan", 15],
          ["4 Jan", 25],
          ["5 Jan", 30],
          ["6 Jan", 35],
          ["7 Jan", 15],
          ["8 Jan", 5],
          ["9 Jan", 10],
          ["10 Jan", 15],
          ["11 Jan", 25],
          ["12 Jan", 30],
          ["13 Jan", 35],
          ["14 Jan", 15],
          ["15 Jan", 5],
          ["16 Jan", 10],
          ["17 Jan", 15],
          ["18 Jan", 25],
          ["19 Jan", 30],
          ["20 Jan", 35],
          ["21 Jan", 25],
          ["22 Jan", 30],
          ["23 Jan", 35],
          ["24 Jan", 15],
          ["25 Jan", 5],
          ["26 Jan", 10],
          ["27 Jan", 15],
          ["28 Jan", 25],
          ["29 Jan", 30],
          ["30 Jan", 35],
          ["31 Jan", 35],
        ]
      },
      {
        "id": "feb",
        "name": "February",
        "data": [
          ["1 Feb", 7],
          ["2 Feb", 12],
          ["3 Feb", 20],
          ["4 Feb", 24],
          ["5 Feb", 40],
          ["6 Feb", 15],
          ["7 Feb", 30]
        ]
      },
      {
        "id": "mar",
        "name": "March",
        "data": [
          ["1 Mar", 8],
          ["2 Mar", 14],
          ["3 Mar", 22],
          ["4 Mar", 22],
          ["5 Mar", 22],
          ["6 Mar", 22],
          ["7 Mar", 22]
        ]
      }
    ]
  }

  tableDetails = [
    {
      "appName": "Here Navigation",
      "feature": "Finding Shorter Routes",
      "users": "134"
    },
    {
      "appName": "HVAC",
      "feature": "Adjusting as per external climate",
      "users": "127"
    },
    {
      "appName": "Launcher",
      "feature": "Customization of themes",
      "users": "98"
    },
    {
      "appName": "AirConsole",
      "feature": "Mariokart Racing",
      "users": "67"
    },
    {
      "appName": "Phone",
      "feature": "Group Calls",
      "users": "53"
    },
    {
      "appName": "PhoneBook",
      "feature": "Synching Contacts",
      "users": "31"
    },
  ];

  drillDownGraph() {
    this.options = {
      chart: {
        type: 'column',
        backgroundColor: '#202C33',
      },
      credits: {
        enabled: false
      },
      title: {
        text: null
      },
      legend: {
        enabled: false
      },
      xAxis: {
        type: 'category',
        labels: {
          style: {
            color: '#a9adb2',
          }
        },
        lineWidth: 0,
        lineColor: '#3F4B5C',
        lineDashStyle: 'Dash',
        gridLineWidth: 0,
      },
      yAxis: {
        title: {
          text: this.chartData.yAxisTitle,
          style: {
            color: '#B1B1B1'
          }
        },
        labels: {
          style: {
            color: '#a9adb2'
          }
        },
        gridLineColor: '#3F4B5C',
        gridLineDashStyle: 'Dash',
        gridLineWidth: 1
      },
      plotOptions: {
        series: {
          borderWidth: 0,
          pointWidth: 30,
          borderRadius: 20,
          dataLabels: {
            enabled: false,
          },
          color: '#C1D82F',
        },
      },
      tooltip: {
        useHTML: true,
        backgroundColor: '#04304C',
        borderColor: '#C1D82F',
        borderWidth: 1,
        style: {
          color: '#FFFFFF'
        },
        formatter: function () {
          return `<div style="font-size: 13px;">${this.point.name}: ${this.y} </div>`;
        }
      },
      series: this.chartData.seriesData,
      drilldown: {
        activeAxisLabelStyle: {
          color: '#a9adb2',
          textDecoration: 'none',
        },
        activeDataLabelStyle: {
          color: '#a9adb2',
          textDecoration: 'none',
        },
        breadcrumbs: {
          position: {
            align: 'right'
          },
          showFullPath: false,
          format: 'Months',
          buttonTheme: {
            style: {
              color: 'White',
              fontSize: '14px',
              fontWeight: 'bold',
            },
            states: {
              hover: {
                style: {
                  color: 'Black',
                  fontSize: '14px',
                  fontWeight: 'bold',
                }
              },
            }
          },
        },
        series: this.chartData.drilldownData,
      }
    }
    Highcharts.chart('Graph1', this.options);
  }
  

  totalTimeGraph() {

    this.options = {
      chart: {
        type: 'column',
        zoomType: 'xy',
        backgroundColor: '#202C33',
      },
      credits: {
        enabled: false
      },
      title: {
        text: null
      },
      subtitle: {
        text: null
      },
      legend: {
        enabled: false
      },
      xAxis: {
        categories:  this.timeData.totalTimes.map(app => {
          if(this.selectedApp==this.appsArr[0])  
          {
            return app.application;
          }
          else
          {
            const date=new Date(app.date);
            return date.toLocaleString('end-US',{weekday: 'short'});
          }
        }),
        labels: {
          overflow: 'justify',
          style: {
            color: '#a9adb2'
          }
        },
        lineWidth: 0,
        lineColor: '#3F4B5C',
        lineDashStyle: 'Dash',
        gridLineWidth: 0,
      },
      yAxis: {
        min: 0,
        title: {
          text: 'Time in mins',
          style: {
            color: '#B1B1B1'
          }
        },
        labels: {
          overflow: 'justify',
          style: {
            color: '#a9adb2'
          }
        },
        gridLineColor: '#3F4B5C',
        gridLineDashStyle: 'Dash',
        gridLineWidth: 1,
      },
      plotOptions: {
        column: {
          stacking: 'normal',
          borderWidth: 0,
          pointWidth: 20.5,
          borderRadius: 20,
          dataLabels: {
            enabled: false 
          }
        }
      },
      tooltip: {
        useHTML: true,
        backgroundColor: '#04304C',
        borderColor: '#C1D82F',
        borderWidth: 1,
        style: {
          color: '#FFFFFF'
        },
        formatter: function () {
          return `<div style="font-size: 13px;">${this.x}: ${this.y} mins</div>`;
        }
      },
      series: [{
        name: 'Time',
        data: this.selectedTime=='totalTime' ? this.timeData.totalTimes.map(app => app.timeDuration):this.timeData.averageTime.map(app => app.timeDuration),
        color: '#C1D82F'
      }]
    }
    Highcharts.chart('Graph2', this.options);

  }

  usersByTime() {
    this.options = {
      chart: {
        type: 'column',
        zoomType: 'xy',
        backgroundColor: '#202C33'
      },
      credits: {
        enabled: false
      },
      title: {
        text: null
      },
      subtitle: {
        text: null
      },
      legend: {
        itemStyle: {
          color: '#B1B1B1'
        }
      },
      xAxis: {
        categories: ['12am - 4am', '4am - 8am', '8am - 12pm', '12pm - 4pm', '4pm - 8pm', '8pm - 12am'],
        labels: {
          overflow: 'justify',
          style: {
            color: '#a9adb2'
          }
        },
        lineWidth: 1,
        lineColor: '#3F4B5C',
        gridLineWidth: 0,
      },
      yAxis: {
        min: 0,
        title: {
          text: 'Total Users',
          style: {
            color: '#B1B1B1'
          }
        },
        labels: {
          overflow: 'justify',
          style: {
            color: '#a9adb2'
          }
        },
        gridLineColor: '#3F4B5C', 
        gridLineDashStyle: 'Dash',
        gridLineWidth: 1, 
      },
      plotOptions: {
        column: {
          stacking: 'normal',
          borderWidth: 0, 
          pointWidth: 20.5, 
          borderRadius: 20,
          dataLabels: {
            enabled: false 
          }
        }
      },
      tooltip: {
        shared: true,
        useHTML: true,
        backgroundColor: '#04304C',
        borderColor: '#C1D82F',
        borderWidth: 1,
        style: {
          color: '#FFFFFF'
        },
        formatter: function() {
          let s = `<div style="position: relative; display: flex; align-items: center; justify-content: center;">`;
          this.points.forEach(point => {
              s += `<span style="color:${point.color}; font-size: 15px; margin-left:10px;margin-right:8px; height=40px">&#11044;</span> 
                    <span style="height=40px;font-size: 13px;display: flex; align-items: center;">${point.y}</span>`;
          });
          s += `<div style="position: absolute; top: 22px; left: 50%; margin-left: -5px; 
          border: 1px solid #C1D82F; display: block; width: 14px; height: 14px; 
          transform: rotate(45deg); background-color: #04304C; 
          border-left: 0; border-top: 0; z-index: 1000; pointer-events: none;"></div>`;
          s += `</div>`;
          return s;
        },
        positioner: function(labelWidth, labelHeight, point) {
          const x = point.plotX + this.chart.plotLeft - (labelWidth / 2);
          const y = point.plotY + this.chart.plotTop - labelHeight - 10; // 10 pixels above the bar
          return { x: x, y: y };
        }
      },
      series: [{
        name: 'Here Navigation',
        data: [120, 150, 200, 170, 220, 130],
        color: '#B0C2CB'
      }, {
        name: 'AirConsole',
        data: [90, 100, 150, 130, 160, 110],
        color: '#E4CCFF'
      }, {
        name: 'HVAC',
        data: [80, 120, 90, 100, 140, 130],
        color: '#49B6B4'
      }, {
        name: 'Launcher',
        data: [70, 80, 100, 90, 110, 95],
        color: '#699BF7'
      }, {
        name: 'Phone',
        data: [60, 70, 80, 75, 85, 65],
        color: '#F4A79D'
      }, {
        name: 'PhoneBook',
        data: [50, 60, 70, 65, 75, 55],
        color: '#FEFFC5'
      }]
    }
    Highcharts.chart('Graph3', this.options);
  }


  userEngagementGraph() {
    this.options = {
      chart: {
        type: 'line',
        backgroundColor: '#202C33'
      },
      credits: {
        enabled: false
      },
      legend: {
        enabled: false
      },
      title: {
        text: null
      },
      subtitle: {
        text: null
      },
      xAxis: {
        categories: ['Here Navigation', 'AirConsole', 'HAVC', 'Launcher', 'Phone', 'PhoneBook'],
        labels: {
          style: {
            color: '#a9adb2'
          }
        },
        lineWidth: 0,
        lineColor: '#3F4B5C',
        lineDashStyle: 'Dash',
        gridLineWidth: 0,
      },
      yAxis: {
        min: 0,
        title: {
          text: 'Users',
          style: {
            color: '#B1B1B1'
          }
        },
        labels: {
          style: {
            color: '#a9adb2'
          }
        },
        gridLineColor: '#3F4B5C',
        gridLineDashStyle: 'Dash',
        gridLineWidth: 1
      },
      tooltip: {
        backgroundColor: '#04304C',
        borderColor: '#C1D82F',
        borderWidth: 1,
        style: {
          color: '#FFFFFF'
        },
        formatter: function () {
          return `<div style="color: #FFFFFF;">${this.x}: ${this.y} users</div>`;
        }
      },
      plotOptions: {
        line: {
          dataLabels: {
            enabled: false 
          },
          marker: {
            enabled: false
          },
          enableMouseTracking: true
        }
      },
      series: [{
        name: '',
        data: [150, 200, 180, 220, 140, 160],
        color: '#C1D82F'
      }]
    }
    Highcharts.chart('Graph4', this.options);
  }

}
