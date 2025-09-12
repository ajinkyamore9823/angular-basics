import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { PathAnalysisResourceService, UsageBehaviourResourceService } from 'api-lib';
import Highcharts from 'highcharts';
import HighchartsMore from 'highcharts/highcharts-more';
import highchartsSankey from 'highcharts/modules/sankey';
import { element } from 'protractor';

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

  LAST_7_DAYS = 'COMMON.LAST_7_DAYS';
  LAST_1_MONTH = 'COMMON.LAST_1_MONTH';
  LAST_3_MONTH = 'COMMON.LAST_3_MONTH';
  LAST_6_MONTH = 'COMMON.LAST_6_MONTH';
  timePeriodArr = [
    { name: this.LAST_7_DAYS, value: 'Last 7 Days' },
    { name: this.LAST_1_MONTH, value: 'Last 1 month' },
    { name: this.LAST_3_MONTH, value: 'Last 3 months' },
    { name: this.LAST_6_MONTH, value: 'Last 6 months' }
  ];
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

  chartData = [];
  showNoResultsStartPoint = false;
  showNoResultsStepOne = false;
  chartDataDuplicate = [];
  chartResponse;

  recursiveBackwardTargets = [];
  recursiveForwardTargets = [];

  currentDataSteps = 'start-point' // start-point, step-1, step-2, step-3, step-4,

  showNoDataFound = false;
  numberOfColumns = 0;

  totalUsers;
  totalDrives;
  totalAvgDriveDuration



  constructor(private changeDetectorRef: ChangeDetectorRef,
    private usageBehaviourResourceService: UsageBehaviourResourceService,
    private pathAnalysisResourceService: PathAnalysisResourceService) {

  }


  ngOnInit() {
    // this.createData();
    this.onPeriodChange(this.timePeriodArr[0]);
    this.getDropDownOptions();
  }



  getWidthOfDropdown(elementName) {
    return document.getElementById(elementName).offsetWidth;
  }

  getDropDownOptions() {
    this.usageBehaviourResourceService.getApplicationDropdownUsingGET().subscribe((resp) => {
      this.startPointArray = resp.applications.filter(element => element.toLowerCase() !== 'passengerlauncher').map((ele) => ({ name: ele, value: ele, isSelected: false }));
    });
  }

  formatDates(selectedPeriod) {
    this.startDate = new Date();
    this.endDate = new Date();
    const options2 = { year: 'numeric', month: '2-digit', day: '2-digit' };
    switch (selectedPeriod) {
      case this.timePeriodArr[0]:
        this.startDate = new Date(new Date().getTime() - 6 * 24 * 60 * 60 * 1000);
        break;
      case this.timePeriodArr[1]:
        this.startDate.setMonth(this.startDate.getMonth() - 1);
        break;
      case this.timePeriodArr[2]:
        this.startDate.setMonth(this.startDate.getMonth() - 3);
        break;
      case this.timePeriodArr[3]:
        this.startDate.setMonth(this.startDate.getMonth() - 6);
        break;
    }
    this.startDate = this.startDate.toLocaleDateString('en-ca', options2);
    this.endDate = this.endDate.toLocaleDateString('en-ca', options2);


  }



  onPeriodChange(selectedVal) {
    if (!this.timePeriodArr.includes(selectedVal)) {
      this.openCalendar();
    }
    else {
      this.selectedPeriod = selectedVal;
      this.formatDates(this.selectedPeriod);
      this.rangePickerCal?.clearPeriod();
      this.formattedDate = null;

      this.getDataForPathAnalysisScreen();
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
    const options2 = { year: 'numeric', month: '2-digit', day: '2-digit' };
    this.startDate = start.toLocaleDateString('en-ca', options2);
    this.endDate = end.toLocaleDateString('en-ca', options2);
    this.formattedDate = start.toLocaleDateString('en-US', options) + " - " + end.toLocaleDateString('en-US', options);
    this.selectedPeriod = {
      name: this.formattedDate,
      value: this.formattedDate
    }
    this.getDataForPathAnalysisScreen()
  }


  getDataForPathAnalysisScreen() {
    this.getDataForCards();
    this.getChartData();
  }

  getDataForCards() {
    this.usageBehaviourResourceService.getSummaryUsingGET('all', undefined, this.startDate, this.endDate).subscribe(res => {
      this.totalUsers = res.summary.totalUsers;
      this.totalDrives = res.summary.totalDrives;
      this.totalAvgDriveDuration = this.convertToHoursAndSeconds(res.summary.avgDriveDuration);
    });
  }

  convertToHoursAndSeconds(input: string): string {
    // Split the input into minutes and seconds
    const timeParts = input.split(' ');
  
    let minutes = 0;
    let seconds = 0;
  
    // Extract minutes and seconds
    for (const part of timeParts) {
      if (part.endsWith('m')) {
        minutes = parseInt(part.replace('m', ''), 10);
      } else if (part.endsWith('s')) {
        seconds = parseInt(part.replace('s', ''), 10);
      }
    }
  
    // Convert minutes to hours and remaining minutes
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
  
    // Build the output string
    let result = '';
    if (hours > 0) {
      result += `${hours}h `;
    }
    if (remainingMinutes > 0) {
      result += `${remainingMinutes}m `;
    }
    result += `${seconds}s`;
  
    return result.trim();
  }

  getChartData() {
    if (this.showChart) {
      let selectedApplications = this.startPointArray.filter(ele => ele.isSelected).map(ele => ele.name);
      this.pathAnalysisResourceService.getPathAnalysisDataUsingGET(selectedApplications, this.startDate, this.endDate).subscribe(resp => {
        if (!resp.data?.length) {
          this.showNoDataFound = true;
        } else {
          this.showNoDataFound = false;
        }
        this.chartResponse = resp;
        this.chartData = resp.data;
        this.chartDataDuplicate = resp.data;
        this.createSankeyChart();
        this.createDataForStepOne();


        this.resetStepOneDropdown();
        this.resetStepTwoDropdown();
        this.resetStepThreeDropdown();
        this.resetStepFourDropdown();
        this.isStepStartDisable = false;
        this.isStepOneDisable = false;
        this.isStepTwoDisable = true;
        this.isStepThreeDisable = true;
        this.isStepFourDisable = true;
      });
    }
  }


  // ---------------------------- start point functions start ---------------------------- 

  resetStartPointDropdown() {
    this.isStepOneDisable = true;
    this.stepOneArray = [];
    this.chartData = [];
    this.chartDataDuplicate = [];
    this.chartResponse = [];
    this.showChart = false;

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
    this.currentDataSteps = 'start-point'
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

  showPlaceHolderForStartPoint() {
    let flag = true;
    this.startPointArray.forEach(ele => {
      if (ele.isSelected) {
        flag = false;
      }
    });
    return flag;
  }

  getStartPointSelectedList() {
    let arr = [];
    this.startPointArray.forEach(ele => {
      if (ele.isSelected) {
        arr.push(ele.name);
      }
    });
    return arr.join(', ');
  }



  searchStartPoint(event) {
    this.searchKeyForStartPoint = event;
    if (!this.searchKeyForStartPoint || this.searchKeyForStartPoint.trim() === '') {
      this.showNoResultsStartPoint = false;
      this.resetStartPointSearch();
      return;
    }

    this.showNoResultsStartPoint = !this.startPointArray.some(item =>
      item.name.toLowerCase().includes(this.searchKeyForStartPoint.toLowerCase())
    );
  }

  searchStepOne(event) {
    this.searchKeyForStepOne = event;
    if (!this.searchKeyForStepOne || this.searchKeyForStepOne.trim() === '') {
      this.showNoResultsStepOne = false;
      this.resetStepOneSearch();
      return;
    }

    this.showNoResultsStepOne = !this.stepOneArray.some(item =>
      item.name.toLowerCase().includes(this.searchKeyForStepOne.toLowerCase())
    );
  }


  resetStartPointSearch() {
    this.searchKeyForStartPoint = '';
    this.showNoResultsStartPoint = false;

    this.changeDetectorRef.detectChanges();
  }

  resetStepOneSearch() {
    this.searchKeyForStepOne = '';
    this.showNoResultsStepOne = false;

    this.changeDetectorRef.detectChanges();
  }

  isConfirmDisableForStartPoint() {
    let flag = true;
    this.startPointSelectedCache.forEach(ele => {
      if (ele.isSelected) {
        flag = false;
      }
    });
    return flag;
  }

  isResetDisableForStartPoint() {
    let flag = true;
    this.startPointArray.forEach(ele => {
      if (ele.isSelected) {
        flag = false;
      }
    });
    return flag;
  }

  // ---------------------------- start point functions end ---------------------------- 


  // ---------------------------- step one functions start ---------------------------- 


  createDataForStepOne() {
    let appNames = this.startPointArray.filter(element => element.isSelected).map(ele => ele.value);
    let transformedApps = appNames.map(str => str.toUpperCase().replace(/\s+/g, '_'));

    let arr = this.chartResponse.data.filter(ele => transformedApps.includes(ele.source)).map(ele => ele.target);
    let arr1 = this.chartResponse.nodes.filter(ele => arr.includes(ele.id));
    this.stepOneArray = arr1.map((ele) => ({ name: ele.name, value: ele.id, isSelected: false }));
  }


  resetStepOneDropdown() {
    this.isStepTwoDisable = true;

    this.stepTwoArray = [];
    this.chartData = this.chartDataDuplicate;
    this.searchKeyForStepOne = '';
    this.stepOneArray.forEach(element => {
      element.isSelected = false;
    });
    this.createSankeyChart();
  }

  confirmStepOnePoint() {
    this.stepOneArray = JSON.parse(JSON.stringify(this.stepOneSelectedCache));
    this.isStepStartDisable = true
    this.isStepTwoDisable = false;
    this.currentDataSteps = 'step-1';
    let filterInput = this.stepOneArray.filter((ele) => ele.isSelected).map((ele) => ele.value);
    this.filterChartData(filterInput);
  }

  onStepOneMenuOpen() {
    this.searchKeyForStepOne = '';
    this.stepOneSelectedCache = JSON.parse(JSON.stringify(this.stepOneArray));
  }

  onStepOneCheckboxChange(event, item) {
    let ind = this.stepOneSelectedCache.findIndex(ele => ele.value === item.value);
    this.stepOneSelectedCache[ind].isSelected = event.checked;
  }

  showPlaceHolderForStepOne() {
    let flag = true;
    this.stepOneArray.forEach(ele => {
      if (ele.isSelected) {
        flag = false;
      }
    });
    return flag;
  }

  getStepOneSelectedList() {
    let arr = [];
    this.stepOneArray.forEach(ele => {
      if (ele.isSelected) {
        arr.push(ele.name);
      }
    });
    return arr.join(', ');
  }

  // searchStepOne(event) {
  //   this.searchKeyForStepOne = event;
  //   this.noStepOneResults = this.searchKeyForStepOne &&
  //     !this.stepOneArray.some(item => item.name.toLowerCase().includes(this.searchKeyForStepOne.toLowerCase()));
  // }

  isConfirmDisableForStepOne() {
    let flag = true;
    this.stepOneSelectedCache.forEach(ele => {
      if (ele.isSelected) {
        flag = false;
      }
    });
    return flag;

  }

  isResetDisableForStepOne() {
    let flag = true;
    this.stepOneArray.forEach(ele => {
      if (ele.isSelected) {
        flag = false;
      }
    });
    return flag;

  }

  // ---------------------------- step one functions end ---------------------------- 


  // ---------------------------- step two functions start ---------------------------- 


  createDataForStepTwo() {
    let preSelectedList = this.stepOneArray.filter(ele => ele.isSelected).map(ele => ele.value);
    let arr = this.chartData.filter(ele => preSelectedList.includes(ele.source)).map(ele => ele.target);
    let arr1 = this.chartResponse.nodes.filter(ele => arr.includes(ele.id));
    this.stepTwoArray = arr1.map((ele) => ({ name: ele.name, value: ele.id, isSelected: false }));
  }


  resetStepTwoDropdown() {
    this.isStepThreeDisable = true;

    this.stepThreeArray = [];

    this.chartData = this.chartDataDuplicate;
    this.stepTwoArray.forEach(element => {
      element.isSelected = false;
    });
    this.createSankeyChart();
  }

  confirmStepTwoPoint() {
    if (this.currentDataSteps === 'step-1') {
      this.chartDataDuplicate = [...this.chartData];
    }
    this.isStepOneDisable = true
    this.isStepThreeDisable = false;
    this.currentDataSteps = 'step-2';
    let filterInput = this.stepTwoArray.filter((ele) => ele.isSelected).map((ele) => ele.value);
    if (filterInput.length) {
      this.filterChartData(filterInput);
    } else {
      this.resetStepTwoDropdown()
    }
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

  showPlaceHolderForStepTwo() {
    let flag = true;
    this.stepTwoArray.forEach(ele => {
      if (ele.isSelected) {
        flag = false;
      }
    });
    return flag;
  }

  getStepTwoSelectedList() {
    let arr = [];
    this.stepTwoArray.forEach(ele => {
      if (ele.isSelected) {
        arr.push(ele.name);
      }
    });
    return arr.join(', ');
  }

  isResetDisableForStepTwo() {
    let flag = true;
    this.stepTwoArray.forEach(ele => {
      if (ele.isSelected) {
        flag = false;
      }
    });
    return flag;

  }


  // ---------------------------- step two functions end ---------------------------- 


  // ---------------------------- step three functions start ---------------------------- 


  createDataForStepThree() {
    let preSelectedList = this.stepTwoArray.filter(ele => ele.isSelected).map(ele => ele.value);
    let arr = this.chartData.filter(ele => preSelectedList.includes(ele.source)).map(ele => ele.target);
    let arr1 = this.chartResponse.nodes.filter(ele => arr.includes(ele.id));
    this.stepThreeArray = arr1.map((ele) => ({ name: ele.name, value: ele.id, isSelected: false }));
  }


  resetStepThreeDropdown() {
    this.isStepFourDisable = true;
    this.stepFourArray = [];
    this.chartData = this.chartDataDuplicate;
    this.stepThreeArray.forEach(element => {
      element.isSelected = false;
    });
    this.createSankeyChart();
  }

  confirmStepThreePoint() {
    if (this.currentDataSteps === 'step-2') {
      this.chartDataDuplicate = [...this.chartData];
    }
    this.isStepTwoDisable = true;
    this.isStepFourDisable = false;
    this.currentDataSteps = 'step-3';
    let filterInput = this.stepThreeArray.filter((ele) => ele.isSelected).map((ele) => ele.value);
    if (filterInput.length) {
      this.filterChartData(filterInput);
    } else {
      this.resetStepThreeDropdown()
    }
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

  showPlaceHolderForStepThree() {
    let flag = true;
    this.stepThreeArray.forEach(ele => {
      if (ele.isSelected) {
        flag = false;
      }
    });
    return flag;
  }

  getStepThreeSelectedList() {
    let arr = [];
    this.stepThreeArray.forEach(ele => {
      if (ele.isSelected) {
        arr.push(ele.name);
      }
    });
    return arr.join(', ');
  }

  isResetDisableForStepThree() {
    let flag = true;
    this.stepThreeArray.forEach(ele => {
      if (ele.isSelected) {
        flag = false;
      }
    });
    return flag;

  }


  // ---------------------------- step three functions end ---------------------------- 


  // ---------------------------- step four functions start ---------------------------- 


  createDataForStepFour() {
    let preSelectedList = this.stepThreeArray.filter(ele => ele.isSelected).map(ele => ele.value);
    let arr = this.chartData.filter(ele => preSelectedList.includes(ele.source)).map(ele => ele.target);
    let arr1 = this.chartResponse.nodes.filter(ele => arr.includes(ele.id));
    this.stepFourArray = arr1.map((ele) => ({ name: ele.name, value: ele.id, isSelected: false }));
  }


  resetStepFourDropdown() {
    this.chartData = this.chartDataDuplicate;
    this.stepFourArray.forEach(element => {
      element.isSelected = false;
    });
    this.createSankeyChart();
  }

  confirmStepFourPoint() {
    if (this.currentDataSteps === 'step-3') {
      this.chartDataDuplicate = [...this.chartData];
    }
    this.isStepThreeDisable = true;
    this.currentDataSteps = 'step-4';
    let filterInput = this.stepFourArray.filter((ele) => ele.isSelected).map((ele) => ele.value);
    if (filterInput.length) {
      this.filterChartData(filterInput);
    } else {
      this.resetStepThreeDropdown()
    }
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

  showPlaceHolderForStepFour() {
    let flag = true;
    this.stepFourArray.forEach(ele => {
      if (ele.isSelected) {
        flag = false;
      }
    });
    return flag;
  }

  getStepFourSelectedList() {
    let arr = [];
    this.stepFourArray.forEach(ele => {
      if (ele.isSelected) {
        arr.push(ele.name);
      }
    });
    return arr.join(', ');
  }

  isResetDisableForStepFour() {
    let flag = true;
    this.stepFourArray.forEach(ele => {
      if (ele.isSelected) {
        flag = false;
      }
    });
    return flag;

  }



  // ---------------------------- step four functions end ---------------------------- 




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
    this.showChart = false;

    this.chartResponse = [];
    this.chartData = [];
    this.chartDataDuplicate = [];

    this.currentDataSteps = 'start-point'

  }


  calculateChartHeight(data): number {
    if (data) {
      const numberOfNodes = data.length;
      const baseHeight = 400; // Minimum height
      const extraHeightPerNode = 30; // Additional height per node

      return Math.max(baseHeight, numberOfNodes * extraHeightPerNode);
    }
  }

  stepOneCalculateChartHeight(data): number {
    if (data) {
      const numberOfNodes = data.length;
      const baseHeight = 400; // Minimum height
      const extraHeightPerNode = 50; // Additional height per node

      return Math.max(baseHeight, numberOfNodes * extraHeightPerNode);
    }
  }

  createSankeyChart() {

    let startPointSelectedArray = this.startPointArray.filter(item => item.isSelected).length;
    let stepOneArraySelectedArray = this.stepOneArray.filter(item => item.isSelected).length;
    let SelectApplicationHeight = this.calculateChartHeight(this.chartResponse?.nodes);
    let StepOneHeight = this.stepOneCalculateChartHeight(this.stepOneArray);

    let highchartHeight = startPointSelectedArray > 1 ?
      (stepOneArraySelectedArray <= 3 && stepOneArraySelectedArray > 0) ? StepOneHeight : SelectApplicationHeight : 600;


    let nodeData = this.chartResponse?.nodes?.map((ele) => ({ id: ele.id, name: ele.name, description: ele.totalCount }));
    let linkData = this.chartData?.map(({ source, target, count }) => ([source, target, count]));

    let options: Highcharts.Options = {
      chart: {
        backgroundColor: 'var(--application-background-color-layer-3)',
        height: highchartHeight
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
          '{point.weight} \u2192 {point.fromNode.name}: {point.toNode.name} ',
      },
      plotOptions: {
        sankey: {
          nodeWidth: 16,
          nodeAlignment: 'top',
          nodePadding: 25,
          minLinkWidth: 10
        }
      },
      series: [{
        keys: ['from', 'to', 'weight'],
        nodes: nodeData,
        data: linkData,
        dataLabels: {
          enabled: true,
          allowOverlap: true,
          nodeFormat: `<div>{point.description}</div>: <div>{point.name}</div>`,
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

    // this.getTotalColumns();
    Highcharts.chart('sankey-chart-div', options);
    // console.log('getTotalColumns()',this.getTotalColumns());

  }


  // this function writtens total number of columns and based on that we are setting width steps wise
  getTotalColumns() {


    let links = this.chartData; // List of links (source, target)

    if (!links || links.length === 0) {
      return 0; // No links, no columns
    }

    // Step 1: Initialize structures
    const inDegree: Map<string, number> = new Map();
    const adjacencyList: Map<string, string[]> = new Map();
    const levels: Map<string, number> = new Map();
    const queue: string[] = [];

    // Step 2: Build adjacency list and calculate in-degree for each node
    for (const link of links) {
      const { source, target } = link;

      // Initialize adjacency list
      if (!adjacencyList.has(source)) {
        adjacencyList.set(source, []);
      }
      adjacencyList.get(source)!.push(target);

      // Update in-degree for nodes
      inDegree.set(target, (inDegree.get(target) || 0) + 1);
      inDegree.set(source, inDegree.get(source) || 0);
    }

    // Step 3: Enqueue nodes with zero in-degree (roots of the graph)
    for (const [node, degree] of inDegree.entries()) {
      if (degree === 0) {
        queue.push(node);
        levels.set(node, 0); // Root nodes are at level 0
      }
    }

    // Step 4: Process the queue (topological sorting)
    while (queue.length > 0) {
      const node = queue.shift()!; // Dequeue a node
      const currentLevel = levels.get(node) || 0;

      // Process neighbors (children in the adjacency list)
      for (const neighbor of adjacencyList.get(node) || []) {
        // Update neighbor's level
        levels.set(neighbor, Math.max(levels.get(neighbor) || 0, currentLevel + 1));

        // Decrease in-degree and enqueue if in-degree becomes zero
        inDegree.set(neighbor, (inDegree.get(neighbor) || 0) - 1);
        if (inDegree.get(neighbor) === 0) {
          queue.push(neighbor);
        }
      }
    }

    // Step 5: Calculate the maximum level (total columns)
    this.numberOfColumns = Math.max(...Array.from(levels.values())); // +1 because levels are 0-indexed
    return this.numberOfColumns;

  }




  filterChartData(filterInput) {

    this.findRecursiveBackwardTargets(filterInput);
    this.findRecursiveForwardTargets(filterInput);

    this.chartData = [];
    this.recursiveBackwardTargets.forEach(ele => {
      let ind = this.chartData.findIndex(link => link.source === ele.source && link.target === ele.target);
      if (ind === -1) {
        this.chartData.push(ele);
      }
    });
    this.recursiveForwardTargets.forEach(ele => {
      let ind = this.chartData.findIndex(link => link.source === ele.source && link.target === ele.target);
      if (ind === -1) {
        this.chartData.push(ele);
      }
    });

    this.createSankeyChart();

    if (this.currentDataSteps === 'step-1') {
      this.createDataForStepTwo();
    } else if (this.currentDataSteps === 'step-2') {
      this.createDataForStepThree();
    } else if (this.currentDataSteps === 'step-3') {
      this.createDataForStepFour();
    } else if (this.currentDataSteps === 'step-4') {

    }


  }


  //to find all backward nodes Start here
  findRecursiveBackwardTargets(initialSources: string[]): void {
    const seen: Set<string> = new Set();
    this.recursiveBackwardTargets = [];
    // this.recursiveBackwardFind(target, seen);
    initialSources.forEach(source => this.recursiveBackwardFind(source, seen));
  }

  private recursiveBackwardFind(target: string, seen: Set<string>): void {
    if (seen.has(target)) return;
    seen.add(target);
    const targets = this.chartDataDuplicate.filter(node => node.target === target);
    if (targets.length > 0) this.recursiveBackwardTargets.push(...targets);
    targets.forEach(node => this.recursiveBackwardFind(node.source, seen));
  }
  //to find all backward nodes ends here



  //to find all forward nodes Start here
  findRecursiveForwardTargets(initialSource: string[]) {
    const seen: Set<string> = new Set();
    this.recursiveForwardTargets = [];
    // this.recursiveForwardFind(initialSource, seen);
    initialSource.forEach(source => this.recursiveForwardFind(source, seen));

  }

  private recursiveForwardFind(source: string, seen: Set<string>) {
    if (seen.has(source)) return;
    seen.add(source);
    const sources = this.chartDataDuplicate.filter(node => node.source === source);
    if (sources.length > 0) this.recursiveForwardTargets.push(...sources);
    sources.forEach(node => this.recursiveForwardFind(node.target, seen));
  }
  //to find all forward nodes Ends here



}


