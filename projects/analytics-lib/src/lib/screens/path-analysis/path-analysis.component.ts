import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { MatMenuTrigger } from '@angular/material/menu';
import Highcharts from 'highcharts';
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

  PATH_ANALYSIS = "ANALYTICS.PATH_ANALYSIS.PATH_ANALYSIS";
  PATH_ANALYSIS_BREADCRUMB = "ANALYTICS.PATH_ANALYSIS.PATH_ANALYSIS_BREADCRUMB";
  mainContentOptions = {
    tabs: [this.PATH_ANALYSIS]
  };
  activeSlide = this.PATH_ANALYSIS



  timePeriodArr = ['Last 7 Days', 'Last 1 month', 'Last 3 months', 'Last 6 months', 'Custom'];
  selectedPeriod = this.timePeriodArr[0];
  startDate = null;
  endDate = null;
  formatedDate = null;
  @ViewChild("rangePickerCal") rangePickerCal: any;
  minDate: Date = new Date(new Date().setFullYear(new Date().getFullYear() - 1));
  maxDate: Date = new Date();


  startPointArray = [
    { name: 'Navigation', value: 'Navigation', isSelected: false },
    { name: 'Phonebook', value: 'Navigation', isSelected: true },
    { name: 'Airconsole', value: 'Navigation', isSelected: true },
    { name: 'HVAC', value: 'Navigation', isSelected: true },
  ]


  ngOnInit() {
    this.createSankeyChart()
  }

  getWidthOfDropdown(elementName) {
    console.log(document.getElementById(elementName));

    return document.getElementById(elementName).offsetWidth;
  }

  createSankeyChart() {
    let options: any = {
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
        text: ''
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
            id: "A"
          },
          {
            id: "B"
          },
          {
            id: "C"
          },
          {
            id: "D",
          },
          {
            id: "E"
          },
          {
            id: "F"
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



  onPeriodChange(selectedVal) {
    if (!this.timePeriodArr.includes(selectedVal)) {
      this.openCalendar();
    }
    else {
      this.selectedPeriod = selectedVal;
      this.rangePickerCal.clearPeriod();
      this.formatedDate = null;
    }
  }

  openCalendar() {
    this.rangePickerCal.openDatePicker();
  }

  onDateRangeSelected(dateRange) {
    this.formatDateRange(dateRange.start, dateRange.end);
  }

  formatDateRange(start, end) {
    const options = { year: 'numeric', month: 'short', day: '2-digit' };
    this.startDate = start;
    this.endDate = end;
    this.formatedDate = start.toLocaleDateString('en-US', options) + " - " + end.toLocaleDateString('en-US', options);
    this.selectedPeriod = this.formatedDate;
  }

  resetStartPointDropdown() {
    this.startPointArray.forEach(element => {
      element.isSelected = false;
    });
  }



}
