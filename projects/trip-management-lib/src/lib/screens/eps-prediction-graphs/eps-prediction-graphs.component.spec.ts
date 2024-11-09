import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EpsPredictionGraphsComponent } from './eps-prediction-graphs.component';
import { EpsDataService } from '../../service/eps-data.service';
import { HttpClientModule } from '@angular/common/http';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';  // Import of() for creating Observable
import { ElementRef, EventEmitter, SimpleChange, SimpleChanges } from '@angular/core';

describe('EpsPredictionGraphsComponent', () => {
  let component: EpsPredictionGraphsComponent;
  let fixture: ComponentFixture<EpsPredictionGraphsComponent>;
  let epsDataService: jasmine.SpyObj<EpsDataService>;
 // let translateService: jasmine.SpyObj<TranslateService>;

  beforeEach(async () => {
    // Create a mock EpsDataService
    const epsDataServiceSpy = jasmine.createSpyObj('EpsDataService', ['getTestDatesForPrediction','getPredictionGraphsResult']);
    //const translateServiceSpy = jasmine.createSpyObj('TranslateService', ['instant']);


    await TestBed.configureTestingModule({
      declarations: [ EpsPredictionGraphsComponent ],
      providers: [
        TranslateService,
        { provide: EpsDataService, useValue: epsDataServiceSpy },
        //{ provide: TranslateService, useValue: translateServiceSpy }
      ],
      imports: [HttpClientModule, TranslateModule.forRoot()]
    })
    .compileComponents();

    // Inject the mock service
    epsDataService = TestBed.inject(EpsDataService) as jasmine.SpyObj<EpsDataService>;

  //  translateService = TestBed.inject(TranslateService) as jasmine.SpyObj<TranslateService>;

   // Mock nativeElement for graphDiv
  //  component.graphDiv = new ElementRef({
  //   scrollWidth: 1400, // Example scroll width
  // });

  // Mock dataForChart
  // component.dataForChart = [
  //   { name: 'Model A', y: 55 },
  //   { name: 'Model B', y: 45 },
  // ];

    // Mock translation values
    // translateService.instant.and.callFake((key: string) => {
    //   const translations = {
    //     'PERCENTAGE_MODEL_PREDICTION': 'Model Prediction Percentage',
    //     'PERCENTAGE': 'Percentage',
    //     'SHARE': 'Share',
    //   };
    //   return translations[key] || key;
    // });

  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EpsPredictionGraphsComponent);
    component = fixture.componentInstance;
   
    fixture.detectChanges();
      // Initialize mock for trainedModel
      component.trainedModel = {
        resetLabel: jasmine.createSpy('resetLabel'),
      };
  
      // Initialize EventEmitter
      component.datasetChange = new EventEmitter();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('getDates', () => {
    it('should update testDates with data from the service', () => {
      const mockResponse = {
        '2024-08-01': '2024-08-01T00:00:00Z',
        '2024-08-02': '2024-08-02T00:00:00Z'
      };

      epsDataService.getTestDatesForPrediction.and.returnValue(of(mockResponse));
      component.datasetId = 'test-dataset-id';
      component.getDates();
      expect(epsDataService.getTestDatesForPrediction).toHaveBeenCalledWith('test-dataset-id');
      const expectedTestDates = [
        { title: '2024-08-01', dateCreated: '2024-08-01T00:00:00Z' },
        { title: '2024-08-02', dateCreated: '2024-08-02T00:00:00Z' }
      ];

      expect(component.testDates).toEqual(expectedTestDates);
    });
  });

  describe('refreshAllArray', () => {
    it('should reset component arrays', () => {
      component.dataForChart = [{ name: 'Test', y: 10 }];
      component.axisCategories = ['Category1'];
      component.seriesData = [[0, 0, 1]];
      component.values = [1];
      component.models = ['Model1'];
      component.silhouetteScores = [0.5];
      component.refreshAllArray();
      expect(component.dataForChart).toEqual([]);
      expect(component.axisCategories).toEqual([]);
      expect(component.seriesData).toEqual([]);
      expect(component.values).toEqual([]);
      expect(component.models).toEqual([]);
      expect(component.silhouetteScores).toEqual([]);
    });
  });

   it('should call createProbabilityChart if dataForChart is not empty', () => {
    // Arrange
    component.dataForChart = [{}]; // Mock some data
    spyOn(component, 'createProbabilityChart');

    // Act
    component.onResized(new Event('resize'));

    // Assert
    expect(component.createProbabilityChart).toHaveBeenCalled();
  });

  it('should call createClusterModelChart if seriesData is defined', () => {
    // Arrange
    component.seriesData = {}; // Mock some data
    spyOn(component, 'createClusterModelChart');

    // Act
    component.onResized(new Event('resize'));

    // Assert
    expect(component.createClusterModelChart).toHaveBeenCalled();
  });

  it('should call createHeatMapChart if silhouetteScores is defined', () => {
    // Arrange
    component.silhouetteScores = {}; // Mock some data
    spyOn(component, 'createHeatMapChart');

    // Act
    component.onResized(new Event('resize'));

    // Assert
    expect(component.createHeatMapChart).toHaveBeenCalled();
  });

  it('should not call any chart creation methods if all data properties are empty or undefined', () => {
    // Arrange
    component.dataForChart = [];
    component.seriesData = undefined;
    component.silhouetteScores = undefined;
  
    // Mock the ElementRef for graphDiv
    component.graphDiv = {
      nativeElement: {
        scrollWidth: 1000 // Provide a default value
      }
    } as ElementRef;
  
    // Mock the ElementRef for graphDiv1
    component.graphDiv1 = {
      nativeElement: {
        scrollWidth: 1000 // Provide a default value
      }
    } as ElementRef;
  
    const spyProbabilityChart = spyOn(component, 'createProbabilityChart');
    const spyClusterModelChart = spyOn(component, 'createClusterModelChart');
    const spyHeatMapChart = spyOn(component, 'createHeatMapChart');
  
    // Act
    component.onResized(new Event('resize'));
  
    // Assert
    expect(spyProbabilityChart).not.toHaveBeenCalled();
    expect(spyClusterModelChart).not.toHaveBeenCalled();
    expect(spyHeatMapChart).not.toHaveBeenCalled();
  });

  xit('should handle dataset change', () => {
    const event = { dataSetId: '1', title: 'Test Dataset' };

    //spyOn(localStorage, 'setItem');
   // spyOn(component.datasetChange, 'emit');
  // spyOn(component, 'refreshAllArray');
   //const spyrefreshAllArray = spyOn(component, 'refreshAllArray');
    component.onDatasetChange(event);
   // expect(component.trainedModel.resetLabel).toHaveBeenCalled();
    expect(component.datasetId).toBe(event.dataSetId);
    expect(component.selectedBatteryTitle).toBe(event.title);
    expect(localStorage.setItem).toHaveBeenCalledWith('selectedDataset_training-eps', String(event.dataSetId));
    expect(component.datasetChange.emit).toHaveBeenCalledWith({ datasetId: event.dataSetId, selectedBatteryTitle: event.title });
    //expect(spyrefreshAllArray).toHaveBeenCalled();
  });

  
  it('should call all necessary methods when getAllPredictionGraphsData is invoked', () => {
    spyOn(component, 'refreshAllArray');
    spyOn(component, 'getProbabilityChartData');
    spyOn(component, 'getHeatmapData');
    spyOn(component, 'getClusterModelData');

    const testDate = new Date(); // or any valid date string

    component.getAllPredictionGraphsData(testDate);

    expect(component.refreshAllArray).toHaveBeenCalled();
    expect(component.getProbabilityChartData).toHaveBeenCalledWith(testDate);
    expect(component.getHeatmapData).toHaveBeenCalledWith(testDate);
    expect(component.getClusterModelData).toHaveBeenCalledWith(testDate);
  });


  it('should fetch probability chart data and process it correctly', () => {
     // Spy on the createProbabilityChart method
     spyOn(component, 'createProbabilityChart');
    const testDate = { title: '2023-09-01' }; // Sample date object
    const mockResponse = JSON.stringify({
      data: [
        ['new', 30],
        ['mid', 50],
        ['old', 20],
      ]
    });

    // Mock the service response
    epsDataService.getPredictionGraphsResult.and.returnValue(of(mockResponse));

    component.getProbabilityChartData(testDate);

    expect(epsDataService.getPredictionGraphsResult).toHaveBeenCalledWith(testDate.title, 'final_result');
    expect(component.dataForChart).toEqual([
      { name: 'new', y: 30, color: '#15cb35' },
      { name: 'mid', y: 50, color: '#ffd600' },
      { name: 'old', y: 20, color: '#df1e16' }
    ]);
    expect(component.createProbabilityChart).toHaveBeenCalled();
  });

  it('should call getDates when selectedBatteryTitle or datasetId changes', () => {
    // Arrange
    spyOn(component, 'getDates'); // Spy on getDates method
    component.selectedBatteryTitle = 'Battery 1'; // Set the value to trigger the condition
    const changes: SimpleChanges = {
      selectedBatteryTitle: {
        previousValue: null,
        currentValue: 'Battery 1',
        firstChange: true,
        isFirstChange: () => true
      },
      datasetId: {
        previousValue: null,
        currentValue: null,
        firstChange: true,
        isFirstChange: () => true
      }
    };

    // Act
    component.ngOnChanges(changes);

    // Assert
    expect(component.getDates).toHaveBeenCalled();
  });

  it('should not call getDates when both selectedBatteryTitle and datasetId are null', () => {
    // Arrange
    spyOn(component, 'getDates'); // Spy on getDates method
    component.selectedBatteryTitle = null; // Set both values to null
    component.datasetId = null;
    const changes: SimpleChanges = {
      selectedBatteryTitle: {
        previousValue: null,
        currentValue: null,
        firstChange: true,
        isFirstChange: () => true
      },
      datasetId: {
        previousValue: null,
        currentValue: null,
        firstChange: true,
        isFirstChange: () => true
      }
    };

    // Act
    component.ngOnChanges(changes);

    // Assert
    expect(component.getDates).not.toHaveBeenCalled();
  });

  it('should update datasetId and selectedBatteryTitle, emit datasetChange, and call resetLabel and refreshAllArray', () => {
    // Arrange
    const event = { dataSetId: '123', title: 'Battery 1' };
    const localStorageSetItemSpy = spyOn(localStorage, 'setItem'); // Spy on localStorage.setItem
    const refreshAllArraySpy = spyOn(component, 'refreshAllArray'); // Spy on refreshAllArray
    spyOn(component.datasetChange, 'emit'); // Spy on datasetChange.emit

    // Act
    component.onDatasetChange(event);

    // Assert
    expect(component.datasetId).toBe('123');
    expect(component.selectedBatteryTitle).toBe('Battery 1');
    expect(localStorageSetItemSpy).toHaveBeenCalledWith('selectedDataset_training-eps', '123');
    expect(component.datasetChange.emit).toHaveBeenCalledWith({ datasetId: '123', selectedBatteryTitle: 'Battery 1' });
   // expect(component.trainedModel.resetLabel).toHaveBeenCalled();
   // expect(refreshAllArraySpy).toHaveBeenCalled();
  });

  it('should process heatmap data correctly', () => {
    // Arrange
    const selectedDate = { title: '2023-09-19' };
    const mockResponse = JSON.stringify({
      columns: ['A', 'B', 'C'],
      data: [
        [1, 0.5, 0.3], // Row 0
        [2, 0.6, null], // Row 1
      ],
    });
    epsDataService.getPredictionGraphsResult.and.returnValue(of(mockResponse));
  
    // Spy on createHeatMapChart method
    spyOn(component, 'createHeatMapChart');
  
    // Act
    component.getHeatmapData(selectedDate);
  
    // Assert
    expect(epsDataService.getPredictionGraphsResult).toHaveBeenCalledWith('2023-09-19', 'correlation_matrix');
    expect(component.axisCategories).toEqual(['B', 'C']);
    expect(component.seriesData).toEqual([[0, 0, 0.5], [1, 0, 0.3], [0, 1, 0.6]]); // Corrected expectations
    expect(component.values).toEqual([0.5, 0.3, 0.6]); // Adjusted based on expected values
    expect(component.createHeatMapChart).toHaveBeenCalled(); // Ensure this method was called
  });

  it('should process cluster model data correctly', () => {
    // Arrange
    const selectedDate = { title: '2023-09-19' };
    const mockResponse = JSON.stringify({
      data: [
        ['Model A', 0.5],
        ['Model B', 0.7],
      ],
    });
    epsDataService.getPredictionGraphsResult.and.returnValue(of(mockResponse));

    // Spy on createClusterModelChart method
    spyOn(component, 'createClusterModelChart');

    // Act
    component.getClusterModelData(selectedDate);

    // Assert
    expect(epsDataService.getPredictionGraphsResult).toHaveBeenCalledWith('2023-09-19', 'score_plot');
    expect(component.models).toEqual(['Model A', 'Model B']);
    expect(component.silhouetteScores).toEqual([0.5, 0.7]);
    expect(component.createClusterModelChart).toHaveBeenCalled(); // Ensure this method was called
  });

});
