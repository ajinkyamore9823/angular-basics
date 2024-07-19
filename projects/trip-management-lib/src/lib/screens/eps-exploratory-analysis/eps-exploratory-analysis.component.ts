import { Component, ElementRef, HostListener, OnInit, ViewChild, AfterViewInit, Input, Output, EventEmitter, SimpleChanges, OnChanges } from '@angular/core';
import * as Highcharts from 'highcharts';
import { EpsDataService } from '../../service/eps-data.service';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'eps-exploratory-analysis',
  templateUrl: './eps-exploratory-analysis.component.html',
  styleUrls: ['./eps-exploratory-analysis.component.scss']
})
export class EpsExploratoryAnalysisComponent implements OnInit, OnChanges {

  CAR_DISTANCE = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.CAR_DISTANCE';
  CAR_DISTANCE_KM = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.CAR_DISTANCE_KM';
  DEVIATION_TORQUE = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.DEVIATION_TORQUE';
  CAR_DIST = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.CAR_DIST';
  NEW = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.NEW';
  MID = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.MID';
  OLD = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.OLD';
  CAR_DEVIATION_VELOCITY = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.CAR_DEVIATION_VELOCITY';
  DEVIATION_VELOCITY = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.DEVIATION_VELOCITY';
  STEER_ANGLE_TORQUE = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.STEER_ANGLE_TORQUE';
  STEER_WHEEL_ANGLE = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.STEER_WHEEL_ANGLE';
  STEER_WHEEL_TORQUE = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.STEER_WHEEL_TORQUE';
  WHEEL_SPEED = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.WHEEL_SPEED';
  STEER_WHEEL_VELOCITY = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.STEER_WHEEL_VELOCITY';

  public options: any;
  @ViewChild('graphDiv') graphDiv: ElementRef;
  @ViewChild('graphDiv1') graphDiv1: ElementRef;
  @Input() dataSetList: any = [];
  @Input() selectedBatteryTitle: any;
  @ViewChild('trainedModel') trainedModel: any;
  @Output() datasetChange: EventEmitter<any> = new EventEmitter<any>();
  @Input() datasetId: any;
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
  selectedDate;

  constructor(private epsDataService: EpsDataService, private translateService: TranslateService) { }

  ngOnInit(): void {
  }

  @HostListener('window:resize', ['$event'])
  onResized(event: Event) {
    if (this.newTorqueData.length) {
      this.carDistanceVsDeviationChart();
    }
    if (this.newVelData.length) {
      this.carDistanceVsDeviationTorqueChart();
    }
    if (this.newStatusData.length) {
      this.showStatusChart();
    }
    if (this.newData.length) {
      this.getWheelSpeedNewChart();
      this.getWheelSpeedMidChart();
      this.getWheelSpeedOldChart();
    }
  }

