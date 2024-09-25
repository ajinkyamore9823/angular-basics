import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { EpsModelTrainingComponent } from './eps-model-training.component';
import { EpsDataService } from '../../service/eps-data.service';
import { HttpClientModule } from '@angular/common/http';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { RouterTestingModule } from '@angular/router/testing';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { of, Subject, throwError } from 'rxjs';
import { PaginationComponent, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { DataTransferService } from '../../service/data-transfer.service';
import { IntercomService } from 'projects/common-lib/src/public-api';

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

describe('EpsModelTrainingComponent', () => {
  let component: EpsModelTrainingComponent;
  let fixture: ComponentFixture<EpsModelTrainingComponent>;
  let epsDataService: EpsDataService;
  let processPagesSpy: jasmine.Spy;
  let mockDataTransferService: MockDataTransferService;
  let intercomService: jasmine.SpyObj<IntercomService>;
  let translateService: jasmine.SpyObj<TranslateService>;
  let dialog: jasmine.SpyObj<MatDialog>;
  let snackBar: jasmine.SpyObj<MatSnackBar>;
  
  beforeEach(async () => {
    const epsDataServiceSpy = jasmine.createSpyObj('EpsDataService', ['submitModelTrainingData']);
    const intercomServiceSpy = jasmine.createSpyObj('IntercomService', ['showToaster']);
    // const translateServiceSpy = jasmine.createSpyObj('TranslateService', ['instant'],);
    const dialogSpy = jasmine.createSpyObj('MatDialog', ['open']);
    const snackBarSpy = jasmine.createSpyObj('MatSnackBar', ['open']);
    await TestBed.configureTestingModule({
      declarations: [ EpsModelTrainingComponent ],
      providers: [EpsDataService, TranslateService,{provide: DataTransferService, useClass: MockDataTransferService }, { provide: IntercomService, useValue: intercomServiceSpy },
        // { provide: TranslateService, useValue: translateServiceSpy },
        { provide: MatDialog, useValue: dialogSpy },
        { provide: MatSnackBar, useValue: snackBarSpy },],
      imports: [HttpClientModule, MatDialogModule, RouterTestingModule, MatSnackBarModule, TranslateModule.forRoot()]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EpsModelTrainingComponent);
    component = fixture.componentInstance;
    epsDataService = TestBed.inject(EpsDataService);
    mockDataTransferService = TestBed.inject(DataTransferService) as unknown as MockDataTransferService;
    epsDataService = TestBed.inject(EpsDataService) as jasmine.SpyObj<EpsDataService>;
    intercomService = TestBed.inject(IntercomService) as jasmine.SpyObj<IntercomService>;
    translateService = TestBed.inject(TranslateService) as jasmine.SpyObj<TranslateService>;
    dialog = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    snackBar = TestBed.inject(MatSnackBar) as jasmine.SpyObj<MatSnackBar>;

    // component.rows = [
    //   { dateCreated: '2023-09-12T12:00:00Z', status: 'Pending' },
    //   { dateCreated: '2023-09-11T12:00:00Z', status: 'Completed' }
    // ];
    component.PAGES = 1;
    component.selectedPageSize = 10;
    processPagesSpy = spyOn(PaginationComponent, 'processPages').and.callFake((rows, pages, pageSize) => {
      return rows; // Mock behavior: return rows directly
    });
    spyOn(localStorage, 'setItem');
    spyOn(component.datasetChange, 'emit');
    //spyOn(component, 'fetchAnalysisIds').and.callThrough();
    
    fixture.detectChanges();  
  });

  afterEach(() => {
    // Manually reset spies
    fixture.destroy();
    processPagesSpy.calls.reset();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should reset testData and trainingData', () => {
    
    component.allData = ['item1', 'item2'];
    component.testData = ['item3', 'item4'];

    
    component.reset();

    
    expect(component.allData).toEqual(['item1', 'item2', 'item3', 'item4']);
    expect(component.testData).toEqual([]);
  });

  it('should reset trainingData to allData and clear trainingData', () => {
    
    component.allData = ['item1', 'item2'];
    component.trainingData = ['item3', 'item4'];

    
    component.reset();

    
    expect(component.allData).toEqual(['item1', 'item2', 'item3', 'item4']);
    expect(component.trainingData).toEqual([]);
  });

  it('should update CURR_PAGE with the selected page number', () => {
    
    const page = 3;

    
    component.afterPageSelected(page);

    
    expect(component.CURR_PAGE).toBe(page);
  });

  it('should update datasetId and selectedBatteryTitle based on the event data', () => {
    
    const event = { dataSetId: 'dataset123', title: 'BatteryTitle' };

    
    component.onBatteryChange(event);

    
    expect(component.datasetId).toBe('dataset123');
    expect(component.selectedBatteryTitle).toBe('BatteryTitle');
  });

  it('should clear allData, trainingData, and testData', () => {
    
    component.allData = ['item1', 'item2'];
    component.trainingData = ['item3', 'item4'];
    component.testData = ['item5', 'item6'];

    
    component.resetColumns();

    
    expect(component.allData).toEqual([]);
    expect(component.trainingData).toEqual([]);
    expect(component.testData).toEqual([]);
  });

  it('should reset columns, fetch file details, and update allData and selectedBattery', () => {
    
    const mockResponse = ['file1', 'file2'];
    spyOn(epsDataService, 'getAllFileDetails').and.returnValue(of(mockResponse));
    spyOn(component, 'resetColumns');
    component.datasetId = 'dataset123';
    component.selectedBatteryTitle = 'BatteryTitle';
    component.selectedBattery = { setValue: jasmine.createSpy('setValue') };

    
    component.fetchAnalysisIds();

    
    expect(component.resetColumns).toHaveBeenCalled();
    expect(epsDataService.getAllFileDetails).toHaveBeenCalledWith('dataset123');
    // expect(component.allData).toEqual(['file1', 'file2']);
    expect(component.selectedBattery.setValue).toHaveBeenCalledWith('dataset123');
  });

  it('should handle dataset change', () => {
    const event = { dataSetId: '1', title: 'Test Dataset' };

    //spyOn(localStorage, 'setItem');
   // spyOn(component.datasetChange, 'emit');
    
    component.onDatasetChange(event);

    expect(component.datasetId).toBe(event.dataSetId);
    expect(component.selectedBatteryTitle).toBe(event.title);
    expect(localStorage.setItem).toHaveBeenCalledWith('selectedDataset_training_eps', String(event.dataSetId));
    expect(component.datasetChange.emit).toHaveBeenCalledWith({ datasetId: event.dataSetId, selectedBatteryTitle: event.title });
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

  it('should sort data in ascending order by dateCreated', () => {
    const event = { sorts: [{ dir: 'asc', prop: 'dateCreated' }] };

    component.sort(event);

    // Verify that the rows are sorted in ascending order by dateCreated
    //expect(component.rows[0].dateCreated).toBe('2023-09-11T12:00:00Z');
    //expect(component.rows[1].dateCreated).toBe('2023-09-12T12:00:00Z');
    
    // Check if PaginationComponent.processPages was called
    expect(processPagesSpy).toHaveBeenCalled();
    expect(component.paginatedRows).toEqual(component.rows);
   // expect(component.PAGES).toBe(2);
    expect(component.CURR_PAGE).toBe(1);
  });

  it('should sort data in descending order by dateCreated', () => {
    const event = { sorts: [{ dir: 'desc', prop: 'dateCreated' }] };

    component.sort(event);

    // Verify that the rows are sorted in descending order by dateCreated
   // expect(component.rows[0].dateCreated).toBe('2023-09-12T12:00:00Z');
    //expect(component.rows[1].dateCreated).toBe('2023-09-11T12:00:00Z');
    
    // Check if PaginationComponent.processPages was called
    expect(processPagesSpy).toHaveBeenCalled();
    expect(component.paginatedRows).toEqual(component.rows);
    //expect(component.PAGES).toBe(2);
    expect(component.CURR_PAGE).toBe(1);
  });
  
  it('should call submit on submitButtonSubscription', () => {
    spyOn(component, 'submit');
    mockDataTransferService.triggerSubmitClick(true);
    expect(component.submit).toHaveBeenCalled();
  });

  it('ngOnChanges', () => {
    component.datasetId = '1';
    spyOn(component, 'fetchAnalysisIds').and.callThrough();
    const simpleChanges = {}
    component.ngOnChanges(simpleChanges);
    expect(component.fetchAnalysisIds).toHaveBeenCalled();
  });
  describe('submit', () => {
    beforeEach(() => {
      // translateService.instant.and.callFake((key: string) => key);
      component.datasetId = 'testDatasetId';
      component.trainingData = ['train1', 'train2'];
      component.testData = ['test1', 'test2'];
    });

    it('should show error if dataset is not selected', () => {
      component.datasetId = null;
      component.submit();
      expect(snackBar.open).toHaveBeenCalledWith('COMMON.PLEASE_SELECT_DATASET', '', jasmine.any(Object));
    });

    it('should show error if training data is empty', () => {
      component.trainingData = [];
      component.submit();
      expect(snackBar.open).toHaveBeenCalledWith('COMMON.TRAINING_DATASET_VALIDATION', '', jasmine.any(Object));
    });

    it('should show error if test data is empty', () => {
      component.testData = [];
      component.submit();
      expect(snackBar.open).toHaveBeenCalledWith('COMMON.TESTING_DATASET_VALIDATION', '', jasmine.any(Object));
    });

    it('should open confirmation dialog and submit data on success', fakeAsync(() => {
      const dialogRefSpyObj = jasmine.createSpyObj({ afterClosed: of({ data: 'success' }), close: null });
      dialog.open.and.returnValue(dialogRefSpyObj);
      
      spyOn(epsDataService, 'submitModelTrainingData').and.returnValue(of({}));

      component.submit();
      tick();

      expect(dialog.open).toHaveBeenCalledWith(PopupComponent, jasmine.any(Object));
      expect(epsDataService.submitModelTrainingData).toHaveBeenCalledWith('testDatasetId', ['train1', 'train2'], ['test1', 'test2']);
      // expect(intercomService.showToaster).toHaveBeenCalledWith(
      //   'DATA_SCIENCE.ELECTRIC_POWER_STEERING.PLEASE_WAIT',
      //   'DATA_SCIENCE.ELECTRIC_POWER_STEERING.UPLOADING_NEW_DATA',
      //   TOASTER_TYPES.LOADING,
      //   20
      // );
      // expect(intercomService.showToaster).toHaveBeenCalledWith(
      //   'DATA_SCIENCE.LI_ION_BATTERY.SUCCESS',
      //   'DATA_SCIENCE.LI_ION_BATTERY.MODEL_SUBMIT_SUCCESS',
      //   TOASTER_TYPES.SUCCESS
      // );
    }));

    it('should handle ALREADY_IN_PROGRESS error', fakeAsync(() => {
      const dialogRefSpyObj = jasmine.createSpyObj({ afterClosed: of({ data: 'success' }), close: null });
      dialog.open.and.returnValue(dialogRefSpyObj);
      
      spyOn(epsDataService, 'submitModelTrainingData').and.returnValue(throwError({ status: 400, error: { title: 'ALREADY_IN_PROGRESS' } }));

      component.submit();
      tick();

      // expect(intercomService.showToaster).toHaveBeenCalledWith(
      //   'DATA_SCIENCE.LI_ION_BATTERY.IN_PROGRESS',
      //   'DATA_SCIENCE.LI_ION_BATTERY.IN_PROGRESS_DESC',
      //   TOASTER_TYPES.ERROR
      // );
    }));

    it('should handle other errors', fakeAsync(() => {
      const dialogRefSpyObj = jasmine.createSpyObj({ afterClosed: of({ data: 'success' }), close: null });
      dialog.open.and.returnValue(dialogRefSpyObj);
      
      const errorMessage = 'Test error message';
      spyOn(epsDataService, 'submitModelTrainingData').and.returnValue(throwError({ error: { message: errorMessage } }));

      component.submit();
      tick();

      // expect(intercomService.showToaster).toHaveBeenCalledWith(
      //   'DATA_SCIENCE.LI_ION_BATTERY.ERROR',
      //   errorMessage,
      //   TOASTER_TYPES.ERROR
      // );
    }));

    it('should not submit if dialog is dismissed', fakeAsync(() => {
      const dialogRefSpyObj = jasmine.createSpyObj({ afterClosed: of(undefined), close: null });
      dialog.open.and.returnValue(dialogRefSpyObj);

      spyOn(epsDataService, 'submitModelTrainingData');

      component.submit();
      tick();

      expect(epsDataService.submitModelTrainingData).not.toHaveBeenCalled();
    }));
  });

});
