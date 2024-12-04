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
  appsArr=[this.ALL_APPLICATIONS];
  selectedApp = this.appsArr[0];
  LAST_7_DAYS = 'COMMON.LAST_7_DAYS';
  LAST_1_MONTH = 'COMMON.LAST_1_MONTH';
  LAST_3_MONTH = 'COMMON.LAST_3_MONTH';
  LAST_6_MONTH = 'COMMON.LAST_6_MONTH';
  timePeriodArr=[
    {name:this.LAST_7_DAYS, value:'Last 7 Days'},
    {name:this.LAST_1_MONTH, value:'Last 1 month'},
    {name:this.LAST_3_MONTH, value:'Last 3 months'},
    {name:this.LAST_6_MONTH, value:'Last 6 months'}
  ];
  selectedPeriod=this.timePeriodArr[0];
  startDate = null;
  endDate = null;
  formatedDate=null;
  @ViewChild("rangePickerCal") rangePickerCal:any;
  minDate: Date = new Date(
    new Date().setFullYear(new Date().getFullYear() - 1) + + 24 * 60 * 60 * 1000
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

  constructor(
    private usageBehaviourResourceService: UsageBehaviourResourceService,
    private translateService:TranslateService
  ) {}

  ngOnInit() {
    console.log("All: "+this.ALL_APPLICATIONS);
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
    subscribe({
      next: (resp) => {
        if (resp.applications && resp.applications.length > 0) {
          this.appsArr = [...this.appsArr, ...resp.applications];
          this.selectedApp = this.appsArr[0];
          this.enableDropdowns();
        } else {
          this.handleNoData();
        }
      },
      error: () => {
        this.handleNoData();
      }
    });
  }
  
  private handleNoData() {
    const SELECT_APPLICATION = this.translateService.instant('COMMON.SELECT_APPLICATION');
    const SELECT_TIMELINE = this.translateService.instant('COMMON.SELECT_TIMELINE');
    this.appsArr = [SELECT_APPLICATION];
    this.selectedApp = SELECT_APPLICATION;
    this.timePeriodArr = [{name:SELECT_TIMELINE, value:'Select Timeline'}];
    this.selectedPeriod = {name:SELECT_TIMELINE, value:'Select Timeline'};
    this.disableDropdowns();
  }
  
  private disableDropdowns() {
    const dropdowns = document.querySelectorAll('.app-select-outer-box, .event-input-like-box') as NodeListOf<HTMLElement>;
    dropdowns.forEach(dropdown => {
      dropdown.style.pointerEvents = 'none';
      dropdown.style.opacity = '0.6';
    });
  }
  
  private enableDropdowns() {
    const dropdowns = document.querySelectorAll('.app-select-outer-box, .event-input-like-box') as NodeListOf<HTMLElement>;
    dropdowns.forEach(dropdown => {
      dropdown.style.pointerEvents = 'auto';
      dropdown.style.opacity = '1';
    });
    this.timePeriodArr = [
      {name:this.LAST_7_DAYS, value:'Last 7 Days'},
      {name:this.LAST_1_MONTH, value:'Last 1 month'},
      {name:this.LAST_3_MONTH, value:'Last 3 months'},
      {name:this.LAST_6_MONTH, value:'Last 6 months'}
    ];
    this.selectedPeriod = this.timePeriodArr[0];
  }

  onAppChange(selectedVal)
  {
    this.selectedApp=selectedVal;
    this.loadAllGraphs();
  }

  getWidthOfDropdown(elementName) {
    return document.getElementById(elementName).offsetWidth;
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
      // Handle the case where this.selectedPeriod.value is not a string
      // You could return a default value, throw an error, etc.
      return 'Invalid period';
    }
  }

  setTotalTimeSpendData()
  {
    if(this.selectedApp==this.appsArr[0])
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

      this.usageBehaviourResourceService.timeSpentByAppUsingGET(this.selectedApp,this.startDate,this.endDate).subscribe((resp)=>{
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
    this.selectedPeriod={
      name:this.formatedDate,
      value:this.formatedDate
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
      return '8px solid #C1D82F';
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
    this.usageBehaviourResourceService.getUsersByTimeUsingGET(applicationName).subscribe(resp => {
      this.xAxisTimeDuration = resp.map(item => item.time);
      let colors;
      if (applicationName === 'all') {
        colors = ['#B0C2CB', '#E4CCFF', '#49B6B4', '#699BF7', '#F4A79D', '#FEFFC5'];
      } else {
        colors = ['#C1D82F'];
      }
      const applications = resp[0].applicationUsage.map(item => item.application);      
      applications.forEach((application, index) => {
        const color = colors[index % colors.length];
        const seriesItem = {
          name: application,
          data: resp.map(item => item.applicationUsage.find(app => app.application === application).userCount),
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
    if(this.selectedApp == this.appsArr[0]) {
      this.usageBehaviourResourceService.getAllApplicationHighlightsUsingGET(this.startDate, this.endDate).subscribe(resp => {
        this.tableDetails = resp;
      });
    } else {
      this.usageBehaviourResourceService.getApplicationHighlightsUsingGET(this.selectedApp, this.startDate, this.endDate).subscribe(resp => {
        this.applicationTableData = resp;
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

  drillDownGraph() {
    const seriesData = this.drillDownChartData?.seriesData || [];
    const xAxisLabelCount = seriesData.length; // Count the number of x-axis labels
    const rotation = xAxisLabelCount > 8 ? -90 : 0; // Set rotation based on the count

    this.options = {
      chart: {
        type: 'column',
        backgroundColor: '#202C33',
        events: {
          load: function() {
            // Ensure the chart is redrawn after the options are set
            this.xAxis[0].update({
              labels: {
                rotation: rotation
              }
            });
          }
        }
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
            fontSize: '13.78px'
          },
          rotation: rotation, // Initial rotation
          staggerLines: rotation === -90 ? 2 : 1 // Optional: stagger labels if rotated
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
      series: seriesData,
      drilldown: {
        activeAxisLabelStyle: {
          color: '#767676',
          textDecoration: 'none',
        },
        activeDataLabelStyle: {
          color: '#767676',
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
            if(this.timeData.interval=='Day')
            {
              let today= new Date();
              let thisYear = today.getFullYear();
              let completeDate = new Date(`${app.date}, ${thisYear}`);
              if(completeDate > today)
              {
                completeDate = new Date(`${app.date}, ${thisYear-1}`);
              }
              return completeDate.toLocaleString('end-US',{weekday: 'short'});
            }
            return app.date;
          }
        }),
        labels: {
          overflow: 'justify',
          style: {
            color: '#B1B1B1',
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
            color: '#B1B1B1',
          fontWeight: '500',
          fontFamily: 'var(--application-primary-font-regular)',
          fontSize: '12px'
          },
          offset: 50
        },
        labels: {
          overflow: 'justify',
          style: {
          color: '#B1B1B1',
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
    let legend;
    if (this.selectedApp !== this.appsArr[0]) {
      legend = { enabled: false };
    } else {
      legend = {
        itemStyle: {
          color: '#FFFFFF',
          fontWeight: '700',
          fontFamily: 'var(--application-primary-font-regular)',
          fontSize: '12px'
        }
      };
    }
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
      legend:legend,
      xAxis: {
        categories: this.xAxisTimeDuration,
        labels: {
          overflow: 'justify',
          style: {
            color: '#B1B1B1',
            fontWeight: '500',
            fontFamily: 'var(--application-primary-font-regular)',
            fontSize: '12px'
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
            color: '#B1B1B1',
            fontWeight: '400',
            fontFamily: 'var(--application-primary-font-regular)',
            fontSize: '13.78px'
          },
          offset: 50
        },
        labels: {
          overflow: 'justify',
          style: {
            color: '#B1B1B1',
            fontWeight: '700',
            fontFamily: 'var(--application-primary-font-regular)',
            fontSize: '12px'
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

          const allPointsZero = this.points.every(point => point.y === 0);

          if (allPointsZero) {
            return false;
          }

          const isFirstPoint = this.points[0].point.index === 0;
          const isLastPoint = this.points[0].point.index === this.points[0].series.data.length - 1;
          
          let pointerLeft;
          if (isFirstPoint) {
            pointerLeft = "44%";
          } else if (isLastPoint) {
            pointerLeft = "79%";
          } else {
            pointerLeft = "50%";
          }

          let s = `<div style="position: relative; display: flex; align-items: center; justify-content: center;">`;
          this.points.forEach(point => {
              s += `<span style="color:${point.color}; font-size: 15px; margin-left:10px;margin-right:8px;">&#11044;</span> 
                    <span style="height=40px;font-size: 13px;display: flex; align-items: center;">${point.y}</span>`;
          });
          s += `<div style="position: absolute; top: 20px; left: ${pointerLeft}; margin-left: -5px; 
          border: 1px solid #C1D82F; display: block; width: 14px; height: 14px; 
          transform: rotate(45deg); background-color: #04304C; 
          border-left: 0; border-top: 0; z-index: 1000; pointer-events: none;"></div>`;
          s += `</div>`;
          return s;
        },
        positioner: function (labelWidth, labelHeight, point) {
          const chart = this.chart;
          const tooltipX = Math.min(
              Math.max(0, point.plotX + chart.plotLeft - labelWidth / 2), // Prevent tooltip from going too far left
              chart.chartWidth - labelWidth - 20 // Prevent tooltip from going too far right
          );
          let tooltipY = point.plotY + this.chart.plotTop - labelHeight - 10; // 10 pixels above the bar

          if (tooltipY < 0) {
            tooltipY = point.plotY + chart.plotTop - labelHeight; // Flip the tooltip below the point
          }

          return { x: tooltipX, y: tooltipY };
        }
      },
      series: this.userByTime
    }
    Highcharts.chart('Graph3', this.options);
  }

  userEngagementGraph() {
    this.usageBehaviourResourceService.userEngagementUsingGET('all', this.startDate, this.endDate).subscribe((userEngData) => {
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
          categories: userEngData.map(obj => obj.application),
          labels: {
            style: {
              color: '#B1B1B1',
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
              color: '#B1B1B1',
              fontWeight: '500',
              fontFamily: 'var(--application-primary-font-regular)',
              fontSize: '12px'
          },
          offset: 50
          },
          labels: {
            style: {
              color: '#B1B1B1',
              fontWeight: '700',
              fontFamily: 'var(--application-primary-font-regular)',
              fontSize: '13.78px'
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
          data: userEngData.map(obj => obj.timeDuration),
          color: '#C1D82F'
        }]
      }
      Highcharts.chart('Graph4', this.options);
    },
    (err)=>{
      
    }
  );
  }

}
