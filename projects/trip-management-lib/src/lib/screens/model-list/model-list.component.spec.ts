import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';

import { ModelListComponent } from './model-list.component';
import { BatteryRangeControllerService } from 'api-lib';
import { HttpClientModule, HttpResponse } from '@angular/common/http';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of, throwError } from 'rxjs';
import { NO_ERRORS_SCHEMA, SimpleChanges } from '@angular/core';

describe('ModelListComponent', () => {
  let component: ModelListComponent;
  let fixture: ComponentFixture<ModelListComponent>;
  let batteryRangeControllerService: jasmine.SpyObj<BatteryRangeControllerService>;

  beforeEach(async () => {
    const batteryServiceSpy = jasmine.createSpyObj('BatteryRangeControllerService', ['getModelsByAlgorithmIdAndDatSetIdUsingGET', 'getTrainingResultsUsingGET']);
    await TestBed.configureTestingModule({
      declarations: [ ModelListComponent ],
      providers: [TranslateService,
        { provide: BatteryRangeControllerService, useValue: batteryServiceSpy }
      ],
      schemas: [NO_ERRORS_SCHEMA],
      imports: [HttpClientModule, TranslateModule.forRoot()] 
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ModelListComponent);
    component = fixture.componentInstance;
    batteryRangeControllerService = TestBed.inject(BatteryRangeControllerService) as jasmine.SpyObj<BatteryRangeControllerService>;

    // spyOn(component, 'refreshArray');
    // spyOn(component, 'createChartForSOH');
    // spyOn(component, 'createChartForRUL');
    // spyOn(component, 'sohFeatureData');
    // spyOn(component, 'rulFeatureData');
    // spyOn(component, 'chartForSOHFeatureImportance');
    // spyOn(component, 'chartForRULFeatureImportance');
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
    component.datasetId = 'newId';
    const changes: SimpleChanges = {
      datasetId: {
        currentValue: 'newId',
        previousValue: '',
        firstChange: true,
        isFirstChange: () => true
      }
    };
    spyOn(component, 'getModelsList');
    component.ngOnChanges(changes);
    expect(component.getModelsList).toHaveBeenCalled();
  });

  it('should reset arrays when refreshArray is called', () => {
    // Set some initial values
    component.rulActualResult = [1, 2, 3];
    component.rulPredictedResult = [4, 5, 6];
    component.sohActualResult = [7, 8, 9];
    component.sohPredictedResult = [10, 11, 12];
    component.sohFeature = [13, 14, 15];
    component.sohScore = [16, 17, 18];
    component.rulFeature = [19, 20, 21];
    component.rulScore = [22, 23, 24];

    // Call the method
    component.refreshArray();

    // Check if all arrays have been reset
    expect(component.rulActualResult).toEqual([]);
    expect(component.rulPredictedResult).toEqual([]);
    expect(component.sohActualResult).toEqual([]);
    expect(component.sohPredictedResult).toEqual([]);
    expect(component.sohFeature).toEqual([]);
    expect(component.sohScore).toEqual([]);
    expect(component.rulFeature).toEqual([]);
    expect(component.rulScore).toEqual([]);
  });




  it('should call appropriate chart creation methods on resize', () => {
    // Spy on the chart creation methods
    spyOn(component, 'createChartForSOH');
    spyOn(component, 'createChartForRUL');
    spyOn(component, 'chartForSOHFeatureImportance');
    spyOn(component, 'chartForRULFeatureImportance');

    // Test case where SOH and RUL arrays have values
    component.sohActualResult = [1, 2, 3];
    component.sohScore = [4, 5, 6];
    component.rulScore = [7, 8, 9];

    component.onResized(new Event('resize'));

    // Check if the appropriate methods were called
    expect(component.createChartForSOH).toHaveBeenCalled();
    expect(component.createChartForRUL).toHaveBeenCalled();
    expect(component.chartForSOHFeatureImportance).toHaveBeenCalled();
    expect(component.chartForRULFeatureImportance).toHaveBeenCalled();
  });

  it('should call createChartForSOH and createChartForRUL if only sohActualResult has values', () => {
    spyOn(component, 'createChartForSOH');
    spyOn(component, 'createChartForRUL');
    spyOn(component, 'chartForSOHFeatureImportance');
    spyOn(component, 'chartForRULFeatureImportance');

    component.sohActualResult = [1, 2, 3];
    component.sohScore = [];
    component.rulScore = [];

    component.onResized(new Event('resize'));

    expect(component.createChartForSOH).toHaveBeenCalled();
    expect(component.createChartForRUL).toHaveBeenCalled();
    expect(component.chartForSOHFeatureImportance).not.toHaveBeenCalled();
    expect(component.chartForRULFeatureImportance).not.toHaveBeenCalled();
  });

  it('should call chartForSOHFeatureImportance if only sohScore has values', () => {
    spyOn(component, 'createChartForSOH');
    spyOn(component, 'createChartForRUL');
    spyOn(component, 'chartForSOHFeatureImportance');
    spyOn(component, 'chartForRULFeatureImportance');

    component.sohActualResult = [];
    component.sohScore = [1, 2, 3];
    component.rulScore = [];

    component.onResized(new Event('resize'));

    expect(component.createChartForSOH).not.toHaveBeenCalled();
    expect(component.createChartForRUL).not.toHaveBeenCalled();
    expect(component.chartForSOHFeatureImportance).toHaveBeenCalled();
    expect(component.chartForRULFeatureImportance).not.toHaveBeenCalled();
  });

 


  it('should process sohFeatureData correctly', () => {
    // Mock parameterImportance data
    component.parameterImportance = {
      results_df_soh: [
        { Feature: 'Feature1', MAE: 0.1 },
        { Feature: 'Feature2', MAE: 0.2 },
        { Feature: 'Baseline', MAE: 0.05 }
      ]
    };

    // Call the method
    component.sohFeatureData();

    // Check if sohFeature and sohScore are updated correctly
    expect(component.sohFeature).toEqual(['Feature1', 'Feature2']);
    expect(component.sohScore).toEqual([0.1, 0.2]);

    // Check if sohBaselineScore is set correctly
    expect(component.sohBaselineScore).toEqual([0.05]);
  });

  it('should handle empty parameterImportance results_df_soh', () => {
    // Mock parameterImportance data
    component.parameterImportance = {
      results_df_soh: []
    };

    // Call the method
    component.sohFeatureData();

    // Check if arrays are empty
    expect(component.sohFeature).toEqual([]);
    expect(component.sohScore).toEqual([]);
    expect(component.sohBaselineScore).toEqual([]);
  });

  it('should handle absence of Baseline in sohFeatureImportance', () => {
    // Mock parameterImportance data
    component.parameterImportance = {
      results_df_soh: [
        { Feature: 'Feature1', MAE: 0.1 },
        { Feature: 'Feature2', MAE: 0.2 }
      ]
    };

    // Call the method
    component.sohFeatureData();

    // Check if sohFeature and sohScore are updated correctly
    expect(component.sohFeature).toEqual(['Feature1', 'Feature2']);
    expect(component.sohScore).toEqual([0.1, 0.2]);

    // Check if sohBaselineScore is empty
    expect(component.sohBaselineScore).toEqual([]);
  });



  it('should process rulFeatureData correctly', () => {
    // Mock parameterImportance data
    component.parameterImportance = {
      results_df_rul: [
        { Feature: 'Feature1', MAE: 0.1 },
        { Feature: 'Feature2', MAE: 0.2 },
        { Feature: 'Baseline', MAE: 0.05 }
      ]
    };

    // Call the method
    component.rulFeatureData();

    // Check if rulFeature and rulScore are updated correctly
    expect(component.rulFeature).toEqual(['Feature1', 'Feature2']);
    expect(component.rulScore).toEqual([0.1, 0.2]);

    // Check if rulBaselineScore is set correctly
    expect(component.rulBaselineScore).toEqual([0.05]);
  });

  it('should handle empty parameterImportance results_df_rul', () => {
    // Mock parameterImportance data
    component.parameterImportance = {
      results_df_rul: []
    };

    // Call the method
    component.rulFeatureData();

    // Check if arrays are empty
    expect(component.rulFeature).toEqual([]);
    expect(component.rulScore).toEqual([]);
    expect(component.rulBaselineScore).toEqual([]);
  });

  it('should handle absence of Baseline in rulFeatureImportance', () => {
    // Mock parameterImportance data
    component.parameterImportance = {
      results_df_rul: [
        { Feature: 'Feature1', MAE: 0.1 },
        { Feature: 'Feature2', MAE: 0.2 }
      ]
    };

    // Call the method
    component.rulFeatureData();

    // Check if rulFeature and rulScore are updated correctly
    expect(component.rulFeature).toEqual(['Feature1', 'Feature2']);
    expect(component.rulScore).toEqual([0.1, 0.2]);

    // Check if rulBaselineScore is empty
    expect(component.rulBaselineScore).toEqual([]);
  });

  xit('should handle dataset change', () => {
    const event = { dataSetId: '1', title: 'Test Dataset' };
    //spyOn(localStorage, 'setItem');
   // spyOn(component.datasetChange, 'emit');
   spyOn(component, 'getModelsList');
    component.onDatasetChange(event);

    expect(component.datasetId).toBe(event.dataSetId);
    expect(component.selectedBatteryTitle).toBe(event.title);
    expect(component.getModelsList).toHaveBeenCalled();
    expect(localStorage.setItem).toHaveBeenCalledWith('selectedDataset_training', String(event.dataSetId));
    expect(component.datasetChange.emit).toHaveBeenCalledWith({ datasetId: event.dataSetId, selectedBatteryTitle: event.title });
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
  

});
