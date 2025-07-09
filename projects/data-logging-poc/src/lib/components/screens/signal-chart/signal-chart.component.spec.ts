import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignalChartComponent } from './signal-chart.component';
import { IntercomService, TimezoneService } from 'common-lib';
import { CommonUtilityResourceService, ConfigVehicleMonitoringResourceService } from 'api-lib';
import { NgxSpinnerService } from 'ngx-spinner';
import * as moment from 'moment';
import { chartDrawChartBox } from 'highcharts';
import { of, throwError } from 'rxjs';

enum TIMEFRAME  {
  MIN5 =  'MIN_5',
  MIN1 = 'MIN_1',
  HOUR1 = 'HOUR_1',
  HOURS3 = 'HOURS_3',
  HOURS24 = 'HOURS_24',
  RAW = 'RAW',
  LIVE = "LIVE"
};

describe('SignalChartComponent', () => {
  let component: SignalChartComponent;
  let fixture: ComponentFixture<SignalChartComponent>;
  const mockIntercomService = jasmine.createSpyObj('IntercomService', ['someMethod']);
  const mockTimezoneService = jasmine.createSpyObj('TimezoneService', ['someMethod']);
  const mockSpinnerService = jasmine.createSpyObj('NgxSpinnerService', ['someMethod']);
  const mockConfigVehicleMonitoringResourceService = jasmine.createSpyObj('ConfigVehicleMonitoringResourceService', ['someMethod']);
  const mockCommonUtilityResourceService = jasmine.createSpyObj('CommonUtilityResourceService',["getAggregatedSignalValuesFromDataBricksUsingPOST"])
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SignalChartComponent ],
      providers: [
        { provide: IntercomService, useValue: mockIntercomService },
        { provide: TimezoneService, useValue: mockTimezoneService },
        { provide: NgxSpinnerService, useValue: mockSpinnerService },
        { provide: ConfigVehicleMonitoringResourceService, useValue: mockConfigVehicleMonitoringResourceService },
        { provide: CommonUtilityResourceService, useValue: mockCommonUtilityResourceService }
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SignalChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should initialize chart names and spinner name correctly', () => {
    component.ngOnInit();

    expect(component.chartName).toBe('signal-chart-example');
    expect(component.liveChartName).toBe('signal-live-chart-example');
    expect(component.chartSpinnerName).toBe('loader-example');
  });

  it('should set selectedSignal to selectedRowSignal', () => {
    component.ngOnInit();
    expect(component.selectedSignal).toBe(component.selectedRowSignal);
  });

  it('should call afterSelectingDuration after 300ms', (done) => {
    component.ngOnInit();

    setTimeout(() => {
      expect(mockIntercomService).toHaveBeenCalledWith({ key: 'Today', value: 'HOURS_3' });
      done();
    }, 350); // wait slightly more than 300ms to ensure the timeout has passed
  });

  it('should not call afterSelectingDuration if selectedSignal is null or undefined', () => {
    component.selectedRowSignal = null; // or undefined
    spyOn(component, 'afterSelectingDuration').and.callThrough();

    component.ngOnInit();

    expect(component.afterSelectingDuration).not.toHaveBeenCalled();
  });
  it('should call afterSelectingDuration after 300ms', (done) => {
    // Act
    component.ngOnInit();

    // Assert
    setTimeout(() => {
      expect(mockIntercomService).toHaveBeenCalledWith({ key: 'Today', value: 'HOURS_3' });
      done(); // Indicate that the async test is complete
    }, 350); // Wait slightly longer than 300ms to ensure the timeout has passed
  });
  it('should not call afterSelectingDuration if selectedSignal is null or undefined', () => {
    // Arrange
    component.selectedRowSignal = null; // or undefined
    spyOn(component, 'afterSelectingDuration').and.callThrough();

    // Act
    component.ngOnInit();

    // Assert
    expect(component.afterSelectingDuration).not.toHaveBeenCalled();
  });
  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should toggle fromChartCal and set toChartCal to false', () => {
    // Arrange
    component.fromChartCal = false;
    component.toChartCal = true;

    // Act
    component.showChartFilterFromCal();

    // Assert
    expect(component.fromChartCal).toBe(true);
    expect(component.toChartCal).toBe(false);
  });

  it('should toggle fromChartCal when called multiple times', () => {
    // Arrange
    component.fromChartCal = false;
    component.toChartCal = false;

    // Act & Assert
    component.showChartFilterFromCal();
    expect(component.fromChartCal).toBe(true);
    expect(component.toChartCal).toBe(false);

    component.showChartFilterFromCal();
    expect(component.fromChartCal).toBe(false);
    expect(component.toChartCal).toBe(false);
  });
  it('should set fromChartCal to false and show toaster if chartFilterFromDate is not set', () => {
    // Arrange
    component.chartFilterFromDate = null;
    component.fromChartCal = true;
    component.toChartCal = true;

    // Act
    component.showChartFilterToCal();

    // Assert
    expect(component.fromChartCal).toBe(false);
    expect(component.toChartCal).toBe(false);
    expect(mockIntercomService.showToaster).toHaveBeenCalledWith('Error', 'Please select start date!', 'ERROR');
  });

  it('should toggle toChartCal and set fromChartCal to false if chartFilterFromDate is set', () => {
    // Arrange
    component.chartFilterFromDate = new Date(); // or any valid value
    component.fromChartCal = true;
    component.toChartCal = false;

    // Act
    component.showChartFilterToCal();

    // Assert
    expect(component.fromChartCal).toBe(false);
    expect(component.toChartCal).toBe(true); // Assuming it was initially false
  });

  it('should toggle toChartCal correctly when called multiple times', () => {
    // Arrange
    component.chartFilterFromDate = new Date(); // or any valid value
    component.fromChartCal = false;
    component.toChartCal = false;

    // Act
    component.showChartFilterToCal();
    expect(component.toChartCal).toBe(true);

    component.showChartFilterToCal();
    expect(component.toChartCal).toBe(false);
  });
  it('should set chartFilterFromDate and chartFilterToDate to null when chartFilterFromDateSelected is called', () => {
    // Arrange
    const date = new Date('2024-01-01');
    date.setHours(0, 0, 0, 0);
    // Act
    component.chartFilterFromDateSelected(date);

    // Assert
    expect(component.chartFilterFromDate).toEqual(date);
    expect(component.chartFilterToDate).toBeNull();
  });

  it('should set toChartMinDate to a moment instance of chartFilterFromDate', () => {
    // Arrange
    const date = new Date('2024-01-01');
    date.setHours(0, 0, 0, 0);
    // Act
    component.chartFilterFromDateSelected(date);

    // Assert
    expect(component.toChartMinDate).toEqual(moment(date));
  });

  it('should set toChartMaxDate to a date 29 days after chartFilterFromDate, or today if that date is in the future', () => {
    // Arrange
    const date = new Date('2024-01-01');
    date.setHours(0, 0, 0, 0);
    const expectedMaxDate = moment(date).add(29, 'days').isAfter(new Date()) 
      ? new Date() 
      : moment(date).add(29, 'days').toDate();

    // Act
    component.chartFilterFromDateSelected(date);

    // Assert
    expect(component.toChartMaxDate).toEqual(expectedMaxDate);
  });
  it('should set chartFilterToDate and call checkChartFilterDateRange', () => {
    // Arrange
    const date = new Date('2024-01-01');
    date.setHours(0, 0, 0, 0);

    // Act
    component.chartFilterToDateSelected(date);

    // Assert
    expect(component.chartFilterToDate).toEqual(date);
    // expect(chartDrawChartBox).toHaveBeenCalled();
  });
  it('should reset properties when clearChartFilterFromDate is called with an event', () => {
    // Arrange
    component.chartFilterFromDate = new Date('2024-01-01');
    component.chartFilterToDate = new Date('2024-01-31');
    component.fromChartCal = true;
    component.toChartCal = true;
var mockEvent:any;
    // Act
    component.clearChartFilterFromDate(mockEvent);

    // Assert
    // expect(component.mockEvent.stopPropagation).toHaveBeenCalled();
    expect(component.chartFilterFromDate).toBeNull();
    expect(component.chartFilterToDate).toBeNull();
    expect(component.fromChartCal).toBeFalsy();
    expect(component.toChartCal).toBeFalsy();
  });

  it('should reset properties when clearChartFilterFromDate is called without an event', () => {
    // Arrange
    component.chartFilterFromDate = new Date('2024-01-01');
    component.chartFilterToDate = new Date('2024-01-31');
    component.fromChartCal = true;
    component.toChartCal = true;

    // Act
    component.clearChartFilterFromDate();

    // Assert
    expect(component.chartFilterFromDate).toBeNull();
    expect(component.chartFilterToDate).toBeNull();
    expect(component.fromChartCal).toBeFalsy();
    expect(component.toChartCal).toBeFalsy();
  });
  it('should set selectedSignalChartAggregation and call signalChartApiRequest', () => {
    // Arrange
    const event = { key: 'value' };  // Mock event data

    // Act
    component.afterSelectingAggregation(event);

    // Assert
    // expect(component.selectedSignalChartAggregation).toEqual(event);
    expect(SignalChartComponent).toHaveBeenCalled();
  });
  it('should set up a subscription to timer and call latestChartDataAPICall at intervals', () => {
    // Act
    component.getLatestChartData();

    // Assert
    expect(component.latestChartDataAPICall()).toHaveBeenCalled();
  });

  afterEach(() => {
    // Clean up the subscription if necessary
    if (component.latestDataSubscription) {
      component.latestDataSubscription.unsubscribe();
    }
  });

  it('should call updateChartXaxis and signalChartApiCall with correct parameters', () => {
    const chartDateArray = [
      { startDate: '2023-01-01', endDate: '2023-01-31', timeframe: 'monthly', duration: 30 }
    ];
    component.chartDateArray = chartDateArray;
    component.selectedVin = '123ABC';
    component.selectedSignal = { signalName: 'speed' };
    component.selectedSignalChartAggregation = 'average';
    
    spyOn(component, 'updateChartXaxis').and.callThrough();
    spyOn(component, 'signalChartApiCall').and.callThrough();

    const requestJSON = {
      startDate: '2023-01-01',
      endDate: '2023-01-31',
      timeframe: 'monthly',
      vin: '123ABC',
      signalName: 'speed',
      aggregationType: 'AVERAGE'
    };

    component.previousChartShow();

    expect(component.updateChartXaxis).toHaveBeenCalled();
    expect(component.signalChartApiCall).toHaveBeenCalledWith(requestJSON);
  });

  it('should update selectedSignalChartDuration and call setValue when chartDateArray is empty', () => {
    const chartDateArray = [
      { startDate: '2023-01-01', endDate: '2023-01-31', timeframe: 'monthly', duration: 30 }
    ];
    component.chartDateArray = chartDateArray;
    component.selectedSignalChartDuration = null;
    component.elChartDuration = { setValue: jasmine.createSpy('setValue') };
    
    component.previousChartShow();
    
    // expect(component.selectedSignalChartDuration).toBe(30,30);
    expect(component.elChartDuration.setValue).toHaveBeenCalledWith(30);
  });

  it('should not update selectedSignalChartDuration or call setValue if chartDateArray is not empty', () => {
    component.chartDateArray = [
      { startDate: '2023-01-01', endDate: '2023-01-31', timeframe: 'monthly', duration: 30 }
    ];
    component.selectedSignalChartDuration = '15';
    component.elChartDuration = { setValue: jasmine.createSpy('setValue') };
    
    // Simulating that there's still data in chartDateArray
    component.previousChartShow();
    
    expect(component.selectedSignalChartDuration).toBe('15'); // No change expected
    expect(component.elChartDuration.setValue).not.toHaveBeenCalled();
  });

  it('should handle the case when chartDateArray is empty after popping', () => {
    component.chartDateArray = [];
    component.selectedSignalChartDuration = null;
    component.elChartDuration = { setValue: jasmine.createSpy('setValue') };
    
    component.previousChartShow();
    
    // No previous chart data means no setValue should be called
    expect(component.elChartDuration.setValue).not.toHaveBeenCalled();
  });
  it('should call updateChartXaxis and signalChartApiCall with correct parameters', () => {
    const chartDateArray = [
      { startDate: '2023-01-01', endDate: '2023-01-31', timeframe: 'monthly', duration: 30 }
    ];
    component.chartDateArray = chartDateArray;
    component.selectedVin = '123ABC';
    component.selectedSignal = { signalName: 'speed' };
    component.selectedSignalChartAggregation = 'average';
    
    spyOn(component, 'updateChartXaxis').and.callThrough();
    spyOn(component, 'signalChartApiCall').and.callThrough();

    const requestJSON = {
      startDate: '2023-01-01',
      endDate: '2023-01-31',
      timeframe: 'monthly',
      vin: '123ABC',
      signalName: 'speed',
      aggregationType: 'AVERAGE'
    };

    component.previousChartShow();

    expect(component.updateChartXaxis).toHaveBeenCalled();
    expect(component.signalChartApiCall).toHaveBeenCalledWith(requestJSON);
  });

  it('should update selectedSignalChartDuration and call setValue when chartDateArray is empty', () => {
    const chartDateArray = [
      { startDate: '2023-01-01', endDate: '2023-01-31', timeframe: 'monthly', duration: 30 }
    ];
    component.chartDateArray = chartDateArray;
    component.selectedSignalChartDuration = null;
    component.elChartDuration = { setValue: jasmine.createSpy('setValue') };

    component.previousChartShow();
    
    // After popping, the array should be empty
    expect(component.chartDateArray.length).toBe(0);
    expect(component.selectedSignalChartDuration).toBe('30');
    expect(component.elChartDuration.setValue).toHaveBeenCalledWith(30);
  });

  it('should not call setValue if elChartDuration is not defined', () => {
    const chartDateArray = [
      { startDate: '2023-01-01', endDate: '2023-01-31', timeframe: 'monthly', duration: 30 }
    ];
    component.chartDateArray = chartDateArray;
    component.selectedSignalChartDuration = null;
    component.elChartDuration = null; // Not defined

    component.previousChartShow();
    
    // Ensure setValue is not called
    expect(component.elChartDuration).toBeNull();
    // selectedSignalChartDuration should still be updated
    expect(component.selectedSignalChartDuration).toBe('30');
  });

  it('should not change selectedSignalChartDuration if chartDateArray is not empty', () => {
    component.chartDateArray = [
      { startDate: '2023-01-01', endDate: '2023-01-31', timeframe: 'monthly', duration: 30 },
      { startDate: '2023-02-01', endDate: '2023-02-28', timeframe: 'monthly', duration: 28 }
    ];
    component.selectedSignalChartDuration = '15';
    component.elChartDuration = { setValue: jasmine.createSpy('setValue') };
    
    // Simulating that there's still data in chartDateArray
    component.previousChartShow();
    
    expect(component.selectedSignalChartDuration).toBe('15'); // No change expected
    expect(component.elChartDuration.setValue).not.toHaveBeenCalled();
  });

  it('should handle empty chartDateArray without errors', () => {
    component.chartDateArray = [];
    component.selectedSignalChartDuration = null;
    component.elChartDuration = { setValue: jasmine.createSpy('setValue') };
    
    component.previousChartShow();
    
    // No previous chart data means no setValue should be called
    expect(component.selectedSignalChartDuration).toBeNull();
    expect(component.elChartDuration.setValue).not.toHaveBeenCalled();
  });
  it('should set chartFilterToDate to null and toChartCal to false when clearChartFilterToDate is called', () => {
    const event = new Event('click');
    component.clearChartFilterToDate(event);

    expect(component.chartFilterToDate).toBeNull();
    expect(component.toChartCal).toBeFalsy();
  });

  it('should call stopPropagation on the event object', () => {
    const event = new Event('click');
    spyOn(event, 'stopPropagation');

    component.clearChartFilterToDate(event);

    expect(event.stopPropagation).toHaveBeenCalled();
  });
  it('should update properties and call updateChartXaxis and signalChartApiRequest when duration is not "Custom"', () => {
    const event = { key: '1 month', value: 'Monthly' };
    spyOn(component, 'updateChartXaxis').and.callThrough();
    spyOn(component, 'signalChartApiRequest').and.callThrough();
    
    component.afterSelectingDuration(event);

    expect(component.selectedSignalChartDuration).toBe('1 month');
    expect(component.selectedSignalChartTimeframe).toBe('Monthly');
    expect(component.signalChartObject.minDate).toBeNull();
    expect(component.signalChartObject.maxDate).toBeNull();
    expect(component.chartDateArray).toEqual([]);
    expect(component.chartFilterFromDate).toBeNull();
    expect(component.chartFilterToDate).toBeNull();
    expect(component.updateChartXaxis).toHaveBeenCalled();
    expect(component.signalChartApiRequest).toHaveBeenCalled();
  });

  it('should call clearChartFilterFromDate when duration is "Custom"', () => {
    const event = { key: 'Custom', value: 'Custom Timeframe' };
    spyOn(component, 'clearChartFilterFromDate').and.callThrough();
    
    component.afterSelectingDuration(event);

    expect(component.selectedSignalChartDuration).toBe('Custom');
    expect(component.selectedSignalChartTimeframe).toBe('Custom Timeframe');
    expect(component.signalChartObject.minDate).toBeNull();
    expect(component.signalChartObject.maxDate).toBeNull();
    expect(component.chartDateArray).toEqual([]);
    expect(component.chartFilterFromDate).toBeNull();
    expect(component.chartFilterToDate).toBeNull();
    expect(component.clearChartFilterFromDate).toHaveBeenCalled();
  });
  it('should set tickInterval and labelFormatter for "HOURS_24"', () => {
    component.signalChartObject.tickInterval = 'TIMEFRAME';
    component.updateChartXaxis();
    expect(component.signalChartObject.tickInterval).toBe(24 * 3600 * 1000);
    expect(component.signalChartObject.labelFormatter).toBe('%d %b');
  });

  it('should set tickInterval and labelFormatter for "MIN_5"', () => {
    component.signalChartObject.tickInterval  = 'MIN_5';
    component.updateChartXaxis();
    expect(component.signalChartObject.tickInterval).toBe(300 * 1000);
    expect(component.signalChartObject.labelFormatter).toBe('%H:%M');
  });

  it('should set tickInterval and labelFormatter for "MIN_1"', () => {
    // component.selectedSignalChartTimeframe = 'MIN_1';
    component.updateChartXaxis();
    expect(component.signalChartObject.tickInterval).toBe(60 * 1000);
    expect(component.signalChartObject.labelFormatter).toBe('%H:%M');
  });

  it('should set tickInterval and labelFormatter for "RAW"', () => {
    // component.selectedSignalChartTimeframe = 'RAW';
    component.updateChartXaxis();
    expect(component.signalChartObject.tickInterval).toBe(1000);
    expect(component.signalChartObject.labelFormatter).toBe('%M:%S');
  });

  it('should set tickInterval and labelFormatter for "HOURS_3"', () => {
    // component.selectedSignalChartTimeframe = 'HOURS_3';
    component.updateChartXaxis();
    expect(component.signalChartObject.tickInterval).toBe(10800 * 1000);
    expect(component.signalChartObject.labelFormatter).toBe('%H:%M');
  });
  

  it('should set default tickInterval and labelFormatter for unknown timeframe', () => {
    // component.selectedSignalChartTimeframe = 'UNKNOWN';
    component.updateChartXaxis();
    expect(component.signalChartObject.tickInterval).toBe(3600 * 1000);
    expect(component.signalChartObject.labelFormatter).toBe('%H:%M');
  });
  it('should return the correct millisecond value for a valid Date object', () => {
    const date = new Date('2024-09-01T00:00:00Z');
    const expected = moment(date).valueOf();
    const result = component.getFormattedDateForChart(date);

    expect(result).toBe(expected);
  });

  it('should return the correct millisecond value for a valid date string', () => {
    const dateString = '2024-09-01T00:00:00Z';
    const expected = moment(dateString).valueOf();
    const result = component.getFormattedDateForChart(dateString);

    expect(result).toBe(expected);
  });

  it('should handle invalid date input by returning NaN', () => {
    const invalidDate = 'invalid-date';
    const result = component.getFormattedDateForChart(invalidDate);

    expect(result).toBeNaN();
  });

  it('should handle an empty string input by returning NaN', () => {
    const emptyString = '';
    const result = component.getFormattedDateForChart(emptyString);

    expect(result).toBeNaN();
  });

  it('should handle a Date object with invalid date value by returning NaN', () => {
    const invalidDateObject = new Date('invalid-date');
    const result = component.getFormattedDateForChart(invalidDateObject);

    expect(result).toBeNaN();
  });
  it('should reset chartSelectedDates, chartFilterFromDate, chartFilterToDate, selectedSignalChartTimeframe, and selectedSignalChartAggregation to their default values', () => {
    // Initial state
    component.chartSelectedDates.startDate = new Date('2024-01-01');
    component.chartSelectedDates.endDate = new Date('2024-01-02');
    component.chartFilterFromDate = new Date('2024-01-01');
    component.chartFilterToDate = new Date('2024-01-02');
    // component.selectedSignalChartTimeframe = 'Custom';
    component.selectedSignalChartAggregation = 'Sum';

    // Call the method
    component.resetAggregateChartData();

    // Assertions
    expect(component.chartSelectedDates.startDate).toBeNull();
    expect(component.chartSelectedDates.endDate).toBeNull();
    expect(component.chartFilterFromDate).toBeNull();
    expect(component.chartFilterToDate).toBeNull();
    // expect(component.selectedSignalChartTimeframe).toBe(TIMEFRAME.HOURS3);
    expect(component.selectedSignalChartAggregation).toBe('Average');
  });


  it('should call signalChartDataBricksAPI when timeframe is RAW', () => {
    spyOn(component,'signalChartDataBricksAPI');
    const requestJSON = { timeframe: TIMEFRAME.RAW };
    component.getSignalChartData(requestJSON);

    expect(component.signalChartDataBricksAPI).toHaveBeenCalledWith({
      startDate: '2024-01-01',
      endDate: '2024-01-31',
      vin: 'VIN123',
      signalName: 'Speed',
      configType: 'ConfigA'
    });
  });

  it('should call signalChartApiCall when timeframe is not RAW', () => {
    spyOn(component,'signalChartApiCall');
    const requestJSON = { timeframe: 'NON_RAW' };
    component.getSignalChartData(requestJSON);

    expect(component.signalChartApiCall).toHaveBeenCalledWith(requestJSON);
  });


  it('should call API and handle success response', () => {
    const requestJSON = { timeframe: TIMEFRAME.RAW };
    const response = { aggregatedValues: [1, 2, 3] };

    mockCommonUtilityResourceService.getAggregatedSignalValuesFromDataBricksUsingPOST.and.returnValue(of(response));

    component.signalChartDataBricksAPI(requestJSON);

    expect(component.fetchingChartData).toBeFalsy();
    expect(mockSpinnerService.show).toHaveBeenCalledWith(component.chartSpinnerName);
    expect(mockSpinnerService.hide).toHaveBeenCalledWith(component.chartSpinnerName);
    expect(component.chartJSON).toEqual(response);
    expect(component.createSignalChart).toHaveBeenCalled();
  });

  it('should call API and handle error response', () => {
    const requestJSON = { timeframe: TIMEFRAME.RAW };
    
    mockCommonUtilityResourceService.getAggregatedSignalValuesFromDataBricksUsingPOST.and.returnValue(throwError(() => new Error('API Error')));

    component.signalChartDataBricksAPI(requestJSON);

    expect(component.fetchingChartData).toBeFalsy();
    expect(mockSpinnerService.show).toHaveBeenCalledWith(component.chartSpinnerName);
    expect(mockSpinnerService.hide).toHaveBeenCalledWith(component.chartSpinnerName);
    expect(component.chartJSON).toEqual({ aggregatedValues: [] });
    expect(component.createSignalChart).toHaveBeenCalled();
  });
});
