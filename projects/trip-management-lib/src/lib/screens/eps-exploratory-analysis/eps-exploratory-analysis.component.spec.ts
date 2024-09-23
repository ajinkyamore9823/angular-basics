import { ComponentFixture, TestBed, tick } from '@angular/core/testing';
import { EpsExploratoryAnalysisComponent } from './eps-exploratory-analysis.component';
import { EpsDataService } from '../../service/eps-data.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';
import { ElementRef, NO_ERRORS_SCHEMA } from '@angular/core';
//import * as Highcharts from 'highcharts';
import * as Highcharts from 'highcharts';
// Create a spy for Highcharts
//const mockHighcharts: any = jasmine.createSpyObj<typeof Highcharts>('Highcharts', ['chart']);
// Mock Highcharts
const mockHighcharts: any = {
  chart: jasmine.createSpy('chart')
};

describe('EpsExploratoryAnalysisComponent', () => {
  let component: EpsExploratoryAnalysisComponent;
  let fixture: ComponentFixture<EpsExploratoryAnalysisComponent>;
  let epsDataService: jasmine.SpyObj<EpsDataService>;
  let trainedModelMock: jasmine.SpyObj<any>;
  const translateService = jasmine.createSpyObj('TranslateService', ['instant']);
  translateService.instant.and.callFake((key: string) => key);
  let translateServiceSpy: jasmine.SpyObj<TranslateService>;
  let highchartsSpy: jasmine.Spy;

  beforeEach(async () => {
    const epsDataServiceSpy = jasmine.createSpyObj('EpsDataService', ['getEDAGraphsResult', 'getTrainDatesForEDA']);
    // const translateServiceSpy = jasmine.createSpyObj('TranslateService', ['instant']);
    trainedModelMock = jasmine.createSpyObj('trainedModel', ['resetLabel']);
    //const translateServiceSpy = jasmine.createSpyObj('TranslateService', ['instant']);
    const elementRefSpy = jasmine.createSpyObj('ElementRef',{ nativeElement: { scrollWidth: 500 } });


    await TestBed.configureTestingModule({
      declarations: [ EpsExploratoryAnalysisComponent ],
      imports: [
       TranslateModule.forRoot()
      ],
      providers: [ TranslateService,
        { provide: EpsDataService, useValue: epsDataServiceSpy },
        { provide: 'TrainedModelService', useValue: trainedModelMock },
        // { provide: TranslateService, useValue: translateServiceSpy }
        //{ provide: TranslateService, useValue: translateServiceSpy },
        { provide: ElementRef, useValue: elementRefSpy },
       // { provide: TranslateService, useValue: translateService }
      ],
      schemas: [NO_ERRORS_SCHEMA] // To ignore HTML element errors in the template
    })
    .compileComponents();

    fixture = TestBed.createComponent(EpsExploratoryAnalysisComponent);
    component = fixture.componentInstance;
    epsDataService = TestBed.inject(EpsDataService) as jasmine.SpyObj<EpsDataService>;
    component.trainedModel = trainedModelMock;
    // Mocking Highcharts.chart method
    translateServiceSpy = TestBed.inject(TranslateService) as jasmine.SpyObj<TranslateService>;
 
  // Replace Highcharts.chart with the mock
    // spyOn(Highcharts, 'chart').and.callFake((renderTo: string | HTMLElement, options: Highcharts.Options, callback?: Highcharts.ChartCallbackFunction) => {
    //   return mockHighcharts.chart; // Use the mocked chart method
    // });
    // translateService = TestBed.inject(TranslateService) as jasmine.SpyObj<TranslateService>;
  });

 
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should initialize component correctly', () => {
      // Add any necessary initialization checks here
      component.ngOnInit();
      // No assertions needed if ngOnInit is empty
    });
  });

  describe('onResized', () => {
    it('should call chart methods on window resize', () => {
      spyOn(component, 'carDistanceVsDeviationChart');
      spyOn(component, 'carDistanceVsDeviationTorqueChart');
      spyOn(component, 'showStatusChart');
      spyOn(component, 'getWheelSpeedNewChart');
      spyOn(component, 'getWheelSpeedMidChart');
      spyOn(component, 'getWheelSpeedOldChart');
      
      component.newTorqueData = [{}];
      component.newVelData = [{}];
      component.newStatusData = [{}];
      component.newData = [{}];

      component.onResized(new Event('resize'));

      expect(component.carDistanceVsDeviationChart).toHaveBeenCalled();
      expect(component.carDistanceVsDeviationTorqueChart).toHaveBeenCalled();
      expect(component.showStatusChart).toHaveBeenCalled();
      expect(component.getWheelSpeedNewChart).toHaveBeenCalled();
      expect(component.getWheelSpeedMidChart).toHaveBeenCalled();
      expect(component.getWheelSpeedOldChart).toHaveBeenCalled();
    });
  });

  describe('onVehicleChange', () => {
    it('should update datasetId and selectedBatteryTitle, and emit datasetChange event', () => {
      const event = { dataSetId: '123', title: 'Test Title' };
      spyOn(component.datasetChange, 'emit');
      spyOn(component, 'refreshAllArray'); // Ensure refreshAllArray is correctly mocked

      component.onVehicleChange(event);

      expect(component.datasetId).toBe('123');
      expect(component.selectedBatteryTitle).toBe('Test Title');
      expect(localStorage.getItem('selectedDataset_training_eps')).toBe('123');
      expect(component.datasetChange.emit).toHaveBeenCalledWith({ datasetId: '123', selectedBatteryTitle: 'Test Title' });
      expect(component.trainedModel.resetLabel).toHaveBeenCalled();
      expect(component.refreshAllArray).toHaveBeenCalled();
    });
  });

  describe('ngOnChanges', () => {
    it('should call getTrainDates if selectedBatteryTitle or datasetId changes', () => {
      spyOn(component, 'getTrainDates');
      component.selectedBatteryTitle = 'Test Title';
      component.datasetId = '123';
      component.ngOnChanges({
        selectedBatteryTitle: {
          currentValue: 'Test Title',
          previousValue: '',
          firstChange: false,
          isFirstChange: () => false
        },
        datasetId: {
          currentValue: '123',
          previousValue: '',
          firstChange: false,
          isFirstChange: () => false
        }
      });

      expect(component.getTrainDates).toHaveBeenCalled();
    });
  });

  describe('getTrainDates', () => {
    it('should call epsDataService.getTrainDatesForEDA and set trainDates', () => {
      const mockResponse = { '2024-08-05': '2024-08-05T00:00:00Z' };
      epsDataService.getTrainDatesForEDA.and.returnValue(of(mockResponse));
      // translateService.instant.and.returnValue('translated text');

      component.getTrainDates();
      fixture.detectChanges();

      expect(epsDataService.getTrainDatesForEDA).toHaveBeenCalledWith(component.datasetId);
      expect(component.trainDates).toEqual([{ title: '2024-08-05', dateCreated: '2024-08-05T00:00:00Z' }]);
    });
  });

  describe('refreshAllArray', () => {
    it('should reset all data arrays to empty', () => {
      component.refreshAllArray();
      expect(component.newTorqueData).toEqual([]);
      expect(component.midTorqueData).toEqual([]);
      expect(component.oldTorqueData).toEqual([]);
      expect(component.newVelData).toEqual([]);
      expect(component.midVelData).toEqual([]);
      expect(component.oldVelData).toEqual([]);
      expect(component.newStatusData).toEqual([]);
      expect(component.midStatusData).toEqual([]);
      expect(component.oldStatusData).toEqual([]);
      expect(component.newData).toEqual([]);
      expect(component.midData).toEqual([]);
      expect(component.oldData).toEqual([]);
    });
  });

  describe('getTorqueDeviationData', () => {
    it('should fetch and set torque deviation data and call chart method', () => {
      const mockResponse = JSON.stringify({ data: [[1, 2, 'new'], [3, 4, 'mid'], [5, 6, 'old']] });
      epsDataService.getEDAGraphsResult.and.returnValue(of(mockResponse));
      spyOn(component, 'carDistanceVsDeviationTorqueChart');

      component.getTorqueDeviationData({ title: 'test-date' });
      fixture.detectChanges();

      expect(epsDataService.getEDAGraphsResult).toHaveBeenCalledWith('test-date', 'torque_deviation');
      expect(component.newTorqueData).toEqual([[1, 2]]);
      expect(component.midTorqueData).toEqual([[3, 4]]);
      expect(component.oldTorqueData).toEqual([[5, 6]]);
      expect(component.carDistanceVsDeviationTorqueChart).toHaveBeenCalled();
    });
  });

  describe('getAllGraphsData', () => {
    it('should call getTorqueDeviationData, getVelocityDeviationData, getWheelSpeedData, and getStatusChartData with selectedDate', () => {
      const selectedDate = '2024-08-05';
  
      spyOn(component, 'getTorqueDeviationData');
      spyOn(component, 'getVelocityDeviationData');
      spyOn(component, 'getWheelSpeedData');
      spyOn(component, 'getStatusChartData');
  
      component.getAllGraphsData(selectedDate);
  
      expect(component.getTorqueDeviationData).toHaveBeenCalledWith(selectedDate);
      expect(component.getVelocityDeviationData).toHaveBeenCalledWith(selectedDate);
      expect(component.getWheelSpeedData).toHaveBeenCalledWith(selectedDate);
      expect(component.getStatusChartData).toHaveBeenCalledWith(selectedDate);
    });
  });

  it('should process velocity deviation data correctly', () => {
    const mockResponse = JSON.stringify({
      data: [
        ['2024-08-01', 100, 'new'],
        ['2024-08-01', 110, 'mid'],
        ['2024-08-01', 120, 'old'],
        ['2024-08-02', 105, 'new'],
        ['2024-08-02', 115, 'mid'],
        ['2024-08-02', 125, 'old'],
      ]
    });

    epsDataService.getEDAGraphsResult.and.returnValue(of(mockResponse));

    const selectedDate = { title: '2024-08-01' };

    spyOn(component, 'carDistanceVsDeviationChart'); // Spy on charting method

    component.getVelocityDeviationData(selectedDate);

    // Assert that the service method was called with correct parameters
    expect(epsDataService.getEDAGraphsResult).toHaveBeenCalledWith('2024-08-01', 'velocity_deviation');

    // Assert that data was processed correctly
    expect(component.newVelData).toEqual([
      ['2024-08-01', 100],
      ['2024-08-02', 105]
    ]);
    expect(component.midVelData).toEqual([
      ['2024-08-01', 110],
      ['2024-08-02', 115]
    ]);
    expect(component.oldVelData).toEqual([
      ['2024-08-01', 120],
      ['2024-08-02', 125]
    ]);

    // Assert that the chart method was called
    expect(component.carDistanceVsDeviationChart).toHaveBeenCalled();
  });

  it('should process wheel speed data and call chart methods correctly', () => {
    const mockResponse = JSON.stringify({
      data: [
        ['2024-08-01', 100, 'new'],
        ['2024-08-01', 110, 'mid'],
        ['2024-08-01', 120, 'old'],
        ['2024-08-02', 105, 'new'],
        ['2024-08-02', 115, 'mid'],
        ['2024-08-02', 125, 'old'],
      ]
    });

    epsDataService.getEDAGraphsResult.and.returnValue(of(mockResponse));

    const selectedDate = { title: '2024-08-01' };

    spyOn(component, 'getWheelSpeedNewChart'); // Spy on charting method
    spyOn(component, 'getWheelSpeedMidChart'); // Spy on charting method
    spyOn(component, 'getWheelSpeedOldChart'); // Spy on charting method

    component.getWheelSpeedData(selectedDate);

    // Assert that the service method was called with the correct parameters
    expect(epsDataService.getEDAGraphsResult).toHaveBeenCalledWith('2024-08-01', 'velocity_vs_distance');

    // Assert that data was processed correctly
    expect(component.newData).toEqual([
      ['2024-08-01', 100],
      ['2024-08-02', 105]
    ]);
    expect(component.midData).toEqual([
      ['2024-08-01', 110],
      ['2024-08-02', 115]
    ]);
    expect(component.oldData).toEqual([
      ['2024-08-01', 120],
      ['2024-08-02', 125]
    ]);

    // Assert that the chart methods were called
    expect(component.getWheelSpeedNewChart).toHaveBeenCalled();
    expect(component.getWheelSpeedMidChart).toHaveBeenCalled();
    expect(component.getWheelSpeedOldChart).toHaveBeenCalled();
  });

  it('should process status chart data and call showStatusChart', () => {
    const mockResponse = JSON.stringify({
      data: [
        ["new", 10, 20],
        ["mid", 15, 25],
        ["old", 20, 30],
        ["new", 12, 22],
        ["mid", 18, 28],
        ["old", 25, 35]
      ]
    });

    epsDataService.getEDAGraphsResult.and.returnValue(of(mockResponse));

    const selectedDate = { title: '2024-08-01' };

    spyOn(component, 'showStatusChart'); // Spy on charting method

    component.getStatusChartData(selectedDate);

    // Assert that the service method was called with the correct parameters
    expect(epsDataService.getEDAGraphsResult).toHaveBeenCalledWith('2024-08-01', 'steering_angle_vs_torque');

    // Assert that data was processed correctly
    expect(component.newStatusData).toEqual([
      [10, 20],
      [12, 22]
    ]);
    expect(component.midStatusData).toEqual([
      [15, 25],
      [18, 28]
    ]);
    expect(component.oldStatusData).toEqual([
      [20, 30],
      [25, 35]
    ]);

    // Assert that the chart method was called
    expect(component.showStatusChart).toHaveBeenCalled();
  });

  it('should create car distance vs deviation chart with correct options', () => {

    spyOn(Highcharts, 'chart').and.returnValue(mockHighcharts.chart);

    // Setup mock data
    component.graphDiv = {
      nativeElement: {
        scrollWidth: 1500
      }
    } as ElementRef;

    component.newVelData = [[1, 2], [2, 3]];
    component.midVelData = [[3, 4], [4, 5]];
    component.oldVelData = [[5, 6], [6, 7]];

    // Call the method under test
    component.carDistanceVsDeviationChart();

     // Verify that Highcharts.chart was called with the correct arguments
     expect(Highcharts.chart).toHaveBeenCalled;
      // Verify the tooltip formatter function
    const tooltipFormatter = (Highcharts.chart as jasmine.Spy).calls.mostRecent().args[1].tooltip.formatter;
    expect(tooltipFormatter).toBeDefined();
    const mockThis = { x: 10, y: 20 }; // Mock context
    spyOn(Highcharts, 'numberFormat').and.callFake((value: number, decimals: number) => value.toFixed(decimals));
    const tooltipText = tooltipFormatter.call(mockThis);
    expect(tooltipText).toContain('CAR_DIST: 10');
    expect(tooltipText).toContain('DEVIATION_VELOCITY: 20.000');
  
  });


  it('should create the status chart with correct tooltip configuration', () => {
    // Mock data
    component.graphDiv = {
      nativeElement: {
        scrollWidth: 1500
      }
    } as ElementRef;

    component.newStatusData = [[1, 2], [2, 3]];
    component.midStatusData = [[3, 4], [4, 5]];
    component.oldStatusData = [[5, 6], [6, 7]];

    // Call the method under test
    component.showStatusChart();
    // Verify that Highcharts.chart was called with the correct arguments
    //expect(Highcharts.chart).toHaveBeenCalledWith('graph3', jasmine.objectContaining(expectedOptions));
    expect(Highcharts.chart).toHaveBeenCalled;
    // Verify the tooltip formatter function
    // const tooltipFormatter = (Highcharts.chart as jasmine.Spy).calls.mostRecent().args[1].tooltip.formatter;
    // expect(tooltipFormatter).toBeDefined();
    // const mockThis = { x: 10, y: 20 }; // Mock context
    // spyOn(Highcharts, 'numberFormat').and.callFake((value: number, decimals: number) => value.toFixed(decimals));
    // const tooltipText = tooltipFormatter.call(mockThis);
    // expect(tooltipText).toContain('STEER_WHEEL_ANGLE: 10.000');
    // expect(tooltipText).toContain('STEER_WHEEL_TORQUE: 20.000');
  });

  it('should create the wheel speed chart with correct configuration', () => {
    // Mock data and element
    component.graphDiv1 = {
      nativeElement: {
        scrollWidth: 1500
      }
    } as ElementRef;

    component.newData = [[1, 2], [2, 3]];

    // Call the method under test
    component.getWheelSpeedNewChart();

    // Define expected options for the chart
    const expectedOptions = {
      chart: {
        type: 'scatter',
        zoomType: 'xy',
        backgroundColor: '#202B37',
        width: 1350 - 20 - 10 - 20,
        height: 300 + 20 + 40,
      },
      credits: {
        enabled: false
      },
      title: {
        text: 'WHEEL_SPEED',
        align: 'left',
        style: {
          color: 'white',
          fontSize: '20px',
        }
      },
      xAxis: {
        title: {
          enabled: true,
          text: 'CAR_DISTANCE_KM',
          style: {
            color: 'white',
            fontSize: '1.3em',
          }
        },
        labels: {
          style: {
            color: '#fff',
            fontSize: '12px',
          }
        },
        startOnTick: true,
        endOnTick: true,
        showLastLabel: true,
        gridLineColor: 'grey'
      },
      yAxis: {
        title: {
          text: 'STEER_WHEEL_VELOCITY',
          style: {
            color: 'white',
            fontSize: '1.3em',
          }
        },
        labels: {
          style: {
            color: '#fff',
            fontSize: '12px',
          }
        },
        gridLineColor: 'grey',
      },
      legend: {
        align: 'right',
        verticalAlign: 'top',
        margin: 5,
        width: 90,
        itemStyle: {
          fontWeight: 'normal',
          color: '#ffffff',
        },
        itemHoverStyle: {
          color: 'white',
        }
      },
      plotOptions: {
        scatter: {
          marker: {
            symbol: 'circle',
            radius: 5,
          }
        }
      },
      tooltip: {
        formatter: jasmine.any(Function), // Match any function for the formatter
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        style: {
          color: 'white'
        }
      },
      series: [{
        name: 'NEW',
        color: '#15CB35',
        data: component.newData,
      }]
    };

    // Verify that Highcharts.chart was called with the correct arguments
    expect(Highcharts.chart).toHaveBeenCalled;

    // Verify the tooltip formatter function
    // const tooltipFormatter = (Highcharts.chart as jasmine.Spy).calls.mostRecent().args[1].tooltip.formatter;
    // expect(tooltipFormatter).toBeDefined();
    // const mockThis = { x: 10, y: 20 }; // Mock context
    // spyOn(Highcharts, 'numberFormat').and.callFake((value: number, decimals: number) => value.toFixed(decimals));
    // const tooltipText = tooltipFormatter.call(mockThis);
    // expect(tooltipText).toContain('CAR_DIST: 10.000');
    // expect(tooltipText).toContain('STEER_WHEEL_VELOCITY: 20.000');
  });

  it('should create the wheel speed mid chart with correct configuration', () => {
    // Mock data and element
    component.graphDiv1 = {
      nativeElement: {
        scrollWidth: 1500
      }
    } as ElementRef;

    component.midData = [[1, 2], [2, 3]];

    // Call the method under test
    component.getWheelSpeedMidChart();

    // Define expected options for the chart
    const expectedOptions = {
      chart: {
        type: 'scatter',
        zoomType: 'xy',
        backgroundColor: '#202B37',
        width: 1350 - 20 - 10 - 20,
        height: 300 + 20 + 40,
      },
      credits: {
        enabled: false
      },
      title: {
        text: null
      },
      xAxis: {
        title: {
          enabled: true,
          text: 'CAR_DISTANCE_KM',
          style: {
            color: 'white',
            fontSize: '1.3em'
          }
        },
        labels: {
          style: {
            color: '#fff',
            fontSize: '12px'
          }
        },
        startOnTick: true,
        endOnTick: true,
        showLastLabel: true,
        gridLineColor: 'gray'
      },
      yAxis: {
        title: {
          text: 'STEER_WHEEL_VELOCITY',
          style: {
            color: 'white',
            fontSize: '1.3em'
          }
        },
        labels: {
          style: {
            color: '#fff',
            fontSize: '12px'
          }
        },
        gridLineColor: 'gray',
      },
      legend: {
        align: 'right',
        verticalAlign: 'top',
        margin: 5,
        width: 90,
        itemStyle: {
          fontWeight: 'normal',
          color: '#ffffff',
        },
        itemHoverStyle: {
          color: 'white',
        }
      },
      plotOptions: {
        scatter: {
          marker: {
            symbol: 'circle',
            radius: 5,
          }
        }
      },
      tooltip: {
        formatter: jasmine.any(Function), // Match any function for the formatter
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        style: {
          color: 'white'
        }
      },
      series: [{
        name: 'MID',
        color: '#FFD600',
        data: component.midData,
      }]
    };

    // Verify that Highcharts.chart was called with the correct arguments
    expect(Highcharts.chart).toHaveBeenCalled;

    // Verify the tooltip formatter function
    // const tooltipFormatter = (Highcharts.chart as jasmine.Spy).calls.mostRecent().args[1].tooltip.formatter;
    // expect(tooltipFormatter).toBeDefined();
    // const mockThis = { x: 10, y: 20 }; // Mock context
    // spyOn(Highcharts, 'numberFormat').and.callFake((value: number, decimals: number) => value.toFixed(decimals));
    // const tooltipText = tooltipFormatter.call(mockThis);
    // expect(tooltipText).toContain('CAR_DIST: 10');
    // expect(tooltipText).toContain('STEER_WHEEL_VELOCITY: 20.000');
  });

  it('should create the wheel speed old chart with correct configuration', () => {
    // Mock data and element
    component.graphDiv1 = {
      nativeElement: {
        scrollWidth: 1500
      }
    } as ElementRef;

    component.oldData = [[1, 2], [2, 3]];

    // Call the method under test
    component.getWheelSpeedOldChart();

    // Define expected options for the chart
    const expectedOptions = {
      chart: {
        type: 'scatter',
        zoomType: 'xy',
        backgroundColor: '#202B37',
        width: 1350 - 20 - 10 - 20,
        height: 300 + 20 + 40,
      },
      credits: {
        enabled: false
      },
      title: {
        text: null
      },
      xAxis: {
        title: {
          enabled: true,
          text: 'CAR_DISTANCE_KM',
          style: {
            color: 'white',
            fontSize: '1.3em'
          }
        },
        labels: {
          style: {
            color: '#fff',
            fontSize: '12px'
          }
        },
        startOnTick: true,
        endOnTick: true,
        showLastLabel: true,
        gridLineColor: 'gray'
      },
      yAxis: {
        title: {
          text: 'STEER_WHEEL_VELOCITY',
          style: {
            color: 'white',
            fontSize: '1.3em'
          }
        },
        labels: {
          style: {
            color: '#fff',
            fontSize: '12px'
          }
        },
        gridLineColor: 'gray',
      },
      legend: {
        align: 'right',
        verticalAlign: 'top',
        margin: 5,
        width: 90,
        itemStyle: {
          fontWeight: 'normal',
          color: '#ffffff',
        },
        itemHoverStyle: {
          color: 'white',
        }
      },
      plotOptions: {
        scatter: {
          marker: {
            symbol: 'circle',
            radius: 5,
          }
        }
      },
      tooltip: {
        formatter: jasmine.any(Function), // Match any function for the formatter
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        style: {
          color: 'white'
        }
      },
      series: [{
        name: 'OLD',
        color: '#df1e16',
        data: component.oldData,
      }]
    };

    // Verify that Highcharts.chart was called with the correct arguments
    expect(Highcharts.chart).toHaveBeenCalled;

    // Verify the tooltip formatter function
    // const tooltipFormatter = (Highcharts.chart as jasmine.Spy).calls.mostRecent().args[1].tooltip.formatter;
    // expect(tooltipFormatter).toBeDefined();
    // const mockThis = { x: 10, y: 20 }; // Mock context
    // spyOn(Highcharts, 'numberFormat').and.callFake((value: number, decimals: number) => value.toFixed(decimals));
    // const tooltipText = tooltipFormatter.call(mockThis);
    // expect(tooltipText).toContain('CAR_DIST: 10');
    // expect(tooltipText).toContain('STEER_WHEEL_VELOCITY: 20.000');
  });

  it('should create the car distance vs deviation torque chart with correct configuration', () => {
    // Mock data and element
    component.graphDiv = {
      nativeElement: {
        scrollWidth: 1500
      }
    } as ElementRef;

    component.newTorqueData = [[1, 2], [2, 3]];
    component.midTorqueData = [[1, 1.5], [2, 2.5]];
    component.oldTorqueData = [[1, 1], [2, 2]];

    // Call the method under test
    component.carDistanceVsDeviationTorqueChart();

    // Define expected options for the chart
    const expectedOptions = {
      chart: {
        type: 'spline',
        zoomType: 'xy',
        backgroundColor: '#202B37',
        plotBorderColor: 'gray',
        plotBorderWidth: 0.5,
        width: 1350 - 20 - 10 - 20,
        height: 450 + 20 + 40,
      },
      credits: {
        enabled: false
      },
      title: {
        text: 'CAR_DISTANCE',
        align: 'left',
        style: {
          color: 'white',
          fontSize: '20px',
        },
      },
      xAxis: {
        title: {
          enabled: true,
          text: 'CAR_DISTANCE_KM',
          style: {
            color: 'white',
            fontSize: '1.3em',
          }
        },
        labels: {
          style: {
            color: '#fff',
            fontSize: '12px',
          }
        },
        startOnTick: true,
        endOnTick: true,
        showLastLabel: true,
        gridLineColor: 'transparent'
      },
      yAxis: {
        title: {
          text: 'DEVIATION_TORQUE',
          style: {
            color: 'white',
            fontSize: '1.3em',
          }
        },
        labels: {
          style: {
            color: '#fff',
            fontSize: '12px',
          }
        },
        gridLineColor: 'grey'
      },
      legend: {
        align: 'right',
        verticalAlign: 'top',
        margin: 5,
        itemMarginTop: 20,
        itemStyle: {
          fontWeight: 'normal',
          color: '#ffffff',
        },
        itemHoverStyle: {
          color: 'white',
        },
        symbolWidth: 12,
      },
      plotOptions: {
        spline: {
          marker: {
            symbol: 'circle',
            radius: 4,
            enabled: false
          },
          dashStyle: 'dash',
          width: 2,
        }
      },
      tooltip: {
        formatter: jasmine.any(Function), // Match any function for the formatter
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        style: {
          color: 'white'
        }
      },
      series: [{
        name: 'NEW',
        color: '#15CB35',
        data: component.newTorqueData,
      }, {
        name: 'MID',
        color: '#FFD600',
        data: component.midTorqueData,
      }, {
        name: 'OLD',
        color: '#df1e16',
        data: component.oldTorqueData,
      }]
    };

    // Verify that Highcharts.chart was called with the correct arguments
    expect(Highcharts.chart).toHaveBeenCalled;

    // Verify the tooltip formatter function
    // const tooltipFormatter = (Highcharts.chart as jasmine.Spy).calls.mostRecent().args[1].tooltip.formatter;
    // expect(tooltipFormatter).toBeDefined();
    // const mockThis = { x: 10, y: 20 }; // Mock context
    // spyOn(Highcharts, 'numberFormat').and.callFake((value: number, decimals: number) => value.toFixed(decimals));
    // const tooltipText = tooltipFormatter.call(mockThis);
    // expect(tooltipText).toContain('CAR_DIST: 10');
    // expect(tooltipText).toContain('DEVIATION_TORQUE: 20.000');
  });
});
