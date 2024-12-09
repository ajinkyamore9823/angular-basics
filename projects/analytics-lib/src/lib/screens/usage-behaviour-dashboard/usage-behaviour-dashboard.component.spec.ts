import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { UsageBehaviourDashboardComponent } from './usage-behaviour-dashboard.component';
import { UsageBehaviourResourceService } from 'api-lib';
import { TranslateModule, TranslateLoader, TranslateFakeLoader } from '@ngx-translate/core';
import { HttpClientModule, HttpResponse } from '@angular/common/http';
import { MatMenuModule } from '@angular/material/menu';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { of } from 'rxjs';
import Highcharts from 'highcharts';

describe('UsageBehaviourDashboardComponent', () => {
  let component: UsageBehaviourDashboardComponent;
  let fixture: ComponentFixture<UsageBehaviourDashboardComponent>;

  beforeEach(async () => {
    const mockService = {
      getApplicationDropdownUsingGET: () => of({ applications: ['App1', 'App2'] }),
      timeSpentByAppsUsingGET: () => of({ 
        totalTimes: [{ application: 'App1', timeDuration: 120 }],
        averageTime: [{ application: 'App1', timeDuration: 60 }],
        interval: 'Day'
      }),
      timeSpentByAppUsingGET: () => of({
        totalTimes: [{ application: 'App1', timeDuration: 120 }],
        averageTime: [{ application: 'App1', timeDuration: 60 }],
        interval: 'Day'
      }),
      getUsersByTimeUsingGET: () => of([{
        time: '9AM',
        applicationUsage: [{ application: 'App1', userCount: 50 }]
      }]),
      getAllApplicationHighlightsUsingGET: () => of([{
        id: 1,
        name: 'App1',
        value: 100
      }]),
      getApplicationHighlightsUsingGET: () => of([{
        date: '2024-01-01',
        users: 50,
        duration: 600
      }]),
      getSummaryUsingGET: () => of({
        seriesData: [{ name: 'Users', data: [[1, 10]] }],
        drilldownData: [{ 
          id: 'jan',
          name: 'January',
          data: [{ date: '2024-01-01', value: 25 }]
        }],
        yaxisTitle: 'Users'
      }),
      userEngagementUsingGET: () => of([{
        application: 'App1',
        timeDuration: 100
      }])
    };

    await TestBed.configureTestingModule({
      declarations: [UsageBehaviourDashboardComponent],
      imports: [
        HttpClientModule,
        MatMenuModule,
        BrowserAnimationsModule,
        TranslateModule.forRoot({
          loader: { provide: TranslateLoader, useClass: TranslateFakeLoader }
        })
      ],
      providers: [
        { provide: UsageBehaviourResourceService, useValue: mockService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(UsageBehaviourDashboardComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    component.startDate = '2024-01-01';
    component.endDate = '2024-01-07';
    // fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should handle period change', () => {
    component.startDate = '2024-01-01';
    component.endDate = '2024-01-07';
    component.onPeriodChange(component.timePeriodArr[0]);
    expect(component.selectedPeriod).toBe(component.timePeriodArr[0]);
  });

  it('should update selected card', () => {
    component.startDate = '2024-01-01';
    component.endDate = '2024-01-07';
    component.selectAllCard(1);
    expect(component.selectedCard).toBe('drive');
  });

  it('should format date range', () => {
    const startDate = new Date('2024-01-01');
    const endDate = new Date('2024-01-07');
    component.formatDateRange(startDate, endDate);
    expect(component.startDate).toBe('2024-01-01');
  });

  it('should handle window resize', () => {
    spyOn(component, 'loadAllGraphs');
    component.onResized(new Event('resize'));
    expect(component.loadAllGraphs).toHaveBeenCalled();
  });
  describe('ngOnInit tests', () => {
    it('should initialize required methods on ngOnInit', () => {
      spyOn(component, 'onPeriodChange');
      spyOn(component, 'loadAppsDropdown');
      spyOn(component, 'loadAllGraphs');
      spyOn(console, 'log');
  
      component.ngOnInit();
  
      expect(console.log).toHaveBeenCalledWith('All: ' + component.ALL_APPLICATIONS);
      expect(component.onPeriodChange).toHaveBeenCalledWith(component.timePeriodArr[0]);
      expect(component.loadAppsDropdown).toHaveBeenCalled();
      expect(component.loadAllGraphs).toHaveBeenCalled();
    });
  
    it('should call methods in correct sequence', () => {
      const callSequence: string[] = [];
      
      spyOn(component, 'onPeriodChange').and.callFake(() => callSequence.push('onPeriodChange'));
      spyOn(component, 'loadAppsDropdown').and.callFake(() => callSequence.push('loadAppsDropdown'));
      spyOn(component, 'loadAllGraphs').and.callFake(() => callSequence.push('loadAllGraphs'));
  
      component.ngOnInit();
  
      expect(callSequence).toEqual(['onPeriodChange', 'loadAppsDropdown', 'loadAllGraphs']);
    });
  });
  describe('Component Methods Tests', () => {
  
    describe('onAppChange', () => {
      it('should update selectedApp and call loadAllGraphs', () => {
        spyOn(component, 'loadAllGraphs');
        const newApp = 'TestApp';
        
        component.onAppChange(newApp);
        
        expect(component.selectedApp).toBe(newApp);
        expect(component.loadAllGraphs).toHaveBeenCalled();
      });
    });
  
    describe('getWidthOfDropdown', () => {
      it('should return element width', () => {
        const mockElement = { offsetWidth: 100 };
        spyOn(document, 'getElementById').and.returnValue(mockElement as HTMLElement);
        
        const width = component.getWidthOfDropdown('testElement');
        
        expect(document.getElementById).toHaveBeenCalledWith('testElement');
        expect(width).toBe(100);
      });
    });
  });
  describe('Timeline Display Tests', () => {
    it('should format timeline display for last 7 days', () => {
      component.selectedPeriod = component.timePeriodArr[0];
      const result = component.getTimelineDisplay();
      expect(result).toMatch(/[A-Za-z]{3} \d{1,2} - [A-Za-z]{3} \d{1,2}/);
    });

    it('should format timeline display for string period', () => {
      component.selectedPeriod = { name: 'Test', value: 'Last 1 month' };
      expect(component.getTimelineDisplay()).toBe('1 month');
    });
  });

  describe('Date Formatting Tests', () => {
    it('should format dates correctly for all periods', () => {
      const periods = [1, 2, 3];
      periods.forEach(index => {
        component.formatDates(component.timePeriodArr[index]);
        expect(component.startDate).toBeDefined();
        expect(component.endDate).toBeDefined();
      });
    });
  });

  describe('UI Interaction Tests', () => {
    it('should open calendar picker', () => {
      component.rangePickerCal = { openDatePicker: jasmine.createSpy('openDatePicker') };
      component.openCalendar();
      expect(component.rangePickerCal.openDatePicker).toHaveBeenCalled();
    });

    it('should handle date range selection', () => {
      spyOn(component, 'formatDateRange');
      const dateRange = { start: new Date(), end: new Date() };
      component.onDateRangeSelected(dateRange);
      expect(component.formatDateRange).toHaveBeenCalledWith(dateRange.start, dateRange.end);
    });

    it('should return correct border styles', () => {
      component.selectedCardIndex = 1;
      expect(component.getBorderOnSelection(1)).toBe('8px solid #C1D82F');
      expect(component.getBorderOnSelection(2)).toBe('none');
    });
  });
  it('should format dates and call timeSpentByAppUsingGET', () => {
    const mockResponse = new HttpResponse({
      body: {
        totalTimes: [{ application: 'App1', timeDuration: 120 }],
        averageTime: [{ application: 'App1', timeDuration: 60 }],
        interval: 'Day'
      }
    });

    const usageService = TestBed.inject(UsageBehaviourResourceService);
    spyOn(usageService, 'timeSpentByAppUsingGET').and.returnValue(of(mockResponse));
    spyOn(component, 'totalTimeGraph');

    component.selectedApp = 'App1';
    component.setTotalTimeSpendData();

    const options2: Intl.DateTimeFormatOptions = { 
      year: 'numeric', 
      month: '2-digit', 
      day: '2-digit' 
    };

    const today = new Date();
    const weekAgo = new Date(today.getTime() - 6 * 24 * 60 * 60 * 1000);

    expect(usageService.timeSpentByAppUsingGET).toHaveBeenCalled();
    expect(component.timeData).toBeDefined();
    expect(component.totalTimeGraph).toHaveBeenCalled();
  });
  it('should test tooltip formatter', () => {
    component.usersByTime();
    const formatter = component.options.tooltip.formatter;
    
    const mockContext = {
      points: [
        { y: 10, color: '#000', point: { index: 0 }, series: { data: [1, 2, 3] } },
        { y: 20, color: '#fff', point: { index: 0 }, series: { data: [1, 2, 3] } }
      ]
    };

    const result = formatter.call(mockContext);
    expect(result).toContain('position: relative');
    expect(result).toContain('44%');
  });

  it('should handle all zero points in formatter', () => {
    component.usersByTime();
    const formatter = component.options.tooltip.formatter;
    
    const mockContext = {
      points: [
        { y: 0, color: '#000', point: { index: 0 }, series: { data: [1, 2, 3] } },
        { y: 0, color: '#fff', point: { index: 0 }, series: { data: [1, 2, 3] } }
      ]
    };

    const result = formatter.call(mockContext);
    expect(result).toBeFalsy();
  });

  it('should test tooltip positioner', () => {
    component.usersByTime();
    const positioner = component.options.tooltip.positioner;
    
    const mockContext = {
      chart: {
        plotLeft: 50,
        plotTop: 50,
        chartWidth: 500
      }
    };

    const result = positioner.call(mockContext, 100, 50, { plotX: 200, plotY: 200 });
    expect(result.x).toBeDefined();
    expect(result.y).toBeDefined();
    expect(typeof result.x).toBe('number');
    expect(typeof result.y).toBe('number');
  });

  it('should handle negative tooltipY in positioner', () => {
    component.usersByTime();
    const positioner = component.options.tooltip.positioner;
    
    const mockContext = {
      chart: {
        plotLeft: 50,
        plotTop: 10,
        chartWidth: 500
      }
    };

    const result = positioner.call(mockContext, 100, 50, { plotX: 200, plotY: 0 });
    expect(result.y).toBeLessThan(50);
  });
  it('should select user card when index is 0', () => {
    spyOn(component, 'getDrillDownChartData');
    component.selectAllCard(0);
    expect(component.selectedCardIndex).toBe(0);
    expect(component.selectedCard).toBe('user');
    expect(component.getDrillDownChartData).toHaveBeenCalled();
  });

  it('should select drive card when index is 1', () => {
    spyOn(component, 'getDrillDownChartData');
    component.selectAllCard(1);
    expect(component.selectedCardIndex).toBe(1);
    expect(component.selectedCard).toBe('drive');
    expect(component.getDrillDownChartData).toHaveBeenCalled();
  });

  it('should select usage card when index is 2', () => {
    spyOn(component, 'getDrillDownChartData');
    component.selectAllCard(2);
    expect(component.selectedCardIndex).toBe(2);
    expect(component.selectedCard).toBe('usage');
    expect(component.getDrillDownChartData).toHaveBeenCalled();
  });

  it('should select average duration card when index is 3', () => {
    spyOn(component, 'getDrillDownChartData');
    component.selectAllCard(3);
    expect(component.selectedCardIndex).toBe(3);
    expect(component.selectedCard).toBe('avg_duration');
    expect(component.getDrillDownChartData).toHaveBeenCalled();
  });
  it('should create graph with totalTime data', () => {
    component.timeData = {
      totalTimes: [{ application: 'App1', timeDuration: 120, date: 'Jan 1' }],
      averageTime: [{ application: 'App1', timeDuration: 60, date: 'Jan 1' }],
      interval: 'Day'
    };
    component.selectedTime = 'totalTime';
    component.appsArr = ['All Apps', 'App1'];
    component.selectedApp = 'App1';

    spyOn(Highcharts, 'chart');
    component.totalTimeGraph();

    expect(component.options.series[0].data).toEqual([120]);
    expect(Highcharts.chart).toHaveBeenCalledWith('Graph2', component.options);
  });

  it('should create graph with averageTime data', () => {
    component.timeData = {
      totalTimes: [{ application: 'App1', timeDuration: 120, date: 'Jan 1' }],
      averageTime: [{ application: 'App1', timeDuration: 60, date: 'Jan 1' }],
      interval: 'Day'
    };
    component.selectedTime = 'averageTime';
    component.appsArr = ['All Apps', 'App1'];
    component.selectedApp = component.appsArr[0];

    spyOn(Highcharts, 'chart');
    component.totalTimeGraph();

    expect(component.options.series[0].data).toEqual([60]);
    expect(Highcharts.chart).toHaveBeenCalledWith('Graph2', component.options);
  });

  it('should format xAxis categories based on day interval', () => {
    component.timeData = {
      totalTimes: [{ application: 'App1', timeDuration: 120, date: 'Jan 1' }],
      averageTime: [{ application: 'App1', timeDuration: 60, date: 'Jan 1' }],
      interval: 'Day'
    };
    component.selectedApp = 'App1';
    component.appsArr = ['All Apps', 'App1'];

    spyOn(Highcharts, 'chart');
    component.totalTimeGraph();

    expect(component.options.xAxis.categories[0]).toBeDefined();
    expect(Highcharts.chart).toHaveBeenCalledWith('Graph2', component.options);
  });
  it('should update appsArr when loadAppsDropdown is called', fakeAsync(() => {
    component.appsArr = ['COMMON.ALL_APPLICATIONS'];
    component.loadAppsDropdown();
    tick();
    expect(component.appsArr).toEqual(['COMMON.ALL_APPLICATIONS', 'App1', 'App2']);
  }));
  it('should set correct pointerLeft value based on point position', () => {
    component.usersByTime();
    const formatter = component.options.tooltip.formatter;
  
    // Test first point
    const firstPointContext = {
      points: [{ point: { index: 0 }, series: { data: [1, 2, 3] } }]
    };
    let result = formatter.call(firstPointContext);
    expect(result).toContain('left: 44%');
  
    // Test last point
    const lastPointContext = {
      points: [{ point: { index: 2 }, series: { data: [1, 2, 3] } }]
    };
    result = formatter.call(lastPointContext);
    expect(result).toContain('left: 79%');
  
    // Test middle point
    const middlePointContext = {
      points: [{ point: { index: 1 }, series: { data: [1, 2, 3] } }]
    };
    result = formatter.call(middlePointContext);
    expect(result).toContain('left: 50%');
  });
  it('should format drilldown tooltip correctly', () => {
    component.drillDownGraph();
    const formatter = component.options.tooltip.formatter;
    
    const context = { point: { name: 'Test', y: 100 } };
    const result = formatter.call(context);
    
    expect(result).toBe('<div style="font-size: 13px;">Test: undefined </div>');
  });

  it('should format total time tooltip correctly', () => {
    component.timeData = {
      totalTimes: [{ application: 'App1', timeDuration: 120 }],
      averageTime: [{ application: 'App1', timeDuration: 60 }]
    };
    component.totalTimeGraph();
    const formatter = component.options.tooltip.formatter;
    
    const context = { x: 'App1', y: 120 };
    const result = formatter.call(context);
    
    expect(result).toBe('<div style="font-size: 13px;">App1: 120 mins</div>');
  });

  it('should format user engagement tooltip correctly', () => {
    component.userEngagementGraph();
    const formatter = component.options.tooltip.formatter;
    
    const context = { x: 'App1', y: 50 };
    const result = formatter.call(context);
    
    expect(result).toBe('<div style="color: #FFFFFF;">App1: 50 users</div>');
  });
  it('should get application highlights for specific app', () => {
    const mockResponse = new HttpResponse({
      body: [
        { date: '2024-01-01', users: 50, duration: 600 }
      ]
    });
    
    const service = TestBed.inject(UsageBehaviourResourceService);
    spyOn(service, 'getApplicationHighlightsUsingGET').and.returnValue(of(mockResponse));
  
    component.selectedApp = 'App1';
    component.appsArr = ['All', 'App1'];
    component.startDate = '2024-01-01';
    component.endDate = '2024-01-07';
  
    component.getAllApplicationHighlightsData();
  
    expect(service.getApplicationHighlightsUsingGET).toHaveBeenCalledWith('App1', '2024-01-01', '2024-01-07');
  });
});
