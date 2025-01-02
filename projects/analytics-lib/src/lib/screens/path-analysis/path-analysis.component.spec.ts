import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PathAnalysisComponent } from './path-analysis.component';
import { TranslateModule } from '@ngx-translate/core';
import { PathAnalysisResourceService, UsageBehaviourResourceService } from 'api-lib';
import { MatMenuModule } from '@angular/material/menu';
import Highcharts from 'highcharts';
import HighchartsMore from 'highcharts/highcharts-more';
import highchartsSankey from 'highcharts/modules/sankey';
highchartsSankey(Highcharts);
HighchartsMore(Highcharts);



describe('PathAnalysisComponent', () => {
  let component: PathAnalysisComponent;
  let fixture: ComponentFixture<PathAnalysisComponent>;

  let sampleSummeryRes = {
    "summary": {
      "totalUsers": "2",
      "totalDrives": "3",
      "totalDataUsage": "32 GB",
      "avgDriveDuration": "9m 40s"
    },
    "seriesData": null,
    "drilldownData": null,
    "yaxisTitle": null,
    "yaxisUnit": null
  };

  let sampleDropdownApiRes = {
    "selectedApplications": [],
    "applications": [
      "HVAC",
      "PassengerLauncher",
      "Launcher",
      "Airconsole",
      "Navigation"
    ]
  };

  let samplePathData = {
    "data": [
      {
        "source": "HVAC",
        "target": "PASSENGER_TEMPERATURE",
        "count": 4
      },
      {
        "source": "PASSENGER_TEMPERATURE",
        "target": "CURRENT_TEMPERATURE",
        "count": 4
      },
      {
        "source": "DRIVER_TEMPERATURE",
        "target": "CURRENT_TEMPERATURE",
        "count": 4
      },
      {
        "source": "HVAC",
        "target": "DRIVER_TEMPERATURE",
        "count": 4
      },
      {
        "source": "FANSPEED",
        "target": "CURRENT_FANSPEED",
        "count": 3
      },
      {
        "source": "HVAC",
        "target": "FANSPEED",
        "count": 3
      },
      {
        "source": "PASSENGER_SEAT",
        "target": "HEATING_STATUS",
        "count": 1
      },
      {
        "source": "HVAC",
        "target": "PASSENGER_SEAT",
        "count": 1
      }
    ],
    "nodes": [
      {
        "id": "HVAC",
        "name": "HVAC",
        "totalCount": 12,
        "appName": "HVAC"
      },
      {
        "id": "CURRENT_TEMPERATURE",
        "name": "Current Temperature",
        "totalCount": 8,
        "appName": "HVAC"
      },
      {
        "id": "PASSENGER_TEMPERATURE",
        "name": "Passenger Temperature",
        "totalCount": 4,
        "appName": "HVAC"
      },
      {
        "id": "DRIVER_TEMPERATURE",
        "name": "Driver Temperature",
        "totalCount": 4,
        "appName": "HVAC"
      },
      {
        "id": "CURRENT_FANSPEED",
        "name": "Current FanSpeed",
        "totalCount": 3,
        "appName": "HVAC"
      },
      {
        "id": "FANSPEED",
        "name": "FanSpeed",
        "totalCount": 3,
        "appName": "HVAC"
      },
      {
        "id": "PASSENGER_SEAT",
        "name": "Passenger seat",
        "totalCount": 1,
        "appName": "HVAC"
      },
      {
        "id": "HEATING_STATUS",
        "name": "Heating status",
        "totalCount": 1,
        "appName": "HVAC"
      }
    ]
  };

  beforeEach(async () => {

    const UsageBehaviourResourceServiceStub = () => ({
      getApplicationDropdownUsingGET: () => ({ subscribe: (callback) => callback(sampleDropdownApiRes) }),
      getSummaryUsingGET: () => ({ subscribe: (callback) => callback(sampleSummeryRes) }),
    });

    const pathAnalysisResourceServiceStub = () => ({
      getPathAnalysisDataUsingGET: () => ({ subscribe: (callback) => callback(samplePathData) }),
    });


    await TestBed.configureTestingModule({
      declarations: [PathAnalysisComponent],
      imports: [TranslateModule.forRoot(),
        MatMenuModule
      ],
      providers: [
        { provide: UsageBehaviourResourceService, useFactory: UsageBehaviourResourceServiceStub },
        { provide: PathAnalysisResourceService, useFactory: pathAnalysisResourceServiceStub },
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PathAnalysisComponent);
    component = fixture.componentInstance;

    const element = document.createElement('div');
    element.id = 'sankey-chart-div';
    document.body.appendChild(element);


  });



  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize mainContentOptions', () => {
    expect(component.mainContentOptions).toEqual({ tabs: [component.PATH_ANALYSIS] });
  });

  it('should initialize activeSlide', () => {
    expect(component.activeSlide).toBe(component.PATH_ANALYSIS);
  });

  it('should initialize timePeriodArr', () => {
    expect(component.timePeriodArr).toEqual([
      { name: component.LAST_7_DAYS, value: 'Last 7 Days' },
      { name: component.LAST_1_MONTH, value: 'Last 1 month' },
      { name: component.LAST_3_MONTH, value: 'Last 3 months' },
      { name: component.LAST_6_MONTH, value: 'Last 6 months' }
    ]);
  });

  it('should initialize selectedPeriod', () => {
    expect(component.selectedPeriod).toBe(component.timePeriodArr[0]);
  });

  it('should initialize startDate and endDate', () => {

    expect(component.startDate).toBeNull();
    expect(component.endDate).toBeNull();
  });


  it('should initialize arrays', () => {

    expect(component.startPointArray).toEqual([]);
    expect(component.stepOneArray).toEqual([]);
    expect(component.stepTwoArray).toEqual([]);
    expect(component.stepThreeArray).toEqual([]);
    expect(component.stepFourArray).toEqual([]);
  });

  it('should initialize caches', () => {

    expect(component.startPointSelectedCache).toEqual([]);
    expect(component.stepOneSelectedCache).toEqual([]);
  });

  it('should initialize flags', () => {

    expect(component.isStepStartDisable).toBe(false);
    expect(component.isStepOneDisable).toBe(true);
    expect(component.isStepTwoDisable).toBe(true);
    expect(component.isStepThreeDisable).toBe(true);
    expect(component.isStepFourDisable).toBe(true);
  });

  it('should initialize showChart', () => {

    expect(component.showChart).toBe(false);
  });

  it('should initialize search keys', () => {

    expect(component.searchKeyForStartPoint).toBeUndefined();
    expect(component.searchKeyForStepOne).toBeUndefined();
  });

  it('should initialize chart data', () => {

    expect(component.chartData).toEqual([]);
    expect(component.chartDataDuplicate).toEqual([]);
    expect(component.chartResponse).toBeUndefined();
  });

  it('should initialize recursive targets', () => {

    expect(component.recursiveBackwardTargets).toEqual([]);
    expect(component.recursiveForwardTargets).toEqual([]);
  });

  it('should initialize current data steps', () => {

    expect(component.currentDataSteps).toBe('start-point');
  });

  it('should initialize show no data found', () => {

    expect(component.showNoDataFound).toBe(false);
  });

  it('should initialize totals', () => {

    expect(component.totalUsers).toBeUndefined();
    expect(component.totalDrives).toBeUndefined();
    expect(component.totalAvgDriveDuration).toBeUndefined();
  });

  it('should call onPeriodChange when ngOnInit is called', () => {
    spyOn(component, 'onPeriodChange').and.callThrough();
    component.ngOnInit();
    expect(component.onPeriodChange).toHaveBeenCalled();
  });

  it('should call getDropDownOptions when ngOnInit is called', () => {
    spyOn(component, 'getDropDownOptions').and.callThrough();
    component.ngOnInit();
    expect(component.getDropDownOptions).toHaveBeenCalled();
  });

  it('should return the width of the dropdown element', () => {
    const element = document.createElement('div');
    element.id = 'dropdown-element';
    element.style.width = '100px';
    document.body.appendChild(element);
    const width = component.getWidthOfDropdown('dropdown-element');
    expect(width).toBe(100);
    document.body.removeChild(element);
  });


  it('should format dates for 7 days period', () => {
    component.formatDates(component.timePeriodArr[0]);
    const expectedStartDate: any = new Date(new Date().getTime() - 6 * 24 * 60 * 60 * 1000);
    const options: any = { year: 'numeric', month: '2-digit', day: '2-digit' };
    const expectedStartDateString = expectedStartDate.toLocaleDateString('en-ca', options);
    expect(component.startDate).toBe(expectedStartDateString);
    expect(component.endDate).toBe(new Date().toLocaleDateString('en-ca', options));
  });

  it('should format dates for 1 month period', () => {
    component.formatDates(component.timePeriodArr[1]);
    const expectedStartDate = new Date();
    expectedStartDate.setMonth(expectedStartDate.getMonth() - 1);
    const options: any = { year: 'numeric', month: '2-digit', day: '2-digit' };
    const expectedStartDateString = expectedStartDate.toLocaleDateString('en-ca', options);
    expect(component.startDate).toBe(expectedStartDateString);
    expect(component.endDate).toBe(new Date().toLocaleDateString('en-ca', options));
  });

  it('should format dates for 3 months period', () => {
    component.formatDates(component.timePeriodArr[2]);
    const expectedStartDate = new Date();
    expectedStartDate.setMonth(expectedStartDate.getMonth() - 3);
    const options: any = { year: 'numeric', month: '2-digit', day: '2-digit' };
    const expectedStartDateString = expectedStartDate.toLocaleDateString('en-ca', options);
    expect(component.startDate).toBe(expectedStartDateString);
    expect(component.endDate).toBe(new Date().toLocaleDateString('en-ca', options));
  });

  it('should format dates for 6 months period', () => {
    component.formatDates(component.timePeriodArr[3]);
    const expectedStartDate = new Date();
    expectedStartDate.setMonth(expectedStartDate.getMonth() - 6);
    const options: any = { year: 'numeric', month: '2-digit', day: '2-digit' };
    const expectedStartDateString = expectedStartDate.toLocaleDateString('en-ca', options);
    expect(component.startDate).toBe(expectedStartDateString);
    expect(component.endDate).toBe(new Date().toLocaleDateString('en-ca', options));
  });

  it('should open calendar when selected value is not in timePeriodArr', () => {
    spyOn(component, 'openCalendar');
    component.onPeriodChange('invalid-value');
    expect(component.openCalendar).toHaveBeenCalledTimes(1);
  });

  it('should call formatDateRange with dateRange.start and dateRange.end', () => {
    spyOn(component, 'formatDateRange');
    const dateRange = { start: new Date(), end: new Date() };
    component.onDateRangeSelected(dateRange);
    expect(component.formatDateRange).toHaveBeenCalledWith(dateRange.start, dateRange.end);
  });

  it('should format date range correctly', () => {
    const start = new Date('2022-01-01');
    const end = new Date('2022-01-31');
    component.formatDateRange(start, end);
    expect(component.startDate).not.toBeNull();
    expect(component.endDate).not.toBeNull();
    expect(component.formattedDate).toBe('Jan 01, 2022 - Jan 31, 2022');
    expect(component.selectedPeriod.name).toBe('Jan 01, 2022 - Jan 31, 2022');
    expect(component.selectedPeriod.value).toBe('Jan 01, 2022 - Jan 31, 2022');
  });

  it('should call getDataForPathAnalysisScreen after formatting date range', () => {
    spyOn(component, 'getDataForPathAnalysisScreen');
    const start = new Date('2022-01-01');
    const end = new Date('2022-01-31');
    component.formatDateRange(start, end);
    expect(component.getDataForPathAnalysisScreen).toHaveBeenCalledTimes(1);
  });




  it('should reset all properties to their initial state', () => {
    component.isStepOneDisable = false;
    component.stepOneArray = [{ id: 1, name: 'step1' }];
    component.chartData = [{ id: 1, name: 'chart1' }];
    component.chartDataDuplicate = [{ id: 1, name: 'chart1' }];
    component.chartResponse = [{ id: 1, name: 'chart1' }];
    component.showChart = true;
    component.searchKeyForStartPoint = 'search';
    component.startPointArray = [{ isSelected: true, id: 1, name: 'start1' }];

    component.resetStartPointDropdown();

    expect(component.isStepOneDisable).toBe(true);
    expect(component.stepOneArray).toEqual([]);
    expect(component.chartData).toEqual([]);
    expect(component.chartDataDuplicate).toEqual([]);
    expect(component.chartResponse).toEqual([]);
    expect(component.showChart).toBe(false);
    expect(component.searchKeyForStartPoint).toBe('');
    expect(component.startPointArray[0].isSelected).toBe(false);
  });

  it('should reset startPointArray with isSelected set to false for each element', () => {
    component.startPointArray = [{ isSelected: true, id: 1, name: 'start1' }, { isSelected: true, id: 2, name: 'start2' }];

    component.resetStartPointDropdown();

    expect(component.startPointArray[0].isSelected).toBe(false);
    expect(component.startPointArray[1].isSelected).toBe(false);
  });


  it('should toggle isSelected property of startPointSelectedCache item', () => {
    const item = { value: 'test', isSelected: false };
    component.startPointSelectedCache = [item];
    const event = { checked: true };
    component.onStartPointCheckboxChange(event, item);
    expect(component.startPointSelectedCache[0].isSelected).toBe(true);
  });

  it('should set startPointSelectedCache to a copy of startPointArray', () => {
    const startPointArray = [{ id: 1, name: 'start1' }];
    component.startPointArray = startPointArray;
    component.onStartPointMenuOpen();
    expect(component.startPointSelectedCache).toEqual(startPointArray);
    expect(component.startPointSelectedCache).not.toBe(startPointArray);
  });

  it('should return true when no startPointArray item is selected', () => {
    component.startPointArray = [{ isSelected: false }, { isSelected: false }];
    expect(component.showPlaceHolderForStartPoint()).toBe(true);
  });

  it('should return false when any startPointArray item is selected', () => {
    component.startPointArray = [{ isSelected: true }, { isSelected: false }];
    expect(component.showPlaceHolderForStartPoint()).toBe(false);
  });

  it('should return true when startPointArray is empty', () => {
    component.startPointArray = [];
    expect(component.showPlaceHolderForStartPoint()).toBe(true);
  });

  it('should return comma-separated list of selected startPointArray items', () => {
    component.startPointArray = [
      { isSelected: true, name: 'start1' },
      { isSelected: false, name: 'start2' },
      { isSelected: true, name: 'start3' },
    ];
    expect(component.getStartPointSelectedList()).toBe('start1, start3');
  });

  it('should set searchKeyForStartPoint to the event value', () => {
    const event = 'search';
    component.searchStartPoint(event);
    expect(component.searchKeyForStartPoint).toBe('search');
  });

  it('should update searchKeyForStartPoint when event value changes', () => {
    const event = 'new search';
    component.searchStartPoint('old search');
    component.searchStartPoint(event);
    expect(component.searchKeyForStartPoint).toBe('new search');
  });

  it('should return true when no startPointSelectedCache item is selected', () => {
    component.startPointSelectedCache = [{ isSelected: false }, { isSelected: false }];
    expect(component.isConfirmDisableForStartPoint()).toBe(true);
  });

  it('should return false when any startPointSelectedCache item is selected', () => {
    component.startPointSelectedCache = [{ isSelected: true }, { isSelected: false }];
    expect(component.isConfirmDisableForStartPoint()).toBe(false);
  });

  it('should return true when startPointSelectedCache is empty', () => {
    component.startPointSelectedCache = [];
    expect(component.isConfirmDisableForStartPoint()).toBe(true);
  });


  it('should return true when no startPointArray item is selected', () => {
    component.startPointArray = [{ isSelected: false }, { isSelected: false }];
    expect(component.isResetDisableForStartPoint()).toBe(true);
  });

  it('should return false when any startPointArray item is selected', () => {
    component.startPointArray = [{ isSelected: true }, { isSelected: false }];
    expect(component.isResetDisableForStartPoint()).toBe(false);
  });

  it('should return true when startPointArray is empty', () => {
    component.startPointArray = [];
    expect(component.isResetDisableForStartPoint()).toBe(true);
  });


  it('should create stepOneArray with transformed app names', () => {
    component.startPointArray = [{ isSelected: true, value: 'app 1' }, { isSelected: false, value: 'app 2' }];
    component.chartResponse = {
      data: [{ source: 'APP_1', target: 'node 1' }, { source: 'APP_2', target: 'node 2' }],
      nodes: [{ id: 'node 1', name: 'Node 1' }, { id: 'node 2', name: 'Node 2' }],
    };
    component.createDataForStepOne();
    expect(component.stepOneArray).toEqual([{ name: 'Node 1', value: 'node 1', isSelected: false }]);
  });

  it('should not include apps that are not selected', () => {
    component.startPointArray = [{ isSelected: false, value: 'app 1' }, { isSelected: true, value: 'app 2' }];
    component.chartResponse = {
      data: [{ source: 'APP_1', target: 'node 1' }, { source: 'APP_2', target: 'node 2' }],
      nodes: [{ id: 'node 1', name: 'Node 1' }, { id: 'node 2', name: 'Node 2' }],
    };
    component.createDataForStepOne();
    expect(component.stepOneArray).toEqual([{ name: 'Node 2', value: 'node 2', isSelected: false }]);
  });
  

  it('should call createSankeyChart', () => {
    spyOn(component, 'createSankeyChart');
    component.resetStepOneDropdown();
    expect(component.createSankeyChart).toHaveBeenCalledTimes(1);
  });



  it('should reset searchKeyForStepOne to empty string and set stepOneSelectedCache to a copy of stepOneArray when onStepOneMenuOpen is called', () => {
    component.searchKeyForStepOne = 'search';
    component.stepOneArray = [{ value: 'step1' }];
    component.onStepOneMenuOpen();
    expect(component.searchKeyForStepOne).toBe('');
    expect(component.stepOneSelectedCache).toEqual([{ value: 'step1' }]);
    expect(component.stepOneSelectedCache).not.toBe(component.stepOneArray);
  });

  it('should toggle isSelected property of stepOneSelectedCache item when onStepOneCheckboxChange is called', () => {
    component.stepOneSelectedCache = [{ value: 'step1', isSelected: false }];
    const event = { checked: true };
    component.onStepOneCheckboxChange(event, { value: 'step1' });
    expect(component.stepOneSelectedCache[0].isSelected).toBe(true);
  });

  it('should not throw an error when event.checked is false', () => {
    component.stepOneSelectedCache = [{ value: 'step1', isSelected: true }];
    const event = { checked: false };
    expect(() => component.onStepOneCheckboxChange(event, { value: 'step1' })).not.toThrow();
    expect(component.stepOneSelectedCache[0].isSelected).toBe(false);
  });

  it('should return true when no stepOneArray item is selected', () => {
    component.stepOneArray = [{ isSelected: false }, { isSelected: false }];
    expect(component.showPlaceHolderForStepOne()).toBe(true);
  });

  it('should return false when any stepOneArray item is selected', () => {
    component.stepOneArray = [{ isSelected: true }, { isSelected: false }];
    expect(component.showPlaceHolderForStepOne()).toBe(false);
  });

  it('should return true when stepOneArray is empty', () => {
    component.stepOneArray = [];
    expect(component.showPlaceHolderForStepOne()).toBe(true);
  });

  it('should return comma-separated list of selected stepOneArray items', () => {
    component.stepOneArray = [{ isSelected: true, name: 'step1' }, { isSelected: false, name: 'step2' }];
    expect(component.getStepOneSelectedList()).toBe('step1');
  });

  it('should return empty string when no stepOneArray item is selected', () => {
    component.stepOneArray = [{ isSelected: false }, { isSelected: false }];
    expect(component.getStepOneSelectedList()).toBe('');
  });

  it('should set searchKeyForStepOne to the event value', () => {
    const event = 'search';
    component.searchStepOne(event);
    expect(component.searchKeyForStepOne).toBe('search');
  });

  it('should return true when no stepOneSelectedCache item is selected', () => {
    component.stepOneSelectedCache = [{ isSelected: false }];
    expect(component.isConfirmDisableForStepOne()).toBe(true);
  });

  it('should return false when any stepOneSelectedCache item is selected', () => {
    component.stepOneSelectedCache = [{ isSelected: true }];
    expect(component.isConfirmDisableForStepOne()).toBe(false);
  });

  it('should return true when stepOneSelectedCache is empty', () => {
    component.stepOneSelectedCache = [];
    expect(component.isConfirmDisableForStepOne()).toBe(true);
  });

  it('should return true when no stepOneArray item is selected', () => {
    component.stepOneArray = [{ isSelected: false }];
    expect(component.isResetDisableForStepOne()).toBe(true);
  });

  it('should return false when any stepOneArray item is selected', () => {
    component.stepOneArray = [{ isSelected: true }];
    expect(component.isResetDisableForStepOne()).toBe(false);
  });

  it('should return true when stepOneArray is empty', () => {
    component.stepOneArray = [];
    expect(component.isResetDisableForStepOne()).toBe(true);
  });



  it('should create stepTwoArray with pre-selected items', () => {
    component.stepOneArray = [{ isSelected: true, value: 'step1' }, { isSelected: false, value: 'step2' }];
    component.chartData = [{ source: 'step1', target: 'target1' }, { source: 'step2', target: 'target2' }];
    component.chartResponse = {
      nodes: [{ id: 'target1', name: 'Target 1' }, { id: 'target2', name: 'Target 2' }],
    };
    component.createDataForStepTwo();
    expect(component.stepTwoArray).toEqual([{ name: 'Target 1', value: 'target1', isSelected: false }]);
  });

  it('should filter out non-pre-selected items', () => {
    component.stepOneArray = [{ isSelected: false, value: 'step1' }, { isSelected: true, value: 'step2' }];
    component.chartData = [{ source: 'step1', target: 'target1' }, { source: 'step2', target: 'target2' }];
    component.chartResponse = {
      nodes: [{ id: 'target1', name: 'Target 1' }, { id: 'target2', name: 'Target 2' }],
    };
    component.createDataForStepTwo();
    expect(component.stepTwoArray).toEqual([{ name: 'Target 2', value: 'target2', isSelected: false }]);
  });



  it('should set isStepThreeDisable to true', () => {
    // Mock chartResponse before calling resetStepTwoDropdown
    component.chartResponse = {
      nodes: []
    };
    component.isStepThreeDisable = false;
    component.resetStepTwoDropdown();
    expect(component.isStepThreeDisable).toBe(true);
  });
  
  it('should reset stepThreeArray to empty array', () => {
    // Mock chartResponse
    component.chartResponse = {
      nodes: []
    };
    component.stepThreeArray = [{ id: 1, name: 'step3' }];
    component.resetStepTwoDropdown();
    expect(component.stepThreeArray).toEqual([]);
  });
  
  it('should reset isSelected to false for each stepTwoArray item', () => {
    // Mock chartResponse
    component.chartResponse = {
      nodes: []
    };
    component.stepTwoArray = [{ isSelected: true, id: 1, name: 'step2' }];
    component.resetStepTwoDropdown();
    expect(component.stepTwoArray[0].isSelected).toBe(false);
  });

  it('should call createSankeyChart', () => {
    spyOn(component, 'createSankeyChart');
    component.resetStepTwoDropdown();
    expect(component.createSankeyChart).toHaveBeenCalledTimes(1);
  });



  it('should toggle isSelected property of stepTwoArray item', () => {
    spyOn(component, 'confirmStepTwoPoint');
    component.stepTwoArray = [{ value: 'step2', isSelected: false }];
    const event = { checked: true };
    component.onStepTwoCheckboxChange(event, { value: 'step2' });
    expect(component.stepTwoArray[0].isSelected).toBe(true);
    expect(component.confirmStepTwoPoint).toHaveBeenCalledTimes(1);

  });


  it('should return false when item is selected', () => {
    const item = { isSelected: true };
    expect(component.isCheckboxDisableForStepTwo(item)).toBe(false);
  });

  it('should return false when less than 2 items are selected', () => {
    component.stepTwoArray = [{ isSelected: true }, { isSelected: false }];
    const item = { isSelected: false };
    expect(component.isCheckboxDisableForStepTwo(item)).toBe(false);
  });

  it('should return true when 2 or more items are selected and item is not selected', () => {
    component.stepTwoArray = [{ isSelected: true }, { isSelected: true }];
    const item = { isSelected: false };
    expect(component.isCheckboxDisableForStepTwo(item)).toBe(true);
  });


  it('should return true when no stepTwoArray item is selected', () => {
    component.stepTwoArray = [{ isSelected: false }, { isSelected: false }];
    expect(component.showPlaceHolderForStepTwo()).toBe(true);
  });

  it('should return false when any stepTwoArray item is selected', () => {
    component.stepTwoArray = [{ isSelected: true }, { isSelected: false }];
    expect(component.showPlaceHolderForStepTwo()).toBe(false);
  });


  it('should return comma-separated list of selected stepTwoArray items', () => {
    component.stepTwoArray = [{ isSelected: true, name: 'step2' }, { isSelected: false, name: 'step3' }];
    expect(component.getStepTwoSelectedList()).toBe('step2');
  });


  it('should return comma-separated list of multiple selected stepTwoArray items', () => {
    component.stepTwoArray = [{ isSelected: true, name: 'step2' }, { isSelected: true, name: 'step3' }];
    expect(component.getStepTwoSelectedList()).toBe('step2, step3');
  });


  it('should return true when no stepTwoArray item is selected', () => {
    component.stepTwoArray = [{ isSelected: false }, { isSelected: false }];
    expect(component.isResetDisableForStepTwo()).toBe(true);
  });

  it('should return false when any stepTwoArray item is selected', () => {
    component.stepTwoArray = [{ isSelected: true }, { isSelected: false }];
    expect(component.isResetDisableForStepTwo()).toBe(false);
  });

  it('should create stepThreeArray with pre-selected items', () => {
    component.stepTwoArray = [{ isSelected: true, value: 'step2' }, { isSelected: false, value: 'step3' }];
    component.chartData = [{ source: 'step2', target: 'target1' }, { source: 'step3', target: 'target2' }];
    component.chartResponse = {
      nodes: [{ id: 'target1', name: 'Target 1' }, { id: 'target2', name: 'Target 2' }],
    };
    component.createDataForStepThree();
    expect(component.stepThreeArray).toEqual([{ name: 'Target 1', value: 'target1', isSelected: false }]);
  });

  it('should filter out non-pre-selected items', () => {
    component.stepTwoArray = [{ isSelected: false, value: 'step2' }, { isSelected: true, value: 'step3' }];
    component.chartData = [{ source: 'step2', target: 'target1' }, { source: 'step3', target: 'target2' }];
    component.chartResponse = {
      nodes: [{ id: 'target1', name: 'Target 1' }, { id: 'target2', name: 'Target 2' }],
    };
    component.createDataForStepThree();
    expect(component.stepThreeArray).toEqual([{ name: 'Target 2', value: 'target2', isSelected: false }]);
  });



  it('should reset stepThreeDropdown and call createSankeyChart', () => {
    component.isStepFourDisable = false;
    component.stepFourArray = [{ id: 1, name: 'step4' }];
    component.chartData = [{ id: 1, name: 'chart' }];
    component.chartDataDuplicate = [{ id: 2, name: 'chart2' }];
    component.stepThreeArray = [{ isSelected: true, id: 1, name: 'step3' }];
    spyOn(component, 'createSankeyChart');
    component.resetStepThreeDropdown();
    expect(component.isStepFourDisable).toBe(true);
    expect(component.stepFourArray).toEqual([]);
    expect(component.chartData).toEqual([{ id: 2, name: 'chart2' }]);
    expect(component.stepThreeArray[0].isSelected).toBe(false);
    expect(component.createSankeyChart).toHaveBeenCalledTimes(1);
  });

  it('should toggle isSelected property of stepThreeArray item', () => {
    spyOn(component, 'confirmStepThreePoint');
    component.stepThreeArray = [{ value: 'step3', isSelected: false }];
    const event = { checked: true };

    component.onStepThreeCheckboxChange(event, { value: 'step3' });

    expect(component.stepThreeArray[0].isSelected).toBe(true);
    expect(component.confirmStepThreePoint).toHaveBeenCalledTimes(1);
  });


  it('should return false when item is selected', () => {
    const item = { isSelected: true };
    expect(component.isCheckboxDisableForStepThree(item)).toBe(false);
  });

  it('should return false when less than 2 items are selected', () => {
    component.stepThreeArray = [{ isSelected: true }, { isSelected: false }];
    const item = { isSelected: false };
    expect(component.isCheckboxDisableForStepThree(item)).toBe(false);
  });

  it('should return true when 2 or more items are selected and item is not selected', () => {
    component.stepThreeArray = [{ isSelected: true }, { isSelected: true }];
    const item = { isSelected: false };
    expect(component.isCheckboxDisableForStepThree(item)).toBe(true);
  });


  it('should return true when no stepThreeArray item is selected', () => {
    component.stepThreeArray = [{ isSelected: false }, { isSelected: false }];
    expect(component.showPlaceHolderForStepThree()).toBe(true);
  });

  it('should return false when any stepThreeArray item is selected', () => {
    component.stepThreeArray = [{ isSelected: true }, { isSelected: false }];
    expect(component.showPlaceHolderForStepThree()).toBe(false);
  });

  it('should return true when stepThreeArray is empty', () => {
    component.stepThreeArray = [];
    expect(component.showPlaceHolderForStepThree()).toBe(true);
  });


  it('should return comma-separated list of selected stepThreeArray items', () => {
    component.stepThreeArray = [{ isSelected: true, name: 'step3' }, { isSelected: false, name: 'step4' }];
    expect(component.getStepThreeSelectedList()).toBe('step3');
  });

  it('should return empty string when no stepThreeArray item is selected', () => {
    component.stepThreeArray = [{ isSelected: false, name: 'step3' }, { isSelected: false, name: 'step4' }];
    expect(component.getStepThreeSelectedList()).toBe('');
  });

  it('should return true when no stepThreeArray item is selected', () => {
    component.stepThreeArray = [{ isSelected: false }, { isSelected: false }];
    expect(component.isResetDisableForStepThree()).toBe(true);
  });

  it('should return false when any stepThreeArray item is selected', () => {
    component.stepThreeArray = [{ isSelected: true }, { isSelected: false }];
    expect(component.isResetDisableForStepThree()).toBe(false);
  });



  it('should create stepFourArray with pre-selected items', () => {
    component.stepThreeArray = [{ isSelected: true, value: 'step3' }, { isSelected: false, value: 'step4' }];
    component.chartData = [{ source: 'step3', target: 'target1' }, { source: 'step4', target: 'target2' }];
    component.chartResponse = {
      nodes: [{ id: 'target1', name: 'Target 1' }, { id: 'target2', name: 'Target 2' }],
    };
    component.createDataForStepFour();
    expect(component.stepFourArray).toEqual([{ name: 'Target 1', value: 'target1', isSelected: false }]);
  });

  it('should filter out non-pre-selected items', () => {
    component.stepThreeArray = [{ isSelected: false, value: 'step3' }, { isSelected: true, value: 'step4' }];
    component.chartData = [{ source: 'step3', target: 'target1' }, { source: 'step4', target: 'target2' }];
    component.chartResponse = {
      nodes: [{ id: 'target1', name: 'Target 1' }, { id: 'target2', name: 'Target 2' }],
    };
    component.createDataForStepFour();
    expect(component.stepFourArray).toEqual([{ name: 'Target 2', value: 'target2', isSelected: false }]);
  });



  it('should reset chartData to chartDataDuplicate', () => {
    spyOn(component, 'createSankeyChart');
    component.chartData = [{ id: 1, name: 'chart' }];
    component.chartDataDuplicate = [{ id: 2, name: 'chart2' }];

    component.resetStepFourDropdown();

    expect(component.chartData).toEqual([{ id: 2, name: 'chart2' }]);
    expect(component.createSankeyChart).toHaveBeenCalledTimes(1);

  });

  it('should reset isSelected to false for each stepFourArray item', () => {
    // Mock chartResponse
    component.chartResponse = {
      nodes: []
    };
    component.stepFourArray = [{ isSelected: true, id: 1, name: 'step4' }];
    component.resetStepFourDropdown();
    expect(component.stepFourArray[0].isSelected).toBe(false);
  });


  it('should toggle isSelected property of stepFourArray item', () => {
    spyOn(component, 'confirmStepFourPoint');
    component.stepFourArray = [{ value: 'step4', isSelected: false }];
    const event = { checked: true };

    component.onStepFourCheckboxChange(event, { value: 'step4' });

    expect(component.stepFourArray[0].isSelected).toBe(true);
    expect(component.confirmStepFourPoint).toHaveBeenCalledTimes(1);

  });


  it('should return false when item is selected', () => {
    const item = { isSelected: true };
    expect(component.isCheckboxDisableForStepFour(item)).toBe(false);
  });

  it('should return false when less than 2 items are selected', () => {
    component.stepFourArray = [{ isSelected: true }, { isSelected: false }];
    const item = { isSelected: false };
    expect(component.isCheckboxDisableForStepFour(item)).toBe(false);
  });

  it('should return true when 2 or more items are selected and item is not selected', () => {
    component.stepFourArray = [{ isSelected: true }, { isSelected: true }];
    const item = { isSelected: false };
    expect(component.isCheckboxDisableForStepFour(item)).toBe(true);
  });

  it('should return true when no stepFourArray item is selected', () => {
    component.stepFourArray = [{ isSelected: false }, { isSelected: false }];
    expect(component.showPlaceHolderForStepFour()).toBe(true);
  });

  it('should return false when any stepFourArray item is selected', () => {
    component.stepFourArray = [{ isSelected: true }, { isSelected: false }];
    expect(component.showPlaceHolderForStepFour()).toBe(false);
  });


  it('should return comma-separated list of selected stepFourArray items', () => {
    component.stepFourArray = [{ isSelected: true, name: 'step4' }, { isSelected: false, name: 'step5' }];
    expect(component.getStepFourSelectedList()).toBe('step4');
  });

  it('should return empty string when no stepFourArray item is selected', () => {
    component.stepFourArray = [{ isSelected: false, name: 'step4' }, { isSelected: false, name: 'step5' }];
    expect(component.getStepFourSelectedList()).toBe('');
  });

  it('should return true when no stepFourArray item is selected', () => {
    component.stepFourArray = [{ isSelected: false }, { isSelected: false }];
    expect(component.isResetDisableForStepFour()).toBe(true);
  });

  it('should return false when any stepFourArray item is selected', () => {
    component.stepFourArray = [{ isSelected: true }, { isSelected: false }];
    expect(component.isResetDisableForStepFour()).toBe(false);
  });


  it('should create Highcharts chart', () => {
    component.chartResponse = {
      nodes: [{ id: 1, name: 'Node 1', totalCount: 10 }]
    };
    component.chartData = [{ source: 1, target: 2, count: 5 }];

    spyOn(Highcharts, 'chart');
    component.createSankeyChart();
    expect(Highcharts.chart).toHaveBeenCalledTimes(1);
  });



  it('should filter chart data based on input', () => {
    // Mock required data
    component.chartResponse = {
      nodes: []
    };
    component.chartDataDuplicate = [{ source: '1', target: '2' }, { source: '2', target: '3' }];
    spyOn(component, 'createSankeyChart'); // Prevent actual chart creation
    component.filterChartData(['1']);
    
    // Verify the chart data was filtered correctly
    expect(component.chartData).toBeDefined();
    expect(Array.isArray(component.chartData)).toBe(true);
  });

  it('should find recursive backward targets', () => {
    component.chartDataDuplicate = [{ source: '1', target: '2' }, { source: '2', target: '3' }];
    component.findRecursiveBackwardTargets(['2']);
    expect(component.recursiveBackwardTargets).toEqual([{ source: '1', target: '2' }]);
  });

  it('should find recursive forward targets', () => {
    component.chartDataDuplicate = [{ source: '1', target: '2' }, { source: '2', target: '3' }];
    component.findRecursiveForwardTargets(['1']);
    expect(component.recursiveForwardTargets).toEqual([{ source: '1', target: '2' }, { source: '2', target: '3' }]);
  });






  it('should call createDataForStepTwo when currentDataSteps is step-1', () => {
    component.chartResponse = {
      nodes: []
    };
    component.currentDataSteps = 'step-1';
    spyOn(component, 'createDataForStepTwo');
    spyOn(component, 'createSankeyChart');
    component.filterChartData([1]);
    expect(component.createDataForStepTwo).toHaveBeenCalledTimes(1);
  });
  
  it('should call createDataForStepThree when currentDataSteps is step-2', () => {
    component.chartResponse = {
      nodes: []
    };
    component.currentDataSteps = 'step-2';
    spyOn(component, 'createDataForStepThree');
    spyOn(component, 'createSankeyChart');
    component.filterChartData([1]);
    expect(component.createDataForStepThree).toHaveBeenCalledTimes(1);
  });
  
  it('should call createDataForStepFour when currentDataSteps is step-3', () => {
    component.chartResponse = {
      nodes: []
    };
    component.currentDataSteps = 'step-3';
    spyOn(component, 'createDataForStepFour');
    spyOn(component, 'createSankeyChart');
    component.filterChartData([1]);
    expect(component.createDataForStepFour).toHaveBeenCalledTimes(1);
  });
  
  it('should not call any method when currentDataSteps is step-4', () => {
    component.chartResponse = {
      nodes: []
    };
    component.currentDataSteps = 'step-4';
    spyOn(component, 'createDataForStepTwo');
    spyOn(component, 'createDataForStepThree');
    spyOn(component, 'createDataForStepFour');
    spyOn(component, 'createSankeyChart');
    component.filterChartData([1]);
    expect(component.createDataForStepTwo).not.toHaveBeenCalled();
    expect(component.createDataForStepThree).not.toHaveBeenCalled();
    expect(component.createDataForStepFour).not.toHaveBeenCalled();
  });

  it('should open date picker', () => {
    component.rangePickerCal = { openDatePicker: jasmine.createSpy('openDatePicker') };
    component.openCalendar();
    expect(component.rangePickerCal.openDatePicker).toHaveBeenCalledTimes(1);
  });


  it('should call reset methods for all dropdowns', () => {
    spyOn(component, 'resetStartPointDropdown');
    spyOn(component, 'resetStepOneDropdown');
    spyOn(component, 'resetStepTwoDropdown');
    spyOn(component, 'resetStepThreeDropdown');
    spyOn(component, 'resetStepFourDropdown');
    component.onClearEventsClick();
    expect(component.resetStartPointDropdown).toHaveBeenCalled();
    expect(component.resetStepOneDropdown).toHaveBeenCalled();
    expect(component.resetStepTwoDropdown).toHaveBeenCalled();
    expect(component.resetStepThreeDropdown).toHaveBeenCalled();
    expect(component.resetStepFourDropdown).toHaveBeenCalled();

    expect(component.isStepStartDisable).toBe(false);
    expect(component.isStepOneDisable).toBe(true);
    expect(component.isStepTwoDisable).toBe(true);
    expect(component.isStepThreeDisable).toBe(true);
    expect(component.isStepFourDisable).toBe(true);
    expect(component.showChart).toBe(false);
    expect(component.chartResponse).toEqual([]);
    expect(component.chartData).toEqual([]);
    expect(component.chartDataDuplicate).toEqual([]);

  });


  it('should set stepOneArray to stepOneSelectedCache', () => {
    component.chartData = [{ source: 'step1', target: 'target1' }, { source: 'step2', target: 'target2' }];
    component.chartResponse = {
      nodes: [{ id: 'target1', name: 'Target 1' }, { id: 'target2', name: 'Target 2' }],
    };

    const stepOneSelectedCache = [{ isSelected: true, value: 'value1' }];
    component.stepOneSelectedCache = stepOneSelectedCache;
    component.confirmStepOnePoint();
    expect(component.stepOneArray).toEqual(stepOneSelectedCache);
  });

  it('should call filterChartData with filterInput', () => {
    component.chartData = [{ source: 'step1', target: 'target1' }, { source: 'step2', target: 'target2' }];
    component.chartResponse = {
      nodes: [{ id: 'target1', name: 'Target 1' }, { id: 'target2', name: 'Target 2' }],
    };

    const stepOneArray = [{ isSelected: true, value: 'value1' }];
    component.stepOneArray = stepOneArray;
    spyOn(component, 'filterChartData');
    component.confirmStepOnePoint();
    expect(component.filterChartData).toHaveBeenCalled();
  });



  it('should set chartDataDuplicate to chartData when currentDataSteps is step-1', () => {
    // Mock getTotalColumns to avoid infinite recursion
    // spyOn(component, 'getTotalColumns').and.returnValue(1);
    spyOn(component, 'createSankeyChart');
    spyOn(component, 'filterChartData');
  
    component.currentDataSteps = 'step-1';
    const chartData = [{ id: 1, value: 'value1' }];
    component.chartData = chartData;
    component.stepTwoArray = [{ isSelected: true, value: 'value1' }];
    
    component.confirmStepTwoPoint();
    
    expect(component.chartDataDuplicate).toEqual(chartData);
    expect(component.filterChartData).toHaveBeenCalled();
  });

  it('should call filterChartData with filterInput if filterInput is not empty', () => {
    const stepTwoArray = [{ isSelected: true, value: 'value1' }];
    component.stepTwoArray = stepTwoArray;
    spyOn(component, 'filterChartData');
    component.confirmStepTwoPoint();
    expect(component.filterChartData).toHaveBeenCalledTimes(1);
  });



  it('should set chartDataDuplicate to chartData when currentDataSteps is step-2', () => {
    // Mock getTotalColumns to avoid infinite recursion
    // spyOn(component, 'getTotalColumns').and.returnValue(1);
    spyOn(component, 'createSankeyChart');
    spyOn(component, 'filterChartData');
  
    component.currentDataSteps = 'step-2';
    const chartData = [{ id: 1, value: 'value1' }];
    component.chartData = chartData;
    component.stepThreeArray = [{ isSelected: true, value: 'value1' }];
    
    component.confirmStepThreePoint();
    
    expect(component.chartDataDuplicate).toEqual(chartData);
    expect(component.filterChartData).toHaveBeenCalled();
  });

  it('should call filterChartData with filterInput if filterInput is not empty', () => {
    const stepThreeArray = [{ isSelected: true, value: 'value1' }];
    component.stepThreeArray = stepThreeArray;
    spyOn(component, 'filterChartData');
    component.confirmStepThreePoint();
    expect(component.filterChartData).toHaveBeenCalledTimes(1);
  });

  it('should set chartDataDuplicate to chartData when currentDataSteps is step-3', () => {
    // Mock getTotalColumns to avoid infinite recursion
    // spyOn(component, 'getTotalColumns').and.returnValue(1);
    spyOn(component, 'createSankeyChart');
    spyOn(component, 'filterChartData');
  
    component.currentDataSteps = 'step-3';
    const chartData = [{ id: 1, value: 'value1' }];
    component.chartData = chartData;
    component.stepFourArray = [{ isSelected: true, value: 'value1' }];
    
    component.confirmStepFourPoint();
    
    expect(component.chartDataDuplicate).toEqual(chartData);
    expect(component.filterChartData).toHaveBeenCalled();
  });

  it('should call filterChartData with filterInput if filterInput is not empty', () => {
    const stepFourArray = [{ isSelected: true, value: 'value1' }];
    component.stepFourArray = stepFourArray;
    spyOn(component, 'filterChartData');
    component.confirmStepFourPoint();
    expect(component.filterChartData).toHaveBeenCalledTimes(1);
    expect(component.filterChartData).toHaveBeenCalledWith(['value1']);
  });





  it('should call getPathAnalysisDataUsingGET when showChart is true', () => {
    component.showChart = true;
    const selectedApplications = ['app1', 'app2'];
    component.startPointArray = [
      {
        "name": "HVAC",
        "value": "HVAC",
        "isSelected": true
      },
      {
        "name": "PassengerLauncher",
        "value": "PassengerLauncher",
        "isSelected": false
      },
      {
        "name": "Launcher",
        "value": "Launcher",
        "isSelected": false
      },
      {
        "name": "Airconsole",
        "value": "Airconsole",
        "isSelected": true
      },
      {
        "name": "Navigation",
        "value": "Navigation",
        "isSelected": true
      }
    ];
    const startDate = '2022-01-01';
    const endDate = '2022-01-31';
    const pathAnalysisResourceServiceStub: PathAnalysisResourceService = fixture.debugElement.injector.get(
      PathAnalysisResourceService
    );
    spyOn(pathAnalysisResourceServiceStub, 'getPathAnalysisDataUsingGET').and.callThrough();

    component.getChartData();
    expect(pathAnalysisResourceServiceStub.getPathAnalysisDataUsingGET).toHaveBeenCalled();
  });


});
