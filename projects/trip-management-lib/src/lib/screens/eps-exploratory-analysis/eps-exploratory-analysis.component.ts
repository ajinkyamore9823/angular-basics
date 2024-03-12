import { Component, ElementRef, HostListener, OnInit, ViewChild, AfterViewInit, Input } from '@angular/core';
import * as Highcharts from 'highcharts';
import { EpsDataService } from '../../service/eps-data.service';

@Component({
  selector: 'eps-exploratory-analysis',
  templateUrl: './eps-exploratory-analysis.component.html',
  styleUrls: ['./eps-exploratory-analysis.component.scss']
})
export class EpsExploratoryAnalysisComponent implements OnInit, AfterViewInit {

  public options: any;
  @ViewChild('graphDiv') graphDiv: ElementRef;
  @ViewChild('graphDiv1') graphDiv1: ElementRef;
  @Input() dataSetList: any = [];
  newData: any = [];
  midData: any = [];
  oldData: any = [];
  newTorqueData: any = [];
  midTorqueData: any = [];
  oldTorqueData: any = [];
  newVelData: any = [];
  midVelData: any = [];
  oldVelData: any = [];
  newStatusData: any = [];
  midStatusData: any = [];
  oldStatusData: any = [];

  vehicleList: string[] = [];
  selectedVehicleTitle: string;
  trainDates: any = [];
  selectedTrainDate: string;

  constructor(private epsDataService: EpsDataService ,
    ) {}


  ngOnInit(): void {
    // this.getAllGraphsData('train_20240308_053656');
    // this.getWheelSpeedData();
    // this.getStatusChartData();
    // this.getTorqueDeviationData();
    // this.getVelocityDeviationData();
  }

  ngAfterViewInit() {
    // this.carDistanceVsDeviationChart();
    // this.carDistanceVsDeviationTorqueChart();
    // this.showStatusChart();
    // this.getWheelSpeedNewChart();
    // this.getWheelSpeedMidChart();
    // this.getWheelSpeedOldChart();
  }

  @HostListener('window:resize', ['$event'])
  onResized(event: Event) {
    if(this.newTorqueData.length) {
    this.carDistanceVsDeviationChart();
    }
    if(this.newVelData.length) {
    this.carDistanceVsDeviationTorqueChart();
    }
    if(this.newStatusData.length) {
    this.showStatusChart();
    }
    if(this.newData.length) {
    this.getWheelSpeedNewChart();
    this.getWheelSpeedMidChart();
    this.getWheelSpeedOldChart();
    }
  }

  onVehicleChange(selectedTitle: string) {
    console.log('Selected Vehicle:', selectedTitle);
    this.epsDataService.getTrainDatesForEDA(selectedTitle).subscribe((resp) => {
      this.trainDates = Object.values(resp);
    },
      (error) => {
        console.error('Error fetching vehicle titles:', error);
      });
  }

  refreshAllArray() {
    this.newTorqueData = [];
    this.midTorqueData = [];
    this.oldTorqueData = [];

    this.newVelData = [];
    this.midVelData = [];
    this.oldVelData = [];

    this.newStatusData = [];
    this.midStatusData = [];
    this.oldStatusData = [];

    this.newData = [];
    this.midData = [];
    this.oldData = [];
  }

  getAllGraphsData(selectedDate) {
    this.getTorqueDeviationData(selectedDate);
    this.getVelocityDeviationData(selectedDate);
    this.getWheelSpeedData(selectedDate);
    this.getStatusChartData(selectedDate);
  }


  getTorqueDeviationData(selectedDate) {
    this.epsDataService.getEDAGraphsResult(selectedDate, 'torque_deviation').subscribe((resp) => {
      const trainingResult = JSON.parse(resp);
      this.refreshAllArray();
      if (trainingResult && trainingResult.data) {
        console.log('RESULT', trainingResult);
        this.newTorqueData = trainingResult.data.filter(item => item[2] === "new").map(item => [item[0], item[1]]);
        this.midTorqueData = trainingResult.data.filter(item => item[2] === "mid").map(item => [item[0], item[1]]);
        this.oldTorqueData = trainingResult.data.filter(item => item[2] === "old").map(item => [item[0], item[1]]);
        this.carDistanceVsDeviationTorqueChart();
      }
    });
  }

