import { Component, OnInit } from '@angular/core';
import { IntercomService } from 'common-lib';
import { BatteryRangeControllerService } from 'api-lib';
import * as Highcharts from 'highcharts';
import { Router } from '@angular/router';


declare var require: any;
const More = require('highcharts/highcharts-more');
More(Highcharts);

@Component({
    selector: 'lib-fleet-insights',
    templateUrl: './fleet-insights.component.html',
    styleUrls: ['./fleet-insights.component.scss']
})
export class FleetInsightsComponent implements OnInit {
    options: any;
    chartData: any

    constructor(private intercom: IntercomService, private batteryRangeControllerService: BatteryRangeControllerService,private route: Router) { }

    ngOnInit(): void {
        this.intercom.setSelectedModule("trip-mgmt")
        this.getChartData()
    }

    //get data for chart
    getChartData() {
        this.batteryRangeControllerService.getAllFleetInsightsUsingGET()
            .subscribe((response) => {
                this.chartData = response;
                this.chartData.sort(this.sortBySoh)
                this.createChart(response);
            }
            );
    }

    //sort callback function for chart data
    sortBySoh(a, b) {
        return a.soh - b.soh;
    }

    callback(){

    }

    //bar chart creation initialize
    createChart(data) {

        const margin = { top: 20, right: 30, bottom: 40, left: 90 };
        const width = 1100 - margin.left - margin.right;
        const height = 750 - margin.top - margin.bottom;


        this.options = {
            chart: {
                type: 'bar',
                zoomType: 'xy',
                width: width + margin.left + margin.right,
                height: height + margin.top + margin.bottom,
                backgroundColor: '#202B37',

            },
            title: {
                text: 'Battery Health',
                align: 'center',
                style: {
                    color: 'white'
                }
            },

            xAxis: {
                type: 'datetime',
                categories: data.map((ele) => ele.vin),
                title: {
                    text: 'Vehicle ID',
                    margin: 25,
                    style: {
                        color: 'white',
                        fontSize: '1.3em',
                    }
                },
                gridLineWidth: 0,
                labels: {
                    style: {
                        color: '#a9adb2'
                    }
                },
                lineColor: 'white',
                lineWidth: 1
            },
            yAxis: {
                min: 60,
                tickInterval: 5,
                max: 100,
                title: {
                    text: 'SOH(%)',
                    align: 'middle',
                    margin: 15,
                    style: {
                        color: 'white',
                        fontSize: '1.3em',
                    }
                },
                labels: {
                    overflow: 'justify',
                    style: {
                        color: '#a9adb2'
                    }
                },

                gridLineWidth: 0,
                lineColor: 'white',
                lineWidth: 1
            },
            tooltip: {
                backgroundColor: 'rgba(0, 0, 0, 0.85)',
                borderColor: 'rgb(193, 216, 47)',
                borderRadius: '5px',
                borderWidth: '1px',
                padding: 10,
                style: {
                    color: 'white',
                },
                headerFormat: '',
                pointFormat: 'Vehicle ID : {point.category}<br>' +
                    'SOH (%) : {point.y}<br>',

            },

            plotOptions: {
                bar: {
                    cursor: 'pointer',
                    borderColor: 'none',
                    dataLabels: {
                        enabled: true
                    },

                    events: {
                        click:  (e) => { 
                            console.log(e.point.category);
                            this.route.navigateByUrl(`/screens/trip-mgmt/vehicle-insights/${e.point.category}`);
                            
                        }
                    },
                    series: {
                        // pointWidth: 15,
                        // groupPadding: 1,
                        // pointPadding:0,
                    }
                }
            },
            legend: {
                align: 'left',
                verticalAlign: 'bottom',
                x: 50,
                floating: true,
                borderWidth: 0,
                itemStyle: {
                    color: 'white',
                    lineHeight: "20px"
                },
                itemHoverStyle: {
                    color: 'white'
                },
                useHTML: true,

                squareSymbol: false,
                symbolHeight: 7,
                symbolWidth: 50
            },
            credits: {
                enabled: false
            },

            series: [{
                name: 'Healthy',
                type: 'bar',
                dataLabels: {
                    enabled: false
                },
                data: this.getHealthyData(),
                pointWidth: 15,
                tooltip: {
                    followPointer: true
                },
                color: '#15cb35',
                zones: [{
                    value: 87.5,
                    color: '#df1e16'
                },
                {
                    value: 92.5,
                    color: '#ffd600'
                },
                {
                    value: 100,
                    color: '#15cb35'
                },
                ]

            },
            {
                name: 'low',
                type: 'bar',
                dataLabels: {
                    enabled: false
                },
                data: this.getLowData(),
                pointWidth: 15,
                tooltip: {
                    followPointer: true
                },
                color: '#ffd600',
                zones: [{
                    value: 87.5,
                    color: '#df1e16'
                },
                {
                    value: 92.5,
                    color: '#ffd600'
                },
                {
                    value: 100,
                    color: '#15cb35'
                },
                ]
            },
            {
                name: 'Critical',
                type: 'bar',
                dataLabels: {
                    enabled: false
                },
                data: this.getCriticalData(),
                pointWidth: 15,
                tooltip: {
                    followPointer: true
                },
                color: '#df1e16',
                zones: [{
                    value: 87.5,
                    color: '#df1e16'
                },
                {
                    value: 92.5,
                    color: '#ffd600'
                },
                {
                    value: 100,
                    color: '#15cb35'
                },
                ]

            },
            ]
        }
        Highcharts.chart('container', this.options);

    }

    //create healthy items array
    getHealthyData() {
        const arr = [];
        this.chartData.forEach(element => {
            if (element.soh < 92.4) {
                arr.push(0);
            } else {
                arr.push(element.soh);
            }
        });
        return arr;

    }

    //create low items array
    getLowData() {
        const arr = [];
        this.chartData.forEach(element => {
            if (element.soh <= 87.5 || element.soh >= 92.4) {
                arr.push(0);
            } else {
                arr.push(element.soh);
            }
        });
        return arr;
    }

    //create critical items array
    getCriticalData() {
        const arr = [];
        this.chartData.forEach(element => {
            if (element.soh > 87.5) {
                arr.push(0);
            } else {
                arr.push(element.soh);
            }
        });
        return arr;
    }

}
