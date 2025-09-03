import { AfterViewInit, Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { DriverScoreControllerService } from 'api-lib';
import * as Highcharts from 'highcharts';
import HighchartsMore from 'highcharts/highcharts-more';
import HighchartsSolidGauge from 'highcharts/modules/solid-gauge';
import { IntercomService, TOASTER_TYPES } from 'common-lib';
import { TranslateService } from '@ngx-translate/core';

HighchartsMore(Highcharts);
HighchartsSolidGauge(Highcharts);

@Component({
  selector: 'lib-driver-score-breakup',
  templateUrl: './driver-score-breakup.component.html',
  styleUrls: ['./driver-score-breakup.component.scss']
})
export class DriverScoreBreakupComponent implements OnInit, OnChanges {
/*
    // jscpd:ignore-start
  */
  DRIVER_SCORE_FAILED = 'DRIVER_MANAGEMENT.DASHBOARD.DRIVER_SCORE_FAILED';
  DRIVER_SCORE_FAILED_DESC = 'DRIVER_MANAGEMENT.DASHBOARD.DRIVER_SCORE_FAILED_DESC';
  ACCESS_DENIED_TITLE = 'DRIVER_MANAGEMENT.DASHBOARD.ACCESS_DENIED_TITLE';
  ACCESS_DENIED_DESC = 'DRIVER_MANAGEMENT.DASHBOARD.ACCESS_DENIED_DESC';
  HARSH_BRAKING = 'DRIVER_MANAGEMENT.DASHBOARD.HARSH_BRAKING';
  OVER_SPEEDING:'DRIVER_MANAGEMENT.DASHBOARD.OVER_SPEEDING';
  ROUTE_DEVIATON:'DRIVER_MANAGEMENT.DASHBOARD.ROUTE_DEVIATION';
  ENERGY_COST: 'DRIVER_MANAGEMENT.DASHBOARD.ENERGY_COST';
  UNPLANNED_STOPS: 'DRIVER_MANAGEMENT.DASHBOARD.UNPLANNED_STOPS';
  IN_CABIN_MONITORING: 'DRIVER_MANAGEMENT.DASHBOARD.IN_CABIN_MONITORING';
  DISTANCE_COVERED: 'DRIVER_MANAGEMENT.DASHBOARD. DISTANCE_COVERED';
  TRIPS_COUNT: 'DRIVER_MANAGEMENT.DASHBOARD.TRIPS_COUNT';
  PUNCTUALITY: 'DRIVER_MANAGEMENT.DASHBOARD.PUNCTUALITY';
  LOW_MILAGE: 'DRIVER_MANAGEMENT.DASHBOARD.LOW_MILAGE';
  HARSH_CORNERING: 'DRIVER_MANAGEMENT.DASHBOARD.HARSH_CORNERING';
  IDLING: 'DRIVER_MANAGEMENT.DASHBOARD.IDLING';

  @Input() driverId: number;

  constructor(
    private driverService: DriverScoreControllerService,
    private intercom: IntercomService,
    private translateService: TranslateService
  ) { }

  ngOnInit(): void {
    // this.createDriverScoreChart([]);
  }

  private createDriverScoreChart(driverScores: any[]): void {
    const chart = Highcharts.chart('chart-radar', {
      chart: {
        polar: true,
        type: "area",
        backgroundColor: 'rgba(41,61,74,0)',
        style: {
          fontFamily: 'Work Sans',
          fontSize: ''
        }
      },
      tooltip: {
        backgroundColor: null,
        borderWidth: 0,
        shadow: false,
        useHTML: true,
        shared: false,
        style: {
          padding: 0
        }
      },
      plotOptions: {
        series: {
          lineColor: '#90A4AE',
        },
        area: {
          fillOpacity: 0.30,
        }
      },
      title: {
        text: ''
      },
      credits: {
        enabled: false
      },
      legend: {
        enabled: false
      },

      pane: {
        size: "80%",
      },

      xAxis: {
        categories: [
          this.translateService.instant("DRIVER_MANAGEMENT.DASHBOARD.HARSH_BREAKING"),
          this.translateService.instant("DRIVER_MANAGEMENT.DASHBOARD.OVER_SPEEDING"),
          this.translateService.instant("DRIVER_MANAGEMENT.DASHBOARD.ROUTE_DEVIATION"),
          this.translateService.instant("DRIVER_MANAGEMENT.DASHBOARD.ENERGY_COST"),
          this.translateService.instant("DRIVER_MANAGEMENT.DASHBOARD.UNPLANNED_STOPS"),
          this.translateService.instant("DRIVER_MANAGEMENT.DASHBOARD.IN_CABIN_MONITORING"),
          this.translateService.instant("DRIVER_MANAGEMENT.DASHBOARD.DISTANCE_COVERED"),
          this.translateService.instant("DRIVER_MANAGEMENT.DASHBOARD.TRIPS_COUNT"),
          this.translateService.instant("DRIVER_MANAGEMENT.DASHBOARD.PUNCTUALITY"),
          this.translateService.instant("DRIVER_MANAGEMENT.DASHBOARD.LOW_MILAGE"),
          this.translateService.instant("DRIVER_MANAGEMENT.DASHBOARD.HARSH_CORNERING"),
          this.translateService.instant("DRIVER_MANAGEMENT.DASHBOARD.IDLING"),
        ],
        tickmarkPlacement: "on",
        lineWidth: 1,
        gridLineColor: 'var(--application-text-color)',
        lineColor: 'transparent',
        labels: {
          style: {
            color: 'var(--application-text-color)'
          }
        }
      },

      yAxis: {
        gridLineInterpolation: "polygon",
        lineWidth: 0,
        gridLineColor: 'var(--application-text-color)',
        gridLineOpacity: 0.6,
        min: 0,
        tickAmount: 7,
        labels: {
          style: {
            color: 'var(--application-text-color)',
            opacity: 0.5
          },
          useHTML: true,
          formatter: function () {
            const styles = `width: auto;
                font-size: 9px;
                align-items: center;
                justify-content: center;
                display: flex;
                padding: 1px 5px 1px 5px;
                border-radius: 4px;
                background-color: black;
                color:var(--application-text-color);
                `

            return `<div class="driver-formatter-style">${this.value}</div>`;
          }

        }
      },

      series: [
        {
          name: this.translateService.instant('COMMON.SCORE'),
          data: driverScores,
          pointPlacement: "on",
          showInLegend: false,
          // color: '#90A4AE',
          stickyTracking: false,
        },
      ],

    } as any);
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.fetchDriverScoreData();
  }

  fetchDriverScoreData() {
    this.driverService.getDriverScoreUsingGET(this.driverId)
      .subscribe({
        next: (data) => {
          const maxValue : number = Math.max(...Object.values(data));
          const scoresForChart = [
            // { y: data.harshBreaking, color: this.computeColorCodes(maxValue,'HARSH BRAKING',data.harshBreaking) },
            // { y: data.overSpeeding, color: this.computeColorCodes(maxValue,'OVERSPEEDING',data.overSpeeding) },
            { y: data.harshBreaking, color: data.colorConfig.harshBreaking },
            { y: data.overSpeeding, color: data.colorConfig.overSpeeding },
            { y: data.routeDeviation, color: data.colorConfig.routeDeviation },
            { y: data.energyCost, color: data.colorConfig.energyCost },
            { y: data.unplannedStops, color: data.colorConfig.unplannedStops },
            { y: data.inCabinMonitoring, color: data.colorConfig.inCabinMonitoring },
            { y: data.distanceCovered, color: data.colorConfig.distanceCovered },
            { y: data.tripsCount, color: data.colorConfig.tripsCount },
            { y: data.punctuality, color: data.colorConfig.punctuality },
            // { y: data.lowMileage, color: this.computeColorCodes(maxValue,'LOW MILAGE',data.lowMileage) },
            // { y: data.harshCornering, color: this.computeColorCodes(maxValue,'HARSH CORNERING',data.harshCornering) },
            { y: data.lowMileage, color: data.colorConfig.lowMileage  },
            { y: data.harshCornering, color: data.colorConfig.harshCornering },
            { y: data.idling, color: data.colorConfig.idling }
          ]
          this.createDriverScoreChart(scoresForChart);
        },
        error: error => {
          let title = this.translateService.instant(this.DRIVER_SCORE_FAILED);
          let desc = this.translateService.instant( this.DRIVER_SCORE_FAILED_DESC,{ errorDetail: error?.error?.detail });
          if (error.status === 403) {
            title = this.translateService.instant(this.ACCESS_DENIED_TITLE);
            desc = this.translateService.instant(this.ACCESS_DENIED_DESC);
          }
          this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
        }
      })
  }



  computeColorCodes(maxLimit, parameter, parameterValue) {
    const percentage = 100 * parameterValue / maxLimit;
    let range = ''
    if (percentage >= 0 && percentage <= 30) {
      range = 'LOWER';
    }
    else if (percentage <= 60) {
      range = 'MIDDLE';
      return 'yellow';
    }
    else {
      range = 'HIGH';
    }

    switch (parameter) {
      case 'HARSH BRAKING':
        if(range === 'LOWER'){
          return '#66FF00'
        }
        else{
          return 'red';
        }
      case 'OVERSPEEDING':
        if(range === 'LOWER'){
          return '#66FF00'
        }
        else{
          return 'red';
        }
      case 'HARSH CORNERING':
        if(range === 'LOWER'){
          return '#66FF00'
        }
        else{
          return 'red';
        }
      case 'LOW MILAGE':
        if(range === 'LOWER'){
          return '#66FF00'
        }
        else{
          return 'red';
        }
      default:
        return '#90A4AE';
    }
  }

}
/*
    // jscpd:ignore-end
  */