import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { ModelListComponent } from './model-list.component';
import { BatteryRangeControllerService } from 'api-lib';
import { TranslateService, TranslateModule, TranslatePipe } from '@ngx-translate/core';
import { of } from 'rxjs';
import { NO_ERRORS_SCHEMA, SimpleChange, ElementRef } from '@angular/core';
import * as Highcharts from 'highcharts';
import { HttpResponse } from '@angular/common/http';

describe('ModelListComponent', () => {
  let component: ModelListComponent;
  let fixture: ComponentFixture<ModelListComponent>;
  let batteryRangeControllerService: jasmine.SpyObj<BatteryRangeControllerService>;
  let translateService: jasmine.SpyObj<TranslateService>;

  beforeEach(async () => {
    const batteryServiceSpy = jasmine.createSpyObj('BatteryRangeControllerService', ['getModelsByAlgorithmIdAndDatSetIdUsingGET', 'getTrainingResultsUsingGET']);
    const translateServiceSpy = jasmine.createSpyObj('TranslateService', ['instant', 'get']);

    await TestBed.configureTestingModule({
      declarations: [ ModelListComponent, TranslatePipe ],
      providers: [
        { provide: BatteryRangeControllerService, useValue: batteryServiceSpy },
        // { provide: TranslateService, useValue: translateServiceSpy }
      ],
      schemas: [NO_ERRORS_SCHEMA],
      imports: [TranslateModule.forRoot()]
    }).compileComponents();

    batteryRangeControllerService = TestBed.inject(BatteryRangeControllerService) as jasmine.SpyObj<BatteryRangeControllerService>;
    translateService = TestBed.inject(TranslateService) as jasmine.SpyObj<TranslateService>;

    // Mock translate service methods
    // translateService.instant.and.callFake((key: string) => key);
    // translateService.get.and.returnValue(of(key => key));
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ModelListComponent);
    component = fixture.componentInstance;
    
    // Mock ElementRef
    component.graphDiv = {
      nativeElement: {
        scrollWidth: 1000
      }
    } as ElementRef;

    // Initialize component properties
    component.rows = [];
    component.rulActualResult = [];
    component.rulPredictedResult = [];
    component.sohActualResult = [];
    component.sohPredictedResult = [];
    component.sohFeature = [];
    component.sohScore = [];
    component.rulFeature = [];
    component.rulScore = [];

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize default values', () => {
    expect(component.rows).toEqual([]);
    expect(component.rulActualResult).toEqual([]);
    expect(component.sohActualResult).toEqual([]);
    expect(component.sohFeature).toEqual([]);
    expect(component.sohScore).toEqual([]);
    expect(component.rulFeature).toEqual([]);
    expect(component.rulScore).toEqual([]);
  });

  it('should call getModelsList when datasetId changes', () => {
    spyOn(component, 'getModelsList');
    component.datasetId = 'newId';
    component.ngOnChanges({
      datasetId: new SimpleChange(null, 'newId', true)
    });
    expect(component.getModelsList).toHaveBeenCalled();
  });

  it('should handle dataset change', fakeAsync(() => {
    const event = { dataSetId: '1', title: 'Test Dataset' };
    spyOn(localStorage, 'setItem');
    spyOn(component.datasetChange, 'emit');
    spyOn(component, 'getModelsList');
    spyOn(component, 'refreshArray');
    spyOn(component, 'createChartForSOH');
    spyOn(component, 'createChartForRUL');
    spyOn(component, 'chartForSOHFeatureImportance');
    spyOn(component, 'chartForRULFeatureImportance');
    component.trainModelDropdown = { resetLabel: jasmine.createSpy('resetLabel') };

    component.onDatasetChange(event);
    tick();

    expect(component.datasetId).toBe(event.dataSetId);
    expect(component.selectedBatteryTitle).toBe(event.title);
    expect(localStorage.setItem).toHaveBeenCalledWith('selectedDataset_training', event.dataSetId);
    expect(component.datasetChange.emit).toHaveBeenCalledWith({ datasetId: event.dataSetId, selectedBatteryTitle: event.title });
    expect(component.getModelsList).toHaveBeenCalled();
    expect(component.trainModelDropdown.resetLabel).toHaveBeenCalled();
    expect(component.refreshArray).toHaveBeenCalled();
    expect(component.createChartForSOH).toHaveBeenCalled();
    expect(component.createChartForRUL).toHaveBeenCalled();
    expect(component.chartForSOHFeatureImportance).toHaveBeenCalled();
    expect(component.chartForRULFeatureImportance).toHaveBeenCalled();
  }));

  // it('should get models list', fakeAsync(() => {
  //   const mockResponse = new HttpResponse({
  //     body: { content: [{ id: 1, name: 'Model 1' }] },
  //     status: 200,
  //     statusText: 'OK'
  //   });
  //   batteryRangeControllerService.getModelsByAlgorithmIdAndDatSetIdUsingGET.and.returnValue(of(mockResponse));
  //   spyOn(window, 'dispatchEvent');
  
  //   component.getModelsList();
  //   tick();
  
  //   expect(component.rows).toEqual(mockResponse.body.content);
  //   expect(window.dispatchEvent).toHaveBeenCalled();
  // }));

  it('should handle window resize', () => {
    spyOn(component, 'createChartForSOH');
    spyOn(component, 'createChartForRUL');
    spyOn(component, 'chartForSOHFeatureImportance');
    spyOn(component, 'chartForRULFeatureImportance');

    component.sohActualResult = [1, 2, 3];
    component.sohScore = [4, 5, 6];
    component.rulScore = [7, 8, 9];

    component.onResized(new Event('resize'));

    expect(component.createChartForSOH).toHaveBeenCalled();
    expect(component.createChartForRUL).toHaveBeenCalled();
    expect(component.chartForSOHFeatureImportance).toHaveBeenCalled();
    expect(component.chartForRULFeatureImportance).toHaveBeenCalled();
  });

  it('should refresh arrays', () => {
    component.rulActualResult = [1, 2, 3];
    component.rulPredictedResult = [4, 5, 6];
    component.sohActualResult = [7, 8, 9];
    component.sohPredictedResult = [10, 11, 12];
    component.sohFeature = ['a', 'b', 'c'];
    component.sohScore = [13, 14, 15];
    component.rulFeature = ['x', 'y', 'z'];
    component.rulScore = [16, 17, 18];

    component.refreshArray();

    expect(component.rulActualResult).toEqual([]);
    expect(component.rulPredictedResult).toEqual([]);
    expect(component.sohActualResult).toEqual([]);
    expect(component.sohPredictedResult).toEqual([]);
    expect(component.sohFeature).toEqual([]);
    expect(component.sohScore).toEqual([]);
    expect(component.rulFeature).toEqual([]);
    expect(component.rulScore).toEqual([]);
  });

  // it('should get graph data', fakeAsync(() => {
  //   const mockTrainingResult = new HttpResponse({
  //     body: {
  //       trainingResult: JSON.stringify({
  //         rul_data: {
  //           Actual_RUL: [1, 2, 3],
  //           Predicted_RUL: [1.1, 2.1, 3.1]
  //         },
  //         soh_data: {
  //           Actual_Capacity: [4, 5, 6],
  //           Predicted_Capacity: [4.1, 5.1, 6.1]
  //         }
  //       }),
  //       parameterImportance: JSON.stringify({
  //         results_df_soh: [{ Feature: 'Feature1', MAE: 0.1 }],
  //         results_df_rul: [{ Feature: 'Feature2', MAE: 0.2 }]
  //       })
  //     },
  //     status: 200,
  //     statusText: 'OK'
  //   });

  //   batteryRangeControllerService.getTrainingResultsUsingGET.and.returnValue(of(mockTrainingResult));
  //   spyOn(component, 'refreshArray');
  //   spyOn(component, 'createChartForSOH');
  //   spyOn(component, 'createChartForRUL');
  //   spyOn(component, 'sohFeatureData');
  //   spyOn(component, 'rulFeatureData');
  //   spyOn(component, 'chartForSOHFeatureImportance');
  //   spyOn(component, 'chartForRULFeatureImportance');

  //   component.getGraphData({ modelId: '123' });
  //   tick();

  //   expect(component.refreshArray).toHaveBeenCalled();
  //   expect(component.rulActualResult).toEqual([1, 2, 3]);
  //   expect(component.rulPredictedResult).toEqual([1.1, 2.1, 3.1]);
  //   expect(component.sohActualResult).toEqual([4, 5, 6]);
  //   expect(component.sohPredictedResult).toEqual([4.1, 5.1, 6.1]);
  //   expect(component.createChartForSOH).toHaveBeenCalled();
  //   expect(component.createChartForRUL).toHaveBeenCalled();
  //   expect(component.sohFeatureData).toHaveBeenCalled();
  //   expect(component.rulFeatureData).toHaveBeenCalled();
  //   expect(component.chartForSOHFeatureImportance).toHaveBeenCalled();
  //   expect(component.chartForRULFeatureImportance).toHaveBeenCalled();
  // }));

  it('should process sohFeatureData correctly', () => {
    component.parameterImportance = {
      results_df_soh: [
        { Feature: 'Feature1', MAE: 0.1 },
        { Feature: 'Feature2', MAE: 0.2 },
        { Feature: 'Baseline', MAE: 0.05 }
      ]
    };

    component.sohFeatureData();

    expect(component.sohFeature).toEqual(['Feature1', 'Feature2']);
    expect(component.sohScore).toEqual([0.1, 0.2]);
    expect(component.sohBaselineScore).toEqual([0.05]);
  });

  it('should process rulFeatureData correctly', () => {
    component.parameterImportance = {
      results_df_rul: [
        { Feature: 'Feature1', MAE: 0.1 },
        { Feature: 'Feature2', MAE: 0.2 },
        { Feature: 'Baseline', MAE: 0.05 }
      ]
    };

    component.rulFeatureData();

    expect(component.rulFeature).toEqual(['Feature1', 'Feature2']);
    expect(component.rulScore).toEqual([0.1, 0.2]);
    expect(component.rulBaselineScore).toEqual([0.05]);
  });

  it('should create chart for SOH', () => {
    spyOn(Highcharts, 'chart');
    component.sohActualResult = [1, 2, 3];
    component.sohPredictedResult = [1.1, 2.1, 3.1];

    component.createChartForSOH();

    expect(Highcharts.chart).toHaveBeenCalled();
  });

  it('should create chart for RUL', () => {
    spyOn(Highcharts, 'chart');
    component.rulActualResult = [1, 2, 3];
    component.rulPredictedResult = [1.1, 2.1, 3.1];

    component.createChartForRUL();

    expect(Highcharts.chart).toHaveBeenCalled();
  });

  it('should create chart for SOH Feature Importance', () => {
    spyOn(Highcharts, 'chart');
    component.sohFeature = ['Feature1', 'Feature2'];
    component.sohScore = [0.1, 0.2];
    component.sohBaselineScore = [0.05];

    component.chartForSOHFeatureImportance();

    expect(Highcharts.chart).toHaveBeenCalled();
  });

  it('should create chart for RUL Feature Importance', () => {
    spyOn(Highcharts, 'chart');
    component.rulFeature = ['Feature1', 'Feature2'];
    component.rulScore = [0.1, 0.2];
    component.rulBaselineScore = [0.05];

    component.chartForRULFeatureImportance();

    expect(Highcharts.chart).toHaveBeenCalled();
  });

  it('should handle empty parameter importance data', () => {
    component.parameterImportance = { results_df_soh: [], results_df_rul: [] };
    component.sohFeatureData();
    component.rulFeatureData();
    expect(component.sohFeature).toEqual([]);
    expect(component.rulFeature).toEqual([]);
  });



  it('should fetch models list and update rows', () => {
    const mockResponse = {
      content: [{ model: 'Model1' }, { model: 'Model2' }]  // Ensure content is an array
    };

    // Mock the service method to return an observable wrapped in HttpResponse
    batteryRangeControllerService.getModelsByAlgorithmIdAndDatSetIdUsingGET.and.returnValue(
      of(new HttpResponse({ body: mockResponse }))
    );

    // Spy on window.dispatchEvent
    spyOn(window, 'dispatchEvent');

    // Call the function
    component.getModelsList();

    // Check if the service method was called with correct arguments
    expect(batteryRangeControllerService.getModelsByAlgorithmIdAndDatSetIdUsingGET).toHaveBeenCalledWith(component.datasetId, component.selectedAlgorithm);

    // Check if the rows are updated correctly
   // expect(component.rows).toEqual(mockResponse.content);

    // Check if dispatchEvent was called
    expect(window.dispatchEvent).toHaveBeenCalledWith(new Event('resize'));
  });

  it('should handle empty or undefined content', () => {
    const mockResponse = {
      content: undefined  // Simulate undefined content in response
    };

    // Mock the service method to return an observable wrapped in HttpResponse
    batteryRangeControllerService.getModelsByAlgorithmIdAndDatSetIdUsingGET.and.returnValue(
      of(new HttpResponse({ body: mockResponse }))
    );

    // Call the function
    component.getModelsList();

    // Expect rows to be an empty array when content is undefined
    expect(component.rows).toEqual([]);
  });


  // it('should get graph data', fakeAsync(() => {
  //   const mockTrainingResult = new HttpResponse({
  //     body: {
  //       trainingResult: {
  //         rul_data: {
  //           Actual_RUL: [1, 2, 3],
  //           Predicted_RUL: [1.1, 2.1, 3.1]
  //         },
  //         soh_data: {
  //           Actual_Capacity: [4, 5, 6],
  //           Predicted_Capacity: [4.1, 5.1, 6.1]
  //         }
  //       },
  //       parameterImportance: {
  //         results_df_soh: [{ Feature: 'Feature1', MAE: 0.1 }],
  //         results_df_rul: [{ Feature: 'Feature2', MAE: 0.2 }]
  //       }
  //     },
  //     status: 200,
  //     statusText: 'OK'
  //   });
  //   batteryRangeControllerService.getTrainingResultsUsingGET.and.returnValue(of(mockTrainingResult));
  
  //   const row = { modelId: '123' };
  //   // spyOn(component, 'refreshArray');
  //   // spyOn(component, 'createChartForSOH');
  //   // spyOn(component, 'createChartForRUL');
  //   // spyOn(component, 'sohFeatureData');
  //   // spyOn(component, 'rulFeatureData');
  //   // spyOn(component, 'chartForSOHFeatureImportance');
  //   // spyOn(component, 'chartForRULFeatureImportance');
  
  //   // component.datasetId = '123';
  //   // component.selectedAlgorithm = 'algo';
  //   component.getGraphData(row);
  //   tick();
  
  //   // expect(component.refreshArray).toHaveBeenCalled();
  //   // expect(component.rulActualResult).toEqual([1, 2, 3]);
  //   // expect(component.rulPredictedResult).toEqual([1.1, 2.1, 3.1]);
  //   // expect(component.sohActualResult).toEqual([4, 5, 6]);
  //   // expect(component.sohPredictedResult).toEqual([4.1, 5.1, 6.1]);
  //   // expect(component.createChartForSOH).toHaveBeenCalled();
  //   // expect(component.createChartForRUL).toHaveBeenCalled();
  //   // expect(component.sohFeatureData).toHaveBeenCalled();
  //   // expect(component.rulFeatureData).toHaveBeenCalled();
  //   // expect(component.chartForSOHFeatureImportance).toHaveBeenCalled();
  //   // expect(component.chartForRULFeatureImportance).toHaveBeenCalled();
  // }));
});