  public carDistanceVsDeviationTorqueChart() {
    const headElement = this.graphDiv.nativeElement as HTMLElement
    const margin = { top: 20, right: 10, bottom: 40, left: 20 };
    const width = 1350 - margin.left - margin.right;
    const height = 450 - margin.top - margin.bottom;
    this.options = {
      chart: {
        type: 'spline',
        zoomType: 'xy',
        backgroundColor: '#202B37',
        plotBorderColor: 'gray',
        plotBorderWidth: 0.5,
        width: headElement.scrollWidth - 60 - 70 - 40,
        height: height + margin.top + margin.bottom,
      },
      credits: {
        enabled: false
      },
      title: {
        text: 'Car Distance v/s Deviation Torque',
        align: 'left',
        style: {
          color: 'white',
          fontSize: '20px',
        },
      },
      xAxis: {
        tickInterval: 50,
        title: {
          enabled: true,
          text: 'Car Distance',
          style: {
            color: 'white',
            fontSize: '1.3em',
          }
        },
        labels: {
          style: {
            color: '#fff',
            fontSize: '12px',
          }
        },
        startOnTick: true,
        endOnTick: true,
        showLastLabel: true,
        gridLineColor: 'transparent'
      },
      yAxis: {
        tickInterval: 0.05,
        title: {
          text: 'Deviation Torque',
          style: {
            color: 'white',
            fontSize: '1.3em',
          }
        },
        labels: {
          style: {
            color: '#fff',
            fontSize: '12px',
          }
        },
        gridLineColor: 'grey'
      },
      legend: {
        align: 'right',
        verticalAlign: 'top',
        margin: 5,
        itemMarginTop: 20,
        itemStyle: {
          fontWeight: 'normal',
          color: '#ffffff',
        },
        itemHoverStyle: {
          color: 'white',
        },
        symbolWidth: 12,
      },
      plotOptions: {
        spline: {
          marker: {
            symbol: 'circle',
            radius: 4,
            enabled: false
          },
          dashStyle: 'dash',
          width: 2,
        }
      },
      tooltip: {
        formatter: function () {
          return 'Car Distance: ' + this.x + ' <br/> Deviation Torque: ' + Highcharts.numberFormat(this.y, 3);
        },
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        style: {
          color: 'white'
        }
      },
      series: [{
        name: 'NEW',
        color: '#15CB35',
        data: this.newTorqueData,
      }, {
        name: 'MID',
        color: '#FFD600',
        data: this.midTorqueData,
      }, {
        name: 'OLD',
        color: '#F77171',
        data: this.oldTorqueData,
      }]
    }

    Highcharts.chart('graph1', this.options);
  }

  getVelocityDeviationData(selectedDate) {
    this.epsDataService.getEDAGraphsResult(selectedDate, 'velocity_deviation').subscribe((resp) => {
      const trainingResult = JSON.parse(resp);
      this.refreshAllArray();
      if (trainingResult && trainingResult.data) {
        console.log('RESULT', trainingResult);
        this.newVelData = trainingResult.data.filter(item => item[2] === "new").map(item => [item[0], item[1]]);
        this.midVelData = trainingResult.data.filter(item => item[2] === "mid").map(item => [item[0], item[1]]);
        this.oldVelData = trainingResult.data.filter(item => item[2] === "old").map(item => [item[0], item[1]]);
        this.carDistanceVsDeviationChart();
      }
    });
  }

