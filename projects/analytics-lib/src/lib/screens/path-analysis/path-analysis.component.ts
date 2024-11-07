import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { MatMenuTrigger } from '@angular/material/menu';
import  Highcharts from 'highcharts';
import HighchartsMore from 'highcharts/highcharts-more';
import highchartsSankey from 'highcharts/modules/sankey';
highchartsSankey(Highcharts);
HighchartsMore(Highcharts);

@Component({
  selector: 'lib-path-analysis',
  templateUrl: './path-analysis.component.html',
  styleUrls: ['./path-analysis.component.scss']
})
export class PathAnalysisComponent implements OnInit {

  @ViewChild(MatMenuTrigger, { static: true, read: ElementRef })
  userMenu: ElementRef<HTMLElement>;

  PATH_ANALYSIS = "ANALYTICS.PATH_ANALYSIS.PATH_ANALYSIS";
  PATH_ANALYSIS_BREADCRUMB = "ANALYTICS.PATH_ANALYSIS.PATH_ANALYSIS_BREADCRUMB";
  mainContentOptions = {
    tabs: [this.PATH_ANALYSIS]
  };
  activeSlide = this.PATH_ANALYSIS


  ngOnInit() {
    this.createSankeyChart()
  }

  get userMenuData() {
    return {
      menuWidth: this.userMenu.nativeElement.clientWidth
    };
  }

  createSankeyChart(){
    let options:any = {
      chart: {
        zoomType: 'xy',
        backgroundColor: '#1f2327',
      },
      credits: {
        enabled: false
      },
      title: {
          text: 'Estimated US Energy Consumption in 2022'
      },
      subtitle: {
          text:''
      },
      accessibility: {
          point: {
              valueDescriptionFormat: '{index}. {point.from} to {point.to}, ' +
                  '{point.weight}.'
          }
      },
      tooltip: {
          headerFormat: null,
          pointFormat:
        '{point.fromNode.name} \u2192 {point.toNode.name}: {point.weight:.2f} ' +
        'quads',
          nodeFormat: '{point.name}: {point.sum:.2f} quads'
      },
      series: [{
          keys: ['from', 'to', 'weight'],
  
          nodes: [
              {
                id:"A"
              },
              {
                id:"B"
              },
              {
                id:"C"
              },
              {
                id:"D",
              },
              {
                id:"E"
              },
              {
                id:"F"
              },
          ],
  
          data: [

            ['A', 'D', 2],
            ['B', 'D', 2],
            ['C', 'D', 2],
            ['A', 'E', 2],
            ['B', 'F', 2],
            ['D', 'F', 2],
            ['D', 'E', 1],
          ],
          colorByPoint: true,
          type: 'sankey',
          name: 'Sankey demo series'
      }]
  
  }

  Highcharts.chart('sankey-chart-div', options);

  }



}
