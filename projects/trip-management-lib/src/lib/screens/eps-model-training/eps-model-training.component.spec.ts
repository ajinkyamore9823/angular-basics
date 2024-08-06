import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EpsModelTrainingComponent } from './eps-model-training.component';
import { EpsDataService } from '../../service/eps-data.service';
import { HttpClientModule } from '@angular/common/http';
import { MatDialogModule } from '@angular/material/dialog';
import { RouterTestingModule } from '@angular/router/testing';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';

describe('EpsModelTrainingComponent', () => {
  let component: EpsModelTrainingComponent;
  let fixture: ComponentFixture<EpsModelTrainingComponent>;
  let epsDataService: EpsDataService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EpsModelTrainingComponent ],
      providers: [EpsDataService, TranslateService],
      imports: [HttpClientModule, MatDialogModule, RouterTestingModule, MatSnackBarModule, TranslateModule.forRoot()]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EpsModelTrainingComponent);
    component = fixture.componentInstance;
    epsDataService = TestBed.inject(EpsDataService);
    fixture.detectChanges();
    
    
    spyOn(localStorage, 'setItem');
    spyOn(component.datasetChange, 'emit');
    spyOn(component, 'fetchAnalysisIds').and.callThrough();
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

});