  onVehicleChange(event) {
    this.datasetId = event.dataSetId;
    this.selectedBatteryTitle = event.title;
    localStorage.setItem('selectedDataset_training_eps', this.datasetId);
    this.datasetChange.emit({ datasetId: this.datasetId, selectedBatteryTitle: this.selectedBatteryTitle });
    this.trainedModel.resetLabel();
    this.refreshAllArray();
    // this.getTrainDates();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (this.selectedBatteryTitle || this.datasetId) {
      this.getTrainDates();
    }
  }

  getTrainDates() {
    this.trainDates = [];
    this.epsDataService.getTrainDatesForEDA(this.datasetId).subscribe((resp) => {
      let arr = Object.keys(resp)
      this.trainDates = arr.map(ele => { return { title: ele, dateCreated: resp[ele] } });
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
    this.epsDataService.getEDAGraphsResult(selectedDate.title, 'torque_deviation').subscribe((resp) => {
      const trainingResult = JSON.parse(resp);
      if (trainingResult && trainingResult.data) {
        this.newTorqueData = trainingResult.data.filter(item => item[2] === "new").map(item => [item[0], item[1]]);
        this.midTorqueData = trainingResult.data.filter(item => item[2] === "mid").map(item => [item[0], item[1]]);
        this.oldTorqueData = trainingResult.data.filter(item => item[2] === "old").map(item => [item[0], item[1]]);
        this.carDistanceVsDeviationTorqueChart();
      }
    });
  }

   /*
    // jscpd:ignore-start
  */
  public carDistanceVsDeviationTorqueChart() {
    const headElement = this.graphDiv.nativeElement as HTMLElement
    const margin = { top: 20, right: 10, bottom: 40, left: 20 };
    const width = 1350 - margin.left - margin.right;
    const height = 450 - margin.top - margin.bottom;

    const car_distance = this.translateService.instant (this.CAR_DISTANCE);
    const car_distance_km = this.translateService.instant (this.CAR_DISTANCE_KM);
    const deviation_torque = this.translateService.instant (this.DEVIATION_TORQUE);
    const car_dist = this.translateService.instant (this.CAR_DIST);
    const neww = this.translateService.instant (this.NEW);
    const mid = this.translateService.instant (this.MID);
    const old = this.translateService.instant (this.OLD);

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
        text: car_distance,
        align: 'left',
        style: {
          color: 'white',
          fontSize: '20px',
        },
      },
      xAxis: {
        title: {
          enabled: true,
          text: car_distance_km,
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
          text: deviation_torque,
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
          return `${car_dist}: ${this.x} <br/>${deviation_torque}: ${Highcharts.numberFormat(this.y, 3)}`;
        },
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        style: {
          color: 'white'
        }
      },
      series: [{
        name: neww,
        color: '#15CB35',
        data: this.newTorqueData,
      }, {
        name: mid,
        color: '#FFD600',
        data: this.midTorqueData,
      }, {
        name: old,
        color: '#df1e16',
        data: this.oldTorqueData,
      }]
    }

    Highcharts.chart('graph1', this.options);
  }
  /*
    // jscpd:ignore-end
  */

  getVelocityDeviationData(selectedDate) {
    this.epsDataService.getEDAGraphsResult(selectedDate.title, 'velocity_deviation').subscribe((resp) => {
      const trainingResult = JSON.parse(resp);
      if (trainingResult && trainingResult.data) {
        this.newVelData = trainingResult.data.filter(item => item[2] === "new").map(item => [item[0], item[1]]);
        this.midVelData = trainingResult.data.filter(item => item[2] === "mid").map(item => [item[0], item[1]]);
        this.oldVelData = trainingResult.data.filter(item => item[2] === "old").map(item => [item[0], item[1]]);
        this.carDistanceVsDeviationChart();
      }
    });
  }

   /*
    // jscpd:ignore-start
  */
  public carDistanceVsDeviationChart() {
    const headElement = this.graphDiv.nativeElement as HTMLElement
    const margin = { top: 20, right: 10, bottom: 40, left: 20 };
    const width = 1350 - margin.left - margin.right;
    const height = 450 - margin.top - margin.bottom;

    const car_deviation_velocity = this.translateService.instant (this.CAR_DEVIATION_VELOCITY);
    const deviation_velocity = this.translateService.instant (this.DEVIATION_VELOCITY);
    const car_distance_km = this.translateService.instant (this.CAR_DISTANCE_KM);
    const neww = this.translateService.instant (this.NEW);
    const mid = this.translateService.instant (this.MID);
    const old = this.translateService.instant (this.OLD);
    const car_dist = this.translateService.instant (this.CAR_DIST);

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
        text: car_deviation_velocity,
        align: 'left',
        style: {
          color: 'white',
          fontSize: '20px',
        },
      },
      xAxis: {
        title: {
          enabled: true,
          text: car_distance_km,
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
          text: deviation_velocity,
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
          return `${car_dist}: ${this.x} <br/>${deviation_velocity}: ${Highcharts.numberFormat(this.y, 3)}`;
        },
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        style: {
          color: 'white'
        }
      },
      series: [{
        name: neww,
        color: '#15CB35',
        data: this.newVelData,
      }, {
        name: mid,
        color: '#FFD600',
        data: this.midVelData,
      }, {
        name: old,
        color: '#df1e16',
        data: this.oldVelData,
      }]
    }

    Highcharts.chart('graph2', this.options);
  }
  /*
    // jscpd:ignore-end
  */

  getStatusChartData(selectedDate) {
    this.epsDataService.getEDAGraphsResult(selectedDate.title, 'steering_angle_vs_torque').subscribe((resp) => {
      const trainingResult = JSON.parse(resp);
      if (trainingResult && trainingResult.data) {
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

    const steer_angle_torque = this.translateService.instant (this.STEER_ANGLE_TORQUE);
    const steer_wheel_angle = this.translateService.instant (this.STEER_WHEEL_ANGLE);
    const steer_wheel_torque = this.translateService.instant (this.STEER_WHEEL_TORQUE);
    const neww = this.translateService.instant (this.NEW);
    const mid = this.translateService.instant (this.MID);
    const old = this.translateService.instant (this.OLD);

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
        text: steer_angle_torque,
        align: 'left',
        style: {
          color: 'white',
          fontSize: '20px',
        }
      },
      xAxis: {
        title: {
          enabled: true,
          text: steer_wheel_angle,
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
          text: steer_wheel_torque,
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
          return `${steer_wheel_angle}: ${Highcharts.numberFormat(this.x, 3)} <br/>${steer_wheel_torque}: ${Highcharts.numberFormat(this.y, 3)}`;

        },
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        style: {
          color: 'white'
        }
      },
      series: [{
        name: neww,
        color: '#15CB35',
        data: this.newStatusData,
      }, {
        name:  mid,
        color: '#FFD600',
        data: this.midStatusData,
      }, {
        name: old,
        color: '#df1e16',
        data: this.oldStatusData,
      }]
    }

    Highcharts.chart('graph3', this.options);
  }

  getWheelSpeedData(selectedDate) {
    this.epsDataService.getEDAGraphsResult(selectedDate.title, 'velocity_vs_distance').subscribe((resp) => {
      const trainingResult = JSON.parse(resp);
      if (trainingResult && trainingResult) {
        this.newData = trainingResult.data.filter(item => item[2] === "new").map(item => [item[0], item[1]]);
        this.midData = trainingResult.data.filter(item => item[2] === "mid").map(item => [item[0], item[1]]);
        this.oldData = trainingResult.data.filter(item => item[2] === "old").map(item => [item[0], item[1]]);
        this.getWheelSpeedNewChart();
        this.getWheelSpeedMidChart();
        this.getWheelSpeedOldChart();
      }
    });
  }

  /*
    // jscpd:ignore-start
  */
  public getWheelSpeedNewChart() {
    const headElement = this.graphDiv1.nativeElement as HTMLElement
    const margin = { top: 20, right: 10, bottom: 40, left: 20 };
    const width = 1350 - margin.left - margin.right;
    const height = 300 - margin.top - margin.bottom;

    const wheel_speed = this.translateService.instant (this.WHEEL_SPEED);
    const steer_wheel_velocity = this.translateService.instant (this.STEER_WHEEL_VELOCITY);
    const car_distance_km = this.translateService.instant (this.CAR_DISTANCE_KM);
    const car_dist = this.translateService.instant (this.CAR_DIST);
    const neww = this.translateService.instant (this.NEW);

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
        text: wheel_speed,
        align: 'left',
        style: {
          color: 'white',
          fontSize: '20px',
        }
      },
      xAxis: {
        title: {
          enabled: true,
          text: car_distance_km,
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
          text: steer_wheel_velocity,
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
          return `${car_dist}: ${this.x} <br/>${steer_wheel_velocity}: ${Highcharts.numberFormat(this.y, 3)}`;
        },
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        style: {
          color: 'white'
        }
      },
      series: [{
        name: neww,
        color: '#15CB35',
        data: this.newData,
      }]
    }
    Highcharts.chart('graph4', this.options);

  }
   /*
    // jscpd:ignore-end
  */

  public getWheelSpeedMidChart() {
    const headElement = this.graphDiv1.nativeElement as HTMLElement
    const margin = { top: 20, right: 10, bottom: 40, left: 20 };
    const width = 1350 - margin.left - margin.right;
    const height = 300 - margin.top - margin.bottom;

    const steer_wheel_velocity = this.translateService.instant (this.STEER_WHEEL_VELOCITY);
    const car_distance_km = this.translateService.instant (this.CAR_DISTANCE_KM);
    const car_dist = this.translateService.instant (this.CAR_DIST);
    const mid = this.translateService.instant (this.MID);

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
        title: {
          enabled: true,
          text: car_distance_km,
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
          text: steer_wheel_velocity,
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
          return `${car_dist}: ${this.x} <br/>${steer_wheel_velocity}: ${Highcharts.numberFormat(this.y, 3)}`;
        },
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        style: {
          color: 'white'
        }
      },
      series: [{
        name: mid,
        color: '#FFD600',
        data: this.midData,
      }]
    }
    Highcharts.chart('graph5', this.options);

  }

  /*
    // jscpd:ignore-start
  */
  public getWheelSpeedOldChart() {
    const headElement = this.graphDiv1.nativeElement as HTMLElement
    const margin = { top: 20, right: 10, bottom: 40, left: 20 };
    const width = 1350 - margin.left - margin.right;
    const height = 300 - margin.top - margin.bottom;

    const steer_wheel_velocity = this.translateService.instant (this.STEER_WHEEL_VELOCITY);
    const car_distance_km = this.translateService.instant (this.CAR_DISTANCE_KM);
    const car_dist = this.translateService.instant (this.CAR_DIST);
    const old = this.translateService.instant (this.OLD);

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
        title: {
          enabled: true,
          text: car_distance_km,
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
          text:steer_wheel_velocity,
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
          return `${car_dist}: ${this.x} <br/>${steer_wheel_velocity}: ${Highcharts.numberFormat(this.y, 3)}`;
        },
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        style: {
          color: 'white'
        }
      },
      series: [{
        name: old,
        color: '#df1e16',
        data: this.oldData,
      }]
    }
    Highcharts.chart('graph6', this.options);

  }
/*
    // jscpd:ignore-end
  */
}
