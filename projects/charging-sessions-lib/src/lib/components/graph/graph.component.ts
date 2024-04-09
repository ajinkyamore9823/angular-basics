import { Component } from '@angular/core';
 
@Component({
  selector: 'app-graph',
  templateUrl: './graph.component.html',
  styleUrls: ['./graph.component.scss']
})
export class GraphComponent {

  view: [number, number] = [1130, 320]; // Adjust the dimensions of the chart as needed

  // options
  legend: boolean = true;
  showLabels: boolean = true;
  animations: boolean = true;
  xAxis: boolean = true;
  yAxis: boolean = true;
  showYAxisLabel: boolean = true;
  showXAxisLabel: boolean = true;
  xAxisLabel: string = 'Year';
  yAxisLabel: string = 'Population';
  timeline: boolean = true;
  lineThickness: number = 10;
  

  multi : any [] = [
    {
      "name": "Total Sessions",
      "series": [
        {
          "name": "01.03",
          "value": 7 
        },
        {
          "name": "02.03",
          "value": 9
        },
        {
          "name": "03.03",
          "value": 12 
        },
        {
          "name": "04.03",
          "value": 15 
        },
        {
          "name": "05.03",
          "value": 36 
        },
        {
          "name": "06.03",
          "value": 44 
        },
        {
          "name": "07.03",
          "value": 48
        },
        {
          "name": "08.03",
          "value": 57 
        },
        {
          "name": "09.03",
          "value": 65 
        },
        {
          "name": "10.03",
          "value": 70
        },
        {
          "name": "11.03",
          "value": 73
        },
        {
          "name": "12.03",
          "value": 85
        },
  
      ]
    }
  ];

 
  colorScheme :any= {
    domain: ['grey'],
  };



}