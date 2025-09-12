import { Component, ElementRef, HostListener, OnInit, ViewChild } from '@angular/core';
import { MatMenuTrigger } from '@angular/material/menu';
import { TranslateService } from '@ngx-translate/core';
import { UsageBehaviourResourceService } from 'api-lib';
import Highcharts, { offset } from 'highcharts';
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
  DASHBOARD = 'ANALYTICS.USAGE_BEHAVIOUR.DASHBOARD';
  mainContentOptions = {
    tabs: [this.DASHBOARD]
  };
  activeSlide = this.DASHBOARD;
  selectedTime = 'totalTime';
  ALL_APPLICATIONS = 'COMMON.ALL_APPLICATIONS';
  appsArr = [this.ALL_APPLICATIONS];
  selectedApp = this.appsArr[0];
  LAST_7_DAYS = 'COMMON.LAST_7_DAYS';
  LAST_1_MONTH = 'COMMON.LAST_1_MONTH';
  LAST_3_MONTH = 'COMMON.LAST_3_MONTH';
  LAST_6_MONTH = 'COMMON.LAST_6_MONTH';
  timePeriodArr = [
    { name: this.LAST_7_DAYS, value: 'Last 7 Days' },
    { name: this.LAST_1_MONTH, value: 'Last 1 month' },
    { name: this.LAST_3_MONTH, value: 'Last 3 months' },
    { name: this.LAST_6_MONTH, value: 'Last 6 months' }
  ];
  selectedPeriod = this.timePeriodArr[0];
  startDate = null;
  endDate = null;
  formatedDate = null;
  @ViewChild("rangePickerCal") rangePickerCal: any;
  minDate: Date = new Date(
    new Date().setFullYear(new Date().getFullYear() - 1) + 24 * 60 * 60 * 1000
  );
  maxDate: Date = new Date();
  drillDownChartData: any;
  selectedCard: string = 'user';
  timeData = null;
  tableDetails = [];
  isDropdownDisabled = false;
  applicationTableData = [];
  userByTime = [];
  xAxisTimeDuration = [];
  totalAvgDriveDuration;

  constructor(
    private usageBehaviourResourceService: UsageBehaviourResourceService,
    private translateService: TranslateService
  ) { }

  ngOnInit() {
    this.onPeriodChange(this.timePeriodArr[0]);
    this.loadAppsDropdown();
    this.loadAllGraphs();
  }

  loadAllGraphs() {
    this.selectAllCard(0);
    this.setTotalTimeSpendData();
    this.getAllApplicationHighlightsData();
    this.getUserByTimeData();
    this.userEngagementGraph();
  }

  @HostListener('window:resize', ['$event'])
  onResized(event: Event) {
    this.loadAllGraphs();
  }

  loadAppsDropdown() {
    this.usageBehaviourResourceService.getApplicationDropdownUsingGET().
      subscribe((resp) => {
        this.appsArr = [...this.appsArr, ...resp.applications];
      })
  }

  onAppChange(selectedVal) {
    this.selectedApp = selectedVal;
    this.loadAllGraphs();
  }

  getWidthOfDropdown(elementName) {
    return document.getElementById(elementName).offsetWidth;
  }

  onPeriodChange(selectedVal) {
    if (!this.timePeriodArr.includes(selectedVal)) {
      this.openCalendar();
    }
    else {
      this.selectedPeriod = selectedVal;
      this.formatDates(this.selectedPeriod);
      this.rangePickerCal?.clearPeriod();
      this.formatedDate = null;
    }
    this.loadAllGraphs();
  }
  getTimelineDisplay(): string {
    if (this.selectedPeriod === this.timePeriodArr[0]) {
      const today = new Date();
      const weekAgo = new Date(today.getTime() - 6 * 24 * 60 * 60 * 1000);
      return `${weekAgo.toLocaleString('default', { month: 'short' })} ${weekAgo.getDate()} - ${today.toLocaleString('default', { month: 'short' })} ${today.getDate()}`;
    }
    if (typeof this.selectedPeriod.value === 'string') {
      return this.selectedPeriod.value.replace('Last ', '');
    } else {
      return 'Invalid period';
    }
  }

  setTotalTimeSpendData() {
    if (this.selectedApp == this.appsArr[0]) {
      this.usageBehaviourResourceService.timeSpentByAppsUsingGET('all', this.startDate, this.endDate).subscribe((resp) => {
        this.timeData = resp;
        this.totalTimeGraph();
      })
    }
    else {
      const options2 = { year: 'numeric', month: '2-digit', day: '2-digit' };
      let endDate: any = new Date();
      let startDate: any = new Date(new Date().getTime() - 6 * 24 * 60 * 60 * 1000);
      startDate = startDate.toLocaleDateString('en-ca', options2);
      endDate = endDate.toLocaleDateString('en-ca', options2);

      this.usageBehaviourResourceService.timeSpentByAppUsingGET(this.selectedApp, this.startDate, this.endDate).subscribe((resp) => {
        this.timeData = resp;
        this.totalTimeGraph();
      })
    }
  }


  formatDates(selectedPeriod) {
    this.startDate = new Date();
    this.endDate = new Date();
    const options2 = { year: 'numeric', month: '2-digit', day: '2-digit' };
    switch (selectedPeriod) {
      case this.timePeriodArr[0]:
        this.startDate = new Date(new Date().getTime() - 6 * 24 * 60 * 60 * 1000);
        break;
      case this.timePeriodArr[1]:
        this.startDate = this.startDate.setMonth(this.startDate.getMonth()-1);
        this.startDate = new Date(this.startDate + 24 * 60 * 60 * 1000);
        break;
      case this.timePeriodArr[2]:
        this.startDate = this.startDate.setMonth(this.startDate.getMonth()-3);
        this.startDate = new Date(this.startDate + 24 * 60 * 60 * 1000);
        break;
      case this.timePeriodArr[3]:
        this.startDate = this.startDate.setMonth(this.startDate.getMonth()-6);
        this.startDate = new Date(this.startDate + 24 * 60 * 60 * 1000);
        break;
    }
    this.startDate = this.startDate.toLocaleDateString('en-ca', options2);
    this.endDate = this.endDate.toLocaleDateString('en-ca', options2);
  }

  openCalendar() {
    this.rangePickerCal.openDatePicker();
  }

  onDateRangeSelected(dateRange) {
    this.formatDateRange(dateRange.start, dateRange.end);
  }

  formatDateRange(start, end) {
    const options = { year: 'numeric', month: 'short', day: '2-digit' };
    const options2 = { year: 'numeric', month: '2-digit', day: '2-digit' };
    this.startDate = start.toLocaleDateString('en-ca', options2);
    this.endDate = end.toLocaleDateString('en-ca', options2);
    this.formatedDate = start.toLocaleDateString('en-US', options) + " - " + end.toLocaleDateString('en-US', options);
    this.selectedPeriod = {
      name: this.formatedDate,
      value: this.formatedDate
    }
    this.loadAllGraphs();
  }

  selectAllCard(i: number) {
    this.selectedCardIndex = i;
    switch (i) {
      case 0:
        this.selectedCard = 'user';
        break;
      case 1:
        this.selectedCard = 'drive';
        break;
      case 2:
        this.selectedCard = 'usage';
        break;
      case 3:
        this.selectedCard = 'avg_duration';
        break;
    }
    this.getDrillDownChartData();
  }

  getBorderOnSelection(index: number) {
    if (this.selectedCardIndex === index) {
      return '8px solid var(--application-primary-color)';
    } else {
      return 'none';
    }
  }

  //UserByTime Graph
  getUserByTimeData() {
    this.userByTime = [];
    let applicationName;
    if (this.selectedApp === this.appsArr[0]) {
      applicationName = 'all';
    } else {
      applicationName = this.selectedApp
    }
    this.usageBehaviourResourceService.getApplicationUsageByTimeUsingGET(applicationName, this.startDate, this.endDate).subscribe(resp => {
      this.xAxisTimeDuration = resp.map(item => item.time);
      let colors;
      if (applicationName === 'all') {
        colors = ['#B0C2CB', '#E4CCFF', '#49B6B4', '#699BF7', '#F4A79D', '#FEFFC5'];
      } else {
        colors = ['var(--application-primary-color)'];
      }
      const applications = resp[0].applicationUsage.map(item => item.application);
      applications.forEach((application, index) => {
        const color = colors[index % colors.length];
        const seriesItem = {
          name: application,
          data: resp.map(item => item.applicationUsage.find(app => app.application === application)?.usageCount ?? 0),
          color,
        };
        if (!this.userByTime.find((series) => series.name === application)) {
          this.userByTime.push(seriesItem);
        }
      });
      this.usersByTime();
    });
  }

  //Application Highlights
  getAllApplicationHighlightsData() {
    if (this.selectedApp == this.appsArr[0]) {
      this.usageBehaviourResourceService.getAllApplicationHighlightsUsingGET(this.startDate, this.endDate).subscribe(resp => {
        this.tableDetails = resp.length ? resp.sort((a, b) => b.usagePercentage - a.usagePercentage) : [];
      });
    } else {
      this.usageBehaviourResourceService.getApplicationHighlightsUsingGET(this.selectedApp, this.startDate, this.endDate).subscribe(resp => {
        this.applicationTableData = resp.length ? resp.sort((a, b) => b.usagePercentage - a.usagePercentage) : [];;
      });
    }
  }

  //DrillDownChart
  getDrillDownChartData() {
    let applicationName;
    if (this.selectedApp === this.appsArr[0]) {
      applicationName = 'all';
    } else {
      applicationName = this.selectedApp
    }
    this.usageBehaviourResourceService.getSummaryUsingGET(applicationName, this.selectedCard, this.startDate, this.endDate).subscribe(resp => {
      this.drillDownChartData = resp;
      this.totalAvgDriveDuration = this.drillDownChartData?.summary ? this.convertToHoursAndSeconds(this.drillDownChartData?.summary.avgDriveDuration) : 0;
      // Modify the drilldownData here
      const daysSeries = this.drillDownChartData.drilldownData;
      // Iterate over the drilldownData and create a drilldownData object for each one
      const data = daysSeries.map((dataPoint) => ({
        id: dataPoint.id,
        name: dataPoint.name,
        data: dataPoint.data.map((data) => [data.date, data.value]),
      }));
      this.drillDownChartData.drilldownData = data;
      this.drillDownGraph();
    });
  }

  convertToHoursAndSeconds(input: string): string {
    // Split the input into minutes and seconds
    const timeParts = input.split(' ');
  
    let minutes = 0;
    let seconds = 0;
  
    // Extract minutes and seconds
    for (const part of timeParts) {
      if (part.endsWith('m')) {
        minutes = parseInt(part.replace('m', ''), 10);
      } else if (part.endsWith('s')) {
        seconds = parseInt(part.replace('s', ''), 10);
      }
    }
  
    // Convert minutes to hours and remaining minutes
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
  
    // Build the output string
    let result = '';
    if (hours > 0) {
      result += `${hours}h `;
    }
    if (remainingMinutes > 0) {
      result += `${remainingMinutes}m `;
    }
    result += `${seconds}s`;
  
    return result.trim();
  }

  drillDownGraph() {
    const seriesData = this.drillDownChartData?.seriesData || [];
    if (seriesData.length > 0) {
      seriesData[0].data = seriesData[0].data.map((obj) => obj.y == 0 ?
        { name: obj.name, y: obj.y, drilldown: null } : obj);
    }


    const daysDiff = this.formatedDate ?
      Math.ceil((new Date(this.endDate).getTime() - new Date(this.startDate).getTime()) / (1000 * 60 * 60 * 24)) : 0;

    const shouldRotate =
      this.selectedPeriod?.name === this.LAST_1_MONTH ||
      (this.formatedDate && daysDiff >= 15 && daysDiff <= 31);

    const rotation = shouldRotate ? -90 : 0;



    this.options = {
      chart: {
        type: 'column',
        backgroundColor: 'var(--application-background-color-layer-1)',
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
            color: '#767676',
            fontWeight: '700',
            fontFamily: 'var(--application-primary-font-regular)',
            fontSize: '13.78px',
            rotation: rotation,
            align: rotation ? 'right' : 'center',
            x: rotation ? 10 : 0
          },
          rotation: rotation, // Initial rotation
        },
        lineWidth: 0,
        lineColor: '#3F4B5C',
        lineDashStyle: 'Dash',
        gridLineWidth: 0,
      },
      yAxis: {
        title: {
          text: this.drillDownChartData?.yaxisTitle,
          style: {
            color: '#767676',
            fontWeight: '700',
            fontFamily: 'var(--application-primary-font-regular)',
            fontSize: '13.78px'
          },
          offset: 50
        },
        labels: {
          style: {
            color: '#767676',
            fontWeight: '700',
            fontFamily: 'var(--application-primary-font-regular)',
            fontSize: '13.78px'
          }
        },
        gridLineColor: '#3F4B5C',
        gridLineDashStyle: 'Dash',
        gridLineWidth: 1
      },
      plotOptions: {
        series: {
          borderWidth: 0,
          // pointWidth: 30,
          borderRadius: 0,
          dataLabels: {
            enabled: true,
            color: 'var(--application-text-color)', // Text color of the data labels
            style: {
              color: 'var(--application-text-color)',
              fontWeight: '500',
              fontFamily: 'var(--application-primary-font-regular)',
              fontSize: '13px'
            },
            verticalAlign: 'top', // Align data labels to the top of the bar
            inside: false, // Ensures the label is rendered outside the bar
            y: -23, // Adds a margin above the bar for spacing
          },
          color: 'var(--application-primary-color)', // Color of the bar
        },
      },
      tooltip: {
        enabled: false,
        useHTML: true,
        backgroundColor: 'var(--application-background-color-layer-1)',
        borderColor: 'var(--application-primary-color)',
        borderWidth: 1,
        style: {
          color: 'var(--application-text-color)'
        },
        formatter: function () {
          return `<div style="font-size: 14.5px;">${this.y} </div>`;
        }
      },
      series: seriesData,
      drilldown: {
        activeAxisLabelStyle: {
          color: '#767676',
          textDecoration: 'none',
        },
        activeDataLabelStyle: {
          color: 'var(--application-text-color)',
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
              color: '#767676',
              fontSize: '13.78px',
              fontWeight: '700',
            },
            rotation: 0,
            states: {
              hover: {
                style: {
                  color: '#767676',
                  fontSize: '12px',
                  fontWeight: '700',
                },
                rotation: 0,
              },
            }
          },
        },
        series: this.drillDownChartData?.drilldownData,
      }
    }

    Highcharts.chart('Graph1', this.options);
  }


  totalTimeGraph() {

    this.options = {
      chart: {
        type: 'column',
        zoomType: 'xy',
        backgroundColor: 'var(--application-background-color-layer-1)',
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
        categories: this.timeData.totalTimes.map(app => {
          if (this.selectedApp == this.appsArr[0]) {
            return app.application;
          }
          else {
            if (this.timeData.interval == 'Day') {
              let today = new Date();
              let thisYear = today.getFullYear();
              let completeDate = new Date(`${app.date}, ${thisYear}`);
              if (completeDate > today) {
                completeDate = new Date(`${app.date}, ${thisYear - 1}`);
              }
              return completeDate.toLocaleString('end-US', { weekday: 'short' });
            }
            return app.date;
          }
        }),
        labels: {
          overflow: 'justify',
          style: {
            color: 'var(--application-text-color)',
            fontWeight: '500',
            fontFamily: 'var(--application-primary-font-regular)',
            fontSize: '12px'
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
            color: 'var(--application-text-color)',
            fontWeight: '500',
            fontFamily: 'var(--application-primary-font-regular)',
            fontSize: '12px'
          },
          offset: 50
        },
        labels: {
          overflow: 'justify',
          style: {
            color: 'var(--application-text-color)',
            fontWeight: '700',
            fontFamily: 'var(--application-primary-font-regular)',
            fontSize: '13.78px'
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
          borderRadius: 0,
          dataLabels: {
            enabled: true,
            align: 'center',
            verticalAlign: 'top',
            inside: false,
          }
        }
      },
      tooltip: {
        enabled: false,
        useHTML: true,
        backgroundColor: 'var(--application-background-color-layer-1)',
        borderColor: 'var(--application-primary-color)',
        borderWidth: 1,
        style: {
          color: 'var(--application-text-color)'
        },
        formatter: function () {
          return `<div style="font-size: 14.5px;">${this.y} mins</div>`;
        }
      },
      series: [{
        name: 'Time',
        data: this.selectedTime == 'totalTime' ? this.timeData.totalTimes.map(app => app.timeDuration) : this.timeData.averageTime.map(app => app.timeDuration),
        color: 'var(--application-primary-color)',
        dataLabels: {
          enabled: true,
          align: 'center', // Aligns the label to the right of the bar
          verticalAlign: 'middle', // Keeps the label vertically centered
          inside: false, // Ensures the label is outside the bar
          borderRadius: 3,
          y: -10,
          borderWidth: 1,
          color: '#fff', // Text color
          style: {
            color: 'var(--application-text-color)',
            fontWeight: '500',
            fontFamily: 'var(--application-primary-font-regular)',
            fontSize: '13px'
          },
        },
      }]
    }
    Highcharts.chart('Graph2', this.options);

  }

  usersByTime() {
    let legend;
    if (this.selectedApp !== this.appsArr[0]) {
        legend = { enabled: false };
    } else {
        legend = {
            itemStyle: {
                color: 'var(--application-text-color)',
                fontWeight: '700',
                fontFamily: 'var(--application-primary-font-regular)',
                fontSize: '12px'
            },
            itemHoverStyle: {
                color: 'var(--application-text-color)'
            }
        };
    }
    
    this.options = {
        chart: {
            type: 'column',
            zoomType: 'xy',
            backgroundColor: 'var(--application-background-color-layer-1)'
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
        legend: legend,
        xAxis: {
            categories: this.xAxisTimeDuration,
            labels: {
                overflow: 'justify',
                style: {
                    color: 'var(--application-text-color)',
                    fontWeight: '500',
                    fontFamily: 'var(--application-primary-font-regular)',
                    fontSize: '12px'
                }
            },
            lineWidth: 1,
            lineColor: '#3F4B5C',
            gridLineWidth: 0
        },
        yAxis: {
            min: 0,
            title: {
                text: 'App Access Count',
                style: {
                    color: 'var(--application-text-color)',
                    fontWeight: '400',
                    fontFamily: 'var(--application-primary-font-regular)',
                    fontSize: '13.78px'
                },
                offset: 50
            },
            labels: {
                overflow: 'justify',
                style: {
                    color: 'var(--application-text-color)',
                    fontWeight: '700',
                    fontFamily: 'var(--application-primary-font-regular)',
                    fontSize: '12px'
                }
            },
            gridLineColor: '#3F4B5C',
            gridLineDashStyle: 'Dash',
            gridLineWidth: 1
        },
      plotOptions: {
        column: {
          stacking: undefined,
          borderWidth: 0,
          pointWidth: 15,
          borderRadius: 0,
          groupPadding: 0.2,
          pointPadding: 0.1,
          dataLabels: {
            enabled: true,
            align: 'center',
            verticalAlign: 'top',
            inside: false,
          }
        }
      },
        tooltip: {
          enabled: false,
            shared: false,
            backgroundColor: 'var(--application-background-color-layer-1)',
            borderColor: 'var(--application-primary-color)',
            borderWidth: 1,
            style: {
                color: 'var(--application-text-color)'
            },
            formatter: function() {
                return `<div style="font-size: 14.5px;">${this.y}</div>`;
            }
        },
        series: this.userByTime.map(series => ({
            ...series,
            color: series.color || 'var(--application-primary-color)',
            dataLabels: {
              enabled: true,
              align: 'center', // Aligns the label to the right of the bar
              verticalAlign: 'middle', // Keeps the label vertically centered
              inside: false, // Ensures the label is outside the bar
              borderRadius: 3,
              y: -10,
              borderWidth: 1,
              color: '#fff', // Text color
              style: {
                color: 'var(--application-text-color)',
                fontWeight: '500',
                fontFamily: 'var(--application-primary-font-regular)',
                fontSize: '13px'
              },
            },
        }))
    }
    
    Highcharts.chart('Graph3', this.options);
}

  userEngagementGraph() {
    this.usageBehaviourResourceService.userEngagementUsingGET('all', this.startDate, this.endDate).subscribe((userEngData) => {
      this.options = {
        chart: {
          type: 'column',
          zoomType: 'xy',
          backgroundColor: 'var(--application-background-color-layer-1)'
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
          categories: userEngData.map(obj => obj.application),
          labels: {
            overflow: 'justify',
            style: {
              color: 'var(--application-text-color)',
              fontWeight: '500',
              fontFamily: 'var(--application-primary-font-regular)',
              fontSize: '12px'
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
              color: 'var(--application-text-color)',
              fontWeight: '500',
              fontFamily: 'var(--application-primary-font-regular)',
              fontSize: '12px'
            },
            offset: 50
          },
          labels: {
            overflow: 'justify',
            style: {
              color: 'var(--application-text-color)',
              fontWeight: '700',
              fontFamily: 'var(--application-primary-font-regular)',
              fontSize: '13.78px'
            }
          },
          gridLineColor: '#3F4B5C',
          gridLineDashStyle: 'Dash',
          gridLineWidth: 1
        },
        plotOptions: {
          column: {
            stacking: 'normal',
            borderWidth: 0,
            pointWidth: 20.5,
            borderRadius: 0,
            dataLabels: {
              enabled: true,
            }
          }
        },
        tooltip: {
          enabled: false,
          useHTML: true,
          backgroundColor: 'var(--application-background-color-layer-1)',
          borderColor: 'var(--application-primary-color)',
          borderWidth: 1,
          style: {
            color: 'var(--application-text-color)'
          },
          formatter: function () {
            return `<div style="font-size: 14.5px;">${this.y} users</div>`;
          }
        },
        series: [{
          name: '',
          data: userEngData.map(obj => obj.timeDuration),
          color: 'var(--application-primary-color)',
          dataLabels: {
            enabled: true,
            align: 'center', // Aligns the label to the right of the bar
            verticalAlign: 'middle', // Keeps the label vertically centered
            inside: false, // Ensures the label is outside the bar
            borderRadius: 3,
            y: -10,
            borderWidth: 1,
            color: '#fff', // Text color
            style: {
              color: 'var(--application-text-color)',
              fontWeight: '500',
              fontFamily: 'var(--application-primary-font-regular)',
              fontSize: '13px'
            },
          },
        }]
      }
      Highcharts.chart('Graph4', this.options);
    },
      (err) => {
        console.error('Error loading user engagement data:', err);
      }
    );
  }

}
