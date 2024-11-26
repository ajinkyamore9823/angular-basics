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



  timePeriodArr = ['Last 7 Days', 'Last 1 month', 'Last 3 months', 'Last 6 months'];
  selectedPeriod = this.timePeriodArr[0];
  startDate = null;
  endDate = null;
  formattedDate = null;
  @ViewChild("rangePickerCal") rangePickerCal: any;
  minDate: Date = new Date(new Date().setFullYear(new Date().getFullYear() - 1));
  maxDate: Date = new Date();


  startPointArray = [];
  stepOneArray = [];
  stepTwoArray = [];
  stepThreeArray = [];
  stepFourArray = [];

  startPointSelectedCache = [];
  stepOneSelectedCache = [];

  isStepStartDisable = false;
  isStepOneDisable = true;
  isStepTwoDisable = true;
  isStepThreeDisable = true;
  isStepFourDisable = true;
  showChart = false;

  searchKeyForStartPoint;
  searchKeyForStepOne;

  constructor(private changeDetectorRef: ChangeDetectorRef) {

  }


  ngOnInit() {
    this.getDropDownOptions();
  }

  getWidthOfDropdown(elementName) {
    return document.getElementById(elementName).offsetWidth;
  }

  getDropDownOptions() {
    this.startPointArray = [
      { name: 'Here Navigation', value: 'Here Navigation', isSelected: false },
      { name: 'HVAC', value: 'HVAC', isSelected: false },
      { name: 'Launcher', value: 'Launcher', isSelected: false },
      { name: 'Airconsole', value: 'Airconsole', isSelected: false },
      { name: 'Phone', value: 'Phone', isSelected: false },
      { name: 'Phonebook', value: 'Phonebook', isSelected: false },
    ];

    this.stepOneArray = [
      { name: 'Navigation', value: 'Navigation', isSelected: false },
      { name: 'Phonebook', value: 'Phonebook', isSelected: false },
      { name: 'Airconsole', value: 'Airconsole', isSelected: false },
      { name: 'HVAC', value: 'HVAC', isSelected: false },
    ];

    this.stepTwoArray = [
      { name: 'Navigation', value: 'Navigation', isSelected: false },
      { name: 'Phonebook', value: 'Phonebook', isSelected: false },
      { name: 'Airconsole', value: 'Airconsole', isSelected: false },
      { name: 'HVAC', value: 'HVAC', isSelected: false },
    ];

    this.stepThreeArray = [
      { name: 'Navigation', value: 'Navigation', isSelected: false },
      { name: 'Phonebook', value: 'Phonebook', isSelected: false },
      { name: 'Airconsole', value: 'Airconsole', isSelected: false },
      { name: 'HVAC', value: 'HVAC', isSelected: false },
    ];

    this.stepFourArray = [
      { name: 'Navigation', value: 'Navigation', isSelected: false },
      { name: 'Phonebook', value: 'Phonebook', isSelected: false },
      { name: 'Airconsole', value: 'Airconsole', isSelected: false },
      { name: 'HVAC', value: 'HVAC', isSelected: false },
    ];
  }


  onPeriodChange(selectedVal) {
    if (!this.timePeriodArr.includes(selectedVal)) {
      this.openCalendar();
    }
    else {
      this.selectedPeriod = selectedVal;
      this.rangePickerCal.clearPeriod();
      this.formattedDate = null;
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
    this.formattedDate = start.toLocaleDateString('en-US', options) + " - " + end.toLocaleDateString('en-US', options);
    this.selectedPeriod = this.formattedDate;
  }

  // ---------------------------- start point functions start ---------------------------- 

  resetStartPointDropdown() {
    this.searchKeyForStartPoint = '';
    this.startPointArray.forEach(element => {
      element.isSelected = false;
    });
  }

  confirmStartPoint() {
    this.startPointArray = JSON.parse(JSON.stringify(this.startPointSelectedCache));
    this.isStepOneDisable = false;
    this.showChart = true;
    this.changeDetectorRef.detectChanges();
    this.getChartData();
  }

  onStartPointCheckboxChange(event, item) {
    let ind = this.startPointSelectedCache.findIndex(ele => ele.value === item.value);
    this.startPointSelectedCache[ind].isSelected = event.checked;
  }

  onStartPointMenuOpen() {
    this.searchKeyForStartPoint = '';
    this.startPointSelectedCache = JSON.parse(JSON.stringify(this.startPointArray));
  }

  showPlaceHolderForStartPoint(){
    let flag = true;
    this.startPointArray.forEach(ele => {
      if(ele.isSelected){
        flag = false;
      }
    });
    return flag;
  }

  getStartPointSelectedList(){
    let arr = [];
    this.startPointArray.forEach(ele => {
      if(ele.isSelected){
        arr.push(ele.name);
      }
    });
    return arr.join(', ');
  }

  searchStartPoint(event){
    this.searchKeyForStartPoint = event;
  }

  isConfirmDisableForStartPoint(){
    let flag = true;
    this.startPointSelectedCache.forEach(ele => {
      if(ele.isSelected){
        flag = false;
      }
    });
    return flag;
  }

  // ---------------------------- start point functions end ---------------------------- 


  // ---------------------------- step one functions start ---------------------------- 

  resetStepOneDropdown() {
    this.searchKeyForStepOne = '';
    this.stepOneArray.forEach(element => {
      element.isSelected = false;
    });
  }

  confirmStepOnePoint() {
    this.stepOneArray = JSON.parse(JSON.stringify(this.stepOneSelectedCache));
    this.isStepStartDisable = true
    this.isStepTwoDisable = false;
    this.getChartData();
  }

  onStepOneMenuOpen() {
    this.searchKeyForStepOne = '';
    this.stepOneSelectedCache = JSON.parse(JSON.stringify(this.stepOneArray));
  }

  onStepOneCheckboxChange(event, item) {
    let ind = this.stepOneSelectedCache.findIndex(ele => ele.value === item.value);
    this.stepOneSelectedCache[ind].isSelected = event.checked;
  }

  showPlaceHolderForStepOne(){
    let flag = true;
    this.stepOneArray.forEach(ele => {
      if(ele.isSelected){
        flag = false;
      }
    });
    return flag;
  }

  getStepOneSelectedList(){
    let arr = [];
    this.stepOneArray.forEach(ele => {
      if(ele.isSelected){
        arr.push(ele.name);
      }
    });
    return arr.join(', ');
  }

  searchStepOne(event){
    this.searchKeyForStepOne = event;
  }

  isConfirmDisableForStepOne(){
    let flag = true;
    this.stepOneSelectedCache.forEach(ele => {
      if(ele.isSelected){
        flag = false;
      }
    });
    return flag;

  }

  // ---------------------------- step one functions end ---------------------------- 


  // ---------------------------- step two functions start ---------------------------- 

  resetStepTwoDropdown() {
    this.stepTwoArray.forEach(element => {
      element.isSelected = false;
    });
  }

  confirmStepTwoPoint() {
    this.isStepOneDisable = true
    this.isStepThreeDisable = false;
    this.getChartData();
  }

  onStepTwoCheckboxChange(event, item) {
    let ind = this.stepTwoArray.findIndex(ele => ele.value === item.value);
    this.stepTwoArray[ind].isSelected = event.checked;
    this.confirmStepTwoPoint();
  }

  isCheckboxDisableForStepTwo(item) {
    if (item.isSelected) {
      return false;
    } else {
      if (this.stepTwoArray.filter(ele => ele.isSelected).length >= 2) {
        return true;
      } else {
        return false;
      }
    }
  }

  showPlaceHolderForStepTwo(){
    let flag = true;
    this.stepTwoArray.forEach(ele => {
      if(ele.isSelected){
        flag = false;
      }
    });
    return flag;
  }

  getStepTwoSelectedList(){
    let arr = [];
    this.stepTwoArray.forEach(ele => {
      if(ele.isSelected){
        arr.push(ele.name);
      }
    });
    return arr.join(', ');
  }


  // ---------------------------- step two functions end ---------------------------- 


  // ---------------------------- step three functions start ---------------------------- 

  resetStepThreeDropdown() {
    this.stepThreeArray.forEach(element => {
      element.isSelected = false;
    });
  }

  confirmStepThreePoint() {
    this.isStepTwoDisable = true;
    this.isStepFourDisable = false;
    this.getChartData();
  }

  onStepThreeCheckboxChange(event, item) {
    let ind = this.stepThreeArray.findIndex(ele => ele.value === item.value);
    this.stepThreeArray[ind].isSelected = event.checked;
    this.confirmStepThreePoint();
  }

  isCheckboxDisableForStepThree(item) {
    if (item.isSelected) {
      return false;
    } else {
      if (this.stepThreeArray.filter(ele => ele.isSelected).length >= 2) {
        return true;
      } else {
        return false;
      }
    }
  }

  showPlaceHolderForStepThree(){
    let flag = true;
    this.stepThreeArray.forEach(ele => {
      if(ele.isSelected){
        flag = false;
      }
    });
    return flag;
  }

  getStepThreeSelectedList(){
    let arr = [];
    this.stepThreeArray.forEach(ele => {
      if(ele.isSelected){
        arr.push(ele.name);
      }
    });
    return arr.join(', ');
  }


  // ---------------------------- step three functions end ---------------------------- 


  // ---------------------------- step four functions start ---------------------------- 

  resetStepFourDropdown() {
    this.stepFourArray.forEach(element => {
      element.isSelected = false;
    });
  }

  confirmStepFourPoint() {
    this.isStepThreeDisable = true;
    this.getChartData();
  }

  onStepFourCheckboxChange(event, item) {
    let ind = this.stepFourArray.findIndex(ele => ele.value === item.value);
    this.stepFourArray[ind].isSelected = event.checked;
    this.confirmStepFourPoint();
  }

  isCheckboxDisableForStepFour(item) {
    if (item.isSelected) {
      return false;
    } else {
      if (this.stepFourArray.filter(ele => ele.isSelected).length >= 2) {
        return true;
      } else {
        return false;
      }
    }
  }

  showPlaceHolderForStepFour(){
    let flag = true;
    this.stepFourArray.forEach(ele => {
      if(ele.isSelected){
        flag = false;
      }
    });
    return flag;
  }

  getStepFourSelectedList(){
    let arr = [];
    this.stepFourArray.forEach(ele => {
      if(ele.isSelected){
        arr.push(ele.name);
      }
    });
    return arr.join(', ');
  }



  // ---------------------------- step four functions end ---------------------------- 


  getChartData() {
    this.createSankeyChart();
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

    this.getChartData();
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
          '{point.fromNode.name} \u2192 {point.toNode.name}: {point.weight} ',
      },
      plotOptions: {
        sankey: {
          nodeWidth: 16,
          nodeAlignment: 'top',
          nodePadding: 25
        }
      },
      series: [{
        keys: ['from', 'to', 'weight'],
        nodes: [
          { id: 'Here Navigation', name: 'Here Navigation', description: '1000' },
          { id: 'HVAC', name: 'HVAC', description: '200' },
          { id: 'Search charging point', name: 'Search charging point', description: '500' },
          { id: 'Phone', name: 'Phone', description: '200' },
          { id: 'Parkopedia', name: 'Parkopedia', description: '200' },
          { id: 'Airconsole', name: 'Airconsole', description: '100' },
          { id: 'Temp Setting', name: 'Temp Setting', description: '200' },
          { id: 'Navigate charging station', name: 'Navigate charging station', description: '600' },
          { id: 'Favourites', name: 'Favourites', description: '200' },
          { id: 'Check more routes', name: 'Check more routes', description: '50' },
          { id: 'Voice command', name: 'Voice command', description: '50' },
          { id: 'used Airconsole', name: 'used Airconsole', description: '450' },
          { id: 'Drop', name: 'Drop', description: '200' },
          { id: 'Select Charging station', name: 'Select Charging station', description: '200' },
          { id: 'Phone', name: 'Phone', description: '2900' },
          { id: 'Payment completed', name: 'Payment completed', description: '600' },
          { id: 'Failed Transaction', name: 'Failed Transaction', description: '200' },
          { id: 'Exit', name: 'Exit', description: '50' },


        ],

        data: [
          ['Here Navigation', 'Search charging point', 500],
          ['Here Navigation', 'Phone', 200],
          ['Here Navigation', 'Parkopedia', 200],
          ['Here Navigation', 'Airconsole', 100],
          ['HVAC', 'Temp Setting', 200],
          ['Search charging point', 'Navigate charging station', 200],
          ['Search charging point', 'Favourites', 200],
          ['Search charging point', 'Check more routes', 50],
          ['Search charging point', 'Voice command', 50],
          ['Phone', 'Navigate charging station', 200],
          ['Parkopedia', 'Navigate charging station', 200],
          ['Navigate charging station', 'used Airconsole', 200],
          ['Navigate charging station', 'Drop', 200],
          ['Navigate charging station', 'Select Charging station', 200],
          ['Favourites', 'used Airconsole', 200],
          ['Check more routes', 'used Airconsole', 50],
          ['used Airconsole', 'Payment completed', 450],
          ['Select Charging station', 'Payment completed', 150],
          ['Select Charging station', 'Exit', 50],
          ['Drop', 'Failed Transaction', 200],
        ],

        dataLabels: {
          enabled: true,
          allowOverlap: true,
          nodeFormat: `<div>{point.name}</div> <br> <div>{point.description}</div>`,
          style: {
            fontSize: '13px',
            color: '#FFF',
            fontFamily: 'work sans'
          },
          animation: {
            defer: 1500
          },
          verticalAlign: 'top',
          align: 'left',
          x: 20,
          y: 1

        },

        colorByPoint: true,
        type: 'sankey',
        name: ''
      }]

    }

    Highcharts.chart('sankey-chart-div', options);

  }



}
