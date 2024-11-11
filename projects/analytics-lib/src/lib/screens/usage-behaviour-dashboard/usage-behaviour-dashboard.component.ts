import { AfterViewInit, Component, ElementRef, HostListener, OnInit, SimpleChange, ViewChild } from '@angular/core';
import { DateRange } from '@angular/material/datepicker';
import { MatMenuTrigger } from '@angular/material/menu';
import { MatSelect, MatSelectChange } from '@angular/material/select';
import Highcharts from 'highcharts';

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
  selectedTime = 'totalTime'; // Default selection

  appsArr=['All Applications','Here Navigation','HVAC','Launcher','Air Console','Phone','Phonebook'];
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

  ngOnInit() {
    this.selectAllCard(0);
    this.totalTimeGraph();
    this.userVsDatesGraph();
    this.usersByTime();
    this.userEngagementGraph();
  }

  @HostListener('window:resize', ['$event'])
  onResized(event: Event) {
    this.totalTimeGraph();
    this.userVsDatesGraph();
    this.usersByTime();
    this.userEngagementGraph();
  }

  onAppChange(selectedVal)
  {
    this.selectedApp=selectedVal;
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
      this.rangePickerCal.clearPeriod();
      this.formatedDate=null;
    }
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
    this.startDate = start.toLocaleDateString('en-US', options);
    this.endDate = end.toLocaleDateString('en-US', options);
    this.formatedDate=this.startDate+" - "+this.endDate;
    this.selectedPeriod=this.formatedDate;
  }

  selectAllCard(i: number) {
    this.selectedCardIndex = i;
    this.userVsDatesGraph();
  }

  getBorderOnSelection(index: number) {
    if (this.selectedCardIndex === index) {
      return '8px solid #C1D82F';
    } else {
      return 'none';
    }
  }

  chartData = [
    {
      yAxisTitle: 'Users',
      yAxisUnit: ' users',
      data: [150, 200, 180, 220, 140, 160, 190],
      categories: ['18 Oct', '19 Oct', '20 Oct', '21 Oct', '22 Oct', '23 Oct', '24 Oct']
    },
    {
      yAxisTitle: 'Total Drives',
      yAxisUnit: ' drives',
      data: [500, 600, 700, 800, 900, 1000, 1100],
      categories: ['18 Oct', '19 Oct', '20 Oct', '21 Oct', '22 Oct', '23 Oct', '24 Oct']
    },
    {
      yAxisTitle: 'Data Usage in GB',
      yAxisUnit: ' GB',
      data: [50, 45, 100, 32, 68, 128, 32],
      categories: ['18 Oct', '19 Oct', '20 Oct', '21 Oct', '22 Oct', '23 Oct', '24 Oct']
    },
    {
      yAxisTitle: 'Avg. Duration',
      yAxisUnit: ' m/s',
      data: [150, 200, 180, 220, 140, 160, 190],
      categories: ['18 Oct', '19 Oct', '20 Oct', '21 Oct', '22 Oct', '23 Oct', '24 Oct']
    }
  ];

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

  userVsDatesGraph() {
    const selectedChartData = this.chartData[this.selectedCardIndex];

    this.options = {
      chart: {
        type: 'line',
        backgroundColor: '#202C33'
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
        categories: selectedChartData.categories,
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
          text: selectedChartData.yAxisTitle,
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
          return `<div style="color: #FFFFFF;">${this.x}: ${this.y} ${selectedChartData.yAxisUnit}</div>`;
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
        data: selectedChartData.data,
        color: '#C1D82F'
      }]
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
        categories: ['Here Navigation', 'AirConsole', 'HVAC', 'Launcher', 'Phone', 'PhoneBook'],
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
          return `<div>${this.x}: ${this.y} mins</div>`;
        }
      },
      series: [{
        name: 'Time',
        data: [90, 74, 85, 55, 40, 35],
        // borderRadius: '10px 0 10px 0',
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
        //need to check 
        // formatter: function () {
        //   return `<span style="display:inline-block; width:12px; height:12px; background-color:#B0C2CB; border-radius:50%; margin-right:5px;margin-left:10px;vertical-align: middle;"></span> ${this.y}` +
        //     `<span style="display:inline-block; width:12px; height:12px; background-color:#E4CCFF; border-radius:50%; margin-right:5px;margin-left:10px;vertical-align: middle;"></span> ${this.y}` +
        //     `<span style="display:inline-block; width:12px; height:12px; background-color:#49B6B4; border-radius:50%; margin-right:5px;margin-left:10px;vertical-align: middle;"></span> ${this.y}` +
        //     `<span style="display:inline-block; width:12px; height:12px; background-color:#699BF7; border-radius:50%; margin-right:5px;margin-left:10px;vertical-align: middle;"></span> ${this.y}` +
        //     `<span style="display:inline-block; width:12px; height:12px; background-color:#F4A79D; border-radius:50%; margin-right:5px;margin-left:10px;vertical-align: middle;"></span> ${this.y}` +
        //     `<span style="display:inline-block; width:12px; height:12px; background-color:#FEFFC5; border-radius:50%; margin-right:5px;margin-left:10px;vertical-align: middle;"></span> ${this.y}`;
        // }

        formatter: function() {
          let s = ` `;
          this.points.forEach(point => {
              s += `<span style="color:${point.color}; font-size: 15px; margin-left:10px; height=40px">&#11044;</span> 
                    <span style="height=40px; font-size: 11px;">${point.y}</span>`;
          });
          return s;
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