  public carDistanceVsDeviationChart() {
    const headElement = this.graphDiv.nativeElement as HTMLElement
    const margin = { top: 20, right: 10, bottom: 40, left: 20 };
    const width = 1350 - margin.left - margin.right;
    const height = 450 - margin.top - margin.bottom;
    this.options = {
      chart: {
        type: 'spline',
        zoomType: 'xy',
        backgroundColor: '#202B37',
        plotBorderColor: 'gray',
        plotBorderWidth: 0.5,
        width: headElement.scrollWidth - 60 - 70 - 40,
        height: height + margin.top + margin.bottom,
      },
      credits: {
        enabled: false
      },
      title: {
        text: 'Car Distance v/s Deviation Velocity',
        align: 'left',
        style: {
          color: 'white',
          fontSize: '20px',
        },
      },
      xAxis: {
        title: {
          enabled: true,
          text: 'Car Distance',
          style: {
            color: 'white',
            fontSize: '1.3em',
          }
        },
        labels: {
          style: {
            color: '#fff',
            fontSize: '12px',
          }
        },
        startOnTick: true,
        endOnTick: true,
        showLastLabel: true,
        gridLineColor: 'transparent'
      },
      yAxis: {
        title: {
          text: 'Deviation Velocity',
          style: {
            color: 'white',
            fontSize: '1.3em',
          }
        },
        labels: {
          style: {
            color: '#fff',
            fontSize: '12px',
          }
        },
        gridLineColor: 'grey'
      },
      legend: {
        align: 'right',
        verticalAlign: 'top',
        margin: 5,
        itemMarginTop: 20,
        itemStyle: {
          fontWeight: 'normal',
          color: '#ffffff',
        },
        itemHoverStyle: {
          color: 'white',
        },
        symbolWidth: 12,
      },
      plotOptions: {
        spline: {
          marker: {
            symbol: 'circle',
            radius: 4,
            enabled: false
          },
          dashStyle: 'dash',
          width: 2,
        }
      },
      tooltip: {
        formatter: function () {
          return 'Car Distance: ' + this.x + ' <br/> Deviation Velocity: ' + Highcharts.numberFormat(this.y, 3);
        },
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        style: {
          color: 'white'
        }
      },
      series: [{
        name: 'NEW',
        color: '#15CB35',
        data: this.newVelData,
      }, {
        name: 'MID',
        color: '#FFD600',
        data: this.midVelData,
      }, {
        name: 'OLD',
        color: '#F77171',
        data: this.oldVelData,
      }]
    }

    Highcharts.chart('graph2', this.options);
  }

  getStatusChartData(selectedDate) {
    this.epsDataService.getEDAGraphsResult(selectedDate, 'steering_angle_vs_torque').subscribe((resp) => {
      const trainingResult = JSON.parse(resp);
      this.refreshAllArray();
      if (trainingResult && trainingResult.data) {
        console.log('RESULT', trainingResult);
        this.newStatusData = trainingResult.data.filter(item => item[0] === "new").map(item => [item[1], item[2]]);
        this.midStatusData = trainingResult.data.filter(item => item[0] === "mid").map(item => [item[1], item[2]]);
        this.oldStatusData = trainingResult.data.filter(item => item[0] === "old").map(item => [item[1], item[2]]);
        this.showStatusChart();
      }
    });
  }

  public showStatusChart() {
    const headElement = this.graphDiv.nativeElement as HTMLElement
    const margin = { top: 20, right: 10, bottom: 40, left: 20 };
    const width = 1350 - margin.left - margin.right;
    const height = 450 - margin.top - margin.bottom;
    this.options = {
      chart: {
        type: 'scatter',
        zoomType: 'xy',
        backgroundColor: '#202B37',
        plotBorderColor: 'gray',
        plotBorderWidth: 0.5,
        width: headElement.scrollWidth - 60 - 70 - 40,
        height: height + margin.top + margin.bottom,
      },
      credits: {
        enabled: false
      },
      title: {
        text: 'Steer Wheel Angle v/s Steer Wheel Torque for Different Conditions',
        align: 'left',
        style: {
          color: 'white',
          fontSize: '20px',
        }
      },
      xAxis: {
        tickInterval: 2,
        title: {
          enabled: true,
          text: 'Steer Wheel Angle',
          style: {
            color: 'white',
            fontSize: '1.3em',
          }
        },
        labels: {
          style: {
            color: '#fff',
            fontSize: '12px',
          }
        },
        startOnTick: true,
        endOnTick: true,
        showLastLabel: true,
        gridLineColor: 'transparent'
      },
      yAxis: {
        tickInterval: 2,
        title: {
          text: 'Steer Wheel Torque',
          style: {
            color: 'white',
            fontSize: '1.3em',
          }
        },
        labels: {
          style: {
            color: '#fff',
            fontSize: '12px',
          }
        },
        gridLineColor: 'transparent'
      },
      legend: {
        align: 'right',
        verticalAlign: 'top',
        margin: 5,
        itemMarginTop: 20,
        itemStyle: {
          fontWeight: 'normal',
          color: '#ffffff',
        },
        itemHoverStyle: {
          color: 'white',
        }
      },
      plotOptions: {
        scatter: {
          marker: {
            symbol: 'circle',
            radius: 7,
          }
        }
      },
      tooltip: {
        formatter: function () {
          return 'Steer Wheel Angle: ' + Highcharts.numberFormat(this.x, 3) + ' <br/> Steer Wheel Torque: ' + 
          Highcharts.numberFormat(this.y, 3);
        },
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        style: {
          color: 'white'
        }
      },
      series: [{
        name: 'NEW',
        color: '#008000',
        data:this.newStatusData,
      }, {
        name: 'MID',
        color: '#FFD600',
        data: this.midStatusData,
      }, {
        name: 'OLD',
        color: '#F77171',
        data: this.oldStatusData,
      }]
    }

    Highcharts.chart('graph3', this.options);
  }

