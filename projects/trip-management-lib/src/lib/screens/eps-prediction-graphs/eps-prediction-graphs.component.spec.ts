import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EpsPredictionGraphsComponent } from './eps-prediction-graphs.component';
import { EpsDataService } from '../../service/eps-data.service';
import { HttpClientModule } from '@angular/common/http';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';  // Import of() for creating Observable

describe('EpsPredictionGraphsComponent', () => {
  let component: EpsPredictionGraphsComponent;
  let fixture: ComponentFixture<EpsPredictionGraphsComponent>;
  let epsDataService: jasmine.SpyObj<EpsDataService>;

  beforeEach(async () => {
    // Create a mock EpsDataService
    const epsDataServiceSpy = jasmine.createSpyObj('EpsDataService', ['getTestDatesForPrediction']);

    await TestBed.configureTestingModule({
      declarations: [ EpsPredictionGraphsComponent ],
      providers: [
        TranslateService,
        { provide: EpsDataService, useValue: epsDataServiceSpy }
      ],
      imports: [HttpClientModule, TranslateModule.forRoot()]
    })
    .compileComponents();

    // Inject the mock service
    epsDataService = TestBed.inject(EpsDataService) as jasmine.SpyObj<EpsDataService>;
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EpsPredictionGraphsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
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
});
