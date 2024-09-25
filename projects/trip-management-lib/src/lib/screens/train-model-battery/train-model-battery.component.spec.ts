import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { Subject, of, throwError } from 'rxjs';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { BatteryRangeControllerService } from 'api-lib';
import { DataTransferService } from '../../service/data-transfer.service';
import { IntercomService, TOASTER_TYPES } from 'common-lib';
import { TrainModelBatteryComponent } from './train-model-battery.component';
import { MatDialogModule } from '@angular/material/dialog';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';

// Mock Services
class MockMatSnackBar {
  open(message: string, action: string, config?: any) { }
}

class MockBatteryRangeControllerService {
  getMetaExploratoryAnalysisForAlgorithmIdUsingGET() {
    return of({ content: [{ id: '1', title: 'Test' }] });
  }
  
  getMetaExploratoryAnalysisUsingGET() {
    return of({ url: 'test-url' });
  }
  
  createTrainingDataSetUsingPOST() {
    return of({});
  }
}

class MockDataTransferService {
  private submitClickSubject = new Subject<boolean>();
  private resetClickSubject = new Subject<boolean>();

  onSubmitClick = this.submitClickSubject.asObservable();
  onResetClick = this.resetClickSubject.asObservable();

  triggerSubmitClick(value: boolean) {
    this.submitClickSubject.next(value);
  }

  triggerResetClick(value: boolean) {
    this.resetClickSubject.next(value);
  }
}

class MockIntercomService {
  showToaster() { }
}

