import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import Highcharts from 'highcharts';

@Component({
  selector: 'lib-usage-behaviour-dashboard',
  templateUrl: './usage-behaviour-dashboard.component.html',
  styleUrls: ['./usage-behaviour-dashboard.component.scss']
})
export class UsageBehaviourDashboardComponent {

  selectedCardIndex: number = 0;
  public options: any;
  @ViewChild('graphDiv') graphDiv: ElementRef;
  mainContentOptions = {
    tabs: ['Dashboard']
  };
  activeSlide = 'Dashboard';
  appsArr=['All Applications','Here Navigation','HVAC','Launcher','Air Console','Phone','Phonebook'];
  selectedApp = this.appsArr[0];
  timePeriodArr=['Last 7 Days','Last 1 month','Last 3 months','Last 6 months','Custom'];
  selectedPeriod=this.timePeriodArr[0];

  ngOnInit() {
    this.selectAllCard(0);
    this.totalTimeGraph();
    this.userVsDatesGraph();
  }

  @HostListener('window:resize', ['$event'])
  onResized(event: Event) {

    this.totalTimeGraph();
    this.userVsDatesGraph();

  }

  onAppChange(selectedVal)
  {
    this.selectedApp=selectedVal;
  }

  onPeriodChange(selectedVal)
  {
    this.selectedPeriod=selectedVal;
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
      yAxisUnit: '',
      data: [150, 200, 180, 220, 140, 160, 190],
      categories: ['18 Oct', '19 Oct', '20 Oct', '21 Oct', '22 Oct', '23 Oct', '24 Oct']
    },
    {
      yAxisTitle: 'Total Drives',
      yAxisUnit: '',
      data: [500, 600, 700, 800, 900, 1000, 1100],
      categories: ['18 Oct', '19 Oct', '20 Oct', '21 Oct', '22 Oct', '23 Oct', '24 Oct']
    },
    {
      yAxisTitle: 'Data Usage (GB)',
      yAxisUnit: ' GB',
      data: [50, 45, 100, 32, 68, 128, 32],
      categories: ['18 Oct', '19 Oct', '20 Oct', '21 Oct', '22 Oct', '23 Oct', '24 Oct']
    },
    {
      yAxisTitle: 'Avg. Duration (m)',
      yAxisUnit: ' m',
      data: [150, 200, 180, 220, 140, 160, 190],
      categories: ['18 Oct', '19 Oct', '20 Oct', '21 Oct', '22 Oct', '23 Oct', '24 Oct']
    }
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
        categories: ['18 Oct', '19 Oct', '20 Oct', '21 Oct', '22 Oct', '23 Oct', '24 Oct'],
        labels: {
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
        gridLineColor: '#3F4B5C', // Color for y-axis grid lines
        gridLineDashStyle: 'Dash', // Dotted lines for y-axis
        gridLineWidth: 1 // Width of the y-axis grid lines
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
            enabled: false // Disable data labels
          },
          marker: {
            enabled: false // Disable symbols
          },
          enableMouseTracking: true // Enable mouse tracking for tooltips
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
        text: 'Total Time Spent On Each Application',
        style: {
          color: 'white'
        }
      },
      subtitle: {
        text: 'Visual representation to show the duration of usage for each application',
        style: {
          color: 'white'
        }
      },
      legend: {
        enabled: false // Disable the legend
      },
      xAxis: {
        categories: ['HereNavigation', 'AirConsole', 'HAVC', 'Launcher', 'Phone', 'PhoneBook'],
        labels: {
          overflow: 'justify',
          style: {
            color: '#a9adb2'
          }
        },
        gridLineWidth: 0, // Hide x-axis grid lines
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
        gridLineColor: '#3F4B5C', // Color for y-axis grid lines
        gridLineDashStyle: 'Dash', // Dotted lines for y-axis
        gridLineWidth: 1, // Width of the y-axis grid lines
      },
      plotOptions: {
        column: {
          stacking: 'normal',
          borderWidth: 0, // Remove border
          pointWidth: 15, // Set the width of the bars
          borderRadius: '10px 0 10px 0', // Set the border radius for all series
          dataLabels: {
            enabled: false // Disable data labels
          }
        }
      },
      tooltip: {
        useHTML: true, // Enable HTML for custom tooltip
        backgroundColor: '#04304C', // Set tooltip background color
        borderColor: '#C1D82F', // Set tooltip border color
        borderWidth: 1, // Set border width to make it visible
        style: {
          color: '#FFFFFF' // Set tooltip text color (optional)
        },
        formatter: function () {
          return `<div>${this.x}: ${this.y} mins</div>`; // Custom tooltip content
        }
      },
      series: [{
        name: 'Time',
        data: [90, 74, 85, 55, 40, 35],
        color: '#C1D82F'
      }]
    }
    Highcharts.chart('Graph2', this.options);

  }
}