  getWheelSpeedData(selectedDate) {
    this.epsDataService.getEDAGraphsResult(selectedDate, 'velocity_vs_distance').subscribe((resp) => {
      const trainingResult = JSON.parse(resp);
      this.refreshAllArray();
      if (trainingResult && trainingResult) {
        console.log('RESULT', trainingResult.data);
        this.newData = trainingResult.data.filter(item => item[2] === "new").map(item => [item[0], item[1]]);
        this.midData = trainingResult.data.filter(item => item[2] === "mid").map(item => [item[0], item[1]]);
        this.oldData = trainingResult.data.filter(item => item[2] === "old").map(item => [item[0], item[1]]);
        this.getWheelSpeedNewChart();
        this.getWheelSpeedMidChart();
        this.getWheelSpeedOldChart();
      }
    });
  }

  public getWheelSpeedNewChart() {
    const headElement = this.graphDiv1.nativeElement as HTMLElement
    const margin = { top: 20, right: 10, bottom: 40, left: 20 };
    const width = 1350 - margin.left - margin.right;
    const height = 300 - margin.top - margin.bottom;
    this.options = {
      chart: {
        type: 'scatter',
        zoomType: 'xy',
        backgroundColor: '#202B37',
        width: headElement.scrollWidth - 40 - 50 - 30,
        height: height + margin.top + margin.bottom,
      },
      credits: {
        enabled: false
      },
      title: {
        text: 'Wheel Speed at Different Driving and Life Conditions',
        align: 'left',
        style: {
          color: 'white',
          fontSize: '20px',
        }
      },
      xAxis: {
        tickInterval: 50,
        title: {
          enabled: true,
          text: 'Car Distance',
          style: {
            color: 'white',
            fontSize: '1.3em',
          }
        },
        labels: {
          style: {
            color: '#fff',
            fontSize: '12px',
          }
        },
        startOnTick: true,
        endOnTick: true,
        showLastLabel: true,
        gridLineColor: 'grey'
      },
      yAxis: {
        title: {
          text: 'Steer Wheel Velocity',
          style: {
            color: 'white',
            fontSize: '1.3em',
          }
        },
        labels: {
          style: {
            color: '#fff',
            fontSize: '12px',
          }
        },
        gridLineColor: 'grey',
      },
      legend: {
        align: 'right',
        verticalAlign: 'top',
        margin: 5,
        width: 90,
        // backgroundColor: '#626262',
        // borderWidth: 0,
        itemStyle: {
          fontWeight: 'normal',
          // fontSize: '14px',
          color: '#ffffff',
          // textAlign: 'center'
        },
        itemHoverStyle: {
          color: 'white',
        }
      },
      plotOptions: {
        scatter: {
          marker: {
            symbol: 'circle',
            radius: 5,
          }
        }
      },
      tooltip: {
        formatter: function () {
          return 'Car Distance: ' + this.x + ' <br/> Steer Wheel Velocity: ' + Highcharts.numberFormat(this.y, 3);
        },
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        style: {
          color: 'white'
        }
      },
      series: [{
        name: 'NEW',
        color: '#008000',
        data: this.newData,
      }]
    }
    Highcharts.chart('graph4', this.options);

  }