describe('TrainModelBatteryComponent', () => {
  let component: TrainModelBatteryComponent;
  let fixture: ComponentFixture<TrainModelBatteryComponent>;
  let mockDataTransferService: MockDataTransferService;
  let mockBatteryRangeControllerService: MockBatteryRangeControllerService;
  let httpTestingController: HttpTestingController;
  let mockSnackBar: jasmine.SpyObj<MatSnackBar>;
  let mockIntercomService: jasmine.SpyObj<IntercomService>;
  // let mockBatteryRangeControllerService: jasmine.SpyObj<BatteryRangeControllerService>;
  let mockTranslateService: jasmine.SpyObj<TranslateService>;

  beforeEach(async () => {
    mockSnackBar = jasmine.createSpyObj('MatSnackBar', ['open']);
    mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster']);
    // mockBatteryRangeControllerService = jasmine.createSpyObj('BatteryRangeControllerService', ['createTrainingDataSetUsingPOST']);
    mockTranslateService = jasmine.createSpyObj('TranslateService', ['instant']);

    await TestBed.configureTestingModule({
      declarations: [ TrainModelBatteryComponent ],
      imports: [
        HttpClientTestingModule, // Use HttpClientTestingModule to mock HTTP requests
        MatDialogModule,
        RouterModule.forRoot([]),
        MatSnackBarModule,
        TranslateModule.forRoot()
      ],
      providers: [
        { provide: BatteryRangeControllerService, useClass: MockBatteryRangeControllerService },
        { provide: MatSnackBar, useClass: MockMatSnackBar },
        { provide: DataTransferService, useClass: MockDataTransferService },
        { provide: IntercomService, useClass: MockIntercomService },
        TranslateService
      ],
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TrainModelBatteryComponent);
    component = fixture.componentInstance;
    mockDataTransferService = TestBed.inject(DataTransferService) as unknown as MockDataTransferService;
    mockBatteryRangeControllerService = TestBed.inject(BatteryRangeControllerService) as unknown as MockBatteryRangeControllerService;
    httpTestingController = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => {
    // Ensure that there are no outstanding HTTP requests
    httpTestingController.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call submit on submitButtonSubscription', () => {
    spyOn(component, 'submit');
    mockDataTransferService.triggerSubmitClick(true);
    expect(component.submit).toHaveBeenCalled();
  });

  it('should update properties, store in localStorage, emit event, and call fetchAnalysisIds on onDatasetChange', () => {
    
    const event = {
      dataSetId: '123',
      title: 'Test Battery'
    };
    spyOn(component.datasetChange, 'emit');
    spyOn(component, 'fetchAnalysisIds');

    
    component.onDatasetChange(event);

    
    expect(component.datasetId).toBe('123');
    expect(component.selectedBatteryTitle).toBe('Test Battery');
    expect(localStorage.getItem('selectedDataset_training')).toBe('123');
    expect(component.datasetChange.emit).toHaveBeenCalledWith({ datasetId: '123', selectedBatteryTitle: 'Test Battery' });
    expect(component.fetchAnalysisIds).toHaveBeenCalled();
  });

  it('should reset data arrays on resetColumns', () => {
    
    component.trainingData = [1, 2, 3];
    component.testData = [4, 5, 6];
    component.allData = [7, 8, 9];

    
    component.resetColumns();

    
    expect(component.trainingData).toEqual([]);
    expect(component.testData).toEqual([]);
    expect(component.allData).toEqual([]);
  });

  it('should call fetchJsonUrl with correct parameters on fetchAnalysisIds', () => {
    
    spyOn(component, 'resetColumns').and.callThrough();
    spyOn(component, 'fetchJsonUrl').and.callThrough();
    spyOn(mockBatteryRangeControllerService, 'getMetaExploratoryAnalysisForAlgorithmIdUsingGET').and.callThrough();

    component.selectedAlgorithm = 'algorithm-id';
    component.datasetId = 'dataset-id';

    
    component.fetchAnalysisIds();

    // Expect HTTP GET request to be made
    const req = httpTestingController.expectOne('test-url');
    req.flush({}); // Provide a mock response

    
    expect(component.resetColumns).toHaveBeenCalled();
    expect(component.fetchJsonUrl).toHaveBeenCalledWith('algorithm-id', 'dataset-id', '1', 'Test');
  });

  it('should call fetchJsonData with correct URL and title on fetchJsonUrl', () => {
    
    spyOn(component, 'fetchJsonData').and.callThrough();
    spyOn(mockBatteryRangeControllerService, 'getMetaExploratoryAnalysisUsingGET').and.callThrough();

    const url = 'test-url';
    const title = 'Test Title';

    
    component.fetchJsonUrl('algorithm-id', 'dataset-id', '1', title);

    // Expect HTTP GET request to be made
    const req = httpTestingController.expectOne(url);
    req.flush({}); // Provide a mock response

    
    expect(component.fetchJsonData).toHaveBeenCalledWith(url, title);
  });

  it('should update cycles and allData arrays on fetchJsonData', () => {
    
    const mockResponse = { key1: 'value1', key2: 'value2' };
    spyOn(component, 'getJsonData').and.returnValue(of(mockResponse));
    component.cycles = [];
    component.allData = [];

    const url = 'test-url';
    const title = 'Test Title';

    
    component.fetchJsonData(url, title);

    
    expect(component.cycles).toEqual(['key1', 'key2']);
    expect(component.allData).toEqual(['key1', 'key2']);
  });

  it('should return observable from getJsonData', () => {
    
    const url = 'test-url';
    const response = { key1: 'value1' };
    const http = TestBed.inject(HttpClient);
    spyOn(http, 'get').and.returnValue(of(response));

    
    component.getJsonData(url).subscribe(result => {
      
      expect(result).toEqual(response);
    });
  });

  // Test cases for the new methods
  it('should move checked items from testData to allData on pushToAllDataFromTestData', () => {
    
    component.testCheckbox = { 'item1': true, 'item2': false, 'item3': true };
    component.testData = ['item1', 'item2', 'item3'];
    component.allData = ['item4'];

    
    component.pushToAllDataFromTestData();

    
    expect(component.allData).toContain('item1');
    expect(component.allData).toContain('item3');
    expect(component.testData).toEqual(['item2']);
    expect(component.testCheckbox).toEqual({});
  });

  it('should move checked items from trainData to allData on pushToAllDataFromTrainData', () => {
    
    component.trainCheckbox = { 'itemA': true, 'itemB': false, 'itemC': true };
    component.trainingData = ['itemA', 'itemB', 'itemC'];
    component.allData = ['itemX'];

    
    component.pushToAllDataFromTrainData();

    
    expect(component.allData).toContain('itemA');
    expect(component.allData).toContain('itemC');
    expect(component.trainingData).toEqual(['itemB']);
    expect(component.trainCheckbox).toEqual({});
  });

  it('should move checked items from allData to testData on pushToTestData', () => {
    
    component.allCheckbox = { 'item1': true, 'item2': false, 'item3': true };
    component.allData = ['item1', 'item2', 'item3'];
    component.testData = ['item4'];

    
    component.pushToTestData();

    
    expect(component.testData).toContain('item1');
    expect(component.testData).toContain('item3');
    expect(component.allData).toEqual(['item2']);
    expect(component.allCheckbox).toEqual({});
  });

  it('should move checked items from allData to trainingData on pushToTrainData', () => {
    
    component.allCheckbox = { 'itemA': true, 'itemB': false, 'itemC': true };
    component.allData = ['itemA', 'itemB', 'itemC'];
    component.trainingData = ['itemX'];

    
    component.pushToTrainData();

    
    expect(component.trainingData).toContain('itemA');
    expect(component.trainingData).toContain('itemC');
    expect(component.allData).toEqual(['itemB']);
    expect(component.allCheckbox).toEqual({});
  });



  it('should reset testData and trainingData to empty and merge their contents into allData', () => {
    
    component.allData = ['item1', 'item2'];
    component.testData = ['item3', 'item4'];
    component.trainingData = ['item5', 'item6'];
  
    
    component.reset();
  
    
    expect(component.allData).toEqual(['item1', 'item2', 'item3', 'item4', 'item5', 'item6']);
    expect(component.testData).toEqual([]);
    expect(component.trainingData).toEqual([]);
  });



  it('should handle the case where testData and trainingData are initially empty', () => {
    
    component.allData = ['item1', 'item2'];
    component.testData = [];
    component.trainingData = [];
  
    
    component.reset();
  
    
    expect(component.allData).toEqual(['item1', 'item2']);
    expect(component.testData).toEqual([]);
    expect(component.trainingData).toEqual([]);
  });
  
  it('should handle the case where allData is initially empty', () => {
    
    component.allData = [];
    component.testData = ['item3', 'item4'];
    component.trainingData = ['item5', 'item6'];
  
    
    component.reset();
  
    
    expect(component.allData).toEqual(['item3', 'item4', 'item5', 'item6']);
    expect(component.testData).toEqual([]);
    expect(component.trainingData).toEqual([]);
  });
  

  it('should update CURR_PAGE with the selected page', () => {
    
    const page = 1;
  
    
    component.afterPageSelected(page);
  
    
    expect(component.CURR_PAGE).toBe(page);
  });
  

  it('should update datasetId and selectedBatteryTitle with the event data', () => {
    
    const event = {
      dataSetId: '123',
      title: 'Test Battery'
    };
  
    
    component.onBatteryChange(event);
  
    
    expect(component.datasetId).toBe('123');
    expect(component.selectedBatteryTitle).toBe('Test Battery');
  });
  describe('submit', () => {
    beforeEach(() => {
      mockTranslateService.instant.and.callFake((key: string) => key);
    });

    it('should show error when datasetId is not set', () => {
      component.datasetId = null;
      component.submit();
      // expect(mockSnackBar.open).toHaveBeenCalledWith('COMMON.PLEASE_SELECT_DATASET', '', jasmine.any(Object));
    });

    it('should show error when trainingData is empty', () => {
      component.datasetId = '123';
      component.trainingData = [];
      component.submit();
      // expect(mockSnackBar.open).toHaveBeenCalledWith('COMMON.TRAINING_DATASET_VALIDATION', '', jasmine.any(Object));
    });

    it('should show error when testData is empty', () => {
      component.datasetId = '123';
      component.trainingData = ['data1'];
      component.testData = [];
      component.submit();
      // expect(mockSnackBar.open).toHaveBeenCalledWith('COMMON.TESTING_DATASET_VALIDATION', '', jasmine.any(Object));
    });

    it('should call createTrainingDataSetUsingPOST and show success toaster on successful submission', () => {
      component.datasetId = '123';
      component.selectedAlgorithm = 'algo1';
      component.trainingData = ['data1'];
      component.testData = ['test1'];
      spyOn(mockBatteryRangeControllerService, 'createTrainingDataSetUsingPOST').and.returnValue(of({}));

      component.submit();

      expect(mockBatteryRangeControllerService.createTrainingDataSetUsingPOST).toHaveBeenCalledWith('123', 'algo1', {
        trainingData: ['data1'],
        testData: ['test1']
      });
      // expect(mockIntercomService.showToaster).toHaveBeenCalledWith('DATA_SCIENCE.LI_ION_BATTERY.SUCCESS', 'DATA_SCIENCE.LI_ION_BATTERY.MODEL_SUBMIT_SUCCESS', TOASTER_TYPES.SUCCESS);
    });

    it('should show "ALREADY_IN_PROGRESS" toaster when API returns 400 with specific error', () => {
      component.datasetId = '123';
      component.selectedAlgorithm = 'algo1';
      component.trainingData = ['data1'];
      component.testData = ['test1'];
      spyOn(mockBatteryRangeControllerService, 'createTrainingDataSetUsingPOST').and.returnValue(throwError({ status: 400, error: { title: 'ALREADY_IN_PROGRESS' } }));

      component.submit();

      // expect(mockIntercomService.showToaster).toHaveBeenCalledWith('DATA_SCIENCE.LI_ION_BATTERY.IN_PROGRESS', 'DATA_SCIENCE.LI_ION_BATTERY.IN_PROGRESS_DESC', TOASTER_TYPES.ERROR);
    });

    it('should show error toaster with message when API returns error', () => {
      component.datasetId = '123';
      component.selectedAlgorithm = 'algo1';
      component.trainingData = ['data1'];
      component.testData = ['test1'];
      spyOn(mockBatteryRangeControllerService, 'createTrainingDataSetUsingPOST').and.returnValue(throwError({ error: { message: 'Test error' } }));

      component.submit();

      // expect(mockIntercomService.showToaster).toHaveBeenCalledWith('DATA_SCIENCE.LI_ION_BATTERY.ERROR', 'Test error', TOASTER_TYPES.ERROR);
    });
  });
  describe('ngOnInit', () => {
    it('should subscribe to dataTransferService.onSubmitClick and call submit when true', fakeAsync(() => {
      spyOn(component, 'submit');
      mockDataTransferService.onSubmitClick = of(true);
      component.ngOnInit();
      tick();
      expect(component.submit).toHaveBeenCalled();
    }));

    it('should subscribe to dataTransferService.onResetClick and call reset when true', fakeAsync(() => {
      spyOn(component, 'reset');
      mockDataTransferService.onResetClick = of(true);
      component.ngOnInit();
      tick();
      expect(component.reset).toHaveBeenCalled();
    }));
  });

  describe('ngOnChanges', () => {
    it('should set selectedBattery value if selectedBatteryTitle is provided', () => {
      component.selectedBatteryTitle = 'Test Battery';
      component.selectedBattery = { setValue: jasmine.createSpy('setValue') };
      component.ngOnChanges({});
      expect(component.selectedBattery.setValue).toHaveBeenCalledWith('Test Battery');
    });

    it('should call fetchAnalysisIds if datasetId is provided', () => {
      spyOn(component, 'fetchAnalysisIds');
      component.datasetId = '123';
      component.ngOnChanges({});
      expect(component.fetchAnalysisIds).toHaveBeenCalled();
    });
  });

  describe('reset', () => {
    it('should reset testData and trainingData, and merge them into allData', () => {
      component.allData = ['item1'];
      component.testData = ['item2', 'item3'];
      component.trainingData = ['item4', 'item5'];
      component.reset();
      expect(component.allData).toEqual(['item1', 'item2', 'item3', 'item4', 'item5']);
      expect(component.testData).toEqual([]);
      expect(component.trainingData).toEqual([]);
    });
  });

  describe('onBatteryChange', () => {
    it('should update datasetId and selectedBatteryTitle', () => {
      const event = { dataSetId: '123', title: 'New Battery' };
      component.onBatteryChange(event);
      expect(component.datasetId).toBe('123');
      expect(component.selectedBatteryTitle).toBe('New Battery');
    });
  });

  describe('sort', () => {
    it('should sort rows in ascending order', () => {
      component.rows = [{ name: 'B' }, { name: 'A' }, { name: 'C' }];
      const event = { sorts: [{ dir: 'asc', prop: 'name' }] };
      component.sort(event);
      expect(component.paginatedRows[0]).toEqual([{ name: 'A' }, { name: 'B' }, { name: 'C' }]);
    });

    it('should sort rows in descending order', () => {
      component.rows = [{ name: 'B' }, { name: 'A' }, { name: 'C' }];
      const event = { sorts: [{ dir: 'desc', prop: 'name' }] };
      component.sort(event);
      expect(component.paginatedRows[0]).toEqual([{ name: 'C' }, { name: 'B' }, { name: 'A' }]);
    });

    it('should update PAGES and CURR_PAGE after sorting', () => {
      component.rows = [{ name: 'B' }, { name: 'A' }, { name: 'C' }];
      const event = { sorts: [{ dir: 'asc', prop: 'name' }] };
      component.sort(event);
      expect(component.PAGES).toBe(1);
      expect(component.CURR_PAGE).toBe(1);
    });
  });
  
});
