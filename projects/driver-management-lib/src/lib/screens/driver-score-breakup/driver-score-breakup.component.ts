import { AfterViewInit, Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { DriverScoreControllerService } from 'api-lib';
import * as Highcharts from 'highcharts';
import HighchartsMore from 'highcharts/highcharts-more';
import HighchartsSolidGauge from 'highcharts/modules/solid-gauge';
import { IntercomService, TOASTER_TYPES } from 'common-lib';

HighchartsMore(Highcharts);
HighchartsSolidGauge(Highcharts);

@Component({
  selector: 'lib-driver-score-breakup',
  templateUrl: './driver-score-breakup.component.html',
  styleUrls: ['./driver-score-breakup.component.scss']
})
export class DriverScoreBreakupComponent implements OnInit, OnChanges {

  @Input() driverId: number;
  @Output() driverScoreEmitter: EventEmitter<string> = new EventEmitter<string>();

  constructor(
    private driverService: DriverScoreControllerService,
    private intercom: IntercomService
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
          "Harsh Braking",
          "Over Speeding",
          "Route Deviation",
          "Energy Cost",
          "Unplanned Stops",
          "In Cabin Monitoring",
          "Distance Covered",
          "Trips Count",
          "Punctuality",
          "Low Milage",
          "Harsh Cornering",
          "Idling",
        ],
        tickmarkPlacement: "on",
        lineWidth: 1,
        gridLineColor: 'white',
        lineColor: 'transparent',
        labels: {
          style: {
            color: 'white'
          }
        }
      },

      yAxis: {
        gridLineInterpolation: "polygon",
        lineWidth: 0,
        gridLineColor: 'white',
        gridLineOpacity: 0.6,
        min: 0,
        tickAmount: 7,
        labels: {
          style: {
            color: 'white',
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
                color:white;
                `

            return `<div style="${styles}">${this.value}</div>`;
          }

        }
      },

      series: [
        {
          name: "Score ",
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
          console.log("d1",data)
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
          console.log("d2",scoresForChart);
          this.emitFinalDriverScore(data.finalScore);
          this.createDriverScoreChart(scoresForChart);
        },
        error: error => {
          console.log(error);
          let title = 'Driver score fetch Failed';
          let desc = `Driver score fetch failed due to "${error?.error?.detail}"`;
          if (error.status === 403) {
            title = "Access Denied"
            desc = "Your current role doesn’t have permission to perform the respective action please contact the administrator"
          }
          this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
        }
      })
  }

  emitFinalDriverScore(finalScore: number) {
    const score = (finalScore / 10).toFixed(1);
    this.driverScoreEmitter.emit(score);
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