  public getWheelSpeedMidChart() {
    const headElement = this.graphDiv1.nativeElement as HTMLElement
    const margin = { top: 20, right: 10, bottom: 40, left: 20 };
    const width = 1350 - margin.left - margin.right;
    const height = 300 - margin.top - margin.bottom;
    this.options = {
      chart: {
        type: 'scatter',
        zoomType: 'xy',
        backgroundColor: '#202B37',
        width: headElement.scrollWidth - 40 - 50 - 30,
        height: height + margin.top + margin.bottom,
      },
      credits: {
        enabled: false
      },
      title: {
        text: null
      },
      xAxis: {
        tickInterval: 50,
        title: {
          enabled: true,
          text: 'Car Distance',
          style: {
            color: 'white',
            fontSize: '1.3em'
          }
        },
        labels: {
          style: {
            color: '#fff',
            fontSize: '12px'
          }
        },
        startOnTick: true,
        endOnTick: true,
        showLastLabel: true,
        gridLineColor: 'gray'
      },
      yAxis: {
        title: {
          text: 'Steer Wheel Velocity',
          style: {
            color: 'white',
            fontSize: '1.3em'
          }
        },
        labels: {
          style: {
            color: '#fff',
            fontSize: '12px'
          }
        },
        gridLineColor: 'gray',
      },
      legend: {
        align: 'right',
        verticalAlign: 'top',
        margin: 5,
        width: 90,
        // backgroundColor: '#626262',
        // borderWidth: 0,
        itemStyle: {
          fontWeight: 'normal',
          // fontSize: '14px',
          color: '#ffffff',
          // textAlign: 'center'
        },
        itemHoverStyle: {
          color: 'white',
        }
      },
      plotOptions: {
        scatter: {
          marker: {
            symbol: 'circle',
            radius: 5,
          }
        }
      },
      tooltip: {
        formatter: function () {
          return 'Car Distance: ' + this.x + ' <br/> Steer Wheel Velocity: ' + Highcharts.numberFormat(this.y, 3);
        },
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        style: {
          color: 'white'
        }
      },
      series: [{
        name: 'MID',
        color: '#FFD600',
        data: this.midData,
      }]
    }
    Highcharts.chart('graph5', this.options);

  }

  public getWheelSpeedOldChart() {
    const headElement = this.graphDiv1.nativeElement as HTMLElement
    const margin = { top: 20, right: 10, bottom: 40, left: 20 };
    const width = 1350 - margin.left - margin.right;
    const height = 300 - margin.top - margin.bottom;
    this.options = {
      chart: {
        type: 'scatter',
        zoomType: 'xy',
        backgroundColor: '#202B37',
        width: headElement.scrollWidth - 40 - 50 - 30,
        height: height + margin.top + margin.bottom,
      },
      credits: {
        enabled: false
      },
      title: {
        text: null
      },
      xAxis: {
        tickInterval: 50,
        title: {
          enabled: true,
          text: 'Car Distance',
          style: {
            color: 'white',
            fontSize: '1.3em'
          }
        },
        labels: {
          style: {
            color: '#fff',
            fontSize: '12px'
          }
        },
        startOnTick: true,
        endOnTick: true,
        showLastLabel: true,
        gridLineColor: 'gray'
      },
      yAxis: {
        title: {
          text: 'Steer Wheel Velocity',
          style: {
            color: 'white',
            fontSize: '1.3em'
          }
        },
        labels: {
          style: {
            color: '#fff',
            fontSize: '12px'
          }
        },
        gridLineColor: 'gray',
      },
      legend: {
        align: 'right',
        verticalAlign: 'top',
        margin: 5,
        width: 90,
        // backgroundColor: '#626262',
        // borderWidth: 0,
        itemStyle: {
          fontWeight: 'normal',
          // fontSize: '14px',
          color: '#ffffff',
          // textAlign: 'center'
        },
        itemHoverStyle: {
          color: 'white',
        }
      },
      plotOptions: {
        scatter: {
          marker: {
            symbol: 'circle',
            radius: 5,
          }
        }
      },
      tooltip: {
        formatter: function () {
          return 'Car Distance: ' + this.x + ' <br/> Steer Wheel Velocity: ' + Highcharts.numberFormat(this.y, 3);
        },
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        style: {
          color: 'white'
        }
      },
      series: [{
        name: 'OLD',
        color: '#F77171',
        data: this.oldData,
      }]
    }
    Highcharts.chart('graph6', this.options);

  }

}
