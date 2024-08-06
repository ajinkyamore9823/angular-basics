import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EpsExploratoryAnalysisComponent } from './eps-exploratory-analysis.component';
import { EpsDataService } from '../../service/eps-data.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('EpsExploratoryAnalysisComponent', () => {
  let component: EpsExploratoryAnalysisComponent;
  let fixture: ComponentFixture<EpsExploratoryAnalysisComponent>;
  let epsDataService: jasmine.SpyObj<EpsDataService>;
  let trainedModelMock: jasmine.SpyObj<any>;
  // let translateService: jasmine.SpyObj<TranslateService>;

  beforeEach(async () => {
    const epsDataServiceSpy = jasmine.createSpyObj('EpsDataService', ['getEDAGraphsResult', 'getTrainDatesForEDA']);
    // const translateServiceSpy = jasmine.createSpyObj('TranslateService', ['instant']);
    trainedModelMock = jasmine.createSpyObj('trainedModel', ['resetLabel']);
    await TestBed.configureTestingModule({
      declarations: [ EpsExploratoryAnalysisComponent ],
      imports: [
       TranslateModule.forRoot()
      ],
      providers: [ TranslateService,
        { provide: EpsDataService, useValue: epsDataServiceSpy },
        { provide: 'TrainedModelService', useValue: trainedModelMock }
        // { provide: TranslateService, useValue: translateServiceSpy }
      ],
      schemas: [NO_ERRORS_SCHEMA] // To ignore HTML element errors in the template
    })
    .compileComponents();

    fixture = TestBed.createComponent(EpsExploratoryAnalysisComponent);
    component = fixture.componentInstance;
    epsDataService = TestBed.inject(EpsDataService) as jasmine.SpyObj<EpsDataService>;
    component.trainedModel = trainedModelMock;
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

});
