import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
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

  stepOneArray = [
    { name: 'Navigation', value: 'Navigation', isSelected: false },
    { name: 'Phonebook', value: 'Navigation', isSelected: true },
    { name: 'Airconsole', value: 'Navigation', isSelected: true },
    { name: 'HVAC', value: 'Navigation', isSelected: true },
  ]

  stepTwoArray = [
    { name: 'Navigation', value: 'Navigation', isSelected: false },
    { name: 'Phonebook', value: 'Navigation', isSelected: true },
    { name: 'Airconsole', value: 'Navigation', isSelected: true },
    { name: 'HVAC', value: 'Navigation', isSelected: true },
  ]

  stepThreeArray = [
    { name: 'Navigation', value: 'Navigation', isSelected: false },
    { name: 'Phonebook', value: 'Navigation', isSelected: true },
    { name: 'Airconsole', value: 'Navigation', isSelected: true },
    { name: 'HVAC', value: 'Navigation', isSelected: true },
  ]

  stepFourArray = [
    { name: 'Navigation', value: 'Navigation', isSelected: false },
    { name: 'Phonebook', value: 'Navigation', isSelected: true },
    { name: 'Airconsole', value: 'Navigation', isSelected: true },
    { name: 'HVAC', value: 'Navigation', isSelected: true },
  ]

  isStepStartDisable = false;
  isStepOneDisable = true;
  isStepTwoDisable = true;
  isStepThreeDisable = true;
  isStepFourDisable = true;
  showChart = false;

  constructor(private changeDetectorRef:ChangeDetectorRef){

  }


  ngOnInit() {

  }

  getWidthOfDropdown(elementName) {
    return document.getElementById(elementName).offsetWidth;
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

  confirmStartPoint() {
    this.isStepOneDisable = false;
    this.showChart = true;
    this.changeDetectorRef.detectChanges();
    this.createSankeyChart();
  }



  resetStepOneDropdown() {
    this.stepOneArray.forEach(element => {
      element.isSelected = false;
    });
  }

  confirmStepOnePoint() {
    this.isStepStartDisable = true
    this.isStepTwoDisable = false;
  }



  resetStepTwoDropdown() {
    this.stepTwoArray.forEach(element => {
      element.isSelected = false;
    });
  }

  confirmStepTwoPoint() {
    this.isStepOneDisable = true
    this.isStepThreeDisable = false;
  }



  resetStepThreeDropdown() {
    this.stepThreeArray.forEach(element => {
      element.isSelected = false;
    });
  }

  confirmStepThreePoint() {
    this.isStepTwoDisable = true;
    this.isStepFourDisable = false;
  }



  resetStepFourDropdown() {
    this.stepFourArray.forEach(element => {
      element.isSelected = false;
    });
  }

  confirmStepFourPoint() {
    this.isStepThreeDisable = true;
  }


  onClearEventsClick() {
    this.resetStartPointDropdown();
    this.resetStepOneDropdown();
    this.resetStepTwoDropdown();
    this.resetStepThreeDropdown();
    this.resetStepFourDropdown();

    this.isStepStartDisable = false;
    this.isStepOneDisable = true;
    this.isStepTwoDisable = true;
    this.isStepThreeDisable = true;
    this.isStepFourDisable = true;
  }

  createSankeyChart() {
    let options: Highcharts.Options = {
      chart: {
        // zoomType: 'xy',
        backgroundColor: '#212c38',
      },
      credits: {
        enabled: false
      },
      title: {
        text: ''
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
        // nodeFormat: '{point.name}: {point.sum:.2f} quads'
      },
      series: [{
        keys: ['from', 'to', 'weight'],
        nodes: [
          { id: 'A', name: 'Source A', description:'12000'},
          { id: 'B', name: 'Source B' , description:'2000'},
          { id: 'C', name: 'Source C', description:'5000'},
          { id: 'D', name: 'Source D', description:'6000'},
          { id: 'E', name: 'Source E', description:'8000'}
        ],

        data: [
          ['A', 'B', 5],
          ['A', 'C', 3],
          ['B', 'D', 2],
          ['C', 'D', 3],
          ['D', 'E', 4]
        ],

        dataLabels: {
          enabled: true,
          nodeFormat:`<div>{point.name}</div> <br> <div>{point.description}</div>`,
          style: {
            fontSize: '14px',
            color: '#FFF',
            fontFamily:'work sans'
          },
          animation: {
            defer: 1500
          },
          verticalAlign: 'top',
          align: 'left',
          x: 30,
          y: 5

        },

        colorByPoint: true,
        type: 'sankey',
        name: ''
      }]

    }

    Highcharts.chart('sankey-chart-div', options);

  }



}